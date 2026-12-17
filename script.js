:root {
  --bg: #0b0f19;
  --card: #111827;
  --border: #1f2937;
  --text: #f3f4f6;
  --muted: #9ca3af;
  --accent: #38bdf8;
  --green: #10b981;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

a {
  color: var(--accent);
  text-decoration: none;
}

/* Header & Navigation */
header {
  position: sticky;
  top: 0;
  background: rgba(11, 15, 25, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  z-index: 100;
}

nav {
  max-width: 1050px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-family: monospace;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--green);
}

.menu-toggle {
  display: none;
  background: none;
  border: 1px solid var(--border);
  color: var(--text);
  font-size: 1.25rem;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  cursor: pointer;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
  font-size: 0.95rem;
}

.nav-links a {
  color: var(--muted);
  transition: color 0.2s;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--text);
}

/* Layout */
main {
  max-width: 1050px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

section {
  padding: 4.5rem 0;
  border-bottom: 1px solid var(--border);
}

section:last-child {
  border-bottom: none;
}

h2 {
  font-size: 1.7rem;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

h2::before {
  content: "#";
  color: var(--accent);
  font-family: monospace;
}

/* Hero */
.hero {
  padding: 5rem 0 4.5rem;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 2.5rem;
  align-items: center;
}

.badge {
  display: inline-block;
  background: rgba(16, 185, 129, 0.12);
  color: var(--green);
  border: 1px solid rgba(16, 185, 129, 0.3);
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-family: monospace;
  margin-bottom: 1rem;
}

.hero h1 {
  font-size: 2.65rem;
  line-height: 1.15;
  margin-bottom: 1rem;
}

.hero p {
  color: var(--muted);
  font-size: 1.02rem;
  margin-bottom: 1.75rem;
}

.btn-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.72rem 1.35rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  transition: transform 0.15s;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: var(--accent);
  color: #0b0f19;
}

.btn-secondary {
  background: var(--card);
  color: var(--text);
  border: 1px solid var(--border);
}

/* Terminal */
.terminal {
  background: #060911;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.45);
}

.terminal-header {
  background: #161e2e;
  padding: 0.6rem 1rem;
  display: flex;
  gap: 0.45rem;
  align-items: center;
}

.terminal-title {
  margin-left: 0.5rem;
  font-family: monospace;
  font-size: 0.8rem;
  color: var(--muted);
}

.dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}
.red { background: #ef4444; }
.yellow { background: #f59e0b; }
.green { background: #10b981; }

.terminal-body {
  padding: 1.25rem;
  font-family: 'Courier New', monospace;
  font-size: 0.86rem;
  color: #d1d5db;
}

.cmd { color: var(--green); }
.out { color: var(--muted); margin-bottom: 0.85rem; display: block; }

.cursor {
  animation: blink 1s infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

/* Cards & Grids */
.grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 1.5rem;
  transition: border-color 0.2s;
}

.card:hover {
  border-color: #374151;
}

.card h3 {
  font-size: 1.15rem;
  margin-bottom: 0.5rem;
}

.card p {
  color: var(--muted);
  font-size: 0.95rem;
}

.subtext {
  margin-top: 0.4rem;
}

/* Skills & Filters */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.section-header h2 {
  margin-bottom: 0;
}

.filter-group {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-btn {
  background: var(--card);
  color: var(--muted);
  border: 1px solid var(--border);
  padding: 0.4rem 0.85rem;
  border-radius: 6px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn.active,
.filter-btn:hover {
  background: rgba(56, 189, 248, 0.12);
  color: var(--accent);
  border-color: var(--accent);
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.skill-pill {
  background: var(--card);
  border: 1px solid var(--border);
  padding: 0.65rem 1rem;
  border-radius: 8px;
  font-family: monospace;
  font-size: 0.92rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.skill-pill.hidden {
  display: none;
}

.skill-pill span {
  color: var(--accent);
  font-weight: bold;
}

/* Tags & Contact */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.tag {
  font-size: 0.78rem;
  font-family: monospace;
  background: rgba(56, 189, 248, 0.1);
  color: var(--accent);
  padding: 0.25rem 0.6rem;
  border-radius: 5px;
}

.contact-links {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.copy-btn {
  background: #1f2937;
  color: var(--text);
  border: 1px solid #374151;
  padding: 0.2rem 0.55rem;
  border-radius: 5px;
  font-size: 0.78rem;
  margin-left: 0.5rem;
  cursor: pointer;
}

.copy-btn:hover {
  border-color: var(--accent);
}

footer {
  text-align: center;
  padding: 2.5rem 1.5rem;
  color: var(--muted);
  font-size: 0.9rem;
  border-top: 1px solid var(--border);
}

@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 3rem;
  }
  .hero h1 {
    font-size: 2.1rem;
  }
  .menu-toggle {
    display: block;
  }
  .nav-links {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--card);
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--border);
  }
  .nav-links.open {
    display: flex;
  }
}
ubuntu@ip-172-31-1-87:~/portfolio$ cat script.js 
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // 2. Tech Stack Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillPills = document.querySelectorAll(".skill-pill");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      skillPills.forEach((pill) => {
        const category = pill.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          pill.classList.remove("hidden");
        } else {
          pill.classList.add("hidden");
        }
      });
    });
  });

  // 3. Copy Email to Clipboard
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(emailText.textContent.trim()).then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    });
  });
});
