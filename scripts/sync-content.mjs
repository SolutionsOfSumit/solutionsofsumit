import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT_DIR = process.cwd();
const PROJECTS_DIR = path.join(ROOT_DIR, 'projects');
const CERTIFICATES_DIR = path.join(ROOT_DIR, 'certificates');
const SUBJECT_DIR = path.join(ROOT_DIR, 'subject');
const PUBLIC_SUBJECT_DIR = path.join(ROOT_DIR, 'public', 'subject');
const PUBLIC_DYNAMIC_DIR = path.join(ROOT_DIR, 'public', 'dynamic');
const OUTPUT_FILE = path.join(ROOT_DIR, 'src', 'data', 'generatedContent.json');

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']);

function safeExecGit(cmd) {
  try {
    return execSync(`git -c safe.directory=* ${cmd}`, {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

function getGitFolderTelemetry(folderName) {
  const statusOut = safeExecGit(`status --porcelain -uall -- "${folderName}"`);
  const trackedOut = safeExecGit(`ls-files -- "${folderName}"`);
  const lastCommit = safeExecGit(`log -n 1 --format="%h %ci" -- "${folderName}"`);

  const changedFolders = new Set();
  const trackedFolders = new Set();

  for (const line of statusOut.split(/\r?\n/).filter(Boolean)) {
    const filePath = line.slice(3).replace(/^"|"$/g, '');
    const parts = filePath.split(/[\\/]/);
    if (parts.length >= 2 && parts[1]) {
      changedFolders.add(parts[1]);
    }
  }

  for (const line of trackedOut.split(/\r?\n/).filter(Boolean)) {
    const parts = line.split(/[\\/]/);
    if (parts.length >= 2 && parts[1]) {
      trackedFolders.add(parts[1]);
    }
  }

  return {
    changedFolders: Array.from(changedFolders),
    trackedFolders: Array.from(trackedFolders),
    lastCommit: lastCommit || null,
  };
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: normalized.trim() };
  }

  const yamlBlock = match[1];
  const body = match[2].trim();
  const meta = {};
  let currentArrayKey = null;

  for (const rawLine of yamlBlock.split('\n')) {
    const line = rawLine.trimEnd();
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const listMatch = line.match(/^\s*-\s+(.*)$/);
    if (listMatch && currentArrayKey) {
      if (!Array.isArray(meta[currentArrayKey])) meta[currentArrayKey] = [];
      meta[currentArrayKey].push(listMatch[1].replace(/^['"]|['"]$/g, '').trim());
      continue;
    }

    const kvMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kvMatch) {
      const key = kvMatch[1].trim();
      const val = kvMatch[2].trim();
      currentArrayKey = null;

      if (!val) {
        meta[key] = [];
        currentArrayKey = key;
      } else if (val.startsWith('[') && val.endsWith(']')) {
        meta[key] = val
          .slice(1, -1)
          .split(',')
          .map((s) => s.replace(/^['"]|['"]$/g, '').trim())
          .filter(Boolean);
      } else {
        meta[key] = val.replace(/^['"]|['"]$/g, '');
      }
    }
  }

  return { meta, body };
}

function extractMarkdownDetails(body, folderName) {
  const lines = body.split('\n');
  let title = '';
  const paragraphs = [];
  const highlights = [];
  let firstUrl = '';

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const urlMatch = trimmed.match(/https?:\/\/[^\s)]+/);
    if (urlMatch && !firstUrl) {
      firstUrl = urlMatch[0];
    }

    if (!title && /^#\s+(.+)/.test(trimmed)) {
      title = trimmed.replace(/^#\s+/, '').trim();
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      highlights.push(trimmed.replace(/^[-*]\s+/, '').trim());
      continue;
    }

    if (!trimmed.startsWith('#') && !trimmed.startsWith('```') && !trimmed.startsWith('![')) {
      paragraphs.push(trimmed);
    }
  }

  const fallbackTitle = folderName
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    title: title || fallbackTitle,
    description: paragraphs[0] || '',
    highlights: highlights.slice(0, 4),
    firstUrl,
  };
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function scanContentFolder(baseDir, category, gitTelemetry) {
  if (!fs.existsSync(baseDir)) return [];

  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  const items = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;

    const folderPath = path.join(baseDir, entry.name);
    const files = fs.readdirSync(folderPath, { withFileTypes: true }).filter((f) => f.isFile());

    // Leave empty folders untouched as requested
    if (files.length === 0) continue;

    const mdFiles = files
      .filter((f) => f.name.toLowerCase().endsWith('.md'))
      .sort((a, b) => {
        if (a.name.toLowerCase() === 'readme.md') return -1;
        if (b.name.toLowerCase() === 'readme.md') return 1;
        return a.name.localeCompare(b.name);
      });

    if (mdFiles.length === 0) continue;

    const primaryMdPath = path.join(folderPath, mdFiles[0].name);
    const rawMd = fs.readFileSync(primaryMdPath, 'utf8');
    const { meta, body } = parseFrontmatter(rawMd);
    const extracted = extractMarkdownDetails(body, entry.name);

    // Copy any preview image inside the folder to public/dynamic/<category>/<folder>
    const imageFiles = files.filter((f) => IMAGE_EXTENSIONS.has(path.extname(f.name).toLowerCase()));
    let previewImage = typeof meta.image === 'string' ? meta.image : typeof meta.preview === 'string' ? meta.preview : '';

    if (imageFiles.length > 0) {
      const targetDir = path.join(PUBLIC_DYNAMIC_DIR, category, entry.name);
      fs.mkdirSync(targetDir, { recursive: true });
      for (const img of imageFiles) {
        fs.copyFileSync(path.join(folderPath, img.name), path.join(targetDir, img.name));
      }
      if (!previewImage) {
        previewImage = `/dynamic/${category}/${encodeURIComponent(entry.name)}/${encodeURIComponent(imageFiles[0].name)}`;
      } else if (!previewImage.startsWith('http') && !previewImage.startsWith('/')) {
        const cleanName = previewImage.replace(/^\.\//, '');
        previewImage = `/dynamic/${category}/${encodeURIComponent(entry.name)}/${encodeURIComponent(cleanName)}`;
      }
    }

    const tags = Array.isArray(meta.tags)
      ? meta.tags
      : typeof meta.tags === 'string'
        ? meta.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [];

    const isGitDetected =
      gitTelemetry.changedFolders.includes(entry.name) ||
      gitTelemetry.trackedFolders.includes(entry.name);

    items.push({
      id: slugify(entry.name),
      folderName: entry.name,
      title: meta.title || extracted.title,
      description: meta.description || extracted.description || 'Added via dynamic Git Markdown folder detection.',
      highlights: extracted.highlights,
      tags,
      link: meta.link || meta.github || meta.url || extracted.firstUrl || '',
      liveUrl: meta.live || meta.liveUrl || '',
      issuer: meta.issuer || '',
      date: meta.date || meta.year || '',
      credentialId: meta.credentialId || '',
      previewImage,
      markdownBody: body,
      source: 'git-folder',
      gitStatus: gitTelemetry.changedFolders.includes(entry.name)
        ? 'modified/untracked'
        : isGitDetected
          ? 'tracked'
          : 'local',
    });
  }

  return items;
}

function syncStaticAssets() {
  if (fs.existsSync(SUBJECT_DIR)) {
    fs.mkdirSync(PUBLIC_SUBJECT_DIR, { recursive: true });
    for (const file of fs.readdirSync(SUBJECT_DIR, { withFileTypes: true })) {
      if (file.isFile()) {
        const src = path.join(SUBJECT_DIR, file.name);
        const dest = path.join(PUBLIC_SUBJECT_DIR, file.name);
        fs.copyFileSync(src, dest);
      }
    }
  }

  const resumeSrc = path.join(ROOT_DIR, 'resume.pdf');
  const resumeDest = path.join(ROOT_DIR, 'public', 'resume.pdf');
  if (fs.existsSync(resumeSrc)) {
    fs.mkdirSync(path.dirname(resumeDest), { recursive: true });
    fs.copyFileSync(resumeSrc, resumeDest);
  }

  const resumeViewerSrc = path.join(ROOT_DIR, 'resume', 'resume.pdf');
  const resumeViewerDest = path.join(ROOT_DIR, 'public', 'resume', 'resume.pdf');
  if (fs.existsSync(resumeViewerSrc)) {
    fs.mkdirSync(path.dirname(resumeViewerDest), { recursive: true });
    fs.copyFileSync(resumeViewerSrc, resumeViewerDest);
  }
}

export function syncContent() {
  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.rmSync(PUBLIC_DYNAMIC_DIR, { recursive: true, force: true });

  syncStaticAssets();

  const projectsGit = getGitFolderTelemetry('projects');
  const certsGit = getGitFolderTelemetry('certificates');

  const dynamicProjects = scanContentFolder(PROJECTS_DIR, 'projects', projectsGit);
  const dynamicCertificates = scanContentFolder(CERTIFICATES_DIR, 'certificates', certsGit);

  const payload = {
    syncedAt: new Date().toISOString(),
    gitTelemetry: {
      projects: projectsGit,
      certificates: certsGit,
      totalDynamicProjects: dynamicProjects.length,
      totalDynamicCertificates: dynamicCertificates.length,
    },
    projects: dynamicProjects,
    certificates: dynamicCertificates,
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `[git-content-sync] Synced ${dynamicProjects.length} folder project(s) and ${dynamicCertificates.length} folder certificate(s).`
  );
  return payload;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.url.replace('file:///', '').replace(/\//g, path.sep)) || process.argv[1]?.endsWith('sync-content.mjs')) {
  syncContent();
}
