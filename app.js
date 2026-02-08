const express = require("express");

const app = express();
const port = 8000;

app.get("/", (req, res) => {
  res.send("server is running");
});
app.get("/user", (req, res) => {
  res.send("Hii, This is deep");
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
