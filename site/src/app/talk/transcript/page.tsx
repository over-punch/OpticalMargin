import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SCRIPT, spoken } from '../../../content/talkScript'
import ResearchNav from '../../../components/talk/ResearchNav'
export const metadata: Metadata = {
	title: 'Which Margin Are We Aligning? — transcript | Optical Margin',
	description: 'Quinn Keaveney’s spoken script: internal Latin lines and authored punctuation hanging.',
	alternates: { canonical: 'https://opticalmargin.com/talk/transcript' },
	openGraph: { title: 'Which Margin Are We Aligning? — transcript', url: 'https://opticalmargin.com/talk/transcript', type: 'article' },
}
function delivery(text: string): ReactNode {
	return spoken(text).split(/(\s\/\/\s|\s\/\s|\*[^*]+\*)/).map((part, i) => /^\s\/\/?\s$/.test(part)
		? <span key={i} aria-hidden="true" className="text-muted">{part}</span>
		: /^\*[^*]+\*$/.test(part) ? <em key={i}>{part.slice(1, -1)}</em> : part)
}
export default function TranscriptPage() {
	return <main className="mx-auto w-full max-w-3xl px-6 py-20 flex flex-col gap-12">
		<header className="flex flex-col gap-6"><p className="text-xs uppercase tracking-[0.18em] text-muted">Transcript · November 2026</p><h1 className="text-4xl sm:text-6xl" style={{ fontFamily: 'var(--font-merriweather), serif', lineHeight: 1.1 }}>Which Margin Are We Aligning?</h1><ResearchNav /><p className="text-sm text-muted">/ marks a short pause; // a longer beat. Build and edit cues are omitted. Slides build automatically; advance once per slide.</p></header>
		<article className="flex flex-col gap-12">{SCRIPT.map((entry, i) => <section key={entry.id} className="flex flex-col gap-4"><h2 className="text-xl" style={{ fontFamily: 'var(--font-merriweather), serif' }}><a href={`/talk#${i + 1}`} className="text-sm font-mono text-muted mr-3">{String(i + 1).padStart(2, '0')}</a>{entry.label}</h2><p className="leading-relaxed text-lg">{delivery(entry.text)}</p></section>)}</article>
	</main>
}
