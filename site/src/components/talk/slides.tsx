'use client'
import { A, Body, Card, CountUp, Frame, Reveal, Title, type Slide } from './engine'
import { SCRIPT_NOTES } from '../../content/talkScript'
import { InternalQuoteFigure, RecordedDetail } from './Figures'

export const TALK_TITLE = 'Which Margin Are We Aligning?'
export const TALK_CSS = '.om-code{font:28px/1.6 ui-monospace,monospace;white-space:pre-wrap;color:var(--t-fg)}'
const native = `.prose { padding-inline: 1em; }
.prose > p {
  hanging-punctuation: first allow-end last;
}`
const manual = `.pullquote {
  padding-inline-start: .4em;
  text-indent: -.4em;
}`

export const SLIDES: Slide[] = [
	{
		id: 'question', tool: 'opticalMargin', steps: 1, notes: SCRIPT_NOTES.question,
		footer: 'Quinn Keaveney · Vancouver · opticalmargin.com',
		render: step => <Frame eyebrow="A bounded Latin typography case study"><Title a="Which Margin Are We Aligning?" size={100} /><Reveal at={1} step={step}><div style={{ display: 'flex', gap: 64, alignItems: 'center' }}><div style={{ width: 1000 }}><RecordedDetail deck /></div><div style={{ flex: 1 }}><Body size={36}>Which edge?</Body><Body size={36}>Which mechanism?</Body><Body size={36}>Whose judgment?</Body><Body>Recorded 54% case · not a live demo</Body></div></div></Reveal></Frame>,
	},
	{
		id: 'native', tool: 'vfClamp', steps: 1, notes: SCRIPT_NOTES.native,
		footer: 'CSS Text 4 editor’s draft §9.2.1 · semantics, not a browser measurement',
		render: step => <Frame eyebrow="Use the platform when it is sufficient"><Title a="Start with native CSS" size={92} /><Card><pre className="om-code">{native}</pre><Reveal at={1} step={step}><Body>first / last: formatted-line edges. allow-end: conditional stops and commas.</Body><Body>Unsupported browser: ordinary text. Supporting engine: still verify the render.</Body></Reveal></Card></Frame>,
	},
	{
		id: 'manual', tool: 'hoverBoldly', steps: 1, notes: SCRIPT_NOTES.manual,
		footer: 'Illustrative author value · tune it in the actual typeface',
		render: step => <Frame eyebrow="A simpler editorial choice"><Title a="One quotation? Use an indent" size={88} /><Card><pre className="om-code">{manual}</pre><Reveal at={1} step={step}><Body>One known opening. No internal-line detection after wrapping.</Body></Reveal></Card></Frame>,
	},
	{
		id: 'internal', tool: 'opticalMargin', steps: 1, notes: SCRIPT_NOTES.internal,
		footer: 'CSSWG #9708 · open design discussion, not implementation validation',
		render: step => <Frame eyebrow="The remaining requirement"><Title a="Then the paragraph wraps" size={92} /><Body size={40}>A quotation inside the paragraph becomes a line start.</Body><Reveal at={1} step={step}><Card><Body size={36}>Native first-line behavior doesn’t request general Latin internal-start alignment.</Body><Body>Stops and commas at line endings are a different CSS case.</Body></Card></Reveal></Frame>,
	},
	{
		id: 'observed', tool: 'opticalMargin', steps: 1, notes: SCRIPT_NOTES.observed,
		footer: 'Local Chromium observation · 2026-11-06 · /paper/data',
		render: step => <Frame eyebrow="Recorded browser evidence · static images" gap={24}><Title a="An internal quote, observed" size={88} /><div style={{ display: 'grid', gridTemplateColumns: '600px 1fr', alignItems: 'center', gap: 48 }}><InternalQuoteFigure deck /><div><RecordedDetail deck /><Reveal at={1} step={step}><p style={{ fontSize: 52, marginTop: 24 }}><CountUp to={8.5} decimals={1} run={step >= 1} /> CSS px in the recorded layout</p><Body size={28}>54% column · 1440 × 1100 viewport</Body><Body size={28}>Quote x=199.5 · guide x=208</Body></Reveal></div></div></Frame>,
	},
	{
		id: 'controls', tool: 'fitWidth', steps: 1, notes: SCRIPT_NOTES.controls,
		footer: '50% column · observed local specimen states · /paper/data',
		render: step => <Frame eyebrow="Separate control observations · 50% width"><Title a="Change the edge, keep the test" size={84} /><Card><Body size={30}>Different setup from the 54% internal quote.</Body><Body size={38}>Left → start treatment</Body><Body size={38}>Right → end treatment</Body><Reveal at={1} step={step}><Body size={38}>Corresponding control off → no treatment</Body><Body size={38}>Maximum ratio zero → no recorded hangs</Body></Reveal></Card></Frame>,
	},
	{
		id: 'measurement', tool: 'opticalMargin', steps: 1, notes: SCRIPT_NOTES.measurement,
		footer: 'Local core source · CSSWG #9329 · no perceptual optimum measured',
		render: step => <Frame eyebrow="What the number means"><Title a="Advance is not optical correctness" size={80} /><Card><Body size={46}>Rendered character advance × authored fraction</Body><Reveal at={1} step={step}><Body size={36}>Threshold and cap limit the amount.</Body><Body size={32}>DOM geometry for this specimen. Canvas fallback is approximate.</Body></Reveal></Card></Frame>,
	},
	{
		id: 'stable', tool: 'ragtooth', steps: 1, notes: SCRIPT_NOTES.stable,
		footer: 'Implementation policy · not a claim that every eligible mark hangs',
		render: step => <Frame eyebrow="Reflow is a constraint"><Title a="Some marks should stay flush" size={86} /><Body size={40}>A negative margin can change which word fits.</Body><Reveal at={1} step={step}><Card><Body size={36}>The implementation can skip unstable treatments.</Body><Body size={36}>Check line changes, container padding, and clipping.</Body></Card></Reveal></Frame>,
	},
	{
		id: 'evidence', tool: 'vfClamp', steps: 1, notes: SCRIPT_NOTES.evidence,
		footer: 'Native-supporting-engine comparison: NOT MEASURED',
		render: step => <Frame eyebrow="Evidence boundaries"><Title a="Keep two kinds of evidence apart" size={82} /><Card><Body size={36}>CSS specification + discussion → intended semantics</Body><Body size={36}>JavaScript in Chromium → observed displacement</Body><Reveal at={1} step={step}><Body size={36}>No reading-outcome evidence. No universal font or browser claim.</Body><Body>Native comparison, other engines, and assistive technology remain untested here.</Body></Reveal></Card></Frame>,
	},
	{
		id: 'decision', tool: 'hoverBoldly', steps: 1, notes: SCRIPT_NOTES.decision,
		footer: 'Choose by requirement · keep an untreated reference',
		render: step => <Frame eyebrow="A conditional recommendation"><Title a="Choose the smallest sufficient fix" size={82} /><Card><Body size={38}>Native CSS when its behavior meets the design.</Body><Body size={38}>Manual indent for an isolated quotation.</Body><Reveal at={1} step={step}><Body size={38}>JavaScript for a demonstrated internal-line need.</Body><Body>Untreated text is also a valid choice.</Body></Reveal></Card></Frame>,
	},
	{
		id: 'close', tool: 'opticalMargin', steps: 1, notes: SCRIPT_NOTES.close,
		footer: 'Which Margin Are We Aligning? · opticalmargin.com/paper',
		render: step => <Frame eyebrow="The author owns the amount"><Title a="Keep the judgment visible" size={100} /><Reveal at={1} step={step}><Body size={42}>Compare an untreated reference at the intended widths.</Body><Body size={36}>Inspect clipping. Adjust the fraction. Keep the editorial choice visible.</Body></Reveal></Frame>,
	},
	{
		id: 'about', tool: 'opticalMargin', steps: 1, notes: SCRIPT_NOTES.about,
		footer: <A href="https://opticalmargin.com">opticalmargin.com</A>,
		render: step => <Frame eyebrow="About the people making this tool" gap={24}><Title a="We’re Overpunch" size={100} /><Body size={36}>15+ years building websites for type foundries.</Body><Body>We make Optical Margin and Type Tools. Typetin is in development.</Body><Reveal at={1} step={step}><p style={{ fontSize: 44, marginBottom: 24 }}><A href="https://opticalmargin.com/paper">opticalmargin.com/paper</A></p><div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, fontSize: 28 }}><A href="https://fitwidth.com">Fit Width</A><A href="https://opszstepper.com">Opsz Stepper</A><A href="https://vfclamp.com">VF Clamp</A><A href="https://hoverboldly.com">Hover Boldly</A><A href="https://ragtooth.com">Ragtooth</A><A href="https://overpunch.ca">Overpunch</A></div><div style={{ display: 'flex', gap: 36, marginTop: 32, fontSize: 27 }}><A href="https://opticalmargin.com/paper/data">Observation data</A><A href="https://opticalmargin.com/talk/transcript">Transcript</A><A href="https://opticalmargin.com/#ports">Plugins + wrappers</A></div></Reveal></Frame>,
	},
]
