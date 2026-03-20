import axios from 'axios'

interface RespostaCep {
  cep: string
  logradouro: string
  bairro: string
  localidade: string
  uf: string
  erro?: boolean
}

export async function consultarCep(cep: string) {
  const cepLimpo = cep.replace(/\D/g, '')
  const { data } = await axios.get<RespostaCep>(`https://viacep.com.br/ws/${cepLimpo}/json/`)

  if (data.erro) {
    throw new Error('CEP não encontrado.')
  }

  return {
    cep: data.cep,
    logradouro: data.logradouro,
    bairro: data.bairro,
    cidade: data.localidade,
    uf: data.uf
  }
}
