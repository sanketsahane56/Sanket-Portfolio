/* =========================
   PORTFOLIO DATA STORE & ADMIN
   ========================= */

/* Global Terminal Command Execution Handler */
window.runTerminalCmd = function(cmd) {
  const output = document.getElementById('terminal-output');
  if (!output) return;

  if (cmd === 'clear') {
    output.innerHTML = `
      <p><span class="term-prompt">sanket@ai-engine:~$</span> system.clear()</p>
      <p class="term-res"><span class="term-info">[INFO]</span> Terminal reset. Ready for user query.</p>
    `;
    return;
  }

  if (cmd === 'skills') {
    output.innerHTML += `
      <p><span class="term-prompt">sanket@ai-engine:~$</span> fetch.tech_stack()</p>
      <p class="term-res"><span class="term-success">[AI & ML]</span> PyTorch, TensorFlow, OpenCV, Scikit-learn, CNNs, Transformers</p>
      <p class="term-res"><span class="term-success">[SOFTWARE]</span> Python, React.js, JavaScript, SQL, HTML5/CSS3, REST APIs, Git</p>
    `;
  } else if (cmd === 'models') {
    output.innerHTML += `
      <p><span class="term-prompt">sanket@ai-engine:~$</span> eval.models_matrix()</p>
      <p class="term-res"><span class="term-success">[ACCURACY]</span> 99.4% average across CV classification testbeds</p>
      <p class="term-res"><span class="term-success">[INFERENCE]</span> Fast batch processing & web optimization active</p>
    `;
  } else if (cmd === 'bio') {
    output.innerHTML += `
      <p><span class="term-prompt">sanket@ai-engine:~$</span> bio.summary()</p>
      <p class="term-res"><span class="term-info">[BIO]</span> Sanket Sahane is a Software & AI Engineer passionate about building deep learning models, computer vision pipelines, and modern web applications.</p>
    `;
  } else if (cmd === 'contact') {
    output.innerHTML += `
      <p><span class="term-prompt">sanket@ai-engine:~$</span> fetch.contact_info()</p>
      <p class="term-res"><span class="term-success">[EMAIL]</span> sanketsahane56@gmail.com</p>
      <p class="term-res"><span class="term-success">[LOCATION]</span> Pune, Maharashtra, India</p>
      <p class="term-res"><span class="term-success">[STATUS]</span> 🟢 Open for AI & Software Roles</p>
    `;
  } else if (cmd === 'demo') {
    output.innerHTML += `
      <p><span class="term-prompt">sanket@ai-engine:~$</span> run.ai_demo_simulation()</p>
      <p class="term-res"><span class="term-info">[SIMULATOR]</span> Initializing Computer Vision pipeline...</p>
      <p class="term-res"><span class="term-success">[SUCCESS]</span> 42 Objects detected in frame | Confidence: 99.8%</p>
    `;
  }

  output.scrollTop = output.scrollHeight;
};

const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: "Data Science & ML Analytics Dashboard",
    desc: "End-to-end Machine Learning model analysis, dataset exploration, and data analytics dashboard.",
    link: "#",
    img: "data science.png",
    preference: 1
  },
  {
    id: 2,
    title: "Interactive Resume Creator",
    desc: "Interactive Resume Creator Website for building custom professional resumes.",
    link: "https://sanketsahane56.github.io/resume-creator-/",
    img: "resumeweb.png",
    preference: 2
  },
  {
    id: 3,
    title: "AI & Data Science Portfolio",
    desc: "Fully animated, interactive personal portfolio webpage showcasing AI, ML, Data Science projects & admin suite.",
    link: "#",
    img: "profileweb.png",
    preference: 3
  }
];

const DEFAULT_PROFILE = {
  name: "Sanket Sahane",
  tagline: "AI & Data Science Student | Machine Learning & Analytics Specialist | Full Stack Developer",
  location: "Pune, Maharashtra, India",
  expertise: "Data Science, AI/ML & Analytics",
  email: "sanketsahane56@gmail.com",
  phone: "+91 9021650961",
  github: "https://github.com/sanketsahane56",
  instagram: "https://www.instagram.com/its_sanket.82/?hl=en",
  whatsapp: "https://wa.me/qr/HM2KGGHGGLO3I1",
  linkedin: "https://linkedin.com",
  bio: "Software & AI Engineer passionate about building deep learning models, computer vision pipelines, and modern web applications.",
  resume_url: "sanketr.pdf",
  profile_img: "sanket1.png",
  badges: [
    "AI & Data Science Student",
    "Data Analytics Specialist",
    "Machine Learning Engineer",
    "Deep Learning Researcher",
    "Python & SQL Developer"
  ]
};

const DEFAULT_CERTS = [
  {
    id: 1,
    title: "SQL For Data Analytics",
    desc: "Comprehensive hands-on training with complex database queries, data manipulation, and analytics projects.",
    img: "SQL.jpg",
    tag: "Database Analytics",
    preference: 1
  },
  {
    id: 2,
    title: "SQL for Data Science Specialization",
    desc: "Advanced SQL data extraction, statistical aggregation, and relational database modeling for data science pipelines.",
    img: "data science.png",
    tag: "Data Science",
    preference: 2
  },
  {
    id: 3,
    title: "Generative AI Fundamentals",
    desc: "Certification covering Large Language Models (LLMs), prompt engineering strategies, and generative neural architectures.",
    img: "GI.png",
    tag: "Generative AI",
    preference: 3
  }
];

const DEFAULT_SKILLS = [
  {
    id: 1,
    name: "Data Science & Analytics",
    category: "Data Science",
    level: 90,
    icon: "fa-solid fa-chart-line",
    tags: ["Python (Pandas, NumPy)", "SQL Databases", "Data Visualization", "Statistical Modeling", "Feature Engineering"],
    preference: 1
  },
  {
    id: 2,
    name: "AI & Machine Learning",
    category: "Artificial Intelligence",
    level: 95,
    icon: "fa-solid fa-brain",
    tags: ["PyTorch", "TensorFlow", "OpenCV", "Scikit-Learn", "Neural Networks"],
    preference: 2
  },
  {
    id: 3,
    name: "Programming Languages",
    category: "Programming",
    level: 88,
    icon: "fa-solid fa-code",
    tags: ["Python", "C / C++", "Java", "JavaScript (ES6+)"],
    preference: 3
  },
  {
    id: 4,
    name: "Web & Frontend Architecture",
    category: "Web Engineering",
    level: 85,
    icon: "fa-solid fa-layer-group",
    tags: ["React.js", "HTML5 / CSS3", "Django", "REST APIs"],
    preference: 4
  },
  {
    id: 5,
    name: "Databases & Development Tools",
    category: "Databases & Tools",
    level: 87,
    icon: "fa-solid fa-database",
    tags: ["MySQL / SQL", "Git & GitHub", "VS Code", "Vercel / Cloud"],
    preference: 5
  }
];

const DEFAULT_MENU = [
  { id: 1, label: "Home", href: "index.html", icon: "fa-solid fa-house", visible: 1, is_admin: 0, preference: 1 },
  { id: 2, label: "About", href: "about.html", icon: "fa-solid fa-user", visible: 1, is_admin: 0, preference: 2 },
  { id: 3, label: "Skills", href: "suu.html", icon: "fa-solid fa-code", visible: 1, is_admin: 0, preference: 3 },
  { id: 4, label: "Projects", href: "project.html", icon: "fa-solid fa-diagram-project", visible: 1, is_admin: 0, preference: 4 },
  { id: 5, label: "Techstack", href: "techstack.html", icon: "fa-solid fa-layer-group", visible: 1, is_admin: 0, preference: 5 },
  { id: 6, label: "Certifications", href: "Certifications.html", icon: "fa-solid fa-certificate", visible: 1, is_admin: 0, preference: 6 },
  { id: 7, label: "Resume", href: "resume.html", icon: "fa-solid fa-file-pdf", visible: 1, is_admin: 0, preference: 7 },
  { id: 8, label: "Contact", href: "contact.html", icon: "fa-solid fa-paper-plane", visible: 1, is_admin: 0, preference: 8 },
  { id: 9, label: "Admin", href: "#", icon: "fa-solid fa-lock", visible: 1, is_admin: 1, preference: 9 }
];

const DEFAULT_SITE_SETTINGS = {
  logo_badge: "AI & Data Science",
  hero_status: "AI & Data Science Student | Open for Roles",
  hero_description: "Passionate AI & Data Science Student specializing in Machine Learning, Data Analytics, Computer Engineering, and Intelligent Data Pipelines. Turning complex data into actionable insights and smart applications.",
  typed_roles: [
    "Artificial Intelligence Engineer",
    "Machine Learning & DL Specialist",
    "Computer Engineer",
    "Full-Stack Software Developer"
  ],
  stat1_num: "AI & ML",
  stat1_label: "Core Specialization",
  stat2_num: "99.4%",
  stat2_label: "Model Accuracy",
  stat3_num: "15+",
  stat3_label: "Systems Built",
  connect_heading: "Let's Build Intelligent Systems Together 🚀",
  connect_desc: "Interested in collaborating on AI engineering projects, software development, or research opportunities? Reach out anytime!",
  footer_tagline: "Artificial Intelligence & Software Engineer",
  footer_copy: "© 2026 Sanket Sahane. Designed for AI & Software Innovation."
};

// Cache variables for immediate rendering
let cachedProjects = DEFAULT_PROJECTS;
let cachedProfile = DEFAULT_PROFILE;
let cachedSkills = DEFAULT_SKILLS;
let cachedCerts = DEFAULT_CERTS;
let cachedMenu = DEFAULT_MENU;
let cachedSiteSettings = { ...DEFAULT_SITE_SETTINGS };
window.portfolioApiOnline = false;

