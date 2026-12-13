# Deployment — villa-palladio.com

Static site, served by the Caddy container on the PropertyVault VPS.

> **Status:** the domain has **no DNS record yet**. The build is uploaded to the
> origin and the Caddy block is in place, but nothing is reachable until
> Cloudflare points `@` and `www` at `<your-server-ip>` (proxied) and Caddy can
> complete its ACME challenge. **Add the records, then restart Caddy.**

## Where things live

| What | Where |
|---|---|
| Source | `C:\xampp\htdocs\Personal\villa-palladio` (git) |
| Build output | `dist/` (git-ignored) |
| Origin path (host) | `/srv/propertyvault/sites/villa-palladio.com` |
| Mount inside Caddy | `/srv/sites/villa-palladio.com` (read-only) |
| Caddy config | `/srv/propertyvault/docker/caddy/Caddyfile` |
| Backups | `/root/propertyvault-backup/` |
| SSH alias | `pvps` → `root@<your-server-ip>` (alias kept in your local `~/.ssh/config`) |

## Build

```powershell
cd C:\xampp\htdocs\Personal\villa-palladio
npm install
npm run build
```

`_source\photos` holds the 12 original JPEGs, `_source\videos` the 4K/HD masters.
Both are git-ignored.

## First release

1. **DNS** — at the registrar: nameservers → Cloudflare. Then `A @` and
   `A www` → `<your-server-ip>`, both proxied.
2. **Origin directory** — `mkdir -p /srv/propertyvault/sites/villa-palladio.com`
3. **Caddy block** — already appended, mirroring penthousehibiscus.com.
4. **Restart** — `docker restart propertyvault_caddy` to pick up the block and
   trigger certificate issuance.

## Release

```powershell
$tar = "$env:TEMP\vp2-dist.tar.gz"
tar -czf $tar -C dist .
scp $tar pvps:/root/vp2-dist.tar.gz
```

```bash
ssh pvps 'set -e
STAMP=$(date +%Y%m%d-%H%M)
BK=/root/propertyvault-backup/villa-palladio-$STAMP
mkdir -p "$BK"
tar -czf "$BK.tar.gz" -C /srv/propertyvault/sites/villa-palladio.com .
SITE=/srv/propertyvault/sites/villa-palladio.com
find "$SITE" -mindepth 1 -delete
tar -xzf /root/vp2-dist.tar.gz -C "$SITE"
chown -R root:root "$SITE"
find "$SITE" -type d -exec chmod 755 {} +
find "$SITE" -type f -exec chmod 644 {} +
echo "$BK.tar.gz" > /root/propertyvault-backup/LAST-VILLA-PALLADIO-BACKUP'
```

## Verify

```powershell
curl.exe -s -o NUL -w "%{http_code}`n" https://villa-palladio.com/
curl.exe -s -o NUL -w "%{http_code}`n" https://www.villa-palladio.com/    # expect 301
curl.exe -s -o NUL -w "%{http_code}`n" https://villa-palladio.com/nope     # expect 404
curl.exe -s -o NUL -w "%{http_code}`n" https://thepropertvault.com/        # must stay 200
```

## Rollback

```bash
ssh pvps 'set -e
BK=$(cat /root/propertyvault-backup/LAST-VILLA-PALLADIO-BACKUP)
SITE=/srv/propertyvault/sites/villa-palladio.com
find "$SITE" -mindepth 1 -delete
tar -xzf "$BK" -C "$SITE"
find "$SITE" -type d -exec chmod 755 {} +
find "$SITE" -type f -exec chmod 644 {} +
echo "restored from $BK"'
```

## Gotchas

- **`tour.mp4` is cached at the Cloudflare edge for 4 hours** — Caddy's asset
  matcher does not list `mp4`. A replaced video takes up to 4 hours to appear.
- **The firewall only admits Cloudflare ranges** on 80/443, so the origin cannot
  be reached by direct IP. ACME only works once the proxy points here.
- **Asset filenames are not content-hashed** and carry a one-year `immutable`
  header — rename replaced files rather than overwriting them.
- **No FTP.** Releases go over SSH keys; the deploy deletes the site directory
  before extracting.
- **The downloadable PDF is not part of this deploy** — it is installed on the
  vault instead. The client's unbranded window card
  (`Villa-Palladio-Window-Card.pdf`, 3 × A4, sha256 `71e6970e…`) is what the
  vault serves from `/properties/villa-palladio/brochure`:

  ```bash
  scp "Villa-Palladio-Window-Card.pdf" pvps:/root/villa-palladio-window-card.pdf
  ssh pvps 'install -m 644 -o root -g root /root/villa-palladio-window-card.pdf \
    /srv/propertyvault/storage/brochures/4/villa-palladio-window-card.pdf'
  ```

  then point `brochure_path` at it:

  ```sql
  UPDATE properties
     SET brochure_path = 'brochures/4/villa-palladio-window-card.pdf'
   WHERE id = 4;
  ```