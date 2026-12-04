// ── KPIs ──────────────────────────────────────────────────────────
export const kpiData = [
  { label: "Countries Covered", value: "194", change: "+2", icon: "Globe" },
  { label: "Companies Indexed", value: "2.4M", change: "+12.3K", icon: "Building2" },
  { label: "Buyers Discovered", value: "847K", change: "+5.2K", icon: "Users" },
  { label: "Suppliers Identified", value: "312K", change: "+1.8K", icon: "Truck" },
  { label: "Markets Analyzed", value: "1,240", change: "+18", icon: "TrendingUp" },
  { label: "Opportunities", value: "24.7K", change: "+342", icon: "Lightbulb" },
  { label: "Active Monitoring", value: "8,920", change: "+127", icon: "Activity" },
  { label: "AI Reports", value: "14.2K", change: "+89", icon: "FileText" },
];

// ── Charts ────────────────────────────────────────────────────────
export const marketActivityData = [
  { month: "Jan", africa: 42, europe: 78, asia: 95, americas: 65 },
  { month: "Feb", africa: 48, europe: 82, asia: 88, americas: 70 },
  { month: "Mar", africa: 55, europe: 75, asia: 102, americas: 68 },
  { month: "Apr", africa: 62, europe: 90, asia: 98, americas: 75 },
  { month: "May", africa: 70, europe: 85, asia: 110, americas: 80 },
  { month: "Jun", africa: 78, europe: 92, asia: 115, americas: 88 },
  { month: "Jul", africa: 85, europe: 88, asia: 108, americas: 92 },
  { month: "Aug", africa: 90, europe: 95, asia: 120, americas: 95 },
  { month: "Sep", africa: 82, europe: 100, asia: 118, americas: 90 },
  { month: "Oct", africa: 95, europe: 105, asia: 125, americas: 98 },
  { month: "Nov", africa: 102, europe: 110, asia: 130, americas: 105 },
  { month: "Dec", africa: 112, europe: 118, asia: 138, americas: 110 },
];

export const tradeFlowData = [
  { name: "Africa", value: 28, color: "#10B981" },
  { name: "Asia", value: 35, color: "#3B82F6" },
  { name: "Europe", value: 22, color: "#8B5CF6" },
  { name: "Americas", value: 10, color: "#F59E0B" },
  { name: "Middle East", value: 5, color: "#06B6D4" },
];

// ── Opportunities ─────────────────────────────────────────────────
export const opportunitiesData = [
  { company: "Sahel Agricultural Corp", country: "Mali", sector: "Agriculture", type: "Export Opportunity", score: 94, confidence: "High", updated: "2h ago" },
  { company: "Lagos Tech Hub", country: "Nigeria", sector: "Technology", type: "Partnership", score: 89, confidence: "High", updated: "4h ago" },
  { company: "East Africa Logistics", country: "Kenya", sector: "Logistics", type: "Distribution", score: 87, confidence: "Medium", updated: "6h ago" },
  { company: "Cairo Trade Group", country: "Egypt", sector: "Manufacturing", type: "Import Buyer", score: 85, confidence: "High", updated: "8h ago" },
  { company: "Dakar Marine Foods", country: "Senegal", sector: "Food & Beverage", type: "Supplier", score: 83, confidence: "Medium", updated: "12h ago" },
  { company: "Johannesburg Minerals", country: "South Africa", sector: "Mining", type: "Export Buyer", score: 81, confidence: "High", updated: "1d ago" },
];

// ── AI Insights ───────────────────────────────────────────────────
export const aiInsights = [
  { type: "opportunity", text: "Strong import demand in West Africa for processed food products — 847 potential buyers identified.", time: "12 min ago", confidence: 92 },
  { type: "trend", text: "E-commerce growth in East Africa accelerating: +34% YoY across Kenya, Tanzania, Uganda.", time: "28 min ago", confidence: 88 },
  { type: "risk", text: "Currency volatility alert: Nigerian Naira fluctuations may impact USD-denominated contracts.", time: "1h ago", confidence: 85 },
  { type: "opportunity", text: "AfCFTA corridor: 12 high-value product categories with zero-tariff expansion potential.", time: "2h ago", confidence: 90 },
  { type: "trend", text: "Renewable energy: 23 African governments issued new RFPs this week. Total value: $2.4B.", time: "3h ago", confidence: 94 },
];

