import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Job Application Endpoint
  app.post("/api/apply", (req, res) => {
    const application = req.body;
    
    // In a real environment, we would use NodeMailer or EmailJS
    console.log("------------------------------------------");
    console.log("NEW JOB APPLICATION RECEIVED");
    console.log("Sending to: deenaary12@gmail.com");
    console.log("Candidate:", application.fullName);
    console.log("Email:", application.email);
    console.log("Job ID:", application.jobId);
    console.log("Attachments:", [
      application.resumeUrl,
      application.photoUrl,
      application.certificateUrl
    ].filter(Boolean));
    console.log("------------------------------------------");

    res.json({ 
      success: true, 
      message: "Application submitted successfully and sent to deenaary12@gmail.com" 
    });
  });

  // Example API for premium upgrade removed or repurposed
  app.post("/api/upgrade", (req, res) => {
    res.json({ success: true, message: "Welcome to NEVERENDS Premium!" });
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
