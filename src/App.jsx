import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Academics", "Contact"];

const SKILLS = [
  { name: "HTML", level: 92, cat: "Frontend" },
  { name: "CSS", level: 88, cat: "Frontend" },
  { name: "JavaScript", level: 85, cat: "Frontend" },
  { name: "PHP", level: 80, cat: "Backend" },
  { name: "C++", level: 78, cat: "Systems" },
  { name: "Database (SQL)", level: 86, cat: "Database" },
  { name: "Data Structures & Algorithms", level: 83, cat: "CS Core" },
  { name: "Software Engineering", level: 80, cat: "CS Core" },
  { name: "React", level: 80, cat: "Front End FrameWork" },
  { name: "laravel", level: 80, cat: "BackEndFrameWork" },
];

const PROJECTS = [
  {
    title: "Food Delivery App",
    type: "Mobile / Web",
    tags: ["PHP", "JavaScript", "Database"],
    desc: "End-to-end food delivery platform with order tracking, menu management, and user authentication.",
  },
  {
    title: "Food Delivery App",
    type: "Mobile / Web",
    tags: ["laravel", "React", "MySql"],
    desc: "End-to-end food delivery platform with order tracking, menu management, and user authentication.",
  },
  {
    title: "ATM Machine Simulator",
    type: "Systems",
    tags: ["C++", "OOP"],
    desc: "Simulates real ATM operations including withdrawals, deposits, balance checks and PIN verification.",
  },
  {
    title: "Bookshop Management — DSA",
    type: "Data Structures",
    tags: ["C++", "DSA"],
    desc: "Bookshop system built using advanced data structures for efficient search, sorting, and inventory management.",
  },
  {
    title: "Human Resource Database",
    type: "Database",
    tags: ["SQL", "Database"],
    desc: "Relational HR database covering employee records, payroll, departments, and reporting queries.",
  },
  {
    title: "Food Ordering Software",
    type: "Desktop Software",
    tags: ["PHP", "Software Eng."],
    desc: "Desktop-based food ordering system with cart, payment flow, and admin dashboard.",
  },
  {
    title: "Food Ordering & Delivery Website",
    type: "Full Stack Web",
    tags: ["HTML", "CSS", "JS", "PHP"],
    desc: "Responsive web platform for browsing menus, placing orders, and real-time delivery status.",
  },
  {
    title: "Library Management System",
    type: "Full Stack Web",
    tags: ["HTML", "CSS", "JS", "PHP", "Database"],
    desc: "Complete library system with book cataloging, member management, borrowing records, and fine tracking.",
  },
];

const ACADEMICS = [
  {
    course: "Database Systems",
    grade: "A",
    note: "Advanced SQL, normalization, transactions",
  },
  {
    course: "Data Structures & Algorithms",
    grade: "A",
    note: "Trees, graphs, sorting, complexity",
  },
  { course: "Web Development", grade: "A", note: "Full-stack HTML/CSS/JS/PHP" },
  {
    course: "Object-Oriented Programming",
    grade: "A",
    note: "C++ & Java OOP principles",
  },
  {
    course: "Software Engineering",
    grade: "A",
    note: "SDLC, design patterns, documentation",
  },
  {
    course: "Computer Networks",
    grade: "A",
    note: "Protocols, TCP/IP, network security",
  },
];

const TAG_COLORS = {
  PHP: "#1e3a5f",
  JavaScript: "#3d2e00",
  "C++": "#0f2d1a",
  HTML: "#3d1a00",
  CSS: "#2a1a4d",
  Database: "#0a2540",
  SQL: "#0a2540",
  DSA: "#0f2d1a",
  OOP: "#2d0a3d",
  "Software Eng.": "#3d0a0a",
  JS: "#3d2e00",
};
const TAG_TEXT = {
  PHP: "#60a5fa",
  JavaScript: "#fbbf24",
  "C++": "#34d399",
  HTML: "#fb923c",
  CSS: "#a78bfa",
  Database: "#38bdf8",
  SQL: "#38bdf8",
  DSA: "#34d399",
  OOP: "#c084fc",
  "Software Eng.": "#f87171",
  JS: "#fbbf24",
};

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function SkillBar({ name, level, cat, delay }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        marginBottom: 22,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(12px)",
        transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 500, color: "#f1f5f9" }}>
          {name}
        </span>
        <span style={{ fontSize: 12, color: "#64748b" }}>
          {cat} · {level}%
        </span>
      </div>
      <div
        style={{
          background: "#1e293b",
          borderRadius: 99,
          height: 5,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: 99,
            background: "linear-gradient(90deg, #3b82f6, #60a5fa)",
            width: visible ? `${level}%` : "0%",
            transition: `width 1.1s ${delay + 100}ms cubic-bezier(0.4,0,0.2,1)`,
          }}
        />
      </div>
    </div>
  );
}

