"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, Menu, X } from "lucide-react";
import { nav } from "@/lib/studio";
import { Brand } from "./brand";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 45);
    const resize = () => {
      if (window.innerWidth >= 1080) setOpen(false);
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <header
      className={"header" + (solid ? " solid" : "") + (open ? " opened" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="header-bar">
        <Brand />
        <button
          type="button"
          className="menu-toggle"
          aria-controls="main-nav"
          aria-expanded={open}
          ref={trigger}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main">
          {nav.slice(0, -1).map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/book" className="nav-book" aria-current={path === "/book" ? "page" : undefined}>
          <CalendarDays size={16} /> Book Now
        </Link>
      </div>
      {open && (
        <button
          type="button"
          className="menu-shade"
          tabIndex={-1}
          aria-label="Dismiss menu"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
