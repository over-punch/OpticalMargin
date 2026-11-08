import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
	return ['', '/talk', '/talk/transcript', '/paper', '/paper/data'].map(path => ({ url: `https://opticalmargin.com${path}`, lastModified: '2026-11-06', changeFrequency: 'monthly' as const, priority: path ? 0.7 : 1 }))
}
