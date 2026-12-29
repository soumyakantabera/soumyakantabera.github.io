import { useRef, useState } from 'react'
import Icon from './Icon.jsx'

// The documents of a project, one page at a time.
export default function DocViewer({ docs, root, id = 'doc', name = 'Documents' }) {
  const [tab, setTab] = useState(0)
  const [page, setPage] = useState(0)
  const tabs = useRef([])
  const doc = docs[tab]
  const pic = doc.pages[page]
  const many = doc.pages.length > 1
  const href = doc.open.startsWith('http') ? doc.open : root + doc.open

  const choose = (i, focus) => { setTab(i); setPage(0); if (focus) tabs.current[i].focus() }
  const turn = (d) => setPage((p) => Math.min(Math.max(p + d, 0), doc.pages.length - 1))
  const onTabs = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (d) { e.preventDefault(); choose((tab + d + docs.length) % docs.length, true) }
  }
  const next = many && doc.pages[page + 1]

  return (
    <div className="viewer">
      <div className="viewer-bar">
        <div role="tablist" aria-label={name} className="tabs" onKeyDown={onTabs}>
          {docs.map((d, i) => (
            <button key={d.label} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel`}
              aria-selected={i === tab} tabIndex={i === tab ? 0 : -1} onClick={() => choose(i)}>{d.label}</button>
          ))}
        </div>
        <a href={href} target="_blank" rel="noopener" className="viewer-open">
          {doc.download ? 'Download the workbook' : doc.label === 'Dashboard' ? 'Open the dashboard' : id === 'report' ? 'Open full size' : 'Open in a new tab'}
          <Icon name={doc.download ? 'download-simple' : 'arrow-square-out'} size={20} />
        </a>
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${tab}`} className="viewer-page">
        <a href={href} target="_blank" rel="noopener" className={pic.h > pic.w ? 'tall' : 'wide'} tabIndex={-1}>
          <img key={pic.src} src={root + pic.src} width={pic.w} height={pic.h} alt={many ? `${doc.label}, page ${page + 1} of ${doc.pages.length}` : id === 'report' ? `Power BI page: ${doc.label}` : doc.label} />
        </a>
        {many && (
          <div className="pager">
            <button type="button" onClick={() => turn(-1)} disabled={page === 0} aria-label="Previous page"><Icon name="caret-left" /></button>
            <span aria-live="polite">{`${page + 1} of ${doc.pages.length}`}</span>
            <button type="button" onClick={() => turn(1)} disabled={page === doc.pages.length - 1} aria-label="Next page"><Icon name="caret-right" /></button>
          </div>
        )}
        {next && <link rel="prefetch" as="image" href={root + next.src} />}
      </div>
    </div>
  )
}
