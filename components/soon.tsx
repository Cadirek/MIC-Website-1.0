"use client";

import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Link } from "./link";

const EVENT = "mic:message";

/** Shows a short message at the bottom of the screen. */
export const showMessage = (text: string) => dispatchEvent(new CustomEvent(EVENT, { detail: text }));

/** A button whose page or link is not ready. Replace it with a normal link when it is. */
export function Soon({
  message,
  className,
  label,
  children,
}: {
  message: string;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" className={className} aria-label={label} onClick={() => showMessage(message)}>
      {children}
    </button>
  );
}

/** A link that also shows a message. */
export function MessageLink({ message, ...link }: ComponentProps<typeof Link> & { message: string }) {
  return <Link {...link} onClick={() => showMessage(message)} />;
}

/** The place where messages appear. Used once, in the layout. */
export function Messages() {
  const [message, setMessage] = useState({ text: "", on: false });
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (event: Event) => {
      setMessage({ text: (event as CustomEvent<string>).detail, on: true });
      clearTimeout(timer);
      timer = setTimeout(() => setMessage((now) => ({ ...now, on: false })), 3400);
    };
    addEventListener(EVENT, show);
    return () => {
      clearTimeout(timer);
      removeEventListener(EVENT, show);
    };
  }, []);
  return (
    <div id="toast" className={message.on ? "show" : undefined} role="status" aria-live="polite">
      {message.text}
    </div>
  );
}
