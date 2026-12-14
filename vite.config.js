import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

const MEDIA = /\.(avif|gif|jpe?g|png|webp|webm|mp4|mov)$/i;

const LAB_DIR = 'public/assets/lab';
const LAB_MANIFEST = 'virtual:lab-manifest';
const LAB_MANIFEST_ID = `\0${LAB_MANIFEST}`;

const PROJECT_DIR = 'content/projects';
const PROJECT_PAGES = 'projects';
const PROJECT_TEMPLATE = 'projects/_page.html';
const PROJECT_MANIFEST = 'virtual:project-pages';
const PROJECT_MANIFEST_ID = `\0${PROJECT_MANIFEST}`;
/** Only pages that carry this marker are ever deleted. */
const GENERATED = 'generated: content/projects';

/**
 * A WebP file's own header, read here in Node.
 *
 * Measures its pixel size, and whether it carries an alpha channel. Both are
 * what the lab used to learn by decoding the whole picture in the page and
 * reading a 16x16 probe back off a canvas, once per file: at 4x CPU throttle
 * that was eight seconds of the lab's boot, all of it before the curtain could
 * lift. The numbers are the same ones the picture would report.
 *
 * `null` means "the page still has to look": a lossless WebP (its alpha flag
 * is not in the header) and anything that is not a WebP, a video above all.
 */
