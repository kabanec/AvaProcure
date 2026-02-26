import React, { useState, useRef, useEffect } from 'react'
import {
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Plus,
  CheckSquare,
  Users,
  TrendingUp,
  RotateCcw,
  Menu,
  X,
  ChevronRight,
  AlertCircle,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Zap,
  Check,
  Clock,
  AlertTriangle,
  Lock,
  Sparkles,
  MessageCircle,
  Send,
  ChevronDown,
  Eye,
  Download,
  Upload,
  Trash2,
  ExternalLink,
  DollarSign,
  Package,
  MapPin,
  Calendar,
  Truck,
  Filter,
  Search,
  Settings,
  HelpCircle,
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

// ==================== MOCK DATA ====================

const MOCK_PURCHASE_ORDERS = [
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
      { id: 1, part: 'SEMI-001', description: 'Semiconductor Chip A1', qty: 5000, unit: 'units', hsCode: '8542.31.00', pgaStatus: 'Complete', status: 'Classified' },
      { id: 2, part: 'SEMI-002', description: 'Semiconductor Chip B2', qty: 3000, unit: 'units', hsCode: '8542.31.00', pgaStatus: 'Complete', status: 'Classified' },
      { id: 3, part: 'PCB-001', description: 'Circuit Board Assembly', qty: 2000, unit: 'units', hsCode: null, pgaStatus: 'Pending', status: 'Unclassified' },
    ]
  },
  {
    id: 'PO-2024-002',
    vendor: 'Monterrey Manufacturing',
    country: 'Mexico',
    date: '2024-02-18',
    eta: '2024-03-25',
    status: 'Pending Entry',
    incoterm: 'FOB',
    totalValue: 87500,
    lineItems: [
      { id: 4, part: 'MECH-001', description: 'Mechanical Parts Kit', qty: 150, unit: 'kits', hsCode: '8431.43.00', pgaStatus: 'N/A', status: 'Classified' },
      { id: 5, part: 'MECH-002', description: 'Steel Fasteners', qty: 500, unit: 'kg', hsCode: '7308.90.30', pgaStatus: 'Complete', status: 'Classified' },
    ]
  },
  {
    id: 'PO-2024-003',
    vendor: 'Bangkok Textiles',
    country: 'Thailand',
    date: '2024-02-20',
    eta: '2024-04-02',
    status: 'New',
    incoterm: 'CIF',
    totalValue: 45000,
    lineItems: [
      { id: 6, part: 'TEXT-001', description: 'Synthetic Fabric Roll', qty: 200, unit: 'meters', hsCode: '5407.82.00', pgaStatus: 'N/A', status: 'Classified' },
      { id: 7, part: 'TEXT-002', description: 'Cotton Blend Cloth', qty: 150, unit: 'meters', hsCode: null, pgaStatus: 'Pending', status: 'Unclassified' },
    ]
  },
  {
    id: 'PO-2024-004',
    vendor: 'Hanoi Electronics',
    country: 'Vietnam',
    date: '2024-02-22',
    eta: '2024-04-10',
    status: 'Planning',
    incoterm: 'DDP',
    totalValue: 156000,
    lineItems: [
      { id: 8, part: 'ELEC-001', description: 'Power Supply Unit 500W', qty: 1000, unit: 'units', hsCode: '8504.40.95', pgaStatus: 'Complete', status: 'Classified' },
      { id: 9, part: 'ELEC-002', description: 'LED Display Module', qty: 2000, unit: 'units', hsCode: null, pgaStatus: 'Pending', status: 'Unclassified' },
      { id: 10, part: 'ELEC-003', description: 'Control Board Assembly', qty: 800, unit: 'units', hsCode: '8534.30.00', pgaStatus: 'Complete', status: 'Classified' },
    ]
  },
  {
    id: 'PO-2024-005',
    vendor: 'Hamburg Industrial',
    country: 'Germany',
    date: '2024-02-25',
    eta: '2024-03-30',
    status: 'Documenting',
    incoterm: 'FOB',
    totalValue: 210000,
    lineItems: [
      { id: 11, part: 'MACH-001', description: 'CNC Machine Component', qty: 50, unit: 'units', hsCode: '8456.10.40', pgaStatus: 'N/A', status: 'Classified' },
      { id: 12, part: 'MACH-002', description: 'Precision Bearings', qty: 500, unit: 'units', hsCode: null, pgaStatus: 'Pending', status: 'Unclassified' },
    ]
  },
]

const MOCK_PGA_SCENARIOS = [
  {
    id: 'PGA-FDA-001',
    agency: 'FDA',
    type: 'Food Import',
    requirement: 'Prior Notice',
    poId: 'PO-2024-001',
    status: 'Pending',
    dueDate: '2024-03-15',
    priority: 'High',
    fields: {
      productName: 'Electronics Components',
      productCode: '8542.31.00',
      manufacturer: 'Shanghai Electronics Ltd',
      country: 'China',
      quantity: '',
      unit: '',
      importerName: '',
    }
  },
  {
    id: 'PGA-EPA-001',
    agency: 'EPA',
    type: 'Chemical TSCA',
    requirement: 'TSCA Certification',
    poId: 'PO-2024-004',
    status: 'In Review',
    dueDate: '2024-04-05',
    priority: 'Medium',
    fields: {
      chemicalName: 'LED Display Module',
      cas: '',
      percentage: '',
      supplier: 'Hanoi Electronics',
      tsca: 'Auto-filled'
    }
  },
  {
    id: 'PGA-CPSC-001',
    agency: 'CPSC',
    type: 'Consumer Product',
    requirement: 'Product Certification',
    poId: 'PO-2024-003',
    status: 'Complete',
    dueDate: '2024-03-20',
    priority: 'Low',
    fields: {
      productType: 'Textile',
      hazardCategory: 'None',
      certificationStandard: 'CPSIA Compliant',
      certNumber: 'CERT-2024-001',
    }
  },
]

