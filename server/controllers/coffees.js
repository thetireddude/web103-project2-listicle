import { pool } from '../config/database.js'

export async function getCoffees(req, res) {
  try {
    const results = await pool.query('SELECT * FROM coffees ORDER BY id ASC')
    res.status(200).json(results.rows)
  } catch (error) {
    res.status(409).json({ error: error.message })
  }
}

export async function getCoffeeBySlug(req, res) {
  try {
    const { slug } = req.params
    const results = await pool.query(
      'SELECT * FROM coffees WHERE slug = $1 LIMIT 1',
      [slug]
    )
    if (!results.rows[0]) {
      return res.status(404).json({ error: 'Coffee not found' })
    }
    res.status(200).json(results.rows[0])
  } catch (error) {
    res.status(409).json({ error: error.message })
  }
}
