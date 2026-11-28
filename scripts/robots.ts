import { writeFile } from 'fs/promises';
import { resolve } from 'path';

export async function generateRobots(branch: string, siteUrl?: URL) {
  const content =
    branch === 'main'
      ? `User-agent: *
Allow: /
${siteUrl ? `\nSitemap: ${new URL('/sitemap.xml', siteUrl)}\n` : ''}`
      : `User-agent: *
Disallow: /
`;

  await writeFile(resolve('public/robots.txt'), content);
}
