# Pankaj Bhise — Portfolio

## Project structure
```
portfolio/
├── index.html          # Semantic markup only — no inline CSS/JS
├── css/
│   ├── styles.css       # Design tokens, layout, components, animations
│   └── responsive.css   # All @media breakpoints (mobile-first overrides)
├── js/
│   └── main.js          # All behavior, split into small init*() functions
├── assets/
│   ├── images/          # Put profile-pic.jpg, project screenshots, etc. here
│   └── Pankaj_Bhise_Resume.pdf   # Add your resume file here (referenced by the Download Resume button)
└── README.md
```

## Notes
- Add `profile-pic.jpg` to `assets/images/` to replace the "PB" avatar fallback.
- Add `Pankaj_Bhise_Resume.pdf` to `assets/` so the "Download Resume" button works.
- Add your GitHub URL in the social row in `index.html` (`#contact` section).
- No build step required — open `index.html` directly or serve the folder with any static file server....
