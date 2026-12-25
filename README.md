# Quasar Company Template

This project includes a cool design which I designed for my own company (kdj.lk) site. Beyond the default components, I have modified them with my own css and added animations and transitions.

**Live demo:** [https://kdjayakody.github.io/quasar-company-template/](https://kdjayakody.github.io/quasar-company-template/)

[![image.png](https://i.postimg.cc/t4njBm0d/image.png)](https://postimg.cc/zyN6B7G3)

## What you can get by using this repo

1. Elegant Design
2. Multi Language Support
3. Animations and transitions
4. Carousel Integration
5. Env file support
6. Axios
7. Customized 404 Page
8. Splash Screen
9. 3 Pages
10. Drawer included (not linked)
11. Responsive Design

[![image.png](https://i.postimg.cc/vB21WNwR/image.png)](https://postimg.cc/xJHTQgdg)

### Carousel Section

[![image.png](https://i.postimg.cc/BQK8Kphy/image.png)](https://postimg.cc/9rcF3dHt)

### Brand Image and Descriptions

[![image.png](https://i.postimg.cc/gJhJZksh/image.png)](https://postimg.cc/hzScFnH4)

## Pages

- `/` – home page (`src/pages/Index.vue`)
- `/about` – about page (`src/pages/main/About.vue`)
- `/newpage` – additional page (`src/pages/main/Newpage.vue`)
- Custom 404 page for unknown routes

The production demo uses hash routing, so those pages are available as `/#/`, `/#/about`, and `/#/newpage`.

## Tech stack

- Vue 2 + Quasar Framework v1 (`@quasar/app` v1)
- Vue I18n with English and Sinhala (`සිං`) message files
- Vuex and Axios
- vue-carousel, vue-kinesis, vue-animejs, vue-splash, vue2-smooth-scroll, vuelidate, moment
- PWA and SSR folders (`src-pwa`, `src-ssr`)

## Getting started

**Prerequisites**

- Node.js **16.20.2** (Node 16.x). Quasar v1 uses Webpack 4, which is unreliable on Node 17+.
- npm 6.13.4 or later (npm 8 ships with Node 16)
- Git

If you use [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install
nvm use
```

### Install the dependencies

```bash
npm install
```

### Start the app in development mode

```bash
npm run dev
```

The dev server listens on [http://localhost:8080](http://localhost:8080).

### Build the app for production

```bash
npm run build
```

The static SPA is written to `dist/spa`.

## GitHub Pages

Pushes to `main` build the SPA and deploy `dist/spa` with GitHub Actions. The site is published at:

[https://kdjayakody.github.io/quasar-company-template/](https://kdjayakody.github.io/quasar-company-template/)

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already selected.

The production build uses `publicPath: '/quasar-company-template/'` and hash router mode so assets and routes load correctly on the project Pages URL.

## License

This project is licensed under the [MIT License](LICENSE).
