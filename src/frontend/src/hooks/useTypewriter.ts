import { useEffect, useRef, useState } from "react";

export function useTypewriter(
  text: string,
  speed = 40,
  onComplete?: () => void,
) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setDisplayedText("");
    setIsDone(false);

    if (!text) {
      setIsDone(true);
      onCompleteRef.current?.();
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      index++;
      setDisplayedText(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
        setIsDone(true);
        onCompleteRef.current?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return { displayedText, isDone };
}
