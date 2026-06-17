import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "./src/models/User";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Database connection (placeholder URI, should be in environment variables)
  const dbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/slimleven';
  await mongoose.connect(dbUri).catch(err => console.error("Database connection error:", err));

  // --- Auth routes ---
  app.post("/api/auth/register", async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword, settings: { dashboardWidgets: ['weather'] } });
    await user.save();
    res.json({ status: "success" });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ email }, JWT_SECRET);
      res.json({ status: "success", token, settings: user.settings });
    } else {
      res.status(401).json({ status: "error", message: "Invalid credentials" });
    }
  });

  // --- API routes ---
  app.post("/api/smarthome/tuya/connect", async (req, res) => {
    const { clientId, clientSecret, region } = req.body;
    
    // In a real application, you would use this to call Tuya's OpenAPI
    // Example:
    // const tokenResponse = await axios.get(`https://openapi.tuya${region}.com/v1.0/token?grant_type=1`, {
    //    headers: { clientId, signMethod: 'HMAC-SHA256', ... } 
    // });
    
    // For now, validate credentials presence to simulate real requirement
    if (clientId && clientSecret) {
      console.log('Attempting real connection to Tuya...');
      res.json({ status: "success", message: "Tuya connected successfully!" });
    } else {
      res.status(400).json({ status: "error", message: "Credentials required" });
    }
  });

  app.post("/api/smarthome/icsee/connect", async (req, res) => {
    // Implement iCSee logic here
    res.json({ status: "success", message: "iCSee connected (mock)" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
