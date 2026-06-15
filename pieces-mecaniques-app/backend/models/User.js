import { getDatabase } from '../config/database.js';
import bcrypt from 'bcryptjs';

export class User {
  static async findAll() {
    const db = getDatabase();
    return await db.all('SELECT id, email, name, role, created_at FROM users');
  }

  static async findById(id) {
    const db = getDatabase();
    return await db.get('SELECT id, email, name, role, created_at FROM users WHERE id = ?', [id]);
  }

  static async findByEmail(email) {
    const db = getDatabase();
    return await db.get('SELECT * FROM users WHERE email = ?', [email]);
  }

  static async create(data) {
    const db = getDatabase();
    const { email, password, name, role = 'editor' } = data;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await db.run(
      'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
      [email, hashedPassword, name, role]
    );

    return { id: result.lastID, email, name, role };
  }

  static async verifyPassword(user, password) {
    return await bcrypt.compare(password, user.password);
  }

  static async update(id, data) {
    const db = getDatabase();
    const updates = [];
    const values = [];

    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && key !== 'password') {
        updates.push(`${key} = ?`);
        values.push(value);
      }
    }

    if (data.password) {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      updates.push('password = ?');
      values.push(hashedPassword);
    }

    if (updates.length === 0) return null;

    values.push(id);
    await db.run(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, values);
    return await this.findById(id);
  }

  static async delete(id) {
    const db = getDatabase();
    await db.run('DELETE FROM users WHERE id = ?', [id]);
  }
}