function ProjectCard({ project, delay }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        background: "#0f172a",
        border: "1px solid #1e293b",
        borderRadius: 16,
        padding: "22px 24px",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 10,
          gap: 8,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: 15,
            fontWeight: 600,
            color: "#f1f5f9",
            lineHeight: 1.4,
          }}
        >
          {project.title}
        </h3>
        <span
          style={{
            fontSize: 10,
            background: "#1e3a5f",
            color: "#60a5fa",
            borderRadius: 99,
            padding: "3px 10px",
            whiteSpace: "nowrap",
            fontWeight: 500,
            flexShrink: 0,
          }}
        >
          {project.type}
        </span>
      </div>
      <p
        style={{
          margin: "0 0 14px",
          fontSize: 13,
          color: "#64748b",
          lineHeight: 1.65,
        }}
      >
        {project.desc}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {project.tags.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 11,
              padding: "3px 10px",
              borderRadius: 99,
              background: TAG_COLORS[t] || "#1e293b",
              color: TAG_TEXT[t] || "#94a3b8",
              fontWeight: 500,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ title, sub }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(16px)",
        transition: "opacity 0.6s, transform 0.6s",
      }}
    >
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(28px,5vw,38px)",
          fontWeight: 700,
          color: "#f1f5f9",
          margin: "0 0 8px",
          letterSpacing: "-0.5px",
        }}
      >
        {title}
      </h2>
      <p style={{ margin: 0, color: "#475569", fontSize: 15 }}>{sub}</p>
      <div
        style={{
          width: 44,
          height: 3,
          background: "#3b82f6",
          borderRadius: 99,
          marginTop: 14,
        }}
      />
    </div>
  );
}

