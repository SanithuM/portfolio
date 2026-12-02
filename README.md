# 🚀 Personal Portfolio Website

A modern, responsive, and performant personal portfolio website designed to showcase my projects, skills, education, and professional background.


## ✨ Features

* **Responsive Design:** Fully optimized for smooth navigation across mobile, tablet, and desktop devices.
* **About Me:** Overview of my background, goals, and professional journey.
* **Tech Stack Showcase:** Visual overview of the tools, languages, and frameworks I specialize in.
* **Project Showcase:** Interactive portfolio items featuring live previews, GitHub source code links, and tech stack tags.
* **Education:** Dedicated section highlighting academic background, degree details, and certifications.
* **Contact & Footer:** Convenient ways for visitors, recruiters, and collaborators to reach out.

## 🛠️ Tech Stack

* **Framework:** [React](https://react.dev/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Package Manager:** [pnpm](https://pnpm.io/)
* **Deployment:**  still in development

## 🚀 Quick Start

Follow these steps to get a local copy up and running.

### Prerequisites

Ensure you have Node.js and `pnpm` installed on your machine.

```bash
# Install pnpm globally if you don't have it yet
npm install -g pnpm
```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sanithum/portfolio.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd portfolio
   ```

3. **Install dependencies:**
   ```bash
   pnpm install
   ```

4. **Start the development server:**
   ```bash
   pnpm dev
   ```

5. Open your browser and navigate to `http://localhost:5173` (or the URL displayed in your terminal).

## 📂 Project Structure

```
├── public/          # Static assets (images, icons, resume.pdf)
├── src/
│   ├── components/  # UI components (Navbar, Footer, ProjectCard, SkillBadge)
│   ├── sections/    # Main sections (Hero, About, TechStack, Projects, Education, Contact)
│   ├── data/        # Content data (projects, education, skills)
│   ├── types/       # TypeScript type definitions
│   └── styles/      # Global styles and Tailwind imports
├── .gitignore
├── README.md
├── package.json
└── pnpm-lock.yaml
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more details.