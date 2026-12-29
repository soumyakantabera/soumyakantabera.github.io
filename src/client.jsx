import { hydrateRoot } from 'react-dom/client'
import DocViewer from './components/DocViewer.jsx'
import './styles.css'

// Only the document viewer needs React in the browser. The rest is plain HTML.
for (const el of document.querySelectorAll('[data-viewer]')) hydrateRoot(el, <DocViewer {...JSON.parse(el.dataset.viewer)} />)

// Excel: a click on the picture puts the live workbook in its place. With Ctrl or without JavaScript it opens in a new tab
for (const a of document.querySelectorAll('[data-excel]')) a.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return
  e.preventDefault()
  const live = Object.assign(document.createElement('iframe'), { className: 'excel', title: a.dataset.excel, src: a.href, allowFullscreen: true })
  a.replaceWith(live)
  live.focus()
})

// Close the phone menu after a choice
for (const m of document.querySelectorAll('.menu')) m.addEventListener('click', (e) => { if (e.target.closest('a')) m.open = false })

// The button to go to the top: shown after some scrolling, and always above the footer
const up = document.querySelector('.to-top')
const footer = document.querySelector('footer')
const place = () => {
  up.classList.toggle('show', scrollY > innerHeight * 0.8)
  up.style.setProperty('--lift', `${Math.max(0, innerHeight - footer.getBoundingClientRect().top)}px`)
}
addEventListener('scroll', place, { passive: true })
addEventListener('resize', place)
place()
