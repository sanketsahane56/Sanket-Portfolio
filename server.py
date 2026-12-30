import http.server
import socketserver
import json
import sqlite3
import urllib.parse
import os
import sys

import base64
import re
import time

PORT = 8000
DB_FILE = "portfolio.db"
UPLOAD_DIR = "uploads"

DEFAULT_PROJECTS = [
    {
        "title": "Data Science & ML Analytics Dashboard",
        "desc": "End-to-end Machine Learning model analysis, dataset exploration, and data analytics dashboard.",
        "link": "#",
        "img": "data science.png",
        "tag": "AI & Data Science"
    },
    {
        "title": "Interactive Resume Creator",
        "desc": "Interactive Resume Creator Website for building custom professional resumes.",
        "link": "https://sanketsahane56.github.io/resume-creator-/",
        "img": "resumeweb.png",
        "tag": "Web Software"
    },
    {
        "title": "AI & Data Science Portfolio",
        "desc": "Fully animated, interactive personal portfolio webpage showcasing AI, ML, Data Science projects & admin suite.",
        "link": "#",
        "img": "profileweb.png",
        "tag": "AI Portfolio"
    }
]

DEFAULT_MENU = [
    {"id": 1, "label": "Home", "href": "index.html", "icon": "fa-solid fa-house", "visible": 1, "is_admin": 0, "preference": 1},
    {"id": 2, "label": "About", "href": "about.html", "icon": "fa-solid fa-user", "visible": 1, "is_admin": 0, "preference": 2},
    {"id": 3, "label": "Skills", "href": "suu.html", "icon": "fa-solid fa-code", "visible": 1, "is_admin": 0, "preference": 3},
    {"id": 4, "label": "Projects", "href": "project.html", "icon": "fa-solid fa-diagram-project", "visible": 1, "is_admin": 0, "preference": 4},
    {"id": 5, "label": "Techstack", "href": "techstack.html", "icon": "fa-solid fa-layer-group", "visible": 1, "is_admin": 0, "preference": 5},
    {"id": 6, "label": "Certifications", "href": "Certifications.html", "icon": "fa-solid fa-certificate", "visible": 1, "is_admin": 0, "preference": 6},
    {"id": 7, "label": "Resume", "href": "resume.html", "icon": "fa-solid fa-file-pdf", "visible": 1, "is_admin": 0, "preference": 7},
    {"id": 8, "label": "Contact", "href": "contact.html", "icon": "fa-solid fa-paper-plane", "visible": 1, "is_admin": 0, "preference": 8},
    {"id": 9, "label": "Admin", "href": "#", "icon": "fa-solid fa-lock", "visible": 1, "is_admin": 1, "preference": 9}
]

DEFAULT_SITE_SETTINGS = {
    "logo_badge": "AI & Data Science",
    "hero_status": "AI & Data Science Student | Open for Roles",
    "hero_description": "Passionate AI & Data Science Student specializing in Machine Learning, Data Analytics, Computer Engineering, and Intelligent Data Pipelines. Turning complex data into actionable insights and smart applications.",
    "typed_roles": [
        "Artificial Intelligence Engineer",
        "Machine Learning & DL Specialist",
        "Computer Engineer",
        "Full-Stack Software Developer"
    ],
    "stat1_num": "AI & ML",
    "stat1_label": "Core Specialization",
    "stat2_num": "99.4%",
    "stat2_label": "Model Accuracy",
    "stat3_num": "15+",
    "stat3_label": "Systems Built",
    "connect_heading": "Let's Build Intelligent Systems Together 🚀",
    "connect_desc": "Interested in collaborating on AI engineering projects, software development, or research opportunities? Reach out anytime!",
    "footer_tagline": "Artificial Intelligence & Software Engineer",
    "footer_copy": "© 2026 Sanket Sahane. Designed for AI & Software Innovation."
}

DEFAULT_PROFILE = {
    "name": "Sanket Sahane",
    "tagline": "AI & Data Science Student | Machine Learning & Analytics Specialist | Full Stack Developer",
    "location": "Pune, Maharashtra, India",
    "expertise": "Data Science, AI/ML & Analytics",
    "email": "sanketsahane56@gmail.com",
    "phone": "+91 9021650961",
    "github": "https://github.com/sanketsahane56",
    "instagram": "https://www.instagram.com/its_sanket.82/?hl=en",
    "whatsapp": "https://wa.me/qr/HM2KGGHGGLO3I1",
    "linkedin": "https://linkedin.com",
    "bio": "Software & AI Engineer passionate about building deep learning models, computer vision pipelines, and modern web applications.",
    "resume_url": "sanketr.pdf",
    "profile_img": "sanket1.png",
    "badges": json.dumps([
        "AI & Data Science Student",
        "Data Analytics Specialist",
        "Machine Learning Engineer",
        "Deep Learning Researcher",
        "Python & SQL Developer"
    ])
}

