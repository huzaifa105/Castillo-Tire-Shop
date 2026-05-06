import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/booking", (req, res) => {
    const { name, phone, email, service, date, time } = req.body;
    console.log("Booking received:", { name, phone, email, service, date, time });
    
    if (!name || !phone || !service || !date) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    res.json({ success: true, message: `Booking confirmed for ${name} on ${date} at ${time}.` });
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    console.log("Contact form received:", { name, email, message });

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    res.json({ success: true, message: "Thank you for your message! We will get back to you shortly." });
  });

  // Global settings for the app
  app.get("/api/config", (req, res) => {
    res.json({
      businessName: "Castillo Tire Shop",
      location: "Commerce, Texas",
      year: new Date().getFullYear()
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
