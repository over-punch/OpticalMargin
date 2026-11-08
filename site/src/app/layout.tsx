import type { Metadata } from "next"
import "./globals.css"
import { Inter } from "next/font/google"
import SiteHeader from "../components/SiteHeader"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
	title: "Optical Margin — Tunable punctuation hanging",
	icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
	description: "Adjustable punctuation hanging for eligible Latin line edges. Measured character advances and authored fractions; inspect the specimen and its limits.",
	keywords: ["optical margin", "hanging punctuation", "typography", "TypeScript", "npm", "cross browser"],
	openGraph: {
		title: "Optical Margin — Tunable punctuation hanging",
		description: "Adjustable punctuation hanging for eligible Latin line edges. Measured character advances and authored fractions; inspect the specimen and its limits.",
		url: "https://opticalmargin.com",
		siteName: "Optical Margin",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Optical Margin — Tunable punctuation hanging",
		description: "Adjustable punctuation hanging for eligible Latin line edges. Measured character advances and authored fractions; inspect the specimen and its limits.",
		site: "@liiift_studio",
		creator: "@liiift_studio",
	},
	metadataBase: new URL("https://opticalmargin.com"),
	alternates: { canonical: "https://opticalmargin.com" },
}

/** JSON-LD structured data for SoftwareApplication rich result eligibility */
const jsonLd = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	"name": "Optical Margin",
	"operatingSystem": "Any (browser-based)",
	"applicationCategory": "DeveloperApplication",
	"description": "Adjustable punctuation hanging for eligible Latin line edges. Measured character advances and authored fractions; inspect the specimen and its limits.",
	"url": "https://opticalmargin.com",
	"offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`h-full antialiased ${inter.variable}`}>
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</head>
			<body className="min-h-full flex flex-col">
				<SiteHeader sections={[{ label: "Demo", href: "/#demo" }, { label: "Paper", href: "/paper" }, { label: "Talk", href: "/talk" }]} current="opticalMargin" githubUrl="https://github.com/over-punch/OpticalMargin" />{children}</body>
		</html>
	)
}
