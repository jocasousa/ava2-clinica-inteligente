import axios from 'axios'
import { ambiente } from '../config/ambiente'

interface RespostaClimaAtual {
  weather?: Array<{ main?: string; description?: string }>
  main?: { temp?: number }
}

function removerAcentos(texto: string) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

async function buscarClimaAtualPorCidade(cidade: string) {
  const url = 'https://api.openweathermap.org/data/2.5/weather'
  const cidadeSemAcento = removerAcentos(cidade)
  const tentativas = Array.from(new Set([`${cidade},BR`, cidade, `${cidadeSemAcento},BR`, cidadeSemAcento]))

  for (const termoBusca of tentativas) {
    try {
      const { data } = await axios.get<RespostaClimaAtual>(url, {
        params: {
          q: termoBusca,
          appid: ambiente.openWeatherApiKey,
          units: 'metric',
          lang: 'pt_br'
        }
      })

      return data
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        continue
      }

      throw error
    }
  }

  throw new Error('Cidade não encontrada')
}

export async function obterAlertaClima(cidade: string, _dataConsulta: string) {
  if (!ambiente.openWeatherApiKey) {
    return 'Previsão do clima não configurada. Cadastre a chave da OpenWeather no arquivo .env.'
  }

  try {
    const data = await buscarClimaAtualPorCidade(cidade)
    const climaMain = (data.weather?.[0]?.main || '').toLowerCase()
    const climaDescricao = (data.weather?.[0]?.description || '').toLowerCase()
    const temperatura = data.main?.temp
    const temChuva = climaMain.includes('rain') || climaDescricao.includes('chuva')
    const textoTemperatura = Number.isFinite(temperatura)
      ? ` Temperatura atual aproximada: ${Math.round(Number(temperatura))}°C.`
      : ''

    return temChuva
      ? `Condição atual com indicação de chuva em ${cidade}. Oriente o paciente a sair com antecedência.${textoTemperatura}`
      : `Sem indicação de chuva no momento em ${cidade}.${textoTemperatura}`
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return `Não foi possível localizar a cidade ${cidade} na OpenWeather. Tente informar a cidade sem acentos.`
    }

    return 'Não foi possível consultar a previsão do clima no momento.'
  }
}
