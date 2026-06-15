import { getDatabase } from '../config/database.js';

export class Product {
  static async findAll(filters = {}) {
    const db = getDatabase();
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (filters.category) {
      query += ' AND category = ?';
      params.push(filters.category);
    }

    if (filters.search) {
      query += ' AND (name LIKE ? OR reference LIKE ?)';
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    if (filters.featured) {
      query += ' AND featured = 1';
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(filters.limit || 50, filters.offset || 0);

    return await db.all(query, params);
  }

  static async findById(id) {
    const db = getDatabase();
    return await db.get('SELECT * FROM products WHERE id = ?', [id]);
  }

  static async findByReference(reference) {
    const db = getDatabase();
    return await db.get('SELECT * FROM products WHERE reference = ?', [reference]);
  }

  static async create(data) {
    const db = getDatabase();
    const {
      name, reference, oem_reference, category, subcategory,
      description, image_url, availability, compatible_vehicles, featured
    } = data;

    const result = await db.run(
      `INSERT INTO products
       (name, reference, oem_reference, category, subcategory, description, image_url, availability, compatible_vehicles, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, reference, oem_reference, category, subcategory, description, image_url, availability, compatible_vehicles, featured || 0]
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

    await db.run(
      `UPDATE products SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return await this.findById(id);
  }

  static async delete(id) {
    const db = getDatabase();
    await db.run('DELETE FROM products WHERE id = ?', [id]);
  }

  static async getCategories() {
    const db = getDatabase();
    return await db.all('SELECT DISTINCT category FROM products ORDER BY category');
  }

  static async getByVehicle(vehicleType, brand, model) {
    const db = getDatabase();
    const searchTerm = `%${brand}%${model}%`;
    return await db.all(
      'SELECT * FROM products WHERE vehicle_type = ? AND compatible_vehicles LIKE ? ORDER BY name',
      [vehicleType, searchTerm]
    );
  }
}
