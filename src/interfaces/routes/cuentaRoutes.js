import { Router } from "express";
import {
    CreateCuenta,
    GetCuenta,
    GetCuentaById,
    UpdateCuenta,
    DeleteCuenta
} from "../controllers/CuentaControllers.js";

const router = Router()

router.post("/", CreateCuenta)
router.get("/", GetCuenta)
router.get("/:id", GetCuentaById)
router.put("/:id", UpdateCuenta)
router.delete("/:id", DeleteCuenta)

export default router