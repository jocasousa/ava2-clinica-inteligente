import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { ambiente } from '../config/ambiente'
import { PerfilUsuario } from '../models/Usuario'

export interface RequisicaoAutenticada extends Request {
  usuario?: {
    id: string
    nome: string
    email: string
    perfil: PerfilUsuario
  }
}

export function autenticar(req: RequisicaoAutenticada, res: Response, next: NextFunction) {
  const cabecalho = req.headers.authorization

  if (!cabecalho) {
    return res.status(401).json({ mensagem: 'Token não informado.' })
  }

  const token = cabecalho.split(' ')[1]

  try {
    const usuario = jwt.verify(token, ambiente.jwtSecret) as RequisicaoAutenticada['usuario']
    req.usuario = usuario
    next()
  } catch (error) {
    return res.status(401).json({ mensagem: 'Token inválido ou expirado.' })
  }
}

export function somenteSecretario(req: RequisicaoAutenticada, res: Response, next: NextFunction) {
  if (!req.usuario || req.usuario.perfil !== 'secretario') {
    return res.status(403).json({ mensagem: 'Acesso permitido apenas para secretários.' })
  }

  next()
}
