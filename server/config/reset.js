import './dotenv.js'
import { pool } from './database.js'
import { coffees as coffeeData } from '../data/coffees.js'

async function createCoffeesTable() {
  await pool.query(`
    DROP TABLE IF EXISTS coffees;

    CREATE TABLE IF NOT EXISTS coffees (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      slug VARCHAR(255) UNIQUE NOT NULL,
      flavor TEXT NOT NULL,
      aroma TEXT NOT NULL,
      acidity TEXT NOT NULL,
      aftertaste TEXT NOT NULL,
      sweetness TEXT NOT NULL,
      image TEXT NOT NULL
    );
  `)
  console.log('coffees table created successfully')
}

async function seedCoffeesTable() {
  await createCoffeesTable()

  for (const coffee of coffeeData) {
    const insertQuery = {
      text: `
        INSERT INTO coffees (
          name,
          slug,
          flavor,
          aroma,
          acidity,
          aftertaste,
          sweetness,
          image
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      `,
      values: [
        coffee.name,
        coffee.slug,
        coffee.flavor,
        coffee.aroma,
        coffee.acidity,
        coffee.aftertaste,
        coffee.sweetness,
        coffee.image
      ]
    }
    await pool.query(insertQuery)
    console.log(`${coffee.name} inserted successfully`)
  }

  await pool.end()
}

seedCoffeesTable()
