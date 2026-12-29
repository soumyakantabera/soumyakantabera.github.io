import { Fragment } from 'react'
import Chart from '../components/Charts.jsx'
import DocViewer from '../components/DocViewer.jsx'
import Icon from '../components/Icon.jsx'
import { Footer, Nav } from '../components/Layout.jsx'
import Logo from '../components/Logo.jsx'
import { repo } from '../data/profile.js'
import { projects } from '../data/projects.js'

const Text = ({ html }) => <div className="text" dangerouslySetInnerHTML={{ __html: html }} />

export default function Project({ slug, content, root }) {
  const at = projects.findIndex((p) => p.slug === slug)
  const p = projects[at]
  const next = projects[(at + 1) % projects.length]
  const findings = content.sections.find((s) => s.title === 'Main findings')
  const more = content.sections.filter((s) => s !== findings)
  const folder = `${repo}/tree/main/${content.folder}`
  const report = content.docs.find((d) => d.label === 'Power BI')
  const docs = content.docs.filter((d) => d !== report && d.label !== 'Excel')
  // The workbook in Microsoft's free viewer. It reads the public file in myprojects
  const file = content.workbook && `${content.folder}/${content.workbook}`
  const excel = file && `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(`https://raw.githubusercontent.com/${repo.split('github.com/')[1]}/main/${file}`)}&ActiveCell=${encodeURIComponent(p.sheet)}&wdDownloadButton=True`
  // One tab for each page of the report, named after its picture: power_bi_1_summary -> Summary
  const pages = report?.pages.map((pg) => {
    const name = pg.src.replace(/^.*power_bi_\d+_|\.\w+$/g, '').replaceAll('_', ' ')
    return { label: name[0].toUpperCase() + name.slice(1), pages: [pg], open: pg.src }
  })
  const live = p.live?.startsWith('https://app.powerbi.com/') ? p.live : null

  return (
    <>
      <header id="top" className="wrap page-head">
        <Nav root={root} />
        <div className="page-hero">
          <p className="kind">{p.kind}</p>
          <h1>{p.title.map((l, i) => <span key={i}>{Array.isArray(l) ? <><span className="gold">{l[0]}</span>{l[1]}</> : l}{' '}</span>)}</h1>
          <p className="lead">{p.lead}</p>
          <ul className="tool-list">
            {p.tools.map((t, i) => <li key={t}><Logo name={t} root={root} size={42} />{p.toolLink ? <a className="link" href={p.toolLink}>{p.toolNames[i]}</a> : p.toolNames[i]}</li>)}
          </ul>
        </div>
        <dl className="keys">{p.keys.map(([a, b]) => <div key={b}><dt>{b}</dt><dd>{a}</dd></div>)}</dl>
      </header>

      <main id="main" className="wrap">
        <section>
          <h2>Main findings</h2>
          <div className={p.second === 'Thesis' ? 'findings findings-stack' : 'findings'}>
            <Text html={findings ? findings.html : content.intro} />
            <figure className="panel">
              <Chart name={p.second} wide={[600, 320]} narrow={[318, 250]} />
              <figcaption>{p.secondCaption}</figcaption>
            </figure>
          </div>
        </section>

        {report && (
          <section id="power-bi">
            <h2>Power BI report</h2>
            <p className="note">{live ? 'The live report. Click a chart to filter the page.' : `${p.reportNote || 'The pages of my report'}, as pictures from Power BI Desktop.`}{' '}
              <a className="link" href={`${folder}/powerbi`}>Report files on GitHub</a></p>
            {live
              ? <iframe className="live" src={live} title={`${p.name}, Power BI report`} loading="lazy" allowFullScreen />
              : <div data-viewer={JSON.stringify({ docs: pages, root, id: 'report', name: 'Power BI pages' })}><DocViewer docs={pages} root={root} id="report" name="Power BI pages" /></div>}
          </section>
        )}

        {excel && (
          <section id="excel">
            <h2>Excel workbook</h2>
            <p className="note">The real workbook, in Microsoft's Excel viewer. Choose a sheet at the bottom, or click a cell to look at it.{p.sheetNote && ` ${p.sheetNote}`}</p>
            {/* A picture first: it is fast and always works. A click puts the live workbook in its place (client.jsx) */}
            <a className="excel" href={excel} target="_blank" rel="noopener" data-excel={`${p.name}, Excel workbook`}>
              <img src={`${root}excel/${p.slug}.webp`} width="1160" height="720" loading="lazy" alt={`${p.name} workbook, first view`} />
              <span className="button button-white"><Icon name="microsoft-excel-logo" size={22} />Open the workbook here</span>
            </a>
            <p className="buttons">
              <a className="button" href={excel} target="_blank" rel="noopener"><Icon name="arrow-square-out" size={20} />Open full size</a>
              <a className="button" href={`${repo}/raw/main/${file}`}><Icon name="download-simple" size={22} />Download</a>
            </p>
          </section>
        )}

        <section>
          <h2>Documents</h2>
          <div data-viewer={JSON.stringify({ docs, root })}><DocViewer docs={docs} root={root} /></div>
        </section>

        <section>
          <h2>How I worked</h2>
          <div className="readme">
            {more.map((s) => (
              <details key={s.title} open={s.title === p.open}>
                <summary><h3>{s.title}</h3><Icon name="caret-down" /></summary>
                {s.steps && (
                  <ol className="flow">
                    {s.steps.map((col, i) => <Fragment key={i}><li>{col.map((c) => <span key={c}>{c}</span>)}</li></Fragment>)}
                  </ol>
                )}
                <Text html={s.html} />
              </details>
            ))}
          </div>
          <p className="buttons">
            <a className="button" href={folder}><Icon name="github" size={21} />Files and code on GitHub</a>
          </p>
        </section>

        <nav className="next" aria-label="More projects">
          <a href={`../${next.slug}/index.html`}><Icon name={next.icon} size={42} /><span><small>Next project</small>{next.name}</span></a>
          <a className="link" href={`${root}index.html#projects`}>All projects</a>
        </nav>
      </main>
      <Footer />
    </>
  )
}
