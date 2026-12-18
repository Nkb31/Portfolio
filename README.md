<h1 align="center">Nishanta Kumar Bhuyan</h1>

<p align="center">
  Full-stack developer · Electronics and Communication Engineering at NIT Silchar
</p>

<p align="center">
  <a href="#selected-projects">Projects</a> &nbsp; · &nbsp;
  <a href="#pixel-sprint">Arcade</a> &nbsp; · &nbsp;
  <a href="assets/Nishanta-Bhuyan.pdf">Résumé</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/nishanta-bhuyan-54aa35308">LinkedIn</a> &nbsp; · &nbsp;
  <a href="mailto:nishantabhuyan71@gmail.com">Email</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/portfolio.png">
    <img src="docs/portfolio.gif" width="100%" alt="My portfolio homepage with a retro monitor cycling through a mountain sunset, a rainy city and a football stadium.">
  </picture>
</p>

I built this portfolio around a little desktop computer. The three icons below it change the view on its monitor. The gamepad next to my social links opens a game I made with the Canvas API.

## Selected projects

| | Project | Source |
| :---: | --- | --- |
| <img src="assets/disk.webp" width="58" alt=""> | **InterviewIQ**<br>Practice technical questions by subject in a private session.<br><sub>React · Express · MongoDB · Node.js</sub> | [Repository](https://github.com/Nkb31/InterviewIQ) |
| <img src="assets/safe.webp" width="58" alt=""> | **Bank Transaction System**<br>Handle deposits and withdrawals with role-based access and a transaction history.<br><sub>React · Node.js · MongoDB Atlas</sub> | [Frontend](https://github.com/Nkb31/bts-frontend) · [Backend](https://github.com/Nkb31/bank-transaction-system) |
| <img src="assets/film.webp" width="58" alt=""> | **Movie Recommendation App**<br>Search TMDB and keep a list of favourite films.<br><sub>React · Context API · TMDB</sub> | [Repository](https://github.com/Nkb31/movie-card-react-app) |

Each **Try demo** button in the portfolio opens a small, local example. The demos use sample data and reset when you reload the page.

## Pixel Sprint

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/sprint.png">
    <img src="docs/sprint.gif" width="480" alt="A smiling pixel computer jumping over orange blocks against a scrolling city skyline.">
  </picture>
</p>

Open the gamepad icon in the portfolio, then tap the screen or press <kbd>Space</kbd> to jump. The game gets faster as you clear blocks. Your best score stays in your browser.

[Read the game code](arcade.js) · [View a still of the homepage](docs/portfolio.png)

## Run locally

Download or clone this repository and open [index.html](index.html) in a browser. All fonts, images, videos and scripts are included. No package installation or build step is required.

<details>
<summary><strong>How the animations work</strong></summary>

- [Motion](assets/motion.js) animates the introduction and project illustrations.
- The monitor plays three original eight-second pixel-art videos. [Playback controls](main.js) pause the video when it leaves view or a dialog opens. Visitors who prefer reduced motion see a still frame until they press play.
- [Pixel Sprint](arcade.js) draws the skyline, obstacles and character on a canvas. The game pauses when the tab is hidden.

</details>

<details>
<summary><strong>Publish with GitHub Pages</strong></summary>

Push the site files and the `assets` and `docs` folders to `main`. In **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/ (root)**, then save. The website starts at `index.html`. The `docs` folder contains the README previews.

</details>

<details>
<summary><strong>Artwork and licenses</strong></summary>

The desk and project illustrations were generated with OpenAI image generation. The previews were captured from the running portfolio. The GitHub mark comes from Simple Icons.

[Manrope license](assets/manrope-license.txt) · [Lucide license](assets/lucide-license.txt) · [Motion license](assets/motion-license.md)

</details>
