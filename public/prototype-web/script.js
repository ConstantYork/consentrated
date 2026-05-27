const appRoot = document.getElementById("app");

const EMILY = {
  name: "Emily",
  role: "University Student",
  goal: "Reduce daily screen time and stay focused while studying",
  dailyGoalMinutes: 120,
  focusPreference: "Deep Focus",
  distractingApps: ["Instagram", "TikTok", "YouTube"],
  currentStreak: 7,
  goalSuccessRate: 85
};

const usageApps = [
  { name: "Instagram", time: "3h 15m", minutes: 195, icon: "IG", className: "icon-instagram" },
  { name: "TikTok", time: "2h 10m", minutes: 130, icon: "TT", className: "icon-tiktok" },
  { name: "YouTube", time: "1h 05m", minutes: 65, icon: "YT", className: "icon-youtube" },
  { name: "Messages", time: "45m", minutes: 45, icon: "MS", className: "icon-messages" }
];

const futureFeatures = [
  "Group Challenge",
  "Family Mode",
  "Reward System",
  "Streak Calendar",
  "Why screen time matters",
  "Privacy & Data"
];

const frictionApps = {
  tiktok: {
    name: "TikTok",
    label: "TikTok",
    type: "Short-video feed",
    iconSrc: "../TikTok.png",
    weeklyUsage: "2h 10m this week",
    openedToday: "11 opens today",
    message: "Short videos are easy to open automatically during study breaks."
  },
  rednote: {
    name: "小红书",
    label: "RedNote / 小红书",
    type: "Note feed",
    iconSrc: "../RedNote.svg",
    weeklyUsage: "1h 40m this week",
    openedToday: "8 opens today",
    message: "Lifestyle notes can become a long browsing session when Emily is tired."
  }
};

const tiktokFeedItems = [
  {
    src: "../video/v0200fg10000d6he63nog65qc0cab430.MP4",
    creator: "@study_reset",
    caption: "A quick break can become a long scroll.",
    likes: "22.4k",
    comments: "318",
    sound: "FocusGuard reflection prompt"
  },
  {
    src: "../video/v0300fg10000d1o8savog65qpijvel10.MP4",
    creator: "@campus_focus",
    caption: "Emily opened TikTok during a study block.",
    likes: "18.7k",
    comments: "204",
    sound: "Deep Focus mode"
  },
  {
    src: "../video/v0200fg10000d83g6u7og65o63m4mbv0.MP4",
    creator: "@mindful_break",
    caption: "One more video? Pause first, then decide.",
    likes: "31.1k",
    comments: "512",
    sound: "Gentle friction cue"
  },
  {
    src: "../video/v2700fgi0000d7sidhfog65l7tiqoiug.MP4",
    creator: "@library_timer",
    caption: "Back to the task before the timer ends.",
    likes: "14.2k",
    comments: "126",
    sound: "45 minute study session"
  }
];

const redNoteNotes = [
  { title: "Library desk reset", meta: "1.2k likes", tone: "mint", tag: "Study", author: "Mia", summary: "Small desk changes before a reading sprint." },
  { title: "Campus cafe list", meta: "846 likes", tone: "rose", tag: "Life", author: "Nora", summary: "Places students save for breaks." },
  { title: "Dorm room focus corner", meta: "732 likes", tone: "blue", tag: "Setup", author: "Ava", summary: "A calm corner for phone-free work." },
  { title: "Exam week routine", meta: "1.8k likes", tone: "yellow", tag: "Routine", author: "June", summary: "A checklist that looks useful but can pull attention." },
  { title: "Study playlist picks", meta: "2.4k likes", tone: "purple", tag: "Music", author: "Lily", summary: "Saved sounds for long assignments." },
  { title: "Phone detox day plan", meta: "936 likes", tone: "mint", tag: "Wellbeing", author: "Emily", summary: "Gentle steps for reducing scroll time." },
  { title: "What I pack for lectures", meta: "1.1k likes", tone: "yellow", tag: "Campus", author: "Sara", summary: "A note that invites more browsing." },
  { title: "Evening reset after class", meta: "689 likes", tone: "blue", tag: "Routine", author: "Kay", summary: "Supportive habits after a busy day." }
];

