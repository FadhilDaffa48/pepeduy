# ExamMate landing page

ExamMate is a university Digital Product Management launch simulation. The landing page uses Next.js App Router, TypeScript, Tailwind CSS, Motion, and Lucide.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To verify a production release:

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

## Deploy to Vercel

1. Push the project to a Git repository and import it in Vercel.
2. Select the **Next.js** framework preset and Node.js **24.x**. Keep the default install, build and output settings.
3. When the app is released, set `EXAMMATE_ANDROID_DOWNLOAD_URL` and/or `EXAMMATE_IOS_DOWNLOAD_URL` to the official HTTPS release links. For a bundled Android release, place the signed APK at `public/downloads/exammate.apk`.
4. Deploy and verify the homepage and download links from the public URL. The site shows the release status and links to the online demo when there are no release files or URLs.

## Product and assets

- The English hero is an illustrative preview based on the prototype. The official logo, app icon, and the original Indonesian screenshots are local exports from the [ExamMate Figma file](https://www.figma.com/design/ZhWU9WBcIoNxrDwUaiftLJ/HI-Fi-PPD?node-id=264-34).
- The navbar and hero CTAs lead to the download section. Release links are read at build time, so deploy again after changing the URLs or APK.
- The browser demo uses sample topics and fixed weights. Adjusting the available time divides the selected minutes across the topics. The demo sends no data.
- The locally hosted Plus Jakarta Sans font is distributed under the [SIL Open Font License](app/fonts/OFL.txt).
