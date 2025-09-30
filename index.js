import express from "express";
import cors from "cors";
const app = express();

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

const LIMIT = "16kb";

// these middleware is used to parse json requests
// and limit is given so that json payloads must be in limits for the security purpose to protect urls from DOS attacks
app.use(
  express.json({
    limit: LIMIT,
  })
);

// express.urlencoded is a built in middleware in express
// which incoming requests which has url-encoded payloads ie form data
app.use(
  express.urlencoded({
    limit: LIMIT,
  })
);

app.get("/api/v1/policy", (req, res) => {
  res.status(200).json({
    policy_number: "AB123456789",
    policy_type: "Motor Comprehensive",
    insurer_name: "Sample Insurance Co.",
    customer_name: "Riya Sharma",
    customer_contact: "+91-90000-00000",
    asset_details: {
      make: "Maruti",
      model: "Baleno",
      year: 2021,
      registration_number: "KA01AB1234",
    },
    coverage_summary: ["OD", "Third Party", "PA cover"],
    expiry_date: "2025-10-15",
    premium_amount: 12999,
    no_claim_bonus_percent: 25,
    last_payment_date: "2024-10-10",
    eligible_upsell: [
      "Zero Depreciation",
      "Roadside Assistance",
      "Return to Invoice",
    ],
  });
});

app.post("/api/v1/policy/parse", (req, res) => {
  res.status(200).json({
    policy_number: "AB123456789",
    policy_type: "Motor Comprehensive",
    insurer_name: "Sample Insurance Co.",
    customer_name: "Riya Sharma",
    customer_contact: "+91-90000-00000",
    asset_details: {
      make: "Maruti",
      model: "Baleno",
      year: 2021,
      registration_number: "KA01AB1234",
    },
    coverage_summary: ["OD", "Third Party", "PA cover"],
    expiry_date: "2025-10-15",
    premium_amount: 12999,
    no_claim_bonus_percent: 25,
    last_payment_date: "2024-10-10",
    eligible_upsell: [
      "Zero Depreciation",
      "Roadside Assistance",
      "Return to Invoice",
    ],
  });
});

app.post("/api/v1/nlp/intent", (req, res) => {
  const { text } = req.body;

  res.status(200).json({ intent: "renew_now", confidence: 0.94 });
});
app.post("/api/v1/nlp/sentiment", (req, res) => {
  const { text } = req.body;

  res.status(200).json({ sentiment: "positive", score: 0.81 });
});

app.post("/api/v1/payments/initiate", (req, res) => {
  const { policy_number, amount, return_url } = req.body;

  res
    .status(200)
    .json({ payment_link: "https://pay.example/xyz", id: "pay_123" });
});
app.post("/api/v1/notify/sms", (req, res) => {
  const { to, text } = req.body;

  res.status(200).json({ status: "sent", id: "msg_1" });
});

app.listen(8000, () => {
  console.log("App listening successfully");
});
