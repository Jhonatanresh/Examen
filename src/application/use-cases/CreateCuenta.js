export default class CreateCuenta {

    constructor(cuentaRepository) {
        this.cuentaRepository = cuentaRepository
    }

    async execute(cuenta) {
        if (!cuenta.nrdecuenta || !cuenta.nombre || !cuenta.saldo) {
            throw new Error("todo es requerido")
        }
        return await this.cuentaRepository.create(cuenta);
    }
}