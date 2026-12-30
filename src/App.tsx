import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Target,
  Wallet,
  BookOpen,
  User,
  Users,
  UserPlus,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Sun,
  Moon,
  Clock,
  Calendar,
  TrendingUp,
  Cpu,
  Globe,
  RefreshCw,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  CheckCircle2,
  DollarSign,
  Download,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Landmark,
  Layers,
  Lock,
  Mail,
  PieChart as PieChartIcon,
  Plus,
  Save,
  Search,
  Shield,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

// ============================================================================
// TIPE DATA & KONSTANTA
// ============================================================================

type PageKey =
  | 'dashboard'
  | 'perencanaan'
  | 'anggaran'
  | 'pembukuan'
  | 'pegawai'
  | 'profil'
  | 'pengaturan';
type AccentKey = 'indigo' | 'emerald' | 'blue' | 'violet';

interface BrandingConfig {
  appName: string;
  subtitle: string;
  logoType: 'icon' | 'image';
  iconName: string;
  imageUrl: string;
}

interface UserProfile {
  name: string;
  nip: string;
  role: string;
  email: string;
  unit: string;
  phone: string;
  bio: string;
  avatarInitials: string;
}

interface ProgramItem {
  id: string;
  name: string;
  unit: string;
  target: string;
  budget: number;
  status: 'Disetujui' | 'Proses' | 'Draft';
  progress: number;
}

interface BudgetItem {
  id: string;
  code: string;
  name: string;
  category: 'Operasional' | 'Belanja Modal' | 'SDM & Pelatihan' | 'Teknologi' | 'Sosialisasi';
  pagu: number;
  realisasi: number;
}

interface TransactionItem {
  id: string;
  date: string;
  code: string;
  description: string;
  category: string;
  type: 'Pemasukan' | 'Pengeluaran';
  amount: number;
  status: 'Terverifikasi' | 'Menunggu';
}

interface Employee {
  id: string;
  name: string;
  nip: string;
  pangkat: string;
  golongan: string;
  unitKerja: string;
  jabatan: string;
  unitOrganisasi: string;
  tingkatPerjalananDinas: string;
}

type EmployeeFormData = Omit<Employee, 'id'>;

const EMPLOYEE_ORGANIZATION = 'Satuan Polisi Pamong Praja Provinsi Kalimantan Timur';

const EMPLOYEE_RANKS = [
  'Juru Muda',
  'Juru Muda Tingkat I',
  'Juru',
  'Juru Tingkat I',
  'Pengatur Muda',
  'Pengatur Muda Tingkat I',
  'Pengatur',
  'Pengatur Tingkat I',
  'Penata Muda',
  'Penata Muda Tingkat I',
  'Penata',
  'Penata Tingkat I',
  'Pembina',
  'Pembina Tingkat I',
  'Pembina Utama Muda',
  'Pembina Utama Madya',
  'Pembina Utama',
];

const EMPLOYEE_CLASSES = [
  'I/a',
  'I/b',
  'I/c',
  'I/d',
  'II/a',
  'II/b',
  'II/c',
  'II/d',
  'III/a',
  'III/b',
  'III/c',
  'III/d',
  'IV/a',
  'IV/b',
  'IV/c',
  'IV/d',
  'IV/e',
  ...Array.from({ length: 11 }, (_, index) => `PPPK Golongan ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][index]}`),
];

const EMPLOYEE_TRAVEL_LEVELS = [
  'Tingkat A (Eselon I/Golongan IV/e - IV/d)',
  'Tingkat B (Eselon II/Golongan IV/c - IV/a)',
  'Tingkat C (Eselon III/Golongan III/d - III/c)',
  'Tingkat D (Eselon IV/Golongan III/b - III/a)',
  'Tingkat E (Golongan II dan I)',
  'Tingkat F (PPPK)',
];

const EMPLOYEE_RANK_GUIDE = [
  {
    group: 'Golongan I (Juru)',
    items: [
      ['I/a', 'Juru Muda'],
      ['I/b', 'Juru Muda Tingkat I'],
      ['I/c', 'Juru'],
      ['I/d', 'Juru Tingkat I'],
    ],
  },
  {
    group: 'Golongan II (Pengatur)',
    items: [
      ['II/a', 'Pengatur Muda'],
      ['II/b', 'Pengatur Muda Tingkat I'],
      ['II/c', 'Pengatur'],
      ['II/d', 'Pengatur Tingkat I'],
    ],
  },
  {
    group: 'Golongan III (Penata)',
    items: [
      ['III/a', 'Penata Muda'],
      ['III/b', 'Penata Muda Tingkat I'],
      ['III/c', 'Penata'],
      ['III/d', 'Penata Tingkat I'],
    ],
  },
  {
    group: 'Golongan IV (Pembina)',
    items: [
      ['IV/a', 'Pembina'],
      ['IV/b', 'Pembina Tingkat I'],
      ['IV/c', 'Pembina Utama Muda'],
      ['IV/d', 'Pembina Utama Madya'],
      ['IV/e', 'Pembina Utama'],
    ],
  },
];

// Konfigurasi warna aksen
const ACCENT_THEMES: Record<
  AccentKey,
  {
    name: string;
    primary: string;
    primaryHover: string;
    softBg: string;
    text: string;
    border: string;
    ring: string;
    hex: string;
    hexLight: string;
  }
> = {
  indigo: {
    name: 'Indigo',
    primary: 'bg-indigo-600',
    primaryHover: 'hover:bg-indigo-500',
    softBg: 'bg-indigo-500/10',
    text: 'text-indigo-400',
    border: 'border-indigo-500/30',
    ring: 'focus:ring-indigo-500/40',
    hex: '#6366f1',
    hexLight: '#818cf8',
  },
  emerald: {
    name: 'Emerald',
    primary: 'bg-emerald-600',
    primaryHover: 'hover:bg-emerald-500',
    softBg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    ring: 'focus:ring-emerald-500/40',
    hex: '#10b981',
    hexLight: '#34d399',
  },
  blue: {
    name: 'Ocean Blue',
    primary: 'bg-blue-600',
    primaryHover: 'hover:bg-blue-500',
    softBg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/30',
    ring: 'focus:ring-blue-500/40',
    hex: '#3b82f6',
    hexLight: '#60a5fa',
  },
  violet: {
    name: 'Violet',
    primary: 'bg-violet-600',
    primaryHover: 'hover:bg-violet-500',
    softBg: 'bg-violet-500/10',
    text: 'text-violet-400',
    border: 'border-violet-500/30',
    ring: 'focus:ring-violet-500/40',
    hex: '#8b5cf6',
    hexLight: '#a78bfa',
  },
};

// Preset ikon untuk logo login
const LOGO_PRESETS = [
  { id: 'Landmark', label: 'Instansi', icon: Landmark },
  { id: 'Layers', label: 'Terpadu', icon: Layers },
  { id: 'BarChart3', label: 'Analitik', icon: BarChart3 },
  { id: 'Shield', label: 'Amanah', icon: Shield },
  { id: 'Cpu', label: 'Digital', icon: Cpu },
  { id: 'Globe', label: 'Global', icon: Globe },
];

// Data Dummy Awal Realistis (Bahasa Indonesia)
const DEFAULT_BRANDING: BrandingConfig = {
  appName: 'SIPAB Terpadu',
  subtitle: 'Sistem Informasi Perencanaan, Anggaran, dan Pembukuan Terpadu',
  logoType: 'icon',
  iconName: 'Landmark',
  imageUrl: '',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'Rendra Pratama, S.E., M.Ak.',
  nip: '19890412 201503 1 004',
  role: 'Kepala Sub Bagian Keuangan',
  email: 'rendra.pratama@instansi.go.id',
  unit: 'Biro Perencanaan & Keuangan',
  phone: '+62 812-5432-8890',
  bio: 'Bertanggung jawab atas integrasi siklus perencanaan strategis, penyusunan pagu anggaran tahunan, serta pelaporan pembukuan berbasis akrual.',
  avatarInitials: 'RP',
};

const INITIAL_PROGRAMS: ProgramItem[] = [
  {
    id: 'PRG-001',
    name: 'Digitalisasi Arsip & E-Budgeting Tahap II',
    unit: 'Divisi Teknologi Informasi',
    target: 'Triwulan II 2026',
    budget: 450000000,
    status: 'Disetujui',
    progress: 82,
  },
  {
    id: 'PRG-002',
    name: 'Peningkatan Kapasitas SDM Pengelola Keuangan',
    unit: 'Bagian Umum & SDM',
    target: 'Triwulan III 2026',
    budget: 185000000,
    status: 'Disetujui',
    progress: 64,
  },
  {
    id: 'PRG-003',
    name: 'Pemeliharaan Sarana Gedung & Jaringan Listrik',
    unit: 'Subbagian Perlengkapan',
    target: 'Triwulan II 2026',
    budget: 320000000,
    status: 'Proses',
    progress: 40,
  },
  {
    id: 'PRG-004',
    name: 'Audit Internal & Sosialisasi Transparansi Anggaran',
    unit: 'Inspektorat Internal',
    target: 'Triwulan IV 2026',
    budget: 140000000,
    status: 'Draft',
    progress: 15,
  },
  {
    id: 'PRG-005',
    name: 'Pengadaan Server Backup & Keamanan Siber',
    unit: 'Divisi Teknologi Informasi',
    target: 'Triwulan III 2026',
    budget: 620000000,
    status: 'Disetujui',
    progress: 75,
  },
];

