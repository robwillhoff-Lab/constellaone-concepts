const choices = [...document.querySelectorAll('.choices button')]
const pictures = [...document.querySelectorAll('figure img')]
const title = document.querySelector('h1')
const guidance = document.querySelector('.prep p')
const states = [
  [
    "<span style=\"--scale:0.84em\">Little Colorado</span><span style=\"--last:1em\">gifts<b>.</b></span>",
    "Ask about locally made Colorado gifts that fit in your pocket."
  ],
  [
    "<span style=\"--scale:1em\">Colorado</span><span style=\"--last:1em\">to wear<b>.</b></span>",
    "Bring the recipient’s usual T-shirt size and preferred color."
  ],
  [
    "<span style=\"--scale:0.84em\">Take Colorado</span><span style=\"--last:1em\">along<b>.</b></span>",
    "Ask about maps and books for the journey. Mention the stops you have in mind."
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
