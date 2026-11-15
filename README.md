# Liquid Blob Hover Navigation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/liquid-blob-hover-navigation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the 8.93-second screen recording.

## Visible design/code reconstructed
- Dark `#0d0d0d` page background and Poppins-style typography
- Centered navigation with Home, Services, Projects
- Flex layout, centered items, 40px gap and top margin
- White 22px navigation links
- Cyan `#00eaff` blurred circular blob
- CSS clip-path, opacity and smooth 0.5s transition
- Hover/focus positions for the three links

## Run locally
No dependencies or build step required.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure
- `index.html` — navigation markup
- `style.css` — reconstructed visible CSS and responsive behavior
- `script.js` — small click/touch selection helper

## Note on extraction
The video clearly shows much of the CSS source, including the `.blob` styling and three `nth-child()` hover position rules. These readable declarations were transcribed closely. The HTML structure, responsive refinements, and small click helper complete the runnable demo; the video does not show a complete original project repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
