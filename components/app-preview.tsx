"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  ClipboardCheck,
  CloudOff,
  Download,
  FileText,
  Gauge,
  History,
  Inbox,
  LayoutDashboard,
  Lock,
  MapPin,
  Menu,
  Moon,
  Package,
  PanelLeft,
  PanelLeftOpen,
  Radar,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { LogoMark } from "@/components/logo";
import styles from "./app-preview.module.css";

type Screen =
  | "dashboard"
  | "inbox"
  | "review"
  | "runs"
  | "applications"
  | "profile"
  | "settings";

type JobStatus =
  | "discovered"
  | "ready_to_apply"
  | "skipped"
  | "archived"
  | "applied";

type Job = {
  id: string;
  company: string;
  title: string;
  location: string;
  workplace: string;
  source: string;
  salary: string;
  score: number;
  found: string;
  status: JobStatus;
};

type ApplicationStatus = "PAUSED_FOR_REVIEW" | "APPLIED";

type Application = {
  id: string;
  jobId: string;
  company: string;
  title: string;
  status: ApplicationStatus;
  platform: string;
  date: string;
  note: string;
};

const navItems: Array<{ id: Screen; label: string; icon: LucideIcon }> = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inbox", label: "Inbox", icon: Inbox },
  { id: "review", label: "Review", icon: ClipboardCheck },
  { id: "runs", label: "Runs", icon: Radar },
  { id: "applications", label: "Applications", icon: History },
  { id: "profile", label: "Profile", icon: UserRound },
];

const initialJobs: Job[] = [
  {
    id: "northwind",
    company: "Northwind",
    title: "Senior Frontend Engineer",
    location: "Remote — US",
    workplace: "Remote",
    source: "greenhouse",
    salary: "$165k – $195k",
    score: 91,
    found: "Dec 24",
    status: "ready_to_apply",
  },
  {
    id: "halcyon",
    company: "Halcyon",
    title: "ML Platform Engineer",
    location: "New York — Hybrid",
    workplace: "Hybrid",
    source: "lever",
    salary: "$180k – $220k",
    score: 84,
    found: "Dec 23",
    status: "discovered",
  },
  {
    id: "fieldnote",
    company: "Fieldnote",
    title: "Staff Software Engineer",
    location: "Remote — Global",
    workplace: "Remote",
    source: "ashby",
    salary: "$175k – $205k",
    score: 88,
    found: "Dec 22",
    status: "ready_to_apply",
  },
  {
    id: "cinder",
    company: "Cinder",
    title: "Product Designer",
    location: "Remote — EU",
    workplace: "Remote",
    source: "greenhouse",
    salary: "€85k – €105k",
    score: 67,
    found: "Dec 22",
    status: "discovered",
  },
  {
    id: "linear",
    company: "Linear",
    title: "Design Engineer",
    location: "Remote — US",
    workplace: "Remote",
    source: "ashby",
    salary: "$170k – $200k",
    score: 93,
    found: "Dec 21",
    status: "ready_to_apply",
  },
  {
    id: "vercel",
    company: "Vercel",
    title: "Frontend Engineer, AI",
    location: "Remote — US",
    workplace: "Remote",
    source: "greenhouse",
    salary: "$160k – $190k",
    score: 86,
    found: "Dec 21",
    status: "discovered",
  },
  {
    id: "raycast",
    company: "Raycast",
    title: "Product Engineer",
    location: "Remote — EU",
    workplace: "Remote",
    source: "lever",
    salary: "€95k – €125k",
    score: 79,
    found: "Dec 20",
    status: "discovered",
  },
  {
    id: "framer",
    company: "Framer",
    title: "Design Systems Engineer",
    location: "Amsterdam",
    workplace: "Hybrid",
    source: "ashby",
    salary: "€90k – €115k",
    score: 74,
    found: "Dec 20",
    status: "discovered",
  },
];

const initialApplications: Application[] = [
  {
    id: "app-halcyon",
    jobId: "halcyon",
    company: "Halcyon",
    title: "ML Platform Engineer",
    status: "PAUSED_FOR_REVIEW",
    platform: "Lever",
    date: "Dec 24",
    note: "Form filled — paused before Submit",
  },
  {
    id: "app-fieldnote",
    jobId: "fieldnote",
    company: "Fieldnote",
    title: "Staff Software Engineer",
    status: "APPLIED",
    platform: "Manual",
    date: "Dec 22",
    note: "Recorded manual application",
  },
];

const chartBars = [
  { day: "Fri", value: 0 },
  { day: "Sat", value: 0 },
  { day: "Sun", value: 2 },
  { day: "Mon", value: 2 },
  { day: "Tue", value: 2 },
  { day: "Wed", value: 1 },
  { day: "Thu", value: 1 },
];

const calendarDays = [
  { label: "Mon", date: 21 },
  { label: "Tue", date: 22 },
  { label: "Wed", date: 23 },
  { label: "Thu", date: 24 },
  { label: "Fri", date: 25 },
  { label: "Sat", date: 26 },
  { label: "Sun", date: 27 },
];

const runStages = ["Queued", "Navigating", "Answering", "Paused for review", "Submitted"];

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

const avatarTones = [
  "color-mix(in srgb, #cbb79a 30%, var(--pv-surface-2))",
  "color-mix(in srgb, #74c493 26%, var(--pv-surface-2))",
  "color-mix(in srgb, #e0b45c 26%, var(--pv-surface-2))",
  "color-mix(in srgb, #e0866f 24%, var(--pv-surface-2))",
];

function companyTone(name: string) {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) | 0;
  }
  return { backgroundColor: avatarTones[Math.abs(hash) % avatarTones.length] };
}

function scoreTone(score: number) {
  if (score >= 85) return styles.scoreHigh;
  if (score >= 75) return styles.scoreMid;
  return styles.scoreLow;
}

function ScoreChip({ score }: { score: number }) {
  return <span className={`${styles.scoreChip} ${scoreTone(score)}`}>{score}</span>;
}

function statusLabel(status: JobStatus) {
  return status.replaceAll("_", " ");
}

function fieldList(company: string, title: string) {
  return `${company} is looking for a ${title} to join a small, product-minded team.

What you will do
• Own features end to end, from discovery through shipped polish.
• Work closely with design and infrastructure to keep the product fast and clear.
• Raise the bar for accessibility, testing and documentation.

What we look for
• Strong product judgement and clear written communication.
• Experience with modern TypeScript, React and web platform fundamentals.
• Curiosity about local-first tools and thoughtful automation.`;
}

