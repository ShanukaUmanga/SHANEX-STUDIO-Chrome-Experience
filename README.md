<div align="center">

![SHANEX STUDIO animated banner](docs/readme-banner.gif)

# SHANEX STUDIO — Chrome Experience

### A premium, customizable Chrome New Tab & browser theme starter kit.

[![Version](https://img.shields.io/badge/version-5.0.0-D6A94E?style=for-the-badge)](02_NextLevel_New_Tab/manifest.json)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](02_NextLevel_New_Tab/manifest.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-D6A94E?style=for-the-badge)](LICENSE)
[![HTML CSS JS](https://img.shields.io/badge/Made%20with-HTML%20%2F%20CSS%20%2F%20JS-222222?style=for-the-badge)](#technology)

**Created by [Shanuka Umanga](https://shanukaumanga.pages.dev/) · SHANEX STUDIO**

[Portfolio](https://shanukaumanga.pages.dev/) · [Getting Started](#-quick-installation) · [Customization](#-make-it-yours) · [Report an Issue](../../issues)

</div>

---

## ✨ About the project

SHANEX STUDIO Chrome Experience is a reusable starter project for creating a personalized Google Chrome look. It combines a Chrome browser theme with a customizable New Tab extension.

Use the included SHANEX STUDIO design, or replace the logo, wallpaper, profile photo, colors, shortcuts and text to build your own edition.

> **For everyone:** You do not need to be an advanced developer. Follow the setup steps, edit a few clearly marked files, and load your own version into Chrome.

## 🖥️ What's included?

| Component | What it does |
|---|---|
| `01_Chrome_Theme` | Browser frame, tab and toolbar color theme |
| `02_NextLevel_New_Tab` | Custom New Tab extension (Manifest V3) |
| Animated background | Moving wallpaper, gold light effects and snowfall |
| Custom shortcuts | Built-in links plus add/remove website shortcuts |
| Search interface | Google search field and quick action links |
| Profile panel | Personal intro with typewriter animation |
| Responsive layout | Adapts to different desktop window sizes |
| Extension branding | Custom extension icons and New Tab favicon |

## 🚀 Quick installation

### 1. Download the project

Click **Code → Download ZIP** on this GitHub repository, then extract it.

Or clone it:

```bash
git clone https://github.com/YOUR-USERNAME/SHANEX-STUDIO-Chrome-Experience.git
```

### 2. Load the New Tab extension

1. Open Google Chrome.
2. Visit `chrome://extensions`.
3. Turn **Developer mode** ON.
4. Click **Load unpacked**.
5. Select the `02_NextLevel_New_Tab` folder.
6. Open a new tab with `Ctrl + T`.

### 3. Apply the browser theme

1. Return to `chrome://extensions`.
2. Click **Load unpacked** again.
3. Select `01_Chrome_Theme`.
4. Open a new tab or browser window to see the complete design.

![Animated quick start](docs/quick-start.gif)

> Remove or disable older copies of this New Tab extension before installing the new copy to avoid conflicts.

## 🎨 Make it yours

You can personalize the project without rebuilding it from scratch.

### Replace your images

Open `02_NextLevel_New_Tab/assets/` and replace these files. Keep the exact filenames.

| File | Purpose |
|---|---|
| `shanex-logo.png` | Your logo |
| `shanex-profile.jpg` | Profile photo |
| `winter-gold-wallpaper.jpg` | New Tab background |

**Image tips:** use a transparent PNG logo, a square profile photo, and a high-resolution 16:9 wallpaper.

### Change the colors

Open `02_NextLevel_New_Tab/style.css`. At the top, edit:

```css
:root {
  --gold: #d9a94e;
  --gold2: #ffe5a1;
  --ink: #090a0c;
  --white: #f8f7f3;
}
```

For browser frame and tab colors, edit `colors` in `01_Chrome_Theme/manifest.json`.

### Change your profile text

Open `02_NextLevel_New_Tab/newtab.js` and find the `const bio = ...` line. Replace the sentence with your own introduction.

The profile name and skill tags are in `02_NextLevel_New_Tab/newtab.html`.

### Add your favorite shortcuts

Open a New Tab and click **＋ CUSTOMIZE**.

1. Enter a website name.
2. Enter its full URL, starting with `https://`.
3. Click **ADD TO QUICK ACCESS**.

You can add up to 12 custom shortcuts. They are stored in that browser's local storage and are not automatically synced to other devices.

### Change built-in shortcuts

Edit the shortcut links and labels in `02_NextLevel_New_Tab/newtab.html`. Each shortcut uses an anchor element with its destination in the `href` attribute.

## 📁 Project structure

```text
SHANEX-STUDIO-Chrome-Experience/
├── 01_Chrome_Theme/
│   ├── manifest.json
│   └── icon16.png, icon32.png, icon48.png, icon128.png
├── 02_NextLevel_New_Tab/
│   ├── manifest.json
│   ├── newtab.html
│   ├── style.css
│   ├── newtab.js
│   ├── assets/
│   │   ├── shanex-logo.png
│   │   ├── shanex-profile.jpg
│   │   ├── winter-gold-wallpaper.jpg
│   │   └── snowfall-overlay.gif
│   └── icons/
├── docs/
│   ├── readme-banner.gif
│   └── quick-start.gif
├── LICENSE
├── CUSTOMIZE.md
├── .gitignore
└── README.md
```

## 🧰 Technology

- HTML5
- CSS3 animations and responsive layout
- Vanilla JavaScript
- Chrome Extension Manifest V3
- Chrome Theme Manifest

No build tools, frameworks, package installation or server are required.

## 🔐 Privacy

- The New Tab interface does not require an account or backend server.
- Custom shortcuts are stored locally in the browser.
- Search requests are sent to Google when you submit the search form.
- Website shortcuts open the destinations you choose.
- The supplied profile photo is a static image; it is not connected to or synchronized with a Google account.
- Review the source code before using or modifying any extension.

## ⚠️ Chrome limitations

- Chrome themes can style browser frame and tab colors, but cannot force every native toolbar icon or third-party website favicon to a chosen color.
- Chrome's theme system does not provide a supported way to animate the real browser tab strip. Animated effects run inside the New Tab page.
- The New Tab extension and browser theme are separate components and must be loaded separately.

## 🛠️ Troubleshooting

**The New Tab page does not change**
- Confirm `02_NextLevel_New_Tab` is enabled at `chrome://extensions`.
- Check that the selected folder contains `manifest.json`.
- Disable older New Tab extensions that may conflict.

**Images are missing**
- Keep the original asset filenames and folder structure.
- Confirm images are inside `02_NextLevel_New_Tab/assets/`.

**My custom shortcuts disappeared**
- Custom shortcuts are stored locally. Clearing browser/extension data or using another browser profile may remove them.

**The browser theme did not apply**
- Load `01_Chrome_Theme` separately.
- Check for another active Chrome theme.

## 🤝 Contributing

Ideas, bug reports and improvements are welcome.

1. Fork this repository.
2. Create a branch for your change.
3. Make and test your update in Chrome.
4. Submit a Pull Request with a clear explanation and screenshots where useful.

Do not commit private information, personal photos or API keys.

## 📜 License & attribution

This project is released under the **MIT License**. You may use, modify and redistribute the code under the license terms.

The MIT License requires the copyright and permission notice to be included in copies or substantial portions of the software. Source files also contain SHANEX STUDIO attribution comments.

**Original project:** © 2026 Shanuka Umanga · SHANEX STUDIO  
**Official portfolio:** [shanukaumanga.pages.dev](https://shanukaumanga.pages.dev/)

The SHANEX STUDIO name, supplied logo and personal portrait are branding assets. The MIT license for the source code does not transfer ownership of those brand assets. Replace them with your own assets when creating your own edition.

---

<div align="center">

### Designed to be customized. Built to be shared.

**[Visit Shanuka Umanga's Portfolio](https://shanukaumanga.pages.dev/)**

Made with care by **SHANEX STUDIO**

</div>
