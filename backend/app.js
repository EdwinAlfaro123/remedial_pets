import express from "express";
import petsRoutes from "./src/routes/pet.js"
import cookieParser from "cookie-parser";

//Creo una constante que es igual a
//La libreria Express
const app = express();

app.use(cookieParser())

//Para que la API acepte json
app.use(express.json())

app.use("/api/pet", petsRoutes)

export default app;