const INITIAL_BUDGETS: BudgetItem[] = [
  {
    id: 'BDG-01',
    code: '5.1.01',
    name: 'Belanja Operasional Kantor & Utilitas',
    category: 'Operasional',
    pagu: 850000000,
    realisasi: 612000000,
  },
  {
    id: 'BDG-02',
    code: '5.2.01',
    name: 'Pengadaan Perangkat & Infrastruktur TI',
    category: 'Teknologi',
    pagu: 1200000000,
    realisasi: 945000000,
  },
  {
    id: 'BDG-03',
    code: '5.2.03',
    name: 'Belanja Modal Renovasi & Fasilitas',
    category: 'Belanja Modal',
    pagu: 950000000,
    realisasi: 520000000,
  },
  {
    id: 'BDG-04',
    code: '5.1.04',
    name: 'Bimbingan Teknis & Sertifikasi SDM',
    category: 'SDM & Pelatihan',
    pagu: 400000000,
    realisasi: 295000000,
  },
  {
    id: 'BDG-05',
    code: '5.1.05',
    name: 'Sosialisasi & Publikasi Laporan Publik',
    category: 'Sosialisasi',
    pagu: 250000000,
    realisasi: 148000000,
  },
];

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'TRX-101',
    date: '2026-12-18',
    code: 'BKM-2026/12/088',
    description: 'Pencairan Dana Operasional Triwulan IV',
    category: 'Transfer Anggaran',
    type: 'Pemasukan',
    amount: 750000000,
    status: 'Terverifikasi',
  },
  {
    id: 'TRX-102',
    date: '2026-12-16',
    code: 'BKK-2026/12/142',
    description: 'Pembayaran Lisensi Cloud & Server Backup',
    category: 'Teknologi',
    type: 'Pengeluaran',
    amount: 145000000,
    status: 'Terverifikasi',
  },
  {
    id: 'TRX-103',
    date: '2026-12-14',
    code: 'BKK-2026/12/139',
    description: 'Honorarium Narasumber Bimtek Akuntansi',
    category: 'SDM & Pelatihan',
    type: 'Pengeluaran',
    amount: 38500000,
    status: 'Terverifikasi',
  },
  {
    id: 'TRX-104',
    date: '2026-12-10',
    code: 'BKM-2026/12/081',
    description: 'Pendapatan Jasa Layanan Administrasi',
    category: 'PNBP / Layanan',
    type: 'Pemasukan',
    amount: 215000000,
    status: 'Terverifikasi',
  },
  {
    id: 'TRX-105',
    date: '2026-12-08',
    code: 'BKK-2026/12/130',
    description: 'Tagihan Listrik, Air & Internet Gedung Utama',
    category: 'Operasional',
    type: 'Pengeluaran',
    amount: 42000000,
    status: 'Menunggu',
  },
  {
    id: 'TRX-106',
    date: '2026-12-04',
    code: 'BKK-2026/12/122',
    description: 'Uang Muka Renovasi Ruang Rapat Terpadu',
    category: 'Belanja Modal',
    type: 'Pengeluaran',
    amount: 185000000,
    status: 'Terverifikasi',
  },
];

const MONTHLY_CHART_DATA = [
  { bulan: 'Jul', pagu: 520, realisasi: 410 },
  { bulan: 'Agu', pagu: 580, realisasi: 490 },
  { bulan: 'Sep', pagu: 610, realisasi: 540 },
  { bulan: 'Okt', pagu: 650, realisasi: 590 },
  { bulan: 'Nov', pagu: 640, realisasi: 605 },
  { bulan: 'Des', pagu: 650, realisasi: 515 },
];

const PIE_COLORS = ['#6366f1', '#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

// Helper format Rupiah
const formatRupiah = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
};