// Helper to merge reorder payload [{id, preference}] cleanly into full objects
function applyLocalReorder(fullList, orderArray) {
  const prefMap = new Map();
  orderArray.forEach((item, idx) => {
    if (item && typeof item === "object") {
      prefMap.set(String(item.id), item.preference || idx + 1);
    } else {
      prefMap.set(String(item), idx + 1);
    }
  });
  return fullList
    .map((item, idx) => ({
      ...item,
      preference: prefMap.has(String(item.id)) ? prefMap.get(String(item.id)) : (item.preference || idx + 1)
    }))
    .sort((a, b) => (a.preference || 0) - (b.preference || 0))
    .map((item, idx) => ({ ...item, preference: idx + 1 }));
}

// Helper to insert/move an item to an exact 1..N preference rank locally
function placeItemAtRank(fullList, itemObj, requestedRank) {
  const others = fullList
    .filter(x => String(x.id) !== String(itemObj.id))
    .sort((a, b) => (a.preference || 0) - (b.preference || 0));
  const rank = requestedRank && requestedRank > 0 ? parseInt(requestedRank) : others.length + 1;
  const idx = Math.min(Math.max(0, rank - 1), others.length);
  others.splice(idx, 0, itemObj);
  return others.map((x, i) => ({ ...x, preference: i + 1 }));
}

