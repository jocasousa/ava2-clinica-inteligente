import { z } from 'zod'

export const schemaCadastro = z.object({
  nome: z.string().min(3, 'Informe o nome completo.'),
  email: z.string().email('Informe um e-mail válido.'),
  senha: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.'),
  perfil: z.enum(['paciente', 'secretario']).default('paciente')
})

export const schemaLogin = z.object({
  email: z.string().email('Informe um e-mail válido.'),
  senha: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.')
})

export const schemaAgendamento = z.object({
  especialidade: z.string().min(3, 'Informe a especialidade desejada.'),
  dataConsulta: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida. Use o formato AAAA-MM-DD.'),
  horario: z.string().regex(/^\d{2}:\d{2}$/, 'Horário inválido. Use o formato HH:MM.'),
  cep: z.string().min(8, 'Informe um CEP válido.'),
  numero: z.string().min(1, 'Informe o número do endereço.'),
  complemento: z.string().optional(),
  motivoConsulta: z.string().max(250, 'O motivo deve ter no máximo 250 caracteres.').optional()
})

export const schemaAtualizacaoStatus = z.object({
  status: z.enum(['agendada', 'confirmada', 'cancelada', 'concluida'])
})