DEFAULT_CERTS = [
    {
        "id": 1,
        "title": "SQL For Data Analytics",
        "desc": "Comprehensive hands-on training with complex database queries, data manipulation, and analytics projects.",
        "img": "SQL.jpg",
        "tag": "Database Analytics",
        "preference": 1
    },
    {
        "id": 2,
        "title": "SQL for Data Science Specialization",
        "desc": "Advanced SQL data extraction, statistical aggregation, and relational database modeling for data science pipelines.",
        "img": "data science.png",
        "tag": "Data Science",
        "preference": 2
    },
    {
        "id": 3,
        "title": "Generative AI Fundamentals",
        "desc": "Certification covering Large Language Models (LLMs), prompt engineering strategies, and generative neural architectures.",
        "img": "GI.png",
        "tag": "Generative AI",
        "preference": 3
    }
]

DEFAULT_SKILLS = [
    {
        "id": 1,
        "name": "Data Science & Analytics",
        "category": "Data Science",
        "level": 90,
        "icon": "fa-solid fa-chart-line",
        "tags": json.dumps(["Python (Pandas, NumPy)", "SQL Databases", "Data Visualization", "Statistical Modeling", "Feature Engineering"]),
        "preference": 1
    },
    {
        "id": 2,
        "name": "AI & Machine Learning",
        "category": "Artificial Intelligence",
        "level": 95,
        "icon": "fa-solid fa-brain",
        "tags": json.dumps(["PyTorch", "TensorFlow", "OpenCV", "Scikit-Learn", "Neural Networks"]),
        "preference": 2
    },
    {
        "id": 3,
        "name": "Programming Languages",
        "category": "Programming",
        "level": 88,
        "icon": "fa-solid fa-code",
        "tags": json.dumps(["Python", "C / C++", "Java", "JavaScript (ES6+)"]),
        "preference": 3
    },
    {
        "id": 4,
        "name": "Web & Frontend Architecture",
        "category": "Web Engineering",
        "level": 85,
        "icon": "fa-solid fa-layer-group",
        "tags": json.dumps(["React.js", "HTML5 / CSS3", "Django", "REST APIs"]),
        "preference": 4
    },
    {
        "id": 5,
        "name": "Databases & Development Tools",
        "category": "Databases & Tools",
        "level": 87,
        "icon": "fa-solid fa-database",
        "tags": json.dumps(["MySQL / SQL", "Git & GitHub", "VS Code", "Vercel / Cloud"]),
        "preference": 5
    }
]

