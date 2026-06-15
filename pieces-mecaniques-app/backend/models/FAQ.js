import { getDatabase } from '../config/database.js';

export class FAQ {
  static async findAll() {
    const db = getDatabase();
    return await db.all('SELECT * FROM faq ORDER BY order_index ASC');
  }

  static async findById(id) {
    const db = getDatabase();
    return await db.get('SELECT * FROM faq WHERE id = ?', [id]);
  }

  static async create(data) {
    const db = getDatabase();
    const { question_fr, question_en, answer_fr, answer_en, order_index } = data;

    const maxOrder = await db.get('SELECT MAX(order_index) as max FROM faq');
    const nextOrder = (maxOrder.max || 0) + 1;

    const result = await db.run(
      `INSERT INTO faq (question_fr, question_en, answer_fr, answer_en, order_index)
       VALUES (?, ?, ?, ?, ?)`,
      [question_fr, question_en, answer_fr, answer_en, order_index || nextOrder]
    );

    return { id: result.lastID, ...data };
  }

  static async update(id, data) {
    const db = getDatabase();
    const updates = [];
    const values = [];

    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) {
        updates.push(`${key} = ?`);
        values.push(value);
      }
    }

    if (updates.length === 0) return null;

    updates.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    await db.run(`UPDATE faq SET ${updates.join(', ')} WHERE id = ?`, values);
    return await this.findById(id);
  }

  static async delete(id) {
    const db = getDatabase();
    await db.run('DELETE FROM faq WHERE id = ?', [id]);
  }

  static async reorder(items) {
    const db = getDatabase();
    for (const item of items) {
      await db.run('UPDATE faq SET order_index = ? WHERE id = ?', [item.order_index, item.id]);
    }
  }
}
