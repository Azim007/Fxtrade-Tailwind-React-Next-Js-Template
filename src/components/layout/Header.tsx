// components/layout/Header.tsx
'use client';

import { useState, useEffect, useCallback } from "react";
import BackToTop from "@/src/components/elements/BackToTop";
import DataBg from "@/src/components/elements/DataBg";

import Header1 from "./header/Header1";
import Header2 from "./header/Header2";

interface HeaderProps {
  /** Choose header style (1–4) */
  style?: 1 | 2;
}

export default function Header({ style = 1 }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenu, setMobileMenu] = useState(false);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Toggle mobile menu
  const handleMobileMenu = useCallback(() => {
    setMobileMenu((prev) => !prev);
    if (typeof document !== "undefined") {
      document.body.classList.toggle("mobile-menu-visible", !isMobileMenu);
    }
  }, [isMobileMenu]);

  const headerProps = {
    scroll: isScrolled,
    isMobileMenu,
    handleMobileMenu,
  };

  // Map header styles
  const headers = {
    1: <Header1 {...headerProps} />,
    2: <Header2 {...headerProps} />,
  } as const;

  return (
    <>
      {/* Background animation / image */}
      <DataBg />

      {/* Header variant */}
      {headers[style] ?? <Header1 {...headerProps} />}
      {/* Back to top button */}
      <BackToTop scroll={isScrolled} />
    </>
  );
}
