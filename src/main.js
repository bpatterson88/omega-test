import './style.css'

const BUILD_TIME = new Date().toLocaleString()

document.querySelector('#app').innerHTML = `
  <main class="card">
    <p class="eyebrow">deployment #<span id="lucky">?</span></p>
    <h1>It works.<span class="cursor">_</span></h1>
    <p class="lede">
      That's it. That's the whole website. It exists so someone,
      somewhere, can watch a green checkmark appear.
    </p>

    <button id="poke">poke it</button>
    <p id="reaction" class="reaction">&nbsp;</p>

    <footer>
      <span>built ${BUILD_TIME}</span>
      <span>no analytics, no cookies, no ambitions</span>
    </footer>
  </main>
`

// A number that means nothing, presented with confidence.
document.querySelector('#lucky').textContent = Math.floor(Math.random() * 900 + 100)

const reactions = [
  'ow.',
  'still here.',
  'yes, it renders. we been knew.',
  'this counts as testing, technically.',
  'please deploy responsibly.',
  'you again?',
  'poke count is not a KPI.',
]

let i = 0
const reaction = document.querySelector('#reaction')
document.querySelector('#poke').addEventListener('click', () => {
  reaction.textContent = reactions[i % reactions.length]
  i++
})
