# Academic Homepage — Zhiyuan Zhou (周致远)

Live URL (once pushed): `https://zhiyuanzhou8.github.io/`

## Local Preview

```bash
cd homepage
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deploy to GitHub Pages

1. Create a **Public** repository on GitHub named **`ZhiyuanZhou8.github.io`** (leave it empty: do not initialize with README/.gitignore).
2. Push from this directory:

```bash
cd "/Users/zhouzhiyuan/Desktop/Accepted Papers/homepage"
git push -u origin main
```

3. Wait ~1 minute and open `https://zhiyuanzhou8.github.io/`.

## Optional: Bind a Custom Domain (e.g. `zyzhou.io`)

1. At your domain registrar DNS panel:
   - Add 4 `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add 1 `CNAME` record for `www`: `zhiyuanzhou8.github.io`
2. In GitHub repo **Settings → Pages → Custom domain**, enter `zyzhou.io`, click **Save**, and enable **Enforce HTTPS**.
