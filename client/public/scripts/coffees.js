async function loadCoffees() {
  const grid = document.getElementById('coffee-grid')

  const res = await fetch('/coffees')
  const coffees = await res.json()

  coffees.forEach(coffee => {
    const card = document.createElement('div')
    card.className = 'card'
    card.innerHTML = `
      <img src="${coffee.image}" alt="${coffee.name}" />
      <div class="card-body">
        <h3>${coffee.name}</h3>
        <p><strong>Flavor:</strong> ${coffee.flavor}</p>
        <p><strong>Aroma:</strong> ${coffee.aroma}</p>
        <a class="read-more" href="/${coffee.slug}">Read More &rarr;</a>
      </div>
    `
    grid.appendChild(card)
  })
}

loadCoffees()
