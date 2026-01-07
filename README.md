# 🌌 Pratham Debnath - 3D Portfolio

> A stunning, interactive portfolio website featuring 3D animations, smooth scroll effects, and modern web technologies. Built to showcase projects and skills in the most creative way possible.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://nareshkhatri.site)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## ✨ Features

### 🎮 Interactive 3D Keyboard
- Custom-designed 3D keyboard model using **Spline.**
- Each keycap represents a different skill/technology
- Hover interactions reveal skill details
- Smooth animations powered by **GSAP.**
- Responsive to scroll position with dynamic transformations

### 🎨 Stunning Animations
- **Scroll-triggered animations** using GSAP ScrollTrigger
- **Smooth scrolling** with Lenis
- **Framer Motion** for UI element transitions
- **Bongo Cat** animation that appears in the Projects section
- Keycap floating animations in the Contact section

### 🌟 Modern Design
- **Dark/Light theme** toggle with next-themes
- **Space-themed** background with particle effects
- **Responsive design** optimized for all devices
- **Glassmorphism** effects and modern UI components
- **ShadCN UI** and **Aceternity UI** components

### 📱 Sections
- **Hero**: Eye-catching introduction with 3D keyboard
- **Skills**: Interactive keyboard showcasing technical skills
- **Experience**: Professional journey and work history
- **Projects**: Featured projects with live demos
  - Sanvya Health - Healthcare Management Platform
  - AiirVik Creative Canvas - Creative Portfolio Platform
- **Contact**: Get in touch form with social links

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (React 18)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/), Aceternity UI

### Animations & 3D
- **3D Graphics**: [Spline](https://spline.design/) Runtime
- **Animation Library**: [GSAP](https://greensock.com/gsap/) with ScrollTrigger
- **Motion**: [Framer Motion](https://www.framer.com/motion/)
- **Smooth Scroll**: [Lenis](https://lenis.studiofreight.com/)

### Additional Libraries
- **Icons**: [Lucide React](https://lucide.dev/), React Icons
- **Carousel**: Splide.js, Embla Carousel
- **Forms**: Zod validation
- **Email**: Resend
- **Real-time**: Socket.io Client
- **Utilities**: date-fns, clsx, tailwind-merge

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.0 or higher
- **npm**, **yarn**, or **pnpm** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/isthatpratham/3d-portfolio.git
   cd 3d-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio in action!

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
prathamfolio3d/
├── public/
│   └── assets/
│       ├── projects-screenshots/    # Project images
│       ├── seo/                      # SEO images
│       └── skills-keyboard.spline    # 3D keyboard model
├── src/
│   ├── app/                          # Next.js app directory
│   │   ├── blogs/                    # Blog pages
│   │   ├── projects/                 # Projects page
│   │   └── layout.tsx                # Root layout
│   ├── components/                   # React components
│   │   ├── animated-background.tsx   # 3D keyboard logic
│   │   ├── header/                   # Navigation header
│   │   ├── footer/                   # Footer component
│   │   ├── ui/                       # UI components
│   │   └── ...
│   ├── data/                         # Data files
│   │   ├── config.ts                 # Site configuration
│   │   ├── constants.ts              # Skills data
│   │   └── projects.tsx              # Projects data
│   ├── hooks/                        # Custom React hooks
│   ├── lib/                          # Utility functions
│   └── styles/                       # Global styles
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🎨 Customization

### Update Personal Information

Edit `src/data/config.ts`:

```typescript
const config = {
  title: "Your Name | Full-Stack Developer",
  author: "Your Name",
  email: "your.email@example.com",
  site: "https://yourwebsite.com",
  githubUsername: "yourusername",
  social: {
    instagram: "https://instagram.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    github: "https://github.com/yourusername",
  },
};
```

### Add/Update Projects

Edit `src/data/projects.tsx` to add your projects with screenshots, descriptions, and tech stack.

### Modify Skills

Update `src/data/constants.ts` to change the skills displayed on the 3D keyboard.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/isthatpratham/3d-portfolio)

### Other Platforms

This Next.js app can be deployed to:
- **Netlify**
- **AWS Amplify**
- **Railway**
- **Render**

## 📝 Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=https://yourwebsite.com
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Pratham Debnath**

- Website: [nareshkhatri.site](https://nareshkhatri.site)
- GitHub: [@isthatpratham](https://github.com/isthatpratham)
- LinkedIn: [Pratham Debnath](https://www.linkedin.com/in/pratham-debnath-894471314/)
- Instagram: [@prathamfrsure](https://www.instagram.com/prathamfrsure/)

## � Acknowledgments

- [Spline](https://spline.design/) for the amazing 3D design tool
- [GSAP](https://greensock.com/) for powerful animation capabilities
- [ShadCN UI](https://ui.shadcn.com/) for beautiful UI components
- [Aceternity UI](https://ui.aceternity.com/) for creative components
- [Vercel](https://vercel.com/) for seamless deployment

## ⭐ Show Your Support

If you like this project, please give it a ⭐ on GitHub!

---

<p align="center">Made with ❤️ and lots of ☕</p>
