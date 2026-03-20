const URL_API = 'http://localhost:3000/api'

async function tratarResposta(resposta) {
  const dados = await resposta.json().catch(() => ({}))

  if (!resposta.ok) {
    throw new Error(dados.mensagem || 'Não foi possível concluir a operação.')
  }

  return dados
}

export async function cadastrarUsuario(payload) {
  const resposta = await fetch(`${URL_API}/auth/cadastro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  return tratarResposta(resposta)
}

export async function fazerLogin(payload) {
  const resposta = await fetch(`${URL_API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  return tratarResposta(resposta)
}

export async function buscarEndereco(cep, token) {
  const resposta = await fetch(`${URL_API}/agendamentos/cep/${cep}`, {
    headers: { Authorization: `Bearer ${token}` }
  })

  return tratarResposta(resposta)
}

export async function criarAgendamento(payload, token) {
  const resposta = await fetch(`${URL_API}/agendamentos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  })

  return tratarResposta(resposta)
}

export async function listarAgendamentos(token) {
  const resposta = await fetch(`${URL_API}/agendamentos`, {
    headers: { Authorization: `Bearer ${token}` }
  })

  return tratarResposta(resposta)
}

export async function atualizarStatusAgendamento(id, status, token) {
  const resposta = await fetch(`${URL_API}/agendamentos/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ status })
  })

  return tratarResposta(resposta)
}
