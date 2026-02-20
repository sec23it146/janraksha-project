require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Grievance = require('../models/Grievance');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
};

const seed = async () => {
  await connectDB();

  // Clear existing data
  await User.deleteMany({});
  await Grievance.deleteMany({});
  console.log('Cleared existing data');

  // Create users
  const adminUser = await User.create({
    name: 'Dr. Vikram Mehta',
    email: 'admin@janraksha.gov.in',
    password: 'admin123',
    role: 'admin',
  });

  const officerWater = await User.create({
    name: 'Anita Singh',
    email: 'officer.water@janraksha.gov.in',
    password: 'officer123',
    role: 'officer',
    department: 'Dept. of Water Resources',
  });

  const officerRoads = await User.create({
    name: 'Rakesh Verma',
    email: 'officer.roads@janraksha.gov.in',
    password: 'officer123',
    role: 'officer',
    department: 'Ministry of Road Transport',
  });

  const officerHealth = await User.create({
    name: 'Dr. Priya Nair',
    email: 'officer.health@janraksha.gov.in',
    password: 'officer123',
    role: 'officer',
    department: 'Ministry of Health',
  });

  const citizen1 = await User.create({
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    password: 'citizen123',
    role: 'citizen',
    phone: '9876543210',
    aadhaar: 'XXXX-XXXX-1234',
  });

  const citizen2 = await User.create({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'citizen123',
    role: 'citizen',
    phone: '9876543211',
  });

  const citizen3 = await User.create({
    name: 'Mohammed Ismail',
    email: 'ismail@example.com',
    password: 'citizen123',
    role: 'citizen',
  });

  console.log('Created users');

  // Create grievances
  const grievances = [
    {
      title: 'No water supply for 3 days',
      description: 'Our ward has not received any water supply for the past 3 days. Multiple households affected. Urgent resolution needed.',
      category: 'Water',
      status: 'in-progress',
      priority: 'HIGH',
      citizen: citizen1._id,
      citizenName: citizen1.name,
      department: 'Dept. of Water Resources',
      location: { lat: 28.6139, lng: 77.209, address: 'Karol Bagh, New Delhi' },
      clusterId: 'CLU-01',
      aiConfidence: 0.92,
      assignedOfficer: officerWater._id,
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen1.name },
        { status: 'in-progress', remark: 'Team dispatched for investigation', updatedByName: officerWater.name },
      ],
    },
    {
      title: 'Road pothole causing accidents',
      description: 'Large pothole on main road near market area. Two accidents reported this week. Immediate repair required.',
      category: 'Roads',
      status: 'submitted',
      priority: 'HIGH',
      citizen: citizen2._id,
      citizenName: citizen2.name,
      department: 'Ministry of Road Transport',
      location: { lat: 19.076, lng: 72.8777, address: 'Andheri West, Mumbai' },
      aiConfidence: 0.88,
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen2.name },
      ],
    },
    {
      title: 'Garbage not collected for a week',
      description: 'Municipal garbage collection has stopped in our area. Health hazard rising in the locality.',
      category: 'Sanitation',
      status: 'resolved',
      priority: 'MEDIUM',
      citizen: citizen1._id,
      citizenName: citizen1.name,
      department: 'Dept. of Urban Development',
      location: { lat: 12.9716, lng: 77.5946, address: 'Koramangala, Bengaluru' },
      remarks: 'Garbage collection resumed. Area cleaned.',
      aiConfidence: 0.85,
      resolvedAt: new Date('2024-12-09'),
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen1.name },
        { status: 'in-progress', remark: 'Complaint forwarded to sanitation department', updatedByName: 'Admin' },
        { status: 'resolved', remark: 'Garbage collection resumed. Area cleaned.', updatedByName: 'Admin' },
      ],
    },
    {
      title: 'PHC lacks medicines',
      description: 'Primary Health Centre in our village has no basic medicines for past month. Patients are suffering.',
      category: 'Health',
      status: 'escalated',
      priority: 'HIGH',
      citizen: citizen3._id,
      citizenName: citizen3.name,
      department: 'Ministry of Health',
      location: { lat: 17.385, lng: 78.4867, address: 'Hyderabad, Telangana' },
      aiConfidence: 0.91,
      assignedOfficer: officerHealth._id,
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen3.name },
        { status: 'escalated', remark: 'Escalated to district health officer due to critical nature', updatedByName: officerHealth.name },
      ],
    },
    {
      title: 'PM-KISAN installment not received',
      description: 'Have not received PM-KISAN installment for the last 2 quarters despite being eligible and registered.',
      category: 'Agriculture',
      status: 'submitted',
      priority: 'MEDIUM',
      citizen: citizen2._id,
      citizenName: citizen2.name,
      department: 'Dept. of Agriculture',
      location: { lat: 15.3173, lng: 75.7139, address: 'Hubli, Karnataka' },
      aiConfidence: 0.89,
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen2.name },
      ],
    },
    {
      title: 'Dirty water from taps',
      description: 'Water coming from municipal taps is brown and has foul smell. Unsafe to drink. Multiple families affected.',
      category: 'Water',
      status: 'submitted',
      priority: 'HIGH',
      citizen: citizen3._id,
      citizenName: citizen3.name,
      department: 'Dept. of Water Resources',
      location: { lat: 22.5726, lng: 88.3639, address: 'Salt Lake, Kolkata' },
      clusterId: 'CLU-01',
      aiConfidence: 0.93,
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen3.name },
      ],
    },
    {
      title: 'PMAY house construction stalled',
      description: 'House construction under PMAY scheme stopped mid-way. Contractor has disappeared and funds are unclear.',
      category: 'Housing',
      status: 'in-progress',
      priority: 'HIGH',
      citizen: citizen1._id,
      citizenName: citizen1.name,
      department: 'Ministry of Housing',
      location: { lat: 26.8467, lng: 80.9462, address: 'Lucknow, Uttar Pradesh' },
      aiConfidence: 0.87,
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen1.name },
        { status: 'in-progress', remark: 'Investigation initiated', updatedByName: 'Admin' },
      ],
    },
    {
      title: 'Ration card not updated',
      description: 'Applied for ration card update 4 months ago. No response from PDS office despite multiple visits.',
      category: 'Food & Ration',
      status: 'in-progress',
      priority: 'MEDIUM',
      citizen: citizen2._id,
      citizenName: citizen2.name,
      department: 'Dept. of Food & Public Distribution',
      location: { lat: 25.3176, lng: 82.9739, address: 'Varanasi, Uttar Pradesh' },
      aiConfidence: 0.82,
      updateHistory: [
        { status: 'submitted', remark: 'Grievance submitted', updatedByName: citizen2.name },
        { status: 'in-progress', remark: 'Forwarded to PDS office for verification', updatedByName: 'Admin' },
      ],
    },
  ];

  for (const g of grievances) {
    await Grievance.create(g);
  }

  console.log('Created grievances');
  console.log('\n=== SEED COMPLETE ===');
  console.log('\n🔐 Login Credentials:');
  console.log('ADMIN:   admin@janraksha.gov.in     / admin123');
  console.log('OFFICER (Water): officer.water@janraksha.gov.in / officer123');
  console.log('OFFICER (Roads): officer.roads@janraksha.gov.in / officer123');
  console.log('OFFICER (Health): officer.health@janraksha.gov.in / officer123');
  console.log('CITIZEN: rajesh@example.com        / citizen123');
  console.log('CITIZEN: priya@example.com         / citizen123');
  console.log('CITIZEN: ismail@example.com        / citizen123');

  process.exit(0);
};

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
