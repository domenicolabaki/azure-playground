// Observe the rendered controls so the cue follows button, keyboard, drag and timer updates.
(() => {
  let highlighted, frame, retryField
  const jump = document.createElement('button')
  jump.className = 'guide-jump'
  jump.hidden = true
  document.body.append(jump)
  const inView = node => {
    if (!node || !node.getClientRects().length) return false
    const r = node.getBoundingClientRect()
    return r.top < innerHeight - 10 && r.bottom > 10
  }
  function fieldOrSubmit(input, submit) {
    return !input.value.trim() || retryField === input ? input : $(submit)
  }
  function lessonCue() {
    if ($('.completedLesson')) return $('.completedLesson .primary')
    if ($('#advance button')) return $('#advance button')
    if ($('.pairBoard')) {
      const selected = $('[data-side].picked')
      if (!selected) return $('[data-side="0"]:enabled')
      return selected.dataset.side === '0' ? $('.pairBoard > div:last-child') : $('.pairBoard > div:first-child')
    }
    if ($('.arrange')) return $('.arrange .picked') ? $('.targets') : $('.arrange')
    const blank = $('.recall input')
    if (blank) return fieldOrSubmit(blank, '.recall [type="submit"]')
    if ($('.builder')) {
      if ($('#reply .bad')) return $('#issue').value ? $('#issue') : $('#qty') || $('#orderId')
      return $('.builder .primary')
    }
    return $('.budget input') || $('.demo .primary') || $('.message + article .primary')
  }
  function buildCue() {
    if (runTimer) return null
    const review = $('.review[open] input')
    if (review && !$('#reviewAnswer.good') && (inView(review) || document.activeElement === review)) {
      return fieldOrSubmit(review, '.review .primary')
    }
    if ($('.report .continue')) return $('.report .continue button')
    if ($('.log.bad')) return $('.report .more')
    const design = current(), ids = Object.keys(design.nodes)
    if (ids.length === 1) return $('.palette > div')
    if (source) return $('#diagram')
    if (!design.links.length) return $('[data-piece="'+scenario().start+'"]')
    // A disconnected tile could be a sender or a receiver. Point at the canvas, not a solution.
    if (ids.some(id => !design.links.some(link => link.includes(id)))) return $('#diagram')
    if (suggestion && evaluateBuild().at(-1).bad) {
      return $('.palette button:enabled') ? $('.palette > div') : $('#diagram')
    }
    return $('.brief .primary')
  }
  function nextTarget() {
    if (modal.open) {
      if (modal.querySelector('.badgeRow')) return [...modal.querySelectorAll('.badgeRow:not(.won)')].find(inView) || modal.querySelector('.square')
      if (modal.querySelector('.row') && !modal.querySelector('.about')) {
        const rows = [...modal.querySelectorAll('.row')]
        return rows.find(row => inView(row) && row.querySelector('path')?.getAttribute('d') === paths.next) || rows.find(inView)
      }
      return modal.querySelector('.square')
    }
    if ($('.study')) return lessonCue()
    if (page === 'home') {
      const resume = $('.resumeCard .primary')
      if (inView(resume)) return resume
      const recommended = $('.recommended .pad')
      if (inView(recommended)) return recommended
      const unit = [...document.querySelectorAll('.unit')].find(el => {
        const r = el.getBoundingClientRect()
        return r.top < innerHeight / 2 && r.bottom > innerHeight / 2
      })
      return unit && [...unit.querySelectorAll('.waypoint:not(.complete) .pad')].find(inView)
    }
    if (page === 'library') return [...document.querySelectorAll('#results .card')].find(inView) || $('input[type="search"]')
    if (page === 'builder') return buildCue()
    if (page === 'lab') {
      if (playing) return null
      if (main.classList.contains('wide')) return pos===5 || (broken && pos===labNow().at) ? $('.tools .square') : $('.player>button:nth-child(3)')
      if (!pos && !broken) return $('#run')
      return $('.foot .primary')
    }
  }
  function update() {
    frame = 0
    const target = nextTarget()
    if (target !== highlighted) {
      highlighted?.removeAttribute('data-guide')
      highlighted = target
      if (target) {
        const kind = target.matches('input,select') ? 'field' :
          target.matches('.arrange,.targets,.pairBoard>div,.palette>div,#diagram') ? 'group' : 'action'
        target.dataset.guide = kind
      }
    }
    const offscreen = target && !inView(target) && target.getClientRects().length &&
      !modal.open && page !== 'home' && page !== 'library' && !$('.ghost') && !main.classList.contains('wide')
    jump.hidden = !offscreen
    if (offscreen) {
      const above = target.getBoundingClientRect().bottom <= 10
      const label = above ? '↑ Next action' : 'Next action ↓'
      if (jump.textContent !== label) jump.textContent = label
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }
  jump.onclick = () => {
    if (!highlighted) return
    highlighted.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  document.addEventListener('submit', event => {
    const form = event.target
    if (!form.matches('.recall,.review form')) return
    retryField = $('.coach.negative,#reviewAnswer.bad') ? form.querySelector('input') : null
    schedule()
  })
  document.addEventListener('input', () => {retryField=null; schedule()})
  for(const name of ['scroll','resize','focusin','click','toggle','pointerup']) window.addEventListener(name,schedule,true)
  const observer = new MutationObserver(schedule)
  for(const root of [main,modal]) observer.observe(root,{
    subtree:true,childList:true,attributes:true,attributeFilter:['open','class','disabled','hidden']
  })
  schedule()
})()
