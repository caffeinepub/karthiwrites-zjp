import { useEffect, useState } from "react";
import CatVerification from "./components/CatVerification";
import MainSite from "./components/MainSite";

export default function App() {
  const [verified, setVerified] = useState<boolean | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("catVerified");
    setVerified(stored === "true");
  }, []);

  // Show nothing while checking localStorage (avoid flash)
  if (verified === null) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "#0D0D1A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      />
    );
  }

  if (!verified) {
    return <CatVerification onVerified={() => setVerified(true)} />;
  }

  return (
    <MainSite
      onResetGate={() => {
        localStorage.removeItem("catVerified");
        setVerified(false);
      }}
    />
  );
}
