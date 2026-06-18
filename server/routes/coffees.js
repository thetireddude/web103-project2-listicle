import { Router } from 'express'
import { coffees } from '../data/coffees.js'

const router = Router()

router.get('/coffees', (req, res) => {
  res.json(coffees)
})

router.get('/coffee/:slug', (req, res) => {
  const coffee = coffees.find(c => c.slug === req.params.slug)
  if (!coffee) return res.status(404).json({ error: 'Coffee not found' })
  res.json(coffee)
})

export default router
