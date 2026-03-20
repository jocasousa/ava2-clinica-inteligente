import express, { NextFunction, Request, Response } from 'express'
import cors from 'cors'
import { conectarBanco } from './config/banco'
import { ambiente } from './config/ambiente'
import authRoutes from './routes/authRoutes'
import agendamentoRoutes from './routes/agendamentoRoutes'

const app = express()

app.use(
  cors({
    origin: ambiente.frontendUrl,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
)
app.use(express.json())

app.get('/api/saude', (_req, res) => {
  res.status(200).json({ mensagem: 'API da clínica funcionando.' })
})

app.use('/api/auth', authRoutes)
app.use('/api/agendamentos', agendamentoRoutes)

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  res.status(500).json({ mensagem: 'Erro interno do servidor.' })
})

conectarBanco()
  .then(() => {
    app.listen(ambiente.porta, () => {
      console.log(`Servidor executando na porta ${ambiente.porta}`)
    })
  })
  .catch((error) => {
    console.error('Não foi possível iniciar o servidor.', error)
  })
