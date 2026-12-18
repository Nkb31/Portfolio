<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/journey.png">
    <img src="docs/journey.gif" width="100%" alt="A little pixel computer watches a train cross a river at sunset.">
  </picture>
</p>

<h1 align="center">Hi, I'm Nishanta Kumar Bhuyan</h1>

<p align="center">
  <strong>Full-stack developer &nbsp;·&nbsp; ECE student at NIT Silchar &nbsp;·&nbsp; Assam, India</strong>
</p>

<p align="center">
  <a href="#my-projects">Projects</a> &nbsp; / &nbsp;
  <a href="#inside-my-portfolio">Portfolio</a> &nbsp; / &nbsp;
  <a href="#pixel-sprint">Arcade</a> &nbsp; / &nbsp;
  <a href="assets/Nishanta-Bhuyan.pdf">Résumé</a> &nbsp; / &nbsp;
  <a href="https://www.linkedin.com/in/nishanta-bhuyan-54aa35308">LinkedIn</a> &nbsp; / &nbsp;
  <a href="mailto:nishantabhuyan71@gmail.com">Email</a>
</p>

## About me

I like following a click all the way through an application. Take the **Withdraw** button in my banking project. On the screen, it's a button and a number that changes. Behind it are the questions that make me want to work on both sides of the stack. Who's signed in? What are they allowed to do? What record should be there when they come back tomorrow?

I'm studying **Electronics and Communication Engineering at the National Institute of Technology Silchar**, and I expect to graduate in May 2028. Alongside engineering, I build web applications with JavaScript, React, Node.js and MongoDB. My projects give me a place to put ideas from databases, computer networks and object-oriented programming to work.

I also have a soft spot for games. I wanted a little of that to come through here, so the computer in my portfolio has three animated worlds on its screen. There's even a tiny game tucked next to the social links. If you spot the orange computer in the banner above, you'll recognise the main character.

### From Guwahati to Silchar

| Year | Where I studied | Milestone |
| --- | --- | --- |
| 2022 | Don Bosco School, Guwahati | Completed Class X, CBSE |
| 2024 | Spring Dale International School, Guwahati | Completed Class XII, CBSE |
| May 2028 · expected | NIT Silchar | B.Tech in Electronics and Communication Engineering |

### What I enjoy working on

- **Frontend interactions.** I like thinking through what someone sees after they click. When a film disappears from a filtered list, where should keyboard focus go? What should the page say when the last favourite is gone?
- **Backend logic.** I use Express and MongoDB to build REST APIs. Working with sign-in and role-based access has given me a practical reason to think about the difference between identifying a user and deciding what they can do.
- **Creative coding.** A few lines of drawing code can give a character a face. A little more can make a skyline move, a player jump and a game get harder with every point. That's the part of JavaScript I explored in [Pixel Sprint](#pixel-sprint).

## My projects

Each project below has a small interactive demo in the portfolio. The demos use sample data and reset on reload. The source links lead to the full applications.

### <img src="assets/disk.webp" width="36" alt=""> &nbsp; InterviewIQ

**How can I practise one interview topic at a time?**

I built InterviewIQ around a library of technical questions organised by subject. I wrote the API for questions and user data, added JWT authentication and protected routes, and built the practice interface with reusable React components.

In the demo, try answering the queue question before revealing the explanation. Then move to the next question about database indexes.

<sub>React &nbsp;·&nbsp; Express &nbsp;·&nbsp; MongoDB &nbsp;·&nbsp; Node.js &nbsp;·&nbsp; JWT</sub>

