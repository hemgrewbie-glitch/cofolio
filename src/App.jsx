import { useState, useEffect } from "react";

/* ─── CONSTANTS ──────────────────────────────────────────────────────────── */
const MEMBERS = ["Yogeswaran", "Hem", "Yazin"];
const STATUSES = ["To Do", "In Progress", "Review", "Done"];
const PRIORITIES = ["Low", "Medium", "High", "Critical"];
const TYPES = ["Story", "Task", "Bug"];
const SPRINT_STATUSES = ["Planned", "Active", "Completed"];

const PRI_STYLES = {
  Low: "background:#dbeafe;color:#1e40af",
  Medium: "background:#fef9c3;color:#92400e",
  High: "background:#ffedd5;color:#c2410c",
  Critical: "background:#fee2e2;color:#991b1b",
};
const TYPE_ICON = { Story: "📖", Task: "⚙️", Bug: "🐛" };
const STS_DOT = {
  "To Do": "#94a3b8", "In Progress": "#3b82f6", Review: "#a855f7", Done: "#22c55e"
};
const SPRINT_BADGE = {
  Planned: "background:#f1f5f9;color:#475569",
  Active: "background:#d1fae5;color:#065f46",
  Completed: "background:#dbeafe;color:#1e40af",
};
const MBR_COLOR = { Yogeswaran: "#7c3aed", Hem: "#0369a1", Yazin: "#059669" };

/* ─── SEED SPRINTS ───────────────────────────────────────────────────────── */
const SEED_SPRINTS = [
  {
    id: "sp1", name: "Sprint 1 – Foundation & Auth", start: "Apr 1", end: "Apr 3", status: "Active",
    goal: "Next.js + PostgreSQL scaffold, Prisma ORM, user authentication, core DB schema, onboarding wizard, and dashboard shell."
  },
  {
    id: "sp2", name: "Sprint 2 – Chrome Extension", start: "Apr 4", end: "Apr 6", status: "Planned",
    goal: "Chrome extension: click & keyboard capture, URL navigation tracking, before/after screenshots, and upload to backend API."
  },
  {
    id: "sp3", name: "Sprint 3 – Knowledge Base & Agent Config", start: "Apr 7", end: "Apr 9", status: "Planned",
    goal: "AI knowledge base generation from recordings, KB editor UI, conversation flow designer, agent settings panel, encrypted credentials vault."
  },
  {
    id: "sp4", name: "Sprint 4 – Meeting Integration & Widget", start: "Apr 10", end: "Apr 12", status: "Planned",
    goal: "Zoom, Google Meet & Teams integrations, instant + scheduled meeting creation, embeddable 'Request Demo' website widget."
  },
  {
    id: "sp5", name: "Sprint 5 – AI Agent & Demo Execution", start: "Apr 13", end: "Apr 14", status: "Planned",
    goal: "AI bot joins meetings, headless browser screen share, KB-driven demo navigation, real-time Q&A (STT/TTS), post-demo lead capture."
  },
];

