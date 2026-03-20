<template>
  <div :class="['pagina', { 'pagina-auth': !auth.estaAutenticado }]">
    <header :class="['cabecalho', { 'cabecalho-auth': !auth.estaAutenticado }]">
      <div>
        <p class="etiqueta">Sistema de Atendimento Inteligente</p>
        <h1>Clínica Médica Vida Plena</h1>
        <p class="subtitulo">Agendamentos, endereço por CEP, alerta de clima e painel administrativo.</p>
      </div>
      <div class="acoes-cabecalho" v-if="auth.estaAutenticado">
        <span class="boas-vindas">Olá, {{ auth.usuario.nome }} ({{ auth.usuario.perfil }})</span>
        <button class="botao-secundario" @click="fazerLogout">Sair</button>
      </div>
    </header>

    <nav class="abas" v-if="auth.estaAutenticado">
      <button :class="['aba', { ativa: abaAtual === 'agendamento' }]" @click="abaAtual = 'agendamento'">Agendamento</button>
      <button :class="['aba', { ativa: abaAtual === 'painel' }]" @click="abrirPainel">Painel</button>
    </nav>

    <section :class="['grade', { 'grade-auth': !auth.estaAutenticado }]">
      <article :class="['cartao', { 'cartao-auth': !auth.estaAutenticado }]" v-if="abaAtual === 'login'">
        <h2>Entrar no sistema</h2>
        <form class="formulario" @submit.prevent="submitLogin">
          <label>
            E-mail
            <input v-model="formLogin.email" type="email" placeholder="voce@exemplo.com" required />
          </label>
          <label>
            Senha
            <input v-model="formLogin.senha" type="password" placeholder="Digite sua senha" required />
          </label>
          <button class="botao-primario" type="submit">Entrar</button>
          <p v-if="mensagemLogin" class="mensagem sucesso">{{ mensagemLogin }}</p>
          <p v-if="erroLogin" class="mensagem erro">{{ erroLogin }}</p>
        </form>
        <div class="troca-autenticacao">
          <span>Ainda não tem conta?</span>
          <button class="link-acao" type="button" @click="abaAtual = 'cadastro'">Cadastrar agora</button>
        </div>
      </article>

      <article :class="['cartao', { 'cartao-auth': !auth.estaAutenticado }]" v-if="abaAtual === 'cadastro'">
        <h2>Criar conta</h2>
        <form class="formulario" @submit.prevent="submitCadastro">
          <label>
            Nome completo
            <input v-model="formCadastro.nome" type="text" placeholder="Nome do usuário" required />
          </label>
          <label>
            E-mail
            <input v-model="formCadastro.email" type="email" placeholder="voce@exemplo.com" required />
          </label>
          <label>
            Senha
            <input v-model="formCadastro.senha" type="password" placeholder="No mínimo 6 caracteres" required />
          </label>
          <label>
            Perfil
            <select v-model="formCadastro.perfil">
              <option value="paciente">Paciente</option>
              <option value="secretario">Secretário</option>
            </select>
          </label>
          <button class="botao-primario" type="submit">Cadastrar</button>
          <p v-if="mensagemCadastro" class="mensagem sucesso">{{ mensagemCadastro }}</p>
          <p v-if="erroCadastro" class="mensagem erro">{{ erroCadastro }}</p>
        </form>
        <div class="troca-autenticacao">
          <span>Já possui conta?</span>
          <button class="link-acao" type="button" @click="abaAtual = 'login'">Voltar para login</button>
        </div>
      </article>

      <article class="cartao cartao-largo" v-if="abaAtual === 'agendamento' && auth.estaAutenticado">
        <h2>Novo agendamento</h2>
        <form class="formulario formulario-duas-colunas" @submit.prevent="submitAgendamento">
          <label>
            Especialidade
            <select v-model="formAgendamento.especialidade">
              <option>Clínico geral</option>
              <option>Pediatria</option>
              <option>Dermatologia</option>
              <option>Cardiologia</option>
              <option>Ortopedia</option>
            </select>
          </label>
          <label>
            Data da consulta
            <input v-model="formAgendamento.dataConsulta" type="date" required />
          </label>
          <label>
            Horário
            <input v-model="formAgendamento.horario" type="time" required />
          </label>
          <label>
            CEP
            <div class="linha-inline">
              <input v-model="formAgendamento.cep" type="text" placeholder="00000000" maxlength="9" required />
              <button class="botao-secundario" type="button" @click="preencherEndereco">Buscar CEP</button>
            </div>
          </label>
          <label>
            Logradouro
            <input :value="endereco.logradouro" type="text" disabled />
          </label>
          <label>
            Bairro
            <input :value="endereco.bairro" type="text" disabled />
          </label>
          <label>
            Cidade
            <input :value="endereco.cidade" type="text" disabled />
          </label>
          <label>
            UF
            <input :value="endereco.uf" type="text" disabled />
          </label>
          <label>
            Número
            <input v-model="formAgendamento.numero" type="text" placeholder="Número" required />
          </label>
          <label>
            Complemento
            <input v-model="formAgendamento.complemento" type="text" placeholder="Opcional" />
          </label>
          <label class="campo-grande">
            Motivo da consulta
            <textarea v-model="formAgendamento.motivoConsulta" rows="4" placeholder="Descreva brevemente o motivo"></textarea>
          </label>
          <div class="acoes-formulario campo-grande">
            <button class="botao-primario" type="submit">Agendar consulta</button>
          </div>
          <p v-if="mensagemAgendamento" class="mensagem sucesso campo-grande">{{ mensagemAgendamento }}</p>
          <p v-if="erroAgendamento" class="mensagem erro campo-grande">{{ erroAgendamento }}</p>
        </form>
      </article>

      <article class="cartao cartao-largo" v-if="abaAtual === 'painel' && auth.estaAutenticado">
        <div class="linha-titulo">
          <h2>Painel de atendimentos</h2>
          <button class="botao-secundario" @click="carregarAgendamentos">Atualizar lista</button>
        </div>
        <p class="observacao">Pacientes veem apenas seus próprios agendamentos. Secretários podem gerenciar todos.</p>
        <div v-if="agendamentos.length === 0" class="vazio">Nenhum agendamento encontrado.</div>
        <div class="lista-agendamentos">
          <div class="item-agendamento" v-for="item in agendamentos" :key="item._id">
            <div>
              <strong>{{ item.nomePaciente }}</strong>
              <p>{{ item.especialidade }} • {{ item.dataConsulta }} às {{ item.horario }}</p>
              <p>{{ item.logradouro }}, {{ item.numero }} - {{ item.bairro }} / {{ item.cidade }} - {{ item.uf }}</p>
              <p><b>Clima:</b> {{ item.alertaClima }}</p>
              <p><b>Status:</b> {{ item.status }}</p>
            </div>
            <div class="acoes-status" v-if="auth.eSecretario">
              <select :value="item.status" @change="alterarStatus(item._id, $event.target.value)">
                <option value="agendada">Agendada</option>
                <option value="confirmada">Confirmada</option>
                <option value="cancelada">Cancelada</option>
                <option value="concluida">Concluída</option>
              </select>
            </div>
          </div>
        </div>
        <p v-if="mensagemPainel" class="mensagem sucesso">{{ mensagemPainel }}</p>
        <p v-if="erroPainel" class="mensagem erro">{{ erroPainel }}</p>
      </article>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useAuthStore } from './stores/auth'