const MOCK_VENDOR_SCREENING = [
  {
    id: 'VS-001',
    vendor: 'Shanghai Electronics Ltd',
    country: 'China',
    confidence: 87,
    riskLevel: 'Medium',
    status: 'Match Found',
    reason: 'Name similarity to sanctioned entity (86% match)',
    poIds: ['PO-2024-001'],
    onHold: true,
  },
  {
    id: 'VS-002',
    vendor: 'Monterrey Manufacturing',
    country: 'Mexico',
    confidence: 0,
    riskLevel: 'Low',
    status: 'Clear',
    reason: 'No matches found in screening database',
    poIds: ['PO-2024-002'],
    onHold: false,
  },
]

const MOCK_DOCUMENTS = [
  { id: 'DOC-001', poId: 'PO-2024-001', type: 'Commercial Invoice', status: 'Complete', received: '2024-02-16', eta: '2024-03-20' },
  { id: 'DOC-002', poId: 'PO-2024-001', type: 'Packing List', status: 'On Track', received: '2024-02-17', eta: '2024-03-20' },
  { id: 'DOC-003', poId: 'PO-2024-001', type: 'Bill of Lading', status: 'On Track', received: null, eta: '2024-03-20' },
  { id: 'DOC-004', poId: 'PO-2024-002', type: 'Commercial Invoice', status: 'Complete', received: '2024-02-19', eta: '2024-03-25' },
  { id: 'DOC-005', poId: 'PO-2024-002', type: 'Certificate of Origin', status: 'Warning', received: null, eta: '2024-03-25' },
  { id: 'DOC-006', poId: 'PO-2024-003', type: 'Commercial Invoice', status: 'Overdue', received: null, eta: '2024-04-02' },
]

const MOCK_SHIPMENTS = [
  { id: 'SHIP-001', poId: 'PO-2024-001', status: 'In Transit', ordered: 5000, shipped: 5000, remaining: 0, eta: '2024-03-20' },
  { id: 'SHIP-002', poId: 'PO-2024-002', status: 'Shipped', ordered: 150, shipped: 100, remaining: 50, eta: '2024-03-25' },
  { id: 'SHIP-003', poId: 'PO-2024-003', status: 'Pending', ordered: 200, shipped: 0, remaining: 200, eta: '2024-04-02' },
  { id: 'SHIP-004', poId: 'PO-2024-004', status: 'In Transit', ordered: 1000, shipped: 800, remaining: 200, eta: '2024-04-10' },
]

const MOCK_AUDIT_LOG = [
  { timestamp: '2024-02-25 14:32', user: 'System', action: 'PO Created', details: 'PO-2024-001 created' },
  { timestamp: '2024-02-25 14:45', user: 'Sarah Chen', action: 'Classification Submitted', details: 'HS Code 8542.31.00 assigned' },
  { timestamp: '2024-02-26 09:15', user: 'System', action: 'PGA Flag', details: 'FDA Prior Notice required' },
  { timestamp: '2024-02-26 10:20', user: 'Mike Davis', action: 'Vendor Screening', details: 'Medium risk match identified' },
]

const MOCK_MONTHLY_VOLUME = [
  { month: 'Nov', volume: 12, target: 15 },
  { month: 'Dec', volume: 18, target: 15 },
  { month: 'Jan', volume: 24, target: 20 },
  { month: 'Feb', volume: 19, target: 25 },
  { month: 'Mar', volume: 15, target: 20 },
  { month: 'Apr', volume: 11, target: 15 },
]

const MOCK_VENDOR_COMPARISON = [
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
  },
  {
    vendor: 'Bangkok Electronics',
    country: 'Thailand',
    costPerUnit: 11.80,
    baseCost: 59000,
    manufacturingMargin: 7.2,
    exportFee: 200,
    conveyance: 2000,
    freight: 4800,
    insurance: 1200,
    mpf: 590,
    hmf: 590,
    brokerage: 700,
    finalDelivery: 1400,
    otherFees: 400,
    totalDutyRate: 7.2,
    mfnDuty: 4.5,
    tariffCosts: [2800, 1900, 1400],
    totalDutyAmount: 5100,
    totalCost: 78680,
    isSelected: false
  },
  {
    vendor: 'Hanoi Industrial',
    country: 'Vietnam',
    costPerUnit: 13.20,
    baseCost: 66000,
    manufacturingMargin: 9.1,
    exportFee: 300,
    conveyance: 2800,
    freight: 5500,
    insurance: 1375,
    mpf: 660,
    hmf: 660,
    brokerage: 800,
    finalDelivery: 1600,
    otherFees: 550,
    totalDutyRate: 9.1,
    mfnDuty: 6.0,
    tariffCosts: [3200, 2200, 1600],
    totalDutyAmount: 5900,
    totalCost: 86745,
    isSelected: false
  },
  {
    vendor: 'Hamburg Supply',
    country: 'Germany',
    costPerUnit: 15.50,
    baseCost: 77500,
    manufacturingMargin: 12.0,
    exportFee: 400,
    conveyance: 3500,
    freight: 6000,
    insurance: 1500,
    mpf: 775,
    hmf: 775,
    brokerage: 950,
    finalDelivery: 2000,
    otherFees: 700,
    totalDutyRate: 0,
    mfnDuty: 0,
    tariffCosts: [0, 0, 0],
    totalDutyAmount: 0,
    totalCost: 93375,
    isSelected: false
  },
]

const MOCK_RECONCILIATION = [
  { item: 'Semiconductor Chip A1', declared: 5000, received: 4950, discrepancy: -50, status: 'Warning' },
  { item: 'Semiconductor Chip B2', declared: 3000, received: 3000, discrepancy: 0, status: 'Complete' },
  { item: 'Circuit Board Assembly', declared: 2000, received: 1800, discrepancy: -200, status: 'Action' },
]

const MOCK_VENDOR_PROBLEMS = [
  { month: 'Jan', issues: 3 },
  { month: 'Feb', issues: 5 },
  { month: 'Mar', issues: 2 },
  { month: 'Apr', issues: 4 },
  { month: 'May', issues: 1 },
  { month: 'Jun', issues: 3 },
]

