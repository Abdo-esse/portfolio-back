import { connectDB } from '../config/db';
import { User } from '../models/User';

async function seedAdmin() {
  await connectDB();

  const exists = await User.findOne({ username: 'admin' });
  if (exists) {
    console.log('⚠️ Admin déjà créé');
    process.exit(0);
  }

  const admin = new User({
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    email: 'admin@portfolio.com',
  });

  await admin.save();
  console.log('✅ Admin créé avec succès');
  process.exit(0);
}

seedAdmin();
