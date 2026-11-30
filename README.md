# Mavin Opiyo Gogo: Personal Profile App

Next.js 14 (App Router) + TypeScript + Tailwind CSS. Frontend-only: no database or backend.
All personal content lives in `data/profileData.ts`.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

## Production check
```bash
npm run typecheck
npm run build && npm start
```

## Update your content
Edit `data/profileData.ts` only:
- Fill in `links.github`, `links.portfolio`, `links.resume` (put the CV PDF in `public/`, e.g. `/Mavin_Gogo_CV.pdf`).
- Items marked `source: "self"` are not on your LinkedIn. Set `showSelfReported: false` to hide them.

## Deploy to Vercel
```bash
git init && git add . && git commit -m "Initial commit"
# push to a GitHub repo, then import it at vercel.com/new
# or, with the CLI:
npm i -g vercel
vercel --prod
```
Set `NEXT_PUBLIC_SITE_URL` to your live URL in Vercel project settings.

## Deploy to an Ubuntu VPS
```bash
# Node 20 + pm2 + nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx
sudo npm i -g pm2

git clone <your-repo-url> mavin-profile && cd mavin-profile
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL=https://yourdomain.com
npm ci && npm run build
pm2 start npm --name mavin-profile -- start
pm2 save && pm2 startup
```
Nginx site (`/etc/nginx/sites-available/mavin-profile`), then enable it:
```nginx
server {
  listen 80;
  server_name yourdomain.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/mavin-profile /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d yourdomain.com
```
