import { pool } from "../config/db";

class UserRepository {
  async getAllUsers() {
    let user = await pool.query(
      "select id, name, email, created_at from users where deleted_at is null",
    );
    return user.rows;
  }
  async addUsers(name: string, email: string, password: string) {
    let user = await pool.query(
      "insert into users(name, email, password) values($1, $2, $3)  Returning name, email,id",
      [name, email, password],
    );
    return user.rows;
  }

  async updateUser(name: string, email: string, id: string) {
    let user = await pool.query(
      "update  users set name=$1, email=$2 where id=$3 Returning *",
      [name, email, +id],
    );
    return user.rows;
  }
  async deleteUser(id: string) {
    let user = await pool.query(
      "update users set deleted_at = now()  where id=$1",
      [+id],
    );
    return user.rows;
  }
  async getUser(id: string) {
    let user = await pool.query(
      "select id, name, email from  users  where id=$1 and deleted_at is null",
      [+id],
    );
    return user.rows;
  }
  async findByEmail(email: string): Promise<User> {
    let user = await pool.query(
      "select id, name, email,password from  users  where email=$1 and deleted_at is null",
      [email],
    );
    return user.rows[0];
  }
}

export default new UserRepository();
