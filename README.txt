CONTROLX — ANDROID APP SOURCE
=============================

WHAT'S INCLUDED
- index.html, styles.css, app.js: the app
- manifest.webmanifest and sw.js: installable/offline web-app support
- capacitor.config.json: configuration for packaging as an Android app

PRIVACY
All check-ins and goal settings are stored in localStorage on this device.
There is no account, analytics, server, or cloud sync. Anyone with access to
your unlocked phone/browser profile may be able to open the app. Clearing app
storage/browser data can erase your records.

OPTION A — TEST ON A COMPUTER
1. Install Node.js and Android Studio.
2. Extract this folder.
3. Open a terminal in this folder and run:
   npm init -y
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap add android
   npx cap sync android
   npx cap open android
4. In Android Studio, wait for Gradle sync.
5. Choose Build > Build Bundle(s) / APK(s) > Build APK(s).
6. Install the generated APK on your Android phone.

If Capacitor asks for a webDir build folder, create a folder named "www",
move index.html, styles.css, app.js, manifest.webmanifest and sw.js into it,
then change webDir in capacitor.config.json to "www", and run:
   npx cap sync android

OPTION B — INSTALL AS AN OFFLINE WEB APP
A PWA must first be opened from a secure HTTPS site (or localhost) to install.
After it has loaded once, its files are cached for offline use. On Android
Chrome, open the hosted page, tap the browser menu, then "Install app" or
"Add to Home screen". This option is not an APK.

IMPORTANT
You need a computer with Android Studio to build an APK from this source.
The app itself does not require internet after it has been installed and
opened once. Keep a backup if you want to preserve your data before clearing
app storage or uninstalling.
