import conection from "./database/database.js";
import express from "express";
import cors from "cors";

//Rutas
import characters from "./routes/characters.js"

const app = express(); //Inicializador (Back)
(async () => {
  try {
    //verifica crendenciales
    await conection.authenticate();
    await conection.sync(); //conexión
    console.log("Conectado a la BD")
  } catch (error) {
    console.log("Error al iniciar la BD: ", error);
  }
})();

const corsOptions = {
    origin: [
        "http://localhost:3000",
    ],
    methods: [
        "GET",
        "POST",
        "PUT",
        "DELETE",
        "PATCH",
    ],
    allowedHeaders: ["Content-Type", "Authorization", "user-agent"],
    credentials: true
}

//Baxkend (App) tienes que usar corsoptions
app.use(cors(corsOptions))
app.use(express.json()); //para recibirlos en json
app.use("/characters", characters);


//Inicializar server
const server = app.listen(3003, () => {
    console.log("Server corriendo en: 3003")
})
