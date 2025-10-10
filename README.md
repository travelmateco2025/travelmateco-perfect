# Travel Mate Co - Premium Travel Accessories

A modern, professional e-commerce website built with Next.js 14, TypeScript, and Tailwind CSS, optimized for Vercel deployment.

## 🚀 Features

- **Modern Design**: Clean, professional, and mobile-responsive
- **Performance Optimized**: Built with Next.js 14 and optimized for speed
- **SEO Ready**: Complete meta tags, structured data, and sitemap
- **Multi-language**: Google Translate integration
- **E-commerce Focused**: Product showcases, reviews, and conversion optimization
- **Accessibility**: WCAG 2.1 AA compliant
- **Analytics Ready**: Google Analytics and conversion tracking

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel
- **Image Optimization**: Next.js Image component

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/your-username/travelmateco-perfect.git

# Navigate to the project directory
cd travelmateco-perfect

# Install dependencies
npm install

# Run the development server
npm run dev
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure your domain in Vercel
4. Deploy automatically

### Manual Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── products/          # Products page
│   ├── reviews/           # Reviews page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── Hero.tsx           # Hero section
│   ├── ProductCard.tsx    # Product card component
│   ├── ProductShowcase.tsx # Product showcase
│   ├── FeaturesGrid.tsx   # Features grid
│   ├── StatsSection.tsx   # Statistics section
│   ├── ReviewsCarousel.tsx # Reviews carousel
│   ├── Newsletter.tsx     # Newsletter signup
│   └── CTA.tsx            # Call-to-action
├── data/                  # Static data
│   ├── products.ts        # Product data
│   └── reviews.ts         # Review data
├── lib/                   # Utilities and config
│   ├── config.ts          # Site configuration
│   └── utils.ts           # Utility functions
└── types/                  # TypeScript types
    └── index.ts            # Type definitions
```

## 🎨 Customization

### Colors
Update the color palette in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Your primary colors
  },
  secondary: {
    // Your secondary colors
  }
}
```

### Content
- **Products**: Edit `src/data/products.ts`
- **Reviews**: Edit `src/data/reviews.ts`
- **Site Config**: Edit `src/lib/config.ts`

### Styling
- **Global Styles**: Edit `src/app/globals.css`
- **Component Styles**: Use Tailwind classes in components

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔍 SEO Features

- Meta tags for all pages
- Open Graph tags
- Twitter Card tags
- Structured data
- Sitemap generation
- Robots.txt
- Google Analytics ready

## 🌐 Multi-language Support

Google Translate integration provides automatic translation for:
- English (default)
- Spanish
- French
- German
- Italian
- Portuguese
- Japanese
- Korean
- Chinese
- Arabic

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with Next.js
- **Caching**: Optimized headers and caching

## 🛡️ Security

- Security headers configured
- XSS protection
- Content Security Policy ready
- HTTPS enforcement

## 📞 Support

For support or questions, contact:
- Email: travelmateco2025@gmail.com
- Instagram: [@travel_mate_co](https://www.instagram.com/travel_mate_co/)

## 📄 License

This project is proprietary to Travel Mate Co.

---

Built with ❤️ by Travel Mate Co