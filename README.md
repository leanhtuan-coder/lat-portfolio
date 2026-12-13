**Acknowledgment**

This project is a derivative work based on the original project by **[codewithsadee](https://github.com/codewithsadee)**. I have reworked and customized the code solely for my personal use and learning purposes. I would like to express my sincere gratitude to **[codewithsadee](https://github.com/codewithsadee)** for sharing their outstanding work on GitHub, which served as the foundation and inspiration for this project.

All credit for the original project goes entirely to **[codewithsadee](https://github.com/codewithsadee)**. My modifications are intended only as personal enhancements and do not in any way compete with or replace the original work.

**Thank you.**

---

## Development

The site is a React app built with [Vite](https://vite.dev) and Cloudflare's [Kumo](https://github.com/cloudflare/kumo) component library (Tailwind CSS v4, Phosphor icons).

```sh
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

All page content lives in `src/data.ts`. Static files (images, the CV, `CNAME`) live in `public/`.

## Deployment

Every push to `master` builds the site and deploys `dist/` to GitHub Pages through `.github/workflows/deploy.yml`. The repository's Pages source must be set to **GitHub Actions** (Settings → Pages → Build and deployment → Source).
