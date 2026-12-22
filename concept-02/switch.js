const choices = [...document.querySelectorAll('.choices button')]
const pictures = [...document.querySelectorAll('figure img')]
const title = document.querySelector('h1')
const guidance = document.querySelector('.prep p')
const states = [
  [
    "<span style=\"--scale:0.96em\">Pipe repairs</span><span style=\"--last:1em\">&amp; repiping<b>.</b></span>",
    "Where is the problem? Describe how often it happens and any previous repairs."
  ],
  [
    "<span style=\"--scale:1em\">Gas lines</span><span style=\"--last:1em\">&amp; boilers<b>.</b></span>",
    "For a gas line, describe the appliance and its location. For a boiler installation, mention your current heat source."
  ],
  [
    "<span style=\"--scale:1em\">Water</span><span style=\"--last:1em\">heaters<b>.</b></span>",
    "Mention the tank size and fuel type if you know them. When does hot water run short?"
  ],
  [
    "<span style=\"--scale:1em\">Remodels</span><span style=\"--last:0.92em\">&amp; basements<b>.</b></span>",
    "For basement remodeling or other plumbing changes, list the fixtures you want to add or move and where the pipes are."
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
