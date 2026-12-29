/* global __FILES__ */
// Shows public/logos/<name>.svg (or .png, .webp). Without a file it shows the initials.
export default function Logo({ name, initials, label = '', root, size = 44 }) {
  const file = __FILES__.logos.find((f) => f.replace(/\.\w+$/, '') === name)
  return (
    <span className={file ? 'logo' : 'logo logo-empty'} style={{ '--z': `${size}px` }} title={label || undefined}>
      {file ? <img src={`${root}logos/${file}`} alt={label} /> : <span aria-hidden={label ? undefined : true}>{initials}</span>}
    </span>
  )
}

// Shows public/photo/photo.jpg. Without a file it shows the initials.
export function Photo({ root, className, alt }) {
  const file = __FILES__.photo[0]
  return (
    <span className={`photo ${className}`}>
      {file ? <img src={`${root}photo/${file}`} alt={alt} /> : <span aria-hidden="true">SB</span>}
    </span>
  )
}
