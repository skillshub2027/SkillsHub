#!/usr/bin/env bash
# Server-side deploy for Skills Hub Academy. Install as /usr/local/bin/deploy-skillshub.sh (chmod 755).
#
# It is the forced command of the GitHub Actions SSH key (see docs/DEPLOYMENT.md), so it
# ignores anything the client asks to run and only reads a .tar.gz of the source on stdin.
# .env and data/ are never touched. The compose file is the server-owned /opt/skills-hub-deploy/docker-compose.yml,
# never the one in the archive. If the build fails, the running site is left as it was.
set -euo pipefail

APP_DIR=/var/www/skills-hub
STAGE=$(mktemp -d /tmp/skills-hub-deploy.XXXXXX)
trap 'rm -rf "$STAGE"' EXIT

echo "==> Receiving source"
tar -xzf - -C "$STAGE" --no-same-owner --no-same-permissions

[ -f "$STAGE/package.json" ] && [ -f "$STAGE/Dockerfile" ] || { echo "Archive does not look like the project"; exit 1; }

echo "==> Updating $APP_DIR (keeping .env and data/)"
if command -v rsync >/dev/null; then
  rsync -a --delete --exclude='/.env' --exclude='/data' "$STAGE"/ "$APP_DIR"/
else
  cp -a "$STAGE"/. "$APP_DIR"/
fi

COMPOSE=(docker compose --project-directory "$APP_DIR" -f /opt/skills-hub-deploy/docker-compose.yml)
echo "==> Building"
"${COMPOSE[@]}" build
echo "==> Restarting"
"${COMPOSE[@]}" up -d

echo "==> Waiting for the site"
for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null http://127.0.0.1:3017/robots.txt; then
    echo "Deployed."
    exit 0
  fi
  sleep 2
done
echo "Site did not come up. Recent logs:"
docker logs --tail 40 skills-hub-web
exit 1
