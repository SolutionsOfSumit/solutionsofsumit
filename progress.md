# Portfolio Website — Engineering Progress & Architecture Handoff

> **Purpose**: Complete living handoff log so any developer or AI agent can immediately understand the architecture, what has been implemented, what was verified, and how to continue extending the project without losing context.

---

## 1. Project Overview & Source Inputs
- **Owner**: Sumit Upadhyay (`officially.sumit.upadhyay@gmail.com` | `+91 8319619088`)
- **Social Links**:
  - GitHub: `https://github.com/SolutionsOfSumit`
  - LinkedIn: `https://linkedin.com/in/solutionsofsumit`
- **Source Files Used**:
  - `content.md`: Defines website inspiration, code-formatted typing quotes, CLI mode with subject in ASCII & tab command hints, Git folder check system for `./projects` & `./certificates`, services, projects, certificates, and social links.
  - `resume.pdf`: Extracted full profile summary, 3 work experiences (`White Gold Agro Farm`, `Freelance | Full-Stack & AI`, `Woxsen Times`), 4 projects (`Deep Seek Clone`, `Handwriting Recognition Project`, `AI-Gallery`, plus `ThinkNotes` from `content.md`), technical skills matrix, Woxsen University education (`B.Tech CSE`, `CGPA 8.1/10`, `Expected March 2027`), and certifications (`IBM: Computer Networks and Network Security`, `NPTEL: Internet Crimes and Cyber Security`).
  - `styles/mpo.png`: Visual template collage; **Style 1** (top panel: `"Hello"` dark obsidian/charcoal studio aesthetic with dramatic centered monochrome portrait, minimal top navigation, editorial italic subtitle, and bottom vertical scroll indicator) is the primary design baseline.
  - `subject/`: Personal subject images copied to `public/subject/` during sync:
    - `inhuddie.png` (Hero dramatic hoodie portrait — default hero model)
    - `professional.jpeg` (Studio headshot — About profile & default CLI ASCII pose)
    - `standinup.png` (Full-body standing pose — selectable in Hero & CLI ASCII)
    - `casualFace.png` (Available in `public/subject/casualFace.png`)
    - `SignatureWhite.png` (Transparent white signature used in top nav & footer)

---

