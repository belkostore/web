# Belko Store – Website

Static website (HTML, CSS, JavaScript). No build step.

## Put it online with GitHub Pages
1. Create a new repository on GitHub, e.g. `belko-website`.
2. Upload **all files and folders from this folder** (index.html, css/, js/, assets/) to the root of the repository.
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After about a minute the site is live at `https://<your-name>.github.io/belko-website/`.

## Change content
Everything you will change often is in **`js/config.js`**:
- `discord`, `email` – links
- `supportHours` – support hours in German time (Europe/Berlin)
- `game.status`, `game.milestones` – main game status and roadmap
- `systems` – store systems on the Status page (`operational`, `maintenance`, `degraded`, `outage`, `offline`, `development`)
- `statusUpdated` – date shown as "Updated …"
- `stores` – store cards

Pages: Home · Our Stores · Uptown Nine · Status · Support. Day/night mode is saved in the browser.