function webpMeta(file) {
  let buffer;
  try {
    buffer = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (buffer.length < 30) return null;
  if (buffer.toString('ascii', 0, 4) !== 'RIFF') return null;
  if (buffer.toString('ascii', 8, 12) !== 'WEBP') return null;

  const chunk = buffer.toString('ascii', 12, 16);

  // extended format: a 24 bit little endian canvas size, one less than real
  if (chunk === 'VP8X') {
    const w = 1 + (buffer[24] | (buffer[25] << 8) | (buffer[26] << 16));
    const h = 1 + (buffer[27] | (buffer[28] << 8) | (buffer[29] << 16));
    return { w, h, transparent: (buffer[20] & 0x10) !== 0 };
  }

  // simple lossy: the start code is followed by two 14 bit sizes
  if (chunk === 'VP8 ') {
    if (buffer[23] !== 0x9d || buffer[24] !== 0x01 || buffer[25] !== 0x2a) return null;
    const w = (buffer[26] | (buffer[27] << 8)) & 0x3fff;
    const h = (buffer[28] | (buffer[29] << 8)) & 0x3fff;
    return w && h ? { w, h, transparent: false } : null;
  }

  return null;
}

/**
 * The lab canvas shows every image in public/assets/lab. Exposing the folder
 * as a module keeps that true in dev and in the build: dropping a file in or
 * deleting one is enough, and nothing has to be listed by hand.
 *
 * Each entry carries the picture's size when its header could be read, so the
 * page can lay the lattice out without decoding anything first.
 */
function labManifest() {
  let root = process.cwd();

  const entries = () => {
    let names = [];
    try {
      names = fs.readdirSync(path.join(root, LAB_DIR));
    } catch {
      return [];
    }

    return names
      .filter((name) => MEDIA.test(name))
      .sort((a, b) => a.localeCompare(b))
      .map((name) => {
        const src = `/assets/lab/${name}`;
        const meta = webpMeta(path.join(root, LAB_DIR, name));
        return meta ? { src, ...meta } : { src };
      });
  };

  return {
    name: 'lab-manifest',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id === LAB_MANIFEST ? LAB_MANIFEST_ID : null;
    },
    load(id) {
      return id === LAB_MANIFEST_ID ? `export default ${JSON.stringify(entries())};` : null;
    },
    configureServer(server) {
      const dir = path.join(root, LAB_DIR);
      server.watcher.add(dir);

      const refresh = (file) => {
        if (path.dirname(file) !== dir || !MEDIA.test(file)) return;
        const mod = server.moduleGraph.getModuleById(LAB_MANIFEST_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
  };
}

/* ---------------- project pages ---------------- */

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const linkify = (text) =>
  text.replace(/https?:\/\/[^\s<>"')\]]+/g, (url) =>
    `<a class="project-copy__link" href="${url}" target="_blank" rel="noopener">${url}</a>`,
  );

/**
 * Minimal inline Markdown for project body copy: `[text](url)` links and bare
 * URLs become anchors; everything else is escaped. Only these two forms are
 * supported, which keeps the render safe and predictable.
 */
function renderInline(text) {
  const escaped = escapeHtml(text);
  const parts = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match;

  while ((match = pattern.exec(escaped))) {
    parts.push(linkify(escaped.slice(last, match.index)));
    const label = match[1];
    const href = match[2];
    parts.push(
      `<a class="project-copy__link" href="${href}" target="_blank" rel="noopener">${label}</a>`,
    );
    last = pattern.lastIndex;
  }

  parts.push(linkify(escaped.slice(last)));
  return parts.join('');
}

/** Every content/projects/*.json is a page. Nothing else is listed by hand. */
function readProjects(root) {
  const dir = path.join(root, PROJECT_DIR);
  let files = [];

  try {
    files = fs.readdirSync(dir).filter((name) => name.endsWith('.json'));
  } catch {
    return [];
  }

  return files
    .sort((a, b) => a.localeCompare(b))
    .map((file) => {
      try {
        const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
        const slug = String(data.slug || path.basename(file, '.json')).trim();
        if (!slug || !data.name || !data.image) {
          throw new Error('"name", "image" and "slug" are required');
        }
        return { ...data, slug };
      } catch (error) {
        console.error(`[projects] ${file}: ${error.message}`);
        return null;
      }
    })
    .filter(Boolean);
}

const VIDEO = /\.(webm|mp4|mov)$/i;

function renderProjectPage(template, project) {
  const gallery = (project.gallery || [])
    .map((shot) => {
      if (VIDEO.test(shot.src)) {
        const size =
          shot.w && shot.h ? ` width="${shot.w}" height="${shot.h}"` : '';
        return `<figure class="project-shot project-shot--video">
            <video src="${escapeHtml(shot.src)}"${size} autoplay loop muted playsinline preload="metadata"></video>
          </figure>`;
      }

      return `<figure class="project-shot">
            <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}"${
              shot.w && shot.h ? ` width="${shot.w}" height="${shot.h}"` : ''
            } loading="lazy" decoding="async" />
          </figure>`;
    })
    .join('\n');

  const body = (project.body || [])
    .map((paragraph) => `<p class="project-copy__p">${renderInline(String(paragraph))}</p>`)
    .join('\n');

  const size =
    project.imageW && project.imageH
      ? `width="${Number(project.imageW)}" height="${Number(project.imageH)}"`
      : '';

  const hero = VIDEO.test(project.image)
    ? `<video src="${escapeHtml(project.image)}"${size ? ` ${size}` : ''} autoplay loop muted playsinline preload="metadata"></video>`
    : `<img
            src="${escapeHtml(project.image)}"
            alt="${escapeHtml(project.imageAlt || project.name)}"
            ${size}
            fetchpriority="high"
            decoding="async"
          />`;

  const values = {
    name: escapeHtml(project.name),
    desc: escapeHtml(project.desc || ''),
    slug: escapeHtml(project.slug),
    image: escapeHtml(project.image),
    hero,
    gallery,
    body,
  };

  return template.replace(/\{\{\s*([a-zA-Z]+)\s*\}\}/g, (match, key) =>
    key in values ? values[key] : match,
  );
}

/**
 * Writes one page per JSON, from the shared template, and removes pages whose
 * JSON is gone. Runs when the config is read (dev and build), so a fresh clone
 * or CI checkout needs nothing but the JSON files.
 */
function writeProjectPages(root) {
  const projects = readProjects(root);

  let template = '';
  try {
    template = fs.readFileSync(path.join(root, PROJECT_TEMPLATE), 'utf8');
  } catch {
    return projects;
  }

  const out = path.join(root, PROJECT_PAGES);
  fs.mkdirSync(out, { recursive: true });

  const live = new Set(projects.map((project) => project.slug));
  fs.readdirSync(out, { withFileTypes: true }).forEach((entry) => {
    if (!entry.isDirectory() || live.has(entry.name)) return;

    const page = path.join(out, entry.name, 'index.html');
    try {
      if (!fs.readFileSync(page, 'utf8').includes(GENERATED)) return;
    } catch {
      return;
    }
    fs.rmSync(path.join(out, entry.name), { recursive: true, force: true });
  });

  projects.forEach((project) => {
    const dir = path.join(out, project.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), renderProjectPage(template, project));
  });

  return projects;
}

/**
 * The homepage rows learn their project URL from the same folder, so adding a
 * JSON is enough to link an existing row to its page.
 */
function projectPages() {
  let root = ROOT;

  return {
    name: 'project-pages',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id === PROJECT_MANIFEST ? PROJECT_MANIFEST_ID : null;
    },
    load(id) {
      if (id !== PROJECT_MANIFEST_ID) return null;

      const pages = readProjects(root).map(({ slug, name }) => ({ slug, name }));

      return [
        `const pages = ${JSON.stringify(pages)};`,
        `const byName = pages.reduce((map, page) => {`,
        `  map[page.name.trim().toLowerCase()] = page.slug;`,
        `  return map;`,
        `}, {});`,
        `export function projectHref(name) {`,
        `  const slug = byName[String(name || '').trim().toLowerCase()];`,
        `  return slug ? '/projects/' + slug + '/' : null;`,
        `}`,
      ].join('\n');
    },
    configureServer(server) {
      const dir = path.join(root, PROJECT_DIR);
      const template = path.join(root, PROJECT_TEMPLATE);
      server.watcher.add(dir);
      server.watcher.add(template);

      const refresh = (file) => {
        if (file !== template && (path.dirname(file) !== dir || !file.endsWith('.json'))) return;
        writeProjectPages(root);
        const mod = server.moduleGraph.getModuleById(PROJECT_MANIFEST_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', refresh);
      server.watcher.on('change', refresh);
      server.watcher.on('unlink', refresh);
    },
  };
}

/**
 * This is a static multi-page site. Vite's SPA fallback answers unknown URLs
 * with index.html in dev and preview, so add the same missing-page fallback
 * GitHub Pages applies to dist/404.html.
 */
function notFoundPage() {
  let root = process.cwd();

  const wantsHtml = (req) =>
    (req.method === 'GET' || req.method === 'HEAD') &&
    (req.headers.accept || '').includes('text/html');

  const pathnameOf = (url) => {
    try {
      return new URL(url, 'http://localhost').pathname;
    } catch {
      return null;
    }
  };

  const exists = (base, pathname) => {
    const clean = pathname.replace(/^\/+|\/+$/g, '');
    if (!clean) return true;

    return [path.join(base, clean), path.join(base, clean, 'index.html')].some(
      (file) => {
        try {
          return fs.statSync(file).isFile();
        } catch {
          return false;
        }
      },
    );
  };

  const isInternal = (pathname) =>
    pathname.startsWith('/@') ||
    pathname.startsWith('/__') ||
    pathname.startsWith('/node_modules/');

  const missing = (pathname, base) => {
    const bases = [base];
    if (base === root) bases.push(path.join(root, 'public'));
    return !bases.some((dir) => exists(dir, pathname));
  };

  const send = (req, res, html) => {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(req.method === 'HEAD' ? undefined : html);
  };

  return {
    name: 'not-found-page',
    configResolved(config) {
      root = config.root;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!wantsHtml(req)) return next();
        const pathname = pathnameOf(req.url);
        if (!pathname || isInternal(pathname) || !missing(pathname, root)) return next();

        try {
          const html = fs.readFileSync(path.join(root, '404.html'), 'utf8');
          server
            .transformIndexHtml(req.url, html)
            .then((page) => send(req, res, page))
            .catch(next);
        } catch {
          next();
        }
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!wantsHtml(req)) return next();
        const pathname = pathnameOf(req.url);
        if (!pathname || isInternal(pathname)) return next();

        const outDir = path.resolve(root, server.config.build.outDir);
        if (!missing(pathname, outDir)) return next();

        try {
          send(req, res, fs.readFileSync(path.join(outDir, '404.html'), 'utf8'));
        } catch {
          next();
        }
      });
    },
  };
}

export default defineConfig(() => {
  const projects = writeProjectPages(ROOT);

  return {
    plugins: [labManifest(), projectPages(), notFoundPage()],
    // The local-only dev overlay (src/dev/agentation.local.jsx, gitignored) is
    // pulled in with `@vite-ignore`, so Vite never scans it and does not learn
    // about its bare imports. Declaring them here keeps the optimizer from
    // failing with "Failed to resolve import react" on a fresh dev server.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'agentation'],
    },
    build: {
      target: ['es2018', 'safari13'],
      cssTarget: 'safari13',
      rollupOptions: {
        input: {
          main: 'index.html',
          labs: 'labs/index.html',
          notFound: '404.html',
          ...Object.fromEntries(
            projects.map((project) => [
              `project-${project.slug}`,
              `${PROJECT_PAGES}/${project.slug}/index.html`,
            ]),
          ),
        },
      },
    },
  };
});
