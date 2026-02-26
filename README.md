# Job Application Tracker — UI/UX Case Study

A lightweight, single-page case study presentation built with vanilla HTML, CSS, and JavaScript. It showcases the design process behind a Job Application Tracker app.

## Author

**Amar Khan**

## Project Structure

```
├── index.html   # App shell — mounts the #app container
├── script.js    # Dynamically renders all content (header, nav, sections)
├── style.css    # Styling, layout, and scroll animations
└── README.md    # You're reading it
```

## Features

- **Dynamic rendering** — All content is generated from a JavaScript data object, making it easy to update copy without touching the HTML.
- **Sticky navigation** — Section links stay visible as you scroll.
- **Smooth scroll** — The "View Case Study" button scrolls to the first section.
- **Scroll reveal animations** — Sections fade in as they enter the viewport using the IntersectionObserver API.
- **Responsive layout** — Adapts cleanly to different screen sizes.

## Getting Started

No build tools or dependencies required. Just open `index.html` in a browser:

```bash
# Option 1 — Open directly
open index.html

# Option 2 — Serve locally (recommended to avoid CORS issues)
npx serve .
# or
python3 -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

## Customization

All case study content lives in the `caseStudyData` object at the top of `script.js`. To update the title, author, or any section, edit that object directly:

```js
const caseStudyData = {
  title: "Your Project Title",
  author: "Your Name",
  sections: [
    { id: "problem", title: "Problem", content: "..." },
    // add or remove sections as needed
  ]
};
```

Colors and typography are controlled by CSS custom values in `style.css`. The primary purple (`#6A4F99`) appears throughout and can be swapped to match any brand palette.

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires support for `IntersectionObserver`, which is available in all evergreen browsers.

## License

MIT — free to use and modify.
