
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Finora API",
    status: "Running successfully"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

// Learning resources
app.get("/api/learning", (req, res) => {
  res.json([
    {
      title: "Introduction to Finance",
      level: "Beginner"
    },
    {
      title: "Understanding Stock Markets",
      level: "Intermediate"
    },
    {
      title: "Basics of Investment",
      level: "Beginner"
    }
  ]);
});

// Educational market overview (sample data)
app.get("/api/market", (req, res) => {
  res.json({
    note: "Sample educational data, not live market prices",
    indices: [
      { name: "NIFTY 50", value: 24500 },
      { name: "SENSEX", value: 80500 }
    ]
  });
});

// Financial calculator
app.post("/api/calculator", (req, res) => {
  const { principal, rate, years } = req.body;

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(rate) ||
    !Number.isFinite(years) ||
    principal < 0 || rate < 0 || years < 0
  ) {
    return res.status(400).json({
      error: "Please provide valid non-negative numbers."
    });
  }

  const amount = principal * Math.pow(1 + rate / 100, years);

  res.json({
    principal,
    interest: Number((amount - principal).toFixed(2)),
    totalAmount: Number(amount.toFixed(2))
  });
});

app.listen(PORT, () => {
  console.log(`Finora API running on port ${PORT}`);
});
