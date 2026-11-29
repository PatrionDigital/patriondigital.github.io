import * as site from './site.js';
import itch from './itch.generated.json';
import { buildWorks } from '../lib/works.js';

export const works = buildWorks(site, itch);
export { companies, contact, intro, games, tools, feedOrder } from './site.js';
