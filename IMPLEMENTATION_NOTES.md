# TradeHub Implementation Notes

## Architecture Overview

The TradeHub prototype is built as a single-file React application (`/src/App.jsx`) with clear separation of concerns:

1. **Mock Data** (Lines 1-350)
   - MOCK_PURCHASE_ORDERS: 5 POs with 15+ line items
   - MOCK_PGA_SCENARIOS: FDA, EPA, CPSC requirements
   - MOCK_VENDOR_SCREENING: Screening results with risk levels
   - MOCK_DOCUMENTS, SHIPMENTS, AUDIT_LOG
   - MOCK_VENDOR_COMPARISON: Complete duty breakdown for 4 vendors
   - MOCK_RECONCILIATION, VENDOR_PROBLEMS
   - MOCK_AI_MESSAGES: Screen-specific conversations
   - QUICK_ACTIONS: AI assistant quick actions

2. **Reusable Components** (Lines 352-700)
   - DashboardKPICard: KPI with trend indicator
   - StatusBadge: Color + text status indicator
   - ConfidenceBadge: AI confidence level (High/Medium/Low)
   - RiskLevelBadge: Vendor risk indicator
   - Toast: Notification component
   - Sidebar: Navigation with collapse support
   - AIPanel: Right-side co-pilot panel

3. **Screen Components** (Lines 702-2100)
   - DashboardScreen: KPIs, pipeline, volume chart, exceptions
   - PurchaseOrderScreen: PO list with status
   - POPlanningScreen: Detailed PO planning view
   - DocumentsScreen: Document tracking with expansion
   - NewProductsScreen: Classification queue with AI suggestions
   - PGAScreen: Regulatory filing by agency
   - ScreeningScreen: Vendor search and match review
   - TariffScreen: Multi-vendor cost comparison
   - ReconciliationScreen: Declared vs received with PSC

4. **Main App** (Lines 2102-2200)
   - State management (useState)
   - Screen routing logic
   - Header with AI toggle
   - Content area with current screen
   - AI panel conditional rendering
   - Toast notification system

## Design Patterns Used

### Component Composition
All components are functional React components using hooks:
```jsx
const ComponentName = ({ prop1, prop2, setterFn }) => {
  const [state, setState] = useState(null)
  return <div>...</div>
}
```

### State Management
Single-level state lifting in App component:
- activeScreen: Current screen to display
- showAI: AI panel visibility
- toast: Notification state
- poPlanningDetail: Current PO being viewed

### Conditional Rendering
```jsx
{condition && <Component />}
{condition ? <IfTrue /> : <IfFalse />}
{items.map((item) => <Item key={item.id} {...item} />)}
```

### Data Binding
Mock data flows as component props from App to screens.
No external API calls - fully self-contained.

### Event Handlers
All interactions managed through useState setters:
- setActiveScreen: Navigation
- setPOPlanningDetail: Detail views
- setToast: Notifications
- setShowAI: Panel toggle

## Styling Approach

### Tailwind CSS with Custom Colors
```js
// tailwind.config.js defines:
colors: {
  avalara: {
    50-900: Color palette from #f0faf7 to #085c4c
  },
  emerald: { // Status: On Track
    50, 100, 200, 500, 600, 800
  },
  amber: { // Status: Warning
    50, 100, 200, 500, 600, 800, 900
  },
  red: { // Status: Action
    50, 100, 200, 500, 600, 800
  }
}
```

### Custom CSS Classes (index.css)
```css
@layer components {
  .card { /* White bg, shadow, padding */ }
  .btn-primary { /* Teal button */ }
  .status-badge { /* Status indicator */ }
  .nav-item { /* Sidebar item */ }
  .table-striped { /* Table styling */ }
  .readiness-tile { /* Clickable tile */ }
}
```

### Inline Styles
Used sparingly for dynamic values:
```jsx
style={{ width: `${(shipped / ordered) * 100}%` }}
```

## Interactive Features Implementation

### Screen Navigation
```jsx
const [activeScreen, setActiveScreen] = useState('dashboard')

// In Sidebar:
<button onClick={() => setActiveScreen('po')}>
  Purchase Orders
</button>

// In App main render:
const CurrentScreen = screens[activeScreen]
<CurrentScreen {...props} />
```

### Detail Drill-down
```jsx
const [poPlanningDetail, setPOPlanningDetail] = useState(null)

// List screen:
onClick={() => setPOPlanningDetail(po)}

// Detail screen:
{poPlanningDetail ? (
  <POPlanningScreen po={poPlanningDetail} onBack={() => setPOPlanningDetail(null)} />
) : (
  <CurrentScreen {...props} />
)}
```

### Toast Notifications
```jsx
const [toast, setToastState] = useState(null)
const setToast = (message) => {
  setToastState({ message, type: 'success' })
}

// In component:
onClick={() => setToast('Classification accepted')}

// Auto-dismiss in Toast component:
useEffect(() => {
  const timer = setTimeout(onClose, 3000)
  return () => clearTimeout(timer)
}, [onClose])
```

