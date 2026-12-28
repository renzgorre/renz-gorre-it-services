# 2-Minute Prospect Website Preview Guide (`/preview/[slug]`)

Every JSON file in `src/data/previews/` automatically generates a mobile-first, light-mode commercial preview at `/preview/<slug>` with `noindex, nofollow` set so prospect demos never appear in Google search results.

## Private resorts

```powershell
npm run preview:resort -- "Resort Name" "Barangay, City"
```

This makes the file with the resort's name on it. Then put in their real rates, hours, guest limit and amenities, and deploy. Messages to send with it are in `docs/sales-kit.md`.

## How to Spin Up a New Prospect Preview

1. **Duplicate a starter JSON config** inside `src/data/previews/`:
   - Clinics, medspas, or appointment businesses → copy `src/data/previews/solis-dental.json`
   - Contractors, renovations, interiors, or field services → copy `src/data/previews/verge-builders.json`

   ```powershell
   Copy-Item src/data/previews/solis-dental.json src/data/previews/acme-clinic.json
   ```

2. **Edit 6 core fields** in `src/data/previews/acme-clinic.json`:
   - `"slug"`: `"acme-clinic"` (matches the URL `/preview/acme-clinic`)
   - `"businessName"`: Prospect's real business name
   - `"industry"`: `"clinic"`, `"contractor"`, or `"b2b"`
   - `"tagline"` & `"subheadline"`: Tailored 1-line value proposition + supporting copy
   - `"brandColors"`:
     - `"primary"`: Brand colour (hex, e.g. `"#0f766e"`)
     - `"accent"`: High-contrast CTA colour (hex, e.g. `"#ea580c"`)
     - `"surface"`: Soft light section tint (hex, e.g. `"#f8fafc"`)
   - `"location"`, `"phone"`, `"email"`, `"hours"`, and 3–6 `"services"` items

3. **Keep `"isConceptDemo": true` for outreach**:
   - Displays the dismissible top bar (*"Custom preview prepared by Renz Gorre IT Services — Ready to launch in 14 days"*) linking back to `https://renzgorre.com/#contact`.
   - Leave `"testimonials": []` empty unless using real, approved quotes from the prospect's public listing.

4. **Preview locally or deploy**:
   ```powershell
   npm run build
   npm run deploy
   ```
   Share `https://renzgorre.com/preview/acme-clinic` directly in your outreach email or message.