// Unified Storage Layer: IndexedDB (hundreds of MB / no 5MB localStorage wall) + safe localStorage mirror
const PortfolioIDB = (() => {
  const DB_NAME = "sanket_portfolio_store";
  const STORE_NAME = "kv";
  let dbPromise = null;

  function open() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    dbPromise = new Promise(resolve => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore localStorage 5MB QuotaExceededError — IndexedDB holds large/unlimited items
    }
    const db = await open();
    if (!db) return;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async function get(key) {
    const db = await open();
    if (db) {
      const val = await new Promise(resolve => {
        try {
          const tx = db.transaction(STORE_NAME, "readonly");
          const req = tx.objectStore(STORE_NAME).get(key);
          req.onsuccess = () => resolve(req.result !== undefined ? req.result : null);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
      if (val !== null) return val;
    }
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  return { set, get };
})();
window.PortfolioIDB = PortfolioIDB;

// Compress uploaded images in browser-only mode so certificates/projects stay crisp & save fast
function compressImageDataUrl(dataUrl, maxWidth = 1400, quality = 0.82) {
  return new Promise(resolve => {
    if (!dataUrl || !dataUrl.startsWith("data:image/") || dataUrl.startsWith("data:image/svg")) {
      return resolve(dataUrl);
    }
    const img = new Image();
    img.onload = () => {
      try {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve(compressed.length < dataUrl.length ? compressed : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

// Unified file upload helper: saves to server /uploads if backend running, else compressed Data URL
async function uploadAssetToServer(file) {
  if (!file) return null;
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  const rawDataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  if (window.portfolioApiOnline) {
    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: file.name, dataUrl: rawDataUrl })
      });
      if (res.ok) {
        const json = await res.json();
        if (json && json.url) {
          return { url: json.url, mode: "server", name: file.name, isPdf };
        }
      }
    } catch (e) {
      console.warn("Upload API unavailable, switching to local mode", e);
      window.portfolioApiOnline = false;
    }
  }

  const finalUrl = isPdf ? rawDataUrl : await compressImageDataUrl(rawDataUrl, 1400, 0.82);
  return { url: finalUrl, mode: "local", name: file.name, isPdf };
}
window.uploadAssetToServer = uploadAssetToServer;

async function fetchPortfolioProjectsFromDB() {
  try {
    const res = await fetch("/api/projects");
    if (res.ok) {
      window.portfolioApiOnline = true;
      cachedProjects = await res.json();
      PortfolioIDB.set("portfolio_projects", cachedProjects);
      return cachedProjects;
    }
  } catch (e) {
    console.warn("API unavailable, falling back to browser DB", e);
  }
  const data = await PortfolioIDB.get("portfolio_projects");
  cachedProjects = Array.isArray(data) ? data : DEFAULT_PROJECTS;
  return cachedProjects;
}
window.fetchPortfolioProjectsFromDB = fetchPortfolioProjectsFromDB;

function getPortfolioProjects() {
  return cachedProjects.slice().sort((a, b) => (a.preference || 0) - (b.preference || 0));
}
window.getPortfolioProjects = getPortfolioProjects;

async function saveProjectToDB(proj) {
  if (window.portfolioApiOnline) {
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(proj)
      });
      if (res.ok) {
        await fetchPortfolioProjectsFromDB();
        hydratePortfolioDOM();
        return true;
      }
    } catch (e) {
      console.warn("API unavailable, saving to browser DB", e);
      window.portfolioApiOnline = false;
    }
  }
  let projects = getPortfolioProjects();
  const targetObj = proj.id
    ? { ...(projects.find(p => p.id == proj.id) || {}), ...proj }
    : { ...proj, id: Date.now() };
  projects = placeItemAtRank(projects, targetObj, proj.preference);
  cachedProjects = projects;
  await PortfolioIDB.set("portfolio_projects", projects);
  hydratePortfolioDOM();
  return true;
}
window.saveProjectToDB = saveProjectToDB;
window.addProjectToDB = saveProjectToDB;

async function reorderProjectsInDB(orderArray) {
  try {
    const res = await fetch("/api/projects/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order: orderArray })
    });
    if (res.ok) {
      window.portfolioApiOnline = true;
      await fetchPortfolioProjectsFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, reordering projects in localStorage", e);
  }
  const merged = applyLocalReorder(getPortfolioProjects(), orderArray);
  savePortfolioProjects(merged);
  return true;
}
window.reorderProjectsInDB = reorderProjectsInDB;

async function deleteProjectFromDB(id) {
  try {
    const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchPortfolioProjectsFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, deleting from localStorage", e);
  }
  const projects = getPortfolioProjects().filter(p => p.id != id).map((p, i) => ({ ...p, preference: i + 1 }));
  savePortfolioProjects(projects);
  return true;
}
window.deleteProjectFromDB = deleteProjectFromDB;

// MENU CRUD & HYDRATION
async function fetchPortfolioMenuFromDB() {
  try {
    const res = await fetch("/api/menu");
    if (res.ok) {
      window.portfolioApiOnline = true;
      cachedMenu = await res.json();
      localStorage.setItem("portfolio_menu", JSON.stringify(cachedMenu));
      return cachedMenu;
    }
  } catch (e) {
    console.warn("Menu API unavailable, falling back to localStorage", e);
  }
  const data = localStorage.getItem("portfolio_menu");
  cachedMenu = data ? JSON.parse(data) : DEFAULT_MENU;
  return cachedMenu;
}
window.fetchPortfolioMenuFromDB = fetchPortfolioMenuFromDB;

function getPortfolioMenu() {
  return cachedMenu.slice().sort((a, b) => (a.preference || 0) - (b.preference || 0));
}
window.getPortfolioMenu = getPortfolioMenu;

async function saveMenuToDB(itemObj) {
  try {
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(itemObj)
    });
    if (res.ok) {
      await fetchPortfolioMenuFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("Menu API unavailable, saving locally", e);
  }
  let items = getPortfolioMenu();
  const targetObj = itemObj.id
    ? { ...(items.find(m => m.id == itemObj.id) || {}), ...itemObj }
    : { ...itemObj, id: Date.now() };
  items = placeItemAtRank(items, targetObj, itemObj.preference);
  cachedMenu = items;
  localStorage.setItem("portfolio_menu", JSON.stringify(items));
  hydratePortfolioDOM();
  return true;
}
window.saveMenuToDB = saveMenuToDB;

async function reorderMenuInDB(orderArray) {
  try {
    const res = await fetch("/api/menu/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order: orderArray })
    });
    if (res.ok) {
      await fetchPortfolioMenuFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("Menu API unavailable, reordering locally", e);
  }
  cachedMenu = applyLocalReorder(getPortfolioMenu(), orderArray);
  localStorage.setItem("portfolio_menu", JSON.stringify(cachedMenu));
  hydratePortfolioDOM();
  return true;
}
window.reorderMenuInDB = reorderMenuInDB;

async function deleteMenuFromDB(id) {
  try {
    const res = await fetch(`/api/menu?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchPortfolioMenuFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("Menu API unavailable, deleting locally", e);
  }
  cachedMenu = getPortfolioMenu().filter(m => m.id != id).map((m, i) => ({ ...m, preference: i + 1 }));
  localStorage.setItem("portfolio_menu", JSON.stringify(cachedMenu));
  hydratePortfolioDOM();
  return true;
}
window.deleteMenuFromDB = deleteMenuFromDB;

// SITE SETTINGS CRUD
async function fetchSiteSettingsFromDB() {
  try {
    const res = await fetch("/api/settings");
    if (res.ok) {
      window.portfolioApiOnline = true;
      cachedSiteSettings = { ...DEFAULT_SITE_SETTINGS, ...(await res.json()) };
      localStorage.setItem("portfolio_site_settings", JSON.stringify(cachedSiteSettings));
      return cachedSiteSettings;
    }
  } catch (e) {
    console.warn("Settings API unavailable, falling back to localStorage", e);
  }
  const data = localStorage.getItem("portfolio_site_settings");
  cachedSiteSettings = data ? { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(data) } : { ...DEFAULT_SITE_SETTINGS };
  return cachedSiteSettings;
}
window.fetchSiteSettingsFromDB = fetchSiteSettingsFromDB;

function getSiteSettings() {
  return cachedSiteSettings || { ...DEFAULT_SITE_SETTINGS };
}
window.getSiteSettings = getSiteSettings;

async function saveSiteSettingsToDB(settingsObj) {
  const merged = { ...DEFAULT_SITE_SETTINGS, ...cachedSiteSettings, ...settingsObj };
  try {
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(merged)
    });
    if (res.ok) {
      await fetchSiteSettingsFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("Settings API unavailable, saving locally", e);
  }
  cachedSiteSettings = merged;
  localStorage.setItem("portfolio_site_settings", JSON.stringify(merged));
  hydratePortfolioDOM();
  return true;
}
window.saveSiteSettingsToDB = saveSiteSettingsToDB;

async function fetchPortfolioProfileFromDB() {
  try {
    const res = await fetch("/api/profile");
    if (res.ok) {
      cachedProfile = await res.json();
      localStorage.setItem("portfolio_profile", JSON.stringify(cachedProfile));
      return cachedProfile;
    }
  } catch (e) {
    console.warn("API unavailable, falling back to localStorage", e);
  }
  const data = localStorage.getItem("portfolio_profile");
  cachedProfile = data ? JSON.parse(data) : DEFAULT_PROFILE;
  return cachedProfile;
}
window.fetchPortfolioProfileFromDB = fetchPortfolioProfileFromDB;

async function saveProfileToDB(prof) {
  try {
    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prof)
    });
    if (res.ok) {
      await fetchPortfolioProfileFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, saving profile to localStorage", e);
  }
  savePortfolioProfile(prof);
  return true;
}
window.saveProfileToDB = saveProfileToDB;

async function fetchPortfolioCertsFromDB() {
  try {
    const res = await fetch("/api/certs");
    if (res.ok) {
      cachedCerts = await res.json();
      PortfolioIDB.set("portfolio_certs", cachedCerts);
      return cachedCerts;
    }
  } catch (e) {
    console.warn("API unavailable, fetching certs from browser DB", e);
  }
  const data = await PortfolioIDB.get("portfolio_certs");
  cachedCerts = Array.isArray(data) ? data : DEFAULT_CERTS;
  return cachedCerts;
}
window.fetchPortfolioCertsFromDB = fetchPortfolioCertsFromDB;

function getAdminCerts() {
  return cachedCerts.slice().sort((a, b) => (a.preference || 0) - (b.preference || 0));
}
window.getAdminCerts = getAdminCerts;

async function saveCertToDB(certObj) {
  if (window.portfolioApiOnline) {
    try {
      const res = await fetch("/api/certs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certObj)
      });
      if (res.ok) {
        await fetchPortfolioCertsFromDB();
        hydratePortfolioDOM();
        return true;
      }
    } catch (e) {
      console.warn("API unavailable, saving cert to browser DB", e);
      window.portfolioApiOnline = false;
    }
  }
  let certs = getAdminCerts();
  const targetObj = certObj.id
    ? { ...(certs.find(c => c.id == certObj.id) || {}), ...certObj }
    : { ...certObj, id: Date.now() };
  certs = placeItemAtRank(certs, targetObj, certObj.preference);
  cachedCerts = certs;
  await PortfolioIDB.set("portfolio_certs", certs);
  hydratePortfolioDOM();
  return true;
}
window.saveCertToDB = saveCertToDB;

async function reorderCertsInDB(orderArray) {
  if (window.portfolioApiOnline) {
    try {
      const res = await fetch("/api/certs/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: orderArray })
      });
      if (res.ok) {
        await fetchPortfolioCertsFromDB();
        hydratePortfolioDOM();
        return true;
      }
    } catch (e) {
      console.warn("API unavailable, reordering certs in browser DB", e);
      window.portfolioApiOnline = false;
    }
  }
  const merged = applyLocalReorder(getAdminCerts(), orderArray);
  cachedCerts = merged;
  await PortfolioIDB.set("portfolio_certs", merged);
  hydratePortfolioDOM();
  return true;
}
window.reorderCertsInDB = reorderCertsInDB;

async function deleteCertFromDB(id) {
  try {
    const res = await fetch(`/api/certs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchPortfolioCertsFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, deleting cert from browser DB", e);
  }
  const certs = getAdminCerts().filter(c => c.id != id).map((c, i) => ({ ...c, preference: i + 1 }));
  PortfolioIDB.set("portfolio_certs", certs);
  cachedCerts = certs;
  hydratePortfolioDOM();
  return true;
}
window.deleteCertFromDB = deleteCertFromDB;

async function resetDBToDefaults() {
  try {
    const res = await fetch("/api/reset", { method: "POST" });
    if (res.ok) {
      await Promise.all([
        fetchPortfolioProjectsFromDB(),
        fetchPortfolioProfileFromDB(),
        fetchPortfolioSkillsFromDB(),
        fetchPortfolioCertsFromDB(),
        fetchPortfolioMenuFromDB(),
        fetchSiteSettingsFromDB()
      ]);
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, resetting localStorage", e);
  }
  resetPortfolioDefaults();
  return true;
}
window.resetDBToDefaults = resetDBToDefaults;

async function fetchPortfolioSkillsFromDB() {
  try {
    const res = await fetch("/api/skills");
    if (res.ok) {
      cachedSkills = await res.json();
      localStorage.setItem("portfolio_skills", JSON.stringify(cachedSkills));
      return cachedSkills;
    }
  } catch (e) {
    console.warn("API unavailable, falling back to localStorage", e);
  }
  const data = localStorage.getItem("portfolio_skills");
  cachedSkills = data ? JSON.parse(data) : DEFAULT_SKILLS;
  return cachedSkills;
}
window.fetchPortfolioSkillsFromDB = fetchPortfolioSkillsFromDB;

function getPortfolioSkills() {
  return cachedSkills.slice().sort((a, b) => (a.preference || 0) - (b.preference || 0));
}
window.getPortfolioSkills = getPortfolioSkills;

async function saveSkillToDB(skillObj) {
  try {
    const res = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(skillObj)
    });
    if (res.ok) {
      await fetchPortfolioSkillsFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, saving skill to localStorage", e);
  }
  let skills = getPortfolioSkills();
  const targetObj = skillObj.id
    ? { ...(skills.find(s => s.id == skillObj.id) || {}), ...skillObj }
    : { ...skillObj, id: Date.now() };
  skills = placeItemAtRank(skills, targetObj, skillObj.preference);
  savePortfolioSkills(skills);
  return true;
}
window.saveSkillToDB = saveSkillToDB;

async function reorderSkillsInDB(orderArray) {
  try {
    const res = await fetch("/api/skills/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order: orderArray })
    });
    if (res.ok) {
      await fetchPortfolioSkillsFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, reordering in localStorage", e);
  }
  savePortfolioSkills(applyLocalReorder(getPortfolioSkills(), orderArray));
  return true;
}
window.reorderSkillsInDB = reorderSkillsInDB;

async function deleteSkillFromDB(id) {
  try {
    const res = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchPortfolioSkillsFromDB();
      hydratePortfolioDOM();
      return true;
    }
  } catch (e) {
    console.warn("API unavailable, deleting skill from localStorage", e);
  }
  const skills = getPortfolioSkills().filter(s => s.id != id).map((s, i) => ({ ...s, preference: i + 1 }));
  savePortfolioSkills(skills);
  return true;
}
window.deleteSkillFromDB = deleteSkillFromDB;

function savePortfolioSkills(skills) {
  cachedSkills = skills;
  localStorage.setItem("portfolio_skills", JSON.stringify(skills));
  hydratePortfolioDOM();
}

function savePortfolioProjects(projects) {
  cachedProjects = projects;
  PortfolioIDB.set("portfolio_projects", projects);
  hydratePortfolioDOM();
}

function getPortfolioProfile() {
  return cachedProfile;
}
window.getPortfolioProfile = getPortfolioProfile;

function savePortfolioProfile(profile) {
  cachedProfile = profile;
  localStorage.setItem("portfolio_profile", JSON.stringify(profile));
  hydratePortfolioDOM();
}

function resetPortfolioDefaults() {
  cachedProjects = DEFAULT_PROJECTS;
  cachedProfile = DEFAULT_PROFILE;
  cachedSkills = DEFAULT_SKILLS;
  cachedCerts = DEFAULT_CERTS;
  cachedMenu = DEFAULT_MENU;
  cachedSiteSettings = { ...DEFAULT_SITE_SETTINGS };
  PortfolioIDB.set("portfolio_projects", DEFAULT_PROJECTS);
  PortfolioIDB.set("portfolio_profile", DEFAULT_PROFILE);
  PortfolioIDB.set("portfolio_skills", DEFAULT_SKILLS);
  PortfolioIDB.set("portfolio_certs", DEFAULT_CERTS);
  PortfolioIDB.set("portfolio_menu", DEFAULT_MENU);
  PortfolioIDB.set("portfolio_site_settings", DEFAULT_SITE_SETTINGS);
  hydratePortfolioDOM();
}

// Dynamic Navbar Menu Hydration across all pages
function hydrateMenuDOM() {
  const navLists = document.querySelectorAll('.navbar-expensive .nav-links');
  if (!navLists.length) return;

  const menuItems = getPortfolioMenu().filter(item => Number(item.visible) !== 0);
  const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  navLists.forEach(ul => {
    ul.innerHTML = menuItems.map(item => {
      const iconHtml = item.icon ? `<i class="${item.icon}"></i> ` : '';
      if (Number(item.is_admin) === 1) {
        return `<li class="admin-nav-item"><a href="#" onclick="openAdminModal(); return false;" class="admin-nav-btn">${iconHtml}${item.label}</a></li>`;
      }
      const hrefVal = item.href || '#';
      const targetAttr = /^https?:\/\//i.test(hrefVal) ? ' target="_blank" rel="noopener"' : '';
      const cleanHref = hrefVal.split('#')[0].split('?')[0].toLowerCase();
      const isActive = cleanHref === currentPage || (currentPage === '' && cleanHref === 'index.html');
      return `<li><a href="${hrefVal}"${targetAttr}${isActive ? ' class="active"' : ''}>${iconHtml}${item.label}</a></li>`;
    }).join('');
  });
}
window.hydrateMenuDOM = hydrateMenuDOM;

// Dynamic Site Branding, Hero, Connect & Footer Hydration
let activeTypedInstance = null;
function hydrateSiteSettingsDOM() {
  const s = getSiteSettings();

  if (s.logo_badge) {
    document.querySelectorAll('.logo-badge').forEach(el => { el.textContent = s.logo_badge; });
  }
  if (s.hero_status) {
    document.querySelectorAll('.hero-status-badge .status-text').forEach(el => { el.textContent = s.hero_status; });
  }
  if (s.hero_description) {
    document.querySelectorAll('.hero-description').forEach(el => { el.textContent = s.hero_description; });
  }
  const statCards = document.querySelectorAll('.hero-stats .stat-card');
  if (statCards.length >= 3) {
    const pairs = [
      [s.stat1_num, s.stat1_label],
      [s.stat2_num, s.stat2_label],
      [s.stat3_num, s.stat3_label]
    ];
    pairs.forEach(([num, lbl], i) => {
      const nEl = statCards[i].querySelector('.stat-num');
      const lEl = statCards[i].querySelector('.stat-label');
      if (nEl && num) nEl.textContent = num;
      if (lEl && lbl) lEl.textContent = lbl;
    });
  }
  if (s.connect_heading) {
    document.querySelectorAll('.connect-header h2').forEach(el => { el.textContent = s.connect_heading; });
  }
  if (s.connect_desc) {
    document.querySelectorAll('.connect-header p').forEach(el => { el.textContent = s.connect_desc; });
  }
  if (s.footer_tagline) {
    document.querySelectorAll('.footer-brand p').forEach(el => { el.textContent = s.footer_tagline; });
  }
  if (s.footer_copy) {
    document.querySelectorAll('.footer-copy p').forEach(el => { el.textContent = s.footer_copy; });
  }

  // Update Typed.js roles if available on page
  const typedTarget = document.getElementById('typed-headline');
  if (typedTarget && typeof Typed !== 'undefined' && Array.isArray(s.typed_roles) && s.typed_roles.length > 0) {
    const rolesKey = s.typed_roles.join('||');
    if (typedTarget.dataset.rolesKey !== rolesKey) {
      typedTarget.dataset.rolesKey = rolesKey;
      if (activeTypedInstance && typeof activeTypedInstance.destroy === 'function') {
        activeTypedInstance.destroy();
      }
      activeTypedInstance = new Typed('#typed-headline', {
        strings: s.typed_roles,
        typeSpeed: 45,
        backSpeed: 25,
        backDelay: 1800,
        loop: true
      });
    }
  }
}
window.hydrateSiteSettingsDOM = hydrateSiteSettingsDOM;

// Dynamic DOM Hydration across all pages
function hydratePortfolioDOM() {
  const prof = getPortfolioProfile();

  // Name Highlights & Titles & Logotext
  document.querySelectorAll('.name-highlight, .logo-text, .logo, .prof-name-text').forEach(el => {
    el.textContent = prof.name || "Sanket Sahane";
  });

  // Tagline / Subtitle
  document.querySelectorAll('.tagline, .prof-tagline-text').forEach(el => {
    if (el.id !== 'typed-headline') {
      el.textContent = prof.tagline || "";
    }
  });

  // Bio / About summary
  document.querySelectorAll('.prof-bio-text').forEach(el => {
    el.textContent = prof.bio || "Software & AI Engineer passionate about building deep learning models, computer vision pipelines, and modern web applications.";
  });

  // Contact Email
  document.querySelectorAll('.prof-email-text').forEach(el => {
    el.textContent = prof.email || "sanketsahane56@gmail.com";
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
    if (prof.email) el.href = `mailto:${prof.email}`;
  });

  // Phone
  document.querySelectorAll('.prof-phone-text').forEach(el => {
    el.textContent = prof.phone || "+91 9021650961";
  });
  document.querySelectorAll('a[href^="tel:"]').forEach(el => {
    if (prof.phone) el.href = `tel:${prof.phone.replace(/[^0-9+]/g, '')}`;
  });

  // Location
  document.querySelectorAll('.prof-location-text').forEach(el => {
    el.textContent = prof.location || "Pune, Maharashtra, India";
  });

  // Primary Focus / Expertise
  document.querySelectorAll('.prof-expertise-text').forEach(el => {
    el.textContent = prof.expertise || "Data Science, AI/ML & Analytics";
  });

  // Social Links: GitHub
  const githubLinks = document.querySelectorAll('a[href*="github.com"], .github-link, a.icon.github, a[title*="GitHub"]');
  githubLinks.forEach(el => {
    if (prof.github) el.href = prof.github;
  });

  // Social Links: Instagram
  const instagramLinks = document.querySelectorAll('a[href*="instagram.com"], .instagram-link, a.icon.instagram, a[title*="Instagram"]');
  instagramLinks.forEach(el => {
    if (prof.instagram) el.href = prof.instagram;
  });

  // Social Links: WhatsApp
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], .whatsapp-link, a.icon.whatsapp, a[title*="WhatsApp"]');
  whatsappLinks.forEach(el => {
    if (prof.whatsapp) el.href = prof.whatsapp;
  });

  // Social Links: LinkedIn
  const linkedinLinks = document.querySelectorAll('a[href*="linkedin.com"], .linkedin-link, a.icon.linkedin, a[title*="LinkedIn"]');
  linkedinLinks.forEach(el => {
    if (prof.linkedin) el.href = prof.linkedin;
  });

  // Resume Download Button Links
  if (prof.resume_url) {
    document.querySelectorAll('a[href*="sanketr.pdf"], .btn-expensive[href*="pdf"]').forEach(el => {
      el.href = prof.resume_url;
    });
  }

  // Profile Image Updates
  if (prof.profile_img) {
    document.querySelectorAll('.profile-img').forEach(img => {
      img.src = prof.profile_img;
    });
  }

  // Info boxes (Location, Expertise, Contact)
  const infoBoxes = document.querySelectorAll('.info-box');
  if (infoBoxes.length >= 3) {
    const locSpan = infoBoxes[0].querySelector('span');
    if (locSpan && prof.location) locSpan.textContent = prof.location;

    const expSpan = infoBoxes[1].querySelector('span');
    if (expSpan && prof.expertise) expSpan.textContent = prof.expertise;

    const emailSpan = infoBoxes[2].querySelector('span');
    if (emailSpan && prof.email) emailSpan.textContent = prof.email;
  }

  // Skills Badges
  const badgesContainer = document.querySelector('.skills-badges:not(.hero-badges)');
  if (badgesContainer && prof.badges && Array.isArray(prof.badges)) {
    badgesContainer.innerHTML = prof.badges.map(b => `<span>${b}</span>`).join('');
  }

  // Render Menu, Site Settings, Projects, Certifications & Skills across all pages
  hydrateMenuDOM();
  hydrateSiteSettingsDOM();
  renderProjectsList();
  renderCertsList();
  renderSkillsList();
}
window.hydratePortfolioDOM = hydratePortfolioDOM;

