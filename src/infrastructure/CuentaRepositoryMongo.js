import mongoose from "mongoose";

const CuentaSchema = new mongoose.Schema({
    nrdecuenta: { type: String, required: true, unique: true },
    nombre: { type: String, required: true },
    saldo: { type: Number, required: true },
    totalTransacciones: { type: Number, default: 0 }
})

const CuentaModel = mongoose.model("cuenta", CuentaSchema)


class CuentaRepositoryMongo {

    async create(cuenta) {
        return await new CuentaModel(cuenta).save()
    }

    async findAll() {
        return await CuentaModel.find()
    }

    async findById(nrdecuenta) {
        return await CuentaModel.findOne({ nrdecuenta })
    }

    async update(nrdecuenta, cuenta) {
        return await CuentaModel.findOneAndUpdate(
            {nrdecuenta},
            { ...cuenta, $inc: {totalTransacciones: 1}},
            {new: true}
        )
    }

    async delete(nrdecuenta) {
        return await CuentaModel.findOneAndDelete({ nrdecuenta })
    }

}

export default CuentaRepositoryMongo