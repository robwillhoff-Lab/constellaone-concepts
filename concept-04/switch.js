const choices = [...document.querySelectorAll('.choices button')]
const pictures = [...document.querySelectorAll('figure img')]
const title = document.querySelector('h1 span')
const guidance = document.querySelector('.prep p')
const intro = 'Have your vehicle’s year, make and model ready. '
const states = [
  ['Car audio', guidance.textContent],
  ['Remote start', intro + 'Do you use a key or a push button to start your vehicle? Mention the transmission type, too.'],
  ['Lighting', intro + 'Where do you want the lights? Describe the effect you want and how you’d like to switch them on.']
]
function select(i) {
  if (choices[i].getAttribute('aria-pressed') === 'true') return
  choices.forEach((button, j) => {
    button.setAttribute('aria-pressed', String(i === j))
    pictures[j].classList.toggle('on', i === j)
    pictures[j].setAttribute('aria-hidden', String(i !== j))
  })
  ;[title.textContent, guidance.textContent] = states[i]
  for (const el of [title, guidance]) {
    el.classList.remove('reveal')
    void el.offsetWidth
    el.classList.add('reveal')
  }
}
choices.forEach((button, i) => {
  button.addEventListener('click', () => select(i))
  button.addEventListener('keydown', e => {
    const target = {ArrowRight:(i+1)%3, ArrowLeft:(i+2)%3, Home:0, End:2}[e.key]
    if (target === undefined) return
    e.preventDefault()
    choices[target].focus()
    select(target)
  })
})