function renderSkillsList() {
  const containers = document.querySelectorAll('#skills-matrix-grid, .dynamic-skills-grid, #techstack-skills-grid');
  const skills = getPortfolioSkills();

  containers.forEach(container => {
    container.innerHTML = "";
    if (skills.length === 0) {
      container.innerHTML = `<p style="color:#aaa; grid-column:1/-1; text-align:center; padding:30px;">No skills configured.</p>`;
      return;
    }

    skills.forEach((sk, idx) => {
      const card = document.createElement('div');
      card.className = 'expertise-card';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', (idx * 50).toString());

      const iconHtml = (sk.icon && (sk.icon.startsWith('fa-') || sk.icon.includes('fa-')))
        ? `<i class="${sk.icon}"></i>`
        : `<img src="${sk.icon || 'python.png'}" alt="${sk.name}" style="width:38px; height:38px; object-fit:contain;" onerror="this.src='python.png'">`;

      const tagsList = Array.isArray(sk.tags) ? sk.tags : [];
      const tagsHtml = tagsList.map(t => `<li>${t}</li>`).join('');

      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <div class="card-icon-wrapper cyan-glow" style="margin-bottom:0;">
            ${iconHtml}
          </div>
          <span style="font-size:0.85rem; font-weight:800; color:var(--neon-cyan); background:rgba(0,240,255,0.12); padding:4px 12px; border-radius:14px; border:1px solid var(--neon-cyan);">
            ${sk.level || 85}%
          </span>
        </div>
        <h3 style="margin-top:10px; margin-bottom:4px;">${sk.name}</h3>
        <span style="font-size:0.8rem; color:var(--text-secondary); text-transform:uppercase; letter-spacing:1px; font-weight:700; display:block; margin-bottom:10px;">
          ${sk.category || 'General'}
        </span>
        <div style="width:100%; height:6px; background:rgba(255,255,255,0.1); border-radius:10px; margin-bottom:15px; overflow:hidden;">
          <div style="width:${sk.level || 85}%; height:100%; background:linear-gradient(90deg, var(--neon-cyan), #8a2be2); border-radius:10px;"></div>
        </div>
        <ul class="card-tags">
          ${tagsHtml}
        </ul>
      `;
      container.appendChild(card);
    });
  });
}
window.renderSkillsList = renderSkillsList;

function renderProjectsList() {
  const containers = document.querySelectorAll('#projects-container, .dynamic-projects-grid');
  const certGrid = document.querySelector('.cert-grid');
  const projects = getPortfolioProjects();

  containers.forEach(container => {
    container.innerHTML = "";
    if (projects.length === 0) {
      container.innerHTML = `<p style="color:#aaa; grid-column:span 3; text-align:center; padding:30px;">No projects found.</p>`;
    } else {
      projects.forEach((proj, idx) => {
        const card = document.createElement('div');
        card.className = 'showcase-card';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (idx * 100).toString());

        const liveLinkHtml = proj.link && proj.link !== '#' 
          ? `<a href="${proj.link}" target="_blank" class="overlay-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open App</a>`
          : `<a href="#" class="overlay-btn" onclick="return false;"><i class="fa-solid fa-circle-info"></i> View Details</a>`;

        card.innerHTML = `
          <div class="showcase-img-box">
            <img src="${proj.img || 'profileweb.png'}" alt="${proj.title}" onclick="typeof openLightbox !== 'undefined' ? openLightbox(this.src) : null" onerror="this.src='profileweb.png'">
            <div class="showcase-overlay">
              ${liveLinkHtml}
            </div>
          </div>
          <div class="showcase-info">
            <span class="showcase-tag">${proj.tag || 'AI & Data Science'}</span>
            <h3>${proj.title}</h3>
            <p>${proj.desc}</p>
            <a href="${proj.link || '#'}" target="${proj.link && proj.link !== '#' ? '_blank' : '_self'}" class="showcase-link">
              Explore Project <i class="fa-solid fa-chevron-right"></i>
            </a>
          </div>
        `;
        container.appendChild(card);
      });
    }
  });

  if (certGrid) {
    certGrid.innerHTML = "";
    projects.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'cert-card';
      card.innerHTML = `
        <img src="${proj.img || 'profileweb.png'}" alt="${proj.title}" onerror="this.src='profileweb.png'">
        <h3>${proj.title}</h3>
        <p>${proj.desc}</p>
        <a href="${proj.link || '#'}" target="${proj.link && proj.link !== '#' ? '_blank' : '_self'}">
          View Project
        </a>
      `;
      certGrid.appendChild(card);
    });
  }
}
window.renderProjectsList = renderProjectsList;

