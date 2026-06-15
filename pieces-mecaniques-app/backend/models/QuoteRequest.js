import { getDatabase } from '../config/database.js';

export class QuoteRequest {
  static async findAll(filters = {}) {
    const db = getDatabase();
    let query = 'SELECT * FROM quotes WHERE 1=1';
    const params = [];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(filters.limit || 50, filters.offset || 0);

    return await db.all(query, params);
  }

  static async findById(id) {
    const db = getDatabase();
    return await db.get('SELECT * FROM quotes WHERE id = ?', [id]);
  }

  static async create(data) {
    const db = getDatabase();
    const {
      first_name, last_name, phone, email, city, client_type,
      product_references, description, quantity
    } = data;

    const result = await db.run(
      `INSERT INTO quotes
       (first_name, last_name, phone, email, city, client_type, product_references, description, quantity)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [first_name, last_name, phone, email, city, client_type, product_references, description, quantity]
    );

    return { id: result.lastID, ...data, status: 'new' };
  }

  static async updateStatus(id, status) {
    const db = getDatabase();
    await db.run(
      'UPDATE quotes SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );
    return await this.findById(id);
  }

  static async delete(id) {
    const db = getDatabase();
    await db.run('DELETE FROM quotes WHERE id = ?', [id]);
  }

  static async getStats() {
    const db = getDatabase();
    const total = await db.get('SELECT COUNT(*) as count FROM quotes');
    const newQuotes = await db.get("SELECT COUNT(*) as count FROM quotes WHERE status = 'new'");
    const processed = await db.get("SELECT COUNT(*) as count FROM quotes WHERE status = 'processed'");

    return {
      total: total.count,
      new: newQuotes.count,
      processed: processed.count
    };
  }
}
