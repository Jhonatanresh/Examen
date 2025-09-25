import "dotenv/config.js";
import express from "express";
import cors from "cors";
import connectDB from "./src/config/database.js";

import cuentaRoutes from "./src/interfaces/routes/cuentaRoutes.js";

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use("/api/cuentas", cuentaRoutes)

connectDB()
    .then(() => {
        app.listen(PORT, () =>
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        )
    })
    .catch((err) => {
        console.error("Error al conectar con la base de datos:", err.message)
        process.exit(1)
    })

export default app