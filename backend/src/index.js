import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

import uploadRoute from "./routes/upload.js";
import exportRoute from "./routes/export.js";

app.use("/upload", uploadRoute);
app.use("/export", exportRoute);

const PORT=process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});