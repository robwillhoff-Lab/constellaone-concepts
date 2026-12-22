const choices = [...document.querySelectorAll('.choices button')]
const pictures = [...document.querySelectorAll('figure img')]
const title = document.querySelector('h1')
const guidance = document.querySelector('.prep p')
const states = [
  [
    "<span style=\"--scale:1em\">Mobile dog</span><span style=\"--last:1em\">grooming<b>.</b></span>",
    "“Hi, I’m looking for mobile grooming. Do you visit ZIP code _____?”"
  ],
  [
    "<span style=\"--scale:1em\">Your dog’s</span><span style=\"--last:1em\">coat<b>.</b></span>",
    "“My dog is a _____ with a _____ coat.” Mention breed, coat length and texture."
  ],
  [
    "<span style=\"--scale:1em\">Your dog’s</span><span style=\"--last:1em\">size<b>.</b></span>",
    "“My dog weighs about _____ pounds.” Mention any handling needs that could help your dog feel comfortable."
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
