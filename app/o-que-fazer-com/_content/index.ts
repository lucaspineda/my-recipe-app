import { arrozQueSobrou } from './arroz-que-sobrou';
import { bananaMadura } from './banana-madura';
import { carneMoida } from './carne-moida';
import { frangoDesfiado } from './frango-desfiado';
import { frangoEBatata } from './frango-e-batata';
import type { Topic } from './types';

// Batch 1 of the SEO audit's topic pages, in the order the hub lists them. Adding a topic: write its file, add it
// here, add its LINKS entry in shared.ts and its line in app/sitemap.ts.
export const TOPICS: Topic[] = [arrozQueSobrou, frangoDesfiado, frangoEBatata, carneMoida, bananaMadura];

export const getTopic = (slug: string) => TOPICS.find((topic) => topic.slug === slug);
