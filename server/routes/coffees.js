import { Router } from 'express'
import * as CoffeesController from '../controllers/coffees.js'

const router = Router()

router.get('/', CoffeesController.getCoffees)
router.get('/:slug', CoffeesController.getCoffeeBySlug)

export default router
