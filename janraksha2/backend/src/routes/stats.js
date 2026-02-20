const express = require('express');
const Grievance = require('../models/Grievance');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @GET /api/stats/overview — Overall stats (admin)
router.get('/overview', protect, authorize('admin', 'officer'), async (req, res) => {
  try {
    const filter = req.user.role === 'officer' ? { department: req.user.department } : {};

    const [total, resolved, inProgress, escalated, citizens, officers] = await Promise.all([
      Grievance.countDocuments(filter),
      Grievance.countDocuments({ ...filter, status: 'resolved' }),
      Grievance.countDocuments({ ...filter, status: 'in-progress' }),
      Grievance.countDocuments({ ...filter, status: 'escalated' }),
      User.countDocuments({ role: 'citizen' }),
      User.countDocuments({ role: 'officer' }),
    ]);

    const pending = total - resolved;

    // Avg resolution time (days)
    const resolvedGrievances = await Grievance.find({ ...filter, status: 'resolved', resolvedAt: { $ne: null } })
      .select('createdAt resolvedAt');

    let avgResolutionDays = 0;
    if (resolvedGrievances.length > 0) {
      const totalMs = resolvedGrievances.reduce((sum, g) => sum + (g.resolvedAt - g.createdAt), 0);
      avgResolutionDays = (totalMs / resolvedGrievances.length / (1000 * 60 * 60 * 24)).toFixed(1);
    }

    const satisfaction = total > 0 ? Math.round((resolved / total) * 100) : 0;

    res.json({
      totalComplaints: total,
      resolvedComplaints: resolved,
      pendingComplaints: pending,
      inProgress,
      escalated,
      citizens,
      officers,
      avgResolutionDays: Number(avgResolutionDays),
      citizenSatisfaction: satisfaction,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @GET /api/stats/by-department — Dept-wise stats
router.get('/by-department', protect, authorize('admin'), async (req, res) => {
  try {
    const deptStats = await Grievance.aggregate([
      {
        $group: {
          _id: '$department',
          complaints: { $sum: 1 },
          resolved: {
            $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] },
          },
        },
      },
      { $sort: { complaints: -1 } },
    ]);

    const formatted = deptStats.map(d => ({
      name: d._id?.replace('Dept. of ', '').replace('Ministry of ', '') || 'Unknown',
      fullName: d._id,
      complaints: d.complaints,
      resolved: d.resolved,
    }));

    res.json({ departments: formatted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @GET /api/stats/by-category — Category distribution
router.get('/by-category', protect, authorize('admin'), async (req, res) => {
  try {
    const catStats = await Grievance.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({ categories: catStats.map(c => ({ name: c._id, value: c.count })) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @GET /api/stats/weekly-trends — Past 6 weeks trend
router.get('/weekly-trends', protect, authorize('admin', 'officer'), async (req, res) => {
  try {
    const filter = req.user.role === 'officer' ? { department: req.user.department } : {};
    const now = new Date();
    const weeks = [];

    for (let i = 5; i >= 0; i--) {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - (i + 1) * 7);
      const weekEnd = new Date(now);
      weekEnd.setDate(now.getDate() - i * 7);

      const [submitted, resolved] = await Promise.all([
        Grievance.countDocuments({ ...filter, createdAt: { $gte: weekStart, $lt: weekEnd } }),
        Grievance.countDocuments({ ...filter, status: 'resolved', updatedAt: { $gte: weekStart, $lt: weekEnd } }),
      ]);

      weeks.push({ week: `Week ${6 - i}`, submitted, resolved });
    }

    res.json({ trends: weeks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @GET /api/stats/map — Grievance locations for map
router.get('/map', protect, authorize('admin', 'officer'), async (req, res) => {
  try {
    const filter = req.user.role === 'officer' ? { department: req.user.department } : {};
    const grievances = await Grievance.find(filter)
      .select('grievanceId title category status priority location')
      .limit(500);

    res.json({ grievances });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
