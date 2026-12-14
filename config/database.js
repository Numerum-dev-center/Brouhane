import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();
export const connecterDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Connexion réussi !");
    } catch(erreur) {
        throw new Error("Une erreur interne est survenue !");
    }
};