import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('clinica_token') || '',
    usuario: JSON.parse(localStorage.getItem('clinica_usuario') || 'null')
  }),
  getters: {
    estaAutenticado: (state) => Boolean(state.token),
    eSecretario: (state) => state.usuario?.perfil === 'secretario'
  },
  actions: {
    salvarSessao(token, usuario) {
      this.token = token
      this.usuario = usuario
      localStorage.setItem('clinica_token', token)
      localStorage.setItem('clinica_usuario', JSON.stringify(usuario))
    },
    sair() {
      this.token = ''
      this.usuario = null
      localStorage.removeItem('clinica_token')
      localStorage.removeItem('clinica_usuario')
    }
  }
})
