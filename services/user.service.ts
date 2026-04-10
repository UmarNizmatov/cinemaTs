import { pool } from "../config/db.js";

class UserRepository {
  async getAllUsers() {
    const user = await pool.query(
      "SELECT id, name, email, created_at FROM users WHERE deleted_at IS NULL ORDER BY created_at DESC;",
    );
    return user.rows;
  }

  async addUsers(name: string, email: string, password: string) {
    const user = await pool.query(
      "INSERT INTO users(name, email, password) VALUES($1, $2, $3) RETURNING id, name, email, created_at;",
      [name, email, password],
    );
    return user.rows[0];
  }

  async updateUser(data: Partial<Pick<UserCreateDTO, "name" | "email">>, id: string) {
    const currentUser = await this.getUser(id);
    if (!currentUser) throw new Error("User not found");

    const user = await pool.query(
      "UPDATE users SET name = $1, email = $2 WHERE id = $3 AND deleted_at IS NULL RETURNING id, name, email, created_at;",
      [data.name ?? currentUser.name, data.email ?? currentUser.email, id],
    );
    return user.rows[0];
  }

  async deleteUser(id: string) {
    const user = await pool.query(
      "UPDATE users SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL RETURNING id;",
      [id],
    );
    return user.rows[0];
  }

  async getUser(id: string) {
    const user = await pool.query(
      "SELECT id, name, email, created_at FROM users WHERE id = $1 AND deleted_at IS NULL LIMIT 1;",
      [id],
    );
    return user.rows[0];
  }

  async findByEmail(email: string): Promise<User> {
    const user = await pool.query(
      "SELECT id, name, email, password FROM users WHERE email = $1 AND deleted_at IS NULL LIMIT 1;",
      [email],
    );
    return user.rows[0];
  }
}

export default new UserRepository();
