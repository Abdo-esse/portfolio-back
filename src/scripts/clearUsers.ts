// scripts/clearUsers.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import {User} from "../models/User"; // adapte le chemin vers ton modèle
import { connectDB } from '../config/db';
dotenv.config();

async function clearUsers() {
  try {
    await connectDB();
    const result = await User.deleteMany({});
    console.log(`✅ ${result.deletedCount} utilisateurs supprimés`);
  } catch (err) {
    console.error("❌ Erreur :", err);
    process.exit(1);
  }
}

clearUsers();
