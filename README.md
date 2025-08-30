# Premium Portfolio Website

A modern, premium portfolio website built with Next.js 15, React 18, TypeScript, and Tailwind CSS. Features advanced animations, parallax effects, and a sophisticated dark theme design.

![Portfolio Preview](https://via.placeholder.com/1200x600/0C0C0C/FFFFFF?text=Premium+Portfolio)

## 🚀 Features

### Design & User Experience
- **Premium Dark Theme** - Sophisticated color palette with glass morphism effects
- **Responsive Design** - Mobile-first approach, works on all devices (320px - 2560px)
- **Advanced Typography** - Inter & Space Grotesk fonts with fluid scaling
- **Smooth Animations** - Framer Motion with custom easing curves
- **Parallax Effects** - Advanced scroll-triggered animations and 3D transforms
- **Glass Morphism** - Modern backdrop-filter effects throughout

### Performance & Technical
- **Next.js 15.5.2** - Latest App Router with SSR/SSG optimization
- **TypeScript** - Full type safety and better development experience
- **Tailwind CSS** - Utility-first styling with custom design system
- **Optimized Loading** - Image optimization, font preloading, code splitting
- **Web Analytics** - Vercel Analytics integration
- **SEO Optimized** - Meta tags, structured data, sitemap generation

### Accessibility & Quality
- **WCAG AA Compliant** - Proper contrast ratios and semantic HTML
- **Keyboard Navigation** - Full keyboard accessibility
- **Screen Reader Support** - ARIA labels and semantic structure
- **Focus Management** - Visible focus indicators
- **Reduced Motion** - Respects user preferences

## 🛠️ Tech Stack

### Core Framework
{
"next": "15.5.2",
"react": "18",
"typescript": "latest",
"tailwindcss": "latest"
}


### Animation & Interaction
{
"framer-motion": "latest",
"react-intersection-observer": "latest"
}


### UI & Icons
{
"lucide-react": "latest",
"clsx": "latest",
"tailwind-merge": "latest"
}


### Analytics & Optimization
{
"@vercel/analytics": "latest"
}


## 📁 Project Structure

portfolio/
├── public/
│ ├── images/
│ ├── icons/
│ └── ...
├── src/
│ ├── app/
│ │ ├── layout.tsx
│ │ ├── page.tsx
│ │ ├── about/
│ │ ├── projects/
│ │ └── contact/
│ ├── components/
│ │ ├── ui/
│ │ │ ├── Button.tsx
│ │ │ ├── Card.tsx
│ │ │ └── ...
│ │ └── sections/
│ │ ├── Hero.tsx
│ │ ├── About.tsx
│ │ ├── Projects.tsx
│ │ ├── Skills.tsx
│ │ └── Contact.tsx
│ ├── hooks/
│ │ ├── useParallax.ts
│ │ ├── useScrollAnimation.ts
│ │ └── ...
│ ├── lib/
│ │ ├── animations.ts
│ │ ├── constants.ts
│ │ ├── data.ts
│ │ └── utils.ts
│ ├── styles/
│ │ ├── globals.css
│ │ └── components.css
│ └── types/
│ └── index.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json


## ⚡ Quick Start

### Prerequisites

node >= 18.0.0
npm >= 8.0.0


### Installation

1. **Clone the repository**
git clone https://github.com/yourusername/premium-portfolio.git
cd premium-portfolio


2. **Install dependencies**
npm install


3. **Environment setup**
cp .env.example .env.local


4. **Start development server**
npm run dev


Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for production
npm run build
npm run start


## 🔧 Configuration

### Personal Information
Update your personal information in `src/lib/data.ts`:
export const personalInfo = {
name: "Your Name",
title: "Your Title",
description: "Your description...",
email: "your.email@example.com",
location: "Your Location",
// ... more fields
}


### Projects Data
Add your projects in `src/lib/data.ts`:


export const projects = [
{
id: "project-1",
title: "Project Title",
description: "Project description...",
technologies: ["React", "TypeScript", "Tailwind"],
image: "/images/project-1.jpg",
github: "https://github.com/yourusername/project",
demo: "https://project-demo.com",
featured: true
},
// ... more projects
]


### Skills & Technologies
Configure your skills in `src/lib/data.ts`:

export const skills = {
languages: ["JavaScript", "TypeScript", "Python"],
frameworks: ["React", "Next.js", "Node.js"],
tools: ["Git", "Docker", "AWS"],
// ... more categories
}


## 🎨 Customization

### Colors
The design system uses CSS custom properties defined in `src/styles/globals.css`:
:root {
--black: #0C0C0C;
--dark-grey: #1F1F1F;
--medium-grey: #4A4A4A;
--light-grey: #B0B0B0;
--white: #FFFFFF;
/* ... more colors */
}


### Typography
Font configuration in `src/app/layout.tsx`:

import { Inter, Space_Grotesk } from 'next/font/google'

const inter = Inter({
subsets: ['latin'],
display: 'swap',
variable: '--font-inter'
})

const spaceGrotesk = Space_Grotesk({
subsets: ['latin'],
display: 'swap',
variable: '--font-space-grotesk'
})


### Animations
Custom animation variants in `src/lib/animations.ts`:

export const fadeInUp = {
hidden: { opacity: 0, y: 30, scale: 0.95 },
visible: {
opacity: 1,
y: 0,
scale: 1,
transition: {
duration: 0.8,
ease: [0.16, 1, 0.3, 1]
}
}
}


## 📱 Responsive Breakpoints

/* Tailwind CSS Breakpoints /
sm: '640px', / Small tablets /
md: '768px', / Tablets /
lg: '1024px', / Small desktops /
xl: '1280px', / Large desktops /
2xl: '1536px' / Extra large screens */


## 🔍 SEO Configuration

### Meta Tags
Configure in `src/app/layout.tsx`:
export const metadata = {
title: 'Your Name - Portfolio',
description: 'Your portfolio description...',
keywords: 'developer, portfolio, react, next.js',
authors: [{ name: 'Your Name' }],
creator: 'Your Name',
openGraph: {
title: 'Your Name - Portfolio',
description: 'Your portfolio description...',
url: 'https://your-domain.com',
siteName: 'Your Portfolio',
images: [
{
url: 'https://your-domain.com/og-image.jpg',
width: 1200,
height: 630,
},
],
locale: 'en_US',
type: 'website',
},
twitter: {
card: 'summary_large_image',
title: 'Your Name - Portfolio',
description: 'Your portfolio description...',
creator: '@yourusername',
images: ['https://your-domain.com/og-image.jpg'],
},
}


## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Configure environment variables**
3. **Deploy automatically on push**

npm install -g vercel
vercel --prod


### Other Platforms

The portfolio is a static Next.js application and can be deployed on:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

Build command:
npm run build
npm run export


## 📊 Performance

### Lighthouse Scores
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

### Optimizations
- Image optimization with Next.js Image component
- Font preloading and display: swap
- Code splitting and lazy loading
- Efficient CSS with Tailwind purging
- Minimal JavaScript bundle size

## 🧪 Testing

### Type Checking
npm run type-check


### Linting
npm run lint


### Build Testing
npm run build
npm run start


## 📝 Content Management

### Adding New Projects
1. Add project data to `src/lib/data.ts`
2. Add project images to `public/images/projects/`
3. Update project page if needed

### Blog Integration (Optional)
For adding a blog section, consider integrating:
- MDX for markdown content
- Contentful for headless CMS
- Notion API for content management

## 🛡️ Security

### Content Security Policy
Configure CSP headers in `next.config.js`:
const cspHeader = default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;


## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for beautiful animations
- [Lucide](https://lucide.dev/) for the beautiful icons
- [Vercel](https://vercel.com/) for hosting and analytics

## 📞 Support

If you have any questions or need help, feel free to:
- Open an issue on GitHub
- Contact me at [your.email@example.com](mailto:your.email@example.com)
- Connect with me on [LinkedIn](https://linkedin.com/in/yourusername)

---

**Built with ❤️ and lots of ☕**



