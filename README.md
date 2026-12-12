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
Photography is the supplied 12-frame set, encoded to WebP at 640/1280/2000
(plus 2560 for the four hero shots). The film is Max's 4K/HD master, transcoded
to a 1440×810 web cut (9.1 MB, CRF 26, faststart).

**All listing data lives in one file:** [`src/data/property.ts`](src/data/property.ts).

| Fact | Value |
|---|---|
| Reference | VP-002 |
| Price | €5,500,000 · Asking price |
| Bedrooms / bathrooms | 5 / 5, plus 3 guest toilets |
| Built / plot | 878 m² (535 interior + 343 terraces) / 2,122 m² |
| Orientation | Southwest — sea, golf and panoramic views |
| Annual costs | IBI €1,854 · Community €132 · Refuse €18 |

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Dev server on :4321 |
| `npm run images` | Re-encode photography from `_source/photos` |
| `npm run build` | Images + production build into `dist/` |
| `npm run brochure` | Build `Villa-Palladio-Brochure.pdf` |
| `npm run listing` | Build `listing/import.json` for the property vault |
| `npm run preview` | Serve `dist/` locally |

## The film

`public/media/tour.mp4` exists for this listing, so the hero autoplays it on
desktop (≥1024px) and the `/video/` page uses it instead of the stills
sequence — both switch automatically on the file's presence. Remove the file and
the stills sequence returns on the next build.

Re-cutting the video from the master:

```powershell
node_modules\ffmpeg-static\ffmpeg.exe -i "_source\videos\PALLADIO_HD_UNBRANDED.mp4" `
  -vf "scale=1440:810:flags=lanczos" -c:v libx264 -preset slow -crf 26 `
  -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart public\media\tour.mp4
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