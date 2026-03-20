import dotenv from 'dotenv'

dotenv.config()

export const ambiente = {
  porta: Number(process.env.PORT || 3000),
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/clinica_inteligente',
  jwtSecret: process.env.JWT_SECRET || 'clinica_inteligente_segredo',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  openWeatherApiKey: process.env.OPENWEATHER_API_KEY || ''
}
