# DNA Investment Platform

A premium, modern, trustworthy Real Estate Investment Platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **State Management**: React Hooks (Client Components)

## 📋 Features

### Public Website
- **Homepage**: Hero section, investment plans preview, calculator preview, featured properties, trust sections
- **Investment Plans**: Detailed pages for all 4 investment models (Direct Cash, EMI, 50/50 Partnership, Profile Investment)
- **Investment Calculator**: Interactive calculator with calculation engine and disclaimers
- **Properties**: Investment opportunities page with search and filtering
- **Property Detail**: Detailed property pages with investment information
- **Why DNA**: Trust and transparency page
- **DNA Finserv**: Financial partner information page
- **About**: Company information and DNA ecosystem overview
- **Legal Pages**: Terms, Privacy Policy, Disclaimer, Investment Disclosure

### Authentication
- **Login Page**: Secure login interface
- **Registration**: User account creation
- **Forgot Password**: Password reset flow

### Investor Dashboard
- **Overview**: Portfolio summary with key metrics
- **My Investments**: Active investments with details
- **Transactions**: Transaction history
- **Documents**: Investment documents and agreements
- **Profile**: User profile management
- **KYC**: KYC status and document verification

## 🎨 Design System

### Color Palette
- **Primary**: Black (#0a0a0a), Charcoal (#1a1a1a)
- **Accent**: Gold (#c9a962), Gold Light (#d4b978)
- **Neutral**: Ivory (#f5f5f0), Light Gray (#e8e8e8)
- **Text**: Dark Gray (#6b6b6b), White (#ffffff)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, large editorial style
- **Body**: Clean, readable at all sizes

## 📁 Project Structure

```
src/
├── app/
│   ├── about/
│   ├── calculator/
│   ├── contact/
│   ├── dashboard/
│   ├── dna-finserv/
│   ├── disclaimer/
│   ├── forgot-password/
│   ├── investment-disclosure/
│   ├── investment-plans/
│   ├── login/
│   ├── privacy/
│   ├── properties/
│   │   └── [slug]/
│   ├── register/
│   ├── terms/
│   ├── why-dna/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── InvestmentPlanCard.tsx
│   ├── Navbar.tsx
│   └── PropertyCard.tsx
├── data/
│   ├── investmentPlans.ts
│   └── properties.ts
├── lib/
│   └── utils.ts
├── services/
│   └── calculator/
│       └── index.ts
└── types/
    └── index.ts
```

## 🛠️ Installation

```bash
npm install
```

## 🚀 Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific configuration (to be added in backend integration phase).

### Image Domains
External image domains are configured in `next.config.js`:
- `images.unsplash.com` (for demo property images)

## 📝 Investment Models

### 1. Direct Cash Investment
- Fixed payment schedule with applicable returns
- Monthly payments over 12-36 months
- 20% p.a. as per applicable investment terms

### 2. EMI Investment
- Monthly/EMI-style contributions
- Flexible duration (12-60 months)
- Configurable commercial calculation

### 3. 50/50 Partnership
- Customer and DNA participate 50/50
- Subject to applicable agreement and terms
- Project-based duration

### 4. Profile Investment
- Customized based on investor profile
- Mutually agreed terms
- Flexible structure

## 🔐 Security & Compliance

- All investment returns are presented as "illustrative" unless legally guaranteed
- Proper disclaimers on all financial information
- Legal pages with comprehensive disclosures
- KYC verification process (UI ready for backend integration)

## 🌐 SEO

The platform is SEO-ready with:
- Proper meta tags
- Semantic HTML structure
- Clean URLs
- Open Graph ready (to be enhanced in Phase 16)

## 📱 Responsive Design

Fully responsive design supporting:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🔄 Development Phases

### ✅ Completed (Phases 0-11)
- Phase 0: Project initialization
- Phase 1: Design system and global layout
- Phase 2: Homepage
- Phase 3: Investment Plans page
- Phase 4: Investment Calculator
- Phase 5: Properties page
- Phase 6: Property Detail page
- Phase 7: Why DNA/Trust page
- Phase 8: DNA Finserv page
- Phase 9: About and Legal pages
- Phase 10: Authentication architecture
- Phase 11: Investor Dashboard

### 🔄 Pending (Phases 12-16)
- Phase 12: Backend + Database Integration
- Phase 13: Admin/CMS system
- Phase 14: Security + Validation
- Phase 15: Testing + Performance optimization
- Phase 16: SEO configuration and Production deployment

## 🤝 Contributing

This is a proprietary project. For internal development guidelines, please refer to the team documentation.

## 📄 License

Proprietary - All rights reserved.

## 📞 Support

For support, contact info@dnainvestment.com

---

**DNA Investment** - Invest in Real Assets. Build Your Future.
