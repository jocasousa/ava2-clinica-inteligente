import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import { Usuario } from '../models/Usuario'
import { gerarToken } from '../utils/jwt'
import { schemaCadastro, schemaLogin } from '../utils/validacoes'

export async function cadastrar(req: Request, res: Response) {
  const validacao = schemaCadastro.safeParse(req.body)

  if (!validacao.success) {
    return res.status(400).json({ mensagem: 'Dados inválidos.', erros: validacao.error.flatten().fieldErrors })
  }

  const { nome, email, senha, perfil } = validacao.data

  const usuarioExistente = await Usuario.findOne({ email })
  if (usuarioExistente) {
    return res.status(409).json({ mensagem: 'Já existe um usuário com esse e-mail.' })
  }

  const senhaCriptografada = await bcrypt.hash(senha, 10)
  const usuario = await Usuario.create({ nome, email, senha: senhaCriptografada, perfil })

  return res.status(201).json({
    mensagem: 'Usuário cadastrado com sucesso.',
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil
    }
  })
}

export async function login(req: Request, res: Response) {
  const validacao = schemaLogin.safeParse(req.body)

  if (!validacao.success) {
    return res.status(400).json({ mensagem: 'Dados inválidos.', erros: validacao.error.flatten().fieldErrors })
  }

  const { email, senha } = validacao.data
  const usuario = await Usuario.findOne({ email })

  if (!usuario) {
    return res.status(401).json({ mensagem: 'E-mail ou senha inválidos.' })
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha)
  if (!senhaValida) {
    return res.status(401).json({ mensagem: 'E-mail ou senha inválidos.' })
  }

  const token = gerarToken({
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    perfil: usuario.perfil
  })

  return res.status(200).json({
    mensagem: 'Login realizado com sucesso.',
    token,
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      perfil: usuario.perfil
    }
  })
}
