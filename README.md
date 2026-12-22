# Pediredlla Jaswanth Sai — Personal Portfolio

A modern, dark-themed personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Project Structure

```text
src/
├── components/
│   ├── About.jsx
│   ├── Certifications.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Interests.jsx
│   ├── MotionPrimitives.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   └── Skills.jsx
├── data/
│   └── portfolioData.js   # Edit profile, skills, projects, education, certifications
├── App.jsx
├── index.css
└── main.jsx
```

## Updating Content

All portfolio data lives in `src/data/portfolioData.js`:

- **Personal info & links:** Update `profile` and `profile.contact`.
- **Skills:** Update `skillCategories`.
- **Projects:** Replace placeholder entries in `projects`, set `isPlaceholder: false`, and provide `image`, `techStack`, `githubUrl`, and/or `liveUrl`.
- **Education CGPA:** Replace `cgpa: null` in `educationTimeline` with your current CGPA string (for example, `'8.5 / 10'`).
- **Certifications:** Add verified certificate objects (`{ id, title, issuer, date, url }`) to `certifications` to replace the empty state automatically.

## Contact Form Behavior

By default, submitting the contact form opens the visitor's default email app via a pre-filled `mailto:` draft and displays an honest notice (never a fake success message).

To enable direct form submissions with a backend or form endpoint (e.g., Formspree), create a `.env` file:

```env
VITE_CONTACT_FORM_ENDPOINT=https://your-form-endpoint.example/submit
```

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Deploying to GitHub Pages

The site is configured for the `pediredllajaswanthsai/jaswanthsai-portfolio`
repository.
After pushing the project to GitHub, enable **Settings → Pages → Build and
deployment → Source: GitHub Actions**. The workflow in
`.github/workflows/deploy.yml` then builds and deploys the site on every push to
`main`.

The live site URL will be:
`https://pediredllajaswanthsai.github.io/jaswanthsai-portfolio/`
