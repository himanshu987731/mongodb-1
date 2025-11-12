/**
 * 🧠 CRUD Operations for Product Database Using Mongoose
 *
 * 👉 Steps to Run:
 * 1. Run:
 *      npm init -y
 *      npm install express mongoose
 * 2. Make sure MongoDB is running locally (or replace URI with your MongoDB Atlas URL).
 * 3. Start the server:
 *      node server.js
 * 4. Test the endpoints using Postman or curl:
 *      - POST   /products           → Create new product
 *      - GET    /products           → Get all products
 *      - PUT    /products/:id       → Update product by ID
 *      - DELETE /products/:id       → Delete product by ID
 */

const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

// =============================================================
// ✅ MONGOOSE CONNECTION
// =============================================================
mongoose
  .connect("mongodb://localhost:27017/product_crud_db", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// =============================================================
// ✅ SCHEMA AND MODEL DEFINITION
// =============================================================
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
  },
  price: {
    type: Number,
    required: [true, "Product price is required"],
    min: [0, "Price cannot be negative"],
  },
  category: {
    type: String,
    required: [true, "Product category is required"],
  },
});

const Product = mongoose.model("Product", productSchema);

// =============================================================
// ✅ CRUD ROUTES
// =============================================================

// ➕ CREATE a new product
app.post("/products", async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const newProduct = new Product({ name, price, category });
    await newProduct.save();
    res.status(201).json({ message: "✅ Product created successfully", product: newProduct });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📄 READ all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ UPDATE a product by ID
app.put("/products/:id", async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, category },
      { new: true, runValidators: true }
    );
    if (!updatedProduct) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "✅ Product updated successfully", updatedProduct });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ❌ DELETE a product by ID
app.delete("/products/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "🗑️ Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =============================================================
// ✅ DEFAULT ROUTE
// =============================================================
app.get("/", (req, res) => {
  res.send("🚀 Product CRUD API using Mongoose is running — visit /products to test!");
});

// =============================================================
// ✅ START SERVER
// =============================================================
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
