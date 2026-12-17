import { Atom, Brain, Briefcase, CircleDot, Code2, Database, Globe, LifeBuoy, Palmtree, RefreshCw, Rocket, Server, Smartphone, Wrench } from 'lucide-react'

// Explicit map keeps the bundle small (no wildcard import of the whole icon set).
const icons = { Atom, Brain, Briefcase, Code2, Database, Globe, LifeBuoy, Palmtree, RefreshCw, Rocket, Server, Smartphone, Wrench }

export default function Icon({ name, size = 20, ...rest }) {
  const C = icons[name] || CircleDot
  return <C size={size} aria-hidden="true" {...rest} />
}
