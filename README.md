# Sistema de Atendimento Inteligente para Clínicas Médicas

Projeto acadêmico completo com frontend em Vue.js e backend em Node.js + Express + TypeScript.

## Funcionalidades implementadas

- Cadastro e login com senha criptografada.
- Autenticação JWT para proteger rotas privadas.
- Agendamento de consultas com verificação de horário disponível.
- Consulta automática de endereço pelo CEP usando ViaCEP.
- Alerta de clima para o dia da consulta usando OpenWeather.
- Painel administrativo para secretários gerenciarem os atendimentos.
- Banco de dados MongoDB para persistência dos usuários e agendamentos.

## Estrutura do projeto

```text
clinica-inteligente/
├── backend/
└── frontend/
```

## Protótipo resumido das telas

- **Tela de login:** acesso ao sistema com e-mail e senha.
- **Tela de cadastro:** criação de contas para paciente e secretário.
- **Tela de agendamento:** formulário com especialidade, data, horário, CEP e motivo da consulta.
- **Painel administrativo:** listagem dos atendimentos e atualização de status.

## Tecnologias utilizadas

### Backend
- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Zod
- Axios

### Frontend
- Vue 3
- Vite
- Pinia
- CSS puro

## APIs externas

- **ViaCEP** para preenchimento automático do endereço.
- **OpenWeather** para verificar se há previsão de chuva na data da consulta.

## Como executar o backend

```bash
cd backend
cp .env.exemplo .env
npm install
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

Endpoint de teste:

```text
GET http://localhost:3000/api/saude
```

## Como executar o frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:5173
```

## Variáveis de ambiente do backend

Arquivo `.env`:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/clinica_inteligente
JWT_SECRET=sua_chave_super_secreta
FRONTEND_URL=http://localhost:5173
OPENWEATHER_API_KEY=sua_chave_openweather
```

## Observações importantes

- Para o alerta de clima funcionar de verdade, é necessário cadastrar uma chave da OpenWeather no `.env`.
- Se a data da consulta estiver muito distante, o serviço gratuito de clima pode não trazer previsão para aquele dia.
- O sistema usa perfil de usuário para limitar o acesso ao painel administrativo.

## Rotas principais da API

### Autenticação
- `POST /api/auth/cadastro`
- `POST /api/auth/login`

### Agendamentos
- `GET /api/agendamentos/cep/:cep`
- `POST /api/agendamentos`
- `GET /api/agendamentos`
- `PATCH /api/agendamentos/:id/status`

## Exemplo de cadastro

```json
{
  "nome": "Maria da Silva",
  "email": "maria@email.com",
  "senha": "123456",
  "perfil": "paciente"
}
```

## Exemplo de login

```json
{
  "email": "maria@email.com",
  "senha": "123456"
}
```

## Exemplo de agendamento

```json
{
  "especialidade": "Cardiologia",
  "dataConsulta": "2026-03-25",
  "horario": "09:00",
  "cep": "01001000",
  "numero": "120",
  "complemento": "Sala 4",
  "motivoConsulta": "Consulta de rotina"
}
```

## Link do github
https://github.com/jocasousa/ava2-clinica-inteligente