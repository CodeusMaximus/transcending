# Transcending Psychiatry native patient app

A separate locally bundled Capacitor 8 client. It does not load a remote URL into the privileged Capacitor WebView. The official Browser plugin opens the real IntakeQ portal in Safari View Controller on iOS and Custom Tabs on Android. The native Done/close/back control returns to the local app. No iframe, credential proxy, or native storage of patient information is implemented.

## Build and test
Use Node 22+ and the Capacitor 8 supported native toolchains. From this folder:
```sh
npm install
npm run build
npm run android:add
npm run native:sync
npm run android:open
```
For iOS, on macOS with Xcode:
```sh
npm run ios:add
npm run native:sync
npm run ios:open
```
Generate platform projects once, then sync after changes. Sign with the practice's developer accounts. Native icons, signing, device testing, accessibility review, privacy review and store submission remain required. Do not publish before verifying the actual IntakeQ authentication, booking and return behavior on both platforms.

Default hosted site is https://transcendingpsychiatry.com. For preview testing set VITE_PATIENT_SITE=https://transcending-yzat-git-feature-patient-pwa-dariuss-projects.vercel.app in native-app/.env.local before building. The hosted /app/native-booking page must be deployed on that origin and accessible on the device. Services, blog and booking open in dismissible native browser sheets. The existing website and PWA remain independent. The native app is not installed via the current website's PWA buttons.
