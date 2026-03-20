import mongoose from 'mongoose'
import { ambiente } from './ambiente'

export async function conectarBanco() {
  await mongoose.connect(ambiente.mongoUri)
  console.log('Banco de dados conectado com sucesso.')
}
