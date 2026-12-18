const $ = selector => document.querySelector(selector)
const root = document.documentElement
const theme = $('#theme')
function syncThemeButton() {
  const dark = root.dataset.theme === 'dark'
  theme.setAttribute('aria-pressed', String(dark))
  theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode'
}
syncThemeButton()
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  syncThemeButton()
  try { localStorage.setItem('portfolio-theme', root.dataset.theme) } catch {}
}
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const worlds = [...document.querySelectorAll('.worlds button')]
const clips = [...document.querySelectorAll('.screen video')]
const playback = $('#playback')
let autoplay = !motion.matches
let visible = false
function setPlaybackIcon(playing) {
  playback.setAttribute('aria-label', playing ? 'Pause video' : 'Play video')
  playback.title = playback.getAttribute('aria-label')
  playback.querySelector('path').setAttribute('d', playing ? 'M6 4H10V20H6Z M14 4H18V20H14Z' : 'M7 4 20 12 7 20Z')
}
function updatePlayback() {
  for (const clip of clips) {
    if (clip.hidden || !autoplay || !visible || document.hidden || $('dialog[open]')) {
      clip.pause()
      continue
    }
    clip.muted = true
    clip.play().catch(error => {
      if (error.name !== 'AbortError' && !clip.hidden) {
        autoplay = false
        setPlaybackIcon(false)
      }
    })
  }
  setPlaybackIcon(autoplay)
}
playback.onclick = () => {
  autoplay = !autoplay
  updatePlayback()
}
motion.addEventListener('change', () => {
  autoplay = !motion.matches
  updatePlayback()
})
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  updatePlayback()
}).observe($('.screen'))
document.addEventListener('visibilitychange', updatePlayback)
for (const dialog of document.querySelectorAll('dialog')) {
  new MutationObserver(updatePlayback).observe(dialog, {attributes:true,attributeFilter:['open']})
}
function selectWorld(index) {
  root.dataset.world = worlds[index].dataset.world
  $('.scene').textContent = worlds[index].title
  worlds.forEach((button, i) => {
    button.setAttribute('aria-pressed', i === index)
    clips[i].hidden = i !== index
  })
  updatePlayback()
  try { localStorage.world = root.dataset.world } catch {}
}
worlds.forEach((button, index) => {
  button.onclick = () => selectWorld(index)
  button.onkeydown = event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return
    event.preventDefault()
    const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + worlds.length) % worlds.length
    worlds[next].focus()
    selectWorld(next)
  }
})
try {
  const saved = worlds.findIndex(button => button.dataset.world === localStorage.world)
  selectWorld(Math.max(0, saved))
} catch { selectWorld(0) }

const nav = $('nav')
const stereo = $('#stereo')
const audio = stereo.querySelector('audio')
const tracks = stereo.querySelectorAll('[data-song]')
audio.volume = .45
audio.onplaying = () => audio.parentElement.classList.add('playing')
audio.onpause = audio.onwaiting = () => audio.parentElement.classList.remove('playing')
$('#tape').onclick = () => {
  stereo.showModal()
  audio.play().catch(() => audio.focus())
}
stereo.onclose = () => audio.pause()
for (const track of tracks) {
  track.onclick = () => {
    for (const choice of tracks) choice.setAttribute('aria-pressed', choice === track)
    audio.src = 'assets/' + track.dataset.song + '.mp3'
    audio.setAttribute('aria-label', track.textContent)
    audio.play().catch(() => audio.focus())
  }
}

let printIndex = 0
// Browsers can treat local files as separate origins and ignore download.
if (location.protocol === 'file:') {
  const save = $('#save-print')
  save.removeAttribute('download')
  save.target = '_blank'
  save.rel = 'noopener'
  save.textContent = 'Open PNG ↗'
}
function showPostcard(index) {
  printIndex = index
  const scene = worlds[index]
  const preview = $('#print')
  preview.src = 'assets/' + scene.dataset.world + '-print.png'
  preview.alt = scene.title + ' pixel postcard'
  $('#save-print').href = preview.src
  if (!motion.matches) {
    preview.animate([
      {transform:'translateY(-20px)', opacity:0},
      {transform:'translateY(0)', opacity:1}
    ], {duration:360, easing:'ease-out'})
  }
}
$('#camera').onclick = () => {
  $('#prints').showModal()
  showPostcard(worlds.findIndex(world => world.dataset.world === root.dataset.world))
}
$('#next-print').onclick = () => showPostcard((printIndex + 1) % worlds.length)
const menu = $('#menu')
function toggleMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.firstChild.src = open ? 'assets/x.svg' : 'assets/menu.svg'
  document.body.style.overflow = open ? 'hidden' : ''
  $('main').inert = open
  if (open) nav.firstElementChild.focus()
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'))
$('header').addEventListener('click', e => {
  if (e.target.closest('a')) toggleMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})
