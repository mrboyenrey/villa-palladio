# Villa Palladio

Single-property microsite for Villa Palladio, Los Flamingos, Benahavís —
marketed by The Only Standard and listed in The Property Vault.

Live at **https://villa-palladio.com**

Third site built from the Penthouse Hibiscus template. Design, section order and
pipeline are identical; only the content, media and per-listing constants change.

## Stack

Astro (static) + Tailwind CSS v4 + `sharp` for images, `ffmpeg-static` for video.

## Content

Copy is Max Bruhn's approved property description (December 2026 brief).
Photography is the supplied 63-frame set from `updatedimages.zip`, encoded to
WebP at 640/1280/2000 (plus 2560 for the four hero shots). The film is Max's
4K/HD master, transcoded to a 1440×810 web cut (9.1 MB, CRF 26, faststart).

**All listing data lives in one file:** [`src/data/property.ts`](src/data/property.ts).

| Fact | Value |
|---|---|
| Reference | VP-002 |
| Price | €6,500,000 · Asking price |
| Bedrooms / bathrooms | 5 / 5, plus 3 guest toilets |
| Built / plot | 878 m² (535 interior + 343 terraces) / 2,122 m² |
| Orientation | Southwest — sea, golf and panoramic views |
| Annual costs | IBI €1,854 · Community €132 · Refuse €18 |

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Dev server on :4321 |
| `npm run images` | Re-encode photography from `_source/photos` |
| `npm run photos:restore` | Rebuild `_source/photos` from the photographer's zip (see below) |
| `npm run build` | Images + production build into `dist/` |
| `npm run brochure` | Build `Villa-Palladio-Brochure.pdf` (internal leave-behind) |
| `npm run listing` | Build `listing/import.json` for the property vault |
| `npm run preview` | Serve `dist/` locally |

## Photography

The 63 originals live in `_source/photos/`, which is **gitignored** — they are
1.26 GB of 20 MB files and do not belong in the repository. Only the WebP
derivatives in `public/media/` are committed.

That means the mapping from Max's supplied filenames to the slugs the site uses
is recorded in [`scripts/photo-manifest.json`](scripts/photo-manifest.json):
each `pvNNN` with the original filename, its SHA-256 and its byte size. The
manifest was derived by hashing both sides, so it cannot disagree with what is
actually on disk.

To rebuild the masters from the zip Max sent:

```powershell
npm run photos:restore -- "C:\path\to\updatedimages.zip"
npm run images
```

The restore script extracts each member the manifest names, checks every byte
against the recorded SHA-256, and refuses to write anything that does not match,
so a truncated or different download fails loudly instead of quietly changing
the photography.

**Never reuse a filename for a different photograph.** Assets are served
`Cache-Control: public, max-age=31536000, immutable`, and Cloudflare holds them
at the edge, so replacing `pv004-2000.webp` with different content leaves
visitors and the CDN showing the old picture indefinitely. Give a new set a new
prefix — that is why the current files are `pv…` and the previous `pp…` files
were retired rather than overwritten.

## The downloadable PDF

The vault download at `thepropertvault.com/properties/villa-palladio/brochure`
serves the **client's unbranded window card** — `Villa-Palladio-Window-Card.pdf`,
three A4 pages built for print. It supersedes the generated brochure above; see
[DEPLOYMENT.md](DEPLOYMENT.md) for how it is installed.

## The film

The film file is named in `src/data/property.ts` as `filmFile` — currently
`palladio-film-56s.mp4`. Three surfaces play it, all through
[`src/components/Film.astro`](src/components/Film.astro):

| Surface | `preload` | Why |
|---|---|---|
| Main page, `#film` section | `none` | The cut is 9 MB; the poster shows immediately and nothing downloads until a visitor presses play. |
| `/video/` | `metadata` | That page exists to play the film, so the duration and first frame are worth the request. |
| Hero (≥1024px only) | the hero owns its own `<video>` | Autoplay, muted, no controls. |

All three check for the file at build time and fall back to the stills sequence
if it is missing, so the pages never break on a missing asset.

**Always give a new cut a new filename.** Assets carry a one-year `immutable`
header and Cloudflare caches mp4 for four hours, so re-uploading over an
existing name leaves visitors on the old film. Rename, update `filmFile`,
rebuild.

Max's master is 60 s and ends on a black "VILLA PALLADIO" end card, which looks
broken in a looping hero — the web cut stops at 56 s, on footage:

```powershell
node_modules\ffmpeg-static\ffmpeg.exe -i "_source\videos\PALLADIO_HD_UNBRANDED.mp4" -t 56 `
  -vf "scale=1440:810:flags=lanczos" -c:v libx264 -preset slow -crf 26 `
  -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart public\media\palladio-film-56s.mp4
```

## Known gaps

- **Floor plans have not been delivered.** `floorPlans` is an empty array, so the
  Plans section renders "Floor plans are being prepared by the architect and are
  available on request." Add plans to the data file and the grid returns.
- **Twelve photographs** is a thin gallery for a five-bedroom house — one
  bedroom, one bathroom, one kitchen. Worth asking Max for the rest.

## Notes

- No contact details anywhere on the site, by client instruction.
- The gallery holds 12 photographs: keep the count divisible by 3 and by 2.

See [DEPLOYMENT.md](DEPLOYMENT.md) for release and rollback.