[Explore InterviewIQ ↗](https://github.com/Nkb31/InterviewIQ)

### <img src="assets/safe.webp" width="36" alt=""> &nbsp; Bank Transaction System

**What happens between submitting a withdrawal and seeing a new balance?**

I built a React client and a separate backend for account creation, deposits, withdrawals and transaction history. I used role-based permissions to restrict account actions, stored transaction records in MongoDB Atlas and deployed the API on Render.

The portfolio demo starts with a simulated ₹1,000. Withdraw ₹250 four times and watch what happens to the withdrawal button. Make a deposit to enable it again.

<sub>React &nbsp;·&nbsp; Node.js &nbsp;·&nbsp; Express &nbsp;·&nbsp; MongoDB Atlas &nbsp;·&nbsp; Render</sub>

[Frontend ↗](https://github.com/Nkb31/bts-frontend) &nbsp; · &nbsp; [Backend ↗](https://github.com/Nkb31/bank-transaction-system)

### <img src="assets/film.webp" width="36" alt=""> &nbsp; Movie Recommendation App

**How do I keep a list of favourites in sync while someone browses?**

I used the TMDB API for movie discovery and search. React Hooks and Context let different views share the same favourites list as the user moves between pages.

The demo uses four films. Save a couple, switch on **Favourites only**, then remove the last one. That empty list is one of the small interface details I like working through.

<sub>React &nbsp;·&nbsp; JavaScript &nbsp;·&nbsp; Context API &nbsp;·&nbsp; TMDB</sub>

[Explore the movie app ↗](https://github.com/Nkb31/movie-card-react-app)

## Inside my portfolio

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/portfolio.png">
    <img src="docs/portfolio.gif" width="100%" alt="My portfolio homepage with a retro monitor cycling through a mountain sunset, a rainy city and a football stadium.">
  </picture>
</p>

I wanted my portfolio to feel like sitting down at a desk. The headphones, coffee mug and little plant stay in place while the view on the monitor changes. The three controls below the desk switch between these scenes.

| <img src="assets/frost-still.png" width="224" alt="Mountain lake at sunset"> | <img src="assets/city-still.png" width="224" alt="City lights reflected on water"> | <img src="assets/pitch-still.png" width="224" alt="Football stadium under floodlights"> |
| :---: | :---: | :---: |
| [Frostbound](assets/frost.mp4) | [Skyline](assets/city.mp4) | [Kickoff](assets/pitch.mp4) |

I built the site with **HTML, CSS and JavaScript**. Each scene is an eight-second video loop. The player remembers the last scene you chose, pauses when the monitor leaves the screen, and starts with a still image if you prefer reduced motion.

[View the homepage code](index.html) &nbsp; · &nbsp; [Explore the interactions](main.js) &nbsp; · &nbsp; [Open a still preview](docs/portfolio.png)

## Retro shelf

| <img src="assets/tape.webp" width="110" alt="Orange cassette"> | <img src="assets/pocket.webp" width="110" alt="Handheld game console"> | <img src="assets/camera.webp" width="110" alt="Instant camera"> |
| :---: | :---: | :---: |
| **Mixtape** | **Pixel Sprint** | **Instant camera** |
| Listen to [Sunset Drive](assets/sunset.mp3) or [Neon Run](assets/neon.mp3). | Launch the arcade game. | Save a pixel-art postcard of the scene on the monitor. |

[Visit the shelf](https://nishanta-bhuyan.vercel.app/#shelf)

## Pixel Sprint

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/sprint.png">
    <img src="docs/sprint.gif" width="480" alt="A smiling pixel computer jumping over orange blocks against a scrolling city skyline.">
  </picture>
</p>

For this little runner, I used the Canvas API to draw the character, the city and the obstacles. The buildings move more slowly than the road to give the scene depth. Every block you clear adds a point and nudges the speed up until it reaches the limit.

Select the **gamepad** beside my social links to play. Tap the screen or press <kbd>Space</kbd> to jump. Your best score stays in your browser.

[Read the game code](arcade.js) &nbsp; · &nbsp; [View a still frame](docs/sprint.png)

## My toolkit

| Area | Tools I work with |
| --- | --- |
| Languages | JavaScript, C++, Java, C |
| Interfaces | React, HTML, CSS, Canvas API, Motion |
| APIs and data | Node.js, Express, REST, MongoDB, MongoDB Atlas |
| Authentication and integrations | JWT, Firebase Authentication, OpenRouter, Razorpay |
| Development and deployment | Git, GitHub, VS Code, Postman, Render, Vercel |

My coursework also covers data structures and algorithms, operating systems, computer networks, database management systems and object-oriented programming.

## Get in touch

If you're working on a full-stack project, have an opportunity to share or want to compare Pixel Sprint scores, I'd love to hear from you.

**[nishantabhuyan71@gmail.com](mailto:nishantabhuyan71@gmail.com)** &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/nishanta-bhuyan-54aa35308) &nbsp; · &nbsp; [GitHub](https://github.com/Nkb31) &nbsp; · &nbsp; [Résumé](assets/Nishanta-Bhuyan.pdf)

---

<details>
<summary><strong>Run this portfolio locally</strong></summary>

Download or clone the repository and open [index.html](index.html) in your browser. The site includes its fonts, scripts and media, so you can run it without installing packages or building the project.

</details>

<details>
<summary><strong>Publish with GitHub Pages</strong></summary>

Push the site files and the `assets` and `docs` folders to `main`. In **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/ (root)**, then save. The website starts at `index.html`. The `docs` folder contains the README previews.

</details>

<details>
<summary><strong>Artwork and licenses</strong></summary>

The desk and project illustrations were generated with OpenAI image generation. The homepage and arcade previews were captured from the running portfolio. The banner is an original pixel-art animation. The GitHub mark comes from Simple Icons.

[Manrope license](assets/manrope-license.txt) · [Lucide license](assets/lucide-license.txt) · [Motion license](assets/motion-license.md)

</details>