const MOCK_AI_MESSAGES = {
  dashboard: [
    { type: 'ai', text: 'Good morning! You have 3 POs arriving this week. Shanghai Electronics is in transit and will need PGA filing.' },
    { type: 'user', text: 'Which PO needs attention first?' },
    { type: 'ai', text: 'PO-2024-001 has pending FDA prior notice. Target due date is March 15.' },
  ],
  po: [
    { type: 'ai', text: 'This PO needs HS classification for 2 items before entry can proceed.' },
    { type: 'user', text: 'Can you classify them?' },
    { type: 'ai', text: 'I can suggest codes: Circuit Board likely 8534.30.00 (89% confidence). Want me to apply?' },
  ],
  pga: [
    { type: 'ai', text: 'EPA requires TSCA certification for chemical components in this shipment.' },
    { type: 'user', text: 'How long does TSCA take?' },
    { type: 'ai', text: 'Typically 3-5 business days. Your ETA allows 8 days, so low risk.' },
  ],
  screening: [
    { type: 'ai', text: 'Shanghai Electronics has a medium-risk match (87% confidence) in screening database.' },
    { type: 'user', text: 'What should I do?' },
    { type: 'ai', text: 'I recommend filing an exception report. The match is likely false positive due to common name.' },
  ],
}

const QUICK_ACTIONS = {
  dashboard: [
    "What's blocking PO-2024-001?",
    "Show me pending actions",
    "Risk summary this week"
  ],
  po: [
    "What's the HS code for this?",
    "Start PGA filing",
    "Screen this vendor"
  ],
  pga: [
    "What's required for FDA?",
    "Fill PGA form",
    "File PGA now"
  ],
  screening: [
    "Review match details",
    "Release PO hold",
    "File exception"
  ],
}

// ==================== COMPONENTS ====================

const DashboardKPICard = ({ label, value, trend, icon: Icon, color = 'avalara' }) => {
  const isPositive = trend > 0
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className={`text-3xl font-bold text-${color}-700`}>{value}</p>
        </div>
        <Icon className={`w-8 h-8 text-${color}-700`} />
      </div>
      <div className="mt-4 flex items-center gap-1 text-sm">
        {isPositive ? (
          <TrendingUpIcon className="w-4 h-4 text-emerald-600" />
        ) : (
          <TrendingDownIcon className="w-4 h-4 text-red-600" />
        )}
        <span className={isPositive ? 'text-emerald-600' : 'text-red-600'}>
          {isPositive ? '+' : ''}{trend}% vs last week
        </span>
      </div>
    </div>
  )
}

const StatusBadge = ({ status }) => {
  const statusMap = {
    'Complete': 'status-complete',
    'On Track': 'status-ontrack',
    'Warning': 'status-warning',
    'Action': 'status-action',
    'Overdue': 'status-action',
    'Pending': 'status-warning',
    'In Review': 'status-warning',
    'Match Found': 'status-action',
    'Clear': 'status-ontrack',
    'In Transit': 'status-ontrack',
    'Shipped': 'status-ontrack',
    'Pending Entry': 'status-warning',
    'New': 'status-warning',
    'Planning': 'status-warning',
    'Documenting': 'status-ontrack',
  }
  return <span className={`status-badge ${statusMap[status] || 'status-warning'}`}>{status}</span>
}

const ConfidenceBadge = ({ confidence }) => {
  if (confidence >= 80) return <span className="status-badge confidence-high">{confidence}%</span>
  if (confidence >= 60) return <span className="status-badge confidence-medium">{confidence}%</span>
  return <span className="status-badge confidence-low">{confidence}%</span>
}

const RiskLevelBadge = ({ level }) => {
  const levelMap = {
    'Low': 'status-ontrack',
    'Medium': 'status-warning',
    'High': 'status-action',
  }
  return <span className={`status-badge ${levelMap[level]}`}>{level}</span>
}

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const bgColor = type === 'success' ? 'bg-emerald-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500'
  return (
    <div className={`${bgColor} text-white px-6 py-3 rounded-lg shadow-lg toast-enter fixed bottom-4 right-4 z-50`}>
      {message}
    </div>
  )
}

