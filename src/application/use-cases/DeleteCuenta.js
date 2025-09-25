export default class DeleteCuenta {
    constructor(cuentaRepository) {
        this.cuentaRepository = cuentaRepository
    }

    async execute(nrdecuenta) {
        if (!nrdecuenta) {
            throw new Error("El número de cuenta es requerido")
        }
        return await this.cuentaRepository.delete(nrdecuenta)
    }
}