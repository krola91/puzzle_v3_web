import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Solo páginas públicas con contenido editorial; se excluyen confirmación, errores y textos legales provisionales.
const pages = [
  ['/', 'Inicio', 'Agencia de marketing digital en Alicante: campañas, medición y seguimiento hasta la venta.'],
  ['/la-agencia', 'La agencia', 'Equipo, forma de trabajo, sedes y compromisos de Puzzle Marketing.'],
  ['/casos-de-exito', 'Casos de éxito', 'Ejemplos de proyectos y resultados medidos; algunos casos están pendientes de completar.'],
  ['/contacto', 'Contacto', 'Formulario de contacto, información de las sedes y preguntas frecuentes.'],
  ['/paid-media', 'Paid media', 'Estrategia y gestión de publicidad digital en varias plataformas.'],
  ['/google-ads', 'Google Ads', 'Gestión de campañas de búsqueda, Performance Max, Shopping y medición.'],
  ['/publicidad-en-redes-sociales', 'Publicidad en redes sociales', 'Campañas y creatividad para Meta Ads y otras redes sociales.'],
  ['/medicion-y-tracking', 'Medición y tracking', 'Medición de conversiones, etiquetado, integraciones y datos de ventas.'],
  ['/web-ux-cro', 'Web, UX y CRO', 'Diseño web, páginas de destino, análisis de comportamiento y conversión.'],
  ['/crm-y-automatizacion', 'CRM y automatización', 'Implantación y conexión del CRM, respuesta y seguimiento comercial.'],
  ['/inteligencia-artificial', 'Inteligencia artificial', 'Aplicaciones de IA a la atención, la creatividad y los procesos comerciales.'],
  ['/seo-geo-contenidos', 'SEO, GEO y contenidos', 'Visibilidad en buscadores y asistentes de IA, contenido y medición.'],
  ['/consultoria-estrategica', 'Consultoría estratégica', 'Diagnóstico, prioridades, indicadores y acompañamiento a equipos.'],
];

const escapeXml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const decodeHtml = (text) => text.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (match, entity) => {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  if (entity[0] === '#') {
    const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
    return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : match;
  }
  return named[entity.toLowerCase()] ?? match;
});

// Conserva los textos prerenderizados y añade los datos de FAQ que la interfaz muestra dinámicamente.
function extractContent(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
  const faq = main.match(/<script\b[^>]*\bid="faq-data"[^>]*>([\s\S]*?)<\/script>/i)?.[1];
  let text = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '')
    .replace(/<form\b[^>]*>[\s\S]*?<\/form>/gi, '')
    .replace(/<h([1-6])\b[^>]*>/gi, (_, level) => `\n\n${'#'.repeat(Math.min(Number(level) + 2, 6))} `)
    .replace(/<\/(?:p|div|section|article|h[1-6]|li|button|tr)>|<br\s*\/?\s*>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  text = decodeHtml(text).split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
  if (faq) {
    try {
      const items = JSON.parse(faq);
      text += '\n\n### Preguntas y respuestas completas\n' + items.map(({ q, a }) => `\n**${q}**\n${a}`).join('\n');
    } catch (error) {
      throw new Error(`No se pudieron procesar las preguntas frecuentes: ${error}`);
    }
  }
  return text;
}

export function discoveryFiles() {
  let site;
  return {
    name: 'puzzle-discovery-files',
    hooks: {
      'astro:config:done': ({ config }) => { site = config.site; },
      'astro:build:done': async ({ dir, logger }) => {
        if (!site) throw new Error('Configura site en astro.config.mjs para generar las URL de rastreo.');
        const origin = new URL(site);
        const url = (path) => new URL(path, origin).href;
        const out = fileURLToPath(dir);
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([path]) => `  <url><loc>${escapeXml(url(path))}</loc></url>`).join('\n')}\n</urlset>\n`;
        const index = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>${escapeXml(url('/page-sitemap.xml'))}</loc></sitemap>\n</sitemapindex>\n`;
        const robots = `# Se permite el rastreo de las páginas públicas a buscadores y agentes de IA.\nUser-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${url('/sitemap_index.xml')}\n`;
        const llms = `# Puzzle Marketing\n\n> Agencia de marketing digital en Alicante que conecta campañas, web, medición y seguimiento comercial para evaluar resultados hasta la venta.\n\n## Páginas informativas\n\n${pages.map(([path, title, description]) => `- [${title}](${url(path)}): ${description}`).join('\n')}\n\n## Contenido ampliado\n\n- [Texto de las páginas informativas](${url('/llms-full.txt')}): contenido publicado y preguntas frecuentes disponibles en las páginas.\n\n## Contacto\n\n- [Contactar](${url('/contacto')}): datos y formulario de contacto.\n`;
        const sections = await Promise.all(pages.map(async ([path, title]) => {
          const file = path === '/' ? join(out, 'index.html') : join(out, path.slice(1), 'index.html');
          const html = await readFile(file, 'utf8');
          return `## ${title}\n\nFuente: ${url(path)}\n\n${extractContent(html)}`;
        }));
        const full = `# Puzzle Marketing: contenido de las páginas informativas\n\n> Texto generado a partir de las páginas públicas durante la compilación. Consulta cada página para la presentación y el contexto completos.\n\n${sections.join('\n\n---\n\n')}\n`;
        await Promise.all([
          writeFile(join(out, 'page-sitemap.xml'), sitemap),
          writeFile(join(out, 'sitemap_index.xml'), index),
          writeFile(join(out, 'sitemap.xml'), index),
          writeFile(join(out, 'robots.txt'), robots),
          writeFile(join(out, 'llms.txt'), llms),
          writeFile(join(out, 'llms-full.txt'), full),
        ]);
        logger.info(`Generados sitemap, robots.txt y archivos para IA con ${pages.length} páginas.`);
      },
    },
  };
}
