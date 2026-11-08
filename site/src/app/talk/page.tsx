import type { Metadata } from 'next'
import Deck from '../../components/talk/Deck'
export const metadata: Metadata = {
	title: 'Which Margin Are We Aligning? — talk | Optical Margin',
	description: 'A bounded case study of internal Latin line punctuation, CSS alternatives, and author judgment.',
	alternates: { canonical: 'https://opticalmargin.com/talk' },
	openGraph: { title: 'Which Margin Are We Aligning?', url: 'https://opticalmargin.com/talk', type: 'website' },
}
export default function TalkPage() { return <Deck /> }
