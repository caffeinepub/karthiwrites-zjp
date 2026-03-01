import { useEffect, useRef, useState } from "react";
import { useTypewriter } from "../hooks/useTypewriter";

interface CatVerificationProps {
  onVerified: () => void;
}

type CatMood = "neutral" | "curious" | "excited" | "suspicious" | "happy";

interface ChatMessage {
  id: string;
  from: "cat" | "user";
  text: string;
}

const STEP_MESSAGES: Record<number, string> = {
  0: "Arrr, ahoy there, landlubber! Before ye set foot in Karthi's mystical world of tales... the Captain must weigh yer soul! 🏴‍☠️",
  1: "First test of character, matey: Tell me — what be the greatest treasure a cat can possess? ⚓",
  3: "Swear upon the seven seas — will ye read every story with the curiosity of a cat who's found an uncharted isle? 🌊",
  4: "By Davy Jones' whiskers... ye may just be worthy! 🏴‍☠️",
  5: "ARRR! The Captain declares ye a true soul of the seas and stories! Welcome to Karthi's world, brave heart! ⚓✨",
};

function getCatReply(answer: string): string {
  const lower = answer.toLowerCase();
  if (
    lower.includes("purr") ||
    lower.includes("sound") ||
    lower.includes("meow") ||
    lower.includes("voice")
  ) {
    return "AYE! The purr be the sweetest shanty ever sung! A true pirate cat knows this well! ⚓";
  }
  if (
    lower.includes("mysteri") ||
    lower.includes("freedom") ||
    lower.includes("sea") ||
    lower.includes("night") ||
    lower.includes("secret")
  ) {
    return "ARRR! Ye speak the Captain's very thoughts! Mystery and freedom — the twin stars we sail by! 🌟";
  }
  if (
    lower.includes("fish") ||
    lower.includes("food") ||
    lower.includes("feast") ||
    lower.includes("rum")
  ) {
    return "Ha! A pirate cat after me own heart! Fish AND adventure — that be the life! 🐟";
  }
  if (
    lower.includes("love") ||
    lower.includes("companion") ||
    lower.includes("loyal") ||
    lower.includes("friend")
  ) {
    return "Shiver me whiskers... a heart as vast as the ocean! The Captain is moved! 💖";
  }
  return "ARRR! A bold answer, matey! The Captain approves of yer spirit! ⚓";
}

const SPARKLE_POSITIONS = [
  {
    id: "sp1",
    top: "15%",
    left: "10%",
    delay: "0s",
    size: "1.8rem",
    emoji: "⭐",
  },
  {
    id: "sp2",
    top: "20%",
    right: "12%",
    delay: "0.15s",
    size: "1.4rem",
    emoji: "💫",
  },
  {
    id: "sp3",
    top: "55%",
    left: "5%",
    delay: "0.3s",
    size: "2rem",
    emoji: "✦",
  },
  {
    id: "sp4",
    top: "60%",
    right: "8%",
    delay: "0.1s",
    size: "1.6rem",
    emoji: "⭐",
  },
  {
    id: "sp5",
    top: "35%",
    left: "18%",
    delay: "0.25s",
    size: "1.2rem",
    emoji: "💫",
  },
  {
    id: "sp6",
    top: "40%",
    right: "20%",
    delay: "0.4s",
    size: "1.5rem",
    emoji: "✦",
  },
];

