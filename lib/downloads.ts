import { existsSync } from "node:fs";
import { join } from "node:path";

function httpsUrl(value: string | undefined) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function getDownloadOptions() {
  const androidUrl = httpsUrl(process.env.EXAMMATE_ANDROID_DOWNLOAD_URL);
  const iosUrl = httpsUrl(process.env.EXAMMATE_IOS_DOWNLOAD_URL);
  const localApk = existsSync(join(process.cwd(), "public", "downloads", "exammate.apk"));

  const options = [];
  if (androidUrl || localApk) {
    options.push({
      label: "Download for Android",
      href: androidUrl ?? "/downloads/exammate.apk",
      download: !androidUrl,
    });
  }
  if (iosUrl) {
    options.push({ label: "Download for iPhone", href: iosUrl, download: false });
  }

  return options;
}
