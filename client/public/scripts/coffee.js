async function loadCoffee() {
  const slug = window.location.pathname.replace('/', '')

  const res = await fetch(`/coffee/${slug}`)

  if (!res.ok) {
    window.location = '/404.html'
    return
  }

  const coffee = await res.json()
  document.title = coffee.name

  const main = document.getElementById('coffee-content')
  main.innerHTML = `
    <div class="coffee-detail">
      <img src="${coffee.image}" alt="${coffee.name}" />
      <div class="coffee-info">
        <h1>${coffee.name}</h1>
        <ul class="coffee-attrs">
          <li><strong>Flavor:</strong> ${coffee.flavor}</li>
          <li><strong>Aroma:</strong> ${coffee.aroma}</li>
          <li><strong>Acidity:</strong> ${coffee.acidity}</li>
          <li><strong>Aftertaste:</strong> ${coffee.aftertaste}</li>
          <li><strong>Sweetness:</strong> ${coffee.sweetness}</li>
        </ul>
        <a class="back-link" href="/#coffee-list">&larr; Back to all coffees</a>
      </div>
    </div>
  `
}

loadCoffee()
