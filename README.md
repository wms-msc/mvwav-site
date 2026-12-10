# mv.wav (public showcase)

**Live site: [mvwav508.com](https://mvwav508.com)**

mv.wav is a music hub for Martha's Vineyard: local artists, local shows, and local gear in one place. This repo is a cleaned, public copy of the frontend, shared as a showcase.

## Features

- **Island artist directory** with artist sign-up and approval
- **Artist logins** with self-serve page editing, song uploads, and password reset
- **Island Shuffle Radio**: a continuous player of local artists' songs, with a per-artist tip button
- **Live shows list** (via Bandsintown)
- **Island Music 2.0** local gear shop: reserve and pay at pickup, make-an-offer on used gear (sellers are emailed on offers), seller sign-up with photo upload, and seller logins with Green Room access
- **Green Room** members area

## Stack

- Frontend: plain HTML/CSS/JS with hash routing, no build step, on a Render static site (publish dir: this repo's root)
- Backend: Node/Express with SQLite on Render

## Notes

- The **backend lives in a private repo** and is not included here. Accounts, uploads, store prices and stock, and all personal data stay server-side.
- The Bandsintown show snapshot is not included; the live site loads shows from its backend.
- Font: Px437 IBM VGA 8x16 by VileR (CC BY-SA 4.0), see `assets/FONT-ATTRIBUTION.txt`.
