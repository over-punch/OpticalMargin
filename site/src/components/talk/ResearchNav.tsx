import Link from 'next/link'
export default function ResearchNav() {
	return <nav aria-label="Research" className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted">
		<Link href="/talk" className="underline">Slides</Link>
		<Link href="/paper" className="underline">Paper</Link>
		<Link href="/talk/transcript" className="underline">Transcript</Link>
		<Link href="/paper/data" className="underline">Observations + method</Link>
		<a href="/paper/which-margin-are-we-aligning.pdf" className="underline" download>Paper PDF</a>
	</nav>
}