const Sidebar = ({ activeScreen, setActiveScreen, collapsed }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'po', label: 'Purchase Orders', icon: ShoppingCart },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'products', label: 'New Products', icon: Plus },
    { id: 'pga', label: 'PGA Compliance', icon: CheckSquare },
    { id: 'screening', label: 'Vendor Screening', icon: Users },
    { id: 'tariff', label: 'Tariff Modelling', icon: TrendingUp },
    { id: 'reconciliation', label: 'Reconciliation', icon: RotateCcw },
  ]

  return (
    <aside className={`bg-sidebar text-white transition-all duration-300 flex flex-col ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo */}
      <div className="p-4 border-b border-gray-700 flex items-center justify-center">
        <div className="w-10 h-10 bg-avalara-700 rounded-lg flex items-center justify-center font-bold text-white">
          TH
        </div>
        {!collapsed && <span className="ml-3 font-bold text-lg">TradeHub</span>}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 space-y-1 px-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveScreen(item.id)}
            className={`nav-item w-full justify-start ${activeScreen === item.id ? 'active' : ''}`}
            title={collapsed ? item.label : ''}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 space-y-2">
        <button className="nav-item w-full justify-start text-sm" title={collapsed ? "Help" : ""}>
          <HelpCircle className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Help</span>}
        </button>
        <button className="nav-item w-full justify-start text-sm" title={collapsed ? "Settings" : ""}>
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </button>
      </div>
    </aside>
  )
}

const AIPanel = ({ screen, collapsed: sidebarCollapsed, onClose }) => {
  const [messages, setMessages] = useState(MOCK_AI_MESSAGES[screen] || MOCK_AI_MESSAGES.dashboard)
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { type: 'user', text: input }])
    setInput('')
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        type: 'ai',
        text: 'I\'m processing your request. In a production system, I would connect to an AI service here.'
      }])
    }, 500)
  }

  return (
    <div className="bg-white border-l border-gray-200 flex flex-col h-screen w-96">
      {/* Header */}
      <div className="bg-avalara-700 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          <h3 className="font-semibold">TradeHub AI</h3>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-avalara-800 rounded">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`ai-message ${msg.type === 'ai' ? '' : 'flex-row-reverse'}`}>
            <div className={msg.type === 'ai' ? 'w-8 h-8 bg-avalara-700 rounded-full flex items-center justify-center text-white flex-shrink-0' : 'w-8 h-8 bg-gray-300 rounded-full flex-shrink-0'}>
              {msg.type === 'ai' ? '⚡' : 'U'}
            </div>
            <div className={msg.type === 'ai' ? 'ai-assistant' : 'ai-user'}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <p className="text-xs text-gray-500 mb-2 font-medium">Quick actions:</p>
        <div className="flex flex-wrap gap-2">
          {(QUICK_ACTIONS[screen] || QUICK_ACTIONS.dashboard).slice(0, 2).map((action, idx) => (
            <button
              key={idx}
              onClick={() => { setMessages([...messages, { type: 'user', text: action }]) }}
              className="text-xs bg-avalara-50 text-avalara-700 px-2 py-1 rounded hover:bg-avalara-100 transition-colors"
            >
              {action}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask TradeHub AI..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-avalara-700"
          />
          <button
            onClick={handleSend}
            className="btn-primary p-2"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

// ==================== SCREENS ====================

const DashboardScreen = ({ setActiveScreen }) => {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <DashboardKPICard
          label="Open POs"
          value={5}
          trend={20}
          icon={ShoppingCart}
        />
        <DashboardKPICard
          label="Pending Entries"
          value={3}
          trend={-15}
          icon={Clock}
        />
        <DashboardKPICard
          label="PGA Filings Due"
          value={2}
          trend={50}
          icon={AlertCircle}
          color="red"
        />
        <DashboardKPICard
          label="Screening Alerts"
          value={1}
          trend={0}
          icon={AlertTriangle}
        />
      </div>

      {/* AI Risk Summary Banner */}
      <div className="bg-gradient-to-r from-avalara-50 to-white border-l-4 border-avalara-700 p-6 rounded-lg">
        <div className="flex items-start gap-4">
          <Zap className="w-6 h-6 text-avalara-700 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Risk Summary</h3>
            <p className="text-gray-700">3 POs arriving this week need PGA filing. Shanghai Electronics (PO-2024-001) has pending FDA prior notice due March 15. Vendor XYZ screening match requires review.</p>
            <button className="mt-3 text-avalara-700 font-medium text-sm hover:underline">View Details →</button>
          </div>
        </div>
      </div>

      {/* Import Pipeline */}
      <div className="card">
        <h3 className="card-title">Import Pipeline Status</h3>
        <div className="flex items-center justify-between mt-8">
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-gray-900 mb-2">21</div>
            <p className="text-sm text-gray-500">Pre-Entry</p>
          </div>
          <ChevronRight className="w-8 h-8 text-gray-300" />
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-avalara-700 mb-2">8</div>
            <p className="text-sm text-gray-500">Entry</p>
          </div>
          <ChevronRight className="w-8 h-8 text-gray-300" />
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-gray-900 mb-2">3</div>
            <p className="text-sm text-gray-500">Post-Entry</p>
          </div>
        </div>
      </div>

      {/* Monthly Volume Chart */}
      <div className="card">
        <h3 className="card-title">Monthly Import Volume</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={MOCK_MONTHLY_VOLUME}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="volume" fill="#0C8B6E" name="Actual Volume" />
            <Bar dataKey="target" fill="#e5e7eb" name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Exception Table */}
      <div className="card">
        <h3 className="card-title">Top Items Needing Attention</h3>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Item</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">PO</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Issue</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Priority</th>
              </tr>
            </thead>
            <tbody className="table-striped">
              <tr className="cursor-pointer hover:bg-gray-100">
                <td className="py-3 px-4">Semiconductor Chip B2</td>
                <td className="py-3 px-4">PO-2024-001</td>
                <td className="py-3 px-4">
                  <span className="status-badge status-action">PGA Pending</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 text-red-600 font-medium">
                    <AlertCircle className="w-4 h-4" /> High
                  </div>
                </td>
              </tr>
              <tr className="cursor-pointer">
                <td className="py-3 px-4">Circuit Board Assembly</td>
                <td className="py-3 px-4">PO-2024-001</td>
                <td className="py-3 px-4">
                  <span className="status-badge status-warning">Unclassified</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 text-amber-600 font-medium">
                    <AlertTriangle className="w-4 h-4" /> Medium
                  </div>
                </td>
              </tr>
              <tr className="cursor-pointer">
                <td className="py-3 px-4">Shanghai Electronics Ltd</td>
                <td className="py-3 px-4">PO-2024-001</td>
                <td className="py-3 px-4">
                  <span className="status-badge status-action">Screening Match</span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 text-red-600 font-medium">
                    <AlertCircle className="w-4 h-4" /> High
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const PurchaseOrderScreen = ({ setActiveScreen, setDetailedPO, setPOPlanningDetail }) => {
  const [newPoNotification, setNewPoNotification] = useState(true)

  return (
    <div className="space-y-6">
      {/* New PO Notification */}
      {newPoNotification && (
        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Check className="w-5 h-5 text-emerald-600" />
            <p className="text-emerald-700 font-medium">New PO detected: PO-2024-005 from Hamburg Industrial</p>
          </div>
          <button
            onClick={() => setNewPoNotification(false)}
            className="text-emerald-600 hover:text-emerald-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* PO List */}
      <div className="card">
        <h3 className="card-title">Purchase Orders</h3>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">PO Number</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Vendor</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Country</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">ETA</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Value</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="table-striped">
              {MOCK_PURCHASE_ORDERS.map((po) => (
                <tr
                  key={po.id}
                  onClick={() => setPOPlanningDetail(po)}
                  className="cursor-pointer"
                >
                  <td className="py-3 px-4 font-medium text-avalara-700">{po.id}</td>
                  <td className="py-3 px-4">{po.vendor}</td>
                  <td className="py-3 px-4">{po.country}</td>
                  <td className="py-3 px-4">{po.date}</td>
                  <td className="py-3 px-4">{po.eta}</td>
                  <td className="py-3 px-4">${po.totalValue.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={po.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

const POPlanningScreen = ({ po, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview')
  const classifiedItems = po.lineItems.filter((item) => item.status === 'Classified').length
  const pgaComplete = po.lineItems.every((item) => item.pgaStatus === 'Complete' || item.pgaStatus === 'N/A')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <button
            onClick={onBack}
            className="text-avalara-700 font-medium flex items-center gap-1 mb-4 hover:underline"
          >
            ← Back to POs
          </button>
          <h2 className="text-2xl font-bold text-gray-900">{po.id}</h2>
          <p className="text-gray-500 mt-1">{po.vendor} • {po.country}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500 mb-1">Total Value</p>
          <p className="text-2xl font-bold text-gray-900">${po.totalValue.toLocaleString()}</p>
        </div>
      </div>

      {/* PO Details */}
      <div className="grid grid-cols-4 gap-4">
        <div className="card">
          <p className="text-xs text-gray-500 mb-1">Date</p>
          <p className="font-semibold text-gray-900">{po.date}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 mb-1">ETA</p>
          <p className="font-semibold text-gray-900">{po.eta}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 mb-1">Incoterm</p>
          <p className="font-semibold text-gray-900">{po.incoterm}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 mb-1">Status</p>
          <StatusBadge status={po.status} />
        </div>
      </div>

      {/* Readiness Tiles */}
      <div className="grid grid-cols-3 gap-4">
        <div className={`readiness-tile ${classifiedItems === po.lineItems.length ? 'complete' : 'pending'}`}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">HS Classification</p>
              <p className="text-xs text-gray-500">{classifiedItems} of {po.lineItems.length} items</p>
            </div>
            {classifiedItems === po.lineItems.length ? (
              <Check className="w-5 h-5 text-emerald-600" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600" />
            )}
          </div>
          {classifiedItems === po.lineItems.length ? (
            <p className="text-sm text-gray-700">All items classified</p>
          ) : (
            <button className="text-sm text-red-600 font-medium hover:underline">Classify Now</button>
          )}
        </div>

        <div className={`readiness-tile ${pgaComplete ? 'complete' : 'pending'}`}>
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">PGA Status</p>
              <p className="text-xs text-gray-500">FDA, EPA screening</p>
            </div>
            {pgaComplete ? (
              <Check className="w-5 h-5 text-emerald-600" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600" />
            )}
          </div>
          {pgaComplete ? (
            <p className="text-sm text-gray-700">All agencies filed</p>
          ) : (
            <button className="text-sm text-red-600 font-medium hover:underline">File PGA</button>
          )}
        </div>

        <div className="readiness-tile complete">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Vendor Screening</p>
              <p className="text-xs text-gray-500">Screening status</p>
            </div>
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-sm text-gray-700">
            <span className="font-medium">Match Found (87%)</span> - Review required
          </p>
        </div>
      </div>

      {/* Line Items */}
      <div className="card">
        <h3 className="card-title">Line Items</h3>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Part Number</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Quantity</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">HS Code</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">PGA</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="table-striped">
              {po.lineItems.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 px-4 font-medium">{item.part}</td>
                  <td className="py-3 px-4">{item.description}</td>
                  <td className="py-3 px-4">{item.qty} {item.unit}</td>
                  <td className="py-3 px-4">
                    {item.hsCode ? (
                      <span className="font-mono text-emerald-600">{item.hsCode}</span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={item.pgaStatus === 'N/A' ? 'Complete' : item.pgaStatus} />
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multi-Shipment Allocation */}
      <div className="card">
        <h3 className="card-title">Shipment Allocation</h3>
        <div className="space-y-4 mt-4">
          {MOCK_SHIPMENTS.filter((s) => s.poId === po.id).map((shipment) => (
            <div key={shipment.id}>
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-gray-900">{shipment.id}</p>
                <span className="text-sm text-gray-500">
                  {shipment.shipped} / {shipment.ordered} shipped ({shipment.remaining} pending)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-avalara-700 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(shipment.shipped / shipment.ordered) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">ETA: {shipment.eta}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Timeline */}
      <div className="card">
        <h3 className="card-title">Audit Timeline</h3>
        <div className="space-y-3 mt-4">
          {MOCK_AUDIT_LOG.map((entry, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="w-20 flex-shrink-0">
                <p className="text-xs text-gray-500 font-mono">{entry.timestamp}</p>
              </div>
              <div className="flex-1 pb-3 border-l-2 border-gray-200 pl-4">
                <p className="font-medium text-gray-900">{entry.action}</p>
                <p className="text-sm text-gray-600">{entry.details}</p>
                <p className="text-xs text-gray-400 mt-1">by {entry.user}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const DocumentsScreen = () => {
  const [expandedPO, setExpandedPO] = useState(null)

  const statusColorMap = {
    'Complete': '#1F2937',
    'On Track': '#10b981',
    'Warning': '#f59e0b',
    'Overdue': '#ef4444',
  }

  return (
    <div className="space-y-6">
      {/* Documents Dashboard */}
      <div className="card">
        <h3 className="card-title">Document Status Dashboard</h3>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">PO</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Vendor</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">ETA</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Entry #</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Doc Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody className="table-striped">
              {MOCK_PURCHASE_ORDERS.map((po) => {
                const docs = MOCK_DOCUMENTS.filter((d) => d.poId === po.id)
                const statusCounts = {
                  'Complete': docs.filter((d) => d.status === 'Complete').length,
                  'On Track': docs.filter((d) => d.status === 'On Track').length,
                  'Warning': docs.filter((d) => d.status === 'Warning').length,
                  'Overdue': docs.filter((d) => d.status === 'Overdue').length,
                }
                const allComplete = statusCounts.Complete === docs.length && docs.length > 0

                return (
                  <React.Fragment key={po.id}>
                    <tr
                      onClick={() => setExpandedPO(expandedPO === po.id ? null : po.id)}
                      className="cursor-pointer"
                    >
                      <td className="py-3 px-4 font-medium text-avalara-700">{po.id}</td>
                      <td className="py-3 px-4">{po.vendor.split(' ').slice(0, 2).join(' ')}</td>
                      <td className="py-3 px-4">{po.eta}</td>
                      <td className="py-3 px-4 text-gray-400">—</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          {allComplete && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#1F2937' }} title="Complete" />}
                          {statusCounts['On Track'] > 0 && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10b981' }} title="On Track" />}
                          {statusCounts['Warning'] > 0 && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#f59e0b' }} title="Warning" />}
                          {statusCounts['Overdue'] > 0 && <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ef4444' }} title="Overdue" />}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-avalara-700 hover:text-avalara-800 font-medium text-sm">
                          View →
                        </button>
                      </td>
                    </tr>
                    {expandedPO === po.id && (
                      <tr className="bg-gray-50">
                        <td colSpan="6" className="py-4 px-4">
                          <div className="space-y-3">
                            {docs.map((doc) => (
                              <div key={doc.id} className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
                                <div>
                                  <p className="font-medium text-gray-900">{doc.type}</p>
                                  <p className="text-xs text-gray-500">Required by {doc.eta}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                  <StatusBadge status={doc.status} />
                                  {doc.status === 'Complete' ? (
                                    <Download className="w-4 h-4 text-gray-400 cursor-pointer" />
                                  ) : (
                                    <Upload className="w-4 h-4 text-avalara-700 cursor-pointer" />
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-4 gap-4">
        {['Complete', 'On Track', 'Warning', 'Overdue'].map((status) => (
          <div key={status} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: statusColorMap[status] }}
            />
            <span className="text-sm text-gray-700">{status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const NewProductsScreen = ({ setToast }) => {
  const unclassifiedItems = MOCK_PURCHASE_ORDERS.flatMap((po) =>
    po.lineItems.filter((item) => item.status === 'Unclassified')
  )

  const [selectedItem, setSelectedItem] = useState(unclassifiedItems[0])
  const [expandedReasoning, setExpandedReasoning] = useState(false)

  const suggestions = [
    { code: '8534.30.00', confidence: 89, description: 'Printed circuits assemblies' },
    { code: '8544.30.10', confidence: 72, description: 'Electrical conductor wires' },
    { code: '8517.62.00', confidence: 45, description: 'Electrical circuit switch apparatus' },
  ]

  return (
    <div className="space-y-6">
      {/* Unclassified Queue */}
      <div className="card">
        <h3 className="card-title">Classification Queue</h3>
        <div className="space-y-2 mt-4">
          {unclassifiedItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedItem?.id === item.id
                  ? 'border-avalara-700 bg-avalara-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{item.part}</p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700">{item.qty} units</p>
                  <span className="status-badge status-action">Unclassified</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* AI Classification Panel */}
      {selectedItem && (
        <div className="card border-2 border-avalara-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="card-title">AI Classification Suggestions</h3>
            <Sparkles className="w-5 h-5 text-avalara-700" />
          </div>

          <div className="space-y-4">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.code}
                className="border-2 border-gray-200 rounded-lg p-4 hover:border-avalara-700 cursor-pointer transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-mono font-bold text-gray-900">{suggestion.code}</p>
                    <p className="text-sm text-gray-600">{suggestion.description}</p>
                  </div>
                  <ConfidenceBadge confidence={suggestion.confidence} />
                </div>
              </div>
            ))}
          </div>

          {/* Reasoning */}
          <button
            onClick={() => setExpandedReasoning(!expandedReasoning)}
            className="mt-6 w-full text-left flex items-center gap-2 font-medium text-avalara-700 hover:underline"
          >
            <ChevronDown
              className={`w-5 h-5 transition-transform ${expandedReasoning ? 'rotate-180' : ''}`}
            />
            Why these suggestions?
          </button>
          {expandedReasoning && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-700">
              <p>Based on the product description "Circuit Board Assembly" and related terms:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Primary suggestion uses HTS classification for PCB assemblies (8534.30.00)</li>
                <li>Secondary match detects conductor elements (8544.30.10)</li>
                <li>Tertiary match considers electrical switching components (8517.62.00)</li>
              </ul>
            </div>
          )}

          {/* Action */}
          <button
            onClick={() => {
              setToast('Classification accepted for ' + selectedItem.part)
              const nextItem = unclassifiedItems.find((item) => item.id !== selectedItem.id)
              if (nextItem) setSelectedItem(nextItem)
            }}
            className="btn-primary mt-6 w-full"
          >
            Accept Classification
          </button>
        </div>
      )}
    </div>
  )
}

const PGAScreen = ({ setToast }) => {
  const [selectedTab, setSelectedTab] = useState('all')
  const agencies = ['FDA', 'EPA', 'USDA', 'CPSC']

  const getFilledColor = (isAutoFilled) => isAutoFilled ? 'bg-avalara-100' : 'bg-white'

  return (
    <div className="space-y-6">
      {/* Agency Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setSelectedTab('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selectedTab === 'all'
              ? 'bg-avalara-700 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Agencies
        </button>
        {agencies.map((agency) => (
          <button
            key={agency}
            onClick={() => setSelectedTab(agency)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedTab === agency
                ? 'bg-avalara-700 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {agency}
          </button>
        ))}
      </div>

      {/* PGA Entry Table */}
      <div className="card">
        <h3 className="card-title">Regulatory Filings</h3>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Agency</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Type</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">PO</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Due Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody className="table-striped">
              {MOCK_PGA_SCENARIOS.filter((s) => selectedTab === 'all' || s.agency === selectedTab).map((scenario) => (
                <tr key={scenario.id}>
                  <td className="py-3 px-4 font-medium">{scenario.agency}</td>
                  <td className="py-3 px-4">{scenario.type}</td>
                  <td className="py-3 px-4 text-avalara-700">{scenario.poId}</td>
                  <td className="py-3 px-4">{scenario.dueDate}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={scenario.status} />
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-avalara-700 hover:text-avalara-800 font-medium text-sm">
                      Edit →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Example */}
      {MOCK_PGA_SCENARIOS[0] && (
        <div className="card">
          <h3 className="card-title">FDA Prior Notice Form</h3>
          <div className="space-y-4 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Name
              </label>
              <input
                type="text"
                value={MOCK_PGA_SCENARIOS[0].fields.productName}
                readOnly
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 ${getFilledColor(true)}`}
              />
              <p className="text-xs text-gray-500 mt-1">Auto-filled</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                HS Code
              </label>
              <input
                type="text"
                value={MOCK_PGA_SCENARIOS[0].fields.productCode}
                readOnly
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 ${getFilledColor(true)}`}
              />
              <p className="text-xs text-gray-500 mt-1">Auto-filled</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Manufacturer
              </label>
              <input
                type="text"
                value={MOCK_PGA_SCENARIOS[0].fields.manufacturer}
                readOnly
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 ${getFilledColor(true)}`}
              />
              <p className="text-xs text-gray-500 mt-1">Auto-filled</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity (required)
              </label>
              <input
                type="number"
                placeholder="Enter quantity"
                className={`w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 bg-white`}
              />
            </div>
            <button
              onClick={() => setToast('PGA filing submitted for FDA')}
              className="btn-primary w-full"
            >
              File PGA Submission
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const ScreeningScreen = ({ setToast }) => {
  const [searchText, setSearchText] = useState('')
  const [selectedResult, setSelectedResult] = useState(MOCK_VENDOR_SCREENING[0])

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="card">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search vendor name..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-avalara-700"
            />
          </div>
          <button className="btn-primary">Screen Vendor</button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {MOCK_VENDOR_SCREENING.map((result) => (
          <div
            key={result.id}
            onClick={() => setSelectedResult(result)}
            className={`card cursor-pointer border-2 transition-all ${
              selectedResult?.id === result.id
                ? 'border-avalara-700 bg-avalara-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{result.vendor}</h4>
                <p className="text-sm text-gray-600">{result.country}</p>
              </div>
              <RiskLevelBadge level={result.riskLevel} />
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={result.status} />
              {result.status === 'Match Found' && (
                <ConfidenceBadge confidence={result.confidence} />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Detail Panel */}
      {selectedResult && (
        <div className="card border-2 border-avalara-700">
          <h3 className="card-title">Screening Detail</h3>

          <div className="mt-6 space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-2">Match Reason:</p>
              <p className="text-gray-900">{selectedResult.reason}</p>
            </div>

            {selectedResult.status === 'Match Found' && (
              <>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900 mb-1">Review Required</p>
                      <p className="text-sm text-amber-800">
                        This match has been flagged. Please review the details and determine if this is a genuine compliance risk or a false positive.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    PO Hold Status
                  </label>
                  <div className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-red-600" />
                    <span className="text-sm font-medium text-gray-900">
                      PO {selectedResult.poIds[0]} is on hold
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 btn-secondary">Review Details</button>
                  <button
                    onClick={() => setToast('Exception filed for vendor match')}
                    className="flex-1 btn-primary"
                  >
                    File Exception
                  </button>
                </div>
              </>
            )}

            {selectedResult.status === 'Clear' && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-900 mb-1">Screening Passed</p>
                    <p className="text-sm text-emerald-800">
                      This vendor has passed all screening checks. POs can proceed normally.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const TariffScreen = () => {
  const [selectedVendorIndex, setSelectedVendorIndex] = useState(0)
  const selectedVendor = MOCK_VENDOR_COMPARISON[selectedVendorIndex]

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="card">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Comparison Parameters</h3>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Product</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>Semiconductor (5000 units)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Incoterm</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>CIF</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Quantity</label>
            <input type="number" defaultValue="5000" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
          </div>
          <div className="flex items-end gap-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-sm text-gray-700">Preferential rates</span>
            </label>
          </div>
        </div>
      </div>

      {/* Vendor Selection */}
      <div className="flex gap-2 mb-4">
        {MOCK_VENDOR_COMPARISON.map((vendor, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedVendorIndex(idx)}
            className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              selectedVendorIndex === idx
                ? 'bg-avalara-700 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {vendor.vendor.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Comparison Table */}
      <div className="card overflow-x-auto">
        <h3 className="card-title mb-4">Landed Cost Analysis</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700 sticky left-0 bg-white">Component</th>
              {MOCK_VENDOR_COMPARISON.map((vendor, idx) => (
                <th
                  key={idx}
                  className={`text-right py-3 px-4 font-semibold ${
                    selectedVendorIndex === idx ? 'bg-emerald-50 text-emerald-900' : 'text-gray-700'
                  }`}
                >
                  {vendor.vendor.split(' ')[0]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="table-striped">
            {[
              { label: 'Cost per Unit', key: 'costPerUnit', format: (v) => '$' + v.toFixed(2) },
              { label: 'Total Cost', key: 'totalCost', format: (v) => '$' + v.toLocaleString() },
              { label: 'Manufacturing', key: 'manufacturingMargin', format: (v) => v.toFixed(1) + '%' },
              { label: 'Export Fee', key: 'exportFee', format: (v) => '$' + v },
              { label: 'Conveyance', key: 'conveyance', format: (v) => '$' + v },
              { label: 'Freight', key: 'freight', format: (v) => '$' + v },
              { label: 'Insurance', key: 'insurance', format: (v) => '$' + v },
              { label: 'Merchandise Processing Fee', key: 'mpf', format: (v) => '$' + v },
              { label: 'Harbor Maintenance Fee', key: 'hmf', format: (v) => '$' + v },
              { label: 'Customs Brokerage', key: 'brokerage', format: (v) => '$' + v },
              { label: 'Final Delivery', key: 'finalDelivery', format: (v) => '$' + v },
              { label: 'Other Fees', key: 'otherFees', format: (v) => '$' + v },
              { label: 'Total Duty Rate', key: 'totalDutyRate', format: (v) => v.toFixed(1) + '%' },
              { label: 'MFN Duty', key: 'mfnDuty', format: (v) => v.toFixed(1) + '%' },
              { label: 'Total Duty Amount', key: 'totalDutyAmount', format: (v) => '$' + v.toLocaleString() },
              { label: 'TOTAL COST (USD)', key: 'totalCost', format: (v) => '$' + v.toLocaleString(), isBold: true },
            ].map((row, idx) => (
              <tr key={idx}>
                <td className={`py-3 px-4 font-medium text-gray-900 sticky left-0 bg-gray-50 ${row.isBold ? 'font-bold text-lg' : ''}`}>
                  {row.label}
                </td>
                {MOCK_VENDOR_COMPARISON.map((vendor, vIdx) => (
                  <td
                    key={vIdx}
                    className={`text-right py-3 px-4 ${
                      selectedVendorIndex === vIdx ? 'bg-emerald-50' : ''
                    } ${row.isBold ? 'font-bold text-gray-900' : 'text-gray-700'}`}
                  >
                    {row.format(vendor[row.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Recommendation */}
      <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-lg">
        <div className="flex items-start gap-4">
          <Sparkles className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-emerald-900 mb-2">Recommended Vendor</h3>
            <p className="text-emerald-800 mb-3">
              <span className="font-bold">{selectedVendor.vendor}</span> offers the best landed cost at{' '}
              <span className="font-bold">${selectedVendor.totalCost.toLocaleString()}</span>
            </p>
            <div className="flex gap-2">
              <button className="btn-primary text-sm">Approve Selection</button>
              <button className="btn-secondary text-sm">View Alternatives</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ReconciliationScreen = ({ setToast }) => {
  return (
    <div className="space-y-6">
      {/* Discrepancy Table */}
      <div className="card">
        <h3 className="card-title">Declared vs. Received</h3>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Item</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Declared</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Received</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Discrepancy</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="table-striped">
              {MOCK_RECONCILIATION.map((row, idx) => (
                <tr
                  key={idx}
                  className={row.discrepancy !== 0 ? 'bg-amber-50' : ''}
                >
                  <td className="py-3 px-4 font-medium">{row.item}</td>
                  <td className="text-center py-3 px-4 text-gray-700">{row.declared}</td>
                  <td className="text-center py-3 px-4 text-gray-700">{row.received}</td>
                  <td className={`text-center py-3 px-4 font-semibold ${row.discrepancy < 0 ? 'text-red-600' : 'text-gray-700'}`}>
                    {row.discrepancy < 0 ? row.discrepancy : '+' + row.discrepancy}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PSC Recommendation */}
      <div className="card border-2 border-amber-200 bg-amber-50">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="font-semibold text-amber-900 mb-2">Post-Shipment Correction (PSC) Recommended</h3>
            <p className="text-sm text-amber-800 mb-4">
              Quantity discrepancies detected on 2 line items. Filing a PSC with CBP is recommended to reconcile the differences and avoid penalties.
            </p>
            <button
              onClick={() => setToast('PSC filed with CBP')}
              className="btn-primary text-sm"
            >
              File PSC
            </button>
          </div>
        </div>
      </div>

      {/* Monthly Problems Chart */}
      <div className="card">
        <h3 className="card-title">Vendor Problem Frequency</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={MOCK_VENDOR_PROBLEMS}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="issues" fill="#ef4444" name="Issues" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ==================== MAIN APP ====================

export default function App() {
  const [activeScreen, setActiveScreen] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showAI, setShowAI] = useState(false)
  const [toast, setToastState] = useState(null)
  const [poPlanningDetail, setPOPlanningDetail] = useState(null)

  const setToast = (message) => {
    setToastState({ message, type: 'success' })
  }

  const screens = {
    dashboard: DashboardScreen,
    po: PurchaseOrderScreen,
    documents: DocumentsScreen,
    products: NewProductsScreen,
    pga: PGAScreen,
    screening: ScreeningScreen,
    tariff: TariffScreen,
    reconciliation: ReconciliationScreen,
  }

  const CurrentScreen = poPlanningDetail ? null : screens[activeScreen]

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        collapsed={sidebarCollapsed}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              {sidebarCollapsed ? <Menu className="w-6 h-6" /> : <X className="w-6 h-6" />}
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              {poPlanningDetail
                ? 'Purchase Order Details'
                : Object.keys(screens).find((key) => key === activeScreen)
                    ? screens[activeScreen].name || 'TradeHub'
                    : 'TradeHub'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowAI(!showAI)}
              className="flex items-center gap-2 px-4 py-2 bg-avalara-700 text-white rounded-lg hover:bg-avalara-800 transition-colors"
            >
              <Sparkles className="w-5 h-5" />
              Ask AI
            </button>
            <button className="p-2 hover:bg-gray-100 rounded" title="Help">
              <HelpCircle className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-8">
            {poPlanningDetail ? (
              <POPlanningScreen
                po={poPlanningDetail}
                onBack={() => setPOPlanningDetail(null)}
              />
            ) : (
              <CurrentScreen
                setActiveScreen={setActiveScreen}
                setDetailedPO={setPOPlanningDetail}
                setPOPlanningDetail={setPOPlanningDetail}
                setToast={setToast}
              />
            )}
          </div>
        </div>
      </main>

      {/* AI Panel */}
      {showAI && (
        <AIPanel
          screen={activeScreen}
          collapsed={sidebarCollapsed}
          onClose={() => setShowAI(false)}
        />
      )}

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToastState(null)}
        />
      )}
    </div>
  )
}
