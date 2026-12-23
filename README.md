<div align="center">

# ChatGPT Smart RTL Patcher

**Read and write naturally in Persian, Arabic, and Hebrew, without disrupting English or code.**

A right-to-left and typography patch for the official [ChatGPT](https://chatgpt.com/download) desktop app, including its built-in Codex features and older standalone Codex installs.

<a href="https://github.com/mmnaderi/chatgpt-rtl/releases"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/releases/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Releases&amp;valueColor=38bdf8&amp;logoColor=38bdf8" /><img alt="Releases" src="https://shieldcn.dev/github/releases/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Releases&amp;valueColor=0284c7&amp;logoColor=0284c7" /></picture></a>
<a href="https://github.com/mmnaderi/chatgpt-rtl/stargazers"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/stars/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Stars&amp;valueColor=facc15&amp;logoColor=facc15" /><img alt="Stars" src="https://shieldcn.dev/github/stars/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Stars&amp;valueColor=d97706&amp;logoColor=d97706" /></picture></a>
<a href="https://github.com/mmnaderi/chatgpt-rtl/forks"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/forks/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Forks&amp;valueColor=c084fc&amp;logoColor=c084fc" /><img alt="Forks" src="https://shieldcn.dev/github/forks/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Forks&amp;valueColor=9333ea&amp;logoColor=9333ea" /></picture></a>
<a href="https://www.npmjs.com/package/chatgpt-rtl"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/npm/dt/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Downloads&amp;valueColor=4ade80&amp;logoColor=4ade80" /><img alt="Downloads" src="https://shieldcn.dev/npm/dt/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Downloads&amp;valueColor=16a34a&amp;logoColor=16a34a" /></picture></a>

<a href="https://github.com/mmnaderi/chatgpt-rtl/graphs/contributors"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/contributors/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Contributors&amp;valueColor=fb7185&amp;logoColor=fb7185" /><img alt="Contributors" src="https://shieldcn.dev/github/contributors/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Contributors&amp;valueColor=e11d48&amp;logoColor=e11d48" /></picture></a>
<a href="https://github.com/mmnaderi/chatgpt-rtl/pulls?q=is%3Apr+is%3Aopen"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/open-prs/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Open+PRs&amp;valueColor=22c55e&amp;logoColor=22c55e" /><img alt="Open PRs" src="https://shieldcn.dev/github/open-prs/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Open+PRs&amp;valueColor=15803d&amp;logoColor=15803d" /></picture></a>
<a href="https://github.com/mmnaderi/chatgpt-rtl/pulls?q=is%3Apr+is%3Aclosed"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/closed-prs/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Closed+PRs&amp;valueColor=94a3b8&amp;logoColor=94a3b8" /><img alt="Closed PRs" src="https://shieldcn.dev/github/closed-prs/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Closed+PRs&amp;valueColor=64748b&amp;logoColor=64748b" /></picture></a>
<a href="https://github.com/mmnaderi/chatgpt-rtl/pulls?q=is%3Apr+is%3Amerged"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/merged-prs/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=dark&amp;font=space-grotesk&amp;label=Merged+PRs&amp;valueColor=a855f7&amp;logoColor=a855f7" /><img alt="Merged PRs" src="https://shieldcn.dev/github/merged-prs/mmnaderi/chatgpt-rtl.svg?variant=secondary&amp;size=xs&amp;mode=light&amp;font=space-grotesk&amp;label=Merged+PRs&amp;valueColor=7e22ce&amp;logoColor=7e22ce" /></picture></a>

[Features](#features) · [Install](#install) · [CLI Options](#cli-options) · [Uninstall](#uninstall) · [How it works](#how-it-works) · [Development](#development) · [Downloads & Stars](#downloads--stars) · [AI RTL Patches](#ai-agents--editors-rtl-patches) · [فارسی](#فارسی) · [العربية](#arabic)

</div>

![ChatGPT Smart RTL screenshot](codex-rtl-screenshot.png)

---

ChatGPT Smart RTL adds Right-to-Left (RTL) support and typography controls to the **ChatGPT desktop app**. It sets the direction of each paragraph as you type and read, while keeping code blocks, math, menus and app controls left-to-right; Persian/RTL conversation titles in the Codex sidebar are right-aligned.

## Features

- **Natural text direction:** Choose **Smart detection** to align each paragraph, list item and table to its language, even while a reply is streaming; choose **Force RTL** when you want everything right-aligned.
- **Code & math stay LTR:** Code blocks, bare arithmetic (`2 + 3 = 5`) and LaTeX (`$x^2$`) stay left-to-right inside RTL text.
- **RTL tables:** Persian, Arabic and Hebrew tables read right-to-left, and each cell keeps its own direction.
- **Conversation only:** RTL applies to the chat and composer. Menus and toolbars keep the app's native LTR; only Persian/RTL conversation titles in the Codex sidebar are right-aligned.
- **Typography your way:** Choose either Codex's selected font or this extension's embedded Vazirmatn font, then (for the extension font) pick a Default, macOS-readable or Coding preset and fine-tune Persian/Arabic, English and code fonts. Text size and line height have separate sliders.
- **Persian keyboard fix:** `Shift + 2` types `@` instead of `٬`.
- **Quick controls:** A floating settings panel in the bottom corner with an RTL switch, live app/patch status, full Persian panel translation and light/dark theme support.

Settings are saved in `~/.chatgpt-rtl.json` and restored when you reopen the app.

## Install

Follow the steps for your operating system. [Node.js](https://nodejs.org/) is required; you don't need to clone this repository.

> **Before running the patch:** Quit ChatGPT if it is open.

> [!WARNING]
> **App updates:** On macOS, use `npx chatgpt-rtl --prepare-update` while RTL is active. It safely restores the saved official signature, opens ChatGPT for its normal update flow, and never modifies Sparkle or its verification. After the official update, quit the app and run `npx chatgpt-rtl` again. `--restore` remains available for a permanent uninstall. A patched app cannot update while its `app.asar` has been changed because the publisher's code signature no longer matches.

### macOS

1. Node.js must be installed (`brew install node` or from [nodejs.org](https://nodejs.org/)).
2. In Terminal, run:

   ```bash
   npx chatgpt-rtl
   ```

3. If you see *Permission Denied*, the tool opens **System Settings → Privacy & Security → App Management** for you. Enable your terminal app there, then run the command again. No `sudo` needed.

The patcher looks for `ChatGPT.app` in `~/Applications` and `/Applications`, then falls back to an older `Codex.app`. `ChatGPT Classic.app` is not a patch target because it has no Electron `app.asar` archive.

### Linux

1. Node.js must be installed (`sudo apt install nodejs npm`).
2. In a terminal, run:

   ```bash
   sudo npx chatgpt-rtl
   ```

### Windows

1. Node.js must be installed (`winget install OpenJS.NodeJS.LTS`).
2. In PowerShell (Run as Administrator), run:

   ```powershell
   npx chatgpt-rtl
   ```

The Microsoft Store version cannot be changed in place. The patcher copies it to `%LOCALAPPDATA%\Programs\Codex-Patched`, patches the copy and puts a **Codex (Patched)** shortcut on your desktop.

<a id="cli-options"></a>

### CLI Options

| Command | Description |
| :--- | :--- |
| `npx chatgpt-rtl` | **Auto-detect & patch** the installed ChatGPT app |
| `npx chatgpt-rtl --asar "/path/to/app.asar"` | Patch an app in a non-standard location |
| `npx chatgpt-rtl --status` | Read-only report: installed app, RTL patch version and backup availability |
| `npx chatgpt-rtl --reapply` | Safely restore an existing patch, then apply the current RTL version |
| `npx chatgpt-rtl --prepare-update` | macOS: restore the official signature and open ChatGPT for its normal updater |
| `npx chatgpt-rtl --restore` | Revert the patch and restore the original app |

The old command name `npx codex-rtl` still works.

Use `--reapply` after updating this package. Quit ChatGPT/Codex first; the command refuses to proceed if the app is running or a safe backup is unavailable.

<a id="uninstall"></a>

## Uninstall / Revert the patch

Quit ChatGPT and run with `--restore`:

```bash
npx chatgpt-rtl --restore
```
*(On Linux, run it with `sudo`. On Windows, run it in an Administrator terminal.)*

## How it works

1. **Detection:** Finds the current ChatGPT app, or an older Codex install, and reads the real Electron entry point from `package.json`.
2. **Safe backup:** Stores a versioned backup outside the app bundle, in `~/.codex-rtl/backups/`.
3. **Smart injection:** Injects the RTL engine and repacks `app.asar`, keeping the native `app.asar.unpacked` files as they are.
4. **Integrity:** Updates the patched archive's Electron ASAR integrity hash and preserves every other integrity entry (such as `webview.asar`) when refreshing the macOS framework digest.
5. **macOS signing:** Keeps the official bundle files needed for restore, re-signs only the outer app ad-hoc and verifies the whole bundle. An app that is already broken or ad-hoc signed must be reinstalled before patching.
6. **Offline font:** Embeds the Vazirmatn Variable font.

## Development

The injected browser payload is built from source modules, so edit `src/`, not the generated `bin/payload.js`:

- `src/rtl-core.cjs`: pure, DOM-free detection engine (script ranges, LaTeX/arithmetic isolation, table direction). Unit-tested.
- `src/rtl-payload.js`: the DOM layer (observer, per-element direction, math islands, conversation scoping).
- `src/rtl-widget.js`: the floating settings panel.
- `tools/build-payload.mjs`: assembles the above into `bin/payload.js`.

```bash
npm run build   # regenerate bin/payload.js from src/
npm test        # rebuild, then run unit + jsdom payload smoke tests
```

`npm test` runs the unit tests **and** a jsdom smoke test that runs the full assembled payload against a mock DOM. This catches assembly and scoping mistakes that unit tests alone miss. Please keep it green.

## Downloads & Stars

**npm downloads**

<a href="https://www.npmcharts.com/compare/chatgpt-rtl"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/chart/npm/chatgpt-rtl.svg?font=space-grotesk&amp;color=22c55e&amp;fill=22c55e&amp;logo=false&amp;title=Downloads+%E2%80%94+chatgpt-rtl&amp;mode=dark" /><img alt="chart" src="https://shieldcn.dev/chart/npm/chatgpt-rtl.svg?font=space-grotesk&amp;color=22c55e&amp;fill=22c55e&amp;logo=false&amp;title=Downloads+%E2%80%94+chatgpt-rtl&amp;mode=light" /></picture></a>

**Star history**

<a href="https://www.star-history.com/?repos=mmnaderi%2Fchatgpt-rtl&type=date&legend=top-left"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/chart/github/stars/mmnaderi/chatgpt-rtl.svg?font=space-grotesk&amp;color=eab308&amp;fill=eab308&amp;logo=false&amp;title=Stars+%E2%80%94+mmnaderi%2Fchatgpt-rtl&amp;icon=ri%3AFaStar&amp;mode=dark" /><img alt="chart" src="https://shieldcn.dev/chart/github/stars/mmnaderi/chatgpt-rtl.svg?font=space-grotesk&amp;color=eab308&amp;fill=eab308&amp;logo=false&amp;title=Stars+%E2%80%94+mmnaderi%2Fchatgpt-rtl&amp;icon=ri%3AFaStar&amp;mode=light" /></picture></a>


## AI Agents & Editors RTL Patches

A curated list of community and official RTL & typography patches for AI coding agents, assistants, and developer tools:

| Tool / App | Patch Repository | Author | Description |
| :--- | :--- | :--- | :--- |
| **Antigravity** | [`antigravity-rtl`](https://github.com/mmnaderi/antigravity-rtl) | [@mmnaderi](https://github.com/mmnaderi) | Smart RTL & typography patcher for Antigravity and Antigravity IDE |
| **Claude** | [`claude-desktop-rtl`](https://github.com/mmnaderi/claude-desktop-rtl) | [@mmnaderi](https://github.com/mmnaderi) | RTL and Persian typography patch for Claude Desktop |
| **Comet** | [`comet-patch`](https://github.com/mmnaderi/comet-patch) | [@mmnaderi](https://github.com/mmnaderi) | Language-specific prompts and typography patch for Comet (macOS) |
| **Cursor** | [`cursor-rtl`](https://github.com/mmnaderi/cursor-rtl) | [@mmnaderi](https://github.com/mmnaderi) | Smart RTL and Persian font patch for Cursor AI editor |
| **Hermes Agent** | [`hermes-persian-rtl`](https://github.com/mmnaderi/hermes-persian-rtl) | [@mmnaderi](https://github.com/mmnaderi) | Typography & smart RTL plugin for Hermes Agent Desktop |
| **OpenCode** | [`opencode-rtl`](https://github.com/SMhdAsadi/opencode-rtl) | [@SMhdAsadi](https://github.com/SMhdAsadi) | Smart RTL patcher for OpenCode desktop app |
| **Qoder** | [`qoder-rtl`](https://github.com/Pezhm4n/qoder-rtl) | [@Pezhm4n](https://github.com/Pezhm4n) | RTL patcher for Qoder desktop chat |
| **ZCode** | [`rtl-zcode`](https://github.com/Morteza-NW/rtl-zcode) | [@Morteza-NW](https://github.com/Morteza-NW) | Persian & Arabic RTL support for ZCode Desktop |
| **Zed** | [`Zed-RTL`](https://github.com/AmirAliManzar/Zed-RTL) | [@AmirAliManzar](https://github.com/AmirAliManzar) | RTL text rendering and caret movement for Zed editor |


> Have you created or spotted an RTL patch for another AI agent or editor? Please [open a pull request](https://github.com/mmnaderi/chatgpt-rtl/pulls) to add it here!

---

<div dir="rtl">

<a id="فارسی"></a>

## فارسی

**خواندن و نوشتن فارسی در ChatGPT، بدون به‌هم‌ریختن متن انگلیسی و کد.**

ChatGPT Smart RTL یک ابزار خط فرمان برای افزودن پشتیبانی راست‌به‌چپ و تنظیمات تایپوگرافی به **اپ دسکتاپ ChatGPT** (همراه با Codex داخل آن) و نسخه‌های قدیمی Codex است.

### امکانات

- **جهت‌دهی متن:** در حالت **Smart detection** هر پاراگراف، آیتم لیست و جدول بر اساس زبان خودش راست‌چین یا چپ‌چین می‌شود، حتی وقتی پاسخ در حال نوشته‌شدن است. با **Force RTL** همه‌چیز راست‌چین می‌شود.
- **کد و فرمول چپ‌چین می‌مانند:** بلوک‌های کد، محاسبه‌ها (`2 + 3 = 5`) و فرمول‌های LaTeX داخل متن فارسی چپ‌به‌راست می‌مانند.
- **جدول راست‌به‌چپ:** جدول‌های فارسی از راست خوانده می‌شوند و هر خانه جهت خودش را نگه می‌دارد.
- **فقط داخل گفتگو:** راست‌چین روی چت و کادر نوشتن اعمال می‌شود. منوها و نوار ابزار چپ‌چین می‌مانند؛ فقط عنوان گفت‌وگوهای فارسی/RTL در سایدبار Codex راست‌چین می‌شوند.
- **تایپوگرافی دلخواه:** انتخاب کنید از فونت فعلی Codex استفاده شود یا فونت **وزیرمتن (Vazirmatn Variable)** این افزونه. در حالت افزونه می‌توانید preset پیش‌فرض، خوانای macOS یا برنامه‌نویسی را انتخاب و فونت فارسی/عربی، انگلیسی و کد را جداگانه تنظیم کنید. اندازهٔ متن و فاصلهٔ خطوط هم کنترل مستقل دارند.
- **رفع مشکل کیبورد فارسی:** `Shift + 2` به جای «٬» علامت `@` تایپ می‌کند.
- **دسترسی سریع:** پنل شناور با کلید روشن/خاموش RTL، وضعیت زندهٔ نسخهٔ برنامه، ترجمهٔ کامل فارسی پنل، و هماهنگی با تم روشن یا تیره.

تنظیمات در `~/.chatgpt-rtl.json` ذخیره می‌شوند.

### نصب

پیش از اجرا، ChatGPT را کاملاً ببندید. [Node.js](https://nodejs.org/) لازم است.

1. **مک (macOS):**
   ```bash
   npx chatgpt-rtl
   ```
   *(در صورت خطای دسترسی، ابزار صفحهٔ App Management را باز می‌کند؛ ترمینال خود را آنجا فعال کنید و دوباره اجرا کنید. نیازی به `sudo` نیست.)*

2. **لینوکس (Linux):**
   ```bash
   sudo npx chatgpt-rtl
   ```

3. **ویندوز (Windows):**
   PowerShell را با دسترسی Administrator باز کرده و اجرا کنید:
   ```powershell
   npx chatgpt-rtl
   ```
   نسخهٔ Microsoft Store در جای خودش قابل تغییر نیست؛ ابزار یک کپی در `%LOCALAPPDATA%\Programs\Codex-Patched` می‌سازد و میان‌بر **Codex (Patched)** را روی دسکتاپ می‌گذارد.

> [!WARNING]
> **به‌روزرسانی برنامه:** در macOS، وقتی RTL فعال است، `npx chatgpt-rtl --prepare-update` را اجرا کنید. این فرمان امضای رسمی ذخیره‌شده را به‌صورت امن بازمی‌گرداند، ChatGPT را برای روند update عادی خودش باز می‌کند و هیچ تغییری در Sparkle یا اعتبارسنجی آن نمی‌دهد. پس از update رسمی، برنامه را ببندید و دوباره `npx chatgpt-rtl` را اجرا کنید. `--restore` همچنان برای حذف دائمی patch است. تا وقتی `app.asar` تغییر کرده باشد، update مستقیم ممکن نیست؛ چون امضای ناشر دیگر با محتوای برنامه یکسان نیست.

### گزینه‌های خط فرمان

| دستور | توضیحات |
| :--- | :--- |
| `npx chatgpt-rtl` | **تشخیص و پچ خودکار** برنامهٔ ChatGPT نصب‌شده |
| `npx chatgpt-rtl --asar "/path/to/app.asar"` | پچ برنامه در مسیر غیرمعمول |
| `npx chatgpt-rtl --status` | گزارش فقط‌خواندنی از برنامه، نگارش RTL و وجود بکاپ |
| `npx chatgpt-rtl --reapply` | بازگردانی امن patch موجود و نصب نگارش فعلی RTL |
| `npx chatgpt-rtl --prepare-update` | macOS: بازگردانی امضای رسمی و باز کردن ChatGPT برای update عادی |
| `npx chatgpt-rtl --restore` | بازگردانی برنامه به نسخهٔ اصلی |

نام قدیمی `npx codex-rtl` هم همچنان کار می‌کند.

پس از به‌روزرسانی این ابزار، ابتدا ChatGPT/Codex را کامل ببندید و سپس `--reapply` را اجرا کنید. اگر برنامه باز باشد یا بکاپ امن در دسترس نباشد، دستور متوقف می‌شود.

### بازگردانی به حالت اولیه (Uninstall)

ChatGPT را ببندید و دستور زیر را اجرا کنید:

```bash
npx chatgpt-rtl --restore
```
*(در لینوکس با `sudo` و در ویندوز در ترمینال Administrator اجرا کنید.)*

### پچ‌های RTL برای سایر دستیارها و ویرایشگرهای هوش مصنوعی

فهرست ابزارها و پچ‌های جامعهٔ کاربری برای پشتیبانی از راست‌به‌چپ و تایپوگرافی در دستیارها و ابزارهای هوش مصنوعی:

| ابزار / برنامه | ریپازیتوری پچ | توسعه‌دهنده | توضیحات |
| :--- | :--- | :--- | :--- |
| **Antigravity** | [`antigravity-rtl`](https://github.com/mmnaderi/antigravity-rtl) | [@mmnaderi](https://github.com/mmnaderi) | پچ هوشمند RTL و تایپوگرافی برای Antigravity و Antigravity IDE |
| **Claude** | [`claude-desktop-rtl`](https://github.com/mmnaderi/claude-desktop-rtl) | [@mmnaderi](https://github.com/mmnaderi) | پشتیبانی از راست‌چین و فونت فارسی در Claude Desktop |
| **Comet** | [`comet-patch`](https://github.com/mmnaderi/comet-patch) | [@mmnaderi](https://github.com/mmnaderi) | بهینه‌سازی پرامپت‌ها و اصلاح تایپوگرافی Comet در مک |
| **Cursor** | [`cursor-rtl`](https://github.com/mmnaderi/cursor-rtl) | [@mmnaderi](https://github.com/mmnaderi) | پچ هوشمند راست‌چین و فونت فارسی برای ویرایشگر Cursor AI |
| **Hermes Agent** | [`hermes-persian-rtl`](https://github.com/mmnaderi/hermes-persian-rtl) | [@mmnaderi](https://github.com/mmnaderi) | افزونهٔ تایپوگرافی و RTL برای نسخه دسکتاپ Hermes Agent |
| **OpenCode** | [`opencode-rtl`](https://github.com/SMhdAsadi/opencode-rtl) | [@SMhdAsadi](https://github.com/SMhdAsadi) | پچ هوشمند RTL برای برنامه دسکتاپ OpenCode |
| **Qoder** | [`qoder-rtl`](https://github.com/Pezhm4n/qoder-rtl) | [@Pezhm4n](https://github.com/Pezhm4n) | پچ راست‌چین‌سازی محیط چت دسکتاپ Qoder |
| **ZCode** | [`rtl-zcode`](https://github.com/Morteza-NW/rtl-zcode) | [@Morteza-NW](https://github.com/Morteza-NW) | پشتیبانی هوشمند از راست‌چین و فونت فارسی در برنامه دسکتاپ ZCode |
| **Zed** | [`Zed-RTL`](https://github.com/AmirAliManzar/Zed-RTL) | [@AmirAliManzar](https://github.com/AmirAliManzar) | اصلاح رندر متن راست‌چین و حرکت نشانگر در ادیتور Zed |

> اگر برای ابزار یا ادیتور هوش مصنوعی دیگری پچ راست‌چین ساخته‌اید، خوشحال می‌شویم با [ارسال Pull Request](https://github.com/mmnaderi/chatgpt-rtl/pulls) آن را به این لیست اضافه کنید!

برای گزارش مشکل یا پیشنهاد تغییر، [Issue ثبت کنید](https://github.com/mmnaderi/chatgpt-rtl/issues) یا [Pull Request بفرستید](https://github.com/mmnaderi/chatgpt-rtl/pulls).

</div>

---

<a id="arabic"></a>

<div dir="rtl">

# مُصحِّح ChatGPT الذكي لدعم الكتابة من اليمين إلى اليسار

[English](#chatgpt-smart-rtl-patcher) · [فارسی](#فارسی) · **العربية**

مُصحِّح ذكي لدعم الكتابة من اليمين إلى اليسار (RTL) لتطبيق ChatGPT لسطح المكتب المدمج مع Codex، وكذلك نسخ Codex المستقلة القديمة؛ يجلب دعمًا متقنًا للعربية والفارسية والعبرية وغيرها من اللغات التي تُكتب من اليمين إلى اليسار.

يقوم ChatGPT Smart RTL بحقن محرك RTL داخل التطبيق، ويعالج مشكلات الكتابة المختلطة الاتجاه، ويُصحِّح أزرار التحكم الأصلية بالنافذة على أنظمة RTL، ويضيف لوحة إعدادات صغيرة للخطوط وارتفاع السطر والتخطيط.

## المميزات

- **الاتجاه التلقائي الذكي**: يكتشف تلقائيًا ما إذا كانت الفقرة عربية/RTL أو إنجليزية/LTR ويضبط محاذاتها بدقة — حتى أثناء وصول الرد المتدفق.
- **بقاء المعادلات والشيفرة قابلة للقراءة**: تُعزل العمليات الحسابية المجردة (`2 + 3 = 5`) ومعادلات LaTeX (`$x^2$`) من اليسار إلى اليمين داخل النص العربي بدلًا من انعكاسها، وتبقى كتل الشيفرة دائمًا LTR.
- **جداول من اليمين إلى اليسار**: تُقلَب الجداول العربية/العبرية لتُقرأ من اليمين إلى اليسار مع احتفاظ كل خلية باتجاهها.
- **إصلاح أزرار النافذة**: على نظام ويندوز بلغة عربية/RTL، تنعكس أزرار شريط العنوان (تصغير/تكبير/إغلاق) وشريط القوائم إلى الجهة الخاطئة؛ تُعيد الأداة إطار النافذة إلى LTR دون التأثير على اتجاه نص المحادثة.
- **الحصر داخل المحادثة**: يُطبَّق الاتجاه RTL داخل المحادثة فقط، بينما يبقى الشريط الجانبي والقوائم وأشرطة الأدوات باتجاه LTR الأصلي للتطبيق.
- **وضع RTL الإجباري**: تريد محاذاة كل شيء إلى اليمين؟ فعِّل المفتاح فقط.
- **خطوط مخصّصة**: حدِّد خطوطًا مختلفة للنص العربي، والنص الإنجليزي، وكتل الشيفرة.
- **التحكم في ارتفاع السطر**: شريط تمرير دقيق لضبط ارتفاع السطر.
- **إصلاح لوحة المفاتيح الفارسية**: يحوّل `Shift + 2` ليكتب `@` بدلًا من `٬`.
- **لوحة إعدادات أنيقة**: عنصر واجهة عائم في الزاوية السفلية اليمنى.
- **خط Vazirmatn مضمَّن**، و**توافق مع سمة التطبيق**.

## التثبيت

لا حاجة لتنزيل أي ملفات يدويًا. ثبِّت Node.js أولًا، ثم شغِّل الأمر الخاص بنظام تشغيلك.

تتحقق الأداة تلقائيًا من مسارات `~/Applications` و `/Applications` للبحث عن حزمة `ChatGPT.app` الحالية وتعود إلى `Codex.app` القديمة. أما `ChatGPT Classic.app` فليست هدفًا للتصحيح لأنها لا تستخدم أرشيف Electron `app.asar`.

### ماك (macOS)
```bash
brew install node   # إن لم يكن Node.js مثبَّتًا
npx chatgpt-rtl
```
أغلق ChatGPT قبل تشغيل الأمر. ولتصحيح مسار غير قياسي صراحةً:
```bash
npx chatgpt-rtl --asar "/full/path/to/app.asar"
```
> إذا ظهر خطأ "Permission Denied"، ستفتح الأداة صفحة App Management تلقائيًا؛ فعِّل مفتاح الطرفية ثم أعد المحاولة. لا حاجة إلى `sudo`.

### لينكس (Linux)
```bash
sudo apt install nodejs npm   # تجاوزه إن كان مثبَّتًا
sudo npx chatgpt-rtl
```

### ويندوز (Windows)
افتح **PowerShell** بصلاحيات **المسؤول**، ثم شغِّل:
```powershell
winget install OpenJS.NodeJS.LTS   # تجاوزه إن كان مثبَّتًا
npx chatgpt-rtl
```

> [!WARNING]
> **تحديثات التطبيق:** على macOS، استخدم `npx chatgpt-rtl --prepare-update` عندما يكون RTL مفعّلًا. يعيد الأمر التوقيع الرسمي المحفوظ بأمان ويفتح ChatGPT لمسار التحديث العادي، من دون تعديل Sparkle أو التحقق منه. بعد التحديث الرسمي، أغلق التطبيق وشغِّل `npx chatgpt-rtl` مجددًا. لا يمكن إجراء التحديث مباشرةً بينما يكون `app.asar` معدَّلًا لأن توقيع الناشر لم يعد يطابق محتوى التطبيق.

## الاستعادة إلى الحالة الأصلية (إلغاء التثبيت)

أغلق التطبيق ثم شغِّل الأمر مع الراية `--restore`:
```bash
npx chatgpt-rtl --restore
```
*(على لينكس شغِّله مع `sudo`، وعلى ويندوز في طرفية بصلاحيات المسؤول)*

## كيف تعمل الأداة؟

1. تحدِّد مكان تثبيت ChatGPT أو Codex القديم.
2. تحفظ نسخة احتياطية مُؤرَّخة خارج حزمة التطبيق المُوقَّعة في `~/.codex-rtl/backups/`.
3. تقرأ نقطة دخول Electron الحقيقية من `package.json` بدل افتراض اسم ملف ثابت.
4. تحافظ على بيانات `app.asar.unpacked` الأصلية أثناء حقن محرك RTL.
5. على macOS، تُحدِّث `ElectronAsarIntegrity` ليطابق ترويسة الأرشيف المُعاد تحزيمه.
6. على macOS، تحفظ ملفات الحزمة الرسمية اللازمة للاستعادة، وتوقِّع الحزمة الخارجية فقط توقيعًا ذاتيًا (ad-hoc)، ثم تتحقّق من الحزمة كاملةً.

## المساهمة

نرحّب بالمشكلات (Issues) وطلبات الدمج (Pull Requests). لنجعل ChatGPT متاحًا وجميلًا للجميع!

</div>

<a href="https://github.com/mmnaderi/chatgpt-rtl/graphs/contributors"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/contributors/mmnaderi/chatgpt-rtl.svg?names=true&amp;mode=dark" /><img alt="mmnaderi/chatgpt-rtl contributors" src="https://shieldcn.dev/contributors/mmnaderi/chatgpt-rtl.svg?names=true&amp;mode=light" /></picture></a>

<div align="center">

<picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Built%20by-a%20human.svg?variant=secondary&amp;logo=%F0%9F%91%A8%E2%80%8D%F0%9F%92%BB&amp;size=xs&amp;mode=dark&amp;font=space-grotesk"><img alt="Built by a Human" src="https://shieldcn.dev/badge/Built%20by-a%20human.svg?variant=secondary&amp;logo=%F0%9F%91%A8%E2%80%8D%F0%9F%92%BB&amp;size=xs&amp;mode=light&amp;font=space-grotesk"></picture>
&nbsp;
<picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/flag/ir.svg?variant=secondary&amp;label=Built+in&amp;size=xs&amp;mode=dark&amp;font=space-grotesk" /><img alt="Built in IRAN" src="https://shieldcn.dev/flag/ir.svg?variant=secondary&amp;label=Built+in&amp;size=xs&amp;mode=light&amp;font=space-grotesk" /></picture>
&nbsp;
<picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Buy%20me%20a%20coffee.svg?variant=secondary&amp;logo=buymeacoffee&amp;size=xs&amp;mode=dark&amp;font=space-grotesk"><img alt="Buy me a coffee" src="https://shieldcn.dev/badge/Buy%20me%20a%20coffee.svg?variant=secondary&amp;logo=buymeacoffee&amp;size=xs&amp;mode=light&amp;font=space-grotesk"></picture>

</div>
