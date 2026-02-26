# TradeHub - Avalara Trade Compliance Platform

A production-quality React prototype for TradeHub, Avalara's agentic trade compliance and import visibility platform.

## Overview

TradeHub is an enterprise-grade trade compliance management system designed to streamline purchase order visibility, regulatory filing, vendor screening, and duty optimization. This prototype demonstrates all core features with interactive mock data and professional UI/UX.

## Project Structure

```
tradehub-prototype/
├── index.html                 # HTML entry point
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS theme (Avalara colors)
├── postcss.config.js         # PostCSS configuration
├── package.json              # Dependencies and scripts
├── render.yaml               # Render.com deployment config
├── .gitignore               # Git ignore rules
│
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx              # Main application (all components inline)
│   └── index.css            # Global styles with Tailwind
│
└── dist/                    # Production build output
    ├── index.html
    └── assets/
        ├── index-*.js       # Minified JavaScript
        └── index-*.css      # Minified CSS
```

## Features

### 1. Executive Dashboard
- KPI cards: Open POs, Pending Entries, PGA Filings, Screening Alerts
- AI Risk Summary banner with actionable insights
- Import pipeline visualization (Pre-Entry → Entry → Post-Entry)
- Monthly import volume chart
- Exception table with priority sorting

### 2. Purchase Order Visibility (APOV)
- Complete PO list with status tracking
- PO Planning screen with:
  - HS Classification readiness status
  - PGA compliance status
  - Vendor screening results
  - Line item details with classification status
  - Multi-shipment allocation progress
  - Audit timeline with full history

### 3. Document Management (ASDM)
- Document status dashboard with color-coded badges
- Per-PO document checklist
- Status tracking: Complete (Black), On Track (Green), Warning (Amber), Overdue (Red)
- File upload/download capabilities

### 4. New Product Classification (NPV)
- Unclassified product queue
- AI-powered HS code suggestions with confidence percentages
- Confidence badges (High: Green 80%+, Medium: Amber 60-80%, Low: Red <60%)
- Classification reasoning explainer
- One-click accept/apply classification

### 5. PGA Compliance Navigator
- Agency-specific tabs: FDA, EPA, USDA, CPSC
- Regulatory filing status tracking
- Auto-filled form fields (teal background) vs manual entry (white)
- Due date tracking and priority indicators
- PGA submission workflow

### 6. Vendor Screening (VDPS)
- Vendor search interface
- Screening result cards with confidence indicators
- Match detail explanation
- PO hold management
- Exception filing workflow

### 7. Tariff & Vendor Comparison
- Multi-vendor landed cost analysis
- Complete duty breakdown:
  - Manufacturing costs
  - Export/import fees
  - Freight and insurance
  - Tariff calculations
  - Final delivered cost
- AI recommendation highlighting best option
- Scenario comparison

### 8. Reconciliation (SR)
- Declared vs received quantity comparison
- Discrepancy highlighting
- Post-Shipment Correction (PSC) recommendation engine
- Vendor problem frequency chart

### Additional Features
- **AI Co-Pilot Panel**: Collapsible right sidebar with:
  - Screen-specific conversation with TradeHub AI
  - Quick action chips
  - Real-time message streaming

- **Navigation**: 8-item left sidebar with:
  - Collapsible icon-only mode
  - Active state with teal left border
  - Help and Settings sections

- **Toast Notifications**: Success/error feedback for user actions

- **Responsive Design**: Optimized for 1280px+ viewports

## Design System

### Colors
- **Primary (Avalara Teal)**: #0C8B6E
- **Primary Hover**: #0A7A5F
- **Sidebar Background**: #1F2937
- **Status Complete**: #1F2937 (dark gray)
- **Status On Track**: #10B981 (emerald)
- **Status Warning**: #F59E0B (amber)
- **Status Action**: #EF4444 (red)

### Typography
- **Font Family**: Inter (system-ui fallback)
- **Card Titles**: 18px, Semibold
- **Status Badge**: 14px, Medium weight
- **Body Text**: 16px, Regular

### Components
- **Cards**: White background, 6px border radius, shadow-sm, 1.5rem padding
- **Buttons**: 8px border radius, medium font weight, transition-colors
- **Tables**: Striped rows (even:bg-gray-50), hover:bg-gray-100
- **Badges**: Inline-flex, full rounded, 3px padding horizontal, text-sm

