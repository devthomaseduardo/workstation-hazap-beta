import { useEffect, useMemo, useRef, useState } from "react";

export interface TextTypeProps {
  text?: string[];
  texts?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  showCursor?: boolean;
  cursorCharacter?: string;
  cursorBlinkDuration?: number;
  variableSpeedEnabled?: boolean;
  variableSpeedMin?: number;
  variableSpeedMax?: number;
  className?: string;
  loop?: boolean;
}

function clampInt(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, Math.floor(value)));
}

function randInt(min: number, max: number) {
  const a = Math.min(min, max);
  const b = Math.max(min, max);
  return Math.floor(a + Math.random() * (b - a + 1));
}

const TextType = ({
  text,
  texts,
  typingSpeed = 75,
  deletingSpeed = 50,
  pauseDuration = 1500,
  showCursor = true,
  cursorCharacter = "_",
  cursorBlinkDuration = 0.5,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
  className,
  loop = true,
}: TextTypeProps) => {
  const items = useMemo(() => {
    const list = (texts?.length ? texts : text) ?? [];
    return list.filter(Boolean);
  }, [text, texts]);

  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!items.length) return;

    const current = items[index % items.length] ?? "";
    const doneTyping = !isDeleting && value === current;
    const doneDeleting = isDeleting && value.length === 0;

    const baseDelay = isDeleting ? deletingSpeed : typingSpeed;
    const delay = variableSpeedEnabled
      ? clampInt(randInt(variableSpeedMin, variableSpeedMax), 15, 1000)
      : clampInt(baseDelay, 15, 1000);

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);

    if (doneTyping) {
      if (!loop && index === items.length - 1) return;
      timeoutRef.current = window.setTimeout(() => setIsDeleting(true), clampInt(pauseDuration, 0, 20000));
      return;
    }

    if (doneDeleting) {
      setIsDeleting(false);
      setIndex((i) => (i + 1) % items.length);
      return;
    }

    timeoutRef.current = window.setTimeout(() => {
      const next = isDeleting ? current.slice(0, Math.max(0, value.length - 1)) : current.slice(0, value.length + 1);
      setValue(next);
    }, delay);

    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [
    items,
    index,
    value,
    isDeleting,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    variableSpeedEnabled,
    variableSpeedMin,
    variableSpeedMax,
  ]);

  return (
    <span className={className}>
      {value}
      {showCursor && (
        <span
          aria-hidden
          className="texttype-cursor"
          data-blink={`${cursorBlinkDuration}s`}
        >
          {cursorCharacter}
        </span>
      )}
      <style>{`
        @keyframes texttype-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .texttype-cursor {
          display: inline-block;
          margin-left: 2px;
          animation-name: texttype-blink;
          animation-timing-function: steps(1, end);
          animation-iteration-count: infinite;
          animation-duration: var(--blink, 0.5s);
        }
        .texttype-cursor[data-blink] {
          --blink: attr(data-blink);
        }
      `}</style>
    </span>
  );
};

export default TextType;
