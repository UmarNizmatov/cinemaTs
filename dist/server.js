import env from "dotenv";
env.config();
import app from "./app";
var PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
    console.log("Server running at http://localhost:".concat(PORT));
});
