# Hardik Gupta — Portfolio (`guptahardik.in`)

Personal technology portfolio showcasing projects, research, systems engineering, and credentials.

## Local development

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

Deployed via GitHub Actions (`.github/workflows/deploy.yml`) to GitHub Pages with custom domain `guptahardik.in` (`public/CNAME`).

### Custom domain DNS records

At your domain registrar (DNS provider for `guptahardik.in`), configure:

**Apex domain (`@` / `guptahardik.in`) — `A` records:**
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

**`www` subdomain — `CNAME` record:**
- Name: `www`
- Target: `hardikgupta1709.github.io`