export function AppPreview() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<"job" | "score" | "artifacts">("job");
  const [period, setPeriod] = useState<"Week" | "2 weeks" | "4 weeks">("Week");
  const [selectedDay, setSelectedDay] = useState(24);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [discovering, setDiscovering] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [appFilter, setAppFilter] = useState<"all" | "PAUSED_FOR_REVIEW" | "APPLIED">("all");
  const [summary, setSummary] = useState(
    "Senior frontend engineer building calm, local-first interfaces. I care about accessibility, design systems and shipping the last 10%."
  );
  const [scheduleOn, setScheduleOn] = useState(true);
  const [intervalMinutes, setIntervalMinutes] = useState("5");
  const [dailyCap, setDailyCap] = useState("50");
  const discoverTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (discoverTimer.current) window.clearTimeout(discoverTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2300);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const shortlistedCount = jobs.filter((job) => job.status === "ready_to_apply").length;
  const pausedApplications = applications.filter((app) => app.status === "PAUSED_FOR_REVIEW");
  const submittedCount = applications.filter((app) => app.status === "APPLIED").length;
  const selectedJob = jobs.find((job) => job.id === selectedJobId) ?? null;

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return jobs.filter((job) => {
      if (query) {
        const haystack = `${job.title} ${job.company} ${job.location}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (statusFilter !== "all" && job.status !== statusFilter) return false;
      if (sourceFilter !== "all" && job.source !== sourceFilter) return false;
      if (remoteOnly && job.workplace !== "Remote") return false;
      return true;
    });
  }, [jobs, search, statusFilter, sourceFilter, remoteOnly]);

  const visibleApplications = useMemo(
    () => applications.filter((app) => appFilter === "all" || app.status === appFilter),
    [applications, appFilter]
  );

  const runDiscover = () => {
    if (discovering) return;
    setDiscovering(true);
    setToast("Checking company boards…");
    discoverTimer.current = window.setTimeout(() => {
      setDiscovering(false);
      setToast("Sweep complete · 48 roles deduped and scored");
    }, 1400);
  };

  const openJob = (jobId: string) => {
    setSelectedJobId(jobId);
    setDetailTab("job");
    setScreen("inbox");
    setPaletteOpen(false);
  };

  const openScreen = (next: Screen) => {
    setScreen(next);
    setMenuOpen(false);
    setPaletteOpen(false);
    if (next !== "inbox") setSelectedJobId(null);
  };

  const updateJobStatus = (jobId: string, nextStatus: JobStatus) => {
    if (nextStatus === "applied") {
      const job = jobs.find((item) => item.id === jobId);
      if (!job) return;
      setJobs((items) =>
        items.map((item) => (item.id === jobId ? { ...item, status: "applied" } : item))
      );
      setApplications((items) => {
        if (items.some((app) => app.jobId === jobId && app.status === "APPLIED")) return items;
        return [
          {
            id: `app-${jobId}`,
            jobId,
            company: job.company,
            title: job.title,
            status: "APPLIED",
            platform: "Manual",
            date: "Today",
            note: "Recorded manual application",
          },
          ...items,
        ];
      });
      setToast("Application recorded in local history");
      return;
    }
    setJobs((items) =>
      items.map((item) => (item.id === jobId ? { ...item, status: nextStatus } : item))
    );
    const label: Record<JobStatus, string> = {
      discovered: "Moved back to inbox",
      ready_to_apply: "Shortlisted for review",
      skipped: "Skipped",
      archived: "Archived",
      applied: "Recorded",
    };
    setToast(label[nextStatus]);
  };

  const exportCsv = () => {
    const rows = [
      ["Company", "Role", "Status", "Platform", "Updated"],
      ...applications.map((app) => [app.company, app.title, app.status, app.platform, app.date]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "jobseeker-sample-applications.csv";
    link.click();
    URL.revokeObjectURL(url);
    setToast("Sample CSV exported");
  };

  const paletteActions: Array<{ label: string; hint: string; icon: LucideIcon; run: () => void }> = [
    ...navItems.map((item) => ({
      label: item.label,
      hint: "Navigate",
      icon: item.icon,
      run: () => openScreen(item.id),
    })),
    {
      label: "Settings",
      hint: "Navigate",
      icon: Settings,
      run: () => openScreen("settings"),
    },
    {
      label: "Discover jobs",
      hint: "Action",
      icon: RefreshCw,
      run: () => {
        setPaletteOpen(false);
        runDiscover();
      },
    },
  ];

  const paletteResults = paletteActions.filter((item) =>
    `${item.label} ${item.hint}`.toLowerCase().includes(paletteQuery.trim().toLowerCase())
  );
  const paletteJobs = jobs.filter((job) =>
    `${job.title} ${job.company}`.toLowerCase().includes(paletteQuery.trim().toLowerCase())
  );

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setSourceFilter("all");
    setRemoteOnly(false);
  };

  const filtersActive =
    search.trim() !== "" || statusFilter !== "all" || sourceFilter !== "all" || remoteOnly;

  const renderDashboard = () => (
    <>
      <div className={styles.pageHead}>
        <div>
          <h3 className={styles.pageTitle}>Dashboard</h3>
        </div>
        <div className={styles.topActions}>
          <button
            type="button"
            className={styles.searchPill}
            onClick={() => setPaletteOpen(true)}
            aria-label="Search jobs and actions"
          >
            <Search size={13} />
            <span>Search jobs and actions</span>
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => openScreen("review")}
            aria-label={`${pausedApplications.length} pending reviews`}
            title="Pending reviews"
          >
            <Bell size={14} />
            {pausedApplications.length > 0 && <span className={styles.notifyDot} />}
          </button>
          <span className={styles.avatar} aria-hidden="true">
            A
          </span>
        </div>
      </div>

      <div className={styles.periodRow}>
        {(["Week", "2 weeks", "4 weeks"] as const).map((option) => (
          <button
            key={option}
            type="button"
            className={`${styles.pill} ${period === option ? styles.pillActive : ""}`}
            aria-pressed={period === option}
            onClick={() => setPeriod(option)}
          >
            {option}
          </button>
        ))}
        <span className={styles.datePill}>
          <ChevronRight size={11} style={{ transform: "rotate(180deg)" }} />
          Dec 18 – Dec 24, 2026
        </span>
      </div>

      <div className={styles.metrics}>
        <button
          type="button"
          className={`${styles.metric} ${styles.metricActive}`}
          onClick={() => {
            clearFilters();
            openScreen("inbox");
          }}
        >
          <span className={styles.metricLabel}>Jobs found</span>
          <span className={styles.metricNum}>{jobs.length}</span>
          <span className={styles.metricHint}>{jobs.length} in selected period</span>
        </button>
        <button
          type="button"
          className={styles.metric}
          onClick={() => {
            clearFilters();
            setStatusFilter("ready_to_apply");
            openScreen("inbox");
          }}
        >
          <span className={styles.metricLabel}>Shortlisted</span>
          <span className={styles.metricNum}>{shortlistedCount}</span>
          <span className={styles.metricHint}>Ready to apply</span>
        </button>
        <button type="button" className={styles.metric} onClick={() => openScreen("review")}>
          <span className={styles.metricLabel}>Needs review</span>
          <span className={styles.metricNum}>{pausedApplications.length}</span>
          <span className={styles.metricHint}>Awaiting approval</span>
        </button>
        <button
          type="button"
          className={styles.metric}
          onClick={() => {
            setAppFilter("APPLIED");
            openScreen("applications");
          }}
        >
          <span className={styles.metricLabel}>Submitted</span>
          <span className={styles.metricNum}>{submittedCount}</span>
          <span className={styles.metricHint}>All applications sent</span>
        </button>
      </div>

      <div className={styles.gridTwo}>
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h4 className={styles.cardTitle}>Jobs discovered</h4>
            <button
              type="button"
              className={styles.roundBtn}
              onClick={() => openScreen("inbox")}
              aria-label="Open inbox"
            >
              <ArrowUpRight size={12} />
            </button>
          </div>
          <div className={styles.chart} aria-label="Jobs discovered by day">
            {chartBars.map((bar) => (
              <button
                key={bar.day}
                type="button"
                className={styles.barCol}
                onClick={() => setToast(`${bar.day}: ${bar.value} jobs discovered`)}
                aria-label={`${bar.day}, ${bar.value} jobs`}
              >
                <span className={styles.barValue}>{bar.value}</span>
                <span
                  className={`${styles.bar} ${bar.value === 0 ? styles.barMuted : ""}`}
                  style={{ height: `${bar.value === 0 ? 4 : bar.value * 38 + 16}px` }}
                />
                <span className={styles.barLabel}>{bar.day}</span>
              </button>
            ))}
          </div>
          <div className={styles.chartFoot}>
            <span>48 companies · 50 per day</span>
            <button type="button" className={styles.linkBtn} onClick={() => openScreen("settings")}>
              {scheduleOn ? `Every ${intervalMinutes} min` : "Manual"}
              <Settings size={10} />
            </button>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.calHead}>
            <button
              type="button"
              className={styles.calNav}
              onClick={() => setToast("Previous week is available in the desktop app")}
              aria-label="Previous week"
            >
              <ChevronLeft size={13} />
            </button>
            <span className={styles.calMonth}>December 2026</span>
            <button
              type="button"
              className={styles.calNav}
              onClick={() => setToast("Next week is available in the desktop app")}
              aria-label="Next week"
            >
              <ChevronRight size={13} />
            </button>
          </div>
          <div className={styles.calGrid}>
            {calendarDays.map((day) => (
              <span key={`label-${day.date}`} className={styles.calDayLabel}>
                {day.label}
              </span>
            ))}
            {calendarDays.map((day) => (
              <button
                key={day.date}
                type="button"
                className={`${styles.calDay} ${selectedDay === day.date ? styles.calSelected : ""}`}
                aria-pressed={selectedDay === day.date}
                onClick={() => setSelectedDay(day.date)}
              >
                {day.date}
              </button>
            ))}
          </div>
          <div className={styles.todayCard}>
            <div>
              <div className={styles.todayTitle}>Applications today</div>
              <div className={styles.todaySub}>Direct 0/40 · LinkedIn 0/25</div>
            </div>
            <div
              className={styles.ring}
              style={{
                background:
                  "conic-gradient(var(--pv-accent) 0 10%, var(--pv-surface-2) 10% 100%)",
              }}
            >
              <span className={styles.ringInner}>
                <span>
                  0<small>of 20</small>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.rowCard}>
        <div className={styles.cardHead}>
          <h4 className={styles.cardTitle}>Recently discovered</h4>
          <div style={{ display: "flex", gap: 6 }}>
            <button
              type="button"
              className={styles.roundBtn}
              onClick={runDiscover}
              aria-label="Discover jobs"
              title="Discover jobs"
            >
              <RefreshCw size={12} className={discovering ? styles.spin : undefined} />
            </button>
            <button
              type="button"
              className={styles.roundBtn}
              onClick={() => openScreen("inbox")}
              aria-label="Open inbox"
            >
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>
        <div className={styles.tableHead} style={{ marginTop: 8 }}>
          <span>Role</span>
          <span>Company</span>
          <span>Found</span>
          <span>Match</span>
        </div>
        <div className={styles.recentList}>
          {jobs.slice(0, 4).map((job) => (
            <button
              key={job.id}
              type="button"
              className={styles.recentRow}
              onClick={() => openJob(job.id)}
            >
              <span className={styles.jobCell}>
                <span className={styles.jobAvatar} style={companyTone(job.company)}>{job.company.slice(0, 1)}</span>
                <span className={styles.jobText}>
                  <span className={styles.jobTitle}>{job.title}</span>
                  <span className={styles.jobMeta} style={{ display: "block" }}>
                    {job.location}
                  </span>
                </span>
              </span>
              <span className={styles.cellMuted}>{job.company}</span>
              <span className={`${styles.cellMuted} ${styles.cellRight}`}>{job.found}</span>
              <span className={styles.cellRight}>
                <ScoreChip score={job.score} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {pausedApplications.length > 0 && (
        <div className={styles.latestCard}>
          <div>
            <div className={styles.latestKicker}>Latest application</div>
            <div className={styles.latestTitle}>
              {pausedApplications[0].company} · {pausedApplications[0].title}
            </div>
            <div className={styles.latestSub}>{pausedApplications[0].note}</div>
          </div>
          <div className={styles.latestActions}>
            <button type="button" className={styles.ghostBtn} onClick={() => openScreen("review")}>
              Review queue
            </button>
            <button type="button" className={styles.ghostBtn} onClick={() => openScreen("runs")}>
              Open run
            </button>
          </div>
        </div>
      )}
    </>
  );

  const renderInbox = () => {
    if (selectedJob) {
      return (
        <div className={styles.detail} style={{ marginTop: 4 }}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={() => {
              setSelectedJobId(null);
              setDetailTab("job");
            }}
          >
            <ArrowLeft size={11} />
            Back to inbox
          </button>
          <div className={styles.detailTop}>
            <div className={styles.detailIdentity}>
              <span className={styles.detailAvatar} style={companyTone(selectedJob.company)}>{selectedJob.company.slice(0, 1)}</span>
              <div style={{ minWidth: 0 }}>
                <h3 className={styles.detailTitle}>{selectedJob.title}</h3>
                <div className={styles.detailMeta}>
                  <span>
                    <Briefcase size={10} />
                    {selectedJob.company}
                  </span>
                  <span>
                    <MapPin size={10} />
                    {selectedJob.location}
                  </span>
                  <span>
                    via {capitalize(selectedJob.source)} · found {selectedJob.found}
                  </span>
                </div>
              </div>
            </div>
            <div className={styles.detailChips}>
              <ScoreChip score={selectedJob.score} />
              <span
                className={`${styles.statusChip} ${
                  selectedJob.status === "ready_to_apply" ? styles.statusReady : ""
                }`}
              >
                {statusLabel(selectedJob.status)}
              </span>
              <span className={styles.reasonChip}>{selectedJob.salary}</span>
            </div>
          </div>

          <div className={styles.detailTabs} role="tablist" aria-label="Job sections">
            {(
              [
                ["job", "Job", FileText],
                ["score", "Score", Gauge],
                ["artifacts", "Artifacts", Package],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={detailTab === id}
                className={`${styles.detailTab} ${detailTab === id ? styles.detailTabActive : ""}`}
                onClick={() => setDetailTab(id)}
              >
                <Icon size={11} />
                {label}
              </button>
            ))}
          </div>

          <div className={styles.detailBody}>
            {detailTab === "job" && (
              <>
                <div className={styles.actionRow}>
                  <button
                    type="button"
                    className={styles.ghostBtn}
                    onClick={() => setToast("Open posting is available in the desktop app")}
                  >
                    Open posting
                    <ArrowUpRight size={11} />
                  </button>
                  {selectedJob.status !== "ready_to_apply" &&
                    selectedJob.status !== "applied" && (
                      <button
                        type="button"
                        className={styles.primaryBtn}
                        onClick={() => updateJobStatus(selectedJob.id, "ready_to_apply")}
                      >
                        Shortlist
                      </button>
                    )}
                  {selectedJob.status === "ready_to_apply" && (
                    <>
                      <button
                        type="button"
                        className={styles.ghostBtn}
                        onClick={() => updateJobStatus(selectedJob.id, "skipped")}
                      >
                        Skip
                      </button>
                      <button
                        type="button"
                        className={styles.ghostBtn}
                        onClick={() => updateJobStatus(selectedJob.id, "archived")}
                      >
                        Archive
                      </button>
                      <button
                        type="button"
                        className={styles.primaryBtn}
                        onClick={() => updateJobStatus(selectedJob.id, "applied")}
                      >
                        Record manual application
                      </button>
                    </>
                  )}
                  {(selectedJob.status === "skipped" || selectedJob.status === "archived") && (
                    <button
                      type="button"
                      className={styles.ghostBtn}
                      onClick={() => updateJobStatus(selectedJob.id, "discovered")}
                    >
                      Restore
                    </button>
                  )}
                  {selectedJob.status === "applied" && (
                    <span className={styles.statusChip}>Recorded manually</span>
                  )}
                </div>
                <div className={styles.reasonChips}>
                  {["TypeScript", "React", "Design systems", "Next.js"].map((reason) => (
                    <span key={reason} className={styles.reasonChip}>
                      {reason}
                    </span>
                  ))}
                </div>
                <div className={styles.descBox}>
                  <pre className={styles.desc}>
                    {fieldList(selectedJob.company, selectedJob.title)}
                  </pre>
                </div>
              </>
            )}

            {detailTab === "score" && (
              <>
                <div className={styles.scoreOverview}>
                  <div className={styles.scoreBig}>
                    {selectedJob.score}
                    <small>/100</small>
                  </div>
                  <div className={styles.scoreCopy}>
                    Match score computed locally from your verified profile and skills.
                    <small>
                      The optional Python worker can add weighted component breakdowns.
                    </small>
                  </div>
                </div>
                <div className={styles.barsGrid}>
                  {[
                    ["Skills", 96],
                    ["Seniority", 94],
                    ["Domain", 88],
                    ["Location", 100],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div className={styles.barCaption}>
                        <span>{label}</span>
                        <span>{value}</span>
                      </div>
                      <div className={styles.barLine}>
                        <div className={styles.barFill} style={{ width: `${Number(value) * 0.92}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detailTab === "artifacts" && (
              <div className={styles.artifactEmpty}>
                <span className={styles.emptyMark}>
                  <Package size={15} />
                </span>
                <div>
                  <strong>No tailored artifacts yet</strong>
                  Tailor this job with the connected worker to generate a resume and cover
                  letter you can review.
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <>
        <div className={styles.inboxHead}>
          <div>
            <span
              className={styles.latestKicker}
              style={{ display: "inline-block", marginBottom: 5 }}
            >
              Discovery
            </span>
            <h3 className={styles.pageTitle}>Job inbox</h3>
            <p className={styles.pageSub}>
              Open a role to see its match score and job description.
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className={styles.countHero}>
              <span className={styles.countNum}>{jobs.length}</span>
              <span className={styles.countLabel}>
                jobs
                <br />
                discovered
              </span>
            </div>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={runDiscover}
              disabled={discovering}
            >
              <RefreshCw size={12} className={discovering ? styles.spin : undefined} />
              Discover jobs
            </button>
          </div>
        </div>

        <div className={styles.filterBar}>
          <label className={styles.inputWrap}>
            <Search size={12} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Role, company or location"
              aria-label="Search jobs"
            />
          </label>
          <select
            className={styles.select}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Job stage"
          >
            <option value="all">All stages</option>
            <option value="discovered">Discovered</option>
            <option value="ready_to_apply">Ready to apply</option>
            <option value="skipped">Skipped</option>
            <option value="archived">Archived</option>
            <option value="applied">Applied</option>
          </select>
          <select
            className={styles.select}
            value={sourceFilter}
            onChange={(event) => setSourceFilter(event.target.value)}
            aria-label="Job board"
          >
            <option value="all">All boards</option>
            <option value="greenhouse">Greenhouse</option>
            <option value="lever">Lever</option>
            <option value="ashby">Ashby</option>
          </select>
          <label className={styles.checkPill}>
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={(event) => setRemoteOnly(event.target.checked)}
            />
            Remote
          </label>
          {filtersActive && (
            <button type="button" className={styles.ghostBtn} onClick={clearFilters}>
              Reset
            </button>
          )}
        </div>

        <div className={styles.jobsPanel}>
          <div className={styles.jobsPanelHead}>
            <span>Role</span>
            <span>Source</span>
            <span>Score</span>
            <span>Found</span>
          </div>
          {filteredJobs.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={styles.emptyMark}>
                <Inbox size={15} />
              </span>
              <strong style={{ color: "var(--pv-text)" }}>No matching jobs</strong>
              <span>Try clearing the filters to see the full inbox.</span>
              <button type="button" className={styles.ghostBtn} onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <button
                key={job.id}
                type="button"
                className={styles.jobRow}
                onClick={() => openJob(job.id)}
              >
                <span className={styles.jobCell}>
                  <span className={styles.jobAvatar} style={companyTone(job.company)}>{job.company.slice(0, 1)}</span>
                  <span className={styles.jobText}>
                    <span className={styles.jobTitle}>{job.title}</span>
                    <span className={styles.jobMeta} style={{ display: "block" }}>
                      {job.company} · {job.location}
                    </span>
                  </span>
                </span>
                <span className={styles.jobSource}>{job.source}</span>
                <span className={styles.cellRight}>
                  <ScoreChip score={job.score} />
                </span>
                <span className={`${styles.cellMuted} ${styles.cellRight}`}>{job.found}</span>
              </button>
            ))
          )}
        </div>
      </>
    );
  };

  const renderReview = () => (
    <>
      <div className={styles.pageHead}>
        <div>
          <h3 className={styles.pageTitle}>Review queue</h3>
          <p className={styles.pageSub}>
            Every application pauses here before Submit. Read what was filled, then decide.
          </p>
        </div>
        <span className={`${styles.statusChip} ${styles.statusPaused}`}>
          {pausedApplications.length} waiting
        </span>
      </div>
      {pausedApplications.length === 0 ? (
        <div className={styles.reviewCard} style={{ gridTemplateColumns: "1fr" }}>
          <div className={styles.emptyState}>
            <span className={styles.emptyMark}>
              <ClipboardCheck size={15} />
            </span>
            <strong style={{ color: "var(--pv-text)" }}>Nothing waiting for review</strong>
            <span>Start assisted filling from a shortlisted role to see it here.</span>
            <button type="button" className={styles.ghostBtn} onClick={() => openScreen("inbox")}>
              Browse jobs
            </button>
          </div>
        </div>
      ) : (
        pausedApplications.map((app) => (
          <div key={app.id} className={styles.reviewCard}>
            <div className={styles.reviewMain}>
              <span className={styles.reviewIcon}>
                <ShieldCheck size={15} />
              </span>
              <div style={{ minWidth: 0 }}>
                <div className={styles.reviewTitle}>
                  {app.title} · {app.company}
                </div>
                <div className={styles.reviewSub}>{app.note}</div>
                <div className={styles.reviewMeta}>
                  <span className={`${styles.statusChip} ${styles.statusPaused}`}>
                    Paused for review
                  </span>
                  <span className={styles.reasonChip}>via {app.platform}</span>
                  <span className={styles.reasonChip}>Updated {app.date}</span>
                </div>
              </div>
            </div>
            <div className={styles.reviewSide}>
              <button type="button" className={styles.primaryBtn} onClick={() => openScreen("runs")}>
                Open run
              </button>
              <button
                type="button"
                className={styles.ghostBtn}
                onClick={() => setToast("Review opens in the visible browser in the desktop app")}
              >
                Review form
              </button>
            </div>
          </div>
        ))
      )}
      <div className={styles.reviewCard} style={{ gridTemplateColumns: "1fr" }}>
        <div>
          <div className={styles.latestKicker}>Guardrail</div>
          <div className={styles.reviewTitle} style={{ marginTop: 4 }}>
            Nothing is submitted from this preview.
          </div>
          <div className={styles.reviewSub}>
            The application stops at the review screen. You approve, edit, or walk away — and
            only real confirmation evidence can mark a run submitted.
          </div>
        </div>
      </div>
    </>
  );

  const renderRuns = () => {
    const activeApp = pausedApplications[0] ?? applications[0];
    return (
      <>
        <div className={styles.pageHead}>
          <div>
            <h3 className={styles.pageTitle}>Run monitor</h3>
            <p className={styles.pageSub}>Stages, pauses and receipts for assisted runs.</p>
          </div>
          <div className={styles.topActions}>
            <span className={styles.statusChip}>
              <Server size={9} style={{ display: "inline", marginRight: 4 }} />
              Local sidecar
            </span>
          </div>
        </div>
        {activeApp ? (
          <div className={styles.reviewCard} style={{ display: "block" }}>
            <div className={styles.cardHead}>
              <div>
                <div className={styles.reviewTitle}>
                  {activeApp.title} · {activeApp.company}
                </div>
                <div className={styles.reviewSub}>{activeApp.note}</div>
              </div>
              <span
                className={`${styles.statusChip} ${
                  activeApp.status === "PAUSED_FOR_REVIEW"
                    ? styles.statusPaused
                    : styles.statusReady
                }`}
              >
                {activeApp.status.replaceAll("_", " ")}
              </span>
            </div>
            <div className={styles.stepper}>
              {runStages.map((stage, index) => {
                const currentIndex =
                  activeApp.status === "PAUSED_FOR_REVIEW" ? 3 : 4;
                const done = index < currentIndex;
                const current = index === currentIndex;
                return (
                  <div
                    key={stage}
                    className={`${styles.step} ${done ? styles.stepDone : ""} ${
                      current ? styles.stepCurrent : ""
                    }`}
                  >
                    <span className={styles.stepDot} />
                    <span>{stage}</span>
                  </div>
                );
              })}
            </div>
            <div className={styles.auditList}>
              {[
                ["Opened visible browser and filled contact details", "08:12"],
                ["Attached tailored resume and reviewed answers", "08:13"],
                ["Paused before Submit — waiting for your approval", "08:13"],
              ].map(([event, time]) => (
                <div key={event} className={styles.auditRow}>
                  <span className={styles.auditDot} />
                  <span>{event}</span>
                  <span className={styles.auditTime}>{time}</span>
                </div>
              ))}
            </div>
            <div className={styles.actionRow} style={{ marginTop: 12, marginBottom: 0 }}>
              <button type="button" className={styles.primaryBtn} onClick={() => openScreen("review")}>
                Open review queue
              </button>
              <button
                type="button"
                className={styles.ghostBtn}
                onClick={() => setToast("The run browser opens in the desktop app")}
              >
                Show browser
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.reviewCard} style={{ gridTemplateColumns: "1fr" }}>
            <div className={styles.emptyState}>
              <span className={styles.emptyMark}>
                <Radar size={15} />
              </span>
              <strong style={{ color: "var(--pv-text)" }}>No runs yet</strong>
              <span>Shortlist a role, then start an assisted fill in the desktop app.</span>
            </div>
          </div>
        )}
      </>
    );
  };

  const renderApplications = () => (
    <>
      <div className={styles.pageHead}>
        <div>
          <h3 className={styles.pageTitle}>Applications</h3>
          <p className={styles.pageSub}>History, receipts and local manual records.</p>
        </div>
        <div className={styles.topActions}>
          <button type="button" className={`${styles.ghostBtn} ${styles.exportBtn}`} onClick={exportCsv}>
            <Download size={11} />
            Export CSV
          </button>
        </div>
      </div>
      <div className={styles.periodRow}>
        <div className={styles.filterTabs}>
          {(
            [
              ["all", "All"],
              ["PAUSED_FOR_REVIEW", "Paused"],
              ["APPLIED", "Applied"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`${styles.filterTab} ${appFilter === value ? styles.filterTabActive : ""}`}
              onClick={() => setAppFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.appTable}>
        <div className={styles.appTableHead}>
          <span>Role</span>
          <span>Status</span>
          <span>Platform</span>
          <span>Updated</span>
        </div>
        {visibleApplications.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyMark}>
              <History size={15} />
            </span>
            <span>No applications match this view.</span>
          </div>
        ) : (
          visibleApplications.map((app) => (
            <button
              key={app.id}
              type="button"
              className={styles.appTableRow}
              onClick={() => openScreen("runs")}
            >
              <span className={styles.jobCell}>
                <span className={styles.jobAvatar} style={companyTone(app.company)}>{app.company.slice(0, 1)}</span>
                <span className={styles.jobText}>
                  <span className={styles.jobTitle}>{app.title}</span>
                  <span className={styles.jobMeta} style={{ display: "block" }}>
                    {app.company}
                  </span>
                </span>
              </span>
              <span>
                <span
                  className={`${styles.statusChip} ${
                    app.status === "PAUSED_FOR_REVIEW"
                      ? styles.statusPaused
                      : styles.statusReady
                  }`}
                >
                  {app.status.replaceAll("_", " ")}
                </span>
              </span>
              <span className={styles.cellMuted}>{app.platform}</span>
              <span className={styles.cellMuted}>{app.date}</span>
            </button>
          ))
        )}
      </div>
      <div className={styles.reviewCard} style={{ gridTemplateColumns: "1fr" }}>
        <div className={styles.reviewSub} style={{ marginTop: 0 }}>
          Only real ATS confirmation evidence marks an application submitted. Manual records are
          clearly labelled and contain no fake receipt.
        </div>
      </div>
    </>
  );

  const renderProfile = () => (
    <>
      <div className={styles.pageHead}>
        <div>
          <h3 className={styles.pageTitle}>Profile</h3>
          <p className={styles.pageSub}>Verified facts used for local scoring and tailoring.</p>
        </div>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => setToast("Profile changes are saved in the desktop app")}
        >
          <Check size={12} />
          Profile ready
        </button>
      </div>
      <div className={styles.profileGrid}>
        <div className={styles.card}>
          <div className={styles.profileHead}>
            <span className={styles.profileAvatar}>A</span>
            <div>
              <div className={styles.profileName}>Ada Lovelace</div>
              <div className={styles.profileRole}>Senior frontend engineer</div>
            </div>
          </div>
          <div className={styles.infoList}>
            {[
              ["Email", "ada@example.com"],
              ["Location", "New York, NY"],
              ["Work authorization", "Authorized to work"],
              ["Remote", "Open to remote"],
            ].map(([label, value]) => (
              <div key={label} className={styles.infoRow}>
                <span>{label}</span>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.card}>
          <h4 className={styles.cardTitle}>Summary</h4>
          <textarea
            className={styles.summaryText}
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
            aria-label="Professional summary"
          />
          <h4 className={styles.cardTitle} style={{ marginTop: 11 }}>
            Skills for local matching
          </h4>
          <div className={styles.chips}>
            {["TypeScript", "React", "Next.js", "Design systems", "Accessibility", "Rust"].map(
              (skill) => (
                <span key={skill} className={styles.chip}>
                  {skill}
                </span>
              )
            )}
          </div>
        </div>
        <div className={styles.card} style={{ gridColumn: "1 / -1" }}>
          <h4 className={styles.cardTitle}>Experience highlights</h4>
          <ul className={styles.bulletList}>
            {[
              "Built the design system behind four products used by 2.1M people.",
              "Led the Next.js migration and cut first paint by 38%.",
              "Mentored six engineers across two product teams.",
            ].map((line) => (
              <li key={line}>
                <Check size={11} />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );

  const renderSettings = () => (
    <>
      <div className={styles.pageHead}>
        <div>
          <h3 className={styles.pageTitle}>Settings</h3>
          <p className={styles.pageSub}>
            Caps, modes, appearance and local storage — all remembered on this device.
          </p>
        </div>
        <span className={styles.localBadge}>
          <CloudOff size={10} />
          Local only
        </span>
      </div>
      <div className={styles.settingsGrid}>
        <div className={styles.settingCard}>
          <div className={styles.settingHead}>
            <div>
              <h4 className={styles.settingTitle}>Appearance</h4>
              <div className={styles.settingSub}>Dark or light — applies instantly.</div>
            </div>
            <div className={styles.themeToggle} role="radiogroup" aria-label="Preview color theme">
              <button
                type="button"
                role="radio"
                aria-checked={theme === "dark"}
                aria-label="Dark theme"
                className={`${styles.themeOpt} ${theme === "dark" ? styles.themeActive : ""}`}
                onClick={() => setTheme("dark")}
              >
                <Moon size={12} />
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={theme === "light"}
                aria-label="Light theme"
                className={`${styles.themeOpt} ${theme === "light" ? styles.themeActive : ""}`}
                onClick={() => setTheme("light")}
              >
                <Sun size={12} />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.settingCard}>
          <div className={styles.settingHead}>
            <div>
              <h4 className={styles.settingTitle}>Discovery schedule</h4>
              <div className={styles.settingSub}>Check enabled company boards on a quiet loop.</div>
            </div>
            <input
              type="checkbox"
              checked={scheduleOn}
              onChange={(event) => setScheduleOn(event.target.checked)}
              aria-label="Scheduled discovery"
              style={{ accentColor: "var(--pv-accent)", width: 15, height: 15 }}
            />
          </div>
          <div className={styles.settingRows}>
            <label className={styles.settingRow}>
              Sweep interval (minutes)
              <input
                className={styles.settingInput}
                type="number"
                min={1}
                max={1440}
                value={intervalMinutes}
                onChange={(event) => setIntervalMinutes(event.target.value)}
                disabled={!scheduleOn}
              />
            </label>
            <label className={styles.settingRow}>
              Companies per day
              <input
                className={styles.settingInput}
                type="number"
                min={1}
                max={500}
                value={dailyCap}
                onChange={(event) => setDailyCap(event.target.value)}
              />
            </label>
          </div>
        </div>

        <div className={styles.settingCard}>
          <div className={styles.settingHead}>
            <div>
              <h4 className={styles.settingTitle}>Submission mode</h4>
              <div className={styles.settingSub}>You stay at the submit button.</div>
            </div>
          </div>
          <div className={styles.settingRows}>
            <label className={styles.radioRow}>
              <input type="radio" name="pv-mode" checked readOnly />
              <span>
                <strong>Assisted only</strong>
                <small>Fills the form, pauses at review, and waits for your approval.</small>
              </span>
            </label>
            <label className={`${styles.radioRow} ${styles.radioLocked}`}>
              <input type="radio" name="pv-mode" disabled />
              <span>
                <strong>Autonomous (coming soon)</strong>
                <small>Disabled. No live autonomous submissions.</small>
              </span>
            </label>
          </div>
        </div>

        <div className={styles.settingCard}>
          <div className={styles.settingHead}>
            <div>
              <h4 className={styles.settingTitle}>Local storage</h4>
              <div className={styles.settingSub}>Your career stays on your disk.</div>
            </div>
            <span className={styles.localBadge}>
              <Lock size={10} />
              Local only
            </span>
          </div>
          <div className={styles.settingRows}>
            <div className={styles.settingRow}>
              Database <span className={styles.kbd}>~/JobSeeker/data/autojob.db</span>
            </div>
            <div className={styles.settingRow}>
              Worker
              <span className={styles.localBadge}>
                <span style={{ width: 5, height: 5, borderRadius: 99, background: "currentColor" }} />
                Connected
              </span>
            </div>
            <div className={styles.settingRow}>
              Cloud sync <span className={styles.statusChip}>Not built</span>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.settingFoot}>
        <button
          type="button"
          className={styles.primaryBtn}
          onClick={() => setToast("Settings saved on this device")}
        >
          <Check size={12} />
          Save settings
        </button>
      </div>
    </>
  );

  let content: ReactNode;
  switch (screen) {
    case "inbox":
      content = renderInbox();
      break;
    case "review":
      content = renderReview();
      break;
    case "runs":
      content = renderRuns();
      break;
    case "applications":
      content = renderApplications();
      break;
    case "profile":
      content = renderProfile();
      break;
    case "settings":
      content = renderSettings();
      break;
    default:
      content = renderDashboard();
  }

  return (
    <div className={styles.frame}>
      <div
        data-beam-surface
        className={`${styles.window} ${collapsed ? styles.isCollapsed : ""}`}
        data-theme={theme}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setPaletteOpen(false);
            setMenuOpen(false);
          }
        }}
      >
        <div className={styles.titlebar}>
          <div className={styles.menuWrap}>
            <button
              type="button"
              className={styles.menuButton}
              aria-label="Application menu"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              title="Menu"
            >
              <Menu size={15} />
            </button>
            {menuOpen && (
              <div className={styles.appMenu} role="menu" aria-label="Application menu">
                <div className={styles.menuGroup}>
                  <div className={styles.menuLabel}>View</div>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      setCollapsed((value) => !value);
                      setMenuOpen(false);
                    }}
                  >
                    <span>Toggle sidebar</span>
                  </button>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      setMenuOpen(false);
                      setToast("Zoom is handled by your browser");
                    }}
                  >
                    <span>Zoom in</span>
                    <kbd>Ctrl +</kbd>
                  </button>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      setMenuOpen(false);
                      setToast("Zoom is handled by your browser");
                    }}
                  >
                    <span>Zoom out</span>
                    <kbd>Ctrl −</kbd>
                  </button>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      setMenuOpen(false);
                      setToast("Full screen is handled by the desktop window");
                    }}
                  >
                    <span>Toggle full screen</span>
                    <kbd>F11</kbd>
                  </button>
                </div>
                <div className={styles.menuSep} />
                <div className={styles.menuGroup}>
                  <div className={styles.menuLabel}>Window</div>
                  {["Minimize", "Maximize / Restore", "Close window"].map((label) => (
                    <button
                      key={label}
                      type="button"
                      className={styles.menuItem}
                      onClick={() => {
                        setMenuOpen(false);
                        setToast("Window controls are live in the desktop app");
                      }}
                    >
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
                <div className={styles.menuSep} />
                <div className={styles.menuGroup}>
                  <div className={styles.menuLabel}>App</div>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => openScreen("settings")}
                  >
                    <span>Settings</span>
                  </button>
                  <button
                    type="button"
                    className={styles.menuItem}
                    onClick={() => {
                      setMenuOpen(false);
                      setToast("Updates open GitHub Releases in the desktop app");
                    }}
                  >
                    <span>Check for updates</span>
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className={styles.winControls}>
            <button
              type="button"
              className={styles.winBtn}
              aria-label="Minimize"
              title="Minimize"
              onClick={() => setToast("Window controls are live in the desktop app")}
            >
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M2 6h8" />
              </svg>
            </button>
            <button
              type="button"
              className={styles.winBtn}
              aria-label="Maximize"
              title="Maximize"
              onClick={() => setToast("Window controls are live in the desktop app")}
            >
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="2" y="2" width="8" height="8" rx="1" />
              </svg>
            </button>
            <button
              type="button"
              className={`${styles.winBtn} ${styles.winClose}`}
              aria-label="Close"
              title="Close"
              onClick={() => setToast("This is a live preview, not the desktop window")}
            >
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="m2.5 2.5 7 7m0-7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.shell}>
          <aside className={styles.sidebar} aria-label="Sidebar">
            <div className={styles.sidebarHead}>
              <div className={styles.brand}>
                <LogoMark className={styles.mark} />
                <span className={styles.brandName}>JobSeeker</span>
              </div>
              <button
                type="button"
                className={styles.collapseBtn}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                onClick={() => setCollapsed((value) => !value)}
              >
                {collapsed ? <PanelLeftOpen size={15} /> : <PanelLeft size={15} />}
              </button>
            </div>
            <button
              type="button"
              className={styles.searchBtn}
              onClick={() => setPaletteOpen(true)}
            >
              <Search size={12} />
              <span>Search</span>
              <kbd className={styles.kbd}>Ctrl K</kbd>
            </button>
            <nav className={styles.nav} aria-label="Primary">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.navItem} ${screen === item.id ? styles.navActive : ""}`}
                    aria-current={screen === item.id ? "page" : undefined}
                    onClick={() => openScreen(item.id)}
                    title={item.label}
                  >
                    <Icon size={15} strokeWidth={1.7} />
                    <span className={styles.navLabel}>{item.label}</span>
                    {item.id === "review" && pausedApplications.length > 0 && (
                      <span className={styles.navBadge}>{pausedApplications.length}</span>
                    )}
                  </button>
                );
              })}
            </nav>
            <div className={styles.sidebarFoot}>
              <div className={styles.discoverCard}>
                <div className={styles.discoverTitle}>Discover jobs</div>
                <button
                  type="button"
                  className={styles.discoverBtn}
                  onClick={() => {
                    openScreen("inbox");
                    runDiscover();
                  }}
                  disabled={discovering}
                >
                  {discovering ? "Checking boards…" : "Find jobs"}
                  <ArrowUpRight size={11} />
                </button>
              </div>
              <div className={styles.appearance}>
                <span>Appearance</span>
                <div className={styles.themeToggle}>
                  <button
                    type="button"
                    className={`${styles.themeOpt} ${theme === "dark" ? styles.themeActive : ""}`}
                    aria-label="Dark theme"
                    title="Dark theme"
                    onClick={() => setTheme("dark")}
                  >
                    <Moon size={11} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.themeOpt} ${theme === "light" ? styles.themeActive : ""}`}
                    aria-label="Light theme"
                    title="Light theme"
                    onClick={() => setTheme("light")}
                  >
                    <Sun size={11} />
                  </button>
                </div>
              </div>
              <button
                type="button"
                className={`${styles.navItem} ${styles.settingsItem} ${
                  screen === "settings" ? styles.navActive : ""
                }`}
                onClick={() => openScreen("settings")}
                title="Settings"
              >
                <Settings size={15} strokeWidth={1.7} />
                <span className={styles.navLabel}>Settings</span>
              </button>
            </div>
          </aside>

          <div className={styles.main}>{content}</div>
        </div>

        {paletteOpen && (
          <div
            className={styles.paletteOverlay}
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setPaletteOpen(false);
            }}
          >
            <div className={styles.palette} role="dialog" aria-modal="true" aria-label="Quick actions">
              <div className={styles.paletteSearch}>
                <Sparkles size={13} />
                <input
                  autoFocus
                  type="search"
                  value={paletteQuery}
                  onChange={(event) => setPaletteQuery(event.target.value)}
                  placeholder="Search jobs, jump to a screen, run an action"
                  aria-label="Quick actions"
                />
                <button
                  type="button"
                  className={styles.ghostBtn}
                  style={{ padding: "3px 6px" }}
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close quick actions"
                >
                  <X size={10} />
                </button>
              </div>
              <div className={styles.paletteList}>
                <div className={styles.paletteGroup}>Navigate</div>
                {paletteResults.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className={styles.paletteItem}
                      onClick={() => {
                        setPaletteQuery("");
                        item.run();
                      }}
                    >
                      <Icon size={13} />
                      {item.label}
                      <span className={styles.paletteHint}>{item.hint}</span>
                    </button>
                  );
                })}
                {paletteJobs.length > 0 && (
                  <>
                    <div className={styles.paletteGroup}>Jobs</div>
                    {paletteJobs.slice(0, 5).map((job) => (
                      <button
                        key={job.id}
                        type="button"
                        className={styles.paletteItem}
                        onClick={() => {
                          setPaletteQuery("");
                          openJob(job.id);
                        }}
                      >
                        <Briefcase size={13} />
                        {job.title}
                        <span className={styles.paletteHint}>{job.company}</span>
                      </button>
                    ))}
                  </>
                )}
                {paletteResults.length === 0 && paletteJobs.length === 0 && (
                  <div className={styles.paletteEmpty}>No matches. Try “settings” or “inbox”.</div>
                )}
              </div>
              <div className={styles.paletteFoot}>
                <span>JobSeeker</span>
                <span>Esc to close</span>
              </div>
            </div>
          </div>
        )}

        {toast && (
          <div className={styles.toast} role="status">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
