<a id="readme-top"></a>

<div align="center">
  <h1>Reelviews 🎬</h1>
  <p>A movie and series review blog.</p>
  <p><a href="https://ejd222.github.io/reelviews/"><strong>View the live site »</strong></a></p>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![EmailJS](https://img.shields.io/badge/EmailJS-FF8A00?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
</div>

## Table of Contents

- [About](#about-the-project)
- [Built With](#built-with)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Conventions](#conventions)
- [Collaborators](#collaborators)
- [Copyright](#copyright-and-disclaimer)

## About The Project

Reelviews was the final requirement for the PDC20 course (BSIT, Year 3) at Angeles University Foundation. It has a home page, a blog where you can write posts, an about page and a contact form.

The login screen is for demonstration only: any username and password will work.

## Built With

| Area | Technology |
| --- | --- |
| Frontend | React 18, React Router, Vite |
| Styling | CSS, Bootstrap 4, Bootstrap Icons |
| Testing | Vitest, Testing Library |
| Contact form | EmailJS |
| Hosting | GitHub Pages |

## Getting Started

You need [Node.js](https://nodejs.org) 24 (see `.nvmrc`) and npm.

```sh
git clone https://github.com/EJD222/reelviews.git
cd reelviews
npm install
npm start
```

Then open http://localhost:5173/reelviews/.

| Command | What it does |
| --- | --- |
| `npm start` | Start the development server |
| `npm test` | Run the tests |
| `npm run lint` | Check the code with ESLint |
| `npm run format` | Format the code with Prettier |
| `npm run build` | Build for production into `dist/` |
| `npm run deploy` | Build and publish to GitHub Pages |

## Project Structure

```
src/
  assets/images/   Images used by the app
  components/      UI shared between pages
  config/          Third-party service settings
  data/            Static content (reviews, team)
  features/        Code belonging to one feature, such as the blog
  pages/           One component per route
  styles/          Global stylesheets, ordered by styles/index.css
  test/            Test setup
```

## Conventions

- Components: `PascalCase.jsx`, one per file, default export.
- Other modules: `camelCase.js`. Stylesheets: `kebab-case.css`.
- Put repeated content in `data/` and render it from there.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org).

## Collaborators

- Elmalia Jane S. Diaz ([@EJD222](https://github.com/EJD222))
- Kristine Angeli B. Basilio
- Joshua Benneth P. Daguio ([@JoshDaguio](https://github.com/JoshDaguio))
- Paul Trustan S. Yumang

## Copyright and Disclaimer

Copyright © Elmalia Jane S. Diaz and collaborators. All rights reserved. Please don't copy, reuse or redistribute this project without permission.

Movie and series titles, posters and images belong to their respective studios and owners. This is an unofficial student project.

<p align="right">(<a href="#readme-top">back to top</a>)</p>