// ── Activity Feed ─────────────────────────────────────────────────
export const activityFeed = [
  { action: "Search", target: "Coffee exporters in Ethiopia", time: "2 min ago", type: "search" },
  { action: "Alert triggered", target: "New buyers in Nigeria — Textiles sector", time: "15 min ago", type: "alert" },
  { action: "Report generated", target: "West Africa Market Analysis Q4 2026", time: "1h ago", type: "report" },
  { action: "AI Agent completed", target: "Buyer Finder — Morocco — 234 results", time: "2h ago", type: "agent" },
  { action: "Competitor added", target: "Olam International — monitoring enabled", time: "3h ago", type: "monitor" },
  { action: "Trade data updated", target: "AfCFTA import/export statistics", time: "4h ago", type: "data" },
];

// ── Countries ─────────────────────────────────────────────────────
export const africanCountries = [
  { name: "Nigeria", code: "NG", flag: "🇳🇬", capital: "Abuja", currency: "NGN", region: "West Africa", gdp: "$477B", exports: ["Crude Oil", "Cocoa", "Rubber"], imports: ["Machinery", "Chemicals", "Transport"], sectors: ["Oil & Gas", "Technology", "Agriculture"], partners: ["China", "India", "USA"], opportunities: 2847 },
  { name: "South Africa", code: "ZA", flag: "🇿🇦", capital: "Pretoria", currency: "ZAR", region: "Southern Africa", gdp: "$419B", exports: ["Gold", "Diamonds", "Platinum"], imports: ["Machinery", "Oil", "Electronics"], sectors: ["Mining", "Finance", "Manufacturing"], partners: ["China", "Germany", "UK"], opportunities: 1923 },
  { name: "Egypt", code: "EG", flag: "🇪🇬", capital: "Cairo", currency: "EGP", region: "North Africa", gdp: "$396B", exports: ["Oil", "Gas", "Textiles"], imports: ["Oil", "Electronics", "Machinery"], sectors: ["Tourism", "Manufacturing", "Agriculture"], partners: ["China", "USA", "Germany"], opportunities: 1654 },
  { name: "Morocco", code: "MA", flag: "🇲🇦", capital: "Rabat", currency: "MAD", region: "North Africa", gdp: "$134B", exports: ["Phosphates", "Clothing", "Electronics"], imports: ["Oil", "Machinery", "Electronics"], sectors: ["Manufacturing", "Tourism", "Agriculture"], partners: ["Spain", "France", "India"], opportunities: 1123 },
  { name: "Ethiopia", code: "ET", flag: "🇪🇹", capital: "Addis Ababa", currency: "ETB", region: "East Africa", gdp: "$111B", exports: ["Coffee", "Oilseeds", "Pulses"], imports: ["Capital Goods", "Fuel", "Food"], sectors: ["Agriculture", "Manufacturing", "Services"], partners: ["China", "Saudi Arabia", "India"], opportunities: 1245 },
  { name: "Kenya", code: "KE", flag: "🇰🇪", capital: "Nairobi", currency: "KES", region: "East Africa", gdp: "$99B", exports: ["Tea", "Coffee", "Cut Flowers"], imports: ["Oil", "Machinery", "Electronics"], sectors: ["Finance", "Technology", "Agriculture"], partners: ["Uganda", "USA", "Netherlands"], opportunities: 987 },
  { name: "Ghana", code: "GH", flag: "🇬🇭", capital: "Accra", currency: "GHS", region: "West Africa", gdp: "$75B", exports: ["Gold", "Cocoa", "Oil"], imports: ["Oil", "Machinery", "Food"], sectors: ["Mining", "Agriculture", "Energy"], partners: ["India", "China", "Switzerland"], opportunities: 876 },
  { name: "Tanzania", code: "TZ", flag: "🇹🇿", capital: "Dodoma", currency: "TZS", region: "East Africa", gdp: "$67B", exports: ["Gold", "Coffee", "Cashews"], imports: ["Oil", "Machinery", "Transport"], sectors: ["Agriculture", "Tourism", "Mining"], partners: ["India", "China", "Kenya"], opportunities: 654 },
  { name: "Côte d'Ivoire", code: "CI", flag: "🇨🇮", capital: "Yamoussoukro", currency: "XOF", region: "West Africa", gdp: "$70B", exports: ["Cocoa", "Coffee", "Cashews"], imports: ["Fuel", "Capital Goods", "Food"], sectors: ["Agriculture", "Mining", "Manufacturing"], partners: ["Netherlands", "USA", "France"], opportunities: 765 },
  { name: "Angola", code: "AO", flag: "🇦🇴", capital: "Luanda", currency: "AOA", region: "Central Africa", gdp: "$75B", exports: ["Crude Oil", "Diamonds", "Coffee"], imports: ["Machinery", "Food", "Transport"], sectors: ["Oil & Gas", "Mining", "Agriculture"], partners: ["China", "India", "USA"], opportunities: 678 },
  { name: "DR Congo", code: "CD", flag: "🇨🇩", capital: "Kinshasa", currency: "CDF", region: "Central Africa", gdp: "$65B", exports: ["Cobalt", "Copper", "Gold"], imports: ["Machinery", "Food", "Oil"], sectors: ["Mining", "Agriculture", "Energy"], partners: ["China", "Belgium", "Finland"], opportunities: 543 },
  { name: "Senegal", code: "SN", flag: "🇸🇳", capital: "Dakar", currency: "XOF", region: "West Africa", gdp: "$27B", exports: ["Fish", "Groundnuts", "Phosphates"], imports: ["Oil", "Food", "Machinery"], sectors: ["Fishing", "Agriculture", "Mining"], partners: ["France", "China", "India"], opportunities: 432 },
  { name: "Cameroon", code: "CM", flag: "🇨🇲", capital: "Yaoundé", currency: "XAF", region: "Central Africa", gdp: "$44B", exports: ["Crude Oil", "Cocoa", "Timber"], imports: ["Machinery", "Food", "Oil"], sectors: ["Oil", "Agriculture", "Manufacturing"], partners: ["China", "Italy", "France"], opportunities: 423 },
  { name: "Uganda", code: "UG", flag: "🇺🇬", capital: "Kampala", currency: "UGX", region: "East Africa", gdp: "$37B", exports: ["Coffee", "Fish", "Tea"], imports: ["Capital Goods", "Vehicles", "Oil"], sectors: ["Agriculture", "Tourism", "Mining"], partners: ["Kenya", "China", "India"], opportunities: 345 },
  { name: "Zimbabwe", code: "ZW", flag: "🇿🇼", capital: "Harare", currency: "ZWL", region: "Southern Africa", gdp: "$21B", exports: ["Tobacco", "Gold", "Platinum"], imports: ["Machinery", "Oil", "Chemicals"], sectors: ["Mining", "Agriculture", "Manufacturing"], partners: ["South Africa", "China", "UK"], opportunities: 234 },
];

export const internationalMarkets = [
  { name: "United States", flag: "🇺🇸", region: "North America", gdp: "$27T", opportunities: 8420 },
  { name: "China", flag: "🇨🇳", region: "East Asia", gdp: "$18T", opportunities: 7320 },
  { name: "Germany", flag: "🇩🇪", region: "Europe", gdp: "$4.4T", opportunities: 3240 },
  { name: "India", flag: "🇮🇳", region: "South Asia", gdp: "$3.5T", opportunities: 4890 },
  { name: "Japan", flag: "🇯🇵", region: "East Asia", gdp: "$4.2T", opportunities: 2340 },
  { name: "France", flag: "🇫🇷", region: "Europe", gdp: "$2.9T", opportunities: 2180 },
  { name: "Brazil", flag: "🇧🇷", region: "South America", gdp: "$2.1T", opportunities: 1890 },
  { name: "UAE", flag: "🇦🇪", region: "Middle East", gdp: "$509B", opportunities: 2340 },
  { name: "Saudi Arabia", flag: "🇸🇦", region: "Middle East", gdp: "$1.1T", opportunities: 1456 },
  { name: "Turkey", flag: "🇹🇷", region: "Middle East", gdp: "$906B", opportunities: 1234 },
];
