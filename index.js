import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("<h1>Hello, World!</h1>");
});

app.put("/update", (req, res) => {
  res.send("<h1>Update successful!</h1>");
});

app.delete("/delete", (req, res) => {
  res.send("<h1>Delete operation completed!</h1>");
});

app.post("/submit", (req, res) => {
  res.send("<h1>Form submitted successfully!</h1>");
});

app.patch("/modify", (req, res) => {
  res.send("<h1>Modification successful!</h1>");
});


app.get("/about", (req, res) => {
  res.send("<h1>About this application.</h1><p>This is a simple Express server.</p>");
});

app.get("/contact", (req, res) => {
  res.send("<h1>Contact us at support@example.com.</h1>");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}.`);
});
