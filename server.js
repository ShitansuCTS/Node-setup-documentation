const http = require("http");

// server creation
const app = http.createServer((req, res) => {
  res.write("Server is running.....");
  res.end();
});

// server listening
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
