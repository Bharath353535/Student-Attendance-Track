const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Student = require('./src/models/Student');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/tuition-db';

async function seedData() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for Seeding...');

    // Clear existing
    await User.deleteMany({});
    await Student.deleteMany({});
    console.log('Cleared existing users and students');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create Admin
    await User.create({
      username: 'admin',
      password: hashedPassword,
      role: 'admin'
    });

    // Create Parent
    const parentUser = await User.create({
      username: 'parent',
      password: hashedPassword,
      role: 'parent'
    });

    // Create Students
    await Student.create([
      { name: 'James Smith', className: 'Class 5A', parentId: parentUser._id },
      { name: 'Emily Brown', className: 'Class 5A', parentId: parentUser._id }
    ]);

    console.log('Successfully seeded database: admin/password123 and parent/password123');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData();
