
//mongodb+srv://mandionka:PNpvEA2qNVl7HLOF@cluster0.ezjudgt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
//SECRET_KEY=";[R{~dg;n02:~Q~5B1pfmhQT=siWn9"y5nQf2KFbpoQSVVAC@,B$r+v^jNAOB|X"

import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", authRoutes);
app.use("/api", productRoutes);
app.use("/api", categoryRoutes);
app.use("/api", contactRoutes);

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((err) => console.error("Erreur connexion MongoDB:", err));

const port = 5000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

