import bcrypt from 'bcryptjs';
import { UsersCRUD } from './mongodb-crud.js';

export async function seedDevAdmin() {
  try {
    // Check if admin user already exists
    const existingAdmin = await UsersCRUD.findByUsername('admin');

    if (existingAdmin) {
      // Update existing admin to ensure it's active and password is correct
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await UsersCRUD.update(existingAdmin._id.toString(), {
        isActive: true,
        password: hashedPassword
      });
      console.log('[SEED] Admin user updated with fresh password and activated.');
      console.log('[SEED] Username: admin');
      console.log('[SEED] Password: admin123');
      return;
    }

    // Create new admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);

    const adminUser = {
      username: 'admin',
      email: 'admin@police.local',
      password: hashedPassword,
      firstName: 'System',
      lastName: 'Administrator',
      role: 'admin',
      badgeNumber: 'ADMIN001',
      department: 'Administration',
      position: 'System Administrator',
      phone: '+1-555-0000',
      isActive: true
    };

    const createdAdmin = await UsersCRUD.create(adminUser);
    console.log('[SEED] ✅ Default admin user created successfully!');
    console.log('[SEED] Username: admin');
    console.log('[SEED] Password: admin123');

  } catch (error) {
    console.error('[SEED] ❌ Failed to seed admin user:', error.message);
  }
}
