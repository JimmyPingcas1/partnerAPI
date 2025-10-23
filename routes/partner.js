import express from "express";
import fs from "fs";

const router = express.Router();

// ✅ Load JSON manually to avoid import issues
const products = JSON.parse(
  fs.readFileSync(new URL("../data/products.json", import.meta.url))
);

// ✅ Middleware to check partner API key
router.use((req, res, next) => {
  const apiKey = req.headers["x-partner-key"];
  const validKey = "SUNNYBITES-SECRET-KEY"; // your restaurant’s API key

  if (apiKey !== validKey) {
    return res.status(403).json({ error: "Unauthorized partner access" });
  }
  next();
});

// ✅ GET /api/partner/products — Get all available food items
router.get("/products", (req, res) => {
  res.json(products);
});

// ✅ POST /api/partner/order — Place an order
router.post("/order", (req, res) => {
  const { productId, quantity, restaurantName } = req.body;

  const product = products.find((p) => p.productId === productId);
  if (!product) return res.status(404).json({ error: "Product not found" });
  if (product.stock < quantity)
    return res.status(400).json({ error: "Not enough stock available" });

  // Update stock
  product.stock -= quantity;

  // Create a mock order
  const order = {
    orderId: "ORD" + Math.floor(Math.random() * 10000),
    productId,
    restaurantName,
    quantity,
    totalPrice: product.price * quantity,
    status: "Processing"
  };

  res.json({ message: "Order placed successfully", order });
});

// ✅ GET /api/partner/order/:id — Check order status
router.get("/order/:id", (req, res) => {
  const { id } = req.params;
  res.json({
    orderId: id,
    status: "Processing",
    note: "For demo only – normally fetched from a database"
  });
});

export default router;
