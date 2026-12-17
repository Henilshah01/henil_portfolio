import { ArrowUpRight, Braces, CodeXml, ExternalLink, FileText, Folder, FolderOpen } from 'lucide-react'
import { Card, CardContent } from '../components/ui/card'
import { Badge } from '../components/ui/badge'

const interviewStack = ['TypeScript', 'React', 'Node.js', 'Socket.IO', 'Clerk', 'MongoDB', 'Shadcn']

function FinderArtwork({ name, path, files, palette = 'clay' }) {
  return <div className={`finder-stage finder-stage-${palette}`}>
    <div className="finder-stage-grid" />
    <div className="finder-label mono"><Folder size={13} /> MY WORK / {path}</div>
    <div className="finder-folder finder-folder-back" aria-hidden="true"><span className="finder-tab" /></div>
    <div className="finder-folder finder-folder-main" aria-hidden="true">
      <span className="finder-tab" />
      <div className="finder-window">
        <div className="finder-window-bar"><span className="finder-traffic"><i /><i /><i /></span><span className="finder-path"><FolderOpen size={11} /> {name}</span><span className="finder-window-dots">···</span></div>
        <div className="finder-window-body">
          <div className="finder-sidebar"><span>Favorites</span><i>Recents</i><i>Desktop</i><i>Projects</i></div>
          <div className="finder-files">{files.map((file, index) => <div className="finder-file" key={file.label}><span className={`finder-file-icon ${file.type}`}>{file.type === 'document' ? <FileText size={20} /> : <Folder size={23} />}</span><span>{file.label}</span>{index === 0 && <small>2 items</small>}</div>)}</div>
        </div>
      </div>
      <div className="finder-front"><span>{name}</span><span className="mono">PROJECT FOLDER</span></div>
    </div>
    <div className="finder-floating-file"><span className="finder-code-mark"><Braces size={17} /></span><span>{files[0].label}</span></div>
    <div className="finder-caption"><span className="finder-caption-dot" /> Double-click to explore</div>
  </div>
}

export default function Projects() {
  return <section id="projects" className="scroll-mt-20 bg-page px-6 py-24 text-ink sm:px-10 lg:px-16 lg:py-32">
    <div className="mx-auto max-w-7xl"><div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="mono text-[10px] uppercase tracking-[.22em] text-accent">02 / Selected work</p><h2 className="mt-4 text-4xl font-extrabold tracking-[-.06em] text-ink sm:text-6xl">Built to be useful<span className="text-accent">.</span></h2></div><p className="max-w-sm text-sm leading-7 text-muted">A couple of projects where product thinking meets hands-on engineering.</p></div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="group overflow-hidden rounded-[1.5rem] border-theme bg-panel shadow-none transition duration-300 hover:-translate-y-1 hover:shadow-xl"><FinderArtwork name="Interview.AI" path="HENIL / 01" palette="clay" files={[{label:'Interview.AI',type:'folder'},{label:'challenge.ts',type:'document'},{label:'insights',type:'folder'}]} /><CardContent className="p-6 text-ink sm:p-7"><div className="flex flex-wrap items-center justify-between gap-2"><Badge className="border-accent/20 bg-accent-tint text-accent">Hackathon project</Badge><span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">★ 1st Prize · BrahmaCode 2025</span></div><h3 className="mt-5 text-2xl font-extrabold tracking-tight">Interview.AI</h3><p className="mt-3 text-sm leading-7 text-muted">An AI-powered interview platform that combines live coding, face-based expression tracking, and interview analytics. Built with real-time session updates and a 3D avatar interviewer.</p><div className="mt-5 flex flex-wrap gap-2">{interviewStack.map(tag => <Badge key={tag}>{tag}</Badge>)}</div><a href="https://github.com/Henilshah01/AI_Interview" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink transition hover:text-accent">View GitHub repo <CodeXml size={15} /><ArrowUpRight size={14} /></a></CardContent></Card>
        <Card className="group overflow-hidden rounded-[1.5rem] border-theme bg-panel shadow-none transition duration-300 hover:-translate-y-1 hover:shadow-xl"><FinderArtwork name="Resume NLP" path="HENIL / 02" palette="blue" files={[{label:'Resumes',type:'folder'},{label:'classifier.ipynb',type:'document'},{label:'model',type:'folder'}]} /><CardContent className="p-6 text-ink sm:p-7"><div className="flex flex-wrap items-center justify-between gap-2"><Badge className="border-sky-200 bg-sky-50 text-sky-800">Machine learning</Badge><span className="mono text-[9px] uppercase tracking-[.15em] text-muted">Python / NLP</span></div><h3 className="mt-5 text-2xl font-extrabold tracking-tight">Resume categorization with NLP</h3><p className="mt-3 text-sm leading-7 text-muted">A resume classifier that uses text preprocessing and TF-IDF features with machine learning to sort resumes into job domains like data science and web development.</p><div className="mt-5 flex flex-wrap gap-2">{['Python', 'Scikit-learn', 'Pandas', 'NLTK', 'TF-IDF'].map(tag => <Badge key={tag}>{tag}</Badge>)}</div><a href="https://resume-categories.streamlit.app/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink transition hover:text-accent">Open live project <ExternalLink size={15} /><ArrowUpRight size={14} /></a></CardContent></Card>
      </div>
    </div>
  </section>
}
