import { Schema, model, Document } from 'mongoose'

export type PerfilUsuario = 'paciente' | 'secretario'

export interface IUsuario extends Document {
  nome: string
  email: string
  senha: string
  perfil: PerfilUsuario
  criadoEm: Date
}

const usuarioSchema = new Schema<IUsuario>(
  {
    nome: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    senha: { type: String, required: true },
    perfil: { type: String, enum: ['paciente', 'secretario'], default: 'paciente' }
  },
  {
    timestamps: { createdAt: 'criadoEm', updatedAt: false },
    versionKey: false
  }
)

export const Usuario = model<IUsuario>('Usuario', usuarioSchema)
