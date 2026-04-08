const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

// Sample data (10–12 records)
const inventory = [
  { id: 1, productName: "Office Chair", category: "Furniture", price: 120, supplier: "ABC" },
  { id: 2, productName: "Laptop", category: "Electronics", price: 800, supplier: "XYZ" },
  { id: 3, productName: "Desk", category: "Furniture", price: 200, supplier: "ABC" },
  { id: 4, productName: "Mouse", category: "Electronics", price: 20, supplier: "TechStore" },
  { id: 5, productName: "Notebook", category: "Stationery", price: 5, supplier: "Books Ltd" },
  { id: 6, productName: "Pen", category: "Stationery", price: 2, supplier: "Books Ltd" }
];

// GET /search
app.get("/search", (req, res) => {
  let { q, category, minPrice, maxPrice } = req.query;

  let results = [...inventory];

  // ❗ Invalid price check
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ message: "Invalid price range" });
  }

  // 🔍 Name filter (case-insensitive)
  if (q) {
    results = results.filter(item =>
      item.productName.toLowerCase().includes(q.toLowerCase())
    );
  }

  // 📦 Category filter
  if (category) {
    results = results.filter(item =>
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  // 💰 Price filters
  if (minPrice) {
    results = results.filter(item => item.price >= Number(minPrice));
  }

  if (maxPrice) {
    results = results.filter(item => item.price <= Number(maxPrice));
  }

  res.json(results);
});

app.listen(5000, () => console.log("Server running on port 5000"));