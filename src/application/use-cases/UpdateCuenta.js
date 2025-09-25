export default class UpdateCuenta {

    constructor(cuentaRepository) {
        this.cuentaRepository = cuentaRepository
    }

    async execute(nrdecuenta, cuentaData) {
        if(!nrdecuenta) {
            throw new Error("El número de cuenta es requerido")
        }
        return await this.cuentaRepository.update(nrdecuenta, cuentaData)
    }
}