const links = [...nav.children]
function markSection() {
  $('header').classList.toggle('scrolled', scrollY > 30)
  const end = scrollY + innerHeight >= root.scrollHeight - 2
  const current = end ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top < innerHeight * .45).pop()
  for (const a of links) {
    if (a === current) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  }
}
addEventListener('scroll', markSection, {passive:true})
addEventListener('resize', () => {
  if (innerWidth > 760) toggleMenu(false)
  markSection()
})
markSection()



const demo = $('#demo')
for (const button of document.querySelectorAll('.preview')) {
  button.onclick = () => {
    $('#demo-name').textContent = button.closest('article').querySelector('h3').textContent + ' demo'
    for (const sample of demo.querySelectorAll('.sample')) {
      sample.hidden = sample.id !== button.dataset.demo
    }
    demo.showModal()
  }
}
demo.onclick = event => {
  if (event.target !== demo) return
  const box = demo.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) demo.close()
}

const questions = [
  ['When would you use a queue?', 'Use a queue when the oldest item should go first, such as print jobs waiting for a printer.'],
  ['What does a database index do?', 'It lets the database find records without scanning every row. The trade-off is extra storage and work on writes.'],
  ['What makes a React key useful?', 'A stable key lets React match each item to the same component when a list is reordered.']
]
let question = 0
const answer = $('#practice .answer')
$('#practice h4').textContent = questions[0][0]
$('#practice button').onclick = event => {
  if (answer.hidden) {
    answer.textContent = questions[question][1]
    event.currentTarget.textContent = 'Next question'
  } else {
    question = (question + 1) % questions.length
    $('#practice h4').textContent = questions[question][0]
    event.currentTarget.textContent = 'Show answer'
  }
  answer.hidden = !answer.hidden
}

let balance = 1000
const [deposit, withdraw] = document.querySelectorAll('.transfers button')
function transfer(amount) {
  balance += amount
  $('#ledger h4').textContent = '₹' + balance.toLocaleString('en-IN')
  withdraw.disabled = balance < 250
  const entry = document.createElement('li')
  entry.textContent = amount > 0 ? 'Deposited ₹250' : 'Withdrew ₹250'
  const log = $('#ledger ul')
  log.prepend(entry)
  if (log.children.length > 4) log.lastChild.remove()
}
deposit.onclick = () => transfer(250)
withdraw.onclick = () => transfer(-250)

const filter = $('#movies .filter')
const films = $('#movies ul')
function showFilms() {
  const onlySaved = filter.getAttribute('aria-pressed') === 'true'
  for (const row of films.children) {
    row.hidden = onlySaved && row.firstChild.getAttribute('aria-pressed') !== 'true'
  }
  $('#movies .empty').hidden = !!films.querySelector('li:not([hidden])')
}
filter.onclick = () => {
  filter.setAttribute('aria-pressed', filter.getAttribute('aria-pressed') !== 'true')
  showFilms()
}
for (const title of ['Interstellar', 'The Lunchbox', 'Spirited Away', 'Piku']) {
  const row = document.createElement('li')
  const save = document.createElement('button')
  save.textContent = title
  save.setAttribute('aria-label', 'Favourite ' + title)
  save.setAttribute('aria-pressed', 'false')
  save.onclick = () => {
    save.setAttribute('aria-pressed', save.getAttribute('aria-pressed') !== 'true')
    showFilms()
    if (row.hidden) filter.focus()
  }
  row.append(save)
  films.append(row)
}

let reset
// Keep the content visible if the animation library isn't available.
if (window.Motion && !motion.matches) {
  const { animate, stagger, inView } = window.Motion
  inView('.object', image => {
    if (!motion.matches) {
      animate(image, { opacity: [0, 1], y: [16, 0] },
        {duration: .5, ease: [.16, 1, .3, 1]})
    }
  }, { amount: .2 })
  const ease = [.16,1,.3,1]
  animate('h1 b', {
    clipPath: ['inset(0 0 100% 0)', 'inset(0 -6% -32% -6%)'],
    y: [22,0]
  }, {duration:.76,delay:stagger(.09),ease})
  animate('.intro p, .buttons', {opacity:[0,1],y:[10,0]},
    {duration:.48,delay:stagger(.1,{startDelay:.24}),ease})

}

$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('.email a').textContent)
    $('output').textContent = 'Email copied'
    $('#copy img').src = 'assets/check.svg'
  } catch {
    $('output').textContent = 'Select the address to copy it manually.'
  }
  clearTimeout(reset)
  reset = setTimeout(() => {
    $('output').textContent = ''
    $('#copy img').src = 'assets/copy.svg'
  }, 2400)
}
