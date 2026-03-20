import { Request, Response } from 'express'
import { Agendamento } from '../models/Agendamento'
import { consultarCep } from '../services/cepService'
import { obterAlertaClima } from '../services/climaService'
import { RequisicaoAutenticada } from '../middlewares/autenticacao'
import { schemaAgendamento, schemaAtualizacaoStatus } from '../utils/validacoes'

export async function criarAgendamento(req: RequisicaoAutenticada, res: Response) {
  const validacao = schemaAgendamento.safeParse(req.body)

  if (!validacao.success) {
    return res.status(400).json({ mensagem: 'Dados inválidos.', erros: validacao.error.flatten().fieldErrors })
  }

  if (!req.usuario) {
    return res.status(401).json({ mensagem: 'Usuário não autenticado.' })
  }

  const { especialidade, dataConsulta, horario, cep, numero, complemento, motivoConsulta } = validacao.data

  const horarioOcupado = await Agendamento.findOne({ dataConsulta, horario, status: { $ne: 'cancelada' } })
  if (horarioOcupado) {
    return res.status(409).json({ mensagem: 'Esse horário já está ocupado. Escolha outro horário.' })
  }

  const endereco = await consultarCep(cep)
  const alertaClima = await obterAlertaClima(endereco.cidade, dataConsulta)

  const agendamento = await Agendamento.create({
    pacienteId: req.usuario.id,
    nomePaciente: req.usuario.nome,
    emailPaciente: req.usuario.email,
    especialidade,
    dataConsulta,
    horario,
    cep: endereco.cep,
    logradouro: endereco.logradouro,
    bairro: endereco.bairro,
    cidade: endereco.cidade,
    uf: endereco.uf,
    numero,
    complemento,
    motivoConsulta,
    alertaClima
  })

  return res.status(201).json({
    mensagem: 'Consulta agendada com sucesso.',
    agendamento
  })
}

export async function listarAgendamentos(req: RequisicaoAutenticada, res: Response) {
  const filtro = req.usuario?.perfil === 'secretario' ? {} : { pacienteId: req.usuario?.id }
  const agendamentos = await Agendamento.find(filtro).sort({ dataConsulta: 1, horario: 1 })

  return res.status(200).json(agendamentos)
}

export async function atualizarStatus(req: Request, res: Response) {
  const validacao = schemaAtualizacaoStatus.safeParse(req.body)

  if (!validacao.success) {
    return res.status(400).json({ mensagem: 'Status inválido.' })
  }

  const agendamento = await Agendamento.findByIdAndUpdate(
    String(req.params.id),
    { status: validacao.data.status },
    { new: true }
  )

  if (!agendamento) {
    return res.status(404).json({ mensagem: 'Agendamento não encontrado.' })
  }

  return res.status(200).json({ mensagem: 'Status atualizado com sucesso.', agendamento })
}

export async function consultarEnderecoPorCep(req: Request, res: Response) {
  const endereco = await consultarCep(String(req.params.cep))
  return res.status(200).json(endereco)
}
