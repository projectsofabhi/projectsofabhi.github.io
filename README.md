# Abhijith Pradeepkumar — engineer | &lt;coder&gt;

This is a single-page portfolio in a light, editorial style. The intro shows a split face: the left half is an illustration with paint strokes (**engineer**) and the right half is a photo (**&lt;coder&gt;**). On desktop, moving the mouse toward either side shows more of that half and brings its text forward.

The site uses plain HTML, CSS and JavaScript, with no build step and no dependencies besides Google Fonts. It's ready for GitHub Pages.

## Structure

```
.
├── index.html
├── 404.html
├── site.webmanifest · robots.txt · sitemap.xml · .nojekyll
├── .github/workflows/deploy.yml     # automatic GitHub Pages deploy
└── assets/
    ├── css/style.css
    ├── js/config.js                  # ← your links, CV and project images go here
    ├── js/main.js
    ├── img/
    │   ├── face-illustrated.webp     # left (engineer) layer, 1290 × 990, transparent
    │   ├── face-photo.webp           # right (coder) layer, same size, transparent
    │   ├── og-image.jpg              # social preview, 1200 × 630
    │   └── projects/                 # project images and placeholders (1600 × 1000 slots)
    ├── icons/                        # favicons
    └── cv/                           # put your CV PDF here
```

## 1. Add your details

Edit **`assets/js/config.js`**:

```js
email: "you@example.com",
linkedin: "https://www.linkedin.com/in/your-handle/",
github: "https://github.com/your-username",
cv: "assets/cv/Abhijith-Pradeepkumar-CV.pdf",
projects: { "01": { image: "assets/img/projects/mapf.webp", link: "https://github.com/…" }, … }
```

Anything left as `""` stays as a disabled placeholder, so no button ever links nowhere.

## 2. Project images

Each card has a **16:10** image slot.
- Recommended size: **1600 × 1000 px** (minimum 1200 × 750).
- Use WebP or JPG at under about 350 KB. Use PNG only for screenshots with sharp text, like RViz or Gazebo.
- Keep the main subject centred. The card crops to fill the slot.

## 3. Swapping the split-face images

Both face layers must be the **same size**, with transparent backgrounds and the face lined up exactly. The split sits at 50% of the width, through the nose.
To use different images, replace both files and update `width`/`height` in `index.html` and `aspect-ratio` on `.face` in `style.css` to match.

## Preview locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a repository (`USERNAME.github.io` for a site at the root, or any name for `/repo-name/`).
2. Push these files to `main`.
3. On GitHub, go to **Settings → Pages → Source** and choose **GitHub Actions**. The included workflow then deploys automatically on every push.
   (Or choose **Deploy from a branch → main / root** and delete the workflow file.)


## Accessibility and motion

- The site has a skip link, semantic headings and landmarks, visible focus styles and an accessible mobile menu (closes with Esc).
- The split-face hover only runs on devices with a mouse. It switches off when the visitor's system has reduced motion turned on.