const redNoteTabs = [
  ["following", "关注"],
  ["discover", "发现"],
  ["nearby", "附近"]
];

const redNoteFeeds = {
  following: [
    { title: "Mia's library focus setup", meta: "958 likes", tone: "mint", tag: "Following", author: "Mia", summary: "A saved routine from someone Emily follows." },
    { title: "Nora's low-distraction desk", meta: "621 likes", tone: "blue", tag: "Desk", author: "Nora", summary: "A calm desk checklist before reading." },
    { title: "June's exam week timer", meta: "1.4k likes", tone: "yellow", tag: "Timer", author: "June", summary: "A pomodoro-style plan for assignments." },
    { title: "Lily's phone-free evening", meta: "812 likes", tone: "purple", tag: "Habit", author: "Lily", summary: "Gentle ideas for stopping late-night scrolls." },
    { title: "Ava's lecture bag", meta: "744 likes", tone: "rose", tag: "Campus", author: "Ava", summary: "Saved by Emily during a study break." },
    { title: "Kay's break reminder", meta: "533 likes", tone: "mint", tag: "Wellbeing", author: "Kay", summary: "A supportive note from the people she follows." }
  ],
  discover: redNoteNotes,
  nearby: [
    { title: "Quiet corner near the library", meta: "1.7k likes", tone: "mint", tag: "Nearby", author: "Campus Life", summary: "A nearby place that could help Emily study." },
    { title: "Cafe by psychology building", meta: "903 likes", tone: "rose", tag: "Cafe", author: "Uni Eats", summary: "A popular spot close to Emily's classes." },
    { title: "Dorm common room reset", meta: "678 likes", tone: "blue", tag: "Dorm", author: "Hall B", summary: "Nearby routine ideas from the dorm area." },
    { title: "Study group tonight", meta: "1.1k likes", tone: "yellow", tag: "Group", author: "Library Hub", summary: "A local post that may pull attention during focus time." },
    { title: "Campus walk break route", meta: "554 likes", tone: "purple", tag: "Break", author: "Wellbeing Team", summary: "A healthier alternative to staying on the phone." },
    { title: "Bookable silent room", meta: "789 likes", tone: "mint", tag: "Library", author: "Study Desk", summary: "Nearby study support for deep focus." }
  ]
};

const state = {
  page: "login",
  previousPage: "home",
  authenticated: false,
  dailyGoalMinutes: 120,
  selectedGoalOption: 120,
  customGoal: "",
  focusMode: "Deep Focus",
  blockedApps: ["Instagram", "TikTok", "YouTube"],
  reminders: true,
  insightTab: "Week",
  sessionPaused: false,
  extendedMinutes: 0,
  frictionApp: "tiktok",
  frictionMessage: "",
  redNoteTab: "discover"
};

function minutesToText(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours && mins) return `${hours}h ${mins}m`;
  if (hours) return `${hours}h 00m`;
  return `${mins}m`;
}

function setPage(page) {
  state.previousPage = state.page;
  state.page = page;
  render();
}

function setGoal(minutes) {
  state.dailyGoalMinutes = minutes;
  state.selectedGoalOption = minutes;
  state.customGoal = "";
  render();
}

function setFocusMode(mode) {
  state.focusMode = mode;
  state.blockedApps = mode === "Deep Focus" ? ["Instagram", "TikTok", "YouTube"] : mode === "Light Focus" ? ["TikTok"] : ["Instagram", "TikTok"];
  render();
}

function icon(className, label, small = false) {
  return `<span class="${small ? "small-icon" : "app-icon"} ${className}">${label}</span>`;
}

function profileCard(compact = false) {
  return `
    <section class="profile-card">
      <div class="profile-row">
        <div class="avatar">E</div>
        <div>
          <h2>${EMILY.name}</h2>
          <p class="profile-meta">${EMILY.role}</p>
          ${compact ? "" : `<p class="subcopy">${EMILY.goal}</p>`}
        </div>
      </div>
      <div class="mini-stats">
        <div class="stat-card">
          <span>Streak</span>
          <strong>${EMILY.currentStreak} days</strong>
        </div>
        <div class="stat-card">
          <span>Goal success</span>
          <strong>${EMILY.goalSuccessRate}%</strong>
        </div>
      </div>
    </section>
  `;
}

