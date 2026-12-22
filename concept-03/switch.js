const choices = [...document.querySelectorAll('.choices button')]
const pictures = [...document.querySelectorAll('figure > img')]
const title = document.querySelector('h1')
const guidance = document.querySelector('.prep p')
const states = [
  [
    "<span style=\"--scale:1em\">Vintage</span><span style=\"--last:1em\">furniture<b>.</b></span>",
    "Measure width, height and depth. Check doorways and tight turns along the way. Leave space to open the drawers."
  ],
  [
    "<span style=\"--scale:1em\">Details for</span><span style=\"--last:1em\">your home<b>.</b></span>",
    "Bring a daylight photo of your room to compare colors and finishes."
  ],
  [
    "<span style=\"--scale:1em\">Complete a</span><span style=\"--last:1em\">collection<b>.</b></span>",
    "Bring a photo of the pattern, dimensions and any identifying marks on the pieces you own."
  ]
]
function select(i) {
  if (choices[i].getAttribute('aria-pressed') === 'true') return
  choices.forEach((button, j) => {
    button.setAttribute('aria-pressed', String(i === j))
    pictures[j].classList.toggle('on', i === j)
    pictures[j].setAttribute('aria-hidden', String(i !== j))
  })
  ;[title.innerHTML, guidance.textContent] = states[i]
  show(false)
  measure.style.visibility = i ? "hidden" : "visible"
  for (const el of [title, guidance]) {
    el.classList.remove('reveal')
    void el.offsetWidth
    el.classList.add('reveal')
  }
}
choices.forEach((button, i) => {
  button.addEventListener('click', () => select(i))
  button.addEventListener('keydown', e => {
    const target = {ArrowRight:(i+1)%choices.length, ArrowLeft:(i+choices.length-1)%choices.length, Home:0, End:choices.length-1}[e.key]
    if (target === undefined) return
    e.preventDefault()
    choices[target].focus()
    select(target)
  })
})

const measure = document.querySelector('#measure')
const guides = document.querySelector('#guides')
function show(open) {
 guides.hidden = !open
 guides.parentNode.classList.toggle('wide', open)
 pictures[0].setAttribute('aria-hidden', String(open || !pictures[0].classList.contains('on')))
 measure.setAttribute('aria-expanded', String(open))
 measure.textContent = open ? 'Hide measurements' : 'Show measurements'
}
measure.addEventListener('click', () => show(guides.hidden))
