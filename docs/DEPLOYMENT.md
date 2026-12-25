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

## Automatic deploy (GitHub Actions)

Every push to `master` runs `.github/workflows/deploy.yml`: audit, typecheck, lint and build, then it streams the source to the
server, where `deploy/deploy-skillshub.sh` unpacks it, rebuilds and restarts the container. Pull requests only run the checks.
Developers need no server access; they only push to GitHub.

One-time setup:

1. **Install the script on the server**
   ```bash
   scp deploy/deploy-skillshub.sh root@84.21.171.11:/usr/local/bin/deploy-skillshub.sh
   ssh root@84.21.171.11 'chmod 755 /usr/local/bin/deploy-skillshub.sh'
   ```
2. **Create a key used only for this** (on your machine): `ssh-keygen -t ed25519 -N "" -f skillshub_deploy -C skillshub-deploy`
3. **Authorise it on the server, limited to the script**, by adding one line to `/root/.ssh/authorized_keys`:
   ```
   restrict,command="/usr/local/bin/deploy-skillshub.sh" ssh-ed25519 AAAA...contents-of-skillshub_deploy.pub skillshub-deploy
   ```
   The key can run nothing else: no shell, no forwarding, no other projects.
4. **Add repository secrets** (GitHub → Settings → Secrets and variables → Actions):
   - `DEPLOY_SSH_KEY`: contents of the private file `skillshub_deploy`
   - `DEPLOY_HOST`: `84.21.171.11`
   - `DEPLOY_USER`: `root` (the account that owns the authorized_keys line)
   - `DEPLOY_KNOWN_HOSTS`: output of `ssh-keyscan -t ed25519 84.21.171.11`
5. Delete the local `skillshub_deploy` files. In GitHub, protect `master` (require pull requests) so only reviewed code deploys.

## Keeping the server safe from whoever can push

- The deploy key can only run `/usr/local/bin/deploy-skillshub.sh`, which lives on the server (a pusher cannot change it).
- The script builds with the **server-owned** `/opt/skills-hub-deploy/docker-compose.yml` (copy in `deploy/server-docker-compose.yml`),
  never the `docker-compose.yml` in pushed code. The container runs as uid 1000, read-only, with no capabilities, no privilege
  escalation, and memory/process limits. Its only host path is `data/`. To change these settings, edit the server file as root.
- In GitHub, the deploy job uses the `production` environment. Move the four `DEPLOY_*` secrets into it
  (Settings → Environments → production) and add yourself as **required reviewer**, so no deploy (and no workflow change that tries
  to read the key) runs without your approval.
- Protect `master` (Settings → Branches): require a pull request, require approval and **Require review from Code Owners**
  (`.github/CODEOWNERS`), and do not allow bypass.
- Remaining risk: approved site code runs inside the container and can read `.env` and `data/`. Review pushes accordingly.
