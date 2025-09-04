// backend/server.js
import express from "express";
import cors from "cors";
import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";

const app = express();
app.use(cors());

const s3 = new S3Client({
  region: process.env.AWS_REGION // change to your region
  //credentials: {
  //  accessKeyId: process.env.AWS_ACCESS_KEY_ID,   // set in .env
  //  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  //},
});

const BUCKET_NAME = process.env.BUCKET_NAME;

// API endpoint to list objects
app.get("/api/files", async (req, res) => {
  try {
    const command = new ListObjectsV2Command({ Bucket: BUCKET_NAME });
    const data = await s3.send(command);
    const files = data.Contents?.map((item) => item.Key) || [];
    res.json(files);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to list objects" });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
