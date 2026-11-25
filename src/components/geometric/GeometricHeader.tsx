"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import type { SiteSettings } from "@/lib/content/types";
import styles from "./GeometricHeader.module.css";

export function GeometricBrand({
  name = "Darwin动漫社",
  inverted = false,
}: {
  name?: string;
  inverted?: boolean;
}) {
  return (
    <span className={`${styles.brand} ${inverted ? styles.brandInverted : ""}`}>
      <span className={styles.brandMark} aria-hidden="true">
        <svg viewBox="0 0 42 42" fill="none">
          <rect
            x="1.5"
            y="1.5"
            width="39"
            height="39"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.34"
          />
          <path
            d="M0 21H5M37 21H42M21 0V5M21 37V42"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.48"
          />
          <path
            d="M10 31V11h8.5c12.5 0 12.5 20 0 20H10Z"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <path
            d="M18 31 27.5 11l6.5 20M21 24h10.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            className={styles.brandSquare}
            x="8.5"
            y="9.5"
            width="4.5"
            height="4.5"
            fill="var(--geo-vermilion)"
          />
        </svg>
      </span>
      <span className={styles.brandText}>
        <strong>
          DARWIN<span className={styles.brandAccent}>.</span>
        </strong>
        <small>
          {name === "Darwin动漫社" ? "科学 · 人文 · ACGN" : name}
        </small>
      </span>
    </span>
  );
}

export function GeometricHeader({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const isDarkSurface = path === "/" || path.startsWith("/posts/");

  return (
    <header
      className={`${styles.header} ${isDarkSurface ? styles.dark : styles.light}`}
    >
      <div className={`container ${styles.inner}`}>
        <Link
          href="/"
          aria-label={`${settings.name}首页`}
          onClick={() => setOpen(false)}
          className={styles.brandLink}
        >
          <GeometricBrand name={settings.name} inverted={isDarkSurface} />
        </Link>

        <nav
          aria-label="主导航"
          className={`${styles.nav} ${open ? styles.navOpen : ""}`}
        >
          {settings.navigation
            .filter((n) => n.visible)
            .sort((a, b) => a.order - b.order)
            .map((n) => {
              const active =
                n.href === "/" ? path === "/" : path.startsWith(n.href);
              return (
                <Link
                  key={n.id}
                  href={n.href}
                  className={active ? styles.navActive : ""}
                  onClick={() => setOpen(false)}
                >
                  <span>{n.label}</span>
                </Link>
              );
            })}
        </nav>

        <div className={styles.actions}>
          <Link
            className={styles.iconButton}
            href="/search"
            aria-label="搜索文章"
            onClick={() => setOpen(false)}
          >
            <Search size={18} strokeWidth={1.75} />
          </Link>
          <span className={styles.divider} aria-hidden="true" />
          <Link className={styles.editorLink} href="/admin">
            <span>创作后台</span>
            <ArrowUpRight size={14} strokeWidth={2} />
          </Link>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  );
}
