const toggle = document.querySelector('button')
toggle.addEventListener('click',()=>{
  const show = toggle.getAttribute('aria-expanded') !== 'true'
  toggle.setAttribute('aria-expanded', String(show))
  document.querySelector('main').dataset.pick = show ? 1 : 0
  document.getElementById('measure').hidden = !show
  toggle.querySelector('span').textContent = show ? 'Hide measurements' : 'Show measurements'
})
