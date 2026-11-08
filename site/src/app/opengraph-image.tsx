import { talkOgImage, TALK_OG_SIZE } from '../components/talk/talkOg'
export const alt = 'Optical Margin — adjustable punctuation hanging'
export const size = TALK_OG_SIZE
export const contentType = 'image/png'
export default async function Image() {
	return talkOgImage({ tool: 'opticalMargin', eyebrow: 'Optical Margin · Type Tools', title: ['Let punctuation hang.', 'Keep text flowing.'], footnote: 'Measured advances · authored amounts', path: 'opticalmargin.com' })
}