## 2. Architecture & File Map
| Path | Purpose |
| :--- | :--- |
| `index.html` | App shell loading `Plus Jakarta Sans`, `Cormorant Garamond`, and `JetBrains Mono`. |
| `package.json` | Scripts: `sync`, `dev`, `build`, `preview`, `hooks:install`. Stack: React 19, Vite 6, TypeScript 5.7, `lucide-react`. |
| `vite.config.ts` | Vite configuration with custom `gitFolderSyncPlugin` watching `./projects` and `./certificates` during `npm run dev`. |
| `scripts/sync-content.mjs` | Git-aware content scanner (`git status --porcelain -uall` & `git ls-files`) + Markdown/frontmatter parser + asset copier (`public/subject/`, `public/resume.pdf`, `public/dynamic/`). |
| `scripts/generate-ascii.ps1` | Windows PowerShell `System.Drawing` script converting `subject/` photos into multi-density ASCII art in `src/data/asciiPortrait.ts`. |
| `.githooks/pre-commit` | Optional Git pre-commit hook running `node scripts/sync-content.mjs` automatically. Activate via `npm run hooks:install`. |
| `src/data/portfolioData.ts` | Central strongly-typed data layer merging base data (`content.md` + `resume.pdf`) with `src/data/generatedContent.json`. |
| `src/data/generatedContent.json` | Auto-generated output from `scripts/sync-content.mjs` (gitignored so builds stay fresh). |
| `src/data/asciiPortrait.ts` | Auto-generated ASCII art poses (`studio`, `hoodie`, `standing`) for CLI Mode. |
| `src/components/CodeQuoteTyper.tsx` | Interactive live typing widget rendering Coding, Development, Cybersecurity, and Technology quotes formatted as code snippets (TypeScript, Python, Bash, Rust) with pause/next/copy controls. |
| `src/components/HoverPreviewStage.tsx` | `ProjectHoverPreview` & `CertificateHoverPreview` components displaying folder screenshots/images (if added to `./projects/<name>` or `./certificates/<name>`) or bespoke visual mockups & embossed credential cards on hover/focus. |
| `src/components/CliMode.tsx` | Interactive full/windowed CLI overlay with ASCII portrait pose switcher (`studio`, `hoodie`, `standing`), clickable tab command hint chips (`projects`, `experience`, `certificates`, `services`, `skills`, `quotes`, `git-check`, `about`, `gui`), Tab autocomplete, and Up/Down command history. |
| `src/components/SignaturePreloader.tsx` | Pre-load intro sequence where `SignatureLogo.png` writes in from left to right while the live website glitches/flickers in the background, then flies and docks into the top-nav logo slot. |
| `src/App.tsx` | Main Style 1 layout tying together Signature Preloader, Top Nav, Hero Stage (with pose switcher + `Hello.` + `CodeQuoteTyper`), About & Skills, Services (`01–04`), Experience Timeline, Projects Hover Stage, Certificates Hover Stage, Contact Footer, and CLI Mode (`Ctrl+K` or `` ` ``). |
| `src/styles/luxury.css` | Custom dark obsidian/charcoal editorial stylesheet (`#121318` base, `#d4af37` warm gold micro-accents, responsive breakpoints). |

---

## 3. Implemented Features Checklist
- [x] **Style 1 Luxury Editorial Dark Theme**: Deep obsidian `#121318` canvas, centered portrait vignette, oversized `"Hello."` display heading, italic Cormorant Garamond subtitle rule, bottom vertical scroll line, and `SignatureWhite.png` branding.
- [x] **Subject Model Integration**: All `subject/` images synced to `public/subject/`, interactive `hoodie` / `studio` / `standing` pose switcher in the hero, studio portrait in About section.
- [x] **Code-Formatted Typing Quotes**: `CodeQuoteTyper` cycles through 5 curated quotes across `Coding`, `Development`, `Cybersecurity`, and `Technology` with typewriter animation, pause/play, next, and copy.
- [x] **CLI Mode with ASCII Subject & Tab Hints**: Toggle via navbar `CLI MODE` button, `Ctrl+K`, or `` ` `` key. Shows Sumit in ASCII art alongside clickable command hints for every section (`projects`, `preview <name>`, `experience`, `certificates`, `cert <name>`, `services`, `skills`, `quotes`, `git-check`, `pose <type>`, `about`, `contact`, `clear`, `gui`).
- [x] **Git Folder Check & Auto-Add System**: `scripts/sync-content.mjs` checks `./projects/<folder>/*.md` and `./certificates/<folder>/*.md` using Git status/tracked files. Empty folders are left untouched (preserving base items); folders containing `.md` + optional images are automatically parsed, copied to `public/dynamic/`, and added to the website.
- [x] **Hover Previews for Projects & Certificates**: Hovering/focusing any project or certificate updates the sticky preview panel with bespoke mockups/embossed credentials or real folder images.
- [x] **Signature Write-On Preloader & Glitch Intro**: On initial load, `SignatureLogo.png` reveals with a left-to-right calligraphic writing animation and pen-nib glow while the background website flickers with CRT/chromatic glitch bursts, then smoothly translates and scales into its top-left navbar position (`Skip [ESC]` and `prefers-reduced-motion` supported).

---

## 4. Verification Status (Latest Session)
- `node scripts/sync-content.mjs`: Tested both empty state (`0 folder project(s) and 0 folder certificate(s)`) and temporary `projects/temp-demo/README.md` (`gitStatus: "modified/untracked"`, `changedFolders: ["temp-demo"]`); temporary test folders removed afterward so `projects/` and `certificates/` remain clean.
- `npm run build` (`sync-content.mjs && tsc -b && vite build`): Passed with 0 TypeScript errors and clean Vite bundle output in `dist/`.
- `vite preview` HTTP check: Verified HTML, bundled assets, `/subject/inhuddie.png`, `/subject/SignatureWhite.png`, and `/resume.pdf` return HTTP 200.

---

## 5. How to Run & Extend (For Future Agents or Sessions)
1. **Run locally**:
   ```bash
   npm install
   npm run dev
   ```
   Vite watches `./projects` and `./certificates` automatically during `npm run dev`.
2. **Add a new Project via Git folder**:
   Create `./projects/<project-folder>/README.md` (optional frontmatter: `title`, `tags`, `link`, `liveUrl`, `image`) and optional `.png`/`.jpg` screenshot inside that folder. Run `npm run sync` (or let `npm run dev` / `npm run build` / `.githooks/pre-commit` sync it automatically).
3. **Add a new Certificate via Git folder**:
   Create `./certificates/<cert-folder>/README.md` (optional frontmatter: `title`, `issuer`, `date`, `credentialId`, `link`, `tags`, `image`) and optional certificate image inside that folder.
4. **Suggested Next Enhancements (Optional)**:
   - Add real project screenshots inside `./projects/<project_name>/` and certificate scans/images inside `./certificates/<cert_name>/` so hover previews render authentic media.
   - Add a dedicated interactive Resume PDF modal viewer or contact form backend (e.g. Formspree / Resend / FastAPI endpoint).
   - Run `npm run hooks:install` if you want `.githooks/pre-commit` active in Git (`git config core.hooksPath .githooks`).
   - Deploy to Vercel / Netlify / Cloudflare Pages (`npm run build` outputs to `dist/`).
