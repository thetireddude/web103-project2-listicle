import './config/dotenv.js'
import express from 'express'
import coffeeRouter from './routes/coffees.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())
app.use('/coffees', coffeeRouter)
app.use('/coffee', coffeeRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