import { atualizarStatusAgendamento, buscarEndereco, cadastrarUsuario, criarAgendamento, fazerLogin, listarAgendamentos } from './services/api'

const auth = useAuthStore()
const abaAtual = ref(auth.estaAutenticado ? 'agendamento' : 'login')
const agendamentos = ref([])

const formLogin = reactive({ email: '', senha: '' })
const formCadastro = reactive({ nome: '', email: '', senha: '', perfil: 'paciente' })
const formAgendamento = reactive({
  especialidade: 'Clínico geral',
  dataConsulta: '',
  horario: '',
  cep: '',
  numero: '',
  complemento: '',
  motivoConsulta: ''
})
const endereco = reactive({ logradouro: '', bairro: '', cidade: '', uf: '' })

const mensagemLogin = ref('')
const erroLogin = ref('')
const mensagemCadastro = ref('')
const erroCadastro = ref('')
const mensagemAgendamento = ref('')
const erroAgendamento = ref('')
const mensagemPainel = ref('')
const erroPainel = ref('')

function limparMensagens() {
  mensagemLogin.value = ''
  erroLogin.value = ''
  mensagemCadastro.value = ''
  erroCadastro.value = ''
  mensagemAgendamento.value = ''
  erroAgendamento.value = ''
  mensagemPainel.value = ''
  erroPainel.value = ''
}

async function submitCadastro() {
  limparMensagens()
  try {
    const resposta = await cadastrarUsuario(formCadastro)
    mensagemCadastro.value = resposta.mensagem
    Object.assign(formCadastro, { nome: '', email: '', senha: '', perfil: 'paciente' })
    abaAtual.value = 'login'
  } catch (error) {
    erroCadastro.value = error.message
  }
}

async function submitLogin() {
  limparMensagens()
  try {
    const resposta = await fazerLogin(formLogin)
    auth.salvarSessao(resposta.token, resposta.usuario)
    mensagemLogin.value = resposta.mensagem
    abaAtual.value = 'agendamento'
    await carregarAgendamentos()
  } catch (error) {
    erroLogin.value = error.message
  }
}

async function preencherEndereco() {
  limparMensagens()
  try {
    const resposta = await buscarEndereco(formAgendamento.cep, auth.token)
    Object.assign(endereco, resposta)
    mensagemAgendamento.value = 'Endereço carregado com sucesso.'
  } catch (error) {
    erroAgendamento.value = error.message
  }
}

async function submitAgendamento() {
  limparMensagens()
  try {
    const respostaCep = !endereco.cidade ? await buscarEndereco(formAgendamento.cep, auth.token) : endereco
    Object.assign(endereco, respostaCep)
    const payload = { ...formAgendamento }
    const resposta = await criarAgendamento(payload, auth.token)
    mensagemAgendamento.value = `${resposta.mensagem} ${resposta.agendamento.alertaClima}`
    Object.assign(formAgendamento, {
      especialidade: 'Clínico geral',
      dataConsulta: '',
      horario: '',
      cep: '',
      numero: '',
      complemento: '',
      motivoConsulta: ''
    })
    Object.assign(endereco, { logradouro: '', bairro: '', cidade: '', uf: '' })
    await carregarAgendamentos()
  } catch (error) {
    erroAgendamento.value = error.message
  }
}

async function carregarAgendamentos() {
  limparMensagens()
  try {
    agendamentos.value = await listarAgendamentos(auth.token)
  } catch (error) {
    erroPainel.value = error.message
  }
}

async function alterarStatus(id, status) {
  limparMensagens()
  try {
    const resposta = await atualizarStatusAgendamento(id, status, auth.token)
    mensagemPainel.value = resposta.mensagem
    await carregarAgendamentos()
  } catch (error) {
    erroPainel.value = error.message
  }
}

async function abrirPainel() {
  abaAtual.value = 'painel'
  await carregarAgendamentos()
}

function fazerLogout() {
  auth.sair()
  abaAtual.value = 'login'
  limparMensagens()
}
</script>
