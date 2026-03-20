import { Router } from 'express'
import { atualizarStatus, consultarEnderecoPorCep, criarAgendamento, listarAgendamentos } from '../controllers/agendamentoController'
import { autenticar, somenteSecretario } from '../middlewares/autenticacao'

const router = Router()

router.get('/cep/:cep', autenticar, consultarEnderecoPorCep)
router.post('/', autenticar, criarAgendamento)
router.get('/', autenticar, listarAgendamentos)
router.patch('/:id/status', autenticar, somenteSecretario, atualizarStatus)

export default router
