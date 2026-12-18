// Pixel Sprint runs only while the game is open and playing.
(() => {
  const game = document.querySelector('#arcade')
  const canvas = game.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const jump = game.querySelector('#jump')
  const pause = game.querySelector('#pause')
  const hint = game.querySelector('#hint')
  const scoreLabel = game.querySelector('#score')
  const record = game.querySelector('#best')
  let best = 0
  try { best = Number(localStorage.sprintBest) || 0 } catch {}
  record.textContent = best
  let state, frame, last, score, distance, height, velocity, blocks
  const ink = '#1d1c21', amber = '#ff762f', cream = '#ffe0a5'

  function rect(x,y,w,h,color) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x),Math.round(y),w,h)
  }
  function draw() {
    rect(0,0,480,240,ink)
    for(let i=0;i<36;i++){
      const x = (i*173 + 480 - distance*.08%480)%480
      rect(x,17+i*43%110,3,3,'#715749')
    }
    // Skyline and lit windows move more slowly than the foreground.
    for(let i=0;i<14;i++){
      const x = i*40 - distance*.24%40
      const index = i + Math.floor(distance*.24/40)
      const y = 109 + index*61%72
      rect(x,y,36,200-y,'#372e32')
      for(let j=y+8;j<190;j+=14) rect(x+7,j,6,5,'#865338')
    }
    rect(0,200,480,4,cream)
    for(let i=0;i<14;i++) rect(i*40-distance%40,215,18,4,'#655049')
    for(const block of blocks){
      rect(block.x,200-block.h,24,block.h,amber)
      rect(block.x,200-block.h,24,5,cream)
      rect(block.x+5,208-block.h,5,block.h-13,'#af4923')
    }
    const y = 162-height
    rect(64,y,38,32,amber)
    rect(68,y+4,30,22,ink)
    rect(74,y+9,4,6,cream)
    rect(88,y+9,4,6,cream)
    rect(78,y+18,10,3,cream)
    const step = !height && Math.floor(distance/26)%2
    rect(69,y+32,9,step?3:6,cream)
    rect(88,y+32,9,step?6:3,cream)
    if(state !== 'running'){
      ctx.fillStyle = cream
      ctx.font = 'bold 30px monospace'
      ctx.textAlign = 'center'
      ctx.fillText({ready:'PIXEL SPRINT',paused:'PAUSED',over:'GAME OVER'}[state],240,72)
    }
  }

  function reset() {
    cancelAnimationFrame(frame)
    height = velocity = distance = score = 0
    scoreLabel.textContent = 0
    blocks = [{x:390,h:32}]
    state = 'ready'
    pause.disabled = true
    jump.textContent = 'Start game'
    hint.textContent = 'Jump over the blocks. Tap or press Space.'
    draw()
  }
  function loop(now) {
    const dt = Math.min((now-last)/1000,.032)
    last = now
    const dx = dt*Math.min(420,220+score*10)
    distance += dx
    velocity -= 1440*dt
    height = Math.max(0,height+velocity*dt)
    for(const block of blocks) {
      block.x -= dx
      if(block.x < 100 && block.x+24 > 66 && height < block.h-2) {
        state = 'over'
        pause.disabled = true
        jump.textContent = 'Restart'
        hint.textContent = 'Game over. Score ' + score + '. Tap to restart.'
        draw()
        return
      }
      if(!block.passed && block.x+24 <= 66) {
        block.passed = true
        scoreLabel.textContent = ++score
        if(score > best) {
          record.textContent = best = score
          try { localStorage.sprintBest = best } catch {}
        }
      }
    }
    if(blocks[0].x < -24) blocks.shift()
    if(!blocks.length || blocks.at(-1).x < 96) blocks.push({x:490,h:24+Math.floor(Math.random()*4)*6})
    draw()
    frame = requestAnimationFrame(loop)
  }
  function action() {
    if(state === 'running') {
      if(height === 0) velocity = 555
      return
    }
    if(state === 'over') reset()
    state = 'running'
    jump.focus({preventScroll:true})
    pause.disabled = false
    jump.textContent = 'Jump'
    hint.textContent = 'Tap the screen or press Space to jump.'
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }
  function stop() {
    if(state !== 'running') return
    cancelAnimationFrame(frame)
    state = 'paused'
    jump.textContent = 'Resume'
    jump.focus({preventScroll:true})
    pause.disabled = true
    hint.textContent = 'Paused. Tap or press Space to resume.'
    draw()
  }
  function openArcade() {
    reset()
    game.showModal()
  }
  document.querySelectorAll('.sprint-link, #play, #pocket').forEach(button => {
    button.onclick = openArcade
  })
  game.onclose = () => cancelAnimationFrame(frame)
  jump.onclick = canvas.onclick = action
  pause.onclick = stop
  game.onkeydown = event => {
    if(event.code === 'Space' && event.target === jump) {
      event.preventDefault()
      if(!event.repeat) action()
    }
  }
  document.addEventListener('visibilitychange', () => {
    if(game.open && document.hidden) stop()
  })
})()
