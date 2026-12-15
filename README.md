# AlgoCheat — Coding Interview Cheatsheet

An interactive, searchable cheatsheet of the top coding-interview algorithms
(heaps, two heaps, DP, backtracking, graphs, tries, and more), plus a thin
Android APK that renders it.

## Architecture (why it's upgradable)

```
web/            ← the content ("backend"), hosted free on Netlify
android/        ← thin WebView APK that loads the Netlify URL
```

The APK only loads a URL. **Edit content in `web/`, push, and every installed
phone gets the update on next open — no re-install, no re-build.**

---

## 1. Host the content on Netlify (free)

**Option A — drag & drop (no GitHub needed, 60 seconds):**
1. Go to https://app.netlify.com/drop
2. Drag the `web/` folder onto the page.
3. You get a live URL like `https://random-name.netlify.app`.

**Option B — GitHub auto-deploy (best for ongoing updates):**
1. Push this repo to GitHub.
2. Netlify → "Add new site" → "Import from Git" → pick the repo.
3. `netlify.toml` already sets publish dir to `web/`. Deploy.
4. Every `git push` redeploys automatically.

Open the URL in Chrome on your phone → menu → **Add to Home Screen** to get an
app icon immediately (PWA, works offline). The APK below is optional.

---

## 2. Build the Android APK

Put your live Netlify URL into the app first:
- Edit `android/app/src/main/java/com/algocheat/app/MainActivity.java`
- Change `APP_URL` to your Netlify URL.

**Option A — cloud build (no Android Studio needed):**
1. Push the repo to GitHub.
2. GitHub → **Actions** tab → "Build APK" → **Run workflow** (or it runs on push).
3. When it finishes, download the `AlgoCheat-debug-apk` artifact.
4. Transfer `app-debug.apk` to your phone and install (allow "install from
   unknown sources").

**Option B — local build (if you have Android Studio / SDK):**
```bash
cd android
gradle assembleDebug          # or: ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 3. Update content later

Edit `web/data.js` (add/change patterns), bump `CHEAT_VERSION`, and in
`web/sw.js` bump the `CACHE` name (e.g. `algocheat-v2`) so clients refresh.
Push. Netlify redeploys; phones update on next open. **No APK rebuild needed**
unless you change the URL.
