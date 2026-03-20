import jwt from 'jsonwebtoken'
import { ambiente } from '../config/ambiente'
import { PerfilUsuario } from '../models/Usuario'

interface PayloadToken {
  id: string
  nome: string
  email: string
  perfil: PerfilUsuario
}

export function gerarToken(payload: PayloadToken) {
  return jwt.sign(payload, ambiente.jwtSecret, { expiresIn: '8h' })
}
