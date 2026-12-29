// Small charts drawn as SVG. Each one is drawn twice, wide and narrow, so the
// text keeps its size on a phone. Gold marks a problem.
const C = { bar: '#7E97C6', light: '#DAE3F3', gold: '#FFD966', line: '#DAE3F3', soft: '#40588A', text: '#DAE3F3', strong: '#FFFFFF' }
const r = (v) => Math.round(v * 10) / 10
const Bar = ({ x, y, w, h, c }) => <rect x={r(x)} y={r(y)} width={r(w)} height={r(Math.max(h, 1.5))} fill={c} />
const Line = ({ x1, y1, x2, y2, c = C.line }) => <line x1={r(x1)} y1={r(y1)} x2={r(x2)} y2={r(y2)} stroke={c} strokeWidth="1.4" />
const T = ({ x, y, s, a = 'middle', b, c, children }) => <text x={r(x)} y={r(y)} fontSize={s} textAnchor={a} fontWeight={b ? 600 : 400} fill={c || (b ? C.strong : C.text)}>{children}</text>

function Svg({ size, label, draw, className }) {
  const [W, H] = size
  const fs = W > 420 ? 14 : 12
  return <svg className={className} role="img" aria-label={label} viewBox={`0 0 ${W} ${H}`}>{draw(W, H, fs)}</svg>
}

const alpivia = (W, H, fs) => {
  const v = [26, 33, 36, 39, -9, 14, -91, -147, -293, -454, -589, -716]
  const m = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
  const top = fs + 14, k = (H - top - fs - 14) / 765, z = top + 45 * k, g = W * 0.016, b = (W - g * 11) / 12
  return <>
    {v.map((x, i) => <g key={i}>
      <Bar x={i * (b + g)} y={x > 0 ? z - x * k : z} w={b} h={Math.abs(x) * k} c={i === 11 ? C.gold : x > 0 ? C.light : C.bar} />
      {(W > 420 || i % 2 === 1) && <T x={i * (b + g) + b / 2} y={fs} s={fs}>{m[i]}</T>}
    </g>)}
    <Line x1={0} y1={z} x2={W} y2={z} />
    <T x={W} y={z + 716 * k + fs + 5} s={fs + 1} a="end" b c={C.gold}>-716k</T>
  </>
}

const interpump = (W, H, fs) => {
  const rows = [['My forecast', 27.5, 35.6], ['EV/EBITDA', 41.1, 53.9], ['EV/EBIT', 44.2, 61.0], ['P/E', 41.9, 55.6]]
  const lx = fs * 7.4, X = (v) => lx + ((v - 26) / 36) * (W - lx), top = fs + 12, rh = (H - top) / 4, h = rh * 0.46
  return <>
    {rows.map(([n, a, b], i) => {
      const y = top + i * rh + (rh - h) / 2
      return <g key={n}><T x={0} y={y + h / 2 + fs * 0.36} s={fs} a="start" b={i === 0}>{n}</T><Bar x={X(a)} y={y} w={X(b) - X(a)} h={h} c={i ? C.bar : C.light} /></g>
    })}
    <Line x1={X(41.54)} y1={top - 4} x2={X(41.54)} y2={H} />
    <T x={X(41.54)} y={fs} s={fs} b>Price 41.54</T>
  </>
}

const navaro = (W, H, fs) => {
  const v = [1243, 1230, 533, 1479, 1860, 1980, 2444, 2999, 2630, 2285, 2785, 2725]
  const top = 6, z = H - fs - 10, k = (z - top) / 3050, g = W * 0.018, b = (W - g * 11) / 12, y = z - 1000 * k
  return <>
    {v.map((x, i) => <g key={i}>
      <Bar x={i * (b + g)} y={z - x * k} w={b} h={x * k} c={x < 1000 ? C.gold : C.bar} />
      <T x={i * (b + g) + b / 2} y={H - 3} s={fs} b={i === 2}>{'ONDJFMAMJJAS'[i]}</T>
    </g>)}
    <Line x1={0} y1={y} x2={W} y2={y} />
    <T x={0} y={y - 1990 * k * 0.42} s={fs} a="start" b>Minimum 1.00m</T>
  </>
}

const updown = (rows, digits = 1) => (W, H, fs) => {
  const hi = Math.max(...rows.map((x) => x[1])), lo = Math.min(0, ...rows.map((x) => x[1]))
  const n = rows.length, g = W * 0.04, b = (W - g * (n - 1)) / n, top = fs + 8, k = (H - top - fs - 10) / (hi - lo), z = top + hi * k
  return <>
    {rows.map(([name, x], i) => {
      const X = i * (b + g), h = Math.abs(x) * k
      return <g key={name}>
        <Bar x={X} y={x > 0 ? z - h : z} w={b} h={h} c={x > 0 ? C.bar : C.gold} />
        <T x={X + b / 2} y={x > 0 ? z - h - 6 : z + h + fs + 2} s={fs} b c={x > 0 ? undefined : C.gold}>{`${x > 0 ? '+' : ''}${x.toFixed(digits)}%`}</T>
        <T x={X + b / 2} y={x > 0 ? z + fs + 5 : z - 7} s={W < 400 ? fs - 1 : fs}>{name}</T>
      </g>
    })}
    <Line x1={0} y1={z} x2={W} y2={z} />
  </>
}

