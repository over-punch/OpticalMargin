import { talkOgImage, TALK_OG_SIZE } from '../../../components/talk/talkOg'
export const alt = 'Which Margin Are We Aligning? — The transcript'
export const size = TALK_OG_SIZE
export const contentType = 'image/png'
export default async function Image() {
	return talkOgImage({ tool: 'opticalMargin', eyebrow: 'The transcript · Optical Margin', title: ['Which Margin', 'Are We Aligning?'], footnote: 'Internal Latin lines · authored amounts', path: 'opticalmargin.com/talk/transcript' })
}
