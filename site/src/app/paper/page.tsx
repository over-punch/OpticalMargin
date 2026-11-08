import type { Metadata } from 'next'
import '../talk.css'
import Prose from '../../components/talk/Prose'
import ResearchNav from '../../components/talk/ResearchNav'
import { InternalQuoteFigure } from '../../components/talk/Figures'
import { PAPER_MD } from '../../content/paper'
export const metadata: Metadata = {
	title: 'Which Margin Are We Aligning? — paper | Optical Margin',
	description: 'Native CSS, manual indents, and a measured Chromium internal-line specimen. Character advances execute an authored fraction; they do not determine optical correctness.',
	alternates: { canonical: 'https://opticalmargin.com/paper' },
	openGraph: { title: 'Which Margin Are We Aligning? — paper', url: 'https://opticalmargin.com/paper', type: 'article' },
}
export default function PaperPage() {
	return <main className="mx-auto w-full max-w-3xl px-6 py-20 flex flex-col gap-10">
		<header className="flex flex-col gap-6"><p className="text-xs uppercase tracking-[0.18em] text-muted">Research · November 6, 2026</p><h1 className="text-4xl sm:text-6xl" style={{ fontFamily: 'var(--font-merriweather), serif', lineHeight: 1.1 }}>Which Margin Are We Aligning?</h1><p className="text-muted">Quinn Keaveney · Overpunch · Vancouver</p><ResearchNav /></header>
		<article className="flex flex-col gap-5"><Prose source={PAPER_MD} figures={{ internal: <InternalQuoteFigure /> }} /></article>
	</main>
}
