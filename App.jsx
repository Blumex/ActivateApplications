import { useState, useEffect, useRef } from "react";

const TESTIMONIALS = [
  { name: "Nitish Manocha", quote: "Activate for me is where everything from Innovate comes to life. It shifted how I approach everything, making me see my work through the lens of real-world deployment." },
  { name: "Youssef Kusibati", quote: "Activate is about applying those in your life/career path. The increased emphasis on 1-on-1 coaching and real-world understanding really takes you to the next level." },
  { name: "Krishiv Thakuria", quote: "Activate doesn't change your life, it changes your life plus the billions of other lives you'll have the potential of changing after the program's training." },
  { name: "Amy Li", quote: "Activate has helped me find a project I want to make real. The directors give life-changing personalized and group support." },
  { name: "Ada Choudhry", quote: "It gives you the frameworks to analyze real world problems, find market opportunities, and pushes you to reflect on the ideal self you want to grow into." },
  { name: "Sri Anumakonda", quote: "The community part has been stellar. Everyone's on the same page, and it just makes for a greater experience overall." },
  { name: "Vinaya Sharma", quote: "It makes you question everything, from your own thoughts to projects and even what you are literally capable of. The best part is the ambitious community." },
  { name: "Serjan Kaur", quote: "It won't be easy but will prep you for the real world. You'll leave understanding yourself and the world better. Do yourself a favor and join." },
];

const FAQS = [
  { q: "What's the difference between Activate and Innovate?", a: "Innovate is designed to expose you to emerging technology, mindsets, and skillsets for the first time. Activate indexes heavily on problem solving, personal coaching, and building entrepreneurship skills with a real-world focus." },
  { q: "What is the Activate community like?", a: "Activate is global, meaning the most engaged, ambitious, and curious across every city from Innovate. It is virtual because it is global." },
  { q: "When are the sessions?", a: "Sessions are 3 hours on the weekend. Cohort times are finalized after acceptances to fit your schedule." },
  { q: "Are sessions virtual or in person?", a: "Sessions are virtual. Students in the same city are encouraged to meet up and do sessions together in person." },
  { q: "Are there in-person opportunities?", a: "Yes. We operate a hybrid model encouraging local meetups. Students have attended ETHDenver, SXSW, Web Summit, Collision, and more." },
  { q: "How many cohorts are there?", a: "Our goal is 3 cohorts of 40 students. Admission is offered to any former Innovate who is a good fit." },
  { q: "What is the application process?", a: "Apply by May 8th, 2026. Then complete a virtual or in-person interview. If accepted, you will be invited to enrol and secure your spot." },
];

const COHORTS = [
  { day: "Friday", time: "9:00 AM - 12:00 PM ET" },
  { day: "Saturday", time: "10:00 AM - 1:00 PM ET" },
  { day: "Saturday", time: "3:00 PM - 6:00 PM ET" },
  { day: "Sunday", time: "9:00 AM - 12:00 PM ET" },
  { day: "Sunday", time: "2:30 PM - 5:30 PM ET" },
];

const CHALLENGES = [
  { icon: "📊", name: "PIE Challenge", desc: "Problems Incentivized by Economics. Work with real companies like Shell and CAE to solve business problems." },
  { icon: "🌍", name: "Earthshot Challenge", desc: "4-week deep dive into global problems. Identify, understand, and validate a solution you are passionate about." },
  { icon: "🎤", name: "Demo Day", desc: "End-of-year showcase. Earn a presentation spot to broadcast your project to the TKS ecosystem." },
];

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({});
  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate) - new Date();
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };
    };
    setTimeLeft(calc());
    const id = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return timeLeft;
}

function CountdownUnit({ value, label }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{
        fontFamily: "'DM Mono', monospace", fontSize: "clamp(28px, 6vw, 40px)",
        fontWeight: 500, color: "var(--accent)", lineHeight: 1,
        minWidth: 50, textAlign: "center",
      }}>{String(value).padStart(2, "0")}</div>
      <div style={{
        fontFamily: "'Outfit', sans-serif", fontSize: 11,
        textTransform: "uppercase", letterSpacing: 2, color: "var(--muted)",
      }}>{label}</div>
    </div>
  );
}

