# Jagdish Shaw — Portfolio & Project Dashboard

**[Open my live portfolio](https://portfolio-jagdish-d4id.onrender.com)** · **[See the project dashboard](https://portfolio-jagdish-d4id.onrender.com/projects.html)**

This repository contains my personal portfolio and a simple dashboard that explains my GitHub projects in everyday language. The dashboard shows which projects have a live demo and which are tools to run on a computer.

## What you can find here

- **Portfolio:** a short introduction, education, skills, and contact links.
- **Project dashboard:** 12 project cards with a plain explanation, technology labels, GitHub link, and live demo when one is available.
- **Search and filters:** find a project by name, language, or project type.

## Open the dashboard

Visit [`portfolio_/projects.html`](portfolio_/projects.html) locally or use the live dashboard link above. Select **Live demos** to try the websites. Select **Python tools** to see projects that run locally.

## Run it on your computer

The site uses plain HTML, CSS, and JavaScript; no package installation is needed.

```powershell
cd portfolio_
python -m http.server 8000
```

Then open `http://localhost:8000` for the portfolio or `http://localhost:8000/projects.html` for the dashboard.

## Live project demos

| Project | In simple words | Live demo |
|---|---|---|
| FoodBridge | Connects extra food with nearby verified NGOs. | [Open demo](https://foodbridge-nvcf.onrender.com) |
| OIBSIP | Three beginner web projects from my internship. | [Open demo](https://oibsip-showcase.onrender.com) |
| Main portfolio | My profile and project dashboard. | [Open site](https://portfolio-jagdish-d4id.onrender.com) |
| Portfolio (earlier version) | An earlier personal portfolio. | [Open site](https://portfolio-archive-fr8w.onrender.com) |
| Birthday website | A personal interactive greeting. | [Open demo](https://happy-birthday-shreyaji-2006.onrender.com) |

The hosted FoodBridge and birthday pages are demonstrations. Use fictional or sample data only. The free FoodBridge demo shares temporary sample data, which may reset after a restart or redeploy.

## Deployment

Render hosts this static site from the `portfolio_` folder and automatically deploys commits pushed to `main`. The FoodBridge and OIBSIP sites have their own deployment configuration in their respective repositories.
