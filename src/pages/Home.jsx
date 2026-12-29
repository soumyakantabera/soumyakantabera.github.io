import Chart from '../components/Charts.jsx'
import Icon from '../components/Icon.jsx'
import { Footer, Nav } from '../components/Layout.jsx'
import Logo, { Photo } from '../components/Logo.jsx'
import { certificates } from '../data/certificates.js'
import * as me from '../data/profile.js'
import { projects } from '../data/projects.js'

function Card({ p, root, big }) {
  return (
    <article className={big ? 'card card-big' : 'card'}>
      <div className="card-head"><h3><a href={`${root}projects/${p.slug}/index.html`}>{p.name}</a></h3><Icon name={p.icon} size={36} /></div>
      <p className="card-line">{p.line}</p>
      <p className="card-figure"><strong className={p.alert ? 'gold' : undefined}>{p.figure}</strong> <span>{p.unit}</span></p>
      <div className="card-chart"><Chart name={p.chart} wide={big ? [514, 210] : [317, 150]} narrow={[318, 128]} /></div>
      <div className="card-foot">
        <span className="logos">{p.tools.map((t, i) => <Logo key={t} name={t} label={p.toolNames[i]} root={root} size={36} />)}</span>
        <span className="more" aria-hidden="true">Read the project</span>
      </div>
    </article>
  )
}

const Down = () => <span className="down"><Icon name="caret-down" size={20} /></span>

function View({ of }) {
  const icon = <Icon name="certificate" size={26} />
  if (of.view) return <a className="view" href={of.view} target="_blank" rel="noopener" title="View certificate" aria-label={`View certificate: ${of.title}`}>{icon}</a>
  return <span className="view view-off" role="link" aria-disabled="true" title="Link to be added" aria-label={`View certificate: ${of.title}, link to be added`}>{icon}</span>
}

function Courses({ of }) {
  return (
    <div className="courses">
      <ul>
        {of.courses.map((x) => {
          const [title, proof] = [x].flat()
          return <li key={title}>{title}{proof && <a className="course-view" href={proof} target="_blank" rel="noopener" title="View certificate" aria-label={`View certificate: ${title}`}><Icon name="certificate" size={24} /></a>}</li>
        })}
      </ul>
      {of.note && <p>{of.note}</p>}
    </div>
  )
}

function Certificate({ c, root }) {
  const text = (
    <>
      <Logo name={c.logo} initials={c.initials} root={root} size={44} />
      <span className="certificate-name"><strong>{c.title}</strong>{`${c.type ? `${c.type} by ` : ''}${c.by}, ${c.when.replace(' ', '\u00a0')}`}</span>
    </>
  )
  return (
    <li className={c.courses ? 'certificate-row has-courses' : 'certificate-row'}>
      {c.courses
        ? <details name="certificates"><summary className="certificate" aria-label={`Courses in ${c.title}`}>{text}<Down /></summary><Courses of={c} /></details>
        : <div className="certificate">{text}</div>}
      <View of={c} />
    </li>
  )
}

export default function Home({ root }) {
  return (
    <div id="top">
      <header className="hero">
        <Nav root={root} home />
        <Photo root={root} className="photo-big" alt={me.name} />
        <div className="hero-text">
          <h1>Soumyakanta<br />Bera</h1>
          <p className="role">{me.role}</p>
          <p className="intro">{me.intro}</p>
          <p className="buttons">
            <a className="button button-white" href={`mailto:${me.email}`}><Icon name="envelope-simple" size={22} />Contact</a>
            <a className="button" href="#projects">See my projects<Icon name="caret-down" size={20} /></a>
          </p>
          <ul className="facts">
            {me.facts.map((f) => <li key={f.title}><Icon name={f.icon} size={30} /><span><strong>{f.title}</strong>{f.text}</span></li>)}
          </ul>
        </div>
      </header>
      <main id="main" className="wrap">
        <ul className="tools" aria-label="Tools I work with">
          {me.tools.map((t) => <li key={t.name}><Logo name={t.logo} root={root} size={52} /><span><strong>{t.name}</strong>{t.text}</span></li>)}
        </ul>

        <section id="projects">
          <h2>Projects</h2>
          <p className="note">Alpivia, Navaro Casa and Ciclovia are made-up companies. Interpump is real, from public data.</p>
          <div className="cards">{projects.map((p, i) => <Card key={p.slug} p={p} root={root} big={i < 2} />)}</div>
        </section>

        <section id="experience">
          <h2>My path so far</h2>
          <ol className="path">
            {me.path.map((s) => (
              <li key={s.title}>
                {s.icon
                  ? <span className="logo logo-icon"><Icon name={s.icon} size={40} /></span>
                  : <Logo name={s.logo} initials={s.initials} root={root} size={64} />}
                <div>
                  <p className="when">{s.when}</p>
                  <h3>{s.title}</h3>
                  <p className="where">{s.where}</p>
                  <p>{s.text}{s.link && <>{' '}<a className="link" href={s.link[1]}>{s.link[0]}</a></>}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="certificates">
          <h2>Certificates</h2>
          <div className="certificates">
            {[certificates.slice(0, 8), certificates.slice(8)].map((list, i) => (
              <ul key={i}>{list.map((c) => <Certificate key={c.title} c={c} root={root} />)}</ul>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