function brandedAppIcon(appKey) {
  const app = frictionApps[appKey];
  return `
    <span class="brand-app-icon ${appKey}">
      <img src="${app.iconSrc}" alt="${app.label} icon" />
    </span>
  `;
}

function frictionLauncherSection(title = "Gentle Friction demo") {
  return `
    <section class="card stack">
      <div>
        <h2>${title}</h2>
        <p class="subcopy">Simulate the supportive pause Emily sees before opening a distracting app during Deep Focus.</p>
      </div>
      <div class="app-demo-grid">
        ${Object.entries(frictionApps)
          .map(
            ([key, app]) => `
              <button class="app-launch-card" data-friction-app="${key}" type="button" aria-label="Open ${app.label} gentle friction demo">
                ${brandedAppIcon(key)}
                <span>
                  <strong>${app.name}</strong>
                  <small>${app.type}</small>
                </span>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function pageHeader(title, eyebrow = "", pill = "") {
  return `
    <header class="page-header">
      <div>
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
        <h1 class="page-title">${title}</h1>
      </div>
      ${pill ? `<span class="pill">${pill}</span>` : ""}
    </header>
  `;
}

function appShell(content, activeNav = "home") {
  return `
    <section class="screen">
      <div class="scroll-view">${content}</div>
      ${BottomNavigation(activeNav)}
    </section>
  `;
}

function BottomNavigation(activeNav) {
  const items = [
    ["home", "Home", "H"],
    ["usage", "Usage", "U"],
    ["focus", "Focus", "F"],
    ["insights", "Insights", "I"],
    ["settings", "Profile", "P"]
  ];

  return `
    <nav class="bottom-nav" aria-label="Main navigation">
      <div class="bottom-nav-inner">
        ${items
          .map(
            ([page, label, glyph]) => `
              <button class="nav-item ${activeNav === page ? "is-active" : ""}" data-page="${page}" type="button">
                <span class="nav-glyph">${glyph}</span>
                <span>${label}</span>
              </button>
            `
          )
          .join("")}
      </div>
    </nav>
  `;
}

// LoginPage is the mock entry point. It stores no credentials and only changes prototype state.
function LoginPage() {
  return `
    <section class="auth-screen">
      <div class="logo-row">
        <div class="brand-mark"><span class="brand-shield"></span></div>
        <div>
          <h1>FocusGuard</h1>
          <p class="tagline">Take control of your phone.</p>
        </div>
      </div>

      <section class="auth-card stack">
        <div class="field">
          <label for="email">Email</label>
          <input id="email" type="email" value="emily@student.edu" autocomplete="email" />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" type="password" value="focusguard" autocomplete="current-password" />
        </div>
        <button class="button button-primary" data-action="login" type="button">Log in</button>
        <button class="button button-secondary" data-action="demo-login" type="button">Continue as Emily</button>
        <button class="button button-soft" data-page="onboarding" type="button">Set up screen-time goals</button>
      </section>

      <p class="subcopy center-copy">A realistic coursework prototype for healthier screen-time habits.</p>
    </section>
  `;
}

function OnboardingPage() {
  return `
    <section class="onboarding-screen">
      <div class="stack large-gap">
        <div class="brand-mark"><span class="brand-shield"></span></div>
        <div>
          <p class="eyebrow">Welcome</p>
          <h1 class="page-title">Build a calmer phone routine.</h1>
          <p class="subcopy">FocusGuard helps Emily set realistic limits, block distracting apps, and understand progress without shame.</p>
        </div>
        <section class="card stack">
          <div class="settings-row">
            <strong>Personal goal</strong>
            <span>Less scrolling</span>
          </div>
          <div class="settings-row">
            <strong>Study support</strong>
            <span>Deep Focus</span>
          </div>
          <div class="settings-row">
            <strong>Feedback style</strong>
            <span>Supportive</span>
          </div>
        </section>
        <button class="button button-primary" data-page="goal" type="button">Get Started</button>
        <button class="button button-soft" data-action="demo-login" type="button">Skip to dashboard</button>
      </div>
    </section>
  `;
}

function GoalPage() {
  const goalText = minutesToText(state.dailyGoalMinutes);
  return `
    <section class="onboarding-screen">
      <div class="stack large-gap">
        ${pageHeader("Daily Screen Time Goal", "Step 1 of 2", goalText)}
        <div class="goal-value">${goalText}</div>
        <section class="card stack">
          <h2>Quick choices</h2>
          <div class="quick-grid">
            ${[90, 120, 180]
              .map(
                (minutes) => `
                  <button class="choice-card ${state.selectedGoalOption === minutes ? "is-selected" : ""}" data-goal-minutes="${minutes}" type="button">
                    <strong>${minutesToText(minutes)}</strong>
                    <span>${minutes === 120 ? "Recommended" : "Preset"}</span>
                  </button>
                `
              )
              .join("")}
          </div>
          <div class="field">
            <label for="customGoal">Custom input option, in minutes</label>
            <input id="customGoal" type="number" min="30" max="480" value="${state.customGoal}" placeholder="Example: 150" />
          </div>
          <button class="button button-soft" data-action="apply-custom-goal" type="button">Use custom goal</button>
        </section>
        <button class="button button-primary" data-page="mode" type="button">Next</button>
      </div>
    </section>
  `;
}

function ModePage() {
  const modes = [
    ["Deep Focus", "Blocks Instagram, TikTok, and YouTube."],
    ["Light Focus", "Blocks only the strongest distraction."],
    ["Custom", "Choose a flexible blocked-app set."]
  ];

  return `
    <section class="onboarding-screen">
      <div class="stack large-gap">
        ${pageHeader("Choose Focus Mode", "Step 2 of 2", state.focusMode)}
        <section class="mode-grid">
          ${modes
            .map(
              ([mode, description]) => `
                <button class="choice-card ${state.focusMode === mode ? "is-selected" : ""}" data-mode="${mode}" type="button">
                  <strong>${mode}</strong>
                  <span>${description}</span>
                </button>
              `
            )
            .join("")}
        </section>
        <section class="card stack">
          <h2>Blocked apps</h2>
          <div class="blocked-icons">
            ${state.blockedApps.map((name) => icon(appIconClass(name), appInitials(name), true)).join("")}
          </div>
          <p class="subcopy">${state.focusMode} is designed to reduce high-reward scrolling during study sessions.</p>
        </section>
        <button class="button button-primary" data-action="finish-onboarding" type="button">Next</button>
      </div>
    </section>
  `;
}

function DashboardPage() {
  const usageMinutes = 88;
  const progress = Math.round((usageMinutes / state.dailyGoalMinutes) * 100);
  return appShell(
    `
      ${pageHeader("Hi Emily", "Dashboard", `${EMILY.currentStreak} day streak`)}
      <div class="stack">
        ${profileCard(true)}
        <section class="card hero-card stack">
          <div>
            <p class="eyebrow">Today's usage</p>
            <h2 class="hero-title">1h 28m</h2>
            <p class="subcopy">of ${minutesToText(state.dailyGoalMinutes)} daily goal</p>
          </div>
          <div>
            <div class="progress-track"><div class="progress-fill" style="--progress: ${progress}%"></div></div>
            <div class="progress-label"><span>${progress}% used</span><span>${state.dailyGoalMinutes - usageMinutes} min left</span></div>
          </div>
          <button class="button button-primary" data-action="start-focus" type="button">Start Focus Session</button>
        </section>

        <section class="stat-grid">
          <div class="stat-card"><span>Apps</span><strong>42</strong></div>
          <div class="stat-card"><span>Pickups</span><strong>28</strong></div>
          <div class="stat-card"><span>Mode</span><strong>Deep</strong></div>
          <div class="stat-card"><span>Success</span><strong>85%</strong></div>
        </section>

        <section class="card stack">
          <div class="settings-row">
            <strong>Daily limit status</strong>
            <span>Supportive warning preview</span>
          </div>
          <button class="button button-secondary" data-page="limit" type="button">Preview limit reached</button>
        </section>

        ${frictionLauncherSection("Blocked app gentle friction")}
      </div>
    `,
    "home"
  );
}

function UsagePage() {
  const max = Math.max(...usageApps.map((item) => item.minutes));
  return appShell(
    `
      ${pageHeader("App usage", "This week", "4 tracked")}
      <section class="card stack">
        <p class="subcopy">Emily's most distracting apps are shown first so she can scan the pattern quickly.</p>
        <div class="app-list">
          ${usageApps
            .map(
              (item) => `
                <article class="usage-row">
                  ${icon(item.className, item.icon)}
                  <div class="usage-copy">
                    <strong>${item.name}</strong>
                    <span>${item.time}</span>
                  </div>
                  <strong>${item.time}</strong>
                  <div class="usage-bar"><span style="--bar: ${Math.round((item.minutes / max) * 100)}%"></span></div>
                </article>
              `
            )
            .join("")}
        </div>
        <button class="button button-soft" type="button">View All</button>
      </section>
      ${frictionLauncherSection("Open blocked app demo")}
    `,
    "usage"
  );
}

function FocusPage() {
  return appShell(
    `
      ${pageHeader("Focus mode", "Plan", state.focusMode)}
      <div class="stack">
        <section class="card stack">
          <h2>Current setting</h2>
          <div class="settings-row">
            <strong>Mode</strong>
            <span>${state.focusMode}</span>
          </div>
          <div class="settings-row">
            <strong>Until</strong>
            <span>11:30 AM</span>
          </div>
          <div class="settings-row">
            <strong>Blocked apps</strong>
            <span>12</span>
          </div>
          <div class="blocked-icons">
            ${["Instagram", "TikTok", "YouTube", "Messages"].map((name) => icon(appIconClass(name), appInitials(name), true)).join("")}
          </div>
          <button class="button button-primary" data-action="start-focus" type="button">Start Focus Session</button>
        </section>
        ${frictionLauncherSection("Blocked app entry points")}
        <section class="mode-grid">
          ${["Deep Focus", "Light Focus", "Custom"]
            .map(
              (mode) => `
                <button class="choice-card ${state.focusMode === mode ? "is-selected" : ""}" data-mode="${mode}" type="button">
                  <strong>${mode}</strong>
                  <span>${mode === "Deep Focus" ? "Strict blocking for studying." : mode === "Light Focus" ? "Gentler reminders." : "Personalise blocked apps."}</span>
                </button>
              `
            )
            .join("")}
        </section>
      </div>
    `,
    "focus"
  );
}

function ActiveFocusPage() {
  return `
    <section class="active-screen">
      <div class="stack large-gap">
        ${pageHeader("Deep Focus", "Active session", state.sessionPaused ? "Paused" : "Until 11:30 AM")}
        <div class="timer-circle">
          <div class="timer-inner">
            <div>
              <strong>45:00</strong>
              <span>Time left</span>
            </div>
          </div>
        </div>
        <section class="card stack">
          <div class="settings-row">
            <strong>Blocked apps</strong>
            <span>12</span>
          </div>
          <div class="blocked-icons">
            ${["Instagram", "TikTok", "YouTube", "Messages"].map((name) => icon(appIconClass(name), appInitials(name), true)).join("")}
          </div>
        </section>
        <div class="button-row">
          <button class="button button-secondary" data-action="pause-session" type="button">${state.sessionPaused ? "Resume" : "Pause"}</button>
          <button class="button button-danger" data-action="end-session" type="button">End Session</button>
        </div>
      </div>
    </section>
  `;
}

function LimitReachedPage() {
  return `
    <section class="limit-screen">
      <div class="warning-card stack center-copy">
        <div class="warning-illustration"><span class="clock-icon"></span></div>
        <div>
          <p class="eyebrow">Daily goal</p>
          <h1 class="page-title">Time's up!</h1>
          <p class="subcopy">You've reached your daily screen-time goal.</p>
        </div>
        ${state.extendedMinutes ? `<div class="confirm">Goal extended by ${state.extendedMinutes} minutes.</div>` : ""}
        <button class="button button-primary" data-action="take-break" type="button">Take a Break</button>
        <button class="button button-secondary" data-action="extend-limit" type="button">Extend 15 min</button>
      </div>
    </section>
  `;
}

function TikTokPreview(fullScreen = false) {
  return `
    <section class="${fullScreen ? "simulated-app-view" : "app-preview"} tiktok-preview" aria-label="TikTok style vertical video feed">
      <div class="tiktok-device">
        <div class="tiktok-topbar">
          <span>Following</span>
          <strong>For You</strong>
          <span>FocusGuard</span>
        </div>
        <div class="tiktok-feed" data-tiktok-feed tabindex="0" aria-label="Swipe vertically to switch TikTok videos">
          ${tiktokFeedItems
            .map(
              (item, index) => `
                <article class="tiktok-video-card" data-feed-card>
                  <video class="tiktok-video" src="${item.src}" muted loop playsinline ${index === 0 ? "autoplay" : ""}></video>
                  <div class="tiktok-overlay">
                    <span class="pill red">Deep Focus reminder</span>
                    <strong>${item.caption}</strong>
                    <small>${item.creator} · ${item.sound}</small>
                  </div>
                  <div class="tiktok-actions" aria-label="Video actions">
                    <span>♡<small>${item.likes}</small></span>
                    <span>◌<small>${item.comments}</small></span>
                    <span>↗<small>Share</small></span>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
        <div class="tiktok-footer">
          <button class="feed-step" data-feed-step="-1" type="button" aria-label="Previous TikTok video">↑</button>
          <span>Swipe up or down to switch videos</span>
          <button class="feed-step" data-feed-step="1" type="button" aria-label="Next TikTok video">↓</button>
        </div>
        <div class="feed-dots" aria-hidden="true">
          ${tiktokFeedItems.map((_, index) => `<span class="${index === 0 ? "is-active" : ""}"></span>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function RedNotePreview(fullScreen = false) {
  const notes = redNoteFeeds[state.redNoteTab] || redNoteFeeds.discover;

  return `
    <section class="${fullScreen ? "simulated-app-view" : "app-preview"} rednote-preview" aria-label="RedNote style note feed">
      <div class="rednote-shell">
        <div class="rednote-topbar">
          <strong>小红书</strong>
          <span>Search study routines</span>
        </div>
        <div class="rednote-tabs" aria-label="RedNote feed tabs">
          ${redNoteTabs
            .map(
              ([key, label]) => `
                <button class="${state.redNoteTab === key ? "is-selected" : ""}" data-rednote-tab="${key}" type="button" aria-pressed="${state.redNoteTab === key}">
                  ${label}
                </button>
              `
            )
            .join("")}
        </div>
        <div class="rednote-feed" tabindex="0" aria-label="Scroll vertically to browse saved RedNote notes">
          <div class="note-grid">
            ${notes
              .map(
                (note) => `
                  <article class="note-card ${note.tone}">
                    <div class="note-thumb">
                      <span>${note.tag}</span>
                    </div>
                    <strong>${note.title}</strong>
                    <p>${note.summary}</p>
                    <div class="note-meta">
                      <span>${note.author}</span>
                      <small>♡ ${note.meta}</small>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
        <div class="rednote-footer">Swipe up or down to browse notes</div>
      </div>
    </section>
  `;
}

function SimulatedAppPage() {
  const appKey = state.frictionApp;
  const app = frictionApps[appKey] || frictionApps.tiktok;
  const simulatedApp = appKey === "rednote" ? RedNotePreview(true) : TikTokPreview(true);

  return `
    <section class="simulated-screen ${appKey}-screen">
      <div class="focus-pass-bar">
        <span>${app.name} demo pass · 5 min</span>
        <button data-page="focus" type="button">Back to FocusGuard</button>
      </div>
      ${simulatedApp}
    </section>
  `;
}

function GentleFrictionPage() {
  const appKey = state.frictionApp;
  const app = frictionApps[appKey] || frictionApps.tiktok;
  const preview = appKey === "rednote" ? RedNotePreview() : TikTokPreview();

  return appShell(
    `
      ${pageHeader("Gentle Friction", `${app.label} opened`, "Deep Focus on")}
      <div class="stack">
        <section class="card stack">
          <div class="app-open-row">
            ${brandedAppIcon(appKey)}
            <div>
              <h2>${app.name}</h2>
              <p class="subcopy">${app.message}</p>
            </div>
          </div>
          <div>
            <p class="eyebrow">Supportive pause</p>
            <h2>Do you still want to open it?</h2>
            <p class="subcopy">Emily planned to stay focused until 11:30 AM. This pause adds a small moment of reflection without shaming her.</p>
          </div>
          ${state.frictionMessage ? `<div class="confirm">${state.frictionMessage}</div>` : ""}
          <div class="button-row">
            <button class="button button-primary" data-page="focus" type="button">Stay focused</button>
            <button class="button button-secondary" data-action="friction-open" type="button">Open 5 min anyway</button>
          </div>
          <button class="button button-soft" data-page="usage" type="button">Review usage first</button>
        </section>

        <section class="card stack">
          <h2>Why this pause appears</h2>
          <div class="friction-stats">
            <div class="stat-card"><span>Usage</span><strong>${app.weeklyUsage}</strong></div>
            <div class="stat-card"><span>Pattern</span><strong>${app.openedToday}</strong></div>
          </div>
        </section>

        ${preview}

        <section class="card stack">
          <h2>Switch demo app</h2>
          <div class="app-demo-grid">
            ${Object.entries(frictionApps)
              .map(
                ([key, item]) => `
                  <button class="app-launch-card ${appKey === key ? "is-selected" : ""}" data-friction-app="${key}" type="button" aria-label="Open ${item.label} gentle friction demo">
                    ${brandedAppIcon(key)}
                    <span>
                      <strong>${item.name}</strong>
                      <small>${item.type}</small>
                    </span>
                  </button>
                `
              )
              .join("")}
          </div>
        </section>
      </div>
    `,
    "focus"
  );
}

function InsightsPage() {
  const bars = [
    ["M", 118],
    ["T", 104],
    ["W", 132],
    ["T", 88],
    ["F", 112],
    ["S", 96],
    ["S", 74]
  ];
  const max = Math.max(...bars.map(([, value]) => value));
  return appShell(
    `
      ${pageHeader("Progress", "Insights", "85% success")}
      <div class="stack">
        <div class="tabs">
          ${["Day", "Week", "Month"]
            .map((tab) => `<button class="tab ${state.insightTab === tab ? "is-selected" : ""}" data-insight-tab="${tab}" type="button">${tab}</button>`)
            .join("")}
        </div>
        <section class="card hero-card stack">
          <p class="eyebrow">Today</p>
          <h2 class="hero-title">1h 28m</h2>
          <p class="subcopy">20% less than yesterday</p>
          <div class="confirm">Great progress, Emily. You used your phone less than yesterday.</div>
        </section>
        <section class="card stack">
          <h2>Weekly trend</h2>
          <div class="chart">
            ${bars
              .map(
                ([day, value]) => `
                  <div class="bar-item">
                    <div class="bar" style="--height: ${Math.round((value / max) * 132)}px"></div>
                    <span>${day}</span>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
        <section class="stat-grid">
          <div class="stat-card"><span>Longest streak</span><strong>7 days</strong></div>
          <div class="stat-card"><span>Goal success</span><strong>85%</strong></div>
        </section>
      </div>
    `,
    "insights"
  );
}

function SettingsPage() {
  return appShell(
    `
      ${pageHeader("Profile", "Settings", "Emily")}
      <div class="stack">
        ${profileCard(false)}
        <section class="card stack">
          <h2>Settings</h2>
          ${settingsRow("Daily Goal", minutesToText(state.dailyGoalMinutes))}
          ${settingsRow("Focus Mode", state.focusMode.replace(" Focus", ""))}
          ${settingsRow("Blocked Apps", "12")}
          ${settingsRow("Reminders", state.reminders ? "On" : "Off")}
          ${settingsRow("Privacy & Data", "Review")}
          ${settingsRow("Notification Settings", "Manage")}
          ${settingsRow("More Settings", "...")}
        </section>
        <section class="card stack">
          <h2>Future Features</h2>
          <div class="future-grid">
            ${futureFeatures.map((feature) => `<div class="future-item">${feature}</div>`).join("")}
          </div>
        </section>
      </div>
    `,
    "settings"
  );
}

function settingsRow(label, value) {
  return `
    <div class="settings-row">
      <strong>${label}</strong>
      <span>${value}</span>
    </div>
  `;
}

function appIconClass(name) {
  return {
    Instagram: "icon-instagram",
    TikTok: "icon-tiktok",
    YouTube: "icon-youtube",
    Messages: "icon-messages"
  }[name] || "icon-neutral";
}

function appInitials(name) {
  return {
    Instagram: "IG",
    TikTok: "TT",
    YouTube: "YT",
    Messages: "MS"
  }[name] || name.slice(0, 2).toUpperCase();
}

function render() {
  const pages = {
    login: LoginPage,
    onboarding: OnboardingPage,
    goal: GoalPage,
    mode: ModePage,
    home: DashboardPage,
    usage: UsagePage,
    focus: FocusPage,
    active: ActiveFocusPage,
    friction: GentleFrictionPage,
    simulated: SimulatedAppPage,
    insights: InsightsPage,
    settings: SettingsPage,
    limit: LimitReachedPage
  };

  appRoot.innerHTML = (pages[state.page] || DashboardPage)();
  hydrateInteractiveFeeds();
}

// Feed hydration keeps the entertainment-app simulations lightweight while still supporting real scroll behavior.
function hydrateInteractiveFeeds() {
  const tiktokFeed = document.querySelector("[data-tiktok-feed]");
  if (!tiktokFeed) return;

  const cards = Array.from(tiktokFeed.querySelectorAll("[data-feed-card]"));
  const dots = Array.from(document.querySelectorAll(".feed-dots span"));
  const videos = cards.map((card) => card.querySelector("video")).filter(Boolean);

  const setActiveVideo = () => {
    const activeIndex = Math.round(tiktokFeed.scrollTop / Math.max(tiktokFeed.clientHeight, 1));
    cards.forEach((card, index) => card.classList.toggle("is-active", index === activeIndex));
    dots.forEach((dot, index) => dot.classList.toggle("is-active", index === activeIndex));
    videos.forEach((video, index) => {
      if (index === activeIndex) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  };

  tiktokFeed.addEventListener("scroll", setActiveVideo, { passive: true });
  setActiveVideo();
}

function scrollTikTokFeed(step) {
  const tiktokFeed = document.querySelector("[data-tiktok-feed]");
  if (!tiktokFeed) return;

  tiktokFeed.scrollBy({
    top: tiktokFeed.clientHeight * step,
    behavior: "smooth"
  });
}

// Event delegation keeps navigation predictable while screens are re-rendered from mock state.
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const page = button.dataset.page;
  if (page) {
    setPage(page);
    return;
  }

  if (button.dataset.goalMinutes) {
    setGoal(Number(button.dataset.goalMinutes));
    return;
  }

  if (button.dataset.mode) {
    setFocusMode(button.dataset.mode);
    return;
  }

  if (button.dataset.frictionApp) {
    state.frictionApp = button.dataset.frictionApp;
    state.frictionMessage = "";
    setPage("friction");
    return;
  }

  if (button.dataset.insightTab) {
    state.insightTab = button.dataset.insightTab;
    render();
    return;
  }

  if (button.dataset.feedStep) {
    scrollTikTokFeed(Number(button.dataset.feedStep));
    return;
  }

  if (button.dataset.rednoteTab) {
    state.redNoteTab = button.dataset.rednoteTab;
    render();
    return;
  }

  switch (button.dataset.action) {
    case "login":
    case "demo-login":
      state.authenticated = true;
      setPage("home");
      break;
    case "apply-custom-goal": {
      const value = Number(document.getElementById("customGoal")?.value || 0);
      if (value >= 30) {
        setGoal(value);
      }
      break;
    }
    case "finish-onboarding":
      state.authenticated = true;
      setPage("home");
      break;
    case "start-focus":
      state.sessionPaused = false;
      setPage("active");
      break;
    case "pause-session":
      state.sessionPaused = !state.sessionPaused;
      render();
      break;
    case "end-session":
      state.sessionPaused = false;
      setPage("home");
      break;
    case "take-break":
      setPage("home");
      break;
    case "extend-limit":
      state.extendedMinutes += 15;
      state.dailyGoalMinutes += 15;
      render();
      break;
    case "friction-open":
      state.frictionMessage = "";
      setPage("simulated");
      break;
    default:
      break;
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "customGoal") {
    state.customGoal = event.target.value;
  }
});

render();
