const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory order list
let orders = [];

// Place a new order
app.post("/api/orders", (req, res) => {
  const { customerName, item,price,itemdesc } = req.body;
  const order = {
    id: orders.length + 1,
    customerName,
    item,
    itemdesc,
    price,
    status: "Placed",
  };
  orders.push(order);
  res.status(201).json({ message: "Order placed successfully!", order });
});

// Get all orders
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

// Get order by id
app.get("/api/orders/:id", (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  res.json(order);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Order API running on port ${PORT}`);
});
