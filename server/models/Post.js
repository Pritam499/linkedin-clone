const db = require('../db');

class Post {
  static async create({ user_id, content }) {
    const result = await db.query(
      'INSERT INTO posts (user_id, content) VALUES ($1, $2) RETURNING *',
      [user_id, content]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await db.query(
      `SELECT posts.*, users.name as author_name 
       FROM posts 
       JOIN users ON posts.user_id = users.id 
       ORDER BY posts.created_at DESC`
    );
    return result.rows;
  }

  static async findByUserId(user_id) {
    const result = await db.query(
      `SELECT posts.*, users.name as author_name 
       FROM posts 
       JOIN users ON posts.user_id = users.id 
       WHERE user_id = $1 
       ORDER BY posts.created_at DESC`,
      [user_id]
    );
    return result.rows;
  }
}

module.exports = Post;