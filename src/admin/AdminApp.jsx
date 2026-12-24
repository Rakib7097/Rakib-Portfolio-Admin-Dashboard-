import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight, Bell, Check, CircleHelp, Download, ExternalLink, FileUp,
  FolderKanban, Images, Inbox, LayoutGrid, LogOut, Mail, Menu, MessageSquareQuote,
  Package as PackageIcon, Pause, Pencil, Play, Plus, RotateCcw, Search, Settings,
  Shapes, Square, Trash2, UserRound, X,
} from 'lucide-react';
import {
  api,
  checkApi,
  getToken,
  setToken,
  getAbout,
  updateAbout,
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} from './api.js';
import {
  demoData,
  demoSettings,
  demoAbout,
  demoSkills,
  demoExperience,
} from './demoContent.js';
import './admin.css';

const COLLECTIONS = {
  projects: {
    label: 'Projects', singular: 'Project', icon: FolderKanban, group: 'CONTENT',
    subtitle: 'Project cards and showcase galleries on your portfolio.',
    titleOf: (r) => r.title, metaOf: (r) => `${r.category || 'Project'} · ${r.gallery?.length || 0} gallery designs`,
    thumbOf: (r) => r.coverImage || r.gallery?.[0]?.src || '',
    fields: [
      { key: 'title', label: 'Project title', type: 'text', required: true },
      { key: 'slug', label: 'Slug (URL, e.g. organic-products)', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'year', label: 'Year label', type: 'text' },
      { key: 'description', label: 'Showcase description', type: 'textarea' },
      { key: 'coverImage', label: 'Cover image (Cloudinary upload)', type: 'image' },
      { key: 'gallery', label: 'Gallery designs', type: 'gallery' },
      { key: 'scene', label: 'Built-in card artwork (if no cover)', type: 'select', options: ['', 'edtech', 'organic', 'travel', 'realestate', 'brand', 'digital'] },
      { key: 'sample', label: 'Sample project tag', type: 'checkbox' },
      { key: 'published', label: 'Published on website', type: 'checkbox' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
    ],
    blank: { title: '', slug: '', category: '', year: '/2026', description: '', coverImage: '', gallery: [], scene: '', sample: false, published: true, sortOrder: 99 },
  },
  skills: {
    label: 'Skills',
    singular: 'Skill',
    icon: Shapes,
    group: 'CONTENT',
    subtitle: 'Design, AI, and creative tools shown in your Skills section.',
    titleOf: (r) => r.name,
    metaOf: (r) => `${r.category || 'General'} · ${r.level ?? 0}%`,
    thumbOf: () => '',
    fields: [
      { key: 'name', label: 'Skill name', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'level', label: 'Proficiency (0-100)', type: 'number' },
      { key: 'published', label: 'Published on website', type: 'checkbox' },
    ],
    blank: { name: '', category: 'Design', level: 90, published: true },
  },
  experience: {
    label: 'Experience',
    singular: 'Experience',
    icon: FolderKanban,
    group: 'CONTENT',
    subtitle: 'Roles, studios, and freelance timeline.',
    titleOf: (r) => r.role,
    metaOf: (r) => `${r.company || ''} · ${r.period || ''}`,
    thumbOf: () => '',
    fields: [
      { key: 'role', label: 'Role / Title', type: 'text', required: true },
      { key: 'company', label: 'Company / Studio', type: 'text' },
      { key: 'period', label: 'Period (e.g. 2024 - Present)', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'published', label: 'Published on website', type: 'checkbox' },
    ],
    blank: { role: '', company: '', period: '', description: '', published: true },
  },
  services: {
    label: 'Services', singular: 'Service', icon: Shapes, group: 'CONTENT',
    subtitle: 'The five folder cards in your Services section.',
    titleOf: (r) => r.title, metaOf: (r) => r.description, thumbOf: (r) => r.sheets?.[0] || '',
    fields: [
      { key: 'title', label: 'Service title', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'sheets', label: 'Folder preview designs (up to 3)', type: 'images' },
      { key: 'published', label: 'Published on website', type: 'checkbox' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
    ],
    blank: { title: '', description: '', sheets: [], published: true, sortOrder: 99 },
  },
  testimonials: {
    label: 'Testimonials', singular: 'Testimonial', icon: MessageSquareQuote, group: 'CONTENT',
    subtitle: 'Sample testimonials stay labelled as samples on the website.',
    titleOf: (r) => r.name, metaOf: (r) => r.quote, thumbOf: () => '',
    fields: [
      { key: 'quote', label: 'Quote', type: 'textarea', required: true },
      { key: 'name', label: 'Name / client label', type: 'text', required: true },
      { key: 'role', label: 'Role', type: 'text' },
      { key: 'sample', label: 'Sample (not a real client quote)', type: 'checkbox' },
      { key: 'published', label: 'Published on website', type: 'checkbox' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
    ],
    blank: { quote: '', name: '', role: '', sample: true, published: true, sortOrder: 99 },
  },
  packages: {
    label: 'Packages', singular: 'Package', icon: PackageIcon, group: 'CONTENT',
    subtitle: 'Pricing packages — price label defaults to Get a Quote.',
    titleOf: (r) => r.name, metaOf: (r) => `${r.priceLabel} · ${r.features?.length || 0} features`, thumbOf: () => '',
    fields: [
      { key: 'name', label: 'Package name', type: 'text', required: true },
      { key: 'priceLabel', label: 'Price label', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'features', label: 'Features (one per line)', type: 'lines' },
      { key: 'popular', label: 'Most popular badge', type: 'checkbox' },
      { key: 'dark', label: 'Dark card', type: 'checkbox' },
      { key: 'published', label: 'Published on website', type: 'checkbox' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
    ],
    blank: { name: '', priceLabel: 'Get a Quote', description: '', features: [], popular: false, dark: false, published: true, sortOrder: 99 },
  },
  carousel: {
    label: 'Carousel', singular: 'Carousel Design', icon: Images, group: 'CONTENT',
    subtitle: 'The 3D design carousel below your client logos.',
    titleOf: (r) => r.title, metaOf: (r) => r.alt, thumbOf: (r) => r.src,
    fields: [
      { key: 'title', label: 'Design title', type: 'text', required: true },
      { key: 'src', label: 'Design image (Cloudinary upload)', type: 'image', required: true },
      { key: 'alt', label: 'Alt text', type: 'text' },
      { key: 'published', label: 'Published on website', type: 'checkbox' },
      { key: 'sortOrder', label: 'Sort order', type: 'number' },
    ],
    blank: { title: '', src: '', alt: '', published: true, sortOrder: 99 },
  },
  inquiries: {
    label: 'Inquiries', singular: 'Inquiry', icon: Inbox, group: 'GENERAL',
    subtitle: 'Enquiries from your website contact form.',
    titleOf: (r) => r.name, metaOf: (r) => `${r.packageType || 'General'} — ${r.message || ''}`, thumbOf: () => '',
    fields: [
      { key: 'status', label: 'Status', type: 'select', options: ['new', 'read', 'replied'] },
    ],
    blank: { name: '', packageType: '', message: '', status: 'new' },
    noAdd: true,
  },
};

const NAV = [
  { id: 'overview', label: 'Dashboard', icon: LayoutGrid, group: 'MENU' },
  ...Object.entries(COLLECTIONS).map(([id, c]) => ({ id, label: c.label, icon: c.icon, group: c.group })),
  { id: 'about', label: 'About', icon: UserRound, group: 'CONTENT' },
  { id: 'profile', label: 'Profile & Settings', icon: UserRound, group: 'GENERAL' },
  { id: 'help', label: 'Help', icon: CircleHelp, group: 'GENERAL' },
];

const inputCls = 'w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100';
const labelCls = 'mb-1.5 block text-xs font-semibold text-neutral-500';
const loadDemo = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('madebyrakib-admin-demo'));
    if (saved?.data && saved?.settings) {
      return {
        ...saved,
        data: {
          ...demoData,
          skills: demoSkills,
          experience: demoExperience,
          ...saved.data,
        },
        about: saved.about || demoAbout,
      };
    }
  } catch { /* fall through */ }
  return {
    data: {
      ...demoData,
      skills: demoSkills,
      experience: demoExperience,
    },
    settings: demoSettings,
    about: demoAbout,
  };
  }
const assetSrc = (src) => (!src ? '' : src.startsWith('http') || src.startsWith('data:') || src.startsWith('/') ? src : `/${src}`);

function Logo() {
  return (
    <div className="flex items-center gap-2.5 px-1">
      <span className="relative grid h-8 w-8 shrink-0 place-items-center">
        <span className="absolute h-7 w-7 rounded-full border-[3.5px] border-brand-800" />
        <span className="h-3 w-3 rounded-full border-[3px] border-brand-800 bg-white" />
      </span>
      <span className="leading-tight">
        <span className="block text-[16px] font-bold tracking-tight">MadeByRakib</span>
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Admin Dashboard</span>
      </span>
    </div>
  );
}

function Sidebar({ page, setPage, newInquiries, onLogout, mobile = false, close }) {
  const go = (id) => { setPage(id); close?.(); };
  return (
    <aside className={`${mobile ? 'flex h-full w-[272px]' : 'hidden lg:sticky lg:top-6 lg:flex lg:h-[calc(100vh-3rem)]'} flex-col overflow-y-auto rounded-3xl bg-[#fbfcfb] px-4 py-6`}>
      <Logo />
      {['MENU', 'CONTENT', 'GENERAL'].map((group) => (
        <div key={group} className="mt-7">
          <p className="px-3 text-[10px] font-semibold tracking-[0.14em] text-neutral-400">{group}</p>
          <nav className="mt-2.5 space-y-1">
            {NAV.filter((n) => n.group === group).map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => go(id)}
                className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] transition ${page === id ? 'font-semibold text-neutral-900' : 'font-medium text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700'}`}>
                {page === id && <span className="absolute -left-4 h-8 w-1.5 rounded-r-full bg-brand-700" />}
                <Icon size={19} strokeWidth={page === id ? 2.4 : 1.9} className={page === id ? 'text-brand-800' : ''} />
                <span className="flex-1">{label}</span>
                {id === 'inquiries' && newInquiries > 0 && (
                  <span className="rounded-md bg-brand-800 px-1.5 py-0.5 text-[10px] font-bold text-white">{newInquiries}</span>
                )}
              </button>
            ))}
            {group === 'GENERAL' && (
              <>
                <a href="/" className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700">
                  <ExternalLink size={19} /> View Website
                </a>
                <button onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700">
                  <LogOut size={19} /> Logout
                </button>
              </>
            )}
          </nav>
        </div>
      ))}
      <div className="dark-waves mt-auto rounded-2xl p-4 pt-5 text-white">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15"><Download size={14} /></span>
        <p className="mt-3 text-[16px] font-semibold leading-snug">madebyrakib<br />.vercel.app</p>
        <p className="mt-1.5 text-[10px] text-white/60">Your live portfolio website</p>
        <a href="/" className="mt-4 block w-full rounded-full bg-brand-700 py-2 text-center text-[12px] font-semibold text-white transition hover:bg-brand-600">Open Website</a>
      </div>
    </aside>
  );
}

function StatCard({ label, value, note, dark = false, delay = 0 }) {
  return (
    <div className={`rise rounded-2xl p-4 sm:p-5 ${dark ? 'green-card text-white' : 'bg-white'}`} style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] font-semibold sm:text-[14px]">{label}</p>
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${dark ? 'border-white bg-white text-neutral-900' : 'border-neutral-800 text-neutral-800'}`}>
          <ArrowUpRight size={16} />
        </span>
      </div>
      <p className="mt-2 text-[38px] font-semibold leading-none tracking-tight sm:text-[42px]">{value}</p>
      <p className={`mt-3 text-[11px] font-medium ${dark ? 'text-lime-300' : 'text-brand-700'}`}>{note}</p>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/35 p-4 backdrop-blur-[2px]" onClick={onClose}>
      <div className="modal-in max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-3xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold tracking-tight">{title}</h3>
          <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full bg-neutral-100 hover:bg-neutral-200" aria-label="Close"><X size={16} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [page, setPage] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(true);
  const [apiHealth, setApiHealth] = useState(null);
  const [demo, setDemo] = useState(loadDemo);
  const [liveData, setLiveData] = useState(null);
  const [liveSettings, setLiveSettings] = useState(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null); // { collection, record|null }
  const [toast, setToast] = useState('');
  const [seconds, setSeconds] = useState(5048);
  const [tracking, setTracking] = useState(false);

  const apiMode = Boolean(apiHealth?.database === 'connected' && getToken());
  const data = apiMode && liveData ? liveData : demo.data;
  const settings = apiMode && liveSettings ? liveSettings : demo.settings;
  const newInquiries = data.inquiries.filter((i) => i.status === 'new').length;
  const galleryImages = data.projects.reduce((n, p) => n + (p.gallery?.length || 0), 0);
  const publishedProjects = data.projects.filter((p) => p.published).length;
  const publishedPercent = data.projects.length
    ? Math.floor((publishedProjects / data.projects.length) * 100) : 0;

  useEffect(() => { checkApi().then(setApiHealth); }, []);
  useEffect(() => {
    if (!apiMode) localStorage.setItem('madebyrakib-admin-demo', JSON.stringify(demo));
  }, [demo, apiMode]);
  useEffect(() => {
    if (!tracking) return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [tracking]);
  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 3600);
    return () => clearTimeout(id);
  }, [toast]);

  async function refreshLive() {
    const keys = Object.keys(COLLECTIONS);
    const results = await Promise.all(keys.map((k) => api(`/admin/${k}`)));
    const next = {};
    keys.forEach((k, i) => { next[k] = results[i].data.map((r) => ({ ...r, id: r._id })); });
    setLiveData(next);
    const s = await api('/admin/settings');
    setLiveSettings(s.data);
  }

  useEffect(() => {
    if (apiMode) refreshLive().catch((e) => setToast(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiMode]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return Object.entries(COLLECTIONS).flatMap(([key, cfg]) =>
      data[key]
        .filter((r) => cfg.titleOf(r)?.toLowerCase().includes(q))
        .map((r) => ({ key, label: cfg.label, title: cfg.titleOf(r), record: r }))
    ).slice(0, 6);
  }, [query, data]);

  async function saveRecord(collection, record) {
    const { id, _id, createdAt, updatedAt, __v, ...payload } = record;
    if (apiMode) {
      if (id && !String(id).startsWith('demo-')) await api(`/admin/${collection}/${id}`, { method: 'PATCH', body: payload });
      else await api(`/admin/${collection}`, { method: 'POST', body: payload });
      await refreshLive();
      setToast('Saved to MongoDB Atlas — live on your website within a minute.');
    } else {
      setDemo((prev) => {
        const list = prev.data[collection];
        const exists = list.some((r) => r.id === id);
        return {
          ...prev,
          data: {
            ...prev.data,
            [collection]: exists
              ? list.map((r) => (r.id === id ? record : r))
              : [{ ...record, id: crypto.randomUUID() }, ...list],
          },
        };
      });
      setToast('Saved in demo mode (this browser). Connect MongoDB to publish it.');
    }
    setEditing(null);
  }

  async function deleteRecord(collection, record) {
    if (!window.confirm(`Delete "${COLLECTIONS[collection].titleOf(record)}"?`)) return;
    if (apiMode && !String(record.id).startsWith('demo-')) {
      await api(`/admin/${collection}/${record.id}`, { method: 'DELETE' }).catch((e) => setToast(e.message));
      await refreshLive();
    } else {
      setDemo((prev) => ({
        ...prev,
        data: { ...prev.data, [collection]: prev.data[collection].filter((r) => r.id !== record.id) },
      }));
    }
    setToast('Deleted.');
  }

  async function saveSettings(next) {
    if (apiMode) {
      const res = await api('/admin/settings', { method: 'PUT', body: next });
      setLiveSettings(res.data);
      setToast('Profile saved to MongoDB Atlas — live within a minute.');
    } else {
      setDemo((prev) => ({ ...prev, settings: next }));
      setToast('Profile saved in demo mode (this browser).');
    }
  }

  const time = [seconds / 3600, (seconds / 60) % 60, seconds % 60]
    .map((n) => String(Math.floor(n)).padStart(2, '0')).join(':');

  if (!loggedIn) {
    return (
      <div className="admin-root grid min-h-screen place-items-center p-4">
        <LoginCard apiHealth={apiHealth} onDone={(msg) => {
          setLoggedIn(true); setToast(msg); checkApi().then(setApiHealth);
        }} />
      </div>
    );
  }

  const contentBars = [
    { label: 'Projects', value: data.projects.length, color: '#0d7245' },
    { label: 'Gallery', value: galleryImages, color: '#35bd7d' },
    { label: 'Services', value: data.services.length, color: '#07472a' },
    { label: 'Packages', value: data.packages.length, hatch: true },
    { label: 'Reviews', value: data.testimonials.length, hatch: true },
    { label: 'Carousel', value: data.carousel.length, hatch: true },
    { label: 'Inquiries', value: data.inquiries.length, hatch: true },
  ];
  const maxBar = Math.max(...contentBars.map((b) => b.value), 1);

  return (
    <div className="admin-root p-2.5 sm:p-4 xl:p-6">
      <div className="mx-auto grid max-w-[1440px] gap-3 lg:grid-cols-[238px_minmax(0,1fr)]">
        <Sidebar page={page} setPage={setPage} newInquiries={newInquiries}
          onLogout={() => { setToken(null); setLoggedIn(false); }} />
        {menuOpen && (
          <div className="fixed inset-0 z-40 bg-black/35 lg:hidden" onClick={() => setMenuOpen(false)}>
            <div className="h-full p-2.5" onClick={(e) => e.stopPropagation()}>
              <Sidebar mobile page={page} setPage={setPage} newInquiries={newInquiries}
                close={() => setMenuOpen(false)} onLogout={() => { setToken(null); setLoggedIn(false); }} />
            </div>
          </div>
        )}

        <main className="min-w-0 space-y-3">
          <header className="relative flex items-center gap-3 rounded-3xl bg-[#fbfcfb] px-4 py-3.5 sm:px-6">
            <button className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-neutral-100 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={19} />
            </button>
            <div className="relative min-w-0 flex-1 sm:max-w-[420px]">
              <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-700" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, services, inquiries…"
                className="w-full rounded-full bg-[#f2f4f2] py-2.5 pl-11 pr-14 text-sm outline-none transition placeholder:text-neutral-400 focus:ring-4 focus:ring-brand-100" />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-neutral-200/80 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-500">⌘ F</kbd>
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-2xl border border-neutral-100 bg-white p-1.5 shadow-xl shadow-black/5">
                  {searchResults.map((r) => (
                    <button key={`${r.key}-${r.record.id}`}
                      onClick={() => { setPage(r.key); setQuery(''); }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm hover:bg-brand-50">
                      <span className="truncate font-medium">{r.title}</span>
                      <span className="ml-2 shrink-0 text-[11px] font-semibold text-brand-700">{r.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <button onClick={() => setPage('inquiries')} className="hidden h-10 w-10 place-items-center rounded-full bg-[#f2f4f2] transition hover:bg-brand-50 sm:grid" aria-label="Inquiries"><Mail size={17} /></button>
              <button onClick={() => setPage('inquiries')} className="relative grid h-10 w-10 place-items-center rounded-full bg-[#f2f4f2] transition hover:bg-brand-50" aria-label="Notifications">
                <Bell size={17} />
                {newInquiries > 0 && <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />}
              </button>
              <div className="flex items-center gap-2.5">
                <img src="/assets/md-rakib-photo.webp" alt="Md. Rakib" className="h-10 w-10 rounded-full object-cover" />
                <span className="hidden leading-tight md:block">
                  <span className="block text-[13px] font-bold">Md. Rakib</span>
                  <span className="block text-[11px] text-neutral-400">Graphic Designer & AI Creative Specialist</span>
                </span>
              </div>
            </div>
          </header>

          {!apiMode && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-[12px] font-medium text-amber-800">
              <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-amber-950">DEMO MODE</span>
              Showing your website's current content. Edits save in this browser only — add MongoDB Atlas, Cloudinary and admin env vars on Vercel, run the seed, then log in for live editing.
              <button className="font-bold underline" onClick={() => setPage('help')}>Setup guide</button>
            </div>
          )}

          {page === 'overview' && (
            <section className="rounded-3xl bg-[#fbfcfb] p-4 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-[28px] font-semibold tracking-tight sm:text-[32px]">Dashboard</h1>
                  <p className="mt-1 text-[13px] text-neutral-400">Manage madebyrakib.vercel.app — projects, services, packages and inquiries.</p>
                </div>
                <div className="flex gap-2.5">
                  <button onClick={() => setEditing({ collection: 'projects', record: null })}
                    className="flex items-center gap-2 rounded-full bg-brand-800 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-700 sm:px-5">
                    <Plus size={16} /> Add Project
                  </button>
                  <a href="/" className="rounded-full border border-neutral-800 bg-white px-4 py-2.5 text-[13px] font-semibold text-neutral-900 transition hover:bg-neutral-900 hover:text-white sm:px-5">
                    View Website
                  </a>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
                <StatCard label="Total Projects" value={data.projects.length} note="In your portfolio" dark />
                <StatCard label="Published Projects" value={publishedProjects} note="Live on website" delay={50} />
                <StatCard label="Gallery Designs" value={galleryImages} note="In showcase galleries" delay={100} />
                <StatCard label="New Inquiries" value={newInquiries} note={newInquiries ? 'Needs your reply' : 'Inbox clear'} delay={150} />
              </div>

              <div className="mt-3 grid gap-3 xl:grid-cols-12">
                <section className="rise h-full rounded-2xl bg-white p-5 xl:col-span-5" style={{ animationDelay: '120ms' }}>
                  <h3 className="text-[15px] font-semibold">Content Analytics</h3>
                  <div className="mt-5 flex h-[132px] items-end justify-between gap-2 sm:gap-3">
                    {contentBars.map((bar) => (
                      <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                        <span className="text-[10px] font-bold text-brand-700">{bar.value}</span>
                        <div className={`w-full max-w-[52px] rounded-full ${bar.hatch ? 'hatch' : ''}`}
                          style={{ height: `${Math.max(14, (bar.value / maxBar) * 78)}%`, ...(bar.color ? { background: bar.color } : {}) }} />
                        <span className="text-[10px] font-medium text-neutral-400">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rise rounded-2xl bg-white p-5 xl:col-span-3" style={{ animationDelay: '160ms' }}>
                  <h3 className="text-[15px] font-semibold">Website</h3>
                  <p className="mt-4 text-[19px] font-semibold leading-snug tracking-tight">madebyrakib<br />.vercel.app</p>
                  <p className="mt-1.5 text-[12px] text-neutral-400">{settings.availability}</p>
                  <div className="mt-5 border-t border-neutral-100 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">Backend</p>
                    <p className="mt-1.5 text-[13px] font-semibold">{apiMode ? 'MongoDB Atlas connected' : 'Demo mode — not connected'}</p>
                    <p className="text-[11px] text-neutral-400">{apiHealth?.cloudinary === 'configured' ? 'Cloudinary ready' : 'Cloudinary not configured'}</p>
                  </div>
                  <a href="/" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand-800 py-3 text-[13px] font-semibold text-white transition hover:bg-brand-700">
                    <ExternalLink size={15} /> Open Website
                  </a>
                </section>

                <section className="rise rounded-2xl bg-white p-5 xl:col-span-4" style={{ animationDelay: '200ms' }}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-[15px] font-semibold">Projects</h3>
                    <button onClick={() => setEditing({ collection: 'projects', record: null })}
                      className="flex items-center gap-1 rounded-full border border-brand-700 px-3 py-1 text-[11px] font-semibold text-brand-800 transition hover:bg-brand-800 hover:text-white">
                      <Plus size={12} /> New
                    </button>
                  </div>
                  <ul className="mt-3 divide-y divide-neutral-50">
                    {data.projects.slice(0, 5).map((project) => (
                      <li key={project.id} className="flex items-center gap-3 py-2.5">
                        {COLLECTIONS.projects.thumbOf(project)
                          ? <img src={assetSrc(COLLECTIONS.projects.thumbOf(project))} alt="" className="h-9 w-9 shrink-0 rounded-lg object-cover" />
                          : <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700"><FolderKanban size={16} /></span>}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-semibold">{project.title}</span>
                          <span className="block truncate text-[11px] text-neutral-400">{project.category} · {project.gallery?.length || 0} designs</span>
                        </span>
                        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${project.published ? 'border-emerald-100 bg-emerald-50 text-emerald-700' : 'border-neutral-100 bg-neutral-50 text-neutral-400'}`}>
                          {project.published ? 'Live' : 'Draft'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rise rounded-2xl bg-white p-5 xl:col-span-5" style={{ animationDelay: '240ms' }}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[15px] font-semibold">Latest Inquiries</h3>
                    <button onClick={() => setPage('inquiries')} className="shrink-0 rounded-full border border-neutral-800 px-3 py-1.5 text-[11px] font-semibold transition hover:bg-neutral-900 hover:text-white">
                      Open Inbox
                    </button>
                  </div>
                  <ul className="mt-3 space-y-1">
                    {data.inquiries.slice(0, 4).map((inquiry) => (
                      <li key={inquiry.id} className="flex items-center gap-3 rounded-xl px-1 py-2">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-100 text-[12px] font-bold text-brand-800">
                          {inquiry.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-semibold">{inquiry.name}</span>
                          <span className="block truncate text-[11px] text-neutral-400">{inquiry.packageType} — {inquiry.message}</span>
                        </span>
                        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${inquiry.status === 'new' ? 'border-rose-100 bg-rose-50 text-rose-500' : inquiry.status === 'replied' ? 'border-emerald-100 bg-emerald-50 text-emerald-700' : 'border-amber-100 bg-amber-50 text-amber-600'}`}>
                          {inquiry.status}
                        </span>
                      </li>
                    ))}
                    {!data.inquiries.length && <li className="py-8 text-center text-sm text-neutral-400">No inquiries yet — website enquiries will appear here.</li>}
                  </ul>
                </section>

                <section className="rise h-full rounded-2xl bg-white p-5 xl:col-span-3" style={{ animationDelay: '260ms' }}>
                  <h3 className="text-[15px] font-semibold">Published</h3>
                  <div className="relative mx-auto mt-2 w-[210px] max-w-full">
                    <svg viewBox="0 0 200 112" className="w-full">
                      <path d="M 22 104 A 78 78 0 0 1 178 104" fill="none" stroke="#e3e8e3" strokeWidth="27" strokeLinecap="round" strokeDasharray="3 5" />
                      <path d="M 22 104 A 78 78 0 0 1 178 104" fill="none" stroke="#0d7245" strokeWidth="27" strokeLinecap="round"
                        strokeDasharray={`${(publishedPercent / 100) * Math.PI * 78} ${Math.PI * 78}`} />
                    </svg>
                    <div className="absolute inset-x-0 bottom-0 text-center">
                      <p className="text-[36px] font-semibold leading-none tracking-tight">{publishedPercent}%</p>
                      <p className="mt-1 text-[11px] font-medium text-brand-700">Projects Live</p>
                    </div>
                  </div>
                  <p className="mt-4 text-center text-[11px] font-medium text-neutral-500">
                    {publishedProjects} of {data.projects.length} projects published
                  </p>
                </section>

                <section className="dark-waves rise rounded-2xl p-5 text-white xl:col-span-4" style={{ animationDelay: '280ms' }}>
                  <h3 className="text-[15px] font-semibold">Time Tracker</h3>
                  <p className="mt-4 text-center text-[38px] font-semibold tabular-nums tracking-tight">{time}</p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <button onClick={() => setTracking((v) => !v)} aria-label={tracking ? 'Pause timer' : 'Start timer'}
                      className="grid h-11 w-11 place-items-center rounded-full bg-white text-neutral-900 transition hover:scale-105">
                      {tracking ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                    </button>
                    <button onClick={() => { setTracking(false); setSeconds(0); }} aria-label="Reset timer"
                      className="grid h-11 w-11 place-items-center rounded-full bg-rose-600 text-white transition hover:scale-105">
                      <Square size={15} fill="currentColor" />
                    </button>
                    <button onClick={() => setSeconds(5048)} aria-label="Restore reference time"
                      className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25">
                      <RotateCcw size={15} />
                    </button>
                  </div>
                </section>
              </div>
            </section>
          )}

          {COLLECTIONS[page] && (
            <CollectionPage
              cfg={COLLECTIONS[page]} records={data[page]}
              onAdd={() => setEditing({ collection: page, record: null })}
              onEdit={(record) => setEditing({ collection: page, record })}
              onDelete={(record) => deleteRecord(page, record)}
              onTogglePublished={(record) => saveRecord(page, { ...record, published: !record.published })}
            />
          )}

          {page === 'profile' && (
            <ProfilePage settings={settings} apiHealth={apiHealth} apiMode={apiMode}
              onSave={saveSettings} onLogin={() => setLoggedIn(false)}
              onResetDemo={() => {
                localStorage.removeItem('madebyrakib-admin-demo');
                setDemo({ data: demoData, settings: demoSettings, about: demoAbout });
                setToast('Demo data reset to your current website content.');
              }} />
          )}
          {page === 'about' && (
        <AboutPage
          about={demo.about}
          onSave={async (nextAbout) => {
            const nextDemo = { ...demo, about: nextAbout };
            setDemo(nextDemo);
            try {
              localStorage.setItem('madebyrakib-admin-demo', JSON.stringify(nextDemo));
            } catch {}
            if (apiMode) {
              try {
                await api('/content/about', { method: 'PUT', body: nextAbout });
              } catch {}
            }
            setToast('About section saved.');
          }}
        />
      )}
          {page === 'help' && <HelpPage />}
        </main>
      </div>

      {editing && (
        <Modal title={`${editing.record ? 'Edit' : 'Add'} ${COLLECTIONS[editing.collection].singular}`}
          onClose={() => setEditing(null)}>
          <RecordForm cfg={COLLECTIONS[editing.collection]} record={editing.record} apiMode={apiMode}
            onSubmit={(record) => saveRecord(editing.collection, record)} />
        </Modal>
      )}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white shadow-2xl">
          <Check size={17} className="shrink-0 text-brand-400" /> {toast}
        </div>
      )}
    </div>
  );
}

function PageShell({ title, subtitle, action, children }) {
  return (
    <section className="rounded-3xl bg-[#fbfcfb] p-4 sm:p-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight sm:text-[32px]">{title}</h1>
          <p className="mt-1 text-[13px] text-neutral-400">{subtitle}</p>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function CollectionPage({ cfg, records, onAdd, onEdit, onDelete, onTogglePublished }) {
  return (
    <PageShell title={cfg.label} subtitle={cfg.subtitle}
      action={!cfg.noAdd && (
        <button onClick={onAdd} className="flex items-center gap-2 rounded-full bg-brand-800 px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-brand-700">
          <Plus size={16} /> Add {cfg.singular}
        </button>
      )}>
      <div className="space-y-2.5">
        {records.map((record) => (
          <div key={record.id} className="flex items-center gap-3.5 rounded-2xl bg-white p-3.5 sm:p-4">
            {cfg.thumbOf(record)
              ? <img src={assetSrc(cfg.thumbOf(record))} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
              : <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><cfg.icon size={22} /></span>}
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="truncate text-[14px] font-bold">{cfg.titleOf(record)}</span>
                {'published' in record && (
                  <button onClick={() => onTogglePublished(record)}
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${record.published ? 'border-emerald-100 bg-emerald-50 text-emerald-700' : 'border-neutral-200 bg-neutral-50 text-neutral-400'}`}>
                    {record.published ? 'Live' : 'Draft'}
                  </button>
                )}
                {record.sample && <span className="rounded-full border border-amber-100 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-600">Sample</span>}
                {record.status && <span className="rounded-full border border-brand-100 bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">{record.status}</span>}
              </span>
              <span className="mt-0.5 line-clamp-2 block text-[12px] text-neutral-400">{cfg.metaOf(record)}</span>
            </span>
            <button onClick={() => onEdit(record)} aria-label={`Edit ${cfg.titleOf(record)}`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-brand-50 hover:text-brand-700">
              <Pencil size={15} />
            </button>
            <button onClick={() => onDelete(record)} aria-label={`Delete ${cfg.titleOf(record)}`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-neutral-100 text-neutral-400 transition hover:bg-rose-50 hover:text-rose-500">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        {!records.length && (
          <div className="rounded-2xl bg-white py-14 text-center text-sm text-neutral-400">
            Nothing here yet.{!cfg.noAdd && <> Click <b>Add {cfg.singular}</b> to create the first one.</>}
          </div>
        )}
      </div>
    </PageShell>
  );
}

async function uploadToCloudinary(file) {
  const body = new FormData();
  body.append('image', file);
  const res = await api('/upload/image', { method: 'POST', body });
  return res.data.url;
}

function readAsDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function ImageField({ label, value, onChange, apiMode, multiple = false }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const values = multiple ? (value || []) : (value ? [value] : []);
  async function handleFiles(files) {
    setBusy(true); setError('');
    try {
      const urls = [];
      for (const file of files) {
        urls.push(apiMode ? await uploadToCloudinary(file) : await readAsDataUrl(file));
      }
      onChange(multiple ? [...values, ...urls] : urls[0]);
    } catch (err) { setError(err.message); }
    setBusy(false);
  }
  return (
    <div>
      <label className={labelCls}>{label} {apiMode ? '(Cloudinary)' : '(demo preview)'}</label>
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-3 text-sm text-neutral-500 transition hover:border-brand-500 hover:bg-brand-50">
        <FileUp size={18} className="shrink-0 text-brand-700" />
        {busy ? 'Uploading…' : multiple ? 'Add images' : values.length ? 'Replace image' : 'Choose an image'}
        <input type="file" accept="image/*" multiple={multiple} className="hidden"
          onChange={(e) => e.target.files.length && handleFiles([...e.target.files])} />
      </label>
      {error && <p className="mt-2 text-[12px] font-medium text-rose-500">{error}</p>}
      {values.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {values.map((src, i) => (
            <span key={`${src}-${i}`} className="group relative">
              <img src={assetSrc(src)} alt="" className="h-16 w-16 rounded-xl object-cover" />
              <button type="button" aria-label="Remove image"
                onClick={() => onChange(multiple ? values.filter((_, j) => j !== i) : '')}
                className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-neutral-900 text-white opacity-0 transition group-hover:opacity-100">
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function RecordForm({ cfg, record, apiMode, onSubmit }) {
  const [form, setForm] = useState(() => ({ ...cfg.blank, ...(record || {}) }));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <form className="space-y-4" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setError('');
      const payload = { ...form };
      if (payload.slug && !record) {
        payload.slug = payload.slug.toLowerCase().trim().replace(/[^a-z0-9-]+/g, '-');
      }
      try { await onSubmit(payload); } catch (err) { setError(err.message); setBusy(false); }
    }}>
      {cfg.fields.map((field) => {
        const value = form[field.key];
        if (field.type === 'checkbox') {
          return (
            <label key={field.key} className="flex cursor-pointer items-center gap-3 rounded-xl bg-neutral-50 px-4 py-3 text-sm font-medium">
              <input type="checkbox" checked={Boolean(value)} onChange={(e) => set(field.key, e.target.checked)}
                className="h-4 w-4 accent-[#0d7245]" />
              {field.label}
            </label>
          );
        }
        if (field.type === 'image') {
          return <ImageField key={field.key} label={field.label} value={value} apiMode={apiMode}
            onChange={(v) => set(field.key, v)} />;
        }
        if (field.type === 'images') {
          return <ImageField key={field.key} label={field.label} value={value} apiMode={apiMode} multiple
            onChange={(v) => set(field.key, v.slice(0, 3))} />;
        }
        if (field.type === 'gallery') {
          return (
            <ImageField key={field.key} label={field.label} apiMode={apiMode} multiple
              value={(value || []).map((g) => g.src)}
              onChange={(srcs) => set(field.key, srcs.map((src) => ({
                src, alt: (value || []).find((g) => g.src === src)?.alt || form.title || '',
              })))} />
          );
        }
        if (field.type === 'lines') {
          return (
            <div key={field.key}>
              <label className={labelCls}>{field.label}</label>
              <textarea rows={5} className={inputCls} value={(value || []).join('\n')}
                onChange={(e) => set(field.key, e.target.value.split('\n'))}
                onBlur={(e) => set(field.key, e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))} />
            </div>
          );
        }
        if (field.type === 'textarea') {
          return (
            <div key={field.key}>
              <label className={labelCls}>{field.label}</label>
              <textarea rows={3} required={field.required} className={inputCls} value={value || ''}
                onChange={(e) => set(field.key, e.target.value)} />
            </div>
          );
        }
        if (field.type === 'select') {
          return (
            <div key={field.key}>
              <label className={labelCls}>{field.label}</label>
              <select className={inputCls} value={value || ''} onChange={(e) => set(field.key, e.target.value)}>
                {field.options.map((o) => <option key={o} value={o}>{o || '— none —'}</option>)}
              </select>
            </div>
          );
        }
        return (
          <div key={field.key}>
            <label className={labelCls}>{field.label}</label>
            <input type={field.type} required={field.required} className={inputCls}
              value={value ?? ''} disabled={field.key === 'slug' && Boolean(record)}
              onChange={(e) => set(field.key, field.type === 'number' ? Number(e.target.value) : e.target.value)} />
          </div>
        );
      })}
      {error && <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-600">{error}</p>}
      <button disabled={busy} className="w-full rounded-full bg-brand-800 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60">
        {busy ? 'Saving…' : record ? 'Save Changes' : `Add ${cfg.singular}`}
      </button>
    </form>
  );
}
function AboutPage({ about, onSave }) {
  const [form, setForm] = useState(about || demoAbout);
  useEffect(() => setForm(about || demoAbout), [about]);
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <PageShell title="About" subtitle="Headline, bio, highlights, and portrait shown on your portfolio.">
      <form className="space-y-4 rounded-2xl bg-white p-5" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
        <div>
          <label className={labelCls}>Headline</label>
          <input className={inputCls} value={form.headline || ''} onChange={(e) => set('headline', e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Bio</label>
          <textarea rows={4} className={inputCls} value={form.bio || ''} onChange={(e) => set('bio', e.target.value)} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Location</label>
            <input className={inputCls} value={form.location || ''} onChange={(e) => set('location', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Availability</label>
            <input className={inputCls} value={form.availability || ''} onChange={(e) => set('availability', e.target.value)} />
          </div>
        </div>
        <button type="submit" className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white">
          Save About
        </button>
      </form>
    </PageShell>
  );
}
function ProfilePage({ settings, apiHealth, apiMode, onSave, onLogin, onResetDemo }) {
  const [form, setForm] = useState(settings);
  useEffect(() => setForm(settings), [settings]);
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setStat = (key, value) => setForm((f) => ({ ...f, stats: { ...f.stats, [key]: Number(value) } }));
  const setSocial = (key, value) => setForm((f) => ({ ...f, socials: { ...f.socials, [key]: value } }));
  const rows = [
    ['Express API (Vercel Serverless)', apiHealth ? 'Reachable' : 'Not reachable — demo mode', Boolean(apiHealth)],
    ['MongoDB Atlas', apiHealth?.database === 'connected' ? 'Connected' : 'Add MONGODB_URI, then redeploy', apiHealth?.database === 'connected'],
    ['Cloudinary', apiHealth?.cloudinary === 'configured' ? 'Configured' : 'Add CLOUDINARY_* env vars, then redeploy', apiHealth?.cloudinary === 'configured'],
    ['Admin auth (JWT)', apiMode ? 'Logged in — live data' : 'Log in after setting ADMIN_* + JWT_SECRET', apiMode],
  ];
  return (
    <PageShell title="Profile & Settings" subtitle="Your name, stats, WhatsApp and social links on the website.">
      <div className="grid gap-3 xl:grid-cols-2">
        <form className="space-y-4 rounded-2xl bg-white p-5" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelCls}>Name</label>
              <input className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} /></div>
            <div><label className={labelCls}>WhatsApp (with country code)</label>
              <input className={inputCls} value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value.replace(/[^0-9]/g, ''))} /></div>
          </div>
          <div><label className={labelCls}>Role</label>
            <input className={inputCls} value={form.role} onChange={(e) => set('role', e.target.value)} /></div>
          <div><label className={labelCls}>Availability badge</label>
            <input className={inputCls} value={form.availability} onChange={(e) => set('availability', e.target.value)} /></div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className={labelCls}>Years experience</label>
              <input type="number" className={inputCls} value={form.stats.yearsExperience} onChange={(e) => setStat('yearsExperience', e.target.value)} /></div>
            <div><label className={labelCls}>Projects completed</label>
              <input type="number" className={inputCls} value={form.stats.projectsCompleted} onChange={(e) => setStat('projectsCompleted', e.target.value)} /></div>
            <div><label className={labelCls}>Happy clients</label>
              <input type="number" className={inputCls} value={form.stats.happyClients} onChange={(e) => setStat('happyClients', e.target.value)} /></div>
          </div>
          {['facebook', 'instagram', 'linkedin', 'behance'].map((key) => (
            <div key={key}>
              <label className={labelCls}>{key[0].toUpperCase() + key.slice(1)} URL</label>
              <input className={inputCls} value={form.socials[key]} onChange={(e) => setSocial(key, e.target.value)} />
            </div>
          ))}
          <button className="w-full rounded-full bg-brand-800 py-3 text-sm font-semibold text-white hover:bg-brand-700">Save Profile</button>
        </form>

        <div className="space-y-3">
          <div className="rounded-2xl bg-white p-5">
            <h3 className="mb-4 flex items-center gap-2 text-[15px] font-semibold"><Settings size={17} /> Backend connections</h3>
            <ul className="space-y-3">
              {rows.map(([name, note, ok]) => (
                <li key={name} className="flex items-center gap-3 rounded-2xl bg-neutral-50 px-4 py-3.5">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${ok ? 'bg-brand-500' : 'bg-amber-400'}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{name}</span>
                    <span className="block truncate text-[12px] text-neutral-400">{note}</span>
                  </span>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${ok ? 'bg-brand-50 text-brand-700' : 'bg-amber-50 text-amber-700'}`}>{ok ? 'Ready' : 'Setup'}</span>
                </li>
              ))}
            </ul>
            {!apiMode && <button onClick={onLogin} className="mt-5 w-full rounded-full bg-brand-800 py-3 text-sm font-semibold text-white hover:bg-brand-700">Admin Login</button>}
          </div>
          <div className="rounded-2xl bg-white p-5">
            <h3 className="mb-2 text-[15px] font-semibold">Reset demo data</h3>
            <p className="text-sm leading-relaxed text-neutral-500">Restore the dashboard demo to your website's current bundled content. Live MongoDB data is not affected.</p>
            <button onClick={onResetDemo} className="mt-4 rounded-full border border-neutral-800 px-5 py-2.5 text-[13px] font-semibold transition hover:bg-neutral-900 hover:text-white">
              Reset Demo Data
            </button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function HelpPage() {
  const steps = [
    ['1. Deploy this ZIP to your existing Vercel project', 'Replace the code in the project behind madebyrakib.vercel.app (same GitHub repo or a fresh import into that project) so your domain stays the same. The portfolio design is unchanged; the dashboard lives at madebyrakib.vercel.app/admin.'],
    ['2. MongoDB Atlas', 'Create a free cluster, add a database user, allow network access (0.0.0.0/0 for Vercel), and copy the connection string into MONGODB_URI. Then run npm run seed once locally to load your current website content into MongoDB.'],
    ['3. Cloudinary', 'Copy Cloud Name, API Key and API Secret into the CLOUDINARY_* variables. Project covers, gallery designs, service previews and carousel images upload there.'],
    ['4. Admin login', 'Run npm run hash-password -- "your-password", then set ADMIN_EMAIL, ADMIN_PASSWORD_HASH and a long random JWT_SECRET in Vercel → Settings → Environment Variables, and redeploy. Log in at /admin — the DEMO MODE banner disappears and edits go live on the website within a minute.'],
  ];
  return (
    <PageShell title="Help" subtitle="Connect MongoDB Atlas, Cloudinary and Vercel in four steps.">
      <div className="grid gap-3 sm:grid-cols-2">
        {steps.map(([title, body]) => (
          <div key={title} className="rounded-2xl bg-white p-5">
            <h3 className="text-[15px] font-bold text-brand-800">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">{body}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

function LoginCard({ apiHealth, onDone }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <div className="w-full max-w-[420px] rounded-[28px] bg-[#fbfcfb] p-7 sm:p-9">
      <Logo />
      <h1 className="mt-8 text-[26px] font-semibold tracking-tight">Welcome back, Rakib</h1>
      <p className="mt-1 text-sm text-neutral-400">Log in to manage madebyrakib.vercel.app.</p>
      <form className="mt-6 space-y-4" onSubmit={async (e) => {
        e.preventDefault(); setBusy(true); setError('');
        try {
          const res = await api('/auth/login', { method: 'POST', body: { email, password } });
          setToken(res.data.token);
          onDone('Logged in. Live MongoDB data is now active.');
        } catch (err) { setError(err.message); setBusy(false); }
      }}>
        <div><label className={labelCls}>Admin email</label>
          <input required type="email" autoFocus className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com" /></div>
        <div><label className={labelCls}>Password</label>
          <input required type="password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" /></div>
        {error && <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-600">{error}</p>}
        {!apiHealth && <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-[13px] font-medium text-amber-800">Backend not connected yet — use demo mode, or add the env vars from .env.example and redeploy.</p>}
        <button disabled={busy} className="w-full rounded-full bg-brand-800 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60">
          {busy ? 'Logging in…' : 'Log In'}
        </button>
      </form>
      <button onClick={() => onDone('Demo mode — your current website content, edits saved in this browser.')}
        className="mt-3 w-full rounded-full border border-neutral-800 bg-white py-3 text-sm font-semibold transition hover:bg-neutral-900 hover:text-white">
        Continue in Demo Mode
      </button>
      <a href="/" className="mt-4 block text-center text-[13px] font-semibold text-brand-700 hover:underline">← Back to website</a>
    </div>
  );
}
