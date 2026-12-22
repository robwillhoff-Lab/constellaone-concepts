const tips = [
  "“Hi, I’m in ZIP code ____. Do you have a mobile visit available in my area?”",
  "“Hi, I’m in ZIP code ____. My dog is a ____ with a ____ coat. Do you have an opening?”",
  "“Hi, I’m in ZIP code ____. My dog is a ____ with a ____ coat and weighs about ____ pounds. Do you have an opening?”"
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
