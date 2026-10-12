# Deployment

The site runs at **https://skills-hub-academy.com** on the shared server `84.21.171.11`.

| Piece | Where |
| --- | --- |
| Source on the server | `/var/www/skills-hub` |
| Container | `skills-hub-web` (image `skills-hub-web`), published on `127.0.0.1:3017` |
| nginx site | `/etc/nginx/sites-available/skills-hub-academy.com` (a copy of the starting config is in `deploy/`) |
| Certificate | Let's Encrypt, `skills-hub-academy.com` and `www`, renewed automatically by certbot |
| Environment | `/var/www/skills-hub/.env` (not in the repository). Holds the admin password. |
| Admin content and uploads | `/var/www/skills-hub/data` (mounted into the container; **back this folder up**) |

`www.skills-hub-academy.com` and plain HTTP both redirect to `https://skills-hub-academy.com`.

## Deploy an update

From the project folder, in Git Bash:

```bash
# 1. Upload the source (no node_modules, build output or local env files)
tar --exclude=./node_modules --exclude=./.next --exclude=./.venv --exclude=./.idea \
    --exclude=./.git --exclude=./main.py --exclude='./*.pdf' --exclude=./.env.local --exclude=./data \
    -czf - . | ssh root@84.21.171.11 'tar -xzf - -C /var/www/skills-hub --no-same-owner'

# 2. Rebuild and restart the container
ssh root@84.21.171.11 'cd /var/www/skills-hub && docker compose build && docker compose up -d'
```

Uploading adds and overwrites files but does not delete ones you removed locally. After removing files, delete them on
the server too, or clear `/var/www/skills-hub/src` before uploading. **Never delete `/var/www/skills-hub/data`**: it holds
everything edited in the admin and every uploaded photo.

The build runs `next build` inside Docker, so a type error or build failure stops the deploy and the running site is
left as it was.

## Environment variables on the server

Edit `/var/www/skills-hub/.env`, then rebuild as in step 2.

- `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER` are compiled into the site, so they need a **rebuild**.
- `ADMIN_PASSWORD` and `ADMIN_SECRET` are read at runtime.
- `RESEND_API_KEY`, `LEADS_TO_EMAIL`, `LEADS_FROM_EMAIL`, `LEADS_WEBHOOK_URL` and `LEADS_WEBHOOK_SECRET` are read at
  runtime; `docker compose up -d` is enough to apply them.

Until an enquiry delivery channel is set there, the live forms tell visitors their enquiry was not sent.

## Check it

```bash
ssh root@84.21.171.11 'docker ps --filter name=skills-hub-web; docker logs --tail 50 skills-hub-web'
curl -I https://skills-hub-academy.com
```

## Notes

- The server hosts many other sites. Only the paths in the table above belong to this one.
- nginx passes the visitor's address as `X-Real-IP`, which the enquiry rate limit uses.
- While `contentMode` is `"demo"` in `src/content/site.ts`, `robots.txt` blocks all crawlers.