const columns = (rows, strong) => (W, H, fs) => {
  const hi = Math.max(...rows.map((x) => x[1])), n = rows.length, g = W * 0.05, b = (W - g * (n - 1)) / n, top = fs + 8, z = H - fs - 10, k = (z - top) / hi
  return rows.map(([name, x], i) => <g key={name}>
    <Bar x={i * (b + g)} y={z - x * k} w={b} h={x * k} c={strong(i) ? C.light : C.bar} />
    <T x={i * (b + g) + b / 2} y={z - x * k - 6} s={fs} b>{`${x.toFixed(1)}%`}</T>
    <T x={i * (b + g) + b / 2} y={H - 3} s={W < 400 ? fs - 1 : fs}>{name}</T>
  </g>)
}

const bridge = (steps) => (W, H, fs) => {
  const hi = steps[0][1], lines = Math.max(...steps.map((s) => s[0].split(' ').length)), top = 24, z = H - lines * (fs + 2) - 8, k = (z - top) / hi
  const n = steps.length, g = W * 0.02, b = (W - g * (n - 1)) / n
  let now = 0
  return <>
    <Line x1={0} y1={z} x2={W} y2={z} c={C.soft} />
    {steps.map(([name, v, move], i) => {
      const from = move ? now : 0, to = move ? now + v : v
      now = to
      const y = z - Math.max(from, to) * k
      const s = move ? `${v > 0 ? '+' : '-'}${Math.abs(v)}k` : `${(v / 1000).toFixed(2)}m`
      return <g key={name}>
        <Bar x={i * (b + g)} y={y} w={b} h={Math.abs(to - from) * k} c={!move ? C.light : v > 0 ? C.bar : C.gold} />
        <T x={i * (b + g) + b / 2} y={y - 7} s={fs - 1} b>{s}</T>
        {name.split(' ').map((w, j) => <T key={j} x={i * (b + g) + b / 2} y={z + 16 + j * (fs + 2)} s={W < 400 ? fs - 2 : fs - 1}>{w}</T>)}
      </g>
    })}
  </>
}

const CHARTS = {
  Alpivia: ['Difference from the EBITDA budget, added up by month in EUR thousand: ahead until June, then down to -716 in December', alpivia],
  Interpump: ['Value per share in EUR: my forecast 27.5 to 35.6; peers by EV/EBITDA 41.1 to 53.9, by EV/EBIT 44.2 to 61.0, by P/E 41.9 to 55.6. The price was 41.54', interpump],
  Navaro: ['Cash at the end of each month, October to September. December is EUR 533 thousand, below the minimum of 1.00 million', navaro],
  Ciclovia: ['Change in sales by shop: Milano Centro +6.3%, Milano Navigli +6.3%, Brescia +6.0%, Monza +5.0%, Bergamo +4.7%, Como -4.1%', updown([['Centro', 6.3], ['Navigli', 6.3], ['Brescia', 6.0], ['Monza', 5.0], ['Bergamo', 4.7], ['Como', -4.1]])],
  Thesis: ['Share of large margin declines: no flags 11.7%, one 13.7%, two 15.7%, three 17.1%, four 17.1%', columns([['no flags', 11.7], ['1 flag', 13.7], ['2 flags', 15.7], ['3 flags', 17.1], ['4 flags', 17.1]], (i) => i > 2)],
  AlpiviaBridge: ['EBITDA from budget to actual in EUR: budget 2.77m, sales -363k, exchange rates -109k, direct costs -254k, personnel +144k, other costs -134k, actual 2.05m',
    bridge([['Budget', 2765], ['Sales', -363, 1], ['Exchange rates', -109, 1], ['Direct costs', -254, 1], ['Personnel', 144, 1], ['Other costs', -134, 1], ['Actual', 2049]])],
  NavaroBridge: ['EBITDA from budget to actual in EUR: budget 4.44m, supermarket discounts -598k, three slow products -388k, other sales +231k, raw material price -305k, other production costs -276k, operating costs +48k, actual 3.15m',
    bridge([['Budget', 4440], ['Discounts', -598, 1], ['Slow products', -388, 1], ['Other sales', 231, 1], ['Raw material', -305, 1], ['Plant costs', -276, 1], ['Operating costs', 48, 1], ['Actual', 3152]])],
  CicloviaGrowth: ['Change in net sales: six shops +4.4%, web shop +10.6%, e-bikes +10.9%, traditional bikes -3.2%', updown([['Six shops', 4.4], ['Web shop', 10.6], ['E-bikes', 10.9], ['Traditional', -3.2]])],
}

export default function Chart({ name, wide, narrow }) {
  const [label, draw] = CHARTS[name]
  return <>
    <Svg className="chart chart-wide" size={wide} label={label} draw={draw} />
    <Svg className="chart chart-narrow" size={narrow} label={label} draw={draw} />
  </>
}
