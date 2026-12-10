# Anushka Shinde — Portfolio

A soft-pastel, editorial personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Motion**, and **Lucide React** for **Anushka Shinde — AI Engineer & Full-Stack Developer**.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Replacing Placeholders With Your Real Assets & Details

All personal details, projects, skills, education, experience, and achievements are centralized in `src/data/` and `public/`.

### 1. Add Your Real Portrait
Place your portrait photo at:
- `public/images/profile/portrait.jpg` (also supports `.avif`, `.webp`, `.jpeg`, `.png`)

The `PortraitFrame` component automatically detects and renders it inside the hero oval and About section without any code edits.

### 2. Add Your Résumé PDF
Place your résumé PDF at:
- `public/resume/Anushka_Shinde_Resume.pdf`

Once present, the **Download Résumé ↓** buttons in the Hero and Contact sections enable direct PDF downloads automatically.

### 3. Update Personal Details & Social Links
Edit `src/data/profile.ts`:
- Set your verified `email` (and change `emailIsPlaceholder: false`).
- Add your verified `github.href` and `linkedin.href` URLs.
- Refine your `about.paragraphs` if desired.

### 4. Replace Project Placeholders
Edit `src/data/projects.ts` and add real project screenshots inside `public/images/projects/`:
- Update each project's `title`, `category`, `summary`, `description`, `technologies`, `imagePath`, `githubUrl`, `liveUrl`, and set `isPlaceholder: false`.
- Every project automatically gets a dedicated detail page at `/projects/[slug]`.

### 5. Update Education, Experience, Skills & Achievements
- **Education**: Add university names and years in `src/data/education.ts`.
- **Experience / Internships**: Add verified roles in `src/data/experience.ts`.
- **Skills**: Expand verified tools and frameworks in `src/data/skills.ts`.
- **Achievements & Certifications**: Add items in `src/data/achievements.ts`. The Achievements section stays hidden while empty.

## Optional Contact Form Email Integration

Copy `.env.example` to `.env.local` and configure Resend credentials:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_TO_EMAIL=your-email@example.com
CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
```

If these environment variables are not set, `/api/contact` returns HTTP `503` with `configured: false` and the UI guides visitors to open their email client directly via `mailto:` without faking submission.

## Verification & Deployment

Run typecheck, lint, and production build locally:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

### Deploy to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the `portfolio` directory in [Vercel](https://vercel.com).
3. Add `NEXT_PUBLIC_SITE_URL` (and optional `RESEND_API_KEY` / `CONTACT_TO_EMAIL`) in Vercel Environment Variables.
4. Deploy.
