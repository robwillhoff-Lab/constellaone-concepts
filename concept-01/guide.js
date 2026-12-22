const tips = [
  "Ask about locally made Colorado gifts that fit in your pocket.",
  "Pack a T-shirt around something fragile. Bring the recipient’s size and favorite color.",
  "Leave room for a map or book to plan one more detour on the way home."
]
const root = document.querySelector('main')
const buttons = [...document.querySelectorAll('button')]
const note = document.querySelector('[aria-live]')
function select(i) {
  root.dataset.pick = i
  buttons.forEach((b,j) => b.setAttribute('aria-pressed',String(i === j)))
  note.textContent = tips[i]
}
buttons.forEach((b,i) => {
  b.addEventListener('click',()=>select(i))
  b.addEventListener('keydown',e=>{
    const n=buttons.length
    const j={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key]
    if (j===undefined) return
    e.preventDefault()
    buttons[j].focus()
    select(j)
  })
})
