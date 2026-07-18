# TODO

## Task: Remove/disable vertical scrollbar stickiness and make scrolling smooth

- [ ] Investigate CSS/JS sources that affect scrolling behavior (existing smooth scroll, custom scrollbar styles, any sticky/overflow containers)
- [ ] Update `src/index.css` to remove the scrollbar visuals/width and prevent related stickiness (while preserving functionality)
- [ ] Add/adjust `scrollbar-gutter`, `overscroll-behavior`, and `scroll-behavior` handling as needed
- [ ] Ensure no scroll-jank from nested/overflow containers; verify main page scrolling only
- [ ] Test in browser/dev server and confirm smooth scrolling + no stickiness

