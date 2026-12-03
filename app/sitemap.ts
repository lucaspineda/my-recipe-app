import type { MetadataRoute } from 'next'

const BASE_URL = 'https://chefinhoia.com.br'

// Only pages meant to be found on Google. The app screens (/recipe, /plans, /signup, /login) and shared recipes
// are noindex, so they stay out.
//
// lastModified is the day the page's content last changed, not the build time: Google only uses lastmod when it
// is accurate. When you change a page's content, update its date here; when you add an SEO page, add it here.
const routes: {
  path: string
  lastModified: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
}[] = [
  { path: '/', lastModified: '2026-11-24', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/sobras-da-ceia', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/o-que-fazer-com', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/o-que-fazer-com/arroz-que-sobrou', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/o-que-fazer-com/frango-desfiado', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/o-que-fazer-com/frango-e-batata', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/o-que-fazer-com/carne-moida', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/o-que-fazer-com/banana-madura', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/plans-public', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/terms', lastModified: '2026-06-14', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/privacy', lastModified: '2026-06-14', changeFrequency: 'yearly', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
