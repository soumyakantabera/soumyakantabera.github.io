import Icon from './Icon.jsx'
import { Photo } from './Logo.jsx'
import * as me from '../data/profile.js'

const Social = () => (
  <span className="social">
    <a href={me.github} aria-label="GitHub"><Icon name="github" size={21} /></a>
    <a href={me.linkedin} aria-label="LinkedIn"><Icon name="linkedin" size={21} /></a>
    <a href={`mailto:${me.email}`} aria-label="Email"><Icon name="envelope-simple" size={25} /></a>
  </span>
)

export function Nav({ root, home }) {
  const at = home ? '' : `${root}index.html`
  const links = [['Projects', '#projects'], ['Experience', '#experience'], ['Certificates', '#certificates'], ['Contact', '#contact']]
    .map(([t, u]) => <a key={t} href={(u === '#contact' ? '' : at) + u} aria-current={!home && t === 'Projects' ? 'true' : undefined}>{t}</a>)
  return (
    <nav className="nav" aria-label="Main">
      {!home && <a className="brand" href={`${root}index.html`}><Photo root={root} className="photo-small" alt="" />{me.name}</a>}
      <div className="nav-links">{links}<Social /></div>
      <div className="nav-phone"><Social /><details className="menu"><summary>Menu</summary><div>{links}</div></details></div>
    </nav>
  )
}

export function Footer() {
  return <>
    <footer id="contact">
      <div className="wrap footer">
        <div>
          <h2>Contact</h2>
          <p>I would be glad to talk about how I can help your team.</p>
          <div className="mails">
            <Icon name="envelope-simple" size={44} />
            <a className="mail" href={`mailto:${me.email}`}>{me.email}</a>
          </div>
        </div>
        <div className="footer-links">
          <a href={me.linkedin}><Icon name="linkedin" size={20} />LinkedIn</a>
          <a href={me.github}><Icon name="github" size={20} />GitHub</a>
        </div>
      </div>
    </footer>
    <a className="to-top" href="#top" title="Go to top" aria-label="Go to top"><Icon name="arrow-up" size={24} /></a>
  </>
}