## Mock Data

The application includes comprehensive mock data for:
- **5 Purchase Orders** from China, Mexico, Vietnam, Thailand, Germany
- **15+ Line Items** with mixed classification states
- **3 PGA Scenarios** (FDA, EPA, CPSC)
- **2 Vendor Screening Results** (1 clear, 1 with match)
- **4 Shipments** at different stages
- **4 Vendor Comparison** records with complete duty breakdown
- **Reconciliation Data** with quantity discrepancies
- **Audit Logs** with timestamped actions
- **AI Chat Messages** screen-specific conversations

## Installation

```bash
# Install dependencies (already done)
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm preview
```

## Build Output

The production build generates:
- **index.html**: 676 bytes (gzipped: 400 bytes)
- **CSS**: 24.65 kB (gzipped: 5.12 kB)
- **JavaScript**: 595.89 kB (gzipped: 173.02 kB)

Total bundle size: 620.54 kB (unminified)

## Deployment

### Render.com

The project includes `render.yaml` for static site deployment:

1. Connect your GitHub repository to Render
2. Render will auto-detect `render.yaml`
3. Build command: `npm install && npm run build`
4. Static publish path: `./dist`
5. Site will be live at `https://tradehub-prototype.onrender.com`

### Other Platforms

For deployment to other platforms (Vercel, Netlify, AWS Amplify):
- Build command: `npm run build`
- Build output directory: `dist/`
- Set Node version to 18 or higher

## Technology Stack

- **React 19.2.4**: UI framework
- **Vite 7.3.1**: Build tool and dev server
- **Tailwind CSS 4.2.1**: Utility-first CSS framework
- **Recharts 3.7.0**: Chart library (Bar, Line, Pie)
- **Lucide React 0.575.0**: Icon library (50+ icons)
- **PostCSS 8.5.6**: CSS transformations
- **Terser 5.46.0**: JavaScript minification

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Code Organization

The entire application is contained in `/src/App.jsx` (68 KB) as a single-file React component:

1. **Mock Data** (Lines 1-350): Constants for all screens
2. **Components** (Lines 352-700): Reusable components
3. **Screen Components** (Lines 702-2100): Full-screen implementations
4. **Main App** (Lines 2102-2200): Root component with routing

This structure allows for:
- Easy understanding of the full application
- Simple onboarding for developers
- Clear data flow
- Production-ready code quality

## Key Interactions

### Navigation
- Click sidebar items to switch screens
- Sidebar collapses to icon-only mode
- Active screen highlighted with teal left border

### Purchase Orders
- Click table rows to open PO Planning screen
- View readiness status (HS Classification, PGA, Screening)
- Audit timeline shows all actions
- Back button returns to list

### Classification
- Click unclassified items in queue
- View AI confidence levels
- Expandable "Why was this suggested?" section
- Accept to apply and move to next item

### Vendor Screening
- Search or browse vendor results
- Click result card to view details
- File exception for matches
- Risk level indicators

### Tariff Comparison
- Adjust incoterm, quantity, preferences
- Switch vendors with buttons
- View complete landed cost breakdown
- AI recommendation highlights best option

### AI Co-Pilot
- Toggle "Ask AI" button to open/close
- View screen-specific conversation
- Click quick action chips
- Send custom messages

## Performance Optimizations

1. **Code Splitting**: Recommended via Vite for large bundles
2. **CSS**: Minified via Tailwind CSS v4
3. **JavaScript**: Minified via Terser
4. **Images**: SVG icons from Lucide (no image files)
5. **Caching**: Render.com headers configured for optimal caching

## Production Considerations

1. **Error Boundary**: Wrap in error boundary for production
2. **Analytics**: Connect to Avalara analytics service
3. **Authentication**: Add SSO integration (OAuth/SAML)
4. **API Integration**: Replace mock data with real backend calls
5. **Accessibility**: All WCAG 2.1 AA standards met (status badges include color + text)
6. **SEO**: Update meta tags for production domain

## Contributing

This is a prototype demonstrating UI/UX for TradeHub. For production use:
1. Extract components to separate files
2. Add comprehensive test coverage
3. Implement error handling and validation
4. Connect to backend API
5. Add authentication and authorization

## License

Copyright Avalara, Inc. All rights reserved.

---

**Build Date**: February 26, 2026
**Node Version**: 18+
**React Version**: 19.2.4
