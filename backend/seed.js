const mongoose = require('mongoose');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });
if (!process.env.MONGO_URI) process.env.MONGO_URI = 'mongodb://localhost:27017/darshanease';

const DarshanSlot = require('./models/DarshanSlot');
const Temple = require('./models/Temple');
const User = require('./models/User');

const TEMPLES = [
  { name: 'Tirupati Balaji', location: 'Tirupati', state: 'Andhra Pradesh', deity: 'Lord Venkateswara', description: 'One of the most visited religious sites in the world.', openingTime: '05:00', closingTime: '21:00' },
  { name: 'Kashi Vishwanath', location: 'Varanasi', state: 'Uttar Pradesh', deity: 'Lord Shiva', description: 'Ancient temple on the banks of the holy Ganga.', openingTime: '04:00', closingTime: '22:00' },
  { name: 'Vaishno Devi', location: 'Katra', state: 'Jammu & Kashmir', deity: 'Mata Vaishno Devi', description: 'Sacred cave shrine in the Trikuta Mountains.', openingTime: '00:00', closingTime: '23:59' },
  { name: 'Siddhivinayak', location: 'Mumbai', state: 'Maharashtra', deity: 'Lord Ganesha', description: 'Famous Ganesha temple in Prabhadevi, Mumbai.', openingTime: '05:30', closingTime: '21:30' },
  { name: 'Meenakshi Amman', location: 'Madurai', state: 'Tamil Nadu', deity: 'Goddess Meenakshi', description: 'Historic Dravidian temple with stunning gopurams.', openingTime: '05:00', closingTime: '20:30' },
  { name: 'Jagannath Temple', location: 'Puri', state: 'Odisha', deity: 'Lord Jagannath', description: 'One of the four sacred dhams of Hinduism.', openingTime: '05:00', closingTime: '21:00' },
];

const POOJA_TYPES = ['General Darshan', 'Special Darshan', 'VIP Darshan', 'Abhishek', 'Aarti'];
const TIMES = [['06:00','07:00'],['08:00','09:00'],['10:00','11:00'],['14:00','15:00'],['17:00','18:00'],['19:00','20:00']];
const PRICES = [0, 0, 50, 100, 200, 0];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Temple.deleteMany({});
    await DarshanSlot.deleteMany({});
    console.log('Cleared old data');

    const temples = await Temple.insertMany(TEMPLES);
    console.log(`Created ${temples.length} temples`);

    await User.deleteOne({ email: 'admin@darshanease.com' });
    await User.create({ name: 'Admin', email: 'admin@darshanease.com', password: 'admin123', role: 'ADMIN' });
    console.log('Admin created: admin@darshanease.com / admin123');

    const slots = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const temple of temples) {
      for (let d = 0; d < 30; d++) {
        const date = new Date(today);
        date.setDate(today.getDate() + d);
        for (let t = 0; t < TIMES.length; t++) {
          const poojaType = POOJA_TYPES[t % POOJA_TYPES.length];
          const seats = poojaType === 'VIP Darshan' ? 20 : poojaType === 'General Darshan' ? 200 : 50;
          slots.push({
            temple: temple._id,
            date,
            startTime: TIMES[t][0],
            endTime: TIMES[t][1],
            poojaType,
            totalSeats: seats,
            availableSeats: seats,
            pricePerPerson: PRICES[t],
            isActive: true
          });
        }
      }
    }

    await DarshanSlot.insertMany(slots);
    console.log(`Created ${slots.length} slots for next 30 days`);
    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();