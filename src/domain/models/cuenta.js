/**
 * @class Cuenta
 * @property {string} nrdecuenta
 * @property {string} nombre
 * @property {string} saldo
 */

export default class Cuenta {
    /**
     * @param {Object} param
     * @param {string} param.nrdecuenta
     * @param {string} param.nombre
     * @param {string} param.saldo
     */

    constructor({ nrdecuenta, nombre, saldo }) {
        this.nrdecuenta = nrdecuenta
        this.nombre = nombre
        this.saldo = saldo
    }
}