function renderCertsList() {
  const certsContainers = document.querySelectorAll('#certs-container, .dynamic-certs-grid');
  certsContainers.forEach(container => {
    const certs = getAdminCerts();
    container.innerHTML = "";

    if (certs.length === 0) {
      container.innerHTML = `<p style="color:#aaa; grid-column:span 3; text-align:center; padding:30px;">No certifications found.</p>`;
      return;
    }

    certs.forEach((cert, idx) => {
      const card = document.createElement('div');
      card.className = 'showcase-card';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', (idx * 100).toString());

      const src = cert.img || 'profileweb.png';
      const isPdf = src.toLowerCase().endsWith('.pdf') || src.startsWith('data:application/pdf');
      const mediaHtml = isPdf
        ? `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:linear-gradient(135deg,rgba(0,240,255,0.12),rgba(138,43,226,0.22));color:var(--neon-cyan);">
             <i class="fa-solid fa-file-pdf" style="font-size:3.2rem;"></i>
             <span style="font-size:0.8rem;font-weight:700;letter-spacing:0.06em;">PDF CERTIFICATE</span>
           </div>`
        : `<img src="${src}" alt="${cert.title}" onerror="this.src='profileweb.png'">`;
      const actionLabel = isPdf ? '<i class="fa-solid fa-file-arrow-down"></i> Open PDF' : '<i class="fa-solid fa-expand"></i> View High-Res';

      card.innerHTML = `
        <div class="showcase-img-box" style="height: 200px; cursor: pointer;">
          ${mediaHtml}
          <div class="showcase-overlay">
            <span class="overlay-btn">${actionLabel}</span>
          </div>
        </div>
        <div class="showcase-info">
          <span class="showcase-tag">${cert.tag || 'Certification'}</span>
          <h3>${cert.title}</h3>
          <p>${cert.desc}</p>
        </div>
      `;
      const imgBox = card.querySelector('.showcase-img-box');
      if (imgBox) {
        imgBox.addEventListener('click', () => {
          if (typeof openCertModal === 'function') {
            openCertModal(src);
          } else {
            window.open(src, '_blank', 'noopener');
          }
        });
      }
      container.appendChild(card);
    });
  });
}
window.renderCertsList = renderCertsList;

// Real-time Storage Event Listener for instant multi-tab sync
window.addEventListener('storage', (e) => {
  if (['portfolio_projects', 'portfolio_profile', 'portfolio_certs', 'portfolio_skills', 'portfolio_menu', 'portfolio_site_settings'].includes(e.key)) {
    if (e.key === 'portfolio_projects' && e.newValue) {
      cachedProjects = JSON.parse(e.newValue);
    }
    if (e.key === 'portfolio_profile' && e.newValue) {
      cachedProfile = JSON.parse(e.newValue);
    }
    if (e.key === 'portfolio_skills' && e.newValue) {
      cachedSkills = JSON.parse(e.newValue);
    }
    if (e.key === 'portfolio_certs' && e.newValue) {
      cachedCerts = JSON.parse(e.newValue);
    }
    if (e.key === 'portfolio_menu' && e.newValue) {
      cachedMenu = JSON.parse(e.newValue);
    }
    if (e.key === 'portfolio_site_settings' && e.newValue) {
      cachedSiteSettings = { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(e.newValue) };
    }
    hydratePortfolioDOM();
  }
});

/* =========================
   GLOBAL ADMIN MODAL & OTP AUTH SYSTEM
   ========================= */

let currentOTPCode = null;

