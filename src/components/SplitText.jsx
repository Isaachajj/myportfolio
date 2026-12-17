import './SplitText.css'

/**
 * Accessible text splitter. Renders words (and optionally characters) as spans that GSAP can animate.
 * `parts` is a string or an array of strings / { t, cls } objects (cls styles that run of text).
 * The wrapper carries aria-label so screen readers read the sentence once.
 */
export default function SplitText({ parts, as: Tag = 'span', mode = 'words', className = '', ...rest }) {
  const list = (Array.isArray(parts) ? parts : [parts]).map((p) => (typeof p === 'string' ? { t: p } : p))
  const label = list.map((p) => p.t).join('')

  return (
    <Tag className={`split ${className}`} aria-label={label} {...rest}>
      {list.map((part, pi) => {
        const words = part.t.split(/(\s+)/)
        const nChars = part.t.replace(/\s/g, '').length
        let ci = 0
        return words.map((w, wi) => {
          if (/^\s+$/.test(w) || w === '') return w ? ' ' : null
          const unit =
            mode === 'chars'
              ? [...w].map((c) => {
                  const i = ci++
                  return (
                    <span key={i} className={`sc ${part.cls || ''}`} style={{ '--i': i, '--n': nChars }}>
                      {c}
                    </span>
                  )
                })
              : <span className={`sc ${part.cls || ''}`}>{w}</span>
          return (
            <span key={`${pi}-${wi}`} className="sw" aria-hidden="true">
              {unit}
            </span>
          )
        })
      })}
    </Tag>
  )
}
