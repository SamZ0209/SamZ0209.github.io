# Developer Portfolio — Samuel Zhao

A responsive, static website showcasing software engineering, AI, and computer science projects. Built with **HTML, CSS, and JavaScript**, and designed for free hosting on GitHub Pages. No frameworks, npm installation, database, paid hosting, or API keys are required to run the site.

## What you will see

The homepage highlights **three selected projects**:

1. **VEDA — Voice AI Assistant:** Python, React, LiveKit, LLM APIs, MCP, and screen vision.
2. **Multi-LLM API Gateway:** Python, MySQL, model routing, and analytics dashboard.
3. **Bottleneck Shortest Path Visualizer:** C/Xlib, weighted graphs, and interactive visualization.

Select **View 6 more projects** to see:

- Screen Change Detection (computer vision)
- AssetOpsBench — Multi-Agent AI System (collaborative project)
- Auto-Login Bot (Selenium)
- AWK to Java Translator (lexer, parser, interpreter)
- CPU Simulator (32-bit ALU, memory)
- Weather Web App (retained from the earlier website; **not on the latest résumé**)

The project-category filters show all matching items, including the secondary projects. Project descriptions are based on the latest résumé and previously supplied website details; review them before publishing.

## Site features

- Three prominent projects plus expandable additional work
- Category filtering for AI, algorithms, systems, automation, and web development
- Responsive layout and mobile navigation
- Dark/light theme toggle
- Optional links for source code, demos, résumé, GitHub, LinkedIn, and email
- No third-party scripts, tracking, or paid dependencies

## Run locally

Double-click `index.html` to open the portfolio in your browser. Optionally, run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Customize

Most changes only require editing `data.js`:

- **Profile:** `name`, `role`, `introduction`, `aboutOne`, `aboutTwo`, and contact links.
- **Skills:** Edit the three `skills` groups.
- **Project ordering:** The first three entries with `featured: true` appear immediately; all others appear under More Projects. The first project with `hero: true` gets the largest card.
- **Category filters:** Use one of `ai`, `algorithms`, `systems`, `automation`, or `web` for each project's `category`.
- **Project links:** Set `source` and/or `demo` to a real HTTPS link; an empty string hides that link. The original project's repository URLs were preserved, but **were not checked for accessibility**. New projects have no fabricated repository URLs.
- **Résumé:** The résumé link is intentionally disabled by default. If you want your résumé publicly available, review it for personal information first, add your chosen PDF to the folder, then set `resume` to its filename in `data.js`.

Please do not upload API keys, credentials, passwords, private files, or sensitive automation secrets to a public repository.

## File structure

```text
index.html      HTML sections and project filters
styles.css      Layout, styles, illustrations, responsive rules
app.js          Project rendering, filters, mobile nav, theme switch
data.js         Profile, skills, projects and links
favicon.svg     Browser tab icon
.nojekyll       Prevents Jekyll processing on GitHub Pages
README.md       This guide
```

## Publish for $0 using GitHub Pages

1. Create a **public** GitHub repository named `SamZ0209.github.io` (or `<your-username>.github.io` if you change accounts).
2. Upload the **contents** of this folder to the root of the repository. `index.html` should be in the root.
3. Commit the files to the `main` branch.
4. In your repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/(root)`.
6. Open `https://SamZ0209.github.io` once GitHub Pages publishes the site.

GitHub Pages documentation: https://docs.github.com/en/pages/quickstart

## Future improvements

Add screenshots, short demo videos, and project-specific README files for the best projects. Consider tailoring the top three projects to the roles you apply for: for computer vision roles, the Screen Change Detection project may replace Bottleneck Shortest Path in the featured section.