// Helper render logo dinamis
const AppLogo: React.FC<{
  branding: BrandingConfig;
  size?: 'sm' | 'md' | 'lg';
  accentHex?: string;
}> = ({ branding, size = 'md', accentHex = '#6366f1' }) => {
  const IconComp =
    LOGO_PRESETS.find((p) => p.id === branding.iconName)?.icon || Landmark;

  const sizeClass =
    size === 'sm'
      ? 'w-9 h-9 rounded-xl'
      : size === 'lg'
      ? 'w-14 h-14 rounded-2xl'
      : 'w-11 h-11 rounded-xl';

  const iconSize = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6';

  if (branding.logoType === 'image' && branding.imageUrl) {
    return (
      <div
        className={`${sizeClass} overflow-hidden border border-white/15 bg-zinc-900/80 flex items-center justify-center shrink-0 shadow-lg`}
      >
        <img
          src={branding.imageUrl}
          alt={branding.appName}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} flex items-center justify-center shrink-0 border border-white/20 shadow-lg relative overflow-hidden`}
      style={{
        background: `linear-gradient(135deg, ${accentHex} 0%, #1e1b4b 100%)`,
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
      <IconComp className={`${iconSize} text-white relative z-10`} />
    </div>
  );
};

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================

export default function App() {
  // Autentikasi & Tema
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('sipab_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });
  const [accent, setAccent] = useState<AccentKey>(() => {
    try {
      const saved = localStorage.getItem('sipab_accent') as AccentKey;
      return saved && ACCENT_THEMES[saved] ? saved : 'indigo';
    } catch {
      return 'indigo';
    }
  });

  // Branding / Logo Login (tersimpan di localStorage)
  const [branding, setBranding] = useState<BrandingConfig>(() => {
    try {
      const saved = localStorage.getItem('sipab_branding');
      return saved ? { ...DEFAULT_BRANDING, ...JSON.parse(saved) } : DEFAULT_BRANDING;
    } catch {
      return DEFAULT_BRANDING;
    }
  });

  // Profil Pengguna
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('sipab_profile');
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // Navigasi & UI
  const [activePage, setActivePage] = useState<PageKey>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showLogoQuickModal, setShowLogoQuickModal] = useState<boolean>(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(
    null
  );

  // Data Aplikasi (Saling Terhubung)
  const [programs, setPrograms] = useState<ProgramItem[]>(INITIAL_PROGRAMS);
  const [budgets, setBudgets] = useState<BudgetItem[]>(INITIAL_BUDGETS);
  const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Jam & Tanggal Real-Time
  const [now, setNow] = useState<Date>(new Date());

  // State Login Form
  const [loginEmail, setLoginEmail] = useState<string>('rendra.pratama@instansi.go.id');
  const [loginPassword, setLoginPassword] = useState<string>('••••••••••');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  // State Modal & Filter Modul
  const [showProgramModal, setShowProgramModal] = useState(false);
  const [programFilter, setProgramFilter] = useState<'Semua' | 'Disetujui' | 'Proses' | 'Draft'>(
    'Semua'
  );
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [budgetFilter, setBudgetFilter] = useState<string>('Semua');
  const [showTxModal, setShowTxModal] = useState(false);
  const [txSearch, setTxSearch] = useState('');
  const [txTypeFilter, setTxTypeFilter] = useState<'Semua' | 'Pemasukan' | 'Pengeluaran'>('Semua');

  // Effect: Jam real-time
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!showLogoutConfirm) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowLogoutConfirm(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [showLogoutConfirm]);

  // Effect: Simpan konfigurasi ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem('sipab_branding', JSON.stringify(branding));
    } catch {}
  }, [branding]);

  useEffect(() => {
    try {
      localStorage.setItem('sipab_profile', JSON.stringify(profile));
    } catch {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('sipab_theme', isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem('sipab_accent', accent);
    } catch {}
  }, [accent]);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const accentTheme = ACCENT_THEMES[accent];

  // Kalkulasi Statistik Keuangan Terhubung
  const financialStats = useMemo(() => {
    const totalPagu = budgets.reduce((sum, b) => sum + b.pagu, 0);
    const totalRealisasiBudget = budgets.reduce((sum, b) => sum + b.realisasi, 0);

    const totalPemasukan = transactions
      .filter((t) => t.type === 'Pemasukan')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalPengeluaran = transactions
      .filter((t) => t.type === 'Pengeluaran')
      .reduce((sum, t) => sum + t.amount, 0);

    const arusKasBersih = totalPemasukan - totalPengeluaran;
    const sisaAnggaran = Math.max(0, totalPagu - totalRealisasiBudget);
    const persenSerapan = totalPagu > 0 ? Math.round((totalRealisasiBudget / totalPagu) * 1000) / 10 : 0;

    return {
      totalPagu,
      totalRealisasiBudget,
      sisaAnggaran,
      persenSerapan,
      totalPemasukan,
      totalPengeluaran,
      arusKasBersih,
    };
  }, [budgets, transactions]);

  // Data Pie Chart Komposisi Anggaran
  const pieData = useMemo(() => {
    return budgets.map((b) => ({
      name: b.category,
      value: b.pagu,
    }));
  }, [budgets]);

  // Format Tanggal & Jam Indonesia
  const formattedTime = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const formattedDate = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Handler Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => {
      setIsLoggingIn(false);
      setIsAuthenticated(true);
      setActivePage('dashboard');
      showToast(`Selamat datang kembali, ${profile.name.split(',')[0]}!`);
    }, 850);
  };

  // Handler Logout
  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    setIsAuthenticated(false);
    setMobileMenuOpen(false);
    showToast('Anda telah keluar dari sesi SIPAB Terpadu.', 'info');
  };

  // Handler Upload Logo (Base64)
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran gambar maksimal 2MB.', 'info');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setBranding((prev) => ({
        ...prev,
        logoType: 'image',
        imageUrl: reader.result as string,
      }));
      showToast('Logo berhasil diunggah & diterapkan!');
    };
    reader.readAsDataURL(file);
  };

  // Handler Ekspor CSV Pembukuan
  const handleExportCSV = () => {
    const headers = ['Tanggal', 'Kode Bukti', 'Uraian', 'Kategori', 'Jenis', 'Nominal', 'Status'];
    const rows = transactions.map((t) => [
      t.date,
      t.code,
      `"${t.description}"`,
      t.category,
      t.type,
      t.amount,
      t.status,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `buku_kas_sipab_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Laporan Buku Kas berhasil diekspor ke CSV.');
  };

  // Warna tema dinamis
  const bgPage = isDark ? 'bg-[#09090b] text-zinc-100' : 'bg-zinc-50 text-zinc-900';
  const cardCls = isDark
    ? 'bg-zinc-900/70 border border-white/10 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.3)]'
    : 'bg-white border border-zinc-200/80 shadow-sm';
  const subtleText = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const inputCls = isDark
    ? 'bg-zinc-950/70 border border-white/10 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500/60'
    : 'bg-white border border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:border-indigo-500';

  // Menu Navigasi
  const navItems: { key: PageKey; label: string; icon: React.ElementType; desc: string }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, desc: 'Statistik & Ringkasan' },
    { key: 'perencanaan', label: 'Perencanaan', icon: Target, desc: 'Renja & Program' },
    { key: 'anggaran', label: 'Anggaran', icon: Wallet, desc: 'Pagu & Realisasi' },
    { key: 'pembukuan', label: 'Pembukuan', icon: BookOpen, desc: 'Buku Kas & Jurnal' },
    { key: 'pegawai', label: 'Daftar Nama Pegawai', icon: Users, desc: 'Data Kepegawaian' },
    { key: 'profil', label: 'Profil', icon: User, desc: 'Data Pengguna' },
    { key: 'pengaturan', label: 'Pengaturan Akun', icon: Settings, desc: 'Logo, Tema & Keamanan' },
  ];

  // ============================================================================
  // HALAMAN LOGIN ALA 21st.dev
  // ============================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full bg-[#060608] text-zinc-100 relative overflow-hidden flex items-center justify-center p-4 sm:p-6 selection:bg-indigo-500/30">
        {/* Background Dot Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.28]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Ambient Radial Glow */}
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[480px] rounded-full blur-[120px] opacity-25 pointer-events-none"
          style={{ backgroundColor: accentTheme.hex }}
        />
        <div className="absolute -bottom-40 right-1/4 w-[500px] h-[360px] rounded-full bg-violet-600/20 blur-[120px] pointer-events-none" />

        {/* Tombol Cepat Pengaturan Logo di Pojok Kanan Atas */}
        <div className="fixed top-5 right-5 z-30 flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-zinc-400" />
            <span className="font-mono">{formattedTime} WITA</span>
          </div>
          <button
            onClick={() => setShowLogoQuickModal(true)}
            title="Pengaturan Logo Awal Login"
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 backdrop-blur-md text-xs font-medium text-zinc-200 transition-all shadow-lg cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Atur Logo</span>
          </button>
        </div>

        {/* Kartu Login Glassmorphism ala 21st.dev */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[440px]"
        >
          {/* Thin luminous gradient border */}
          <div className="p-[1px] rounded-3xl bg-gradient-to-b from-white/20 via-white/10 to-white/[0.02] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <div className="rounded-[23px] bg-[#0c0c10]/85 backdrop-blur-2xl p-7 sm:p-9">
              {/* Header Logo */}
              <div className="flex flex-col items-center text-center mb-7">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="mb-4"
                >
                  <AppLogo branding={branding} size="lg" accentHex={accentTheme.hex} />
                </motion.div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-medium text-zinc-300 mb-2.5">
                  <Sparkles className="w-3 h-3" style={{ color: accentTheme.hexLight }} />
                  Portal Keuangan Terintegrasi 2026
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  {branding.appName}
                </h1>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed max-w-[330px]">
                  {branding.subtitle}
                </p>
              </div>

              {/* Form Login */}
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Email Dinas / NIP
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="nama@instansi.go.id atau NIP"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-zinc-500 outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-zinc-300">
                      Kata Sandi
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        showToast('Silakan gunakan kredensial demo atau hubungi admin TI.', 'info')
                      }
                      className="text-[11px] text-zinc-400 hover:text-white transition-colors"
                    >
                      Lupa sandi?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Masukkan kata sandi"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-zinc-500 outline-none focus:border-white/30 focus:bg-white/[0.06] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoggingIn}
                  className={`w-full mt-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer ${accentTheme.primary} ${accentTheme.primaryHover} disabled:opacity-70`}
                >
                  {isLoggingIn ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Memverifikasi Sesi...
                    </>
                  ) : (
                    <>
                      Masuk ke Sistem
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Divider Demo */}
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[11px] uppercase tracking-wider text-zinc-500">
                  Akses Cepat
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <button
                type="button"
                onClick={handleLogin}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-zinc-200 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" style={{ color: accentTheme.hexLight }} />
                Masuk Demo sebagai Bendahara / Admin
              </button>

              <p className="text-center text-[11px] text-zinc-500 mt-6">
                {formattedDate} • Terenkripsi TLS 1.3
              </p>
            </div>
          </div>
        </motion.div>

        {/* Modal Pengaturan Cepat Logo Login */}
        <AnimatePresence>
          {showLogoQuickModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setShowLogoQuickModal(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-[#111116] border border-white/15 p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" style={{ color: accentTheme.hexLight }} />
                    <h3 className="text-base font-semibold text-white">
                      Pengaturan Logo Awal Login
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowLogoQuickModal(false)}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Nama Aplikasi</label>
                    <input
                      type="text"
                      value={branding.appName}
                      onChange={(e) => setBranding({ ...branding, appName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white outline-none focus:border-white/30"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Subjudul Login</label>
                    <input
                      type="text"
                      value={branding.subtitle}
                      onChange={(e) => setBranding({ ...branding, subtitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white outline-none focus:border-white/30"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 block mb-2">Pilih Ikon Preset</label>
                    <div className="grid grid-cols-3 gap-2">
                      {LOGO_PRESETS.map((preset) => {
                        const PIcon = preset.icon;
                        const active =
                          branding.logoType === 'icon' && branding.iconName === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() =>
                              setBranding({
                                ...branding,
                                logoType: 'icon',
                                iconName: preset.id,
                              })
                            }
                            className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                              active
                                ? 'bg-white/10 border-white/40 text-white'
                                : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:bg-white/[0.06]'
                            }`}
                          >
                            <PIcon className="w-4 h-4" />
                            <span>{preset.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 block mb-1.5">
                      Atau Unggah File Gambar Logo
                    </label>
                    <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-white/20 hover:border-white/40 bg-white/[0.03] cursor-pointer text-xs text-zinc-300 transition-all">
                      <Upload className="w-4 h-4" />
                      <span>Pilih Gambar (PNG/JPG/SVG)</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setBranding(DEFAULT_BRANDING);
                      showToast('Logo dikembalikan ke pengaturan awal.', 'info');
                    }}
                    className="px-3.5 py-2 rounded-xl text-xs text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
                  >
                    Reset Default
                  </button>
                  <button
                    onClick={() => {
                      setShowLogoQuickModal(false);
                      showToast('Logo awal login berhasil diperbarui!');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary}`}
                  >
                    Terapkan
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-5 right-5 z-[100] flex items-center gap-2.5 px-4 py-3 rounded-xl bg-zinc-900 border border-white/15 shadow-2xl text-xs sm:text-sm text-white"
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertCircle className="w-4 h-4 text-indigo-400" />
              )}
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ============================================================================
  // LAYOUT UTAMA SETELAH LOGIN
  // ============================================================================
  return (
    <div className={`min-h-screen w-full flex transition-colors duration-300 ${bgPage}`}>
      {/* Backdrop Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR NAVIGASI */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen flex flex-col border-r transition-all duration-300 ${
          isDark
            ? 'bg-[#0b0b0f]/95 border-white/10 backdrop-blur-xl'
            : 'bg-white border-zinc-200'
        } ${sidebarOpen ? 'w-64' : 'w-[80px]'} ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-inherit">
          <div className="flex items-center gap-3 overflow-hidden">
            <AppLogo branding={branding} size="sm" accentHex={accentTheme.hex} />
            {sidebarOpen && (
              <div className="truncate">
                <p className="text-sm font-bold tracking-tight truncate">{branding.appName}</p>
                <p className={`text-[11px] truncate ${subtleText}`}>TA 2026 • Terpadu</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-zinc-500/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActivePage(item.key);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative cursor-pointer ${
                  active
                    ? isDark
                      ? 'text-white bg-white/[0.08] border border-white/10'
                      : 'text-zinc-900 bg-zinc-100 border border-zinc-200'
                    : `${subtleText} hover:bg-zinc-500/10 hover:text-inherit border border-transparent`
                }`}
              >
                {active && (
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full"
                    style={{ backgroundColor: accentTheme.hex }}
                  />
                )}
                <Icon
                  className="w-5 h-5 shrink-0"
                  style={active ? { color: accentTheme.hexLight } : undefined}
                />
                {sidebarOpen && (
                  <div className="text-left truncate">
                    <div className="leading-tight truncate">{item.label}</div>
                    <div className={`text-[10px] font-normal truncate ${subtleText}`}>
                      {item.desc}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-inherit space-y-2">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center justify-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {sidebarOpen && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER */}
        <header
          className={`sticky top-0 z-30 h-16 px-4 sm:px-6 flex items-center justify-between border-b backdrop-blur-xl ${
            isDark ? 'bg-[#09090b]/80 border-white/10' : 'bg-white/80 border-zinc-200'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-zinc-500/10"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex p-2 rounded-xl hover:bg-zinc-500/10 transition-colors cursor-pointer"
              title="Ciutkan/Perluas Sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Jam & Tanggal Real-Time */}
            <div className="hidden sm:flex items-center gap-3 pl-2">
              <div
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border ${
                  isDark
                    ? 'bg-white/[0.04] border-white/10 text-zinc-200'
                    : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                }`}
              >
                <Clock className="w-3.5 h-3.5" style={{ color: accentTheme.hexLight }} />
                {formattedTime} WITA
              </div>
              <div className={`hidden md:flex items-center gap-1.5 text-xs ${subtleText}`}>
                <Calendar className="w-3.5 h-3.5" />
                {formattedDate}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Toggle Tema */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-amber-300'
                  : 'border-zinc-200 bg-zinc-100 hover:bg-zinc-200 text-zinc-700'
              }`}
              title="Ubah Tema Gelap / Terang"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifikasi */}
            <button
              onClick={() => showToast('Tidak ada notifikasi mendesak saat ini.', 'info')}
              className={`relative p-2 rounded-xl border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08]'
                  : 'border-zinc-200 bg-zinc-100 hover:bg-zinc-200'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            {/* Profil Singkat */}
            <button
              onClick={() => setActivePage('profil')}
              className={`flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08]'
                  : 'border-zinc-200 bg-zinc-100 hover:bg-zinc-200'
              }`}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: accentTheme.hex }}
              >
                {profile.avatarInitials}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold leading-none">{profile.name.split(',')[0]}</p>
                <p className={`text-[10px] leading-tight mt-0.5 ${subtleText}`}>
                  {profile.role.slice(0, 20)}
                </p>
              </div>
            </button>
          </div>
        </header>

        {/* AREA HALAMAN DINAMIS */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {activePage === 'dashboard' && (
                <DashboardView
                  isDark={isDark}
                  cardCls={cardCls}
                  subtleText={subtleText}
                  accentTheme={accentTheme}
                  stats={financialStats}
                  pieData={pieData}
                  programs={programs}
                  transactions={transactions}
                  onNavigate={setActivePage}
                />
              )}

              {activePage === 'perencanaan' && (
                <PerencanaanView
                  isDark={isDark}
                  cardCls={cardCls}
                  subtleText={subtleText}
                  inputCls={inputCls}
                  accentTheme={accentTheme}
                  programs={programs}
                  setPrograms={setPrograms}
                  filter={programFilter}
                  setFilter={setProgramFilter}
                  showModal={showProgramModal}
                  setShowModal={setShowProgramModal}
                  showToast={showToast}
                />
              )}

              {activePage === 'anggaran' && (
                <AnggaranView
                  isDark={isDark}
                  cardCls={cardCls}
                  subtleText={subtleText}
                  inputCls={inputCls}
                  accentTheme={accentTheme}
                  budgets={budgets}
                  setBudgets={setBudgets}
                  filter={budgetFilter}
                  setFilter={setBudgetFilter}
                  showModal={showBudgetModal}
                  setShowModal={setShowBudgetModal}
                  showToast={showToast}
                />
              )}

              {activePage === 'pembukuan' && (
                <PembukuanView
                  isDark={isDark}
                  cardCls={cardCls}
                  subtleText={subtleText}
                  inputCls={inputCls}
                  accentTheme={accentTheme}
                  transactions={transactions}
                  setTransactions={setTransactions}
                  search={txSearch}
                  setSearch={setTxSearch}
                  typeFilter={txTypeFilter}
                  setTypeFilter={setTxTypeFilter}
                  showModal={showTxModal}
                  setShowModal={setShowTxModal}
                  onExport={handleExportCSV}
                  showToast={showToast}
                />
              )}

              {activePage === 'pegawai' && (
                <DaftarPegawaiView
                  isDark={isDark}
                  cardCls={cardCls}
                  subtleText={subtleText}
                  inputCls={inputCls}
                  accentTheme={accentTheme}
                  employees={employees}
                  setEmployees={setEmployees}
                  showToast={showToast}
                />
              )}

              {activePage === 'profil' && (
                <ProfilView
                  isDark={isDark}
                  cardCls={cardCls}
                  subtleText={subtleText}
                  inputCls={inputCls}
                  accentTheme={accentTheme}
                  profile={profile}
                  setProfile={setProfile}
                  showToast={showToast}
                />
              )}

              {activePage === 'pengaturan' && (
                <PengaturanView
                  isDark={isDark}
                  setIsDark={setIsDark}
                  accent={accent}
                  setAccent={setAccent}
                  cardCls={cardCls}
                  subtleText={subtleText}
                  inputCls={inputCls}
                  accentTheme={accentTheme}
                  branding={branding}
                  setBranding={setBranding}
                  onLogoUpload={handleLogoUpload}
                  showToast={showToast}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* KONFIRMASI KELUAR */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setShowLogoutConfirm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.18 }}
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="logout-confirm-title"
              aria-describedby="logout-confirm-description"
              onClick={(event) => event.stopPropagation()}
              className={`w-full max-w-sm rounded-3xl border p-6 shadow-2xl ${
                isDark
                  ? 'border-white/10 bg-zinc-900 text-white'
                  : 'border-zinc-200 bg-white text-zinc-900'
              }`}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
                <LogOut className="h-6 w-6" />
              </div>
              <h2 id="logout-confirm-title" className="text-center text-lg font-semibold">
                Yakin Anda Keluar?
              </h2>
              <p
                id="logout-confirm-description"
                className={`mt-2 text-center text-sm leading-relaxed ${subtleText}`}
              >
                Anda akan keluar dari sesi SIPAB Terpadu.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setShowLogoutConfirm(false)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                    isDark
                      ? 'border-white/10 text-zinc-300 hover:bg-white/5'
                      : 'border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  Tidak
                </button>
                <button
                  type="button"
                  onClick={confirmLogout}
                  className="rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition-colors hover:bg-rose-600"
                >
                  Ya, Keluar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className={`fixed bottom-5 right-5 z-[100] flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl text-xs sm:text-sm ${
              isDark
                ? 'bg-zinc-900 border-white/15 text-white'
                : 'bg-white border-zinc-200 text-zinc-900'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            ) : (
              <AlertCircle className="w-4 h-4 text-indigo-400" />
            )}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// SUB-KOMPONEN 1: DASHBOARD STATISTIK KEUANGAN
// ============================================================================
function DashboardView({
  isDark,
  cardCls,
  subtleText,
  accentTheme,
  stats,
  pieData,
  programs,
  transactions,
  onNavigate,
}: any) {
  const kpis = [
    {
      title: 'Total Pagu Anggaran',
      value: formatRupiah(stats.totalPagu),
      trend: '+4.2% dari TA lalu',
      positive: true,
      icon: Wallet,
    },
    {
      title: 'Realisasi Anggaran',
      value: formatRupiah(stats.totalRealisasiBudget),
      trend: `Serapan ${stats.persenSerapan}%`,
      positive: true,
      icon: TrendingUp,
    },
    {
      title: 'Sisa Anggaran',
      value: formatRupiah(stats.sisaAnggaran),
      trend: `${(100 - stats.persenSerapan).toFixed(1)}% tersedia`,
      positive: false,
      icon: PieChartIcon,
    },
    {
      title: 'Arus Kas Bersih',
      value: formatRupiah(stats.arusKasBersih),
      trend: stats.arusKasBersih >= 0 ? 'Surplus Kas' : 'Defisit Kas',
      positive: stats.arusKasBersih >= 0,
      icon: DollarSign,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Ringkasan Eksekutif Keuangan
          </h1>
          <p className={`text-sm ${subtleText}`}>
            Pantau kinerja perencanaan, serapan anggaran, dan mutasi kas secara real-time.
          </p>
        </div>
        <button
          onClick={() => onNavigate('pembukuan')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary} ${accentTheme.primaryHover}`}
        >
          <Plus className="w-4 h-4" />
          Catat Transaksi
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-5 rounded-2xl ${cardCls}`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-medium ${subtleText}`}>{kpi.title}</span>
                <div className={`p-2 rounded-xl ${accentTheme.softBg}`}>
                  <Icon className="w-4 h-4" style={{ color: accentTheme.hexLight }} />
                </div>
              </div>
              <div className="text-lg sm:text-xl font-bold tracking-tight mb-1.5">
                {kpi.value}
              </div>
              <div className="flex items-center gap-1 text-xs">
                {kpi.positive ? (
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 text-amber-400" />
                )}
                <span className={kpi.positive ? 'text-emerald-400' : 'text-amber-400'}>
                  {kpi.trend}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Grafik Pagu vs Realisasi */}
        <div className={`lg:col-span-2 p-5 rounded-2xl ${cardCls}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold">Pagu vs Realisasi Bulanan</h2>
              <p className={`text-xs ${subtleText}`}>Dalam jutaan Rupiah (Semester II 2026)</p>
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_CHART_DATA}>
                <defs>
                  <linearGradient id="colorPagu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={accentTheme.hex} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={accentTheme.hex} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRealisasi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}
                />
                <XAxis dataKey="bulan" stroke={isDark ? '#a1a1aa' : '#52525b'} fontSize={12} />
                <YAxis stroke={isDark ? '#a1a1aa' : '#52525b'} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#18181b' : '#ffffff',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e4e4e7',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="pagu"
                  name="Pagu Anggaran"
                  stroke={accentTheme.hex}
                  strokeWidth={2}
                  fill="url(#colorPagu)"
                />
                <Area
                  type="monotone"
                  dataKey="realisasi"
                  name="Realisasi"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#colorRealisasi)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grafik Donat Komposisi Anggaran */}
        <div className={`p-5 rounded-2xl ${cardCls}`}>
          <div className="mb-4">
            <h2 className="text-base font-semibold">Komposisi Anggaran</h2>
            <p className={`text-xs ${subtleText}`}>Distribusi pagu per kategori belanja</p>
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any) => formatRupiah(value)}
                  contentStyle={{
                    backgroundColor: isDark ? '#18181b' : '#ffffff',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e4e4e7',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {pieData.slice(0, 4).map((item: any, idx: number) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                  />
                  <span className="truncate">{item.name}</span>
                </div>
                <span className={`font-medium ${subtleText}`}>
                  {Math.round((item.value / stats.totalPagu) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Transaksi Terbaru & Progres Program */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className={`p-5 rounded-2xl ${cardCls}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Transaksi Pembukuan Terbaru</h2>
            <button
              onClick={() => onNavigate('pembukuan')}
              className="text-xs font-medium hover:underline cursor-pointer"
              style={{ color: accentTheme.hexLight }}
            >
              Lihat Semua
            </button>
          </div>
          <div className="space-y-3">
            {transactions.slice(0, 4).map((tx: TransactionItem) => (
              <div
                key={tx.id}
                className={`flex items-center justify-between p-3 rounded-xl border ${
                  isDark ? 'bg-white/[0.02] border-white/5' : 'bg-zinc-50 border-zinc-200/70'
                }`}
              >
                <div className="min-w-0 pr-3">
                  <p className="text-sm font-medium truncate">{tx.description}</p>
                  <p className={`text-xs ${subtleText}`}>
                    {tx.date} • {tx.code}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={`text-sm font-semibold ${
                      tx.type === 'Pemasukan' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {tx.type === 'Pemasukan' ? '+' : '-'} {formatRupiah(tx.amount)}
                  </p>
                  <span className={`text-[10px] ${subtleText}`}>{tx.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-5 rounded-2xl ${cardCls}`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Progres Program Prioritas</h2>
            <button
              onClick={() => onNavigate('perencanaan')}
              className="text-xs font-medium hover:underline cursor-pointer"
              style={{ color: accentTheme.hexLight }}
            >
              Kelola Renja
            </button>
          </div>
          <div className="space-y-4">
            {programs.slice(0, 4).map((prg: ProgramItem) => (
              <div key={prg.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium truncate pr-2">{prg.name}</span>
                  <span className="text-xs font-semibold shrink-0">{prg.progress}%</span>
                </div>
                <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-zinc-200'}`}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${prg.progress}%`,
                      backgroundColor: accentTheme.hex,
                    }}
                  />
                </div>
                <div className={`flex items-center justify-between text-[11px] ${subtleText}`}>
                  <span>{prg.unit}</span>
                  <span>{formatRupiah(prg.budget)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-KOMPONEN 2: MODUL PERENCANAAN (RENJA)
// ============================================================================
function DaftarPegawaiView({
  isDark,
  cardCls,
  subtleText,
  inputCls,
  accentTheme,
  employees,
  setEmployees,
  showToast,
}: {
  isDark: boolean;
  cardCls: string;
  subtleText: string;
  inputCls: string;
  accentTheme: (typeof ACCENT_THEMES)[AccentKey];
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  showToast: (message: string, type?: 'success' | 'info') => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState<EmployeeFormData>({
    name: '',
    nip: '',
    pangkat: '',
    golongan: '',
    unitKerja: '',
    jabatan: '',
    unitOrganisasi: EMPLOYEE_ORGANIZATION,
    tingkatPerjalananDinas: '',
  });

  useEffect(() => {
    if (!showForm) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowForm(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [showForm]);

  const filteredEmployees = employees.filter((employee) =>
    [
      employee.name,
      employee.nip,
      employee.pangkat,
      employee.golongan,
      employee.unitKerja,
      employee.jabatan,
    ].some((value) => value.toLowerCase().includes(search.trim().toLowerCase()))
  );

  const handleAddEmployee = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedNip = form.nip.trim().replace(/\s/g, '');
    if (
      employees.some(
        (employee) => employee.nip.trim().replace(/\s/g, '') === normalizedNip
      )
    ) {
      showToast('NIP tersebut sudah terdaftar.', 'info');
      return;
    }

    const newEmployee: Employee = {
      ...form,
      id: `PEG-${Date.now()}`,
      name: form.name.trim(),
      nip: form.nip.trim(),
      unitKerja: form.unitKerja.trim(),
      jabatan: form.jabatan.trim(),
    };
    setEmployees((currentEmployees) => [newEmployee, ...currentEmployees]);
    setForm({
      name: '',
      nip: '',
      pangkat: '',
      golongan: '',
      unitKerja: '',
      jabatan: '',
      unitOrganisasi: EMPLOYEE_ORGANIZATION,
      tingkatPerjalananDinas: '',
    });
    setShowForm(false);
    showToast('Data pegawai berhasil ditambahkan.');
  };

  const fieldLabel = `mb-1.5 block text-xs font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <Users className="h-5 w-5" style={{ color: accentTheme.hexLight }} />
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Daftar Nama Pegawai</h1>
          </div>
          <p className={`text-sm ${subtleText}`}>
            Kelola data pegawai dan tingkat perjalanan dinas dalam satu daftar.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 ${accentTheme.primary} ${accentTheme.primaryHover}`}
        >
          <UserPlus className="h-4 w-4" />
          Tambah Pegawai
        </button>
      </div>

      <section className={`overflow-hidden rounded-2xl ${cardCls}`}>
        <div className="flex flex-col gap-3 border-b border-inherit p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Data Pegawai</h2>
            <p className={`mt-0.5 text-xs ${subtleText}`}>
              {employees.length} pegawai terdaftar
            </p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <Search className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${subtleText}`} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama, NIP, unit kerja..."
              aria-label="Cari pegawai"
              className={`w-full rounded-xl py-2 pl-9 pr-3 text-sm outline-none transition-colors ${inputCls}`}
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left">
            <thead>
              <tr
                className={`border-b text-xs ${
                  isDark ? 'border-white/10 text-zinc-400' : 'border-zinc-200 text-zinc-500'
                }`}
              >
                <th className="px-4 py-3.5 font-medium">Nama / NIP</th>
                <th className="px-4 py-3.5 font-medium">Pangkat / Golongan</th>
                <th className="px-4 py-3.5 font-medium">Unit Kerja / Jabatan</th>
                <th className="px-4 py-3.5 font-medium">Unit Organisasi</th>
                <th className="px-4 py-3.5 font-medium">Tingkat Perjalanan Dinas</th>
              </tr>
            </thead>
            <tbody className={`divide-y text-sm ${isDark ? 'divide-white/5' : 'divide-zinc-100'}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredEmployees.map((employee) => (
                  <motion.tr
                    key={employee.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className={isDark ? 'hover:bg-white/[0.025]' : 'hover:bg-zinc-50'}
                  >
                    <td className="px-4 py-4">
                      <div className="font-medium">{employee.name}</div>
                      <div className={`mt-1 font-mono text-xs ${subtleText}`}>{employee.nip}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div>{employee.pangkat}</div>
                      <span className="mt-1 inline-flex rounded-full bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-400">
                        {employee.golongan}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div>{employee.unitKerja}</div>
                      <div className={`mt-1 text-xs ${subtleText}`}>{employee.jabatan}</div>
                    </td>
                    <td className={`max-w-[220px] whitespace-normal px-4 py-4 text-xs ${subtleText}`}>
                      {employee.unitOrganisasi}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${
                          isDark
                            ? 'bg-emerald-500/10 text-emerald-300'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {employee.tingkatPerjalananDinas}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <div
                      className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isDark ? 'bg-white/5 text-zinc-400' : 'bg-zinc-100 text-zinc-500'
                      }`}
                    >
                      <Users className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-medium">
                      {search ? 'Pegawai tidak ditemukan' : 'Belum ada data pegawai'}
                    </p>
                    <p className={`mt-1 text-xs ${subtleText}`}>
                      {search
                        ? 'Coba gunakan kata kunci pencarian yang lain.'
                        : 'Pilih “Tambah Pegawai” untuk mengisi daftar.'}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`rounded-2xl p-5 sm:p-6 ${cardCls}`}>
        <div className="mb-4">
          <h2 className="font-semibold">Panduan Pangkat dan Golongan</h2>
          <p className={`mt-1 text-xs ${subtleText}`}>
            Referensi pasangan golongan dan pangkat untuk membantu pengisian data.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {EMPLOYEE_RANK_GUIDE.map((group) => (
            <div
              key={group.group}
              className={`rounded-xl border p-4 ${
                isDark ? 'border-white/10 bg-white/[0.025]' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <h3 className="mb-3 text-sm font-semibold">{group.group}</h3>
              <dl className="space-y-2">
                {group.items.map(([grade, rank]) => (
                  <div key={grade} className="flex items-start justify-between gap-3 text-xs">
                    <dt className={`font-mono ${subtleText}`}>{grade}</dt>
                    <dd className="text-right">{rank}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[105] flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-sm"
            onClick={() => setShowForm(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onSubmit={handleAddEmployee}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-employee-title"
              className={`my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-5 shadow-2xl sm:p-7 ${cardCls}`}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 id="add-employee-title" className="text-lg font-semibold">
                    Tambah Pegawai
                  </h2>
                  <p className={`mt-1 text-xs ${subtleText}`}>
                    Lengkapi informasi pegawai pada formulir berikut.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="Tutup formulir"
                  className="rounded-lg p-2 transition-colors hover:bg-zinc-500/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className={fieldLabel}>Nama Lengkap dan Gelar</span>
                  <input
                    required
                    autoFocus
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Contoh: Andi Saputra, S.Sos."
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${inputCls}`}
                  />
                </label>
                <label>
                  <span className={fieldLabel}>NIP</span>
                  <input
                    required
                    value={form.nip}
                    onChange={(event) => setForm({ ...form, nip: event.target.value })}
                    placeholder="Masukkan NIP"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${inputCls}`}
                  />
                </label>
                <label>
                  <span className={fieldLabel}>Pangkat</span>
                  <select
                    required
                    value={form.pangkat}
                    onChange={(event) => setForm({ ...form, pangkat: event.target.value })}
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${inputCls}`}
                  >
                    <option value="" disabled>
                      Pilih pangkat
                    </option>
                    {EMPLOYEE_RANKS.map((rank) => (
                      <option key={rank} value={rank}>
                        {rank}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className={fieldLabel}>Golongan</span>
                  <select
                    required
                    value={form.golongan}
                    onChange={(event) => setForm({ ...form, golongan: event.target.value })}
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${inputCls}`}
                  >
                    <option value="" disabled>
                      Pilih golongan
                    </option>
                    {EMPLOYEE_CLASSES.map((grade) => (
                      <option key={grade} value={grade}>
                        {grade}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className={fieldLabel}>Unit Kerja (Bidang/Sekretariat)</span>
                  <input
                    required
                    value={form.unitKerja}
                    onChange={(event) => setForm({ ...form, unitKerja: event.target.value })}
                    placeholder="Contoh: Bidang Ketertiban Umum"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${inputCls}`}
                  />
                </label>
                <label>
                  <span className={fieldLabel}>Jabatan</span>
                  <input
                    required
                    value={form.jabatan}
                    onChange={(event) => setForm({ ...form, jabatan: event.target.value })}
                    placeholder="Masukkan jabatan"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${inputCls}`}
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className={fieldLabel}>Unit Organisasi</span>
                  <input
                    readOnly
                    value={EMPLOYEE_ORGANIZATION}
                    className={`w-full cursor-not-allowed rounded-xl px-3.5 py-2.5 text-sm opacity-75 outline-none ${inputCls}`}
                  />
                </label>
                <label className="sm:col-span-2">
                  <span className={fieldLabel}>Tingkat Perjalanan Dinas</span>
                  <select
                    required
                    value={form.tingkatPerjalananDinas}
                    onChange={(event) =>
                      setForm({ ...form, tingkatPerjalananDinas: event.target.value })
                    }
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${inputCls}`}
                  >
                    <option value="" disabled>
                      Pilih tingkat perjalanan dinas
                    </option>
                    {EMPLOYEE_TRAVEL_LEVELS.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-6 flex justify-end gap-2 border-t border-inherit pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isDark ? 'text-zinc-300 hover:bg-white/5' : 'text-zinc-600 hover:bg-zinc-100'
                  }`}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all ${accentTheme.primary} ${accentTheme.primaryHover}`}
                >
                  <UserPlus className="h-4 w-4" />
                  Simpan Pegawai
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PerencanaanView({
  isDark,
  cardCls,
  subtleText,
  inputCls,
  accentTheme,
  programs,
  setPrograms,
  filter,
  setFilter,
  showModal,
  setShowModal,
  showToast,
}: any) {
  const [form, setForm] = useState({
    name: '',
    unit: 'Biro Perencanaan & Keuangan',
    target: 'Triwulan IV 2026',
    budget: '',
    status: 'Draft' as ProgramItem['status'],
  });

  const filtered = programs.filter((p: ProgramItem) =>
    filter === 'Semua' ? true : p.status === filter
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: ProgramItem = {
      id: `PRG-00${programs.length + 1}`,
      name: form.name,
      unit: form.unit,
      target: form.target,
      budget: Number(form.budget) || 0,
      status: form.status,
      progress: form.status === 'Disetujui' ? 50 : form.status === 'Proses' ? 25 : 0,
    };
    setPrograms([newItem, ...programs]);
    setShowModal(false);
    setForm({ name: '', unit: 'Biro Perencanaan & Keuangan', target: 'Triwulan IV 2026', budget: '', status: 'Draft' });
    showToast('Program perencanaan baru berhasil ditambahkan!');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Perencanaan Program (Renja)</h1>
          <p className={`text-sm ${subtleText}`}>Kelola daftar usulan program kerja, unit pelaksana, dan target waktu.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary}`}
        >
          <Plus className="w-4 h-4" />
          Tambah Program
        </button>
      </div>

      {/* Filter Status */}
      <div className="flex flex-wrap gap-2">
        {(['Semua', 'Disetujui', 'Proses', 'Draft'] as const).map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              filter === st
                ? `${accentTheme.primary} text-white border-transparent`
                : isDark
                ? 'bg-white/[0.03] border-white/10 text-zinc-300 hover:bg-white/[0.08]'
                : 'bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Tabel */}
      <div className={`rounded-2xl overflow-hidden ${cardCls}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`text-xs border-b ${isDark ? 'border-white/10 text-zinc-400' : 'border-zinc-200 text-zinc-500'}`}>
                <th className="py-3.5 px-4 font-medium">Kode / Nama Program</th>
                <th className="py-3.5 px-4 font-medium">Unit / Divisi</th>
                <th className="py-3.5 px-4 font-medium">Target Waktu</th>
                <th className="py-3.5 px-4 font-medium text-right">Anggaran Dibutuhkan</th>
                <th className="py-3.5 px-4 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-zinc-100'} text-sm`}>
              {filtered.map((p: ProgramItem) => (
                <tr key={p.id} className={isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-zinc-50'}>
                  <td className="py-3.5 px-4">
                    <div className="font-medium">{p.name}</div>
                    <div className={`text-xs ${subtleText}`}>{p.id}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs sm:text-sm">{p.unit}</td>
                  <td className="py-3.5 px-4 text-xs sm:text-sm">{p.target}</td>
                  <td className="py-3.5 px-4 text-right font-semibold">{formatRupiah(p.budget)}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-medium ${
                        p.status === 'Disetujui'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : p.status === 'Proses'
                          ? 'bg-amber-500/15 text-amber-400'
                          : 'bg-zinc-500/20 text-zinc-400'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Program */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAdd}
              className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${cardCls}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">Tambah Program Kerja</h3>
                <button type="button" onClick={() => setShowModal(false)} className="p-1 rounded-lg hover:bg-zinc-500/10">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div>
                <label className="text-xs block mb-1">Nama Program</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs block mb-1">Unit / Divisi</label>
                  <input required value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
                <div>
                  <label className="text-xs block mb-1">Target Waktu</label>
                  <input required value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs block mb-1">Anggaran (Rp)</label>
                  <input type="number" required value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
                <div>
                  <label className="text-xs block mb-1">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`}>
                    <option value="Draft">Draft</option>
                    <option value="Proses">Proses</option>
                    <option value="Disetujui">Disetujui</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs hover:bg-zinc-500/10 cursor-pointer">Batal</button>
                <button type="submit" className={`px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary}`}>Simpan Program</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// SUB-KOMPONEN 3: MODUL ANGGARAN (PAGU & REALISASI)
// ============================================================================
function AnggaranView({
  isDark,
  cardCls,
  subtleText,
  inputCls,
  accentTheme,
  budgets,
  setBudgets,
  filter,
  setFilter,
  showModal,
  setShowModal,
  showToast,
}: any) {
  const [form, setForm] = useState({ code: '', name: '', category: 'Operasional', pagu: '', realisasi: '0' });
  const categories = ['Semua', 'Operasional', 'Teknologi', 'Belanja Modal', 'SDM & Pelatihan', 'Sosialisasi'];
  const filtered = budgets.filter((b: BudgetItem) => (filter === 'Semua' ? true : b.category === filter));

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newB: BudgetItem = {
      id: `BDG-${Date.now()}`,
      code: form.code || `5.1.0${budgets.length + 1}`,
      name: form.name,
      category: form.category as any,
      pagu: Number(form.pagu) || 0,
      realisasi: Number(form.realisasi) || 0,
    };
    setBudgets([newB, ...budgets]);
    setShowModal(false);
    setForm({ code: '', name: '', category: 'Operasional', pagu: '', realisasi: '0' });
    showToast('Pos anggaran baru berhasil ditambahkan!');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Manajemen Anggaran (Pagu & Realisasi)</h1>
          <p className={`text-sm ${subtleText}`}>Pantau alokasi pos anggaran, serapan berjalan, dan sisa pagu.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary}`}
        >
          <Plus className="w-4 h-4" />
          Tambah Pos Anggaran
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              filter === cat
                ? `${accentTheme.primary} text-white border-transparent`
                : isDark
                ? 'bg-white/[0.03] border-white/10 text-zinc-300 hover:bg-white/[0.08]'
                : 'bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((b: BudgetItem) => {
          const pct = b.pagu > 0 ? Math.min(100, Math.round((b.realisasi / b.pagu) * 100)) : 0;
          const sisa = Math.max(0, b.pagu - b.realisasi);
          return (
            <div key={b.id} className={`p-5 rounded-2xl ${cardCls} space-y-3`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded-md ${accentTheme.softBg}`} style={{ color: accentTheme.hexLight }}>
                    {b.code} • {b.category}
                  </span>
                  <h3 className="text-sm font-semibold mt-1.5">{b.name}</h3>
                </div>
                <span className="text-sm font-bold">{pct}%</span>
              </div>
              <div className={`w-full h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-zinc-200'}`}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${pct}%`, backgroundColor: pct > 85 ? '#f59e0b' : accentTheme.hex }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                <div>
                  <p className={subtleText}>Pagu</p>
                  <p className="font-semibold">{formatRupiah(b.pagu)}</p>
                </div>
                <div>
                  <p className={subtleText}>Realisasi</p>
                  <p className="font-semibold text-emerald-400">{formatRupiah(b.realisasi)}</p>
                </div>
                <div>
                  <p className={subtleText}>Sisa</p>
                  <p className="font-semibold">{formatRupiah(sisa)}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAdd}
              className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${cardCls}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">Tambah Pos Anggaran</h3>
                <button type="button" onClick={() => setShowModal(false)}><X className="w-4 h-4" /></button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs block mb-1">Kode Rekening</label>
                  <input placeholder="5.1.06" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
                <div>
                  <label className="text-xs block mb-1">Kategori</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`}>
                    {categories.filter((c) => c !== 'Semua').map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs block mb-1">Nama Pos Anggaran</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs block mb-1">Pagu (Rp)</label>
                  <input type="number" required value={form.pagu} onChange={(e) => setForm({ ...form, pagu: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
                <div>
                  <label className="text-xs block mb-1">Realisasi Awal (Rp)</label>
                  <input type="number" value={form.realisasi} onChange={(e) => setForm({ ...form, realisasi: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs hover:bg-zinc-500/10 cursor-pointer">Batal</button>
                <button type="submit" className={`px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary}`}>Simpan</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// SUB-KOMPONEN 4: MODUL PEMBUKUAN (BUKU KAS & JURNAL)
// ============================================================================
function PembukuanView({
  isDark,
  cardCls,
  subtleText,
  inputCls,
  accentTheme,
  transactions,
  setTransactions,
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  showModal,
  setShowModal,
  onExport,
  showToast,
}: any) {
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    description: '',
    category: 'Operasional',
    type: 'Pengeluaran' as 'Pemasukan' | 'Pengeluaran',
    amount: '',
  });

  const filtered = transactions.filter((t: TransactionItem) => {
    const matchType = typeFilter === 'Semua' ? true : t.type === typeFilter;
    const matchSearch =
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.code.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const totalDebit = transactions.filter((t: TransactionItem) => t.type === 'Pemasukan').reduce((s: number, t: TransactionItem) => s + t.amount, 0);
  const totalKredit = transactions.filter((t: TransactionItem) => t.type === 'Pengeluaran').reduce((s: number, t: TransactionItem) => s + t.amount, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const prefix = form.type === 'Pemasukan' ? 'BKM' : 'BKK';
    const newTx: TransactionItem = {
      id: `TRX-${Date.now()}`,
      date: form.date,
      code: `${prefix}-2026/12/${Math.floor(200 + Math.random() * 799)}`,
      description: form.description,
      category: form.category,
      type: form.type,
      amount: Number(form.amount) || 0,
      status: 'Terverifikasi',
    };
    setTransactions([newTx, ...transactions]);
    setShowModal(false);
    setForm({ date: new Date().toISOString().slice(0, 10), description: '', category: 'Operasional', type: 'Pengeluaran', amount: '' });
    showToast('Transaksi dicatat & statistik Dashboard otomatis diperbarui!');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Pembukuan & Buku Kas Umum</h1>
          <p className={`text-sm ${subtleText}`}>Catat mutasi pemasukan dan pengeluaran yang terhubung langsung ke Dashboard.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onExport}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border cursor-pointer ${
              isDark ? 'border-white/10 hover:bg-white/5' : 'border-zinc-200 hover:bg-zinc-100'
            }`}
          >
            <Download className="w-4 h-4" />
            Ekspor CSV
          </button>
          <button
            onClick={() => setShowModal(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary}`}
          >
            <Plus className="w-4 h-4" />
            Catat Transaksi
          </button>
        </div>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={`p-4 rounded-2xl ${cardCls}`}>
          <p className={`text-xs ${subtleText}`}>Total Pemasukan (Debit)</p>
          <p className="text-lg font-bold text-emerald-400 mt-1">{formatRupiah(totalDebit)}</p>
        </div>
        <div className={`p-4 rounded-2xl ${cardCls}`}>
          <p className={`text-xs ${subtleText}`}>Total Pengeluaran (Kredit)</p>
          <p className="text-lg font-bold text-rose-400 mt-1">{formatRupiah(totalKredit)}</p>
        </div>
        <div className={`p-4 rounded-2xl ${cardCls}`}>
          <p className={`text-xs ${subtleText}`}>Saldo Kas Berjalan</p>
          <p className="text-lg font-bold mt-1">{formatRupiah(totalDebit - totalKredit)}</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${subtleText}`} />
          <input
            type="text"
            placeholder="Cari uraian atau kode bukti..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm outline-none ${inputCls}`}
          />
        </div>
        <div className="flex gap-2">
          {(['Semua', 'Pemasukan', 'Pengeluaran'] as const).map((tp) => (
            <button
              key={tp}
              onClick={() => setTypeFilter(tp)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                typeFilter === tp
                  ? `${accentTheme.primary} text-white border-transparent`
                  : isDark
                  ? 'border-white/10 hover:bg-white/5'
                  : 'border-zinc-200 hover:bg-zinc-100'
              }`}
            >
              {tp}
            </button>
          ))}
        </div>
      </div>

      {/* Tabel Transaksi */}
      <div className={`rounded-2xl overflow-hidden ${cardCls}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`text-xs border-b ${isDark ? 'border-white/10 text-zinc-400' : 'border-zinc-200 text-zinc-500'}`}>
                <th className="py-3.5 px-4 font-medium">Tanggal</th>
                <th className="py-3.5 px-4 font-medium">Kode Bukti</th>
                <th className="py-3.5 px-4 font-medium">Uraian Transaksi</th>
                <th className="py-3.5 px-4 font-medium">Kategori</th>
                <th className="py-3.5 px-4 font-medium text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? 'divide-white/5' : 'divide-zinc-100'} text-sm`}>
              {filtered.map((t: TransactionItem) => (
                <tr key={t.id} className={isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-zinc-50'}>
                  <td className="py-3.5 px-4 text-xs">{t.date}</td>
                  <td className="py-3.5 px-4 text-xs font-mono">{t.code}</td>
                  <td className="py-3.5 px-4 font-medium">{t.description}</td>
                  <td className="py-3.5 px-4 text-xs">{t.category}</td>
                  <td className={`py-3.5 px-4 text-right font-semibold ${t.type === 'Pemasukan' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {t.type === 'Pemasukan' ? '+' : '-'} {formatRupiah(t.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAdd}
              className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${cardCls}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">Catat Transaksi Baru</h3>
                <button type="button" onClick={() => setShowModal(false)}><X className="w-4 h-4" /></button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs block mb-1">Tanggal</label>
                  <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
                <div>
                  <label className="text-xs block mb-1">Jenis</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`}>
                    <option value="Pemasukan">Pemasukan</option>
                    <option value="Pengeluaran">Pengeluaran</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs block mb-1">Uraian Transaksi</label>
                <input required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs block mb-1">Kategori</label>
                  <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
                <div>
                  <label className="text-xs block mb-1">Nominal (Rp)</label>
                  <input type="number" required value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={`w-full px-3 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs hover:bg-zinc-500/10 cursor-pointer">Batal</button>
                <button type="submit" className={`px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer ${accentTheme.primary}`}>Simpan Jurnal</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// SUB-KOMPONEN 5: HALAMAN PROFIL
// ============================================================================
function ProfilView({ isDark, cardCls, subtleText, inputCls, accentTheme, profile, setProfile, showToast }: any) {
  const [draft, setDraft] = useState(profile);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = draft.name.trim().split(' ');
    const initials = (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
    setProfile({ ...draft, avatarInitials: initials.toUpperCase() || 'US' });
    showToast('Profil pengguna berhasil diperbarui!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Profil Pengguna</h1>
        <p className={`text-sm ${subtleText}`}>Kelola identitas akun, jabatan, dan informasi kontak dinas Anda.</p>
      </div>

      <div className={`p-6 rounded-2xl ${cardCls} ${isDark ? 'border-zinc-800/80' : 'border-zinc-200/80'} flex flex-col sm:flex-row items-center gap-5`}>
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-xl shrink-0"
          style={{ backgroundColor: accentTheme.hex }}
        >
          {profile.avatarInitials}
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-lg font-bold">{profile.name}</h2>
          <p className={`text-sm ${subtleText}`}>{profile.role} • {profile.unit}</p>
          <p className={`text-xs font-mono mt-1 ${subtleText}`}>NIP: {profile.nip}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className={`p-6 rounded-2xl ${cardCls} space-y-4`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium block mb-1.5">Nama Lengkap</label>
            <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${inputCls}`} />
          </div>
          <div>
            <label className="text-xs font-medium block mb-1.5">Jabatan</label>
            <input value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${inputCls}`} />
          </div>
          <div>
            <label className="text-xs font-medium block mb-1.5">Email Dinas</label>
            <input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${inputCls}`} />
          </div>
          <div>
            <label className="text-xs font-medium block mb-1.5">Nomor Telepon</label>
            <input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${inputCls}`} />
          </div>
        </div>
        <div>
          <label className="text-xs font-medium block mb-1.5">Unit Kerja</label>
          <input value={draft.unit} onChange={(e) => setDraft({ ...draft, unit: e.target.value })} className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${inputCls}`} />
        </div>
        <div>
          <label className="text-xs font-medium block mb-1.5">Bio Singkat</label>
          <textarea rows={3} value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} className={`w-full px-3.5 py-2.5 rounded-xl text-sm outline-none ${inputCls}`} />
        </div>
        <div className="flex justify-end">
          <button type="submit" className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer ${accentTheme.primary}`}>
            <Save className="w-4 h-4" />
            Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// SUB-KOMPONEN 6: PENGATURAN AKUN & LOGO AWAL LOGIN
// ============================================================================
function PengaturanView({
  isDark,
  setIsDark,
  accent,
  setAccent,
  cardCls,
  subtleText,
  inputCls,
  accentTheme,
  branding,
  setBranding,
  onLogoUpload,
  showToast,
}: any) {
  const [notifEnabled, setNotifEnabled] = useState(true);

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Pengaturan Akun & Branding Login</h1>
        <p className={`text-sm ${subtleText}`}>Kustomisasi logo awal login, tema tampilan, warna aksen, dan keamanan.</p>
      </div>

      {/* Pengaturan Logo Awal Login */}
      <div className={`p-6 rounded-2xl ${cardCls} grid grid-cols-1 lg:grid-cols-2 gap-6`}>
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5" style={{ color: accentTheme.hexLight }} />
            <h2 className="text-base font-semibold">Pengaturan Logo Awal Login</h2>
          </div>

          <div>
            <label className="text-xs font-medium block mb-1">Nama Aplikasi</label>
            <input value={branding.appName} onChange={(e) => setBranding({ ...branding, appName: e.target.value })} className={`w-full px-3.5 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
          </div>
          <div>
            <label className="text-xs font-medium block mb-1">Subjudul Halaman Login</label>
            <input value={branding.subtitle} onChange={(e) => setBranding({ ...branding, subtitle: e.target.value })} className={`w-full px-3.5 py-2 rounded-xl text-sm outline-none ${inputCls}`} />
          </div>

          <div>
            <label className="text-xs font-medium block mb-2">Pilih Ikon Preset</label>
            <div className="grid grid-cols-3 gap-2">
              {LOGO_PRESETS.map((preset) => {
                const PIcon = preset.icon;
                const active = branding.logoType === 'icon' && branding.iconName === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setBranding({ ...branding, logoType: 'icon', iconName: preset.id })}
                    className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                      active
                        ? `${accentTheme.softBg} ${accentTheme.border} text-white`
                        : isDark
                        ? 'border-white/10 hover:bg-white/5 text-zinc-400'
                        : 'border-zinc-200 hover:bg-zinc-100 text-zinc-600'
                    }`}
                  >
                    <PIcon className="w-4 h-4" />
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium block">Unggah Gambar Logo / URL</label>
            <label className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed cursor-pointer text-xs ${isDark ? 'border-white/20 hover:bg-white/5' : 'border-zinc-300 hover:bg-zinc-50'}`}>
              <Upload className="w-4 h-4" />
              Unggah File PNG / JPG / SVG
              <input type="file" accept="image/*" onChange={onLogoUpload} className="hidden" />
            </label>
            <input
              type="url"
              placeholder="Atau tempel URL gambar logo (https://...)"
              value={branding.logoType === 'image' && !branding.imageUrl.startsWith('data:') ? branding.imageUrl : ''}
              onChange={(e) => setBranding({ ...branding, logoType: 'image', imageUrl: e.target.value })}
              className={`w-full px-3.5 py-2 rounded-xl text-xs outline-none ${inputCls}`}
            />
          </div>
        </div>

        {/* Live Preview Kartu Login */}
        <div className="flex flex-col justify-center">
          <p className={`text-xs font-medium mb-2 ${subtleText}`}>Live Preview Kartu Login (21st.dev style)</p>
          <div className="rounded-2xl bg-[#07070a] border border-white/15 p-8 flex flex-col items-center text-center relative overflow-hidden">
            <div className="w-44 h-44 rounded-full blur-[70px] opacity-30 absolute -top-10" style={{ backgroundColor: accentTheme.hex }} />
            <div className="relative z-10 flex flex-col items-center">
              <AppLogo branding={branding} size="lg" accentHex={accentTheme.hex} />
              <h3 className="text-lg font-bold text-white mt-4">{branding.appName}</h3>
              <p className="text-xs text-zinc-400 mt-1 max-w-[260px]">{branding.subtitle}</p>
              <div className="mt-4 w-48 h-8 rounded-lg bg-white/[0.06] border border-white/10" />
              <div className="mt-2.5 w-48 h-8 rounded-lg text-white text-xs font-semibold flex items-center justify-center" style={{ backgroundColor: accentTheme.hex }}>
                Masuk ke Sistem
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tema & Warna Aksen */}
      <div className={`p-6 rounded-2xl ${cardCls} space-y-5`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">Tema & Tampilan</h2>
            <p className={`text-xs ${subtleText}`}>Sesuaikan mode gelap/terang dan warna aksen utama.</p>
          </div>
          <button
            onClick={() => setIsDark(!isDark)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              isDark ? 'border-white/15 bg-white/5' : 'border-zinc-200 bg-zinc-100'
            }`}
          >
            {isDark ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            {isDark ? 'Mode Gelap Aktif' : 'Mode Terang Aktif'}
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          {(Object.keys(ACCENT_THEMES) as AccentKey[]).map((key) => {
            const theme = ACCENT_THEMES[key];
            return (
              <button
                key={key}
                onClick={() => {
                  setAccent(key);
                  showToast(`Warna aksen diubah ke ${theme.name}`);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                  accent === key ? 'border-white/40 bg-white/10' : isDark ? 'border-white/10' : 'border-zinc-200'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: theme.hex }} />
                {theme.name}
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-inherit flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Notifikasi Sistem</p>
            <p className={`text-xs ${subtleText}`}>Terima pemberitahuan saat ada perubahan pagu atau transaksi.</p>
          </div>
          <button
            onClick={() => {
              setNotifEnabled(!notifEnabled);
              showToast(`Notifikasi ${!notifEnabled ? 'diaktifkan' : 'dinonaktifkan'}.`, 'info');
            }}
            className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${notifEnabled ? accentTheme.primary : 'bg-zinc-600'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>
    </div>
  );
}