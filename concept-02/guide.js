const tips = [
  "For repairs or repiping, describe the problem, where it occurs and any earlier work on the pipes.",
  "For gas lines, name the appliance and location. For boiler installations, describe the current heat source.",
  "For water heaters, note when hot water runs short. Share the tank size and fuel type if known.",
  "For remodels or basement plumbing, list fixtures to add or move and describe the existing plumbing."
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
