import CreateCuentaUseCase from "../../application/use-cases/CreateCuenta.js"
import DeleteCuentaUseCase from "../../application/use-cases/DeleteCuenta.js"
import GetCuentaUseCase from "../../application/use-cases/GetCuenta.js"
import GetCuentaByIdUseCase from "../../application/use-cases/GetCuentaById.js"
import UpdateCuentaUseCase from "../../application/use-cases/UpdateCuenta.js"
import CuentaRepositoryMongo from "../../infrastructure/CuentaRepositoryMongo.js"

const cuentaRepository = new CuentaRepositoryMongo()

export const CreateCuenta = async (req, res) => {
    try {
    const useCase = new CreateCuentaUseCase(cuentaRepository)
        const Cuenta = await useCase.execute(req.body)
        res.status(201).json(Cuenta)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

export const GetCuenta = async (req, res) => {
    try {
    const useCase = new GetCuentaUseCase(cuentaRepository)
        const cuentas = await useCase.execute()
        res.json(cuentas)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

export const GetCuentaById = async (req, res) => {
    try {
    const useCase = new GetCuentaByIdUseCase(cuentaRepository)
        const cuenta = await useCase.execute(req.params.id)
        res.json(cuenta)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

export const UpdateCuenta = async (req, res) => {
    try {
        console.log('UpdateCuenta - params:', req.params);
        console.log('UpdateCuenta - body:', req.body);
        const useCase = new UpdateCuentaUseCase(cuentaRepository);
        const cuenta = await useCase.execute(req.params.id, req.body);
        if (!cuenta) {
            console.log('Cuenta no encontrada para actualizar:', req.params.id);
            return res.status(404).json({ message: "Cuenta no encontrada" });
        }
        res.json(cuenta);
    } catch (err) {
        console.error('Error en UpdateCuenta:', err);
        res.status(500).json({ error: err.message, stack: err.stack });
    }
}

export const DeleteCuenta = async (req, res) => {
    try {
        const useCase = new DeleteCuentaUseCase(cuentaRepository);
        const result = await useCase.execute(req.params.id);
        console.log('DeleteCuenta - params:', req.params);
        if (!result) {
            console.log('Cuenta no encontrada para eliminar:', req.params.id);
            return res.status(404).json({ message: "Cuenta no encontrada" });
        }
        res.json({ message: "Cuenta eliminada" });
    } catch (err) {
        console.error('Error en DeleteCuenta:', err);
        res.status(500).json({ error: err.message, stack: err.stack });
    }
}