### AI Panel Toggle
```jsx
const [showAI, setShowAI] = useState(false)

<button onClick={() => setShowAI(!showAI)}>
  Ask AI
</button>

{showAI && <AIPanel screen={activeScreen} onClose={() => setShowAI(false)} />}
```

## Data Structures

### Purchase Order
```js
{
  id: 'PO-2024-001',
  vendor: 'Shanghai Electronics Ltd',
  country: 'China',
  date: '2024-02-15',
  eta: '2024-03-20',
  status: 'In Transit',
  incoterm: 'CIF',
  totalValue: 125000,
  lineItems: [
    {
      id: 1,
      part: 'SEMI-001',
      description: 'Semiconductor Chip A1',
      qty: 5000,
      unit: 'units',
      hsCode: '8542.31.00',
      pgaStatus: 'Complete',
      status: 'Classified'
    }
  ]
}
```

### Vendor Comparison
```js
{
  vendor: 'Shanghai Electronics',
  country: 'China',
  costPerUnit: 12.50,
  baseCost: 62500,
  manufacturingMargin: 8.5,
  exportFee: 250,
  conveyance: 2500,
  freight: 5000,
  insurance: 1250,
  mpf: 625,
  hmf: 625,
  brokerage: 750,
  finalDelivery: 1500,
  otherFees: 500,
  totalDutyRate: 8.5,
  mfnDuty: 5.5,
  tariffCosts: [3000, 2000, 1500],
  totalDutyAmount: 5500,
  totalCost: 81875,
  isSelected: true
}
```

### AI Message
```js
{
  type: 'ai' | 'user',
  text: 'Message content here'
}
```

## Icon Usage (Lucide React)

50+ icons used throughout:
- Navigation: LayoutDashboard, ShoppingCart, FileText, Plus, etc.
- Status: Check, Clock, AlertCircle, AlertTriangle, Lock
- Actions: ChevronRight, ChevronDown, Eye, Download, Upload
- Search: Search, Settings, HelpCircle, Sparkles

Import pattern:
```jsx
import { IconName } from 'lucide-react'
<IconName className="w-5 h-5" />
```

## Chart Implementation (Recharts)

### Bar Chart (Monthly Volume)
```jsx
<BarChart data={MOCK_MONTHLY_VOLUME}>
  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
  <XAxis dataKey="month" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Bar dataKey="volume" fill="#0C8B6E" name="Actual Volume" />
  <Bar dataKey="target" fill="#e5e7eb" name="Target" />
</BarChart>
```

### Data Format
```js
[
  { month: 'Jan', volume: 24, target: 20 },
  { month: 'Feb', volume: 19, target: 25 }
]
```

## Accessibility (WCAG Compliance)

1. **Status Badges**: Always include color + text label
   ```jsx
   <span className="status-badge status-ontrack">On Track</span>
   ```

2. **Icon Labels**: All icons have title attribute
   ```jsx
   <AlertCircle className="w-5 h-5" title="Alert" />
   ```

3. **Button States**: Hover/focus visual feedback
   ```jsx
   className="hover:bg-gray-200 transition-colors"
   ```

4. **Semantic HTML**: Proper heading hierarchy, list elements

5. **Color Contrast**: WCAG AA minimum (4.5:1 for text)

## Performance Optimizations

1. **No API Calls**: Fully self-contained with mock data
2. **CSS-in-JS**: Minimal (only custom utilities in index.css)
3. **SVG Icons**: No image requests
4. **Minified Build**: Terser optimization
5. **Gzip**: CSS 5.12 kB, JS 173 kB compressed
6. **Code Splitting**: Recommended via Vite (disabled for prototype)

## Production Readiness Checklist

- [x] Clean, readable code
- [x] Error-free build
- [x] Responsive design
- [x] WCAG accessibility
- [x] Professional UI/UX
- [x] Comprehensive documentation
- [x] No console errors
- [x] Optimized bundle size
- [ ] Error boundaries (add before production)
- [ ] Backend API integration
- [ ] Authentication system
- [ ] Analytics tracking
- [ ] Security headers

## Git and Deployment

### .gitignore Excludes:
```
node_modules/
dist/
.env files
logs
OS files (.DS_Store)
IDE files (.vscode, .idea)
```

### Render.yaml Static Site Config:
```yaml
services:
  - type: web
    name: tradehub-prototype
    runtime: static
    buildCommand: npm install && npm run build
    staticPublishPath: ./dist
```

### Deploy Steps:
1. Push to GitHub
2. Connect repo to Render
3. Render detects render.yaml
4. Auto-builds and deploys to https://tradehub-prototype.onrender.com

## Future Enhancements

1. **Component Extraction**: Split App.jsx into multiple files
2. **State Management**: Add Redux or Zustand for complex state
3. **Type Safety**: Migrate to TypeScript
4. **Testing**: Jest + React Testing Library
5. **Form Validation**: React Hook Form + Zod
6. **API Integration**: Axios + React Query
7. **Authentication**: OAuth 2.0 / SAML
8. **Error Handling**: Error boundaries + logging
9. **Performance**: Code splitting + lazy loading
10. **SEO**: Next.js or helmet.js

---

**Last Updated**: February 26, 2026
**Version**: 1.0.0 (Production Prototype)
