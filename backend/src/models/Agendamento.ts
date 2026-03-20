import { Schema, model, Document, Types } from 'mongoose'

export type StatusAgendamento = 'agendada' | 'confirmada' | 'cancelada' | 'concluida'

export interface IAgendamento extends Document {
  pacienteId: Types.ObjectId
  nomePaciente: string
  emailPaciente: string
  especialidade: string
  dataConsulta: string
  horario: string
  cep: string
  logradouro: string
  bairro: string
  cidade: string
  uf: string
  numero: string
  complemento?: string
  motivoConsulta?: string
  status: StatusAgendamento
  alertaClima: string
  criadoEm: Date
}

const agendamentoSchema = new Schema<IAgendamento>(
  {
    pacienteId: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    nomePaciente: { type: String, required: true },
    emailPaciente: { type: String, required: true },
    especialidade: { type: String, required: true },
    dataConsulta: { type: String, required: true },
    horario: { type: String, required: true },
    cep: { type: String, required: true },
    logradouro: { type: String, required: true },
    bairro: { type: String, required: true },
    cidade: { type: String, required: true },
    uf: { type: String, required: true },
    numero: { type: String, required: true },
    complemento: { type: String },
    motivoConsulta: { type: String },
    status: { type: String, enum: ['agendada', 'confirmada', 'cancelada', 'concluida'], default: 'agendada' },
    alertaClima: { type: String, required: true }
  },
  {
    timestamps: { createdAt: 'criadoEm', updatedAt: false },
    versionKey: false
  }
)

agendamentoSchema.index({ dataConsulta: 1, horario: 1 }, { unique: true })

export const Agendamento = model<IAgendamento>('Agendamento', agendamentoSchema)