/* ─── SEED STORIES ───────────────────────────────────────────────────────── */
const SEED_STORIES = [
  // ── SPRINT 1 ──
  {
    id: "ST-001", sprintId: "sp1", title: "Next.js 14 + PostgreSQL scaffold with Prisma ORM", type: "Task", assignee: "Yogeswaran", priority: "High", points: 3, status: "In Progress",
    description: "Initialize Next.js 14 app-router project, connect PostgreSQL with Prisma, run initial migrations, configure env vars and folder structure.",
    acceptance: "- Repo initialized with Next.js 14 app router\n- Prisma connected to PostgreSQL and migrations run\n- .env.example fully documented\n- Folder structure reviewed by team"
  },
  {
    id: "ST-002", sprintId: "sp1", title: "User auth: email/password + Google OAuth via NextAuth", type: "Story", assignee: "Yogeswaran", priority: "Critical", points: 5, status: "To Do",
    description: "Sign-up, login, session management with NextAuth.js. Support email/password and Google OAuth. Protect all dashboard routes with middleware.",
    acceptance: "- Sign-up and login flows work end-to-end\n- Google OAuth completes successfully\n- JWT session persists across reloads\n- Unauthenticated users redirect to /login"
  },
  {
    id: "ST-003", sprintId: "sp1", title: "Core DB schema: users, demos, agents, meetings, leads", type: "Task", assignee: "Hem", priority: "High", points: 3, status: "To Do",
    description: "Prisma schema for all MVP entities: users, organizations, demo recordings, agents, conversation flows, meetings, leads. Seed script for local dev.",
    acceptance: "- All entities modeled with correct relations and types\n- Schema reviewed by full team\n- Migrations committed and documented\n- Local seed script working"
  },
  {
    id: "ST-004", sprintId: "sp1", title: "3-step onboarding wizard (company → extension → first demo)", type: "Story", assignee: "Yazin", priority: "High", points: 5, status: "To Do",
    description: "Multi-step onboarding: Step 1 = company info, Step 2 = extension install guide with Chrome Web Store link, Step 3 = create first demo prompt.",
    acceptance: "- Back/Next navigation across all 3 steps\n- Step progress indicator visible\n- State preserved if user refreshes\n- Skip option with persistent reminder banner"
  },
  {
    id: "ST-005", sprintId: "sp1", title: "Dashboard shell: sidebar nav, header, content area", type: "Task", assignee: "Yazin", priority: "Medium", points: 3, status: "To Do",
    description: "Main app layout: collapsible sidebar (Demos, Agent Config, Meetings, Widget, Settings), header with user avatar and logout, responsive on mobile.",
    acceptance: "- All sidebar nav links render and route correctly\n- Active route highlighted\n- Collapses to hamburger on mobile\n- User avatar menu shows name and logout"
  },
  {
    id: "ST-006", sprintId: "sp1", title: "CI/CD pipeline + Vercel auto-deploy", type: "Task", assignee: "Hem", priority: "Medium", points: 2, status: "To Do",
    description: "GitHub Actions: lint + build on every PR. Auto-deploy to Vercel on main merge. Configure preview deployments. Production secrets in Vercel env.",
    acceptance: "- PRs trigger lint + build check in < 2 min\n- Main branch auto-deploys to Vercel\n- Preview URL posted on every PR\n- All required env secrets configured in Vercel"
  },

  // ── SPRINT 2 ──
  {
    id: "ST-007", sprintId: "sp2", title: "Chrome extension scaffold with Manifest v3", type: "Task", assignee: "Yogeswaran", priority: "High", points: 3, status: "To Do",
    description: "Create Chrome extension: manifest v3, content script, background service worker, popup HTML/JS. Test via Chrome developer mode before store submission.",
    acceptance: "- Extension loads with zero console errors\n- Popup opens and renders UI correctly\n- Content script injected on all https pages\n- Service worker registers and stays active"
  },
  {
    id: "ST-008", sprintId: "sp2", title: "Mouse click & keyboard action capture", type: "Story", assignee: "Hem", priority: "Critical", points: 5, status: "To Do",
    description: "Content script listens for click, input, and keyboard events. Records CSS selector, XPath, element inner text, coordinates, and action timestamp for each event.",
    acceptance: "- All click events captured with element metadata\n- XPath and CSS selector both recorded per click\n- Input values captured (passwords masked)\n- Zero noticeable performance degradation"
  },
  {
    id: "ST-009", sprintId: "sp2", title: "URL and SPA navigation change tracking", type: "Story", assignee: "Hem", priority: "High", points: 5, status: "To Do",
    description: "Detect URL changes, full page loads, and SPA route transitions (pushState/replaceState). Record page title, URL, and DOM-ready timestamp per navigation.",
    acceptance: "- Full-page navigations logged with URL + title\n- SPA route transitions detected via History API\n- Page load time recorded per navigation\n- Events ordered correctly in session timeline"
  },
  {
    id: "ST-010", sprintId: "sp2", title: "Before/after screenshot capture per recorded action", type: "Story", assignee: "Yogeswaran", priority: "Critical", points: 8, status: "To Do",
    description: "Use chrome.tabs.captureVisibleTab to capture full-page screenshots before and after each action. Compress to < 200KB, store as base64, pair with action object.",
    acceptance: "- Screenshot taken immediately before each action\n- Screenshot taken after DOM settles (MutationObserver)\n- Each image compressed to < 200KB\n- Screenshots correctly paired with their action object"
  },
  {
    id: "ST-011", sprintId: "sp2", title: "Extension popup: record / pause / stop / review UI", type: "Story", assignee: "Yazin", priority: "High", points: 5, status: "To Do",
    description: "Popup shows recording status badge, live action counter, elapsed timer. Start, Pause, Stop buttons. Stop prompts for demo name. Review screen shows ordered action list.",
    acceptance: "- Recording status badge updates in real time\n- Action counter increments per captured event\n- Stop shows modal to enter demo name\n- Review screen shows full ordered action list with icons"
  },
  {
    id: "ST-012", sprintId: "sp2", title: "Upload recorded session to backend with progress bar", type: "Task", assignee: "Yazin", priority: "High", points: 3, status: "To Do",
    description: "On stop, POST all actions + screenshots to /api/demos/upload. Show upload progress bar. Auto-retry up to 3x on failure. Redirect to demo detail page on success.",
    acceptance: "- Session uploads automatically after stop + name entry\n- Progress bar shows real upload progress\n- Retries 3 times on network failure\n- Redirects to demo detail page on success"
  },

  // ── SPRINT 3 ──
  {
    id: "ST-013", sprintId: "sp3", title: "AI knowledge base auto-generation from session recording", type: "Story", assignee: "Yogeswaran", priority: "Critical", points: 8, status: "To Do",
    description: "Post-process uploaded recording with Claude API: generate feature descriptions, step-by-step workflows, UI element labels, common Q&A pairs, from screenshots + action metadata.",
    acceptance: "- KB generated within 45 seconds of upload\n- Each recorded action has AI-written description\n- Steps grouped into named logical flows\n- Common Q&A pairs generated from recording context"
  },
  {
    id: "ST-014", sprintId: "sp3", title: "Knowledge base editor UI (rich text, reorder, add/delete)", type: "Story", assignee: "Yazin", priority: "High", points: 5, status: "To Do",
    description: "Edit KB entries with rich text descriptions, drag-to-reorder steps, add manual entries, view paired screenshots, add annotations. Auto-save on every change with toast.",
    acceptance: "- All KB entries editable inline with rich text\n- Drag-to-reorder steps within a flow\n- Add new manual entries outside recording\n- Auto-save confirmed with toast notification"
  },
  {
    id: "ST-015", sprintId: "sp3", title: "Visual conversation flow designer (node-based)", type: "Story", assignee: "Yazin", priority: "Critical", points: 8, status: "To Do",
    description: "Node-based flow editor: greeting → discovery → demo steps → objection handling → CTA. Nodes connect with directed conditional edges. Export as JSON for agent runtime use.",
    acceptance: "- Add, edit, delete nodes in canvas\n- Connect nodes with directed arrows\n- Conditional branching on edges\n- Flow exports as valid, parseable JSON"
  },
  {
    id: "ST-016", sprintId: "sp3", title: "Agent settings panel (name, avatar, tone, pace, language)", type: "Story", assignee: "Hem", priority: "High", points: 5, status: "To Do",
    description: "Settings UI: agent name, avatar upload, tone (formal/casual/friendly), demo pace (slow/medium/fast), language, and fallback behavior. All settings persisted to DB.",
    acceptance: "- All settings saved and restored from DB\n- Preview card shows agent persona summary\n- Reset to defaults button available\n- Per-demo override of global settings supported"
  },
  {
    id: "ST-017", sprintId: "sp3", title: "Encrypted product credentials vault (AES-256)", type: "Task", assignee: "Yogeswaran", priority: "Critical", points: 5, status: "To Do",
    description: "Secure form for product URL, demo account email, password. Encrypt at rest with AES-256. Decrypt only at agent runtime. Masked display in UI. Access events logged.",
    acceptance: "- Credentials stored encrypted in DB (AES-256)\n- Only decrypted within agent runtime sandbox\n- UI shows masked values only (no plaintext)\n- Every credential access logged to audit table"
  },
  {
    id: "ST-018", sprintId: "sp3", title: "Agent system prompt auto-builder with token preview", type: "Task", assignee: "Hem", priority: "High", points: 3, status: "To Do",
    description: "Assemble KB + conversation flow JSON + agent settings into a structured Claude system prompt. Preview panel shows full prompt. Token counter displayed. Manual override sections.",
    acceptance: "- Prompt assembled automatically from all components\n- Full assembled prompt visible in preview pane\n- Custom instruction overrides editable inline\n- Token count shown and updates in real time"
  },

  // ── SPRINT 4 ──
  {
    id: "ST-019", sprintId: "sp4", title: "Meeting platform OAuth connection UI (Zoom/Meet/Teams)", type: "Story", assignee: "Hem", priority: "High", points: 3, status: "To Do",
    description: "Settings page to connect Zoom (OAuth 2.0), Google Meet (Google OAuth), MS Teams (Azure OAuth). Show per-platform connection status. Default platform selector.",
    acceptance: "- OAuth flow completes for all 3 platforms\n- Connected platforms show green checkmark + account name\n- Disconnect option available per platform\n- Default platform selection remembered per user"
  },
  {
    id: "ST-020", sprintId: "sp4", title: "Zoom API: create meetings + bot join token", type: "Task", assignee: "Yogeswaran", priority: "Critical", points: 5, status: "To Do",
    description: "Use Zoom REST API to create meetings programmatically, generate host/participant join URLs, retrieve bot token for agent to join as participant.",
    acceptance: "- Meeting created via Zoom API with correct settings\n- Join URL returned and stored in DB\n- Bot participant token generated successfully\n- Webhook received on meeting-started event"
  },
  {
    id: "ST-021", sprintId: "sp4", title: "Google Meet: create via Google Calendar API", type: "Task", assignee: "Yogeswaran", priority: "High", points: 5, status: "To Do",
    description: "Create Google Meet conferences attached to Calendar events via Google Calendar API. Add agent as attendee. Register webhook for meeting start.",
    acceptance: "- Meet link generated via Calendar API successfully\n- Agent email added as attendee\n- Event appears in user's Google Calendar\n- Webhook fires on meeting start event"
  },
  {
    id: "ST-022", sprintId: "sp4", title: "'Start Demo Now' – instant meeting creation flow", type: "Story", assignee: "Yazin", priority: "Critical", points: 5, status: "To Do",
    description: "Single button creates a meeting on selected platform and returns join URL in < 3 seconds. One-click copy to clipboard. Option to open in new tab immediately.",
    acceptance: "- Meeting created and URL returned in < 3 seconds\n- Join URL displayed prominently\n- Copy to clipboard button works\n- Open in new tab option available"
  },
  {
    id: "ST-023", sprintId: "sp4", title: "Schedule demo for later: date/time picker + invites", type: "Story", assignee: "Yazin", priority: "High", points: 3, status: "To Do",
    description: "Date/time picker for future demo scheduling. Prospect email input. Sends email invites to prospect and agent. Creates calendar event. 15-min reminder email.",
    acceptance: "- Date/time picker renders and validates future times\n- Email invite sent to prospect on schedule\n- Calendar event created on connected platform\n- Reminder email triggered 15 minutes before"
  },
  {
    id: "ST-024", sprintId: "sp4", title: "Embeddable 'Request Demo' button script generator", type: "Story", assignee: "Hem", priority: "Critical", points: 5, status: "To Do",
    description: "Generate a one-line <script> embed code rendering a 'Request Demo' button on any external website. Clicking opens a branded scheduling modal. Button text and color customizable.",
    acceptance: "- One-line script tag generated per demo agent\n- Button renders correctly on external sites\n- Scheduling modal opens on click with branding\n- Button label and primary color customizable in dashboard"
  },

  // ── SPRINT 5 ──
  {
    id: "ST-025", sprintId: "sp5", title: "AI bot joins Zoom/Meet with agent name + avatar", type: "Story", assignee: "Yogeswaran", priority: "Critical", points: 8, status: "To Do",
    description: "Deploy meeting bot (Recall.ai or custom WebRTC) that joins Zoom/Meet with configured agent name and avatar. Plays greeting, activates screen share within 5 seconds of joining.",
    acceptance: "- Bot joins meeting automatically when meeting starts\n- Agent name and avatar visible to participants\n- Greeting audio message plays on join\n- Screen share activates within 5 seconds"
  },
  {
    id: "ST-026", sprintId: "sp5", title: "Headless browser control + screen share stream", type: "Task", assignee: "Hem", priority: "Critical", points: 5, status: "To Do",
    description: "Bot drives a Playwright headless Chromium browser navigating the product per KB. Screen share streams this browser's viewport at ≥ 720p to meeting participants.",
    acceptance: "- Playwright browser controllable via agent engine API\n- Navigation commands execute correctly\n- Screen share stream at minimum 720p quality\n- Graceful recovery if a step navigation fails"
  },
  {
    id: "ST-027", sprintId: "sp5", title: "Demo execution engine: KB-driven product navigation", type: "Story", assignee: "Yogeswaran", priority: "Critical", points: 8, status: "To Do",
    description: "Core engine: authenticates to product with stored credentials, follows KB steps + conversation flow, marks steps complete, adapts flow on real-time conversation interruptions.",
    acceptance: "- Authenticates to product automatically using vault credentials\n- Navigates all KB steps in correct order\n- Adapts to conversation interruptions mid-demo\n- Marks steps complete and tracks demo progress"
  },
  {
    id: "ST-028", sprintId: "sp5", title: "Real-time STT → LLM → TTS Q&A during demo", type: "Story", assignee: "Hem", priority: "High", points: 5, status: "To Do",
    description: "Agent transcribes prospect speech via STT (< 2s latency), queries LLM with KB context for grounded answer, responds via TTS. Objection handling via conversation flow branches.",
    acceptance: "- STT transcription latency under 2 seconds\n- LLM answers grounded in KB content only\n- TTS response sounds natural and clear\n- Objection flow branches triggered on keyword match"
  },
  {
    id: "ST-029", sprintId: "sp5", title: "Post-demo lead capture + next-steps CTA", type: "Story", assignee: "Yazin", priority: "High", points: 5, status: "To Do",
    description: "End-of-demo: agent presents CTA (pricing page, free trial, sales call). Captures prospect intent via meeting chat. Saves lead record with demo context. Triggers follow-up email in < 1 min.",
    acceptance: "- CTA presented at conclusion of all demo flows\n- Prospect response captured from meeting chat\n- Lead record saved with demo session reference\n- Follow-up email triggered within 1 minute of demo end"
  },
];

