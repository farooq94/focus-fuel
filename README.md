# Focus Fuel — Marketing Site

Static marketing website for the iOS app **Focus Fuel** by Tech Verticks LLC.
Gamified focus & habit app — focus sessions, real-world challenges, Energy Points,
streaks, and Fuel Score. (Not an app blocker.)

## Structure

```
index.html              Landing page
privacy/index.html      Privacy Policy
support/index.html      Support page
assets/
  css/styles.css        Design system + all styles
  js/main.js            Scroll reveal + screenshot fallback
  brand/                logo.png, icon.png
  screenshots/          Drop 01-home.png … 05-achievements.png here
.nojekyll               Lets the assets/ folder serve on GitHub Pages
```

## Local preview

```bash
cd focus-fuel-site
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

Hosted on GitHub Pages from the `main` branch root.
