const header = document.getElementById('site-header')

header.innerHTML = `
  <nav class="site-header">
    <a class="header-logo" href="/">
      <span>&#9749;</span>
      <h1>Coffee Compass</h1>
    </a>
    <div class="header-nav">
      <button onclick="window.location = '/'">Home</button>
    </div>
  </nav>
`
