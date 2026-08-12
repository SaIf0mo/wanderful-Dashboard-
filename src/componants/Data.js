import {
  Search,
  Users,
  Globe,
  Target,
  UserPlus,
  DollarSign,
  Crown,
  Star,
  MonitorDown,
  TrendingUp,
  Activity,
} from "lucide-react";

export const revenueData = [
  { month: "Jan", revenue: 85000, users: 1200, growth: 12.5 },
  { month: "Feb", revenue: 95000, users: 1350, growth: 15.2 },
  { month: "Mar", revenue: 78000, users: 1100, growth: 9.8 },
  { month: "Apr", revenue: 120000, users: 1800, growth: 20.3 },
  { month: "May", revenue: 135000, users: 2100, growth: 27.1 },
  { month: "Jun", revenue: 165000, users: 2600, growth: 32.1 },
];
export const performanceData = [
  { name: "Performance", value: 92, fill: "#85CCF6" },
  { name: "Security", value: 88, fill: "#06B6D4" },
  { name: "Speed", value: 95, fill: "#10B981" },
  { name: "Reliability", value: 97, fill: "#F59E0B" },
];

export const trafficSources = [
  { name: "Organic Search", value: 45, color: "#85CCF6", icon: Search },
  { name: "Social Media", value: 32, color: "#EC4899", icon: Users },
  { name: "Direct Traffic", value: 18, color: "#06B6D4", icon: Globe },
  { name: "Email Campaign", value: 10, color: "#10B981", icon: Target },
  { name: "massege Campaign", value: 14, color: "#1f0", icon: MonitorDown },
];
export const kpiData = [
  {
    title: "Total Revenue",
    value: "$2.4M",
    description: "This quarter",
    change: "+32.1%",
    gradient: "from-purple-600 to-indigo-600",
    icon: DollarSign,
  },
  {
    title: "Active Users",
    value: "84.2K",
    description: "Monthly active",
    change: "+18.7%",
    gradient: "from-blue-600 to-cyan-600",
    icon: Users,
  },
  {
    title: "Conversion Rate",
    value: "12.8%",
    description: "Last 30 days",
    change: "+26.4%",
    gradient: "from-green-600 to-teal-600",
    icon: TrendingUp,
  },
  {
    title: "Performance Score",
    value: "98.5%",
    description: "System health",
    change: "+21.8%",
    gradient: "from-emerald-400 to-lime-600",
    icon: Activity,
  },
];
export const typeStyles = {
  signup: {
    bg: "bg-blue-500/20",
    text: "text-blue-400",
    icon: UserPlus,
  },
  signin: {
    bg: "bg-red-500/20",
    text: "text-red-400",
    icon: Target,
  },
  purchase: {
    bg: "bg-green-500/20",
    text: "text-green-400",
    icon: DollarSign,
  },
  upgrade: {
    bg: "bg-orange-500/20",
    text: "text-orange-400",
    icon: Crown,
  },
  review: {
    bg: "bg-pink-500/20",
    text: "text-pink-400",
    icon: Star,
  },
  download: {
    bg: "bg-yellow-500/20",
    text: "text-white-400",
    icon: MonitorDown,
  },
};
export const liveActivities = [
  {
    user: "Saif Mohamed",
    action: "Made a purchase",
    amount: "$5,550",
    time: "8 hours ago",
    type: "purchase",
  },
  {
    user: "Sarah Chen",
    action: "Made a review",
    amount: "$2,450",
    time: "2 min ago",
    type: "review",
  },
  {
    user: "Alex Rodriguez",
    action: "Signed up for Pro",
    amount: "$99/mo",
    time: "5 min ago",
    type: "signup",
  },
  {
    user: "Jumes Rodriguez",
    action: "Signed in for Madrid",
    amount: "$99 M",
    time: "1 day ago",
    type: "signin",
  },
  {
    user: "Emma Wilson",
    action: "Downloaded report",
    amount: "Free",
    time: "12 min ago",
    type: "download",
  },
];
