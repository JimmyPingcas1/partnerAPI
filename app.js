import express from "express";
import bodyParser from "body-parser";
import partnerRoutes from "./routes/partner.js";

const app = express();
app.use(bodyParser.json());

// Partner API routes
app.use("/api/partner", partnerRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`FreshFood Partner API running on port ${PORT}`));