export default function CatVerification({ onVerified }: CatVerificationProps) {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState<CatMood>("neutral");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const msgIdRef = useRef(0);
  const [inputValue, setInputValue] = useState("");
  const [activeMessage, setActiveMessage] = useState(STEP_MESSAGES[0]);
  const [showInput, setShowInput] = useState(false);
  const [showYesNo, setShowYesNo] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const [catAnimClass, setCatAnimClass] = useState("cat-enter");
  const [isExiting, setIsExiting] = useState(false);
  const [catReply, setCatReply] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { displayedText, isDone: typewriterDone } = useTypewriter(
    activeMessage,
    38,
  );

  // Scroll to bottom when new messages arrive
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally scroll on messages/text change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, displayedText]);

  // After initial message done, show question after brief pause
  useEffect(() => {
    if (step === 0 && typewriterDone) {
      const t = setTimeout(() => {
        setMessages([
          { id: `m${++msgIdRef.current}`, from: "cat", text: STEP_MESSAGES[0] },
        ]);
        setStep(1);
        setActiveMessage(STEP_MESSAGES[1]);
        setMood("curious");
        setCatAnimClass("cat-tail-wag");
      }, 600);
      return () => clearTimeout(t);
    }
  }, [step, typewriterDone]);

  // Show input after step 1 typewriter done
  useEffect(() => {
    if (step === 1 && typewriterDone) {
      setShowInput(true);
    }
  }, [step, typewriterDone]);

  // Show yes/no after step 3 typewriter done
  useEffect(() => {
    if (step === 3 && typewriterDone) {
      setShowYesNo(true);
    }
  }, [step, typewriterDone]);

  // Auto-advance from step 4b
  useEffect(() => {
    if (step === 10) {
      const t = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: `m${++msgIdRef.current}`, from: "cat", text: STEP_MESSAGES[5] },
        ]);
        setStep(5);
        setActiveMessage(STEP_MESSAGES[5]);
        setMood("happy");
        setCatAnimClass("cat-happy-dance");
      }, 1800);
      return () => clearTimeout(t);
    }
  }, [step]);

  // After step 5 typewriter completes — trigger sparkles + exit
  useEffect(() => {
    if (step === 5 && typewriterDone) {
      const t = setTimeout(() => {
        setShowSparkles(true);
        setStep(6);
        const t2 = setTimeout(() => {
          setIsExiting(true);
          const t3 = setTimeout(() => {
            localStorage.setItem("catVerified", "true");
            onVerified();
          }, 900);
          return () => clearTimeout(t3);
        }, 1400);
        return () => clearTimeout(t2);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [step, typewriterDone, onVerified]);

  const handleSendAnswer = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const reply = getCatReply(trimmed);
    setCatReply(reply);
    setMessages((prev) => [
      ...prev,
      { id: `m${++msgIdRef.current}`, from: "cat", text: STEP_MESSAGES[1] },
      { id: `m${++msgIdRef.current}`, from: "user", text: trimmed },
    ]);
    setInputValue("");
    setShowInput(false);
    setMood("excited");
    setCatAnimClass("cat-bounce");
    setStep(2);
    setActiveMessage(reply);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `m${++msgIdRef.current}`, from: "cat", text: reply },
      ]);
      setStep(3);
      setActiveMessage(STEP_MESSAGES[3]);
      setMood("curious");
      setCatAnimClass("cat-tail-wag");
    }, 2000);
  };

  const handleYes = () => {
    setMessages((prev) => [
      ...prev,
      { id: `m${++msgIdRef.current}`, from: "cat", text: STEP_MESSAGES[3] },
      {
        id: `m${++msgIdRef.current}`,
        from: "user",
        text: "Aye aye, Captain! I swear on the seven seas! ⚓",
      },
    ]);
    setShowYesNo(false);
    setStep(4);
    setActiveMessage(STEP_MESSAGES[4]);
    setMood("happy");
    setCatAnimClass("cat-bounce");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `m${++msgIdRef.current}`, from: "cat", text: STEP_MESSAGES[4] },
      ]);
      setStep(5);
      setActiveMessage(STEP_MESSAGES[5]);
      setCatAnimClass("cat-happy-dance");
    }, 1800);
  };

  const handleMaybe = () => {
    setMessages((prev) => [
      ...prev,
      { id: `m${++msgIdRef.current}`, from: "cat", text: STEP_MESSAGES[3] },
      { id: `m${++msgIdRef.current}`, from: "user", text: "Hmm... maybe? 🤔" },
    ]);
    setShowYesNo(false);
    const maybeMsg =
      "Hmm... a suspicious answer from a sneaky stowaway... The Captain shall let it slide — THIS time. 😼⚓";
    setStep(10);
    setActiveMessage(maybeMsg);
    setMood("suspicious");
    setCatAnimClass("cat-tail-wag");
  };

  const getCatStyle = (): React.CSSProperties => {
    if (mood === "curious")
      return { filter: "drop-shadow(0 0 12px rgba(0,200,200,0.6))" };
    if (mood === "excited")
      return { filter: "drop-shadow(0 0 16px rgba(255,200,0,0.6))" };
    if (mood === "suspicious")
      return {
        filter: "drop-shadow(0 0 10px rgba(150,150,150,0.5))",
        transform: "rotate(6deg)",
      };
    if (mood === "happy")
      return { filter: "drop-shadow(0 0 20px rgba(0,220,200,0.7))" };
    return { filter: "drop-shadow(0 0 8px rgba(0,150,200,0.4))" };
  };

  // catReply is used via closure in the setTimeout callbacks
  void catReply;

  return (
    <div
      className="cat-page"
      style={{
        position: "fixed",
        inset: 0,
        background:
          "linear-gradient(145deg, #0A0E1A 0%, #0D1B2A 50%, #0F2535 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        fontFamily: "'Trebuchet MS', system-ui, sans-serif",
        padding: "1rem",
        opacity: isExiting ? 0 : 1,
        transition: "opacity 0.8s ease",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes cat-talking {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          25% { transform: translateY(-6px) rotate(1deg); }
          50% { transform: translateY(-10px) rotate(-0.5deg); }
          75% { transform: translateY(-4px) rotate(1.5deg); }
        }
      `}</style>

      {/* Decorative background circles */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-8%",
          width: "340px",
          height: "340px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,140,140,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-8%",
          left: "-5%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,100,160,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Sparkles overlay */}
      {showSparkles &&
        SPARKLE_POSITIONS.map((pos) => (
          <div
            key={pos.id}
            className="sparkle-float"
            style={{
              position: "absolute",
              fontSize: pos.size,
              animationDelay: pos.delay,
              animationDuration: "1.3s",
              top: pos.top,
              left: "left" in pos ? pos.left : undefined,
              right:
                "right" in pos ? (pos as { right: string }).right : undefined,
              pointerEvents: "none",
              zIndex: 10,
            }}
          >
            {pos.emoji}
          </div>
        ))}

      {/* Main content container */}
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        {/* Site title */}
        <div
          style={{
            fontSize: "0.85rem",
            fontWeight: 600,
            letterSpacing: "0.12em",
            color: "#00C8C8",
            textTransform: "uppercase",
            opacity: 0.8,
            marginBottom: "-0.5rem",
          }}
        >
          KarthiWrites ✦ The Captain&apos;s Gate
        </div>

        {/* Cat character */}
        <div
          className={catAnimClass}
          style={{
            width: "200px",
            height: "200px",
            flexShrink: 0,
            ...getCatStyle(),
            transition: "filter 0.5s ease, transform 0.5s ease",
            animation: !typewriterDone
              ? "cat-talking 0.5s ease-in-out infinite"
              : undefined,
          }}
        >
          <img
            src="/assets/generated/pirate-captain-cat-transparent.dim_400x400.png"
            alt="Pirate Captain Cat"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Chat area */}
        <div
          style={{
            width: "100%",
            background: "rgba(5, 15, 30, 0.8)",
            backdropFilter: "blur(12px)",
            borderRadius: "24px",
            border: "1.5px solid rgba(0, 180, 180, 0.3)",
            padding: "1.25rem",
            boxShadow:
              "0 8px 32px rgba(0, 150, 150, 0.15), 0 2px 8px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            maxHeight: "340px",
            overflowY: "auto",
          }}
        >
          {/* Historical messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="fade-in-up"
              style={{
                display: "flex",
                justifyContent: msg.from === "user" ? "flex-end" : "flex-start",
              }}
            >
              {msg.from === "cat" ? (
                <div
                  style={{
                    background: "rgba(15, 37, 53, 0.95)",
                    border: "1.5px solid rgba(0, 180, 180, 0.4)",
                    borderRadius: "18px 18px 18px 4px",
                    padding: "0.6rem 1rem",
                    maxWidth: "88%",
                    color: "#A8D8EA",
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                    boxShadow: "0 2px 8px rgba(0,150,150,0.12)",
                  }}
                >
                  🏴‍☠️ {msg.text}
                </div>
              ) : (
                <div
                  style={{
                    background: "linear-gradient(135deg, #0D3B4F, #1A4A5E)",
                    borderRadius: "18px 18px 4px 18px",
                    padding: "0.6rem 1rem",
                    maxWidth: "80%",
                    color: "#A8D8EA",
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                    boxShadow: "0 2px 8px rgba(0,150,150,0.15)",
                  }}
                >
                  {msg.text}
                </div>
              )}
            </div>
          ))}

          {/* Current typewriter message */}
          {activeMessage && step !== 6 && (
            <div
              className="bubble-in"
              style={{
                display: "flex",
                justifyContent: "flex-start",
              }}
            >
              <div
                style={{
                  background: "rgba(15, 37, 53, 0.95)",
                  border: "1.5px solid rgba(0, 180, 180, 0.4)",
                  borderRadius: "18px 18px 18px 4px",
                  padding: "0.6rem 1rem",
                  maxWidth: "88%",
                  color: "#A8D8EA",
                  fontSize: "0.9rem",
                  lineHeight: 1.5,
                  boxShadow: "0 2px 8px rgba(0,150,150,0.12)",
                  minHeight: "2.2rem",
                }}
              >
                🏴‍☠️ {displayedText}
                {!typewriterDone && (
                  <span
                    style={{
                      display: "inline-block",
                      width: "2px",
                      height: "1em",
                      background: "#00C8C8",
                      marginLeft: "2px",
                      verticalAlign: "middle",
                      animation: "gentlePulse 0.8s ease-in-out infinite",
                    }}
                  />
                )}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        {showInput && (
          <div
            className="fade-in-up"
            style={{
              width: "100%",
              display: "flex",
              gap: "0.5rem",
            }}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendAnswer()}
              placeholder="Speak yer truth, matey... ⚓"
              style={{
                flex: 1,
                borderRadius: "999px",
                border: "1.5px solid rgba(0, 180, 180, 0.4)",
                padding: "0.65rem 1.2rem",
                fontSize: "0.9rem",
                background: "rgba(10, 30, 50, 0.9)",
                color: "#A8D8EA",
                outline: "none",
                boxShadow: "0 2px 8px rgba(0,150,150,0.12)",
                fontFamily: "inherit",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#00C8C8";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(0,200,200,0.2)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(0, 180, 180, 0.4)";
                e.currentTarget.style.boxShadow =
                  "0 2px 8px rgba(0,150,150,0.12)";
              }}
            />
            <button
              type="button"
              onClick={handleSendAnswer}
              disabled={!inputValue.trim()}
              style={{
                borderRadius: "999px",
                padding: "0.65rem 1.2rem",
                background: "linear-gradient(135deg, #0E7C7B, #0A9396)",
                color: "white",
                border: "none",
                cursor: inputValue.trim() ? "pointer" : "not-allowed",
                fontSize: "0.9rem",
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(0,150,150,0.35)",
                transition: "all 0.2s ease",
                opacity: inputValue.trim() ? 1 : 0.6,
                whiteSpace: "nowrap",
              }}
            >
              Send →
            </button>
          </div>
        )}

        {/* Yes / Maybe buttons */}
        {showYesNo && (
          <div
            className="fade-in-up"
            style={{
              display: "flex",
              gap: "0.75rem",
              width: "100%",
              justifyContent: "center",
            }}
          >
            <button
              type="button"
              onClick={handleYes}
              style={{
                flex: 1,
                maxWidth: "240px",
                borderRadius: "999px",
                padding: "0.7rem 1.5rem",
                background: "linear-gradient(135deg, #0E7C7B, #0A9396)",
                color: "white",
                border: "none",
                cursor: "pointer",
                fontSize: "0.95rem",
                fontWeight: 700,
                boxShadow: "0 4px 16px rgba(0,150,150,0.4)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(0,150,150,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 4px 16px rgba(0,150,150,0.4)";
              }}
            >
              ⚓ Aye, I swear it!
            </button>
            <button
              type="button"
              onClick={handleMaybe}
              style={{
                flex: 1,
                maxWidth: "200px",
                borderRadius: "999px",
                padding: "0.7rem 1.5rem",
                background: "rgba(15, 37, 53, 0.9)",
                color: "#7ECFD4",
                border: "1.5px solid rgba(0, 180, 180, 0.35)",
                cursor: "pointer",
                fontSize: "0.9rem",
                fontWeight: 600,
                boxShadow: "0 2px 8px rgba(0,150,150,0.15)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(20, 50, 70, 0.9)";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(15, 37, 53, 0.9)";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              🏴‍☠️ Mayhaps... arr
            </button>
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div
        style={{
          position: "absolute",
          bottom: "1.25rem",
          fontSize: "0.75rem",
          color: "#00C8C8",
          opacity: 0.6,
          letterSpacing: "0.05em",
        }}
      >
        ✦ None shall pass without the Captain&apos;s blessing ✦
      </div>
    </div>
  );
}
