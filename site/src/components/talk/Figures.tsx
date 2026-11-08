import Image from 'next/image'
import { OBSERVATIONS as data } from '../../content/observations'

/** A second pixel crop of the recorded browser image, explicitly magnified. */
export function RecordedDetail({ deck = false }: { deck?: boolean }) {
	return <div className={deck ? '' : 'fig-fade'}>
		<p className={deck ? undefined : 'text-sm text-muted mb-3'} style={deck ? { fontSize: 24, color: 'var(--t-muted)', marginBottom: 16 } : undefined}>Magnified recorded detail · sixth-line quote left of guide</p>
		<Image src={data.figure.detail.path} alt="Magnified recorded lines five through seven. Beneath the line ending ‘internal line’, the sixth line’s opening quote protrudes left of the guide." width={595} height={86} unoptimized style={{ width: '100%', height: 'auto', borderRadius: 8 }} />
	</div>
}

/** Static browser evidence, not a running demo or an untreated comparison. */
export function InternalQuoteFigure({ deck = false }: { deck?: boolean }) {
	return <div className={deck ? '' : 'fig rounded-xl p-5'} style={deck ? undefined : { background: 'var(--panel)' }}>
		<Image className={deck ? undefined : 'fig-fade'} src={data.figure.path} alt="Recorded Chromium specimen at 54% width: the sixth line’s opening quote protrudes left of the vertical start guide." width={600} height={319} unoptimized style={{ width: deck ? 600 : '100%', maxWidth: '100%', height: 'auto', borderRadius: 8 }} />
		{!deck && <><div className="mt-6"><RecordedDetail /></div><figcaption className="text-sm text-muted mt-4 leading-relaxed">Static Chromium observation, November 6, 2026. Horizontal Latin layout without transforms; Justified, Start/End on, 1440 × 1100 viewport. Quote x={data.internalQuoteStartX}; guide x={data.paragraphStartX}; displacement {data.observedDisplacementPx} CSS px in the recorded layout. Detail is magnified; displayed separation scales with the image. Pixel crops only; no redrawn type or untreated comparison. <a href="/paper/data" className="underline">Method and provenance</a>.</figcaption></>}
	</div>
}
