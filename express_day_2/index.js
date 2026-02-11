const express = require("express");
const app = express();

// Static folder for images/CSS
app.use(express.static("public"));

// Navigation menu
const menu = `
<ul>
  <li><a href='/'>Home</a></li>
  <li><a href='/about'>About</a></li>
  <li><a href='/contact'>Contact</a></li>
</ul>`;

// Home route
app.get("/", (req, res) => {
  res.send(menu + "<h1>Home Page</h1>");
});

// About route
app.get("/about", (req, res) => {
  res.send(
    menu +
      `<h1>About us Page</h1>
       <img src="Laptop.jpg" alt="Laptop Wallpaper">`
  );
});

// Contact route (JSON)
app.get("/contact", (req, res) => {
  const obj = {
    id: 1,
    name: "Mugdha",
    email: "mugdha27@gmail.com",
    address: "Pune",
  };
  res.send(obj);
});

// Contact1 route
app.get("/contact/contact1", (req, res) => {
  res.send("<h1>Contact Us 1 Page</h1>");
});

// Middleware - fallback 404 page
app.use((req, res) => {
  res.send(`
    <h1>404 - Page Not Found</h1>
    <a href='/'>Go To Home Page</a>
  `);
});

// Server setup
const PORT = 3000;
const HOST = "127.0.0.1";

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});