function AcademicRow({ course, grade, note, even, delay }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "16px 22px",
        background: even ? "#0f172a" : "#0a0f1a",
        borderBottom: "1px solid #1e293b",
        gap: 12,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateX(-16px)",
        transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <p
          style={{
            margin: 0,
            fontWeight: 600,
            fontSize: 14,
            color: "#f1f5f9",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {course}
        </p>
        <p style={{ margin: "3px 0 0", fontSize: 12, color: "#475569" }}>
          {note}
        </p>
      </div>
      <span
        style={{
          background: "#1e3a5f",
          color: "#60a5fa",
          fontWeight: 700,
          fontSize: 14,
          padding: "4px 16px",
          borderRadius: 99,
          flexShrink: 0,
        }}
      >
        {grade}
      </span>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + 120;
      NAV_LINKS.forEach((n) => {
        const s = document.getElementById(n.toLowerCase());
        if (s && scrollY >= s.offsetTop) setActive(n);
      });
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) return;
    setSent(true);
  };

  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        background: "#020617",
        minHeight: "100vh",
        color: "#f1f5f9",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 99px; }

        .nav-btn { background: none; border: none; cursor: pointer; padding: 8px 14px; border-radius: 8px; font-size: 14px; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
        .nav-btn:hover { background: #0f172a; }

        .hero-btn-primary { background: #3b82f6; color: #fff; border: none; border-radius: 10px; padding: 13px 28px; font-size: 15px; font-weight: 600; cursor: pointer; font-family: inherit; transition: background 0.2s; }
        .hero-btn-primary:hover { background: #2563eb; }
        .hero-btn-secondary { background: transparent; color: #94a3b8; border: 1px solid #1e293b; border-radius: 10px; padding: 13px 28px; font-size: 15px; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s; }
        .hero-btn-secondary:hover { border-color: #3b82f6; color: #60a5fa; }

        .hamburger { display: none; background: none; border: 1px solid #1e293b; border-radius: 8px; padding: 7px 10px; cursor: pointer; color: #94a3b8; font-size: 20px; line-height: 1; }

        .mobile-menu { display: none; flex-direction: column; gap: 4px; padding: 12px 16px 16px; border-top: 1px solid #0f172a; }
        .mobile-menu.open { display: flex; }
        .mobile-menu-btn { background: none; border: none; cursor: pointer; padding: 10px 14px; border-radius: 8px; font-size: 15px; font-family: 'DM Sans', sans-serif; text-align: left; transition: background 0.2s; }
        .mobile-menu-btn:hover { background: #0f172a; }

        .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 48px; }
        .projects-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 56px; }
        .desktop-nav { display: flex; gap: 4px; }

        .form-input { width: 100%; padding: 13px 15px; background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; font-size: 14px; margin-bottom: 14px; font-family: inherit; outline: none; color: #f1f5f9; transition: border-color 0.2s; }
        .form-input:focus { border-color: #3b82f6; }
        .form-input::placeholder { color: #475569; }
        .submit-btn { width: 100%; background: #3b82f6; color: #fff; border: none; border-radius: 10px; padding: 14px; font-size: 15px; font-weight: 600; cursor: pointer; font-family: inherit; transition: background 0.2s; }
        .submit-btn:hover { background: #2563eb; }

        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .hamburger { display: block; }
          .skills-grid { grid-template-columns: 1fr; gap: 0; }
          .projects-grid { grid-template-columns: 1fr; }
          .stats-grid { grid-template-columns: 1fr; gap: 10px; margin-top: 40px; }
          .section-pad { padding-top: 60px !important; padding-bottom: 60px !important; }
          .contact-card { padding: 28px 22px !important; }
        }

        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .stats-grid > div:last-child { grid-column: 1 / -1; }
        }
      `}</style>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(2,6,23,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid #0f172a",
        }}
      >
        <div
          style={{
            maxWidth: 920,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 60,
            padding: "0 20px",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 19,
              color: "#60a5fa",
              letterSpacing: "-0.3px",
              flexShrink: 0,
            }}
          >
            Senait Damesa
          </span>
          <div className="desktop-nav">
            {NAV_LINKS.map((n) => (
              <button
                key={n}
                className="nav-btn"
                onClick={() => scrollTo(n)}
                style={{
                  fontWeight: active === n ? 600 : 400,
                  color: active === n ? "#60a5fa" : "#64748b",
                  background: active === n ? "#0f172a" : "none",
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            className="hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
        <div
          className={`mobile-menu ${menuOpen ? "open" : ""}`}
          style={{ background: "rgba(2,6,23,0.98)" }}
        >
          {NAV_LINKS.map((n) => (
            <button
              key={n}
              className="mobile-menu-btn"
              onClick={() => scrollTo(n)}
              style={{
                color: active === n ? "#60a5fa" : "#94a3b8",
                fontWeight: active === n ? 600 : 400,
              }}
            >
              {n}
            </button>
          ))}
        </div>
      </nav>

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "0 20px" }}>
        {/* HERO */}
        <section
          id="about"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            paddingTop: 80,
          }}
        >
          <div style={{ width: "100%" }}>
            <div
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "none" : "translateY(30px)",
                transition: "opacity 0.9s, transform 0.9s",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#0f172a",
                  border: "1px solid #1e293b",
                  borderRadius: 99,
                  padding: "6px 16px",
                  marginBottom: 28,
                }}
              >
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#22c55e",
                    animation: "pulse 2s infinite",
                  }}
                />
                <span
                  style={{ fontSize: 13, color: "#60a5fa", fontWeight: 500 }}
                >
                  Available for internship & opportunities
                </span>
              </div>

              <h1
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(36px, 7vw, 72px)",
                  fontWeight: 700,
                  color: "#f8fafc",
                  lineHeight: 1.1,
                  margin: "0 0 8px",
                  letterSpacing: "-2px",
                }}
              >
                Hi, I'm
              </h1>
              <h1
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(36px, 7vw, 72px)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  margin: "0 0 24px",
                  letterSpacing: "-2px",
                  background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Senait Damesa
              </h1>

              <p
                style={{
                  fontSize: "clamp(15px, 3vw, 18px)",
                  color: "#64748b",
                  maxWidth: 520,
                  lineHeight: 1.75,
                  margin: "0 0 36px",
                }}
              >
                A passionate computer science student specializing in full-stack
                web development, database systems, and data structures. I build
                clean, efficient, and impactful software.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button
                  className="hero-btn-primary"
                  onClick={() => scrollTo("Projects")}
                >
                  View My Work
                </button>
                <button
                  className="hero-btn-secondary"
                  onClick={() => scrollTo("Contact")}
                >
                  Get In Touch
                </button>
              </div>
            </div>

            <div
              className="stats-grid"
              style={{
                opacity: heroVisible ? 1 : 0,
                transition: "opacity 0.9s 0.4s",
              }}
            >
              {[
                ["7+", "Projects Built"],
                ["5+", "Languages"],
                ["Top Grades", "All Courses"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  style={{
                    background: "#0a0f1a",
                    border: "1px solid #1e293b",
                    borderRadius: 14,
                    padding: "20px 22px",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 26,
                      fontFamily: "'Playfair Display', serif",
                      color: "#60a5fa",
                      fontWeight: 700,
                    }}
                  >
                    {n}
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 13,
                      color: "#475569",
                    }}
                  >
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="section-pad"
          style={{ paddingTop: 80, paddingBottom: 80 }}
        >
          <SectionHeader
            title="Skills & Technologies"
            sub="Languages and tools I work with"
          />
          <div className="skills-grid" style={{ marginTop: 44 }}>
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} {...s} delay={i * 60} />
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="section-pad"
          style={{ paddingTop: 80, paddingBottom: 80 }}
        >
          <SectionHeader
            title="Projects"
            sub="What I've built — from web apps to systems software"
          />
          <div className="projects-grid" style={{ marginTop: 40 }}>
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} project={p} delay={i * 70} />
            ))}
          </div>
        </section>

        {/* ACADEMICS */}
        <section
          id="academics"
          className="section-pad"
          style={{ paddingTop: 80, paddingBottom: 80 }}
        >
          <SectionHeader
            title="Academic Excellence"
            sub="Strong performance across all core CS courses"
          />
          <div
            style={{
              marginTop: 40,
              background: "#0a0f1a",
              border: "1px solid #1e293b",
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            {ACADEMICS.map((a, i) => (
              <AcademicRow
                key={a.course}
                {...a}
                even={i % 2 === 0}
                delay={i * 80}
              />
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="section-pad"
          style={{ paddingTop: 80, paddingBottom: 100 }}
        >
          <SectionHeader
            title="Get In Touch"
            sub="Open to internship opportunities and collaborations"
          />
          <div
            className="contact-card"
            style={{
              maxWidth: 500,
              margin: "40px auto 0",
              background: "#0a0f1a",
              border: "1px solid #1e293b",
              borderRadius: 20,
              padding: "36px 40px",
            }}
          >
            {sent ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{ margin: "0 0 8px", color: "#f1f5f9" }}>
                  Message Sent!
                </h3>
                <p style={{ color: "#475569", margin: 0 }}>
                  Thanks for reaching out. Senait will get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <input
                  className="form-input"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, name: e.target.value }))
                  }
                />
                <input
                  className="form-input"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                />
                <textarea
                  className="form-input"
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  rows={4}
                  style={{ resize: "vertical", marginBottom: 20 }}
                />
                <button className="submit-btn" onClick={handleSubmit}>
                  Send Message
                </button>
              </>
            )}
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <div
        style={{
          textAlign: "center",
          padding: "20px 20px 36px",
          borderTop: "1px solid #0f172a",
          color: "#334155",
          fontSize: 13,
        }}
      >
        © 2025 Senait Damesa · Computer Science Portfolio
      </div>
    </div>
  );
}
