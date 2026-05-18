// TaskFlow icons — Tabler-style outline (stroke-based)
// All sized via parent style; default 18px

const Ico = ({ size = 18, stroke = 'currentColor', children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {children}
  </svg>
);

const IcMic       = (p) => <Ico {...p}><path d="M9 4.5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0v-7Z"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/><path d="M8 21h8"/></Ico>;
const IcMicSolid  = (p) => <Ico {...p}><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" fill={p.solid || 'currentColor'} stroke="none"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/><path d="M8 21h8"/></Ico>;
const IcStop      = (p) => <Ico {...p}><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/></Ico>;
const IcPlay      = (p) => <Ico {...p}><path d="M7 4v16l13-8Z" fill="currentColor" stroke="none"/></Ico>;
const IcPause     = (p) => <Ico {...p}><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/></Ico>;
const IcHome      = (p) => <Ico {...p}><path d="M5 12 12 5l7 7"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></Ico>;
const IcList      = (p) => <Ico {...p}><path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><circle cx="5" cy="6" r="1.2" fill="currentColor"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="5" cy="18" r="1.2" fill="currentColor"/></Ico>;
const IcSettings  = (p) => <Ico {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c.1.6.5 1 1 1.2"/></Ico>;
const IcBell      = (p) => <Ico {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9Z"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></Ico>;
const IcSearch    = (p) => <Ico {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></Ico>;
const IcPlus      = (p) => <Ico {...p}><path d="M12 5v14"/><path d="M5 12h14"/></Ico>;
const IcCheck     = (p) => <Ico {...p}><path d="m5 12 5 5L20 7"/></Ico>;
const IcX         = (p) => <Ico {...p}><path d="m6 6 12 12"/><path d="m18 6-12 12"/></Ico>;
const IcChevron   = (p) => <Ico {...p}><path d="m9 6 6 6-6 6"/></Ico>;
const IcChevronL  = (p) => <Ico {...p}><path d="m15 6-6 6 6 6"/></Ico>;
const IcChevronD  = (p) => <Ico {...p}><path d="m6 9 6 6 6-6"/></Ico>;
const IcCalendar  = (p) => <Ico {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/></Ico>;
const IcClock     = (p) => <Ico {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Ico>;
const IcTag       = (p) => <Ico {...p}><path d="M12 3H5a2 2 0 0 0-2 2v7l9 9 9-9-9-9Z"/><circle cx="8" cy="8" r="1.4"/></Ico>;
const IcFlag      = (p) => <Ico {...p}><path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/></Ico>;
const IcTrash     = (p) => <Ico {...p}><path d="M4 7h16"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M5 7l1 13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-13"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></Ico>;
const IcEdit      = (p) => <Ico {...p}><path d="M4 20h4l10-10-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/></Ico>;
const IcUpload    = (p) => <Ico {...p}><path d="M12 4v12"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/></Ico>;
const IcMore      = (p) => <Ico {...p}><circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/></Ico>;
const IcGrip      = (p) => <Ico {...p}><circle cx="9" cy="6" r="1.2" fill="currentColor"/><circle cx="15" cy="6" r="1.2" fill="currentColor"/><circle cx="9" cy="12" r="1.2" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="18" r="1.2" fill="currentColor"/><circle cx="15" cy="18" r="1.2" fill="currentColor"/></Ico>;
const IcSparkle   = (p) => <Ico {...p}><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m6 6 2.5 2.5"/><path d="m15.5 15.5 2.5 2.5"/><path d="m18 6-2.5 2.5"/><path d="M8.5 15.5 6 18"/></Ico>;
const IcUser      = (p) => <Ico {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></Ico>;
const IcShield    = (p) => <Ico {...p}><path d="M12 3 4 6v6c0 4.5 3.5 8 8 9 4.5-1 8-4.5 8-9V6l-8-3Z"/></Ico>;
const IcMoon      = (p) => <Ico {...p}><path d="M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10Z"/></Ico>;
const IcGlobe     = (p) => <Ico {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></Ico>;
const IcChart     = (p) => <Ico {...p}><path d="M4 20V8"/><path d="M10 20V4"/><path d="M16 20v-9"/><path d="M22 20H2"/></Ico>;
const IcFire      = (p) => <Ico {...p}><path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4-1 2 0 4 1 4 0-3 1-7 2-10Z"/></Ico>;
const IcInfo      = (p) => <Ico {...p}><circle cx="12" cy="12" r="9"/><path d="M12 8v.01"/><path d="M11 12h1v5h1"/></Ico>;
const IcFolder    = (p) => <Ico {...p}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></Ico>;
const IcWaveSm    = (p) => <Ico {...p}><path d="M4 12h2"/><path d="M8 9v6"/><path d="M12 6v12"/><path d="M16 9v6"/><path d="M20 12h-2"/></Ico>;

Object.assign(window, {
  Ico,
  IcMic, IcMicSolid, IcStop, IcPlay, IcPause,
  IcHome, IcList, IcSettings, IcBell, IcSearch, IcPlus,
  IcCheck, IcX, IcChevron, IcChevronL, IcChevronD,
  IcCalendar, IcClock, IcTag, IcFlag, IcTrash, IcEdit, IcUpload,
  IcMore, IcGrip, IcSparkle, IcUser, IcShield, IcMoon, IcGlobe, IcChart, IcFire, IcInfo, IcFolder, IcWaveSm,
});
