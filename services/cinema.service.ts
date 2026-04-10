import { pool } from "../config/db.js";

class CinemaServices {
  async getAllCinema() {
    const allFilms = await pool.query(
      "SELECT * FROM movies ORDER BY created_at DESC;",
    );
    return allFilms.rows;
  }

  async createCinema(data: CinemaDTO) {
    const created_Movie = await pool.query(
      "INSERT INTO movies(title,description,duration,release_date) VALUES($1,$2,$3,$4) RETURNING *;",
      [data.title, data.description, data.duration, data.release_date],
    );
    if (!created_Movie.rowCount) throw new Error("Movie wasn;t created");
    return created_Movie.rows[0];
  }

  async getCinemaById(id: string) {
    const movie = await pool.query(
      "SELECT * FROM movies WHERE id = $1 LIMIT 1;",
      [id],
    );
    if (!movie.rowCount) throw new Error("Movies with this Id does not exist");
    return movie.rows[0];
  }

  async updateMovieById(
    id: string,
    data: Partial<Pick<CinemaDTO, "title" | "duration">>,
  ) {
    const currentMovie = await this.getCinemaById(id);
    const title = data.title ?? currentMovie.title;
    const duration = data.duration ?? currentMovie.duration;
    const updatedMovie = await pool.query(
      "UPDATE movies SET title = $1, duration = $2 WHERE id = $3 RETURNING *;",
      [title, duration, id],
    );
    if (!updatedMovie.rowCount)
      throw new Error("Movies with this Id does not exist");
    return updatedMovie.rows[0];
  }

  async deleteMovieById(id: string) {
    const deleted_Movie = await pool.query(
      "DELETE FROM movies WHERE id = $1 RETURNING id;",
      [id],
    );
    if (!deleted_Movie.rowCount)
      throw new Error("Movies with this Id does not exist");
    return;
  }
}
export default new CinemaServices();
