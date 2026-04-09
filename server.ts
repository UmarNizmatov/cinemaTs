import { pool as pg } from "./config/db";
import app from "./app";

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  await pg.connect();
});
