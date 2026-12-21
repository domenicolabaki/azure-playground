// Only advance, submit and run controls may receive the action color.
// In particular, a choice-only screen has no suggested target.
(() => {
  function nextAction() {
    if (modal.open) return null
    if (main.classList.contains('study')) {
      return $('.completedLesson a.primary') ||
        $('#advance button.primary') ||
        $('.recall .between:not([hidden]) button[type="submit"]') ||
        $('.builder button.primary, .demo button.primary, .message + article .continue button.primary')
    }
    if (page === 'home') return $('.resumeCard a.primary')
    if (page === 'builder' && !runTimer) {
      const review = $('.review[open] form')
      if (review && !$('#reviewAnswer.good') && (review.matches(':focus-within') || review.querySelector('input').value.trim())) {
        return review.querySelector('button.primary')
      }
      return $('.report .continue button.primary') || $('.brief button.primary')
    }
    if (page === 'lab' && !playing && !main.classList.contains('wide')) {
      return !pos && !broken ? $('#run') : $('.foot button.primary')
    }
    return null
  }

  let active
  function update() {
    const target = nextAction()
    if (target === active) return
    active?.removeAttribute('data-guide')
    active = target
    if (active) active.dataset.guide = 'action'
  }
  const observer = new MutationObserver(update)
  for (const root of [main, modal]) {
    observer.observe(root, {subtree:true, childList:true, attributes:true, attributeFilter:['open','class','hidden']})
  }
  document.addEventListener('focusin', update)
  document.addEventListener('focusout', () => queueMicrotask(update))
  update()
})()
