# Sangyoon Han Portfolio

An interactive 3D portfolio focused on AI, AR/VR, and human-computer interaction.

The site uses React, Vite, Three.js, and a rigged RobotExpressive character. It includes cursor-aware facial motion, contextual character animations, bilingual content, light and dark themes, project and research explainers, and accessible reduced-motion behavior.

## Live site

[https://sangyoon-han.github.io](https://sangyoon-han.github.io)

## Local development

Node.js `22.12+` is recommended.

```bash
npm ci
npm run dev
```

## Verification

```bash
npm run test
npm run build
npm run preview
```

Pushes to `main` are built and deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

`public/models/RobotExpressive.glb` is adapted from the Three.js example assets and is provided under CC0.
