import type { Metadata } from 'next'
import '../../talk.css'
import { OBSERVATIONS as data } from '../../../content/observations'
import { InternalQuoteFigure } from '../../../components/talk/Figures'
import ResearchNav from '../../../components/talk/ResearchNav'
export const metadata: Metadata = {
	title: 'Specimen observations — Which Margin Are We Aligning?',
	description: 'Settings, coordinates, eight observed states, and the provenance of a real internal-line opening quote. Native-engine comparison not measured.',
	alternates: { canonical: 'https://opticalmargin.com/paper/data' },
	openGraph: { title: 'Specimen observations — Optical Margin', url: 'https://opticalmargin.com/paper/data', type: 'article' },
}
export default function DataPage() {
	const neither = data.states.filter(s => !s.startTreatment && !s.endTreatment).length
	const both = data.states.filter(s => s.startTreatment && s.endTreatment).length
	const startOnly = data.states.filter(s => s.startTreatment && !s.endTreatment).length
	const endOnly = data.states.filter(s => !s.startTreatment && s.endTreatment).length
	return <main className="mx-auto w-full max-w-4xl px-6 py-20 flex flex-col gap-8">
		<header className="flex flex-col gap-6"><p className="text-xs uppercase tracking-[0.18em] text-muted">Observation data · {data.date}</p><h1 className="text-4xl sm:text-6xl" style={{ fontFamily: 'var(--font-merriweather), serif' }}>The internal quote, recorded</h1><ResearchNav /></header>
		<p className="leading-relaxed">This is a recorded local JavaScript specimen in horizontal, untransformed Latin layout in Chromium, not a benchmark of browser support, reading outcomes, or downloaded releases. The engine version was not logged in the original panel session. The 54% example is an additional targeted state, outside the eight core states below.</p>
		<InternalQuoteFigure />
		<section className="paper-reveal flex flex-col gap-4"><h2 className="text-2xl">Reproduce the line</h2><p>1440 × 1100 CSS-pixel viewport. Column {data.columnPercent}%, Justified, Start/End on, threshold {data.thresholdPx}px, maximum ratio {data.maxHangRatio.toFixed(2)}. Wait for fonts, then locate the sixth rendered line. The preceding line ends with “internal line.”</p><p>Observed quote start {data.internalQuoteStartX}px; paragraph start {data.paragraphStartX}px; difference {data.paragraphStartX} − {data.internalQuoteStartX} = {data.observedDisplacementPx}px. These are advance coordinates in the recorded original layout, not ink bounds or pixels in a resized presentation.</p></section>
		<section className="paper-reveal flex flex-col gap-4"><h2 className="text-2xl">Eight core states</h2><div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead><tr>{['State', 'Width', 'Alignment', 'Start treatment', 'End treatment'].map(h => <th key={h} className="p-3 font-normal text-muted">{h}</th>)}</tr></thead><tbody>{data.states.map(s => <tr key={s.state} className="border-t border-foreground/10"><td className="p-3">{s.state}</td><td className="p-3">{s.columnPercent}%</td><td className="p-3">{s.alignment}</td><td className="p-3">{s.startTreatment ? 'Observed' : 'None'}</td><td className="p-3">{s.endTreatment ? 'Observed' : 'None'}</td></tr>)}</tbody></table></div><p className="text-sm text-muted">Reconciliation: {data.states.length} operated states = {both} both edges + {startOnly} start only + {endOnly} end only + {neither} neither. Screened out: 0. Unclassified: 0. These are interface states, not independent samples or success rates.</p></section>
		<section className="paper-reveal flex flex-col gap-4"><h2 className="text-2xl">What is not measured</h2><p>Canvas fallback is an approximation, not equivalent to every shaped DOM setting. Vertical writing and transformed geometry are not validated. Native-supporting-engine comparison: NOT MEASURED. Other-engine JavaScript renders, unsupported-browser fallback, screen readers, reading outcomes, wrapper and release parity: NOT TESTED in this observation set. The paper separates CSS specification and discussion from Chromium observation.</p></section>
		<section className="paper-reveal flex flex-col gap-4"><h2 className="text-2xl">Figure provenance</h2><p>Existing observed screenshot, pixel crop only: x=185, y=706 through x=785, y=1025. The additional detail is cropped at (190,842)–(785,928) from the same original and explicitly magnified. No letters or guides were redrawn. These are static images, not a live demonstration. Original screenshot SHA-256:</p><code className="text-xs break-all text-muted">{data.figure.originalSha256}</code><p className="text-sm text-muted">Original evidence: {data.figure.original}. A later Start-off check removed the treatment wrapper; it did not record an off-state character coordinate.</p><a href="/paper/observations.json" download className="underline">Download observation JSON</a></section>
	</main>
}