/* ─── HELPERS ────────────────────────────────────────────────────────────── */
function uid() { return "ST-" + String(Date.now()).slice(-5); }
function sprintUid() { return "sp" + Date.now(); }
function initials(name) { return name?.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase() || "?"; }
function totalPoints(stories) { return stories.reduce((a, s) => a + (s.points || 0), 0); }
function donePoints(stories) { return stories.filter(s => s.status === "Done").reduce((a, s) => a + (s.points || 0), 0); }

/* ─── AVATAR ─────────────────────────────────────────────────────────────── */
function Avatar({ name, size = 28 }) {
  const color = MBR_COLOR[name] || "#64748b";
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: color,
      color: "#fff", fontSize: size * 0.38, fontWeight: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, letterSpacing: "0.02em"
    }}>
      {initials(name)}
    </div>
  );
}

/* ─── BADGE ──────────────────────────────────────────────────────────────── */
function Badge({ label, style }) {
  return (
    <span style={{
      padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600,
      letterSpacing: "0.02em", whiteSpace: "nowrap", ...style
    }}>{label}</span>
  );
}

/* ─── STORY CARD ─────────────────────────────────────────────────────────── */
function StoryCard({ story, onClick }) {
  const dotColor = STS_DOT[story.status];
  return (
    <div onClick={() => onClick(story)} style={{
      background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10,
      padding: "12px 14px", cursor: "pointer", transition: "all 0.15s",
      boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"; e.currentTarget.style.borderColor = "#cbd5e1"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)"; e.currentTarget.style.borderColor = "#e2e8f0"; }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
        <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>{story.id}</span>
        <span style={{ fontSize: 12 }}>{TYPE_ICON[story.type]}</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: "#64748b" }}>{story.type}</span>
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#1e293b", lineHeight: 1.4, marginBottom: 10 }}>
        {story.title}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 20, fontWeight: 700, ...JSON.parse(`{"background":"${PRI_STYLES[story.priority]?.split(";")[0]?.split(":")[1] || "#f1f5f9"}","color":"${PRI_STYLES[story.priority]?.split(";")[1]?.split(":")[1] || "#475569"}"}`) }}>
            {story.priority}
          </span>
          <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{story.points}pt</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: dotColor }} />
          <Avatar name={story.assignee} size={24} />
        </div>
      </div>
    </div>
  );
}

