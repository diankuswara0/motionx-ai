import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Route: Proxy to Magnific (or other AI APIs)
  app.post("/api/generate", async (req, res) => {
    try {
      const { imageUrl, videoUrl, prompt, negative_prompt, settings, apiKey } = req.body;

      if (!apiKey) {
        return res.status(400).json({ error: "Magnific API Key is required" });
      }

      // This is a placeholder for the actual Magnific API call.
      // Based on typical AI video APIs:
      const response = await axios.post("https://api.magnific.ai/v1/motion-transfer", {
        image_url: imageUrl,
        video_url: videoUrl,
        prompt,
        negative_prompt,
        ...settings
      }, {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        }
      });

      res.json(response.data);
    } catch (error: any) {
      console.error("Magnific API Error:", error.response?.data || error.message);
      res.status(error.response?.status || 500).json({ 
        error: error.response?.data?.error || "Failed to start generation" 
      });
    }
  });

  // API Route: Poll Status
  app.get("/api/status/:jobId", async (req, res) => {
    try {
      const { jobId } = req.params;
      const { apiKey } = req.query;

      const response = await axios.get(`https://api.magnific.ai/v1/jobs/${jobId}`, {
        headers: {
          "Authorization": `Bearer ${apiKey}`
        }
      });

      res.json(response.data);
    } catch (error: any) {
      res.status(error.response?.status || 500).json({ 
        error: error.response?.data?.error || "Failed to check status" 
      });
    }
  });

  // API Route: Direct upload to Cloudinary (optional if using client-side upload, but safer here)
  app.post("/api/upload", async (req, res) => {
    try {
      const { file, resourceType } = req.body; // base64
      const result = await cloudinary.uploader.upload(file, {
        resource_type: resourceType || "auto",
        folder: "motion-ai",
      });
      res.json({ url: result.secure_url });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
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