function NavPill({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      fontFamily: "'Outfit', sans-serif", fontSize: 13,
      fontWeight: active ? 600 : 400, padding: "8px 16px",
      borderRadius: 100, border: "none", cursor: "pointer",
      background: active ? "var(--accent)" : "transparent",
      color: active ? "#fff" : "var(--muted)",
      transition: "all 0.3s ease", whiteSpace: "nowrap",
    }}>{label}</button>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div onClick={() => setOpen(!open)} style={{
      cursor: "pointer", padding: "20px 24px", borderRadius: 16,
      background: open ? "var(--card-active)" : "var(--card)",
      border: `1px solid ${open ? "var(--accent-dim)" : "var(--border)"}`,
      transition: "all 0.3s ease", marginBottom: 10,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 500, color: "var(--text)" }}>{q}</span>
        <span style={{
          fontSize: 18, color: "var(--accent)",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
          transition: "transform 0.3s ease", flexShrink: 0, marginLeft: 12,
        }}>+</span>
      </div>
      <div style={{ maxHeight: open ? 300 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: 14,
          color: "var(--muted)", lineHeight: 1.7, marginTop: 12, marginBottom: 0,
        }}>{a}</p>
      </div>
    </div>
  );
}

const LOGOS_COMPOSITE = "data:image/png;base64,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";

function VerticalTestimonials() {
  const scrollRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let animId;
    let pos = 0;
    const speed = 0.4;
    const totalH = el.scrollHeight / 2;

    const animate = () => {
      pos += speed;
      if (pos >= totalH) pos = 0;
      el.scrollTop = pos;
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    const pause = () => cancelAnimationFrame(animId);
    const resume = () => { animId = requestAnimationFrame(animate); };
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    el.addEventListener("touchstart", pause);
    el.addEventListener("touchend", resume);

    return () => {
      cancelAnimationFrame(animId);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
    };
  }, []);

  const allQuotes = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div style={{ position: "relative" }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 60, zIndex: 2,
        background: "linear-gradient(180deg, var(--bg), transparent)",
        pointerEvents: "none",
      }} />
      <div ref={scrollRef} style={{
        height: 480, overflow: "auto",
        display: "flex", flexDirection: "column", gap: 14,
        WebkitOverflowScrolling: "touch",
      }}>
        {allQuotes.map((t, i) => (
          <div key={i} style={{
            padding: "24px", borderRadius: 16,
            background: "var(--card)", border: "1px solid var(--border)",
            flexShrink: 0,
          }}>
            <div style={{ fontSize: 24, opacity: 0.12, lineHeight: 1, marginBottom: 8 }}>&ldquo;</div>
            <p style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 14,
              lineHeight: 1.7, color: "var(--text)", margin: "0 0 14px",
            }}>{t.quote}</p>
            <div style={{
              fontFamily: "'DM Mono', monospace", fontSize: 12,
              color: "var(--accent)", letterSpacing: 0.5,
            }}>{t.name}</div>
          </div>
        ))}
      </div>
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 60, zIndex: 2,
        background: "linear-gradient(0deg, var(--bg), transparent)",
        pointerEvents: "none",
      }} />
    </div>
  );
}

export default function ActivateDashboard() {
  const [section, setSection] = useState("overview");
  const countdown = useCountdown("2026-05-08T23:59:59");

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "directors", label: "Directors" },
    { id: "schedule", label: "Schedule & Cohorts" },
    { id: "pricing", label: "Pricing" },
    { id: "testimonials", label: "Voices" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <div style={{
      "--bg": "#0C0F14",
      "--card": "rgba(255,255,255,0.03)",
      "--card-active": "rgba(255,255,255,0.06)",
      "--border": "rgba(255,255,255,0.07)",
      "--accent": "#4ADE80",
      "--accent-dim": "rgba(74,222,128,0.2)",
      "--accent-glow": "rgba(74,222,128,0.08)",
      "--text": "#E8ECF0",
      "--muted": "rgba(232,236,240,0.5)",
      "--danger": "#F87171",
      fontFamily: "'Outfit', sans-serif",
      background: "var(--bg)",
      color: "var(--text)",
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { height: 4px; width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
      `}</style>

      {/* Ambient glow */}
      <div style={{ position: "fixed", top: -200, right: -200, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(74,222,128,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: -300, left: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(74,222,128,0.03) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px 80px" }}>

        {/* Header */}
        <div style={{ animation: "fadeSlideUp 0.6s ease both", marginBottom: 48 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 14px", borderRadius: 100,
            background: "var(--accent-glow)", border: "1px solid var(--accent-dim)",
            marginBottom: 20,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: "pulse 2s ease infinite" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--accent)", letterSpacing: 1 }}>APPLICATIONS OPEN</span>
          </div>

          <h1 style={{ fontSize: "clamp(32px, 7vw, 48px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 12px", letterSpacing: -1.5 }}>
            TKS Activate<br /><span style={{ color: "var(--accent)" }}>2026-27</span>
          </h1>
          <p style={{ fontSize: "clamp(14px, 3vw, 16px)", color: "var(--muted)", lineHeight: 1.6, maxWidth: 540, margin: 0 }}>
            The 10-month accelerator for Innovates ready to solve the world's biggest problems and build projects for real end users.
          </p>
        </div>

        {/* Countdown */}
        <div style={{
          animation: "fadeSlideUp 0.6s ease 0.1s both",
          padding: "24px 28px", borderRadius: 20,
          background: "var(--card)", border: "1px solid var(--border)", marginBottom: 28,
        }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11,
            color: "var(--danger)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16,
          }}>Application Deadline: May 8, 2026</div>
          <div style={{ display: "flex", gap: "clamp(16px, 4vw, 28px)", flexWrap: "wrap" }}>
            <CountdownUnit value={countdown.days} label="Days" />
            <CountdownUnit value={countdown.hours} label="Hours" />
            <CountdownUnit value={countdown.minutes} label="Min" />
            <CountdownUnit value={countdown.seconds} label="Sec" />
          </div>
        </div>

        {/* Apply CTA */}
        <a href="https://application.tks.world/activate-apply" target="_blank" rel="noopener noreferrer" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "14px 32px", borderRadius: 100,
          background: "var(--accent)", color: "#0C0F14",
          fontSize: 15, fontWeight: 600, textDecoration: "none",
          marginBottom: 40, transition: "transform 0.2s ease, box-shadow 0.2s ease",
          boxShadow: "0 0 30px rgba(74,222,128,0.2)",
          animation: "fadeSlideUp 0.6s ease 0.15s both",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 0 40px rgba(74,222,128,0.35)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(74,222,128,0.2)"; }}
        >Apply Now &rarr;</a>

        {/* Navigation */}
        <div style={{
          display: "flex", gap: 4, flexWrap: "wrap",
          padding: 4, borderRadius: 100,
          background: "var(--card)", border: "1px solid var(--border)",
          marginBottom: 36, animation: "fadeSlideUp 0.6s ease 0.2s both",
        }}>
          {sections.map(s => (
            <NavPill key={s.id} label={s.label} active={section === s.id} onClick={() => setSection(s.id)} />
          ))}
        </div>

        {/* ===== OVERVIEW ===== */}
        {section === "overview" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 36 }}>
              {[
                { icon: "🧠", title: "Systems Thinking" },
                { icon: "🔬", title: "First Principles" },
                { icon: "🚀", title: "Build MVPs" },
                { icon: "🤝", title: "1-on-1 Coaching" },
                { icon: "📊", title: "Case Studies" },
                { icon: "🔍", title: "Patent Analysis" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  padding: "12px 20px", borderRadius: 100,
                  background: "var(--card)", border: "1px solid var(--border)",
                  animation: `fadeSlideUp 0.3s ease ${i * 0.04}s both`,
                }}>
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{item.title}</span>
                </div>
              ))}
            </div>

            {/* Solve Real Problems */}            {/* Solve Real Problems */}
            <div style={{
              padding: "32px", borderRadius: 20,
              background: "var(--accent-glow)", border: "1px solid var(--accent-dim)",
              marginBottom: 36,
              display: "flex", alignItems: "center", gap: 32,
              flexWrap: "wrap",
            }}>
              <div style={{ flex: "1 1 200px", minWidth: 180 }}>
                <h3 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 10px", color: "var(--accent)", letterSpacing: -0.5 }}>Solve Real Problems.</h3>
                <p style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.6, margin: 0 }}>
                  Activate students work with real companies on real challenges.
                </p>
              </div>
              <div style={{ flex: "1 1 240px", display: "flex", justifyContent: "flex-end" }}>
                <img src={LOGOS_COMPOSITE} alt="Partner logos: Cerebras, Shell, Interac, CAE" style={{
                  width: "100%", maxWidth: 280, height: "auto", objectFit: "contain", opacity: 0.85,
                }} />
              </div>
            </div>

            {/* Activate is for you */}
            <div style={{
              padding: "28px", borderRadius: 20,
              background: "var(--card)", border: "1px solid var(--border)",
              marginBottom: 36,
            }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 16px" }}>Activate is for you if you...</h3>
              {[
                "Are curious to learn about the world's biggest problems.",
                "Have the drive to be engaged in the global community.",
                "Have the desire to create projects that make an impact.",
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0" }}>
                  <span style={{ color: "var(--accent)", fontWeight: 700, fontSize: 16, lineHeight: 1.5 }}>&#10003;</span>
                  <span style={{ fontSize: 14, lineHeight: 1.6 }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Challenges */}
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px", letterSpacing: -0.5 }}>Signature Challenges</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14, marginBottom: 36 }}>
              {CHALLENGES.map((c, i) => (
                <div key={i} style={{
                  padding: "24px", borderRadius: 16,
                  background: "var(--card)", border: "1px solid var(--border)",
                  animation: `fadeSlideUp 0.4s ease ${i * 0.06}s both`,
                }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>{c.name}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65 }}>{c.desc}</div>
                </div>
              ))}
            </div>

            {/* What's new */}
            <div style={{ padding: "24px 28px", borderRadius: 16, background: "var(--card)", border: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 14px" }}>What's New in Activate 26/27</h3>
              {[
                "Monthly touchpoints with real-world companies",
                "Case study-style sessions",
                "Entrepreneurship and leadership training",
                "Clear project focus for building products for end users",
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "8px 0",
                  borderBottom: i < 3 ? "1px solid var(--border)" : "none",
                }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
                  <span style={{ fontSize: 14 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== SCHEDULE & COHORTS ===== */}
        {section === "schedule" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 8px", letterSpacing: -0.5 }}>Cohort Options</h2>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24, lineHeight: 1.6 }}>
              Choose one cohort that fits your schedule. All sessions are 3 hours, virtual-first, with local in-person meetups encouraged.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
              {COHORTS.map((c, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "20px 24px", borderRadius: 16,
                  background: "var(--card)", border: "1px solid var(--border)",
                  animation: `fadeSlideUp 0.4s ease ${i * 0.05}s both`, flexWrap: "wrap", gap: 12,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 12,
                      background: "var(--accent-glow)", border: "1px solid var(--accent-dim)",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                    }}>{c.day === "Friday" ? "F" : c.day === "Saturday" ? "Sa" : "Su"}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600 }}>{c.day}</div>
                      <div style={{ fontSize: 13, color: "var(--muted)" }}>{c.time}</div>
                    </div>
                  </div>
                  <div style={{
                    padding: "4px 12px", borderRadius: 100,
                    background: "var(--accent-glow)", border: "1px solid var(--accent-dim)",
                    fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--accent)",
                  }}>3h session</div>
                </div>
              ))}
            </div>

            <div style={{ padding: "24px 28px", borderRadius: 16, background: "var(--card)", border: "1px solid var(--border)", marginBottom: 36 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>Program Timeline</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { date: "Now - May 8", event: "Applications Open", status: "active" },
                  { date: "May - June", event: "Interviews", status: "upcoming" },
                  { date: "Summer", event: "Finish Innovate Focus (if needed)", status: "upcoming" },
                  { date: "September 2026", event: "Activate Begins", status: "upcoming" },
                  { date: "June 2027", event: "Demo Day", status: "upcoming" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{
                      width: 10, height: 10, borderRadius: "50%",
                      background: item.status === "active" ? "var(--accent)" : "var(--border)",
                      boxShadow: item.status === "active" ? "0 0 12px var(--accent-dim)" : "none", flexShrink: 0,
                    }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "var(--accent)", marginRight: 12 }}>{item.date}</span>
                      <span style={{ fontSize: 14 }}>{item.event}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              padding: "20px 24px", borderRadius: 16,
              background: "var(--accent-glow)", border: "1px solid var(--accent-dim)",
              fontSize: 13, color: "var(--text)", lineHeight: 1.6,
            }}>
              <strong>Note:</strong> Cohort times may be adjusted based on enrollment numbers. These reflect this year's format, which will likely carry forward.
            </div>
          </div>
        )}

        {/* ===== PRICING (side by side) ===== */}
        {section === "pricing" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 8px", letterSpacing: -0.5 }}>Tuition</h2>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24, lineHeight: 1.6 }}>
              Two payment options available. Financial aid is offered so finances are never a barrier.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 24 }}>
              {/* Monthly */}
              <div style={{
                padding: "32px 28px", borderRadius: 20,
                background: "var(--card)", border: "1px solid var(--border)",
              }}>
                <div style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 11,
                  color: "var(--muted)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16,
                }}>Monthly Plan</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 20 }}>
                  <span style={{ fontSize: "clamp(36px, 6vw, 48px)", fontWeight: 800, color: "var(--accent)", letterSpacing: -2 }}>$489</span>
                  <span style={{ fontSize: 14, color: "var(--muted)" }}>USD / month</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    "Ten (10) monthly payments",
                    "$1,000 USD deposit (non-refundable)",
                    "Payments start September 2026",
                    "Total cost: $5,890 USD",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--muted)", flexShrink: 0 }} />
                      <span style={{ fontSize: 14 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Single */}
              <div style={{
                padding: "32px 28px", borderRadius: 20,
                background: "var(--card)", border: "1px solid var(--accent-dim)",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  padding: "4px 12px", borderRadius: 100,
                  background: "var(--accent)", color: "#0C0F14",
                  fontFamily: "'DM Mono', monospace", fontSize: 11, fontWeight: 600,
                }}>SAVE $500</div>
                <div style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 11,
                  color: "var(--muted)", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16,
                }}>Single Payment</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 20 }}>
                  <span style={{ fontSize: "clamp(36px, 6vw, 48px)", fontWeight: 800, color: "var(--accent)", letterSpacing: -2 }}>$5,390</span>
                  <span style={{ fontSize: 14, color: "var(--muted)" }}>USD total</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    "One single payment",
                    "$500 discount applied",
                    "Payment due immediately",
                    "Total cost: $5,390 USD",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)", flexShrink: 0 }} />
                      <span style={{ fontSize: 14 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{
              padding: "20px 24px", borderRadius: 16,
              background: "var(--accent-glow)", border: "1px solid var(--accent-dim)",
              fontSize: 13, color: "var(--text)", lineHeight: 1.7,
            }}>
              <strong style={{ color: "var(--accent)" }}>Financial Aid Available</strong><br />
              We support students with the most severe economic and personal circumstances. You can indicate your need during the application process.
            </div>
          </div>
        )}

        {/* ===== VOICES (vertical scroll) ===== */}
        {section === "testimonials" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 8px", letterSpacing: -0.5 }}>From the Community</h2>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24, lineHeight: 1.6 }}>
              Hear directly from current and former Activate students. Hover or tap to pause.
            </p>
            <VerticalTestimonials />
          </div>
        )}

        {/* ===== DIRECTORS ===== */}
        {section === "directors" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 8px", letterSpacing: -0.5 }}>Your Directors</h2>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 28, lineHeight: 1.6 }}>
              Meet the people who will coach, challenge, and support you throughout Activate.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 32 }}>
              {/* Shea */}
              <div style={{
                padding: "32px 28px", borderRadius: 20,
                background: "var(--card)", border: "1px solid var(--border)",
              }}>
                <img src="data:image/webp;base64,UklGRgIOAABXRUJQVlA4WAoAAAAQAAAAYwAAYwAAQUxQSGwFAAAN8Hbbtp7U2ra1lgAqHv//lx4LeUvah0RUyHGeXyNiAvi/pQ7DoArNzPM8tzHDuNuPozKwPlPzdLvf560Y94fdKKt9YybU7Xqberlh/7YfJFblwQxJ5tv1Or3U+Pa2A0JXHkyAWJ+ul9vLjO9vIwkYgI8A8X0y375uLzF8vI2xKqs/koBYdb5+3Z/v/WMwAYGGkH5gGKtBMl++5ucaP/esCwKYGS6SkIAMIJbT6fpM70cT5FsBM3k0VjNIguBy6lmG4wFAAEEAQ36aAWQQkMT03+k5xs9diImsSijLCESAgAByQQD9uz7D7j+CgCwFUJharKrjuBsHiQAyglh+nf/u8JkYAoKAFL85jPvDOFAYxDLI89dfHY6AIGAaOvOHu8PbjoIMyBnwcvqbwzElhhCMgfhj9x87yyxICK6nv9gfMcE0QWee8fB+KICgFa5fvzd+CqYJ0hBP6uE4FECWAefLbw2fggAKOcTzDscDkZFBcLr/0nEHpkkqT/72McxGBhn8d/6V9wNLG5JX3B13cxIBxPzvN3YfgDgPifR8DMd9AUQY18vPPA4kIBqv6XFPBFDCafrR2x4EBBp6DTzuAggIp9NPhiMJCGK8qsfdDBAQXq8/+BgwV0BedzgOtEZw6qHdG2AaIq88fkYYAdwvD72PgYZgL8X+PciA4KsHdofEEHTmxT92ZcRyujzwNoYggLy6Rwggg3PfDG8YCEgvx/4tggy43745jCGAIBv4ISRBdPnmTdaQtmB8n40A4zat7HZhIpv5NmQGyXRb2Q+AmThvw+5QZJBdVw4myJa+yTLI2wwMOwRIbCv2YxCAzXdgNwSCtB0eyAyy20KhxZbuhzIhWOxJwHBDdgMQq9OMI4YAztsxjJCEOc0MAwlgsqH7MCBjYhAh2dhxCBKylW9tUzBWY2YwQEi21CEhQCZkiKW0JYPE0oqBXGFblPUw5MFN4bv/T9r/gqRH3JQegAcC3ZACv5F5LYFhY3INCgIht2ROCFyZAwnCcVMSjO8Cw9htyDQLZuIiA8jGYTtusmoC8ySQyZZ0B0yyEbgTGIH7zbjPsioI3ABi9bAZtwAECOA+8327cSO6Jd8Oi/luK9Fw2IjpNgSuuOiKQSzf3IZLiQnG6m1mmdFuvwnzRZDH73cJCPN9Ey4zshSGtS58Ozsf9hswnxFAIL69zhCEwXEDLpPJqn43XQQyoN3by01fIgjY8B3nCCOAj+HVTiFLefx2wxKidh8vdrlqImDjI3wFRAbz++Glpi/ABPnp9QaQAcyf4wv1bx4AE2B8jFOQAYWfw+uc7oIA8vP72Yj1efz0Vb6uylIQf8LXXSACbDz6GueLhiC/O58gCCjYH32F81lAELBf4HoWIDJq/+nzfZ2HxAQ0f4PT3VgG1Pg5Plmnq5gIQvKr/ZshW4F5OB6eavp3VxDA5NfvJyCSCOL9w+e5nBIEBPnL6xeQQQbM4+f+SabTVcQQJPH3OJ+FCFgQh4/dE8zn8zxgggma/OXXhWUkkTUc3nd/NF3Os2aCCJD87elqAQQZ1LB/2w+/1v1ynQVMZKkN/PXprK0RmTOO+8M4/sI83a73BBBZiiV/fz5nAQFkEDGO+3EcFCGap+l+n0IBAQTkaS+nDLIFkAGBOgg0V6RICCCIYU/C/d99CIIwIJYZxFIwWQog6yJPO58uGMvIWGbGo+YCAVxI8syXrwkjgCTIDFsYkiQYYijJk0+n22wGEKvJ44FgspSQ579+3QDi2wx7RL4XjIGX7Pp1ZzUIice/k4yBl+16vsW38bCxKgbKS3e/XKcEMnsATJY5sIHz7XqbwmzoEWgxspnzdLtNU8w8aIODbO3cNM3zHIE8O1ZQOCBwCAAAECcAnQEqZABkAD5hKJBFpCKhmnuHSEAGBKAMlEVhLEqm/t2uQVDY/xW718wGPLbzf5M2aZ/YBvU+ZgMNnL2ezJHz3nfp7J4/vx6h364daL0R/1jYe/gNq8OsULuloCLI1Yf2RzHlDj/emm63EQdUcTasyGjTFt6bkRb2isIs6bz96sznOa6yOML+T9K33e3pnuXCMaiGY2a/Mh8C7wQO+N5TH7i0MQ4Z7kvSslusZIQIXv4/PFsQE72/hmWbeM3mcXOw40lbNN25Uop1U8XPJTb0Crv/sXz3Y+tJwS6PwAHgl1JXztNznnzw0116ZmqcUt5Vwl9c4Spj4OJ94OYQGYoxOA3+Hul0I20HfCDjxgDE0XOsBjLN5L/d9j/pzDnLLo2nCi9jC/2DUDAwwem6ZH+LfeZJo0cdy28S3ceiXgbAAP7vg1HjqERu+/Mw7Gli4ZqQsNxbX78g0D6Ffk8w4FfCuCFF1fvqgXkj6zulGS6wg8HI4XdKLG6xavXwCpE9pyzn8xK5OQsDkSTf4FjktQxVzpc5UPr5nmOlNvujLhM+xw5t7DCjhZrJbthkVqpVOkMGybhWZmce4vHZFZK3QjVQ+gZY9yb7yXpWmlpfGxzAFyn9QYpz6l9bEkRGA8nISi3K4zq4ei5bgIp7rWnxW3Bd4rI+huV1PZ4vcS1zSXni//qD7v4ADya020m8K4ShZSSJJkUbd3d2vNqnXGMxSi8k62cSUK8/gsoDLuMtNUmMGuN3ixGez7MtYXfO+QfZy621Xldabr+uittT9ZjqXN4l5m85BUncjFJ2PzulTWVCGc+sqMxEeBGQsiEWulXko69ChdiDNxRjcXn8iOEQIc2lnS4We1eANvRwkUkQJK7Jo5kvYu9f2eP/QZaCd8XDVESatiDpBGtYIID5Zx6wjzapgsQcgskmF4fpdWzAdW8HMKDf3ydZcShAX0r6vLpbsHWaOgU8f1UNpFO81f6u5c74TXb3odz1ViHnGTAZMK5DgfNriZS7fm6KhQv/CY9fwVf0w489nFw4lKgXRY9Ycw88nBvnWsjLdcBGhq3Jrt6j92qjQJVdQmgIlL1eYUdGt0mujzIEkpCmJuHnfU0ERBRBo3b4eFtKjHxjB/9gKCU8zNZXMmbtOXwjAtQ4V7WRxHTrFhWKd8xDeiKEFWAzKV4hTc5s6f1eR5UaJet2WXAcEeqDJ5R5UbEqYmnovXx4Y0uIGcfoVDRRmUY1Q6Gzn7Xl+eYE/hBCStlcsfNTvdllpwe3SQzGGXoe0u2hGWwhUSX6/pAKL9yt54G0eHhdCYvi47ffu2wTEcd8JVkFEPFuqSfeygkeK1zQhxfwTGunN7Xec9KY+9ajqKw4DGJNW1WNuxza5gQj3VtAemqvate7h2YBWa8NIwEzQUrGAjkbQ9Pw8eZaVhukGHx3ldXpjIT19/MbgJzHeAkRIVx3RFw0MJjcC5r/7OUlHPLqtZZQZl9ON1gvQ1Cg51kKVXeg6oE5XrrPmKFc7Uneqp5Arwc30WSZyg3l9RtVOD/OlQyBq7+C9/syPPJl5IXNzeoHmMRcdpFS6BKiZn3g19FDkCXOsYOzgHAUHGPhWRfSKWiHV/68VScNacIOmqI7eEyPjdE3CzbzkXcclx8Lxw1KDKww0zmViZfVLSCdhrJXKL8UCBS2hUSd2da6BIzllI6E5EG34klwMTt3VBf966yosaS8mBG6Ye9rouZ01XMgx7c22aEkDAh0oMgbjnu7YhR0i/Gw8F91IhUreFFXfh+icj/ILRIYrEKgjqQeHbRiFWtZS0FtygljVZauF4rYHKCiwHdntR+UfaSrORLmmq9H4eF2fcqqqQW/+mubDKct9GuiuDT5qvENspLiT0gpe8d8tlb8HgOU6mthHwTTKQVP6FDLWfe51VOkNWCBQT+etEMosu73OafhKYw8O568An8wDCrX69LKIB/Gf+MdO/rJ1P97Tn82jGPEaxt9mg8qvrUjpP98MWbzlCrfodfqBKbgkz+UAqyK2SWrSlwb3ODaBrygMSFj+OXiu3VOGiFI8wDuZZGEpgl39ES1A6EbpyircQaRRLrrMHMYb7Tf7vmba0OZ7ejti/hI2wLPL921WqK/l6JwgEpwBZzo8oF8tEOClxaHnoj6MkVp9tbCxKpeEbfmxxuBRL1gBJODt6ahudxROAbeheBQasfcdPgk+2xRAz6FwawZ2DqHAFINvpzJ/85WVCKSIextKYOMY1G/pCT5haj5LzawAw5M2y8y61WJmqXB3nJORMlH3aMRsTop3m+alNdXEf+BOqqj9tY0nxDfvK7glVSVr78TS541qeQUL7OspOPJObrWvrCRyhklLh3ZZ208xi5fKTNY8hLvA/nUb//0hNHqcpvW1MHPml/CY3/w/+i1gU7AzKbY3FCCzkkj5TDsdg2TDTS3gnu1yc6q5Opuv5JcOMEL3rv7BuEroShzZZidaqwMB/A3q0UAv+YkAVdXAanFkSsIs0qqR8WG1TJw8p0FiT8jhG+haHLfwQ9Pt2D3ZPB4667SVpkDCgAy25DN7/n3dyCyieuzwf08YGzBLTlSEaZluegNaiGhQFQmbqxJpS85+i1g3daufzi9eSkttLTL3QI7kfpLyxnKy4YkJzmz9d8BXC5xX+Vf2CBKS0rCWFMjG3qaBroFWeikHvegf5Y7sct21oUuysWgmd2vde6LbSTdGcNHnxsZ8Nda4df/6wUT3rvd/7hoW/FiMAAAWfxBNI3kw45VWrTy+0j0i93qww/xHjX52GAtncLFPkqNZwknzAf8hJWYbw/qnKkW70obt4iv0JP+pIqJLKJq/dSvKT5ojfg8PjT+BsK9o4wQjPzbZ/9tb//+nFihFjyp5risYi+bokAAAAAA" alt="Shea Tough" style={{
                  width: 80, height: 80, borderRadius: "50%",
                  objectFit: "cover", marginBottom: 20,
                  border: "2px solid var(--accent-dim)",
                }} />
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Shea Tough</div>
                <div style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 11,
                  color: "var(--accent)", letterSpacing: 1, marginBottom: 16,
                }}>ACTIVATE DIRECTOR</div>
                <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>
                  Geneticist and former pharmaceutical consultant with Johnson & Johnson. After finishing her Masters Degree from Western University, she left pharma and declined medical school admission to found a private biotech startup incubator (FCSB) to support early stage synbio entrepreneurs. She raised $1M+ to support over 50 startups in bringing their products from lab to market.
                </p>
              </div>

              {/* Ravi */}
              <div style={{
                padding: "32px 28px", borderRadius: 20,
                background: "var(--card)", border: "1px solid var(--border)",
              }}>
                <img src="data:image/jpeg;base64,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" alt="Ravi" style={{
                  width: 80, height: 80, borderRadius: "50%",
                  objectFit: "cover", marginBottom: 20,
                  border: "2px solid var(--accent-dim)",
                }} />
                <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Ravi</div>
                <div style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 11,
                  color: "var(--accent)", letterSpacing: 1, marginBottom: 16,
                }}>ACTIVATE DIRECTOR</div>
                <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, margin: 0 }}>
                  Serial entrepreneur who founded first company at age 17. B.Sc. in Neuroscience and Psychology from the University of Toronto, Executive MBA from Schulich. Entrepreneur-in-Residence at UofT, helping 158 startups commercialize research. Serves on Canada's Semiconductor Council and has consulted on $786 million in infrastructure projects with the federal government.
                </p>
              </div>
            </div>


            {/* A note from your directors */}
            <div style={{
              padding: "32px 28px", borderRadius: 20,
              background: "var(--accent-glow)", border: "1px solid var(--accent-dim)",
            }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, margin: "0 0 16px", color: "var(--accent)" }}>A Note from Your Directors</h3>
              <div style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.8 }}>
                <p style={{ margin: "0 0 14px" }}>
                  You are about to join a community of people who refuse to wait for permission to solve real problems.
                </p>
                <p style={{ margin: "0 0 14px" }}>
                  Between the two of us, we have started companies, advised governments, built products that failed and products that scaled, and coached hundreds of founders and students through the messy process of turning an idea into something real. That experience taught us one thing clearly: the people who create the most impact are not the ones who wait until they feel ready. They are the ones who start before they are ready and learn by doing.
                </p>
                <p style={{ margin: "0 0 14px" }}>
                  That is what Activate is built for. In Innovate, you went from "0 to 1," discovering emerging technologies and building your first projects. In Activate, you go from "1 to 10." You will learn how the world actually works: the economics behind big problems, the stakeholders who shape industries, and how to build something an end user will actually use.
                </p>
                <p style={{ margin: "0 0 14px" }}>
                  This is the hardest and most rewarding year of TKS. The community you are about to join will challenge you, inspire you, and have your back. We cannot wait to get started with you.
                </p>
                <p style={{ margin: 0, fontWeight: 600, color: "var(--accent)" }}>
                  - Shea & Ravi
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ===== FAQ ===== */}
        {section === "faq" && (
          <div style={{ animation: "fadeSlideUp 0.4s ease both" }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 20px", letterSpacing: -0.5 }}>Frequently Asked Questions</h2>
            {FAQS.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 60, paddingTop: 24, borderTop: "1px solid var(--border)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 12,
        }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--muted)", letterSpacing: 1 }}>TKS ACTIVATE 2026-27</span>
          <a href="https://application.tks.world/activate-apply" target="_blank" rel="noopener noreferrer" style={{
            fontSize: 13, fontWeight: 600, color: "var(--accent)", textDecoration: "none",
          }}>Apply before May 8th &rarr;</a>
        </div>
      </div>
    </div>
  );
}
