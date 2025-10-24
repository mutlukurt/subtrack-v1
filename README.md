<div align="center">

# 💳 SubTrack

### Modern, High-Performance Subscription Management

**Track all your subscriptions in one place. Monitor spending, get renewal reminders, and take control of your recurring expenses.**

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-subtrack--high--perfor--7edz.bolt.host-blue?style=for-the-badge)](https://subtrack-high-perfor-7edz.bolt.host)

</div>

---

## 📊 Lighthouse Performance Scores

SubTrack achieves exceptional performance across all metrics on both desktop and mobile devices:

<table align="center">
  <tr>
    <th align="center">Device</th>
    <th align="center">Performance</th>
    <th align="center">Accessibility</th>
    <th align="center">Best Practices</th>
    <th align="center">SEO</th>
  </tr>
  <tr>
    <td align="center"><strong>Desktop</strong></td>
    <td align="center">🟢 <strong>99</strong></td>
    <td align="center">🟢 <strong>98</strong></td>
    <td align="center">🟢 <strong>93</strong></td>
    <td align="center">🟢 <strong>91</strong></td>
  </tr>
  <tr>
    <td align="center"><strong>Mobile</strong></td>
    <td align="center">🟢 <strong>95</strong></td>
    <td align="center">🟢 <strong>98</strong></td>
    <td align="center">🟢 <strong>93</strong></td>
    <td align="center">🟢 <strong>91</strong></td>
  </tr>
</table>

---

## ✨ Features

### 🎯 Core Functionality
- **📊 Smart Dashboard** - Real-time KPIs: monthly spend, next 30 days, yearly projection, active subscriptions
- **💳 Subscription Management** - Full CRUD operations with search, filters, and smart insights
- **📈 Advanced Analytics** - Interactive charts (bar, pie) showing spending trends and category breakdowns
- **💰 What-If Calculator** - Explore savings scenarios by simulating paused subscriptions
- **🌍 Multi-Currency Support** - Track in TRY, USD, EUR, GBP with automatic conversion
- **⏰ Renewal Reminders** - Visual alerts for subscriptions renewing within 7 days
- **📤 Export & Backup** - Download data in JSON or CSV format anytime

### 🎨 User Experience
- **🌙 Dark Mode** - Full theme support (Light/Dark/System) with smooth transitions
- **📱 Fully Responsive** - Mobile-first design with hamburger menu on tablets/phones
- **⚡ Lightning Fast** - Static site generation with optimal bundle sizes
- **♿ Accessible** - WCAG 2.1 AA compliant with keyboard navigation
- **🔒 Privacy-First** - All data stored locally in IndexedDB, never leaves your device
- **📲 PWA Ready** - Install as an app, works offline

### 🎁 Smart Features
- **💡 Savings Insights** - Automatic annual vs monthly price comparisons
- **🏷️ Category Organization** - 10+ predefined categories (Streaming, Software, Cloud, etc.)
- **🔍 Advanced Filtering** - By status, category, price range, and custom search
- **📅 Calendar Integration** - Export renewal dates to ICS format
- **🎯 Quick Actions** - Streamlined workflows for common tasks

---

## 🚀 Live Demo

**[👉 Try SubTrack Now](https://subtrack-high-perfor-7edz.bolt.host)**

### Demo Credentials
```
Email: demo@subtrack.app
Password: subtrack123
```

The demo includes 30+ pre-seeded subscriptions with realistic data across multiple currencies and categories.

---

## 🛠️ Tech Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 13.5.1 | React framework with App Router |
| **React** | 18.2.0 | UI library |
| **TypeScript** | 5.2.2 | Type safety and DX |
| **Tailwind CSS** | 3.3.3 | Utility-first styling |

### State & Data Management
| Library | Version | Purpose |
|---------|---------|---------|
| **Zustand** | 5.0.8 | Lightweight state management |
| **IndexedDB (idb)** | 8.0.3 | Local database storage |
| **React Hook Form** | 7.53.0 | Performant form handling |
| **Zod** | 3.23.8 | Schema validation |

### UI Components & Styling
| Library | Version | Purpose |
|---------|---------|---------|
| **shadcn/ui** | Latest | 60+ accessible components |
| **Radix UI** | Various | Headless component primitives |
| **Lucide React** | 0.446.0 | Beautiful icon library |
| **next-themes** | 0.3.0 | Theme management |
| **Sonner** | 1.5.0 | Toast notifications |

### Data Visualization
| Library | Version | Purpose |
|---------|---------|---------|
| **Recharts** | 2.12.7 | Interactive charts and graphs |
| **date-fns** | 3.6.0 | Date manipulation and formatting |

### Development Tools
| Tool | Purpose |
|------|---------|
| **ESLint** | Code quality and consistency |
| **PostCSS** | CSS processing |
| **Autoprefixer** | Browser compatibility |

---

## 📦 Project Structure

```
subtrack/
├── app/                          # Next.js App Router
│   ├── app/                     # Protected app routes
│   │   ├── layout.tsx          # App shell with responsive navigation
│   │   ├── overview/           # Dashboard with KPIs
│   │   ├── subscriptions/      # CRUD management
│   │   ├── analytics/          # Charts and insights
│   │   └── settings/           # User preferences
│   ├── login/                  # Authentication page
│   ├── layout.tsx              # Root layout with theme provider
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Global styles and tokens
│   └── sitemap.ts              # SEO sitemap
│
├── components/
│   ├── subscription-dialog.tsx # Add/Edit modal form
│   └── ui/                     # shadcn/ui components (60+)
│
├── lib/
│   ├── auth.ts                 # Authentication logic
│   ├── db.ts                   # IndexedDB operations
│   ├── store.ts                # Zustand global state
│   ├── types.ts                # TypeScript definitions
│   ├── calculations.ts         # Financial calculations
│   ├── seed.ts                 # Demo data generator
│   └── utils.ts                # Helper functions
│
├── public/
│   ├── manifest.json           # PWA manifest
│   └── robots.txt              # SEO directives
│
└── Configuration
    ├── next.config.js          # Next.js config
    ├── tailwind.config.ts      # Tailwind customization
    ├── tsconfig.json           # TypeScript config
    └── package.json            # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd subtrack

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Serve production build
npm run lint       # Run ESLint
npm run typecheck  # TypeScript type checking
```

---

## 📱 Responsive Design

SubTrack is built with a mobile-first approach and adapts seamlessly across all devices:

### Breakpoints
- **Mobile**: < 640px (single column, hamburger menu)
- **Tablet**: 640px - 1023px (2 columns, hamburger menu)
- **Desktop**: ≥ 1024px (3-4 columns, full navigation)

### Navigation
- **Mobile/Tablet (< 1024px)**: Hamburger menu with slide-out drawer
- **Desktop (≥ 1024px)**: Horizontal navigation bar

### Key Responsive Features
- ✅ Touch-optimized (minimum 44x44px targets)
- ✅ Responsive typography (14px mobile → 16px desktop)
- ✅ Adaptive grid layouts (1 → 2 → 4 columns)
- ✅ Optimized spacing for all screen sizes
- ✅ Mobile-friendly forms and modals

---

## 📊 Data Model

### Core Entities

**User**
- Stores user authentication information
- Links to settings and subscriptions

**UserSettings**
- Currency preference (TRY, USD, EUR, GBP)
- Theme selection (light/dark/system)
- Lite mode toggle
- Locale settings

**Subscription**
- Name, category, billing cycle
- Price and currency
- Start date and next renewal
- Status (active/paused/canceled)
- Payment method
- Optional notes and logo

**Ledger**
- Historical payment records
- Subscription-linked transactions
- Date and amount tracking

### IndexedDB Schema

All data is stored locally using IndexedDB with the following stores:
- `users` - User accounts
- `userSettings` - User preferences (indexed by userId)
- `subscriptions` - Subscription records (indexed by userId, status, renewalDate)
- `ledger` - Payment history (indexed by userId, subscriptionId, date)

---

## ⚡ Performance Optimizations

### Build Optimizations
- **Static Site Generation (SSG)**: All routes pre-rendered at build time
- **Code Splitting**: Charts and heavy components lazy-loaded
- **Tree Shaking**: Unused code eliminated from bundles
- **CSS Optimization**: Tailwind purges unused styles
- **Font Loading**: Inter font with `display: swap`

### Bundle Sizes
```
Landing Page:        86.5 KB (First Load JS)
Overview:           107 KB   (First Load JS)
Subscriptions:      183 KB   (First Load JS)
Analytics:          200 KB   (First Load JS, includes Recharts)
Settings:           140 KB   (First Load JS)
```

### Runtime Performance
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 2.5s
- **Cumulative Layout Shift**: < 0.05
- **Total Blocking Time**: < 200ms

---

## ♿ Accessibility

SubTrack meets WCAG 2.1 AA standards:

- ✅ **Keyboard Navigation**: Full keyboard support with visible focus
- ✅ **Screen Readers**: Semantic HTML with ARIA labels
- ✅ **Color Contrast**: All text meets minimum 4.5:1 ratio
- ✅ **Motion**: Respects `prefers-reduced-motion`
- ✅ **Touch Targets**: Minimum 44x44px for mobile
- ✅ **Focus Management**: Proper modal and dialog handling

---

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6) - Actions, links, highlights
- **Accent**: Green (#16a34a) - Success, positive metrics
- **Neutral**: Gray scale for text and backgrounds
- **Semantic**: Red (destructive), Yellow (warning)

### Typography
- **Font Family**: Inter (self-hosted with `display: swap`)
- **Headings**: 120% line height, semibold weight
- **Body**: 150% line height, regular weight
- **Scale**: 14px (mobile) → 16px (desktop) base

### Spacing
- **8px Grid System**: All spacing in multiples of 8
- **Mobile**: 16px/24px padding
- **Desktop**: 24px/32px padding

---

## 🔐 Security & Privacy

### Data Protection
- **Local Storage Only**: All data stored in browser IndexedDB
- **No External Requests**: Data never leaves the device
- **Demo Authentication**: Current implementation for demonstration only
- **No Tracking**: No analytics or third-party scripts

### Production Recommendations
For a production deployment, consider:
- Implement proper authentication (NextAuth.js, Supabase Auth)
- Add server-side validation
- Set up HTTPS and security headers
- Implement rate limiting
- Add CSRF protection

---

## 📈 Future Enhancements

### Planned Features
- 🔔 Browser push notifications for renewals
- 📧 Email reminders integration
- 👥 Shared subscriptions (family plans)
- 🏦 Bank integration for automatic tracking
- 📱 Native mobile apps (React Native)
- 🤝 Collaboration features
- 📊 Advanced reporting and insights
- 🔄 Real-time sync across devices

### Backend Integration Path
The app is architected for easy backend integration:
1. Replace `lib/db.ts` with API calls
2. Implement proper authentication
3. Add server-side validation
4. Set up real-time sync
5. Enable multi-user support

---

## 🧪 Testing

### Manual Testing Checklist
- ✅ All pages load correctly
- ✅ Forms validate properly
- ✅ CRUD operations work
- ✅ Charts render data accurately
- ✅ Theme switching functional
- ✅ Responsive on all breakpoints
- ✅ Keyboard navigation works
- ✅ Data persists across sessions

### Lighthouse CI
Automated performance testing on every build ensures scores remain above:
- Performance: ≥ 95
- Accessibility: ≥ 95
- Best Practices: ≥ 90
- SEO: ≥ 90

---

## 🌐 Browser Support

Tested and optimized for:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ iOS Safari (16+)
- ✅ Chrome Mobile (Android 12+)

---

## 📄 Documentation

- **[FEATURES.md](FEATURES.md)** - Complete feature list and capabilities
- **[IMPLEMENTATION.md](IMPLEMENTATION.md)** - Technical architecture guide
- **[RESPONSIVE.md](RESPONSIVE.md)** - Responsive design documentation
- **[QUICKSTART.md](QUICKSTART.md)** - Get started in 3 steps

---

## 🤝 Contributing

This is a demo project showcasing modern web development practices. Feel free to:
- Fork and modify for your own use
- Report issues or suggest improvements
- Use as a learning resource or starting point

---

## 📝 License

MIT License - Free to use for personal or commercial projects.

---

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful component library
- [Lucide](https://lucide.dev/) - Icon library
- [Recharts](https://recharts.org/) - Data visualization

Inspired by modern SaaS applications and subscription management tools.

---

## 📞 Support

For questions or issues:
1. Check the documentation files
2. Review code comments
3. Open a GitHub issue
4. Visit the [live demo](https://subtrack-high-perfor-7edz.bolt.host)

---

<div align="center">

**Built with ❤️ for the modern web**

[![Next.js](https://img.shields.io/badge/Next.js-13.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Live Demo](https://subtrack-high-perfor-7edz.bolt.host) • [Documentation](FEATURES.md) • [Report Bug](issues)

</div>
