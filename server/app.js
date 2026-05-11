const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 1337;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "../client/public")));

const userRoutes = require("./route/userRoutes");
const postRoutes = require("./route/postRoutes");

app.get("/test", (req, res) => {
  res.send("test route works");
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/views/index.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/views/login.html"));
});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/views/signup.html"));
});

app.use("/api/user", userRoutes);
app.use("/api/post", postRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});