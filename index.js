import app from "./app.js";
import { connecterDB } from "./config/database.js";



const demarrerServeur = async () => {
    await connecterDB();

    app.listen(process.env.PORT, () => {
        console.log(`Serveur démarré sur http://localhost:${process.env.PORT}`)
    })
};
demarrerServeur();