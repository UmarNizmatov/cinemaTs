import express from "express";
var app = express();
app.get("/", function (req, res) {
    res.send("Hello from TypeScript + Express!");
});
export default app;
