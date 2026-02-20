const express = require('express');
const Grievance = require('../models/Grievance');
const { protect, authorize } = require('../middleware/auth');
const { classifyGrievance, scorePriority, getSchemeRecommendation } = require('../utils/aiEngine');

const router = express.Router();

// @POST /api/grievances — Submit a new grievance (citizen)
router.post('/', protect, authorize('citizen'), async (req, res) => {
  try {
    const { title, description, category, location } = req.body;

    if (!title || !description || !location) {
      return res.status(400).json({ error: 'Title, description and location are required.' });
    }

    // AI classification
    const aiResult = classifyGrievance(description, category);
    // Pass category so priority is capped by category ceiling (not just text keywords)
    const priority = scorePriority(description, aiResult.category);
    const scheme = getSchemeRecommendation(aiResult.category);

    const grievance = await Grievance.create({
      title,
      description,
      category: aiResult.category,
      department: aiResult.department,
      priority,
      citizen: req.user._id,
      citizenName: req.user.name,
      location,
      scheme: scheme || undefined,
      aiConfidence: aiResult.confidence,
      aiDetectedLanguage: aiResult.language || 'English',
      updateHistory: [{
        status: 'submitted',
        remark: 'Grievance submitted by citizen',
        updatedByName: req.user.name,
      }],
    });

    res.status(201).json({ grievance, ai: aiResult });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @GET /api/grievances — List grievances
// Citizens: their own | Officers: their dept | Admins: all
router.get('/', protect, async (req, res) => {
  try {
    const { status, category, priority, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (req.user.role === 'citizen') {
      filter.citizen = req.user._id;
    } else if (req.user.role === 'officer') {
      filter.department = req.user.department;
    }
    // admin gets all

    if (status) filter.status = status;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    const total = await Grievance.countDocuments(filter);
    const grievances = await Grievance.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('citizen', 'name email phone')
      .populate('assignedOfficer', 'name email department');

    res.json({ grievances, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @GET /api/grievances/:id — Get single grievance
router.get('/:id', protect, async (req, res) => {
  try {
    const grievance = await Grievance.findOne({
      $or: [{ _id: req.params.id }, { grievanceId: req.params.id }],
    })
      .populate('citizen', 'name email phone')
      .populate('assignedOfficer', 'name email department');

    if (!grievance) {
      return res.status(404).json({ error: 'Grievance not found.' });
    }

    // Citizens can only view their own
    if (req.user.role === 'citizen' && grievance.citizen._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to view this grievance.' });
    }

    res.json({ grievance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @PATCH /api/grievances/:id/status — Update status (officer/admin)
router.patch('/:id/status', protect, authorize('officer', 'admin'), async (req, res) => {
  try {
    const { status, remark } = req.body;

    const validStatuses = ['submitted', 'in-progress', 'resolved', 'escalated'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }

    const grievance = await Grievance.findOne({
      $or: [{ _id: req.params.id }, { grievanceId: req.params.id }],
    });

    if (!grievance) {
      return res.status(404).json({ error: 'Grievance not found.' });
    }

    // Officers can only update grievances in their department
    if (req.user.role === 'officer' && grievance.department !== req.user.department) {
      return res.status(403).json({ error: 'Not authorized to update this grievance.' });
    }

    grievance.status = status;
    if (remark) grievance.remarks = remark;
    if (status === 'resolved') grievance.resolvedAt = new Date();

    grievance.updateHistory.push({
      status,
      remark: remark || '',
      updatedBy: req.user._id,
      updatedByName: req.user.name,
    });

    await grievance.save();
    res.json({ grievance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @PATCH /api/grievances/:id/assign — Assign officer (admin)
router.patch('/:id/assign', protect, authorize('admin'), async (req, res) => {
  try {
    const { officerId } = req.body;
    const grievance = await Grievance.findByIdAndUpdate(
      req.params.id,
      { assignedOfficer: officerId },
      { new: true }
    ).populate('assignedOfficer', 'name email department');

    if (!grievance) return res.status(404).json({ error: 'Grievance not found.' });
    res.json({ grievance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @DELETE /api/grievances/:id — Delete (admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const grievance = await Grievance.findByIdAndDelete(req.params.id);
    if (!grievance) return res.status(404).json({ error: 'Grievance not found.' });
    res.json({ message: 'Grievance deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
