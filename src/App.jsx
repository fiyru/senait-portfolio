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
];

const PROJECTS = [
  {
    title: "Food Delivery App",
    type: "Mobile / Web",
    tags: ["PHP", "JavaScript", "Database"],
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
  PHP: "#dbeafe",
  JavaScript: "#fef9c3",
  "C++": "#f0fdf4",
  HTML: "#fff7ed",
  CSS: "#ede9fe",
  Database: "#e0f2fe",
  SQL: "#e0f2fe",
  DSA: "#f0fdf4",
  OOP: "#fdf4ff",
  "Software Eng.": "#fef2f2",
  "Full Stack Web": "#e0f2fe",
};

const TAG_TEXT = {
  PHP: "#1e40af",
  JavaScript: "#854d0e",
  "C++": "#166534",
  HTML: "#9a3412",
  CSS: "#5b21b6",
  Database: "#075985",
  SQL: "#075985",
  DSA: "#166534",
  OOP: "#7e22ce",
  "Software Eng.": "#991b1b",
  "Full Stack Web": "#075985",
};

function useInView(threshold = 0.15) {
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
        marginBottom: 18,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(12px)",
        transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: "#1e293b",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {name}
        </span>
        <span style={{ fontSize: 12, color: "#64748b" }}>
          {cat} · {level}%
        </span>
      </div>
      <div
        style={{
          background: "#e2e8f0",
          borderRadius: 99,
          height: 6,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: 99,
            background: "linear-gradient(90deg, #1d4ed8, #3b82f6)",
            width: visible ? `${level}%` : "0%",
            transition: `width 1s ${delay + 100}ms cubic-bezier(0.4,0,0.2,1)`,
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
        background: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: 14,
        padding: "20px 22px",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
        cursor: "default",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 8,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: 15,
            fontWeight: 600,
            color: "#0f172a",
            fontFamily: "'DM Sans', sans-serif",
            lineHeight: 1.4,
          }}
        >
          {project.title}
        </h3>
        <span
          style={{
            fontSize: 11,
            background: "#eff6ff",
            color: "#1d4ed8",
            borderRadius: 99,
            padding: "2px 10px",
            whiteSpace: "nowrap",
            marginLeft: 8,
            fontWeight: 500,
          }}
        >
          {project.type}
        </span>
      </div>
      <p
        style={{
          margin: "0 0 12px",
          fontSize: 13,
          color: "#64748b",
          lineHeight: 1.6,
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
              padding: "2px 9px",
              borderRadius: 99,
              background: TAG_COLORS[t] || "#f1f5f9",
              color: TAG_TEXT[t] || "#334155",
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
      const sections = NAV_LINKS.map((n) =>
        document.getElementById(n.toLowerCase()),
      );
      const scrollY = window.scrollY + 120;
      sections.forEach((s, i) => {
        if (s && scrollY >= s.offsetTop) setActive(NAV_LINKS[i]);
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
        background: "#f8fafc",
        minHeight: "100vh",
        color: "#1e293b",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap"
        rel="stylesheet"
      />

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(248,250,252,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #e2e8f0",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 60,
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20,
              color: "#1d4ed8",
              letterSpacing: "-0.5px",
            }}
          >
            Senait Damesa
          </span>
          <div style={{ display: "flex", gap: 6 }}>
            {NAV_LINKS.map((n) => (
              <button
                key={n}
                onClick={() => scrollTo(n)}
                style={{
                  background: active === n ? "#eff6ff" : "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: active === n ? 600 : 400,
                  color: active === n ? "#1d4ed8" : "#64748b",
                  transition: "all 0.2s",
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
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
                transition: "opacity 0.8s, transform 0.8s",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#eff6ff",
                  borderRadius: 99,
                  padding: "6px 16px",
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#22c55e",
                    animation: "pulse 2s infinite",
                  }}
                />
                <span
                  style={{ fontSize: 13, color: "#1d4ed8", fontWeight: 500 }}
                >
                  Available for internship & opportunities
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(38px, 6vw, 68px)",
                  fontWeight: 700,
                  color: "#0f172a",
                  lineHeight: 1.15,
                  margin: "0 0 16px",
                  letterSpacing: "-1px",
                }}
              >
                Hi, I'm
                <br />
                <span style={{ color: "#1d4ed8" }}>Senait Damesa</span>
              </h1>
              <p
                style={{
                  fontSize: 18,
                  color: "#475569",
                  maxWidth: 520,
                  lineHeight: 1.7,
                  margin: "0 0 32px",
                }}
              >
                A passionate computer science student specializing in full-stack
                web development, database systems, and data structures. I build
                clean, efficient, and impactful software.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button
                  onClick={() => scrollTo("Projects")}
                  style={{
                    background: "#1d4ed8",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "12px 28px",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  View My Work
                </button>
                <button
                  onClick={() => scrollTo("Contact")}
                  style={{
                    background: "#fff",
                    color: "#1d4ed8",
                    border: "1.5px solid #bfdbfe",
                    borderRadius: 10,
                    padding: "12px 28px",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Get In Touch
                </button>
              </div>
            </div>

            {/* Stats */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 16,
                marginTop: 64,
                opacity: heroVisible ? 1 : 0,
                transition: "opacity 0.8s 0.4s",
              }}
            >
              {[
                ["7+", "Projects Built"],
                ["5+", "Languages"],
                ["Top Grades", "Across All Courses"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  style={{
                    background: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: 14,
                    padding: "20px 24px",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: 26,
                      fontFamily: "'Playfair Display', serif",
                      color: "#1d4ed8",
                      fontWeight: 700,
                    }}
                  >
                    {n}
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: 13,
                      color: "#64748b",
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
        <section id="skills" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <SectionHeader
            title="Skills & Technologies"
            sub="Languages and tools I work with"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0 40px",
              marginTop: 40,
            }}
          >
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} {...s} delay={i * 60} />
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <SectionHeader
            title="Projects"
            sub="What I've built — from web apps to systems software"
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginTop: 40,
            }}
          >
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} project={p} delay={i * 70} />
            ))}
          </div>
        </section>

        {/* ACADEMICS */}
        <section id="academics" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <SectionHeader
            title="Academic Excellence"
            sub="Strong performance across all core CS courses"
          />
          <div
            style={{
              marginTop: 40,
              background: "#fff",
              border: "1px solid #e2e8f0",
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
        <section id="contact" style={{ paddingTop: 80, paddingBottom: 100 }}>
          <SectionHeader
            title="Get In Touch"
            sub="Open to internship opportunities and collaborations"
          />
          <div
            style={{
              maxWidth: 520,
              margin: "40px auto 0",
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: 20,
              padding: "36px 40px",
            }}
          >
            {sent ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{ margin: "0 0 8px", color: "#0f172a" }}>
                  Message Sent!
                </h3>
                <p style={{ color: "#64748b", margin: 0 }}>
                  Thanks for reaching out. Senait will get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, name: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    border: "1px solid #e2e8f0",
                    borderRadius: 10,
                    fontSize: 14,
                    marginBottom: 14,
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                    outline: "none",
                  }}
                />
                <input
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    border: "1px solid #e2e8f0",
                    borderRadius: 10,
                    fontSize: 14,
                    marginBottom: 14,
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                    outline: "none",
                  }}
                />
                <textarea
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    border: "1px solid #e2e8f0",
                    borderRadius: 10,
                    fontSize: 14,
                    marginBottom: 20,
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                    resize: "vertical",
                    outline: "none",
                  }}
                />
                <button
                  onClick={handleSubmit}
                  style={{
                    width: "100%",
                    background: "#1d4ed8",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "13px",
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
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
          padding: "20px 0 32px",
          borderTop: "1px solid #e2e8f0",
          color: "#94a3b8",
          fontSize: 13,
        }}
      >
        © 2025 Senait Damesa · Computer Science Portfolio
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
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
          fontSize: 36,
          fontWeight: 700,
          color: "#0f172a",
          margin: "0 0 8px",
          letterSpacing: "-0.5px",
        }}
      >
        {title}
      </h2>
      <p style={{ margin: 0, color: "#64748b", fontSize: 15 }}>{sub}</p>
      <div
        style={{
          width: 48,
          height: 3,
          background: "#1d4ed8",
          borderRadius: 99,
          marginTop: 16,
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
        padding: "16px 24px",
        background: even ? "#fff" : "#f8fafc",
        borderBottom: "1px solid #f1f5f9",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateX(-16px)",
        transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
      }}
    >
      <div>
        <p
          style={{ margin: 0, fontWeight: 600, fontSize: 14, color: "#0f172a" }}
        >
          {course}
        </p>
        <p style={{ margin: "2px 0 0", fontSize: 12, color: "#94a3b8" }}>
          {note}
        </p>
      </div>
      <span
        style={{
          background: "#eff6ff",
          color: "#1d4ed8",
          fontWeight: 700,
          fontSize: 15,
          padding: "4px 16px",
          borderRadius: 99,
        }}
      >
        {grade}
      </span>
    </div>
  );
}