window.ensureAdminModalExists = function() {
  if (document.getElementById('adminModal')) return;

  const modalHtml = `
    <div id="adminModal" class="admin-modal">
      <div class="admin-modal-content">
        <span class="admin-modal-close" onclick="closeAdminModal()">&times;</span>
        
        <!-- Step 1: Login View -->
        <div id="adminLoginStep">
          <div class="admin-modal-header">
            <i class="fa-solid fa-shield-halved" style="font-size:2.5rem; color:var(--neon-cyan); margin-bottom:10px;"></i>
            <h3>Admin Authentication</h3>
            <p style="color:#aaa; font-size:0.85rem; margin-top:5px;">Enter admin password to access control panel</p>
          </div>
          <form onsubmit="submitAdminPassword(event)">
            <div class="admin-input-group">
              <input type="password" id="adminPasswordInput" placeholder="Enter Admin Password" required>
              <button type="submit" class="admin-modal-btn"><i class="fa-solid fa-right-to-bracket"></i> Login to Admin</button>
            </div>
            <div id="adminAuthError" class="admin-auth-error"></div>
          </form>
          <a href="#" class="forgot-pwd-link" onclick="switchAdminModalStep('forgotEmail'); return false;">
            <i class="fa-solid fa-key"></i> Forgot Password?
          </a>
        </div>

        <!-- Step 2: Email Request View -->
        <div id="adminForgotEmailStep" style="display:none;">
          <div class="admin-modal-header">
            <i class="fa-solid fa-envelope-open-text" style="font-size:2.5rem; color:var(--neon-cyan); margin-bottom:10px;"></i>
            <h3>Forgot Admin Password</h3>
            <p style="color:#aaa; font-size:0.85rem; margin-top:5px;">Enter official registered email to receive OTP verification code.</p>
          </div>
          <form onsubmit="sendAdminOTP(event)">
            <div class="admin-input-group">
              <input type="email" id="adminOfficialEmail" value="sanketsahane56@gmail.com" placeholder="official@email.com" required>
              <button type="submit" class="admin-modal-btn"><i class="fa-solid fa-paper-plane"></i> Send OTP Verification Code</button>
            </div>
            <div id="adminForgotError" class="admin-auth-error"></div>
          </form>
          <a href="#" class="forgot-pwd-link" onclick="switchAdminModalStep('login'); return false;">
            <i class="fa-solid fa-arrow-left"></i> Back to Login
          </a>
        </div>

        <!-- Step 3: Enter OTP View -->
        <div id="adminVerifyOTPStep" style="display:none;">
          <div class="admin-modal-header">
            <i class="fa-solid fa-user-shield" style="font-size:2.5rem; color:var(--neon-cyan); margin-bottom:10px;"></i>
            <h3>Enter 6-Digit OTP</h3>
            <p style="color:#aaa; font-size:0.85rem; margin-top:5px;">OTP has been sent to your official email (<span style="color:#00f0ff;">sanketsahane56@gmail.com</span>).</p>
          </div>
          <form onsubmit="verifyAdminOTP(event)">
            <div class="admin-input-group">
              <input type="text" id="adminOTPInput" placeholder="Enter 6-digit OTP code" maxlength="6" pattern="[0-9]{6}" required autocomplete="off" style="letter-spacing:4px; font-weight:bold; text-align:center; font-size:1.2rem;">
              <button type="submit" class="admin-modal-btn"><i class="fa-solid fa-circle-check"></i> Verify OTP Code</button>
            </div>
            <div id="adminOTPNotice" class="security-toast-notice" style="display:none;"></div>
            <div id="adminOTPError" class="admin-auth-error"></div>
          </form>
          <a href="#" class="forgot-pwd-link" onclick="sendAdminOTP(null); return false;">
            <i class="fa-solid fa-rotate"></i> Resend OTP
          </a> | 
          <a href="#" class="forgot-pwd-link" onclick="switchAdminModalStep('login'); return false;">
            Cancel
          </a>
        </div>

        <!-- Step 4: Reset Password View -->
        <div id="adminResetPasswordStep" style="display:none;">
          <div class="admin-modal-header">
            <i class="fa-solid fa-lock" style="font-size:2.5rem; color:var(--neon-cyan); margin-bottom:10px;"></i>
            <h3>Set New Admin Password</h3>
            <p style="color:#aaa; font-size:0.85rem; margin-top:5px;">OTP Verified! Enter your new admin password below.</p>
          </div>
          <form onsubmit="resetAdminPassword(event)">
            <div class="admin-input-group">
              <input type="password" id="newAdminPassword" placeholder="New Password" required minlength="4">
              <input type="password" id="confirmAdminPassword" placeholder="Confirm New Password" required minlength="4">
              <button type="submit" class="admin-modal-btn"><i class="fa-solid fa-floppy-disk"></i> Save New Password</button>
            </div>
            <div id="adminResetError" class="admin-auth-error"></div>
          </form>
        </div>

      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
};

window.switchAdminModalStep = function(step) {
  const loginEl = document.getElementById('adminLoginStep');
  const forgotEmailEl = document.getElementById('adminForgotEmailStep');
  const verifyOTPEl = document.getElementById('adminVerifyOTPStep');
  const resetPwdEl = document.getElementById('adminResetPasswordStep');

  if (loginEl) loginEl.style.display = (step === 'login') ? 'block' : 'none';
  if (forgotEmailEl) forgotEmailEl.style.display = (step === 'forgotEmail') ? 'block' : 'none';
  if (verifyOTPEl) verifyOTPEl.style.display = (step === 'verifyOTP') ? 'block' : 'none';
  if (resetPwdEl) resetPwdEl.style.display = (step === 'resetPwd') ? 'block' : 'none';

  const errs = ['adminAuthError', 'adminForgotError', 'adminOTPError', 'adminResetError'];
  errs.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  });
};

window.openAdminModal = function() {
  window.ensureAdminModalExists();
  const modal = document.getElementById('adminModal');
  const pwdInput = document.getElementById('adminPasswordInput');

  if (modal) {
    switchAdminModalStep('login');
    if (pwdInput) pwdInput.value = "";
    modal.style.display = 'flex';
    setTimeout(() => { if (pwdInput) pwdInput.focus(); }, 100);
  }
};

window.closeAdminModal = function() {
  const modal = document.getElementById('adminModal');
  if (modal) modal.style.display = 'none';
};

window.getSavedAdminPassword = function() {
  return localStorage.getItem("admin_password") || "sanket9021";
};

window.submitAdminPassword = function(e) {
  if (e) e.preventDefault();
  const inputPwd = document.getElementById('adminPasswordInput').value;
  const errDiv = document.getElementById('adminAuthError');
  const validPwd = getSavedAdminPassword();

  if (inputPwd === validPwd) {
    sessionStorage.setItem("adminLoggedIn", "true");
    window.closeAdminModal();
    window.location.href = "admin.html";
  } else {
    if (errDiv) errDiv.textContent = "❌ Invalid Password! Access Denied.";
  }
};

const EMAILJS_PUBLIC_KEY = "NksTnkaanUQiM4yNf";
const EMAILJS_SERVICE_ID = "service_sqxtsqt";
const EMAILJS_TEMPLATE_ID = "template_hd1nocr";

function initEmailJS() {
  if (typeof emailjs === "undefined") {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";
    script.onload = () => {
      try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        console.log("[EmailJS] Initialized with public key.");
      } catch (err) {}
    };
    document.head.appendChild(script);
  } else {
    try {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    } catch (err) {}
  }
}
initEmailJS();

window.sendAdminOTP = function(e) {
  if (e) e.preventDefault();
  const emailInput = document.getElementById('adminOfficialEmail').value.trim();
  const errDiv = document.getElementById('adminForgotError');

  if (emailInput.toLowerCase() !== "sanketsahane56@gmail.com") {
    if (errDiv) errDiv.textContent = "❌ Access Denied: Email does not match official admin record.";
    return;
  }

  // Generate 6-digit OTP secretly in memory
  currentOTPCode = Math.floor(100000 + Math.random() * 900000).toString();
  switchAdminModalStep('verifyOTP');

  // Display security notice on screen (NEVER expose OTP code on UI)
  const notice = document.getElementById('adminOTPNotice');
  if (notice) {
    notice.style.display = 'block';
    notice.innerHTML = `📩 <strong>Security Email Dispatched!</strong><br>An OTP verification code has been sent directly to your official email inbox (<b>${emailInput}</b>).<br><span style="font-size:0.8rem; color:#aaa; margin-top:4px; display:inline-block;">Please check your email inbox on your mobile phone or registered device to view your 6-digit code.</span>`;
  }

  const templateParams = {
    to_email: emailInput,
    to_name: "Sanket Sahane",
    from_name: "Portfolio Admin Security",
    otp_code: currentOTPCode,
    otp: currentOTPCode,
    passcode: currentOTPCode,
    message: `Your 6-Digit Admin Password Reset OTP is: ${currentOTPCode}`
  };

  const dispatchEmail = () => {
    if (typeof emailjs !== 'undefined') {
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then((res) => {
          console.log("✅ OTP Email Sent Successfully via EmailJS!", res.status, res.text);
        })
        .catch((err) => {
          console.error("❌ EmailJS Delivery Error:", err);
          if (errDiv) errDiv.textContent = "❌ Error sending email via EmailJS: " + JSON.stringify(err);
        });
    }
  };

  if (typeof emailjs === 'undefined') {
    initEmailJS();
    setTimeout(dispatchEmail, 800);
  } else {
    dispatchEmail();
  }

  fetch("/api/send-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: emailInput, otp: currentOTPCode })
  }).catch(() => {});
};

window.verifyAdminOTP = function(e) {
  if (e) e.preventDefault();
  const enteredOTP = document.getElementById('adminOTPInput').value.trim();
  const errDiv = document.getElementById('adminOTPError');

  if (enteredOTP === currentOTPCode) {
    switchAdminModalStep('resetPwd');
  } else {
    if (errDiv) errDiv.textContent = "❌ Incorrect OTP Code! Please try again.";
  }
};

window.resetAdminPassword = function(e) {
  if (e) e.preventDefault();
  const p1 = document.getElementById('newAdminPassword').value;
  const p2 = document.getElementById('confirmAdminPassword').value;
  const errDiv = document.getElementById('adminResetError');

  if (p1 !== p2) {
    if (errDiv) errDiv.textContent = "❌ Passwords do not match!";
    return;
  }

  if (p1.length < 4) {
    if (errDiv) errDiv.textContent = "❌ Password must be at least 4 characters.";
    return;
  }

  localStorage.setItem("admin_password", p1);
  alert("✅ Password changed successfully! You can now login with your new password.");
  switchAdminModalStep('login');
  document.getElementById('adminPasswordInput').value = p1;
};

// Auto open modal if requested
document.addEventListener("DOMContentLoaded", () => {
  window.ensureAdminModalExists();
  if (window.location.search.includes("admin=true") || window.location.hash === "#admin") {
    setTimeout(window.openAdminModal, 300);
  }
});

document.addEventListener("DOMContentLoaded", async () => {
  ensureAdminModalExists();
  await Promise.all([
    fetchPortfolioProjectsFromDB(),
    fetchPortfolioProfileFromDB(),
    fetchPortfolioSkillsFromDB(),
    fetchPortfolioCertsFromDB(),
    fetchPortfolioMenuFromDB(),
    fetchSiteSettingsFromDB()
  ]);
  hydratePortfolioDOM();
});

// Contact Form Submit safe fallback
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Message sent successfully!');
    this.reset();
  });
}


// AI Chatbot Demo (Placeholder)
const chatBtn = document.getElementById('chat-btn');
if (chatBtn) {
  chatBtn.addEventListener('click', async () => {
    const input = document.getElementById('chat-input').value;
    const output = document.getElementById('chat-output');
    if (!input) return alert('Type something!');
    output.innerHTML = `You: ${input} <br> AI: This is a demo response.`;
    document.getElementById('chat-input').value = '';
  });
}

// AI Image Generator Demo (Placeholder)
const imgBtn = document.getElementById('img-btn');
if (imgBtn) {
  imgBtn.addEventListener('click', async () => {
    const prompt = document.getElementById('img-prompt').value;
    const output = document.getElementById('img-output');
    if (!prompt) return alert('Enter image description!');
    output.innerHTML = `<p>Generated image for "${prompt}" will appear here (demo).</p>`;
    document.getElementById('img-prompt').value = '';
  });
}

const certUpload = document.getElementById('cert-upload');
const addCertBtn = document.getElementById('add-cert');
const certGrid = document.getElementById('cert-grid');

if (addCertBtn && certUpload && certGrid) {
  addCertBtn.addEventListener('click', () => {
    const files = certUpload.files;
    if (files.length === 0) return alert('Select certificate(s) to upload!');

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const certCard = document.createElement('div');
      certCard.classList.add('cert-card');

      // Delete Button
      const delBtn = document.createElement('button');
      delBtn.textContent = '×';
      delBtn.classList.add('delete-btn');
      delBtn.addEventListener('click', () => certCard.remove());
      certCard.appendChild(delBtn);

      if (file.type.startsWith('image/')) {
        // Image certificate
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.alt = file.name;
        certCard.appendChild(img);
      } else if (file.type === "application/pdf") {
        // PDF certificate
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.target = "_blank";
        link.textContent = file.name;
        certCard.appendChild(link);
      }

      certGrid.appendChild(certCard);
    }

    certUpload.value = ''; // reset input
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Subtle parallax background movement
  document.addEventListener("mousemove", (e) => {
    const x = e.clientX / 40;
    const y = e.clientY / 40;
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav drawer toggle & Backdrop overlay management
  let overlay = document.querySelector(".nav-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "nav-overlay";
    document.body.appendChild(overlay);
  }

  window.closeMobileMenu = function() {
    const navLinks = document.querySelector(".nav-links");
    const navOverlay = document.querySelector(".nav-overlay");
    const toggles = document.querySelectorAll(".menu-toggle, #menu-toggle-btn");

    if (navLinks) navLinks.classList.remove("active");
    if (navOverlay) navOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");

    toggles.forEach(t => {
      const icon = t.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    });
  };

  window.toggleMobileMenu = function(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const navLinks = document.querySelector(".nav-links");
    let navOverlay = document.querySelector(".nav-overlay");
    const toggles = document.querySelectorAll(".menu-toggle, #menu-toggle-btn");

    if (!navOverlay) {
      navOverlay = document.createElement("div");
      navOverlay.className = "nav-overlay";
      document.body.appendChild(navOverlay);
    }
    navOverlay.onclick = window.closeMobileMenu;

    if (!navLinks) return;
    const isOpen = navLinks.classList.toggle("active");
    navOverlay.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    toggles.forEach(t => {
      const icon = t.querySelector("i");
      if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });
  };

  // Register click/touch event listeners on all menu toggles
  document.querySelectorAll(".menu-toggle, #menu-toggle-btn").forEach(t => {
    t.addEventListener("click", window.toggleMobileMenu);
    t.addEventListener("touchstart", (e) => {
      e.preventDefault();
      window.toggleMobileMenu(e);
    }, { passive: false });
  });

  if (overlay) {
    overlay.addEventListener("click", window.closeMobileMenu);
  }

  // Auto-close menu when clicking any nav link
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", window.closeMobileMenu);
  });

  // Close on Escape key press
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.closeMobileMenu();
    }
  });

  // Close menu on window resize if expanded to desktop view
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) {
      window.closeMobileMenu();
    }
  });

  /* =========================
     3-MODE THEME SYSTEM (Dark -> Sunset -> Light)
     ========================= */
  window.applyTheme = function(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);

    document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
      if (theme === "dark") {
        btn.innerHTML = '<i class="fa-solid fa-moon" style="color:#00f0ff;"></i>';
        btn.setAttribute("title", "Mode 1/3: Cyber Void (Click for Sunset Mode)");
      } else if (theme === "sunset") {
        btn.innerHTML = '<i class="fa-solid fa-fire-flame-curved" style="color:#ff9f43;"></i>';
        btn.setAttribute("title", "Mode 2/3: Cyber Sunset (Click for Platinum Light Mode)");
      } else {
        btn.innerHTML = '<i class="fa-solid fa-sun" style="color:#0284c7;"></i>';
        btn.setAttribute("title", "Mode 3/3: Platinum Light (Click for Cyber Void Mode)");
      }
    });
  };

  function initTheme() {
    const saved = localStorage.getItem("portfolio_theme") || "dark";
    window.applyTheme(saved);
  }

  window.toggleTheme = function() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    let next = "sunset";
    if (current === "dark") next = "sunset";
    else if (current === "sunset") next = "light";
    else next = "dark";
    window.applyTheme(next);
  };

  // Inject theme toggle button into navbar dynamically if missing
  const navbar = document.querySelector(".navbar-expensive");
  if (navbar && !document.querySelector(".theme-toggle-btn")) {
    const themeBtn = document.createElement("button");
    themeBtn.className = "theme-toggle-btn";
    themeBtn.setAttribute("type", "button");
    themeBtn.onclick = window.toggleTheme;

    const toggleBtn = navbar.querySelector(".menu-toggle");
    if (toggleBtn) {
      navbar.insertBefore(themeBtn, toggleBtn);
    } else {
      navbar.appendChild(themeBtn);
    }
  }

  initTheme();

  // Profile image 3D tilt
  const wrapper = document.querySelector('.profile-image-wrapper');
  const photo = document.querySelector('.profile-img');

  if (wrapper && photo) {
    wrapper.addEventListener('mousemove', (e) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      photo.style.transform = `
        translate(${x / 15}px, ${y / 15}px)
        rotateX(${-y / 25}deg)
        rotateY(${x / 25}deg)
      `;
    });

    wrapper.addEventListener('mouseleave', () => {
      photo.style.transform = '';
    });
  }

  // Resume boxes hover glow
  document.querySelectorAll('.resume-box').forEach(box => {
    if (box) {
      box.addEventListener('mouseenter', () => {
        box.style.boxShadow = '0 0 20px #00ffff';
      });
      box.addEventListener('mouseleave', () => {
        box.style.boxShadow = '';
      });
    }
  });

  // Social icon magnetic hover
  document.querySelectorAll(".platform-icons .icon").forEach(icon => {
    if (icon) {
      icon.addEventListener("mousemove", e => {
        const x = e.offsetX - icon.offsetWidth / 2;
        const y = e.offsetY - icon.offsetHeight / 2;
        icon.style.transform = `translate(${x / 10}px, ${y / 10}px) scale(1.2)`;
      });

      icon.addEventListener("mouseleave", () => {
        icon.style.transform = "";
      });
    }
  });

  // About page photo 3D tilt
  const aboutPhoto = document.querySelector(".about-photo");
  if (aboutPhoto) {
    aboutPhoto.addEventListener("mousemove", (e) => {
      const rect = aboutPhoto.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      aboutPhoto.style.transform = `
        rotateX(${-y / 20}deg)
        rotateY(${x / 20}deg)
      `;
    });

    aboutPhoto.addEventListener("mouseleave", () => {
      aboutPhoto.style.transform = "rotateX(0) rotateY(0)";
    });
  }

  // Contact Page Tab Switcher (General Message vs Hire Me Form)
  window.switchContactTab = function(tabName) {
    const msgForm = document.getElementById("general-msg-form");
    const hireForm = document.getElementById("hire-me-form");
    const msgBtn = document.getElementById("tab-btn-msg");
    const hireBtn = document.getElementById("tab-btn-hire");

    if (!msgForm || !hireForm) return;

    if (tabName === "hire") {
      msgForm.style.display = "none";
      hireForm.style.display = "block";
      if (msgBtn) msgBtn.classList.remove("active-tab");
      if (hireBtn) hireBtn.classList.add("active-tab");
    } else {
      hireForm.style.display = "none";
      msgForm.style.display = "block";
      if (hireBtn) hireBtn.classList.remove("active-tab");
      if (msgBtn) msgBtn.classList.add("active-tab");
    }
  };

  // Check URL hash (#hire or #hire-me) on load or hashchange
  function checkContactHash() {
    if (window.location.hash === "#hire" || window.location.hash === "#hire-me") {
      window.switchContactTab("hire");
      const formBox = document.querySelector(".contact-card-box");
      if (formBox) {
        formBox.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  // Handle select dropdown "Other" choice to reveal custom text inputs
  window.handleSelectChange = function(selectElem, customInputId) {
    const customInput = document.getElementById(customInputId);
    if (!customInput) return;
    if (selectElem.value === "Other") {
      customInput.style.display = "block";
      customInput.required = true;
      customInput.focus();
    } else {
      customInput.style.display = "none";
      customInput.required = false;
      customInput.value = "";
    }
  };

  checkContactHash();
  window.addEventListener("hashchange", checkContactHash);
});

/* Typed.js Headline Initialization */
document.addEventListener("DOMContentLoaded", () => {
  const typedTarget = document.getElementById("typed-headline");
  if (typedTarget && typeof Typed !== "undefined" && !activeTypedInstance) {
    const roles = (cachedSiteSettings && Array.isArray(cachedSiteSettings.typed_roles) && cachedSiteSettings.typed_roles.length)
      ? cachedSiteSettings.typed_roles
      : [
          "Artificial Intelligence Engineer",
          "Machine Learning & DL Specialist",
          "Computer Engineer",
          "Full-Stack Software Developer"
        ];
    typedTarget.dataset.rolesKey = roles.join('||');
    activeTypedInstance = new Typed("#typed-headline", {
      strings: roles,
      typeSpeed: 45,
      backSpeed: 25,
      backDelay: 1800,
      loop: true
    });
  }

  initAiBentoLab();
});

/* =========================================================
   INTERACTIVE AI ENGINEERING BENTO LAB
   ========================================================= */
function initAiBentoLab() {
  const lab = document.getElementById("ai-lab");
  if (!lab) return;

  // 1. Cursor Spotlight Glow on Bento Cards
  lab.querySelectorAll(".bento-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // 2. Interactive ML Pipeline Simulator
  const stages = [
    {
      badge: "STAGE 01 / 05",
      latency: "142 ms",
      title: "Multi-Source Data Ingestion",
      desc: "Connecting structured SQL databases, REST APIs, and raw image/video streams into a unified, reproducible ingestion layer.",
      metrics: [
        ["Records", "128.4K"],
        ["Schema", "Verified"],
        ["Format", "Parquet"]
      ],
      filename: "pipeline/ingest.py",
      lang: "PYTHON",
      code:
`<span class="tk-kw">import</span> pandas <span class="tk-kw">as</span> pd
<span class="tk-kw">from</span> sqlalchemy <span class="tk-kw">import</span> create_engine

<span class="tk-cm"># Pull fresh records & validate schema</span>
engine = <span class="tk-fn">create_engine</span>(<span class="tk-str">"postgresql://ai_prod"</span>)
df = pd.<span class="tk-fn">read_sql</span>(<span class="tk-str">"SELECT * FROM telemetry"</span>, engine)
df.<span class="tk-fn">to_parquet</span>(<span class="tk-str">"data/raw_snapshot.parquet"</span>)`,
      tools: ["Python", "SQL", "REST APIs", "Pandas", "OpenCV"]
    },
    {
      badge: "STAGE 02 / 05",
      latency: "318 ms",
      title: "Preprocessing & Feature Engineering",
      desc: "Removing noise, normalizing distributions, augmenting image tensors, and engineering high-signal features for fast convergence.",
      metrics: [
        ["Null Values", "0.0%"],
        ["Features", "42 Engineered"],
        ["Split", "80 / 10 / 10"]
      ],
      filename: "pipeline/transform.py",
      lang: "PYTHON",
      code:
`<span class="tk-kw">from</span> sklearn.preprocessing <span class="tk-kw">import</span> StandardScaler

<span class="tk-cm"># Handle outliers & scale numerical matrix</span>
X = df.<span class="tk-fn">dropna</span>().<span class="tk-fn">drop</span>(columns=[<span class="tk-str">"label"</span>])
scaler = <span class="tk-fn">StandardScaler</span>()
X_scaled = scaler.<span class="tk-fn">fit_transform</span>(X)
<span class="tk-fn">print</span>(<span class="tk-str">f"Ready tensor shape: {X_scaled.shape}"</span>)`,
      tools: ["NumPy", "Scikit-Learn", "Feature Scaling", "Augmentation"]
    },
    {
      badge: "STAGE 03 / 05",
      latency: "2.41 s",
      title: "Deep Neural Model Training",
      desc: "Training PyTorch / TensorFlow architectures with AdamW optimization, mixed precision, learning-rate scheduling, and early stopping.",
      metrics: [
        ["Epochs", "60 / 60"],
        ["Final Loss", "0.024"],
        ["Hardware", "CUDA GPU"]
      ],
      filename: "models/train.py",
      lang: "PYTORCH",
      code:
`<span class="tk-kw">for</span> epoch <span class="tk-kw">in</span> <span class="tk-fn">range</span>(<span class="tk-num">60</span>):
    optimizer.<span class="tk-fn">zero_grad</span>()
    preds = <span class="tk-fn">model</span>(batch_x)
    loss = <span class="tk-fn">criterion</span>(preds, batch_y)
    loss.<span class="tk-fn">backward</span>()
    optimizer.<span class="tk-fn">step</span>()`,
      tools: ["PyTorch", "TensorFlow", "AdamW", "Transfer Learning"]
    },
    {
      badge: "STAGE 04 / 05",
      latency: "96 ms",
      title: "Validation & Error Diagnostics",
      desc: "Stress-testing generalization across unseen folds using precision, recall, F1-score, ROC-AUC, and confusion matrix inspection.",
      metrics: [
        ["Accuracy", "99.4%"],
        ["F1-Score", "0.991"],
        ["ROC-AUC", "0.996"]
      ],
      filename: "models/evaluate.py",
      lang: "PYTHON",
      code:
`<span class="tk-kw">from</span> sklearn.metrics <span class="tk-kw">import</span> f1_score, accuracy_score

<span class="tk-cm"># Benchmark unseen validation holdout</span>
acc = <span class="tk-fn">accuracy_score</span>(y_test, y_pred)
f1  = <span class="tk-fn">f1_score</span>(y_test, y_pred, average=<span class="tk-str">"weighted"</span>)
<span class="tk-kw">assert</span> acc >= <span class="tk-num">0.98</span>, <span class="tk-str">"Threshold not met"</span>`,
      tools: ["Cross-Validation", "Confusion Matrix", "ROC-AUC", "Weights"]
    },
    {
      badge: "STAGE 05 / 05",
      latency: "18 ms",
      title: "API Serving & Interactive UI",
      desc: "Wrapping exported weights behind fast REST inference endpoints and delivering real-time predictions through responsive web apps.",
      metrics: [
        ["P95 Latency", "18 ms"],
        ["Uptime", "99.9%"],
        ["Stack", "API + React"]
      ],
      filename: "api/serve.py",
      lang: "FASTAPI",
      code:
`@app.<span class="tk-fn">post</span>(<span class="tk-str">"/v1/predict"</span>)
<span class="tk-kw">async def</span> <span class="tk-fn">predict</span>(payload: InputSchema):
    tensor = <span class="tk-fn">preprocess</span>(payload.data)
    score = model.<span class="tk-fn">infer</span>(tensor)
    <span class="tk-kw">return</span> {<span class="tk-str">"confidence"</span>: <span class="tk-fn">round</span>(score, <span class="tk-num">4</span>), <span class="tk-str">"ok"</span>: <span class="tk-kw">True</span>}`,
      tools: ["Django / API", "React.js", "Git", "Production UI"]
    }
  ];

  let activeStage = 0;
  let pipelineTimer = null;

  function renderStage(idx, instant = false) {
    const s = stages[idx];
    if (!s) return;
    activeStage = idx;

    const applyContent = () => {
      const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setText("stage-badge", s.badge);
      const latencyEl = document.getElementById("stage-latency");
      if (latencyEl) latencyEl.innerHTML = `<i class="fa-solid fa-bolt"></i> ${s.latency}`;
      setText("stage-title", s.title);
      setText("stage-desc", s.desc);
      s.metrics.forEach((m, i) => {
        setText(`m-label-${i}`, m[0]);
        setText(`m-val-${i}`, m[1]);
      });
      setText("stage-filename", s.filename);
      setText("stage-lang", s.lang);
      const codeEl = document.getElementById("stage-code");
      if (codeEl) codeEl.innerHTML = s.code;
      const toolsEl = document.getElementById("stage-tools");
      if (toolsEl) {
        toolsEl.innerHTML = s.tools.map(t => `<span class="stage-tool-chip">${t}</span>`).join("");
      }
    };

    const panel = document.getElementById("pipeline-stage-panel");
    if (panel) {
      if (instant) {
        applyContent();
      } else {
        panel.classList.add("is-switching");
        setTimeout(() => {
          applyContent();
          panel.classList.remove("is-switching");
        }, 110);
      }
    }

    document.querySelectorAll(".pipeline-step").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
      btn.classList.toggle("completed", i < idx);
    });

    const fill = document.getElementById("pipeline-progress-fill");
    if (fill) {
      fill.style.width = `${(idx / (stages.length - 1)) * 100}%`;
    }
  }

  window.selectPipelineStage = function(idx) {
    if (pipelineTimer) {
      clearInterval(pipelineTimer);
      pipelineTimer = null;
      const runBtn = document.getElementById("pipeline-run-btn");
      const statusPill = document.getElementById("pipeline-status");
      if (runBtn) {
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fa-solid fa-play"></i> Run Pipeline';
      }
      if (statusPill) {
        statusPill.classList.remove("is-running");
        statusPill.innerHTML = '<span class="p-dot"></span> READY';
      }
    }
    renderStage(idx);
    if (typeof window.__fireNeuralBurst === "function") window.__fireNeuralBurst();
  };

  window.runAiPipeline = function() {
    if (pipelineTimer) return;
    const runBtn = document.getElementById("pipeline-run-btn");
    const statusPill = document.getElementById("pipeline-status");
    let step = 0;

    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Running...';
    }
    if (statusPill) {
      statusPill.classList.add("is-running");
      statusPill.innerHTML = '<span class="p-dot"></span> RUNNING';
    }

    renderStage(0);
    if (typeof window.__fireNeuralBurst === "function") window.__fireNeuralBurst();

    pipelineTimer = setInterval(() => {
      step++;
      if (step >= stages.length) {
        clearInterval(pipelineTimer);
        pipelineTimer = null;
        if (runBtn) {
          runBtn.disabled = false;
          runBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Replay';
        }
        if (statusPill) {
          statusPill.classList.remove("is-running");
          statusPill.innerHTML = '<span class="p-dot"></span> DEPLOYED';
        }
        return;
      }
      renderStage(step);
      if (typeof window.__fireNeuralBurst === "function") window.__fireNeuralBurst();
    }, 1150);
  };

  // Initial render (instant)
  renderStage(0, true);

  // 3. Interactive Neural Network Canvas
  const canvas = document.getElementById("neural-canvas");
  const wrap = document.getElementById("neural-canvas-wrap");
  if (canvas && wrap) {
    const ctx = canvas.getContext("2d");
    const layerSizes = [3, 5, 4, 2];
    let nodes = [];
    let edges = [];
    let pulses = [];
    let passCount = 1;

    function getThemePalette() {
      const theme = document.documentElement.getAttribute("data-theme");
      if (theme === "sunset") {
        return { node: "#ff477e", alt: "#ff9f43", pulse: "#ffd166", edge: "rgba(255, 159, 67, 0.22)" };
      }
      if (theme === "light") {
        return { node: "#38bdf8", alt: "#a78bfa", pulse: "#34d399", edge: "rgba(56, 189, 248, 0.24)" };
      }
      return { node: "#00f0ff", alt: "#8a2be2", pulse: "#00ff87", edge: "rgba(0, 240, 255, 0.2)" };
    }

    function buildNetwork() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = wrap.clientWidth || 380;
      const h = wrap.clientHeight || 188;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      edges = [];
      const padX = 44;
      const padY = 26;
      const stepX = (w - padX * 2) / (layerSizes.length - 1);

      layerSizes.forEach((count, lIdx) => {
        const layerNodes = [];
        const usableH = h - padY * 2;
        const stepY = count > 1 ? usableH / (count - 1) : 0;
        for (let i = 0; i < count; i++) {
          layerNodes.push({
            x: padX + lIdx * stepX,
            y: count > 1 ? padY + i * stepY : h / 2,
            layer: lIdx,
            glow: 0
          });
        }
        nodes.push(layerNodes);
      });

      for (let l = 0; l < nodes.length - 1; l++) {
        nodes[l].forEach(a => {
          nodes[l + 1].forEach(b => {
            edges.push({ a, b, layer: l });
          });
        });
      }
    }

    function fireBurst(incrementCounter = true) {
      if (incrementCounter) {
        passCount++;
        const el = document.getElementById("neural-pass-count");
        if (el) el.textContent = String(passCount).padStart(3, "0");
      }
      edges.forEach(e => {
        if (Math.random() < 0.7) {
          pulses.push({
            edge: e,
            t: 0,
            speed: 0.018 + Math.random() * 0.014,
            delay: e.layer * 18 + Math.random() * 8
          });
        }
      });
    }

    window.__fireNeuralBurst = () => fireBurst(true);
    wrap.addEventListener("click", () => fireBurst(true));

    function draw() {
      const pal = getThemePalette();
      const w = wrap.clientWidth || 380;
      const h = wrap.clientHeight || 188;
      ctx.clearRect(0, 0, w, h);

      // Edges
      edges.forEach(e => {
        ctx.beginPath();
        ctx.moveTo(e.a.x, e.a.y);
        ctx.lineTo(e.b.x, e.b.y);
        ctx.strokeStyle = pal.edge;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        if (p.delay > 0) {
          p.delay--;
          continue;
        }
        p.t += p.speed;
        if (p.t >= 1) {
          p.edge.b.glow = 1;
          pulses.splice(i, 1);
          continue;
        }
        const x = p.edge.a.x + (p.edge.b.x - p.edge.a.x) * p.t;
        const y = p.edge.a.y + (p.edge.b.y - p.edge.a.y) * p.t;
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = pal.pulse;
        ctx.shadowColor = pal.pulse;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Nodes
      nodes.forEach((layer, lIdx) => {
        layer.forEach(n => {
          n.glow = Math.max(0, n.glow - 0.03);
          const color = lIdx === 0 || lIdx === layerSizes.length - 1 ? pal.node : pal.alt;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 6 + n.glow * 3, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.shadowColor = color;
          ctx.shadowBlur = 10 + n.glow * 14;
          ctx.fill();
          ctx.shadowBlur = 0;

          ctx.beginPath();
          ctx.arc(n.x, n.y, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
        });
      });

      requestAnimationFrame(draw);
    }

    buildNetwork();
    fireBurst(false);
    setInterval(() => fireBurst(false), 3200);
    window.addEventListener("resize", buildNetwork);
    requestAnimationFrame(draw);
  }

  // 4. Live Pune IST Clock
  function updatePuneClock() {
    const timeEl = document.getElementById("pune-live-time");
    const dateEl = document.getElementById("pune-live-date");
    if (!timeEl || !dateEl) return;
    const now = new Date();
    try {
      timeEl.textContent = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      }).toUpperCase();
      dateEl.textContent = now.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch {
      timeEl.textContent = now.toLocaleTimeString();
      dateEl.textContent = now.toDateString();
    }
  }
  updatePuneClock();
  setInterval(updatePuneClock, 1000);
}


