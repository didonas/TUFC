"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FlipText } from "@/components/ui/FlipText";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./Navbar.module.css";

const CLUB_SUBMENU_HREFS = new Set([ROUTES.STORY, ROUTES.FOUNDING_TEAM, ROUTES.FAN_OWNED]);

function isRouteActive(pathname, href) {
  if (href === ROUTES.HOME) {
    return pathname === ROUTES.HOME;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar({ items = mainNavigation }) {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = useState(null);
  const [clubDropdownOpen, setClubDropdownOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const navRef = useRef(null);
  const clubDropdownRef = useRef(null);

  const mobileMenuOpen = openForPathname === pathname;

  const clubItems = items.filter((item) => CLUB_SUBMENU_HREFS.has(item.href));
  const primaryLinks = items.filter(
    (item) => !CLUB_SUBMENU_HREFS.has(item.href) && item.href !== ROUTES.JOIN,
  );
  const joinItem = items.find((item) => item.href === ROUTES.JOIN);
  const isClubActive = clubItems.some((item) => isRouteActive(pathname, item.href));

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (mobileMenuOpen) setOpenForPathname(null);
        if (clubDropdownOpen) setClubDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, clubDropdownOpen]);

  useEffect(() => {
    if (!mobileMenuOpen && !clubDropdownOpen) {
      return undefined;
    }

    const handleClickOutside = (event) => {
      if (
        mobileMenuOpen &&
        navRef.current &&
        event.target instanceof Node &&
        !navRef.current.contains(event.target)
      ) {
        setOpenForPathname(null);
      }
      if (
        clubDropdownOpen &&
        clubDropdownRef.current &&
        event.target instanceof Node &&
        !clubDropdownRef.current.contains(event.target)
      ) {
        setClubDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen, clubDropdownOpen]);

  const toggleMobileMenu = () => {
    setOpenForPathname((previous) => (previous === pathname ? null : pathname));
  };

  const closeMobileMenu = () => {
    setOpenForPathname(null);
    setClubDropdownOpen(false);
  };

  const navAnimation = prefersReducedMotion
    ? { initial: false, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: -16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
      };

  return (
    <header className={`${styles.navbarWrapper} hero-original-typography`} ref={navRef}>
      <motion.nav
        className={styles.island}
        data-site-nav-inner=""
        aria-label="Main navigation"
        {...navAnimation}
      >
        <Link
          href={ROUTES.HOME}
          onClick={closeMobileMenu}
          data-site-nav-logo=""
          className={styles.brandLogo}
          aria-label={`${siteConfig.name} Home`}
        >
          <Image
            src="/images/united-crest.png"
            alt=""
            width={28}
            height={36}
            className="mr-2.5 h-8 w-auto shrink-0 object-contain"
          />
          <span className={styles.brandName}>{siteConfig.name}</span>
        </Link>

        <div className={styles.rightGroup}>
          <ul className={`${styles.navList} ${styles.desktopNav}`}>
            <li
              ref={clubDropdownRef}
              className={`relative ${styles.navItem}`}
              onMouseLeave={() => setClubDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={clubDropdownOpen}
                aria-haspopup="menu"
                onClick={() => setClubDropdownOpen((prev) => !prev)}
                className={`${styles.navLink} gap-1 ${isClubActive ? styles.navLinkActive : ""}`.trim()}
              >
                <span>Club</span>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${clubDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {clubDropdownOpen ? (
                  <motion.div
                    role="menu"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full z-40 mt-2 w-56 rounded-[6px] bg-background p-2 shadow-[0_18px_40px_rgba(34,30,30,0.14)]"
                  >
                    {clubItems.map((subItem) => {
                      const subActive = isRouteActive(pathname, subItem.href);
                      return (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          role="menuitem"
                          onClick={() => setClubDropdownOpen(false)}
                          aria-current={subActive ? "page" : undefined}
                          className={`block rounded-[6px] px-3 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                            subActive
                              ? "bg-surface text-primary"
                              : "text-heading hover:bg-section hover:text-primary"
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      );
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>

            {primaryLinks.map((item) => {
              const active = isRouteActive(pathname, item.href);

              return (
                <li key={item.href} className={styles.navItem}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group ${styles.navLink} ${active ? styles.navLinkActive : ""}`.trim()}
                  >
                    <FlipText text={item.label} />
                  </Link>
                </li>
              );
            })}

            {joinItem ? (
              <li className={styles.navItem}>
                <Link
                  href={joinItem.href}
                  aria-current={isRouteActive(pathname, joinItem.href) ? "page" : undefined}
                  className="inline-flex items-center rounded-full bg-primary px-4 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Join Club
                </Link>
              </li>
            ) : null}
          </ul>

          <button
            type="button"
            className={styles.mobileMenuButton}
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-dropdown"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              id="mobile-nav-dropdown"
              className={`${styles.mobileDropdown} ${styles.mobileDropdownOpen}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              {items.map((item) => {
                const active = isRouteActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    aria-current={active ? "page" : undefined}
                    className={`group ${styles.mobileNavLink} ${active ? styles.mobileNavLinkActive : ""}`.trim()}
                  >
                    <FlipText text={item.label} />
                  </Link>
                );
              })}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