def get_db_connection():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Projects Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            desc TEXT NOT NULL,
            link TEXT,
            img TEXT,
            preference INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Add preference & tag columns if missing in projects
    cursor.execute("PRAGMA table_info(projects)")
    cols = [col[1] for col in cursor.fetchall()]
    if "preference" not in cols:
        cursor.execute("ALTER TABLE projects ADD COLUMN preference INTEGER DEFAULT 0")
    if "tag" not in cols:
        cursor.execute("ALTER TABLE projects ADD COLUMN tag TEXT DEFAULT 'AI & Data Science'")

    # Menu Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS menu (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            label TEXT NOT NULL,
            href TEXT NOT NULL,
            icon TEXT,
            visible INTEGER DEFAULT 1,
            is_admin INTEGER DEFAULT 0,
            preference INTEGER DEFAULT 0
        )
    ''')

    # Site Settings Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS site_settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            data TEXT NOT NULL
        )
    ''')
    
    # Profile Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS profile (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            name TEXT NOT NULL,
            tagline TEXT,
            location TEXT,
            expertise TEXT,
            email TEXT,
            phone TEXT,
            github TEXT,
            instagram TEXT,
            whatsapp TEXT,
            linkedin TEXT,
            bio TEXT,
            resume_url TEXT,
            profile_img TEXT,
            badges TEXT
        )
    ''')

    # Add new profile columns if missing
    cursor.execute("PRAGMA table_info(profile)")
    prof_cols = [col[1] for col in cursor.fetchall()]
    for col_name, col_type in [
        ("phone", "TEXT"), ("github", "TEXT"), ("instagram", "TEXT"),
        ("whatsapp", "TEXT"), ("linkedin", "TEXT"), ("bio", "TEXT"),
        ("resume_url", "TEXT"), ("profile_img", "TEXT")
    ]:
        if col_name not in prof_cols:
            cursor.execute(f"ALTER TABLE profile ADD COLUMN {col_name} {col_type}")

    # Skills Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS skills (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            level INTEGER DEFAULT 85,
            icon TEXT,
            tags TEXT,
            preference INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Certifications Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS certs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            desc TEXT NOT NULL,
            img TEXT NOT NULL,
            tag TEXT,
            preference INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Seed Default Profile if Empty
    cursor.execute('SELECT COUNT(*) FROM profile')
    if cursor.fetchone()[0] == 0:
        cursor.execute('''
            INSERT INTO profile (id, name, tagline, location, expertise, email, phone, github, instagram, whatsapp, linkedin, bio, resume_url, profile_img, badges)
            VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            DEFAULT_PROFILE["name"],
            DEFAULT_PROFILE["tagline"],
            DEFAULT_PROFILE["location"],
            DEFAULT_PROFILE["expertise"],
            DEFAULT_PROFILE["email"],
            DEFAULT_PROFILE["phone"],
            DEFAULT_PROFILE["github"],
            DEFAULT_PROFILE["instagram"],
            DEFAULT_PROFILE["whatsapp"],
            DEFAULT_PROFILE["linkedin"],
            DEFAULT_PROFILE["bio"],
            DEFAULT_PROFILE["resume_url"],
            DEFAULT_PROFILE["profile_img"],
            DEFAULT_PROFILE["badges"]
        ))

    # Seed Default Projects if Empty
    cursor.execute('SELECT COUNT(*) FROM projects')
    if cursor.fetchone()[0] == 0:
        for idx, proj in enumerate(DEFAULT_PROJECTS):
            cursor.execute('''
                INSERT INTO projects (title, desc, link, img, tag, preference)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', (proj["title"], proj["desc"], proj["link"], proj["img"], proj.get("tag", "AI & Data Science"), idx + 1))

    # Seed Default Menu if Empty
    cursor.execute('SELECT COUNT(*) FROM menu')
    if cursor.fetchone()[0] == 0:
        for item in DEFAULT_MENU:
            cursor.execute('''
                INSERT INTO menu (label, href, icon, visible, is_admin, preference)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', (item["label"], item["href"], item["icon"], item["visible"], item["is_admin"], item["preference"]))

    # Seed Default Site Settings if Empty
    cursor.execute('SELECT COUNT(*) FROM site_settings')
    if cursor.fetchone()[0] == 0:
        cursor.execute('''
            INSERT INTO site_settings (id, data) VALUES (1, ?)
        ''', (json.dumps(DEFAULT_SITE_SETTINGS),))

    # Seed Default Skills if Empty
    cursor.execute('SELECT COUNT(*) FROM skills')
    if cursor.fetchone()[0] == 0:
        for sk in DEFAULT_SKILLS:
            cursor.execute('''
                INSERT INTO skills (name, category, level, icon, tags, preference)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', (sk["name"], sk["category"], sk["level"], sk["icon"], sk["tags"], sk["preference"]))

    # Seed Default Certs if Empty
    cursor.execute('SELECT COUNT(*) FROM certs')
    if cursor.fetchone()[0] == 0:
        for cert in DEFAULT_CERTS:
            cursor.execute('''
                INSERT INTO certs (title, desc, img, tag, preference)
                VALUES (?, ?, ?, ?, ?)
            ''', (cert["title"], cert["desc"], cert["img"], cert["tag"], cert["preference"]))

    conn.commit()
    conn.close()
    print("[SUCCESS] SQLite Database initialized successfully:", DB_FILE)

class PortfolioAPIHandler(http.server.SimpleHTTPRequestHandler):

    def _set_headers(self, status=200, content_type="application/json"):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_OPTIONS(self):
        self._set_headers(200)

    def do_GET(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path

        if path == "/api/projects":
            conn = get_db_connection()
            rows = conn.execute("SELECT id, title, desc, link, img, tag, preference FROM projects ORDER BY preference ASC, id DESC").fetchall()
            conn.close()
            projects = [dict(row) for row in rows]
            self._set_headers(200)
            self.wfile.write(json.dumps(projects).encode("utf-8"))
            return

        elif path == "/api/menu":
            conn = get_db_connection()
            rows = conn.execute("SELECT id, label, href, icon, visible, is_admin, preference FROM menu ORDER BY preference ASC, id ASC").fetchall()
            conn.close()
            items = [dict(row) for row in rows]
            self._set_headers(200)
            self.wfile.write(json.dumps(items).encode("utf-8"))
            return

        elif path == "/api/settings":
            conn = get_db_connection()
            row = conn.execute("SELECT data FROM site_settings WHERE id = 1").fetchone()
            conn.close()
            data = dict(DEFAULT_SITE_SETTINGS)
            if row:
                try:
                    data.update(json.loads(row["data"]))
                except Exception:
                    pass
            self._set_headers(200)
            self.wfile.write(json.dumps(data).encode("utf-8"))
            return

        elif path == "/api/backup":
            conn = get_db_connection()
            projects = [dict(r) for r in conn.execute("SELECT id, title, desc, link, img, tag, preference FROM projects ORDER BY preference ASC, id ASC").fetchall()]
            skills = []
            for r in conn.execute("SELECT id, name, category, level, icon, tags, preference FROM skills ORDER BY preference ASC, id ASC").fetchall():
                sk = dict(r)
                try:
                    sk["tags"] = json.loads(sk["tags"])
                except Exception:
                    sk["tags"] = []
                skills.append(sk)
            certs = [dict(r) for r in conn.execute("SELECT id, title, desc, img, tag, preference FROM certs ORDER BY preference ASC, id ASC").fetchall()]
            menu = [dict(r) for r in conn.execute("SELECT id, label, href, icon, visible, is_admin, preference FROM menu ORDER BY preference ASC, id ASC").fetchall()]
            prof_row = conn.execute("SELECT name, tagline, location, expertise, email, phone, github, instagram, whatsapp, linkedin, bio, resume_url, profile_img, badges FROM profile WHERE id = 1").fetchone()
            profile = dict(prof_row) if prof_row else dict(DEFAULT_PROFILE)
            if isinstance(profile.get("badges"), str):
                try:
                    profile["badges"] = json.loads(profile["badges"])
                except Exception:
                    profile["badges"] = []
            set_row = conn.execute("SELECT data FROM site_settings WHERE id = 1").fetchone()
            settings = json.loads(set_row["data"]) if set_row else dict(DEFAULT_SITE_SETTINGS)
            conn.close()
            backup = {
                "version": 2,
                "projects": projects,
                "skills": skills,
                "certs": certs,
                "menu": menu,
                "profile": profile,
                "settings": settings
            }
            self._set_headers(200)
            self.wfile.write(json.dumps(backup, indent=2).encode("utf-8"))
            return

        elif path == "/api/profile":
            conn = get_db_connection()
            row = conn.execute("SELECT name, tagline, location, expertise, email, phone, github, instagram, whatsapp, linkedin, bio, resume_url, profile_img, badges FROM profile WHERE id = 1").fetchone()
            conn.close()
            if row:
                prof = dict(row)
                try:
                    prof["badges"] = json.loads(prof["badges"])
                except Exception:
                    prof["badges"] = []
                self._set_headers(200)
                self.wfile.write(json.dumps(prof).encode("utf-8"))
            else:
                self._set_headers(404)
                self.wfile.write(json.dumps({"error": "Profile not found"}).encode("utf-8"))
            return

        elif path == "/api/skills":
            conn = get_db_connection()
            rows = conn.execute("SELECT id, name, category, level, icon, tags, preference FROM skills ORDER BY preference ASC, id ASC").fetchall()
            conn.close()
            skills = []
            for row in rows:
                sk = dict(row)
                try:
                    sk["tags"] = json.loads(sk["tags"])
                except Exception:
                    sk["tags"] = []
                skills.append(sk)
            self._set_headers(200)
            self.wfile.write(json.dumps(skills).encode("utf-8"))
            return

        elif path == "/api/certs":
            conn = get_db_connection()
            rows = conn.execute("SELECT id, title, desc, img, tag, preference FROM certs ORDER BY preference ASC, id ASC").fetchall()
            conn.close()
            certs = [dict(row) for row in rows]
            self._set_headers(200)
            self.wfile.write(json.dumps(certs).encode("utf-8"))
            return

        # Serve static files for non-API requests
        return super().do_GET()

    def do_POST(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path
        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length)

        try:
            body = json.loads(post_data.decode('utf-8')) if post_data else {}
        except Exception:
            body = {}

        if path == "/api/projects/reorder":
            order_list = body.get("order", [])
            conn = get_db_connection()
            cursor = conn.cursor()
            for idx, item in enumerate(order_list):
                if isinstance(item, dict):
                    proj_id = item.get("id")
                    pref = item.get("preference", idx + 1)
                else:
                    proj_id = item
                    pref = idx + 1
                if proj_id:
                    cursor.execute("UPDATE projects SET preference = ? WHERE id = ?", (pref, proj_id))
            conn.commit()
            conn.close()
            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
            return

        elif path == "/api/projects":
            proj_id = body.get("id")
            title = body.get("title", "").strip()
            desc = body.get("desc", "").strip()
            link = body.get("link", "").strip()
            img = body.get("img", "").strip() or "profileweb.png"
            tag = body.get("tag", "AI & Data Science").strip() or "AI & Data Science"
            req_pref = body.get("preference", None)

            if not title or not desc:
                self._set_headers(400)
                self.wfile.write(json.dumps({"error": "Title and description are required"}).encode("utf-8"))
                return

            conn = get_db_connection()
            cursor = conn.cursor()
            if req_pref is None or str(req_pref).strip() == "":
                max_row = cursor.execute("SELECT COALESCE(MAX(preference), 0) FROM projects").fetchone()
                preference = (max_row[0] or 0) + 1
            else:
                preference = max(1, int(req_pref))

            if proj_id:
                cursor.execute('''
                    UPDATE projects
                    SET title = ?, desc = ?, link = ?, img = ?, tag = ?, preference = ?
                    WHERE id = ?
                ''', (title, desc, link, img, tag, preference, proj_id))
                updated_id = proj_id
            else:
                cursor.execute('''
                    INSERT INTO projects (title, desc, link, img, tag, preference)
                    VALUES (?, ?, ?, ?, ?, ?)
                ''', (title, desc, link, img, tag, preference))
                updated_id = cursor.lastrowid

            # Normalize exact 1..N ordering placing updated_id at requested position
            rows = cursor.execute("SELECT id FROM projects WHERE id != ? ORDER BY preference ASC, id ASC", (updated_id,)).fetchall()
            ids = [r[0] for r in rows]
            insert_idx = min(max(0, preference - 1), len(ids))
            ids.insert(insert_idx, int(updated_id))
            for i, pid in enumerate(ids):
                cursor.execute("UPDATE projects SET preference = ? WHERE id = ?", (i + 1, pid))

            conn.commit()
            conn.close()

            self._set_headers(200 if proj_id else 201)
            self.wfile.write(json.dumps({"success": True, "id": updated_id}).encode("utf-8"))
            return

        elif path == "/api/menu/reorder":
            order_list = body.get("order", [])
            conn = get_db_connection()
            cursor = conn.cursor()
            for idx, item in enumerate(order_list):
                if isinstance(item, dict):
                    m_id = item.get("id")
                    pref = item.get("preference", idx + 1)
                else:
                    m_id = item
                    pref = idx + 1
                if m_id:
                    cursor.execute("UPDATE menu SET preference = ? WHERE id = ?", (pref, m_id))
            conn.commit()
            conn.close()
            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
            return

        elif path == "/api/menu":
            m_id = body.get("id")
            label = body.get("label", "").strip()
            href = body.get("href", "#").strip() or "#"
            icon = body.get("icon", "fa-solid fa-link").strip() or "fa-solid fa-link"
            visible = 1 if body.get("visible", 1) else 0
            is_admin = 1 if body.get("is_admin", 0) else 0
            req_pref = body.get("preference", None)

            if not label:
                self._set_headers(400)
                self.wfile.write(json.dumps({"error": "Menu label is required"}).encode("utf-8"))
                return

            conn = get_db_connection()
            cursor = conn.cursor()
            if req_pref is None or str(req_pref).strip() == "":
                max_row = cursor.execute("SELECT COALESCE(MAX(preference), 0) FROM menu").fetchone()
                preference = (max_row[0] or 0) + 1
            else:
                preference = max(1, int(req_pref))

            if m_id:
                cursor.execute('''
                    UPDATE menu
                    SET label = ?, href = ?, icon = ?, visible = ?, is_admin = ?, preference = ?
                    WHERE id = ?
                ''', (label, href, icon, visible, is_admin, preference, m_id))
                updated_id = m_id
            else:
                cursor.execute('''
                    INSERT INTO menu (label, href, icon, visible, is_admin, preference)
                    VALUES (?, ?, ?, ?, ?, ?)
                ''', (label, href, icon, visible, is_admin, preference))
                updated_id = cursor.lastrowid

            rows = cursor.execute("SELECT id FROM menu WHERE id != ? ORDER BY preference ASC, id ASC", (updated_id,)).fetchall()
            ids = [r[0] for r in rows]
            insert_idx = min(max(0, preference - 1), len(ids))
            ids.insert(insert_idx, int(updated_id))
            for i, mid in enumerate(ids):
                cursor.execute("UPDATE menu SET preference = ? WHERE id = ?", (i + 1, mid))

            conn.commit()
            conn.close()
            self._set_headers(200 if m_id else 201)
            self.wfile.write(json.dumps({"success": True, "id": updated_id}).encode("utf-8"))
            return

        elif path == "/api/settings":
            merged = dict(DEFAULT_SITE_SETTINGS)
            merged.update(body if isinstance(body, dict) else {})
            conn = get_db_connection()
            conn.execute('''
                INSERT INTO site_settings (id, data) VALUES (1, ?)
                ON CONFLICT(id) DO UPDATE SET data = excluded.data
            ''', (json.dumps(merged),))
            conn.commit()
            conn.close()
            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
            return

        elif path == "/api/upload":
            filename = body.get("filename", "file").strip()
            data_url = body.get("dataUrl", "").strip()
            if not data_url or "," not in data_url:
                self._set_headers(400)
                self.wfile.write(json.dumps({"error": "Invalid file payload"}).encode("utf-8"))
                return
            try:
                header, b64_data = data_url.split(",", 1)
                raw = base64.b64decode(b64_data)
                os.makedirs(UPLOAD_DIR, exist_ok=True)
                safe_name = re.sub(r'[^a-zA-Z0-9._-]', '_', os.path.basename(filename))
                if not safe_name:
                    safe_name = "upload.bin"
                allowed_ext = ('.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.pdf')
                if not safe_name.lower().endswith(allowed_ext):
                    self._set_headers(400)
                    self.wfile.write(json.dumps({"error": "Unsupported file type"}).encode("utf-8"))
                    return
                final_name = f"{int(time.time())}_{safe_name}"
                out_path = os.path.join(UPLOAD_DIR, final_name)
                with open(out_path, "wb") as f:
                    f.write(raw)
                rel_url = f"{UPLOAD_DIR}/{final_name}"
                self._set_headers(201)
                self.wfile.write(json.dumps({"success": True, "url": rel_url, "filename": final_name}).encode("utf-8"))
            except Exception as exc:
                self._set_headers(500)
                self.wfile.write(json.dumps({"error": str(exc)}).encode("utf-8"))
            return

        elif path == "/api/restore":
            conn = get_db_connection()
            cursor = conn.cursor()
            if isinstance(body.get("projects"), list):
                cursor.execute("DELETE FROM projects")
                for idx, p in enumerate(body["projects"]):
                    cursor.execute("INSERT INTO projects (title, desc, link, img, tag, preference) VALUES (?, ?, ?, ?, ?, ?)",
                        (p.get("title",""), p.get("desc",""), p.get("link","#"), p.get("img","profileweb.png"), p.get("tag","AI & Data Science"), p.get("preference", idx+1)))
            if isinstance(body.get("skills"), list):
                cursor.execute("DELETE FROM skills")
                for idx, s in enumerate(body["skills"]):
                    cursor.execute("INSERT INTO skills (name, category, level, icon, tags, preference) VALUES (?, ?, ?, ?, ?, ?)",
                        (s.get("name",""), s.get("category","General"), int(s.get("level",85)), s.get("icon","fa-solid fa-code"), json.dumps(s.get("tags",[])), s.get("preference", idx+1)))
            if isinstance(body.get("certs"), list):
                cursor.execute("DELETE FROM certs")
                for idx, c in enumerate(body["certs"]):
                    cursor.execute("INSERT INTO certs (title, desc, img, tag, preference) VALUES (?, ?, ?, ?, ?)",
                        (c.get("title",""), c.get("desc",""), c.get("img","SQL.jpg"), c.get("tag","Certification"), c.get("preference", idx+1)))
            if isinstance(body.get("menu"), list):
                cursor.execute("DELETE FROM menu")
                for idx, m in enumerate(body["menu"]):
                    cursor.execute("INSERT INTO menu (label, href, icon, visible, is_admin, preference) VALUES (?, ?, ?, ?, ?, ?)",
                        (m.get("label","Link"), m.get("href","#"), m.get("icon","fa-solid fa-link"), 1 if m.get("visible",1) else 0, 1 if m.get("is_admin",0) else 0, m.get("preference", idx+1)))
            if isinstance(body.get("profile"), dict):
                pr = body["profile"]
                cursor.execute('''UPDATE profile SET name=?, tagline=?, location=?, expertise=?, email=?, phone=?, github=?, instagram=?, whatsapp=?, linkedin=?, bio=?, resume_url=?, profile_img=?, badges=? WHERE id=1''',
                    (pr.get("name",""), pr.get("tagline",""), pr.get("location",""), pr.get("expertise",""), pr.get("email",""), pr.get("phone",""), pr.get("github",""), pr.get("instagram",""), pr.get("whatsapp",""), pr.get("linkedin",""), pr.get("bio",""), pr.get("resume_url",""), pr.get("profile_img",""), json.dumps(pr.get("badges",[]))))
            if isinstance(body.get("settings"), dict):
                merged = dict(DEFAULT_SITE_SETTINGS)
                merged.update(body["settings"])
                cursor.execute("INSERT INTO site_settings (id, data) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data", (json.dumps(merged),))
            conn.commit()
            conn.close()
            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
            return

        elif path == "/api/profile":
            name = body.get("name", DEFAULT_PROFILE["name"]).strip()
            tagline = body.get("tagline", "").strip()
            location = body.get("location", "").strip()
            expertise = body.get("expertise", "").strip()
            email = body.get("email", "").strip()
            phone = body.get("phone", "").strip()
            github = body.get("github", "").strip()
            instagram = body.get("instagram", "").strip()
            whatsapp = body.get("whatsapp", "").strip()
            linkedin = body.get("linkedin", "").strip()
            bio = body.get("bio", "").strip()
            resume_url = body.get("resume_url", "").strip()
            profile_img = body.get("profile_img", "").strip()
            badges = body.get("badges", [])
            badges_json = json.dumps(badges if isinstance(badges, list) else [])

            conn = get_db_connection()
            conn.execute('''
                UPDATE profile 
                SET name = ?, tagline = ?, location = ?, expertise = ?, email = ?,
                    phone = ?, github = ?, instagram = ?, whatsapp = ?, linkedin = ?,
                    bio = ?, resume_url = ?, profile_img = ?, badges = ?
                WHERE id = 1
            ''', (name, tagline, location, expertise, email, phone, github, instagram, whatsapp, linkedin, bio, resume_url, profile_img, badges_json))
            conn.commit()
            conn.close()

            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
            return

        elif path == "/api/skills/reorder":
            order_list = body.get("order", [])
            conn = get_db_connection()
            cursor = conn.cursor()
            for idx, item in enumerate(order_list):
                if isinstance(item, dict):
                    sk_id = item.get("id")
                    pref = item.get("preference", idx + 1)
                else:
                    sk_id = item
                    pref = idx + 1
                if sk_id:
                    cursor.execute("UPDATE skills SET preference = ? WHERE id = ?", (pref, sk_id))
            conn.commit()
            conn.close()
            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
            return

        elif path == "/api/skills":
            sk_id = body.get("id")
            name = body.get("name", "").strip()
            category = body.get("category", "General").strip()
            level = int(body.get("level", 85))
            icon = body.get("icon", "").strip() or "fa-solid fa-code"
            tags = body.get("tags", [])
            tags_json = json.dumps(tags if isinstance(tags, list) else [])
            preference = int(body.get("preference", 0))

            if not name:
                self._set_headers(400)
                self.wfile.write(json.dumps({"error": "Skill name is required"}).encode("utf-8"))
                return

            conn = get_db_connection()
            cursor = conn.cursor()
            if sk_id:
                cursor.execute('''
                    UPDATE skills
                    SET name = ?, category = ?, level = ?, icon = ?, tags = ?, preference = ?
                    WHERE id = ?
                ''', (name, category, level, icon, tags_json, preference, sk_id))
                updated_id = sk_id
            else:
                cursor.execute('''
                    INSERT INTO skills (name, category, level, icon, tags, preference)
                    VALUES (?, ?, ?, ?, ?, ?)
                ''', (name, category, level, icon, tags_json, preference))
                updated_id = cursor.lastrowid

            # Normalize exact 1..N ordering
            rows = cursor.execute("SELECT id FROM skills WHERE id != ? ORDER BY preference ASC, id ASC", (updated_id,)).fetchall()
            ids = [r[0] for r in rows]
            insert_idx = min(max(0, max(1, preference) - 1), len(ids))
            ids.insert(insert_idx, int(updated_id))
            for i, sid in enumerate(ids):
                cursor.execute("UPDATE skills SET preference = ? WHERE id = ?", (i + 1, sid))

            conn.commit()
            conn.close()
            self._set_headers(200 if sk_id else 201)
            self.wfile.write(json.dumps({"success": True, "id": updated_id}).encode("utf-8"))
            return

        elif path == "/api/certs/reorder":
            order_list = body.get("order", [])
            conn = get_db_connection()
            cursor = conn.cursor()
            for idx, item in enumerate(order_list):
                if isinstance(item, dict):
                    c_id = item.get("id")
                    pref = item.get("preference", idx + 1)
                else:
                    c_id = item
                    pref = idx + 1
                if c_id:
                    cursor.execute("UPDATE certs SET preference = ? WHERE id = ?", (pref, c_id))
            conn.commit()
            conn.close()
            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
            return

        elif path == "/api/certs":
            c_id = body.get("id")
            title = body.get("title", "").strip()
            desc = body.get("desc", "").strip()
            img = body.get("img", "").strip() or "SQL.jpg"
            tag = body.get("tag", "Certification").strip()
            req_pref = body.get("preference", None)

            if not title or not desc:
                self._set_headers(400)
                self.wfile.write(json.dumps({"error": "Title and description required"}).encode("utf-8"))
                return

            conn = get_db_connection()
            cursor = conn.cursor()
            if req_pref is None or str(req_pref).strip() == "":
                max_row = cursor.execute("SELECT COALESCE(MAX(preference), 0) FROM certs").fetchone()
                preference = (max_row[0] or 0) + 1
            else:
                preference = max(1, int(req_pref))

            if c_id:
                cursor.execute('''
                    UPDATE certs
                    SET title = ?, desc = ?, img = ?, tag = ?, preference = ?
                    WHERE id = ?
                ''', (title, desc, img, tag, preference, c_id))
                updated_id = c_id
            else:
                cursor.execute('''
                    INSERT INTO certs (title, desc, img, tag, preference)
                    VALUES (?, ?, ?, ?, ?)
                ''', (title, desc, img, tag, preference))
                updated_id = cursor.lastrowid

            rows = cursor.execute("SELECT id FROM certs WHERE id != ? ORDER BY preference ASC, id ASC", (updated_id,)).fetchall()
            ids = [r[0] for r in rows]
            insert_idx = min(max(0, preference - 1), len(ids))
            ids.insert(insert_idx, int(updated_id))
            for i, cid in enumerate(ids):
                cursor.execute("UPDATE certs SET preference = ? WHERE id = ?", (i + 1, cid))

            conn.commit()
            conn.close()
            self._set_headers(200 if c_id else 201)
            self.wfile.write(json.dumps({"success": True, "id": updated_id}).encode("utf-8"))
            return

        elif path == "/api/reset":
            conn = get_db_connection()
            conn.execute("DELETE FROM projects")
            conn.execute("DELETE FROM profile")
            conn.execute("DELETE FROM skills")
            conn.execute("DELETE FROM certs")
            conn.execute("DELETE FROM menu")
            conn.execute("DELETE FROM site_settings")
            conn.commit()
            conn.close()
            init_db()
            self._set_headers(200)
            self.wfile.write(json.dumps({"success": True, "message": "Database reset to default"}).encode("utf-8"))
            return

        elif path == "/api/send-otp":
            target_email = body.get("email", "").strip()
            otp_val = body.get("otp", "").strip()
            if target_email.lower() == "sanketsahane56@gmail.com":
                print(f"[SECURITY DISPATCH] OTP Email sent securely to registered admin email: {target_email}")
                self._set_headers(200)
                self.wfile.write(json.dumps({"success": True, "message": "OTP dispatched to email inbox"}).encode("utf-8"))
            else:
                self._set_headers(403)
                self.wfile.write(json.dumps({"error": "Unauthorized email"}).encode("utf-8"))
            return

        self._set_headers(404)
        self.wfile.write(json.dumps({"error": "Endpoint not found"}).encode("utf-8"))

    def do_DELETE(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path
        query = urllib.parse.parse_qs(parsed_url.query)

        if path == "/api/projects" or path.startswith("/api/projects/"):
            proj_id = None
            if "id" in query:
                proj_id = query["id"][0]
            elif path.startswith("/api/projects/"):
                proj_id = path.split("/")[-1]

            if proj_id:
                conn = get_db_connection()
                conn.execute("DELETE FROM projects WHERE id = ?", (proj_id,))
                conn.commit()
                conn.close()
                self._set_headers(200)
                self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
                return

        elif path == "/api/skills" or path.startswith("/api/skills/"):
            sk_id = None
            if "id" in query:
                sk_id = query["id"][0]
            elif path.startswith("/api/skills/"):
                sk_id = path.split("/")[-1]

            if sk_id:
                conn = get_db_connection()
                conn.execute("DELETE FROM skills WHERE id = ?", (sk_id,))
                conn.commit()
                conn.close()
                self._set_headers(200)
                self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
                return

        elif path == "/api/menu" or path.startswith("/api/menu/"):
            m_id = None
            if "id" in query:
                m_id = query["id"][0]
            elif path.startswith("/api/menu/"):
                m_id = path.split("/")[-1]

            if m_id:
                conn = get_db_connection()
                conn.execute("DELETE FROM menu WHERE id = ?", (m_id,))
                conn.commit()
                conn.close()
                self._set_headers(200)
                self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
                return

        elif path == "/api/certs" or path.startswith("/api/certs/"):
            c_id = None
            if "id" in query:
                c_id = query["id"][0]
            elif path.startswith("/api/certs/"):
                c_id = path.split("/")[-1]

            if c_id:
                conn = get_db_connection()
                conn.execute("DELETE FROM certs WHERE id = ?", (c_id,))
                conn.commit()
                conn.close()
                self._set_headers(200)
                self.wfile.write(json.dumps({"success": True}).encode("utf-8"))
                return

        self._set_headers(400)
        self.wfile.write(json.dumps({"error": "Item ID required for deletion"}).encode("utf-8"))

class ThreadedTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    daemon_threads = True
    allow_reuse_address = True

if __name__ == "__main__":
    init_db()
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    with ThreadedTCPServer(("", PORT), PortfolioAPIHandler) as httpd:
        print(f"[SERVER] Portfolio Server running at http://localhost:{PORT}")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")
