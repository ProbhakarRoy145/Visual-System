"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Boxes, Command, Search, Workflow } from "lucide-react";

const NAV_LINKS = [
  { href: "/courses/system-design", label: "System Design", icon: BookOpen },
  { href: "/courses/ai-ml", label: "AI / ML", icon: Boxes },
  { href: "/playground", label: "Playground", icon: Workflow },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="SystemsLab home">
        <span className="brand-mark">
          <Command size={18} />
        </span>
        <span>
          Systems<span>Lab</span>
        </span>
      </Link>

      <nav aria-label="Main navigation">
        {NAV_LINKS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={pathname.startsWith(href) ? "active" : undefined}
          >
            <Icon size={16} /> {label}
          </Link>
        ))}
      </nav>

      <button className="search-button" type="button" aria-label="Search lessons">
        <Search size={17} />
        <span>Search lessons</span>
        <kbd>Ctrl K</kbd>
      </button>
    </header>
  );
}
