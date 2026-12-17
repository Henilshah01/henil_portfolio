import { Braces, Database, GitBranch, Smartphone, Sparkles } from 'lucide-react'
import { Badge } from '../components/ui/badge'

const groups = [
  { title: 'Frontend', Icon: Braces, items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'UI / UX'] },
  { title: 'Mobile', Icon: Smartphone, items: ['React Native', 'Expo Router', 'JavaScript'] },
  { title: 'Backend & data', Icon: Database, items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'] },
  { title: 'Data & ML projects', Icon: Sparkles, items: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'NLTK'] },
  { title: 'Tools & collaboration', Icon: GitBranch, items: ['Git / GitHub', 'Teamwork', 'Leadership', 'Remote collaboration'] },
]

export default function Skills() {
  return <section id="skills" className="scroll-mt-20 bg-panel-muted px-6 py-24 text-ink sm:px-10 lg:px-16 lg:py-32">
    <div className="mx-auto max-w-7xl"><div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><p className="mono text-[10px] uppercase tracking-[.22em] text-accent">03 / The toolkit</p><h2 className="mt-5 text-4xl font-extrabold tracking-[-.06em] sm:text-6xl">A stack for<br /><span className="text-accent">making things.</span></h2><p className="mt-6 max-w-sm text-sm leading-7 text-muted">Tools I’ve used to build interfaces, mobile apps, backend services, and collaborative projects.</p><div className="mt-8 flex items-center gap-2 text-xs text-muted"><Sparkles size={14} className="text-accent" /> Always learning, always building.</div></div>
      <div className="grid gap-3 sm:grid-cols-2">{groups.map(({title, Icon, items}) => <div key={title} className="rounded-2xl border border-theme bg-panel p-5 transition hover:border-accent/40"><div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-xl bg-accent-tint text-accent"><Icon size={17} /></span><h3 className="font-bold">{title}</h3></div><div className="mt-5 flex flex-wrap gap-2">{items.map(item => <Badge key={item} className="border-theme bg-panel-muted text-[10px] text-muted hover:border-accent/30">{item}</Badge>)}</div></div>)}</div>
    </div></div>
  </section>
}
