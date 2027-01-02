# Yash Kumar — Portfolio Website

Personal developer portfolio showcasing my projects, skills, achievements, and workflow. Built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lenis**.

## ✨ Features

- **Hero Section**: Full-height sticky banner with a live IST clock, portrait backdrop, resume download, and quick links to LinkedIn, GitHub, LeetCode, and Codolio.
- **About & Stats**: Scroll-lit character-by-character intro animation powered by Framer Motion, paired with an atmospheric background and key metrics.
- **Skills & Expertise**: Responsive icon grid highlighting languages, frameworks, databases, and developer tools.
- **Achievements & Recognition**:
  - Desktop: Pinned 3-card 3D flip showcase powered by GSAP `ScrollTrigger` and Lenis smooth scrolling.
  - Mobile & Tablet: Staggered Framer Motion reveal cards.
- **Projects Showcase**: Featured projects with tech stack tags, custom cover thumbnails, and live/source links:
  - **Enyugma Website** — Official techno-cultural fest website of IIIT Bhagalpur
  - **Convocation Website** — Official 3rd Convocation 2026 web portal of IIIT Bhagalpur
  - **FoodConnect** — Full-stack MERN food delivery platform with real-time tracking
- **Process Timeline**: Interactive 3D mouse-tilt methodology cards (`Research`, `Design`, `Code`, `Launch`).
- **Contact Form**: Working email form powered by EmailJS with inline status feedback and loading states.
- **Smooth Navigation**: Floating glassmorphic navbar that morphs smoothly on scroll, with a mobile drawer menu and fallback section routing.

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite 7, React Router DOM 7
- **Styling:** Tailwind CSS 3, PostCSS
- **Animations & Scroll:** Framer Motion 12, GSAP 3 (`ScrollTrigger`), Lenis
- **Icons:** Lucide React, React Icons
- **Email Service:** EmailJS (`@emailjs/browser`)
- **Linting:** ESLint 9

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/code-yashkumar/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and add your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> Make sure your EmailJS template uses the fields `from_name`, `from_email`, and `message`.

### 4. Run locally

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 📜 Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## 📁 Project Structure

```text
├── public/                 # Static assets, thumbnails, favicon, resume PDF
├── src/
│   ├── component/          # Navbar, Hero, About, Skills, Achievements, Projects, Process, Contact, Footer
│   ├── pages/              # HomePage layout
│   ├── App.jsx             # Router & global layout
│   ├── index.css           # Fonts, Tailwind directives, utility classes
│   └── main.jsx            # Entry point
├── .env.example            # Required EmailJS environment variables
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## 📬 Connect

- **LinkedIn:** [linkedin.com/in/yash-kumar-1236a3395](https://www.linkedin.com/in/yash-kumar-1236a3395/)
- **GitHub:** [github.com/code-yashkumar](https://github.com/code-yashkumar)
- **LeetCode:** [leetcode.com/u/YashBLZ](https://leetcode.com/u/YashBLZ/)
- **Codolio:** [codolio.com/profile/YashKr](https://codolio.com/profile/YashKr)
- **Email:** [working.yashkumar@gmail.com](mailto:working.yashkumar@gmail.com)

## 📄 License

Open source and available under the [MIT License](https://opensource.org/licenses/MIT).