/* ─── MODAL ──────────────────────────────────────────────────────────────── */
function Modal({ title, onClose, children }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(15,23,42,0.5)", display: "flex",
      alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: "#fff", borderRadius: 16, width: "100%", maxWidth: 600,
        maxHeight: "90vh", overflowY: "auto", boxShadow: "0 25px 60px rgba(0,0,0,0.2)"
      }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: "#fff", zIndex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#1e293b" }}>{title}</div>
          <button onClick={onClose} style={{ border: "none", background: "#f1f5f9", borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 16, color: "#64748b" }}>✕</button>
        </div>
        <div style={{ padding: "20px 24px" }}>{children}</div>
      </div>
    </div>
  );
}

/* ─── FORM FIELD ─────────────────────────────────────────────────────────── */
function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = { width: "100%", padding: "9px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, color: "#1e293b", outline: "none", background: "#fafafa", boxSizing: "border-box" };
const selectStyle = { ...inputStyle, cursor: "pointer" };
const textareaStyle = { ...inputStyle, minHeight: 90, resize: "vertical", fontFamily: "inherit" };

/* ─── STORY FORM ─────────────────────────────────────────────────────────── */
function StoryForm({ initial, sprints, onSave, onDelete }) {
  const [form, setForm] = useState(initial || {
    title: "", type: "Story", assignee: "Yogeswaran", priority: "Medium",
    points: 3, status: "To Do", sprintId: sprints[0]?.id || "", description: "", acceptance: ""
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div>
      <Field label="Title">
        <input style={inputStyle} value={form.title} onChange={e => set("title", e.target.value)} placeholder="As a user, I can..." />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Type">
          <select style={selectStyle} value={form.type} onChange={e => set("type", e.target.value)}>
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Sprint">
          <select style={selectStyle} value={form.sprintId} onChange={e => set("sprintId", e.target.value)}>
            <option value="">Backlog</option>
            {sprints.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </Field>
        <Field label="Assignee">
          <select style={selectStyle} value={form.assignee} onChange={e => set("assignee", e.target.value)}>
            {MEMBERS.map(m => <option key={m}>{m}</option>)}
          </select>
        </Field>
        <Field label="Priority">
          <select style={selectStyle} value={form.priority} onChange={e => set("priority", e.target.value)}>
            {PRIORITIES.map(p => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Story Points">
          <select style={selectStyle} value={form.points} onChange={e => set("points", +e.target.value)}>
            {[1, 2, 3, 5, 8, 13].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </Field>
        <Field label="Status">
          <select style={selectStyle} value={form.status} onChange={e => set("status", e.target.value)}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Description">
        <textarea style={textareaStyle} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Describe what needs to be built..." />
      </Field>
      <Field label="Acceptance Criteria">
        <textarea style={textareaStyle} value={form.acceptance} onChange={e => set("acceptance", e.target.value)} placeholder="- Criteria one&#10;- Criteria two" />
      </Field>
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        <button onClick={() => onSave(form)} style={{
          flex: 1, padding: "10px", background: "#1e293b", color: "#fff", border: "none",
          borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer"
        }}>Save Story</button>
        {onDelete && <button onClick={onDelete} style={{
          padding: "10px 18px", background: "#fee2e2", color: "#b91c1c", border: "none",
          borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer"
        }}>Delete</button>}
      </div>
    </div>
  );
}

/* ─── SPRINT FORM ────────────────────────────────────────────────────────── */
function SprintForm({ initial, onSave }) {
  const [form, setForm] = useState(initial || { name: "", start: "", end: "", goal: "", status: "Planned" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div>
      <Field label="Sprint Name">
        <input style={inputStyle} value={form.name} onChange={e => set("name", e.target.value)} placeholder="Sprint N – Theme" />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Start Date">
          <input style={inputStyle} value={form.start} onChange={e => set("start", e.target.value)} placeholder="Apr 1" />
        </Field>
        <Field label="End Date">
          <input style={inputStyle} value={form.end} onChange={e => set("end", e.target.value)} placeholder="Apr 3" />
        </Field>
      </div>
      <Field label="Status">
        <select style={selectStyle} value={form.status} onChange={e => set("status", e.target.value)}>
          {SPRINT_STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Sprint Goal">
        <textarea style={textareaStyle} value={form.goal} onChange={e => set("goal", e.target.value)} placeholder="What does this sprint accomplish?" />
      </Field>
      <button onClick={() => onSave(form)} style={{
        width: "100%", padding: "10px", background: "#1e293b", color: "#fff", border: "none",
        borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 8
      }}>Save Sprint</button>
    </div>
  );
}

/* ─── STORY DETAIL ───────────────────────────────────────────────────────── */
function StoryDetail({ story, sprints, onSave, onDelete, onClose }) {
  return (
    <Modal title={`${story.id} · ${TYPE_ICON[story.type]} ${story.type}`} onClose={onClose}>
      <StoryForm initial={story} sprints={sprints} onSave={s => { onSave({ ...story, ...s }); onClose(); }} onDelete={() => { onDelete(story.id); onClose(); }} />
    </Modal>
  );
}

/* ─── BOARD VIEW ─────────────────────────────────────────────────────────── */
function BoardView({ sprints, stories, activeSprint, setActiveSprint, onStoryClick, onAddStory, filterMember, setFilterMember, onUpdateStatus }) {
  const sprint = sprints.find(s => s.id === activeSprint);
  const sprintStories = stories.filter(s => s.sprintId === activeSprint && (filterMember === "All" || s.assignee === filterMember));
  const total = totalPoints(sprintStories), done = donePoints(sprintStories);
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Top bar */}
      <div style={{ padding: "16px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <select value={activeSprint} onChange={e => setActiveSprint(e.target.value)} style={{ ...selectStyle, maxWidth: 320, width: "auto" }}>
          {sprints.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        {sprint && (
          <span style={{
            fontSize: 12, padding: "4px 10px", borderRadius: 20, fontWeight: 600,
            background: SPRINT_BADGE[sprint.status]?.split(';')[0]?.split(':')[1] || '#f1f5f9',
            color: SPRINT_BADGE[sprint.status]?.split(';')[1]?.split(':')[1] || '#475569'
          }}>

            {sprint.status}
          </span>
        )}
        <div style={{ flex: 1 }} />
        {/* Filter */}
        <div style={{ display: "flex", gap: 6 }}>
          {["All", ...MEMBERS].map(m => (
            <button key={m} onClick={() => setFilterMember(m)} style={{
              padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: filterMember === m ? "none" : "1px solid #e2e8f0",
              background: filterMember === m ? "#1e293b" : "#fff",
              color: filterMember === m ? "#fff" : "#64748b"
            }}>{m === "All" ? "All" : initials(m)}</button>
          ))}
        </div>
        <button onClick={onAddStory} style={{
          padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none",
          borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer"
        }}>+ Add Story</button>
      </div>

      {/* Progress bar */}
      {sprint && (
        <div style={{ padding: "10px 24px 0", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, height: 6, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "#22c55e", borderRadius: 4, transition: "width 0.4s" }} />
          </div>
          <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600, whiteSpace: "nowrap" }}>{done}/{total} pts · {pct}%</span>
          <span style={{ fontSize: 12, color: "#94a3b8" }}>{sprint.start} – {sprint.end}</span>
        </div>
      )}

      {/* Kanban */}
      <div style={{ flex: 1, overflowX: "auto", padding: "16px 24px", display: "flex", gap: 16 }}>
        {STATUSES.map(status => {
          const cols = sprintStories.filter(s => s.status === status);
          return (
            <div key={status} style={{ minWidth: 260, flex: 1, display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: STS_DOT[status] }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#475569" }}>{status}</span>
                <span style={{ marginLeft: "auto", fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>{cols.length}</span>
              </div>
              <div style={{ flex: 1, background: "#f8fafc", borderRadius: 10, padding: 10, minHeight: 120, display: "flex", flexDirection: "column", gap: 8 }}>
                {cols.length === 0 && (
                  <div style={{ textAlign: "center", color: "#cbd5e1", fontSize: 12, paddingTop: 20 }}>No stories</div>
                )}
                {cols.map(s => <StoryCard key={s.id} story={s} onClick={onStoryClick} />)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── BACKLOG VIEW ───────────────────────────────────────────────────────── */
function BacklogView({ sprints, stories, onStoryClick, onAddStory }) {
  const [expanded, setExpanded] = useState(() => Object.fromEntries(sprints.map(s => [s.id, true])));
  const toggle = id => setExpanded(e => ({ ...e, [id]: !e[id] }));
  const backlog = stories.filter(s => !s.sprintId);

  const SprintBlock = ({ sprint }) => {
    const ss = stories.filter(s => s.sprintId === sprint.id);
    const total = totalPoints(ss), done = donePoints(ss);
    const open = expanded[sprint.id];
    return (
      <div style={{ marginBottom: 16, border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden" }}>
        <div onClick={() => toggle(sprint.id)} style={{
          padding: "14px 18px", background: "#f8fafc", display: "flex", alignItems: "center",
          gap: 10, cursor: "pointer", userSelect: "none"
        }}>
          <span style={{ fontSize: 12, color: "#94a3b8", transform: open ? "rotate(90deg)" : "none", display: "inline-block", transition: "0.2s" }}>▶</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#1e293b", flex: 1 }}>{sprint.name}</span>
          <span style={{ fontSize: 12, color: "#64748b" }}>{sprint.start} – {sprint.end}</span>
          <span style={{
            background: SPRINT_BADGE[sprint.status]?.split(';')[0]?.split(':')[1] || '#f1f5f9',
            color: SPRINT_BADGE[sprint.status]?.split(';')[1]?.split(':')[1] || '#475569',
            fontSize: 11, padding: "2px 8px", borderRadius: 20, fontWeight: 600
          }}>{sprint.status}</span>
          <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{done}/{total} pts</span>
          <span style={{ fontSize: 12, color: "#64748b" }}>{ss.length} stories</span>
        </div>
        {open && (
          <div>
            {ss.length === 0 && <div style={{ padding: "16px 18px", color: "#94a3b8", fontSize: 13 }}>No stories in this sprint.</div>}
            {ss.map((s, i) => (
              <div key={s.id} onClick={() => onStoryClick(s)} style={{
                padding: "12px 18px", borderTop: "1px solid #f1f5f9", display: "flex",
                alignItems: "center", gap: 10, cursor: "pointer",
                background: i % 2 === 0 ? "#fff" : "#fafafa"
              }}
                onMouseEnter={e => e.currentTarget.style.background = "#f0f9ff"}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? "#fff" : "#fafafa"}>
                <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, minWidth: 60 }}>{s.id}</span>
                <span style={{ fontSize: 12 }}>{TYPE_ICON[s.type]}</span>
                <span style={{ fontSize: 13, color: "#1e293b", flex: 1 }}>{s.title}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                  <span style={{
                    background: PRI_STYLES[s.priority]?.split(';')[0]?.split(':')[1] || '#f1f5f9',
                    color: PRI_STYLES[s.priority]?.split(';')[1]?.split(':')[1] || '#475569',
                    fontSize: 11, padding: "2px 7px", borderRadius: 20, fontWeight: 600
                  }}>{s.priority}</span>
                  <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>{s.points}pt</span>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: STS_DOT[s.status] }} />
                  <Avatar name={s.assignee} size={22} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#1e293b" }}>Backlog</div>
        <button onClick={onAddStory} style={{ padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>+ Add Story</button>
      </div>
      {sprints.map(s => <SprintBlock key={s.id} sprint={s} />)}
      {/* Unassigned */}
      <div style={{ border: "1px solid #fde68a", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", background: "#fffbeb", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#92400e" }}>📋 Backlog (Unassigned)</span>
          <span style={{ marginLeft: "auto", fontSize: 12, color: "#92400e" }}>{backlog.length} stories</span>
        </div>
        {backlog.length === 0 && <div style={{ padding: "16px 18px", color: "#94a3b8", fontSize: 13 }}>All stories assigned to sprints.</div>}
        {backlog.map((s, i) => (
          <div key={s.id} onClick={() => onStoryClick(s)} style={{ padding: "12px 18px", borderTop: "1px solid #fef3c7", display: "flex", alignItems: "center", gap: 10, cursor: "pointer", background: i % 2 === 0 ? "#fff" : "#fffdf5" }}>
            <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, minWidth: 60 }}>{s.id}</span>
            <span style={{ fontSize: 12 }}>{TYPE_ICON[s.type]}</span>
            <span style={{ fontSize: 13, color: "#1e293b", flex: 1 }}>{s.title}</span>
            <Avatar name={s.assignee} size={22} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SPRINTS VIEW ───────────────────────────────────────────────────────── */
function SprintsView({ sprints, stories, onUpdateSprint, onAddSprint }) {
  const [editSprint, setEditSprint] = useState(null);
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
      {editSprint && (
        <Modal title="Edit Sprint" onClose={() => setEditSprint(null)}>
          <SprintForm initial={editSprint} onSave={f => { onUpdateSprint({ ...editSprint, ...f }); setEditSprint(null); }} />
        </Modal>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#1e293b" }}>Sprints</div>
        <button onClick={onAddSprint} style={{ padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>+ New Sprint</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {sprints.map(sprint => {
          const ss = stories.filter(s => s.sprintId === sprint.id);
          const total = totalPoints(ss), done = donePoints(ss);
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;
          const byMember = MEMBERS.map(m => ({ m, count: ss.filter(s => s.assignee === m).length, pts: totalPoints(ss.filter(s => s.assignee === m)) }));
          const badgeParsed = sprint.status === "Planned" ? { background: "#f1f5f9", color: "#475569" } : sprint.status === "Active" ? { background: "#d1fae5", color: "#065f46" } : { background: "#dbeafe", color: "#1e40af" };
          return (
            <div key={sprint.id} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: "#1e293b" }}>{sprint.name}</span>
                    <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 20, fontWeight: 600, ...badgeParsed }}>{sprint.status}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>{sprint.start} – {sprint.end}</div>
                  <div style={{ fontSize: 13, color: "#475569", marginTop: 8, lineHeight: 1.5 }}>{sprint.goal}</div>
                </div>
                <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                  {SPRINT_STATUSES.map(st => (
                    <button key={st} onClick={() => onUpdateSprint({ ...sprint, status: st })} style={{
                      padding: "5px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer",
                      border: sprint.status === st ? "2px solid #1e293b" : "1px solid #e2e8f0",
                      background: sprint.status === st ? "#1e293b" : "#f8fafc",
                      color: sprint.status === st ? "#fff" : "#64748b"
                    }}>{st}</button>
                  ))}
                  <button onClick={() => setEditSprint(sprint)} style={{ padding: "5px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer", border: "1px solid #e2e8f0", background: "#f8fafc", color: "#64748b" }}>Edit</button>
                </div>
              </div>
              {/* Progress */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ flex: 1, height: 8, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: "#22c55e", borderRadius: 4 }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#16a34a" }}>{pct}%</span>
                <span style={{ fontSize: 12, color: "#64748b" }}>{done}/{total} pts</span>
                <span style={{ fontSize: 12, color: "#94a3b8" }}>{ss.length} stories</span>
              </div>
              {/* Member breakdown */}
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {byMember.map(({ m, count, pts }) => (
                  <div key={m} style={{ display: "flex", alignItems: "center", gap: 6, background: "#f8fafc", padding: "6px 12px", borderRadius: 8, border: "1px solid #f1f5f9" }}>
                    <Avatar name={m} size={20} />
                    <span style={{ fontSize: 12, color: "#475569", fontWeight: 600 }}>{m.split(" ")[0]}</span>
                    <span style={{ fontSize: 12, color: "#94a3b8" }}>{count} stories · {pts}pt</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── STATS PANEL ────────────────────────────────────────────────────────── */
function StatsBar({ stories, sprints }) {
  const total = stories.length;
  const done = stories.filter(s => s.status === "Done").length;
  const inProg = stories.filter(s => s.status === "In Progress").length;
  const totalPts = totalPoints(stories);
  const donePts = donePoints(stories);
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #f1f5f9", flexWrap: "wrap" }}>
      {[
        { label: "Total Stories", value: total, color: "#1e293b" },
        { label: "In Progress", value: inProg, color: "#2563eb" },
        { label: "Done", value: done, color: "#16a34a" },
        { label: "Story Points", value: `${donePts}/${totalPts}`, color: "#7c3aed" },
        { label: "Sprints", value: `${sprints.filter(s => s.status === "Active").length} active`, color: "#ea580c" },
      ].map(({ label, value, color }) => (
        <div key={label} style={{ padding: "12px 20px", flex: 1, minWidth: 120, borderRight: "1px solid #f1f5f9" }}>
          <div style={{ fontSize: 22, fontWeight: 800, color }}>{value}</div>
          <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, marginTop: 1 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

/* ─── MAIN APP ───────────────────────────────────────────────────────────── */
export default function App() {
  const [sprints, setSprints] = useState([]);
  const [stories, setStories] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState("board");
  const [activeSprint, setActiveSprint] = useState("sp1");
  const [modal, setModal] = useState(null); // "addStory" | "addSprint"
  const [selectedStory, setSelectedStory] = useState(null);
  const [filterMember, setFilterMember] = useState("All");

  useEffect(() => {
    const sp = localStorage.getItem("demoagent-sprints");
    const st = localStorage.getItem("demoagent-stories");
    setSprints(sp ? JSON.parse(sp) : SEED_SPRINTS);
    setStories(st ? JSON.parse(st) : SEED_STORIES);
    setLoaded(true);
  }, []);

  const saveSprints = (u) => {
    setSprints(u);
    localStorage.setItem("demoagent-sprints", JSON.stringify(u));
  };

  const saveStories = (u) => {
    setStories(u);
    localStorage.setItem("demoagent-stories", JSON.stringify(u));
  };

  const handleDeleteStory = (id) => {
    saveStories(stories.filter(s => s.id !== id));
  };

  const handleSaveSprint = (sprint) => {
    const exists = sprints.find(s => s.id === sprint.id);
    const updated = exists ? sprints.map(s => s.id === sprint.id ? sprint : s) : [...sprints, { ...sprint, id: sprintUid() }];
    saveSprints(updated);
  };

  if (!loaded) return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8fafc" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>🚀</div>
        <div style={{ fontSize: 14, color: "#64748b" }}>Loading sprint board…</div>
      </div>
    </div>
  );

  const NAV = [
    { id: "board", icon: "⬛", label: "Board" },
    { id: "backlog", icon: "📋", label: "Backlog" },
    { id: "sprints", icon: "🗓", label: "Sprints" },
  ];

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#f8fafc", fontFamily: "system-ui,-apple-system,sans-serif", overflow: "hidden" }}>
      {/* Modals */}
      {modal === "addStory" && (
        <Modal title="New Story" onClose={() => setModal(null)}>
          <StoryForm sprints={sprints} onSave={s => { handleSaveStory({ ...s, id: uid() }); setModal(null); }} />
        </Modal>
      )}
      {modal === "addSprint" && (
        <Modal title="New Sprint" onClose={() => setModal(null)}>
          <SprintForm onSave={s => { handleSaveSprint({ ...s, id: sprintUid() }); setModal(null); }} />
        </Modal>
      )}
      {selectedStory && (
        <StoryDetail
          story={selectedStory} sprints={sprints}
          onSave={s => { handleSaveStory(s); setSelectedStory(null); }}
          onDelete={id => { handleDeleteStory(id); setSelectedStory(null); }}
          onClose={() => setSelectedStory(null)}
        />
      )}

      {/* Header */}
      <div style={{ background: "#0f172a", color: "#fff", padding: "0 24px", display: "flex", alignItems: "center", gap: 0, height: 52, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 32 }}>
          <span style={{ fontSize: 20 }}>🤖</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: "-0.02em" }}>DemoAgent</div>
            <div style={{ fontSize: 10, color: "#64748b" }}>AI Sales Demo Platform</div>
          </div>
        </div>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setView(n.id)} style={{
            padding: "0 16px", height: "100%", border: "none", background: "transparent",
            color: view === n.id ? "#fff" : "#94a3b8",
            borderBottom: view === n.id ? "2px solid #3b82f6" : "2px solid transparent",
            fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6
          }}>
            <span>{n.icon}</span>{n.label}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 8 }}>
          {MEMBERS.map(m => (
            <div key={m} title={m} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Avatar name={m} size={26} />
              <span style={{ fontSize: 11, color: "#94a3b8" }}>{m.split(" ")[0]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <StatsBar stories={stories} sprints={sprints} />

      {/* Content */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {view === "board" && (
          <BoardView
            sprints={sprints} stories={stories}
            activeSprint={activeSprint} setActiveSprint={setActiveSprint}
            onStoryClick={setSelectedStory}
            onAddStory={() => setModal("addStory")}
            filterMember={filterMember} setFilterMember={setFilterMember}
          />
        )}
        {view === "backlog" && (
          <BacklogView
            sprints={sprints} stories={stories}
            onStoryClick={setSelectedStory}
            onAddStory={() => setModal("addStory")}
          />
        )}
        {view === "sprints" && (
          <SprintsView
            sprints={sprints} stories={stories}
            onUpdateSprint={handleSaveSprint}
            onAddSprint={() => setModal("addSprint")}
          />
        )}
      </div>
    </div>
  );
}