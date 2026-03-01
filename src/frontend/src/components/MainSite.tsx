import { useEffect, useRef, useState } from "react";

const SITE_URL = "https://karthiwrites-zjp.caffeine.xyz/";

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 2.5rem",
    height: "64px",
    background: scrolled ? "rgba(13,13,26,0.92)" : "rgba(13,13,26,0.6)",
    backdropFilter: scrolled ? "blur(16px)" : "blur(8px)",
    borderBottom: scrolled
      ? "1px solid rgba(123,47,190,0.25)"
      : "1px solid transparent",
    transition: "all 0.3s ease",
  };

  const linkStyle: React.CSSProperties = {
    color: "#C8B89A",
    textDecoration: "none",
    fontSize: "0.9rem",
    letterSpacing: "0.08em",
    fontFamily: "'Trebuchet MS', system-ui, sans-serif",
    transition: "color 0.2s ease",
    cursor: "pointer",
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav style={navStyle} aria-label="Main navigation">
      {/* Logo */}
      <button
        type="button"
        style={{
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "1.5rem",
          background: "linear-gradient(135deg, #C9A84C, #E2C36B)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          cursor: "pointer",
          border: "none",
          padding: 0,
          outline: "none",
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        KarthiWrites
      </button>

      {/* Desktop nav */}
      <div
        className="site-body"
        style={{
          display: "flex",
          gap: "2rem",
          alignItems: "center",
        }}
      >
        {(["Home", "About"] as const).map((item) => (
          <button
            key={item}
            type="button"
            style={{
              ...linkStyle,
              background: "none",
              border: "none",
              padding: 0,
            }}
            onClick={() => scrollTo(item.toLowerCase())}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#C9A84C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#C8B89A";
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        type="button"
        style={{
          display: "none",
          background: "none",
          border: "none",
          color: "#C9A84C",
          cursor: "pointer",
          fontSize: "1.5rem",
        }}
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "64px",
            left: 0,
            right: 0,
            background: "rgba(13,13,26,0.97)",
            borderBottom: "1px solid rgba(123,47,190,0.3)",
            padding: "1.5rem 2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {(["Home", "About"] as const).map((item) => (
            <button
              key={item}
              type="button"
              style={{
                ...linkStyle,
                background: "none",
                border: "none",
                padding: 0,
                textAlign: "left",
                fontSize: "1.1rem",
              }}
              onClick={() => scrollTo(item.toLowerCase())}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .site-body > button { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

function useRevealOnScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "#0D0D1A",
        padding: "6rem 2rem 4rem",
      }}
    >
      {/* Layered atmospheric background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(123,47,190,0.22) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 20% 80%, rgba(201,168,76,0.08) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
          opacity: 0.6,
        }}
      />

      {/* Floating orbs */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "15%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(157,78,221,0.14) 0%, transparent 70%)",
          animation: "hero-glow 4s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "25%",
          left: "10%",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)",
          animation: "hero-glow 5s ease-in-out infinite 1s",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "760px",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Eyebrow text */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease 0.1s",
            fontSize: "0.8rem",
            letterSpacing: "0.25em",
            color: "#C9A84C",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
            fontFamily: "'Trebuchet MS', system-ui, sans-serif",
          }}
        >
          ✦ A Writer's World ✦
        </div>

        {/* Main headline */}
        <h1
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease 0.3s",
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontWeight: 700,
            fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
            lineHeight: 1.12,
            marginBottom: "1.5rem",
            color: "#F0E6D3",
            letterSpacing: "-0.01em",
          }}
        >
          Where Stories Live{" "}
          <span
            style={{
              display: "block",
              fontStyle: "italic",
              background:
                "linear-gradient(135deg, #C9A84C 0%, #E2C36B 50%, #C9A84C 100%)",
              backgroundSize: "200% 200%",
              animation: "gradientShift 4s ease infinite",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Between Worlds
          </span>
        </h1>

        {/* Subtext */}
        <p
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(25px)",
            transition: "all 0.7s ease 0.55s",
            fontFamily: "'Trebuchet MS', system-ui, sans-serif",
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            lineHeight: 1.7,
            color: "#C8B89A",
            marginBottom: "2.5rem",
            maxWidth: "560px",
            margin: "0 auto 2.5rem",
          }}
        >
          Karthi weaves tales that blur the boundary between the real and the
          imagined — stories where shadows breathe, hearts unravel, and every
          page turns like a dream you don't want to wake from.
        </p>

        {/* CTA */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease 0.75s",
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 2rem",
              borderRadius: "4px",
              background: "linear-gradient(135deg, #7B2FBE, #9D4EDD)",
              color: "#F0E6D3",
              fontFamily: "'Trebuchet MS', system-ui, sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              textDecoration: "none",
              letterSpacing: "0.06em",
              boxShadow: "0 4px 24px rgba(123,47,190,0.45)",
              transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 6px 32px rgba(123,47,190,0.65)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow =
                "0 4px 24px rgba(123,47,190,0.45)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Explore Stories →
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "-5rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.4rem",
            opacity: 0.4,
            color: "#C8B89A",
            fontSize: "0.75rem",
            letterSpacing: "0.1em",
          }}
        >
          <span style={{ fontFamily: "'Trebuchet MS', system-ui, sans-serif" }}>
            scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(to bottom, #C8B89A, transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const { ref, visible } = useRevealOnScroll();

  return (
    <section
      id="about"
      ref={ref}
      style={{
        background: "#0F0F1E",
        padding: "7rem 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "80px",
          background:
            "linear-gradient(to bottom, transparent, rgba(201,168,76,0.4))",
        }}
      />

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}
      >
        {/* Text content */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-30px)",
            transition: "all 0.7s ease 0.1s",
          }}
        >
          <p
            style={{
              fontFamily: "'Trebuchet MS', system-ui, sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.25em",
              color: "#C9A84C",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            About the Creator
          </p>
          <h2
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.2,
              color: "#F0E6D3",
              marginBottom: "1.5rem",
              fontWeight: 700,
            }}
          >
            Karthi
          </h2>
          <p
            style={{
              fontFamily: "'Trebuchet MS', system-ui, sans-serif",
              fontSize: "1rem",
              lineHeight: 1.85,
              color: "#C8B89A",
              marginBottom: "1.25rem",
            }}
          >
            Karthi is someone who values depth over noise.
          </p>
          <p
            style={{
              fontFamily: "'Trebuchet MS', system-ui, sans-serif",
              fontSize: "1rem",
              lineHeight: 1.85,
              color: "#C8B89A",
              marginBottom: "1.25rem",
            }}
          >
            He doesn't chase attention.
            <br />
            He builds moments.
            <br />
            And when he creates something, it's intentional.
          </p>
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#C9A84C",
              fontFamily: "'Trebuchet MS', system-ui, sans-serif",
              fontSize: "0.9rem",
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "0.06em",
              borderBottom: "1px solid rgba(201,168,76,0.35)",
              paddingBottom: "2px",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#C9A84C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)";
            }}
          >
            Visit KarthiWrites →
          </a>
        </div>

        {/* Decorative right side */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(30px)",
            transition: "all 0.7s ease 0.3s",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "100%",
              aspectRatio: "3/4",
              maxHeight: "460px",
              background:
                "linear-gradient(145deg, rgba(123,47,190,0.15), rgba(13,13,26,0.9))",
              borderRadius: "8px",
              border: "1px solid rgba(123,47,190,0.3)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.5rem",
              padding: "2.5rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background glow */}
            <div
              style={{
                position: "absolute",
                top: "30%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(123,47,190,0.2) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                fontFamily: "'Georgia', 'Times New Roman', serif",
                fontSize: "5rem",
                lineHeight: 1,
                color: "rgba(201,168,76,0.15)",
                letterSpacing: "-0.05em",
                position: "absolute",
                top: "1rem",
                left: "1.5rem",
              }}
            >
              "
            </div>
            {[
              {
                quote: "Words are the only spells that never break.",
                delay: "0.1s",
              },
              {
                quote: "Every story is a door. Walk through it.",
                delay: "0.2s",
              },
              {
                quote: "The best fiction tells the truest truths.",
                delay: "0.3s",
              },
            ].map(({ quote, delay }) => (
              <div
                key={quote}
                style={{
                  padding: "0.85rem 1.25rem",
                  background: "rgba(123,47,190,0.12)",
                  borderLeft: "2px solid rgba(201,168,76,0.5)",
                  borderRadius: "0 6px 6px 0",
                  width: "100%",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(10px)",
                  transition: `all 0.5s ease ${delay}`,
                }}
              >
                <p
                  style={{
                    fontFamily: "'Georgia', 'Times New Roman', serif",
                    fontStyle: "italic",
                    fontSize: "0.9rem",
                    color: "#C8B89A",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {quote}
                </p>
              </div>
            ))}
          </div>

          {/* Accent corner decoration */}
          <div
            style={{
              position: "absolute",
              bottom: "-1rem",
              right: "-1rem",
              width: "80px",
              height: "80px",
              border: "1px solid rgba(201,168,76,0.25)",
              borderRadius: "4px",
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}

function Footer({ onMeetCaptain }: { onMeetCaptain?: () => void }) {
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      style={{
        background: "#080810",
        borderTop: "1px solid rgba(123,47,190,0.2)",
        padding: "3rem 2rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Logo */}
        <div
          style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "1.6rem",
            background: "linear-gradient(135deg, #C9A84C, #E2C36B)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "0.75rem",
          }}
        >
          KarthiWrites
        </div>

        <p
          style={{
            fontFamily: "'Trebuchet MS', system-ui, sans-serif",
            fontSize: "0.85rem",
            color: "#6B6B8A",
            marginBottom: "1.5rem",
            letterSpacing: "0.04em",
          }}
        >
          Stories that live between worlds.
        </p>

        {/* Nav links */}
        <div
          style={{
            display: "flex",
            gap: "2rem",
            justifyContent: "center",
            marginBottom: "2rem",
            flexWrap: "wrap",
          }}
        >
          {["Home", "About"].map((item) => (
            <button
              key={item}
              type="button"
              style={{
                background: "none",
                border: "none",
                color: "#6B6B8A",
                fontFamily: "'Trebuchet MS', system-ui, sans-serif",
                fontSize: "0.85rem",
                cursor: "pointer",
                letterSpacing: "0.06em",
                padding: 0,
                transition: "color 0.2s ease",
              }}
              onClick={() =>
                document
                  .getElementById(item.toLowerCase())
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#C9A84C";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#6B6B8A";
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            width: "80px",
            height: "1px",
            background:
              "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)",
            margin: "0 auto 1.5rem",
          }}
        />

        {/* Meet the Captain */}
        {onMeetCaptain && (
          <button
            type="button"
            onClick={onMeetCaptain}
            style={{
              background: "none",
              border: "none",
              color: "#3A3A52",
              fontFamily: "'Trebuchet MS', system-ui, sans-serif",
              fontSize: "0.75rem",
              cursor: "pointer",
              letterSpacing: "0.06em",
              padding: "0 0 1.5rem",
              transition: "color 0.2s ease",
              display: "block",
              margin: "0 auto",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#00C8C8";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#3A3A52";
            }}
          >
            🏴‍☠️ Meet the Captain
          </button>
        )}

        {/* Copyright */}
        <p
          style={{
            fontFamily: "'Trebuchet MS', system-ui, sans-serif",
            fontSize: "0.8rem",
            color: "#4A4A62",
            marginBottom: "0.5rem",
          }}
        >
          KarthiWrites © {new Date().getFullYear()} |{" "}
          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#7B2FBE", textDecoration: "none" }}
          >
            karthiwrites-zjp.caffeine.xyz
          </a>
        </p>
        <p
          style={{
            fontFamily: "'Trebuchet MS', system-ui, sans-serif",
            fontSize: "0.78rem",
            color: "#3A3A52",
          }}
        >
          Built with ♥ using{" "}
          <a
            href={caffeineLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#7B2FBE", textDecoration: "none" }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

export default function MainSite({
  onResetGate,
}: { onResetGate?: () => void }) {
  return (
    <div
      style={{
        background: "#0D0D1A",
        minHeight: "100vh",
        animation: "fade-in 0.5s ease forwards",
      }}
    >
      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
      </main>
      <Footer onMeetCaptain={onResetGate} />
    </div>
  );
}
