
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type MobileMenuProps = {
  isSidebar: boolean;
  handleMobileMenu: () => void;
};

export default function MobileMenu({ handleMobileMenu }: MobileMenuProps) {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const toggleDropdown = (key: number) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };

  return (
    <>
      {/* Mobile Menu */}
      <div className="mobile-menu [.mobile-menu-visible_&]:opacity-100 [.mobile-menu-visible_&]:visible fixed right-0 top-0 w-2xs pr-[30px] max-w-full h-full opacity-0 invisible z-[999999] duration-700" data-lenis-prevent="true">
        <div className="menu-backdrop fixed left-0 top-0 w-full pr-[30px] max-w-full h-full z-10 bg-black duration-700 transition-all [.mobile-menu-visible_&]:opacity-70 [.mobile-menu-visible_&]:visible [.mobile-menu-visible_&]:right-full [.mobile-menu-visible_&]:ease-out" onClick={handleMobileMenu} />
        <div className="close-btn absolute top-7 right-7 z-[99] text-white cursor-pointer" onClick={handleMobileMenu}>
          <Image src="/assets/images/icons/icon-1.png" alt="Image" width={15} height={15} priority />
        </div>
        <nav className="menu-box absolute pt-7 left-0 top-0 w-full h-full max-h-full overflow-y-auto bg-theme-dark z-50 opacity-0 invisible duration-700 transition-all ease-in-out translate-x-full [.mobile-menu-visible_&]:opacity-100 [.mobile-menu-visible_&]:visible [.mobile-menu-visible_&]:translate-x-0">
          <div className="nav-logo relative pt-12 pb-12 pl-7 pr-7">
            <Link href="/"><Image src="/assets/images/logo-2.png" alt="Logo Image" width={179} height={37} priority /></Link>
          </div>

          <div className="menu-inner">
            <ul className="navigation relative block w-full border-b border-[rgba(255,255,255,0.1)]">

              {/* Home */}
              <li className={`dropdown relative block border-t border-[rgba(255,255,255,0.1)] ${activeDropdown === 1 ? "current" : ""}`}>
                <Link href="/#" className="relative current block text-base leading-7 text-white [&.current]:text-yellow-500 font-medium capitalize pt-2.5 pb-2.5 pl-6 pr-6  ease-in before:absolute before:left-0 before:top-0 before:w-1 before:bg-white [&.current]:before:bg-yellow-500 before: before:ease-linear before:h-0 [&.current]:before:h-full before:content-['']">Home</Link>

                <ul className="hidden" style={{ display: activeDropdown === 1 ? "block" : "none" }}>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>Home Page 01</Link></li>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/index-2" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>Home Page 02</Link></li>
                </ul>

                <div className={`dropdown-btn absolute right-1.5 top-2 w-8 h-8 leading-11 text-center bg-[rgba(255,255,255,0.10)] rounded-[2px] text-white text-2xl duration-500 ease-linear cursor-pointer [&.open]:rotate-180 ${activeDropdown === 1 ? "open" : ""}`} onClick={() => toggleDropdown(1)}>
                  ^
                </div>
              </li>

              {/* About */}
              <li className={`dropdown relative block border-t border-[rgba(255,255,255,0.1)] ${activeDropdown === 2 ? "current" : ""}`}>
                <Link href="/#" className="relative block text-base leading-7 text-white [&.current]:text-yellow-500 font-medium capitalize pt-2.5 pb-2.5 pl-6 pr-6  ease-in before:absolute before:left-0 before:top-0 before:w-1 before:bg-white [&.current]:before:bg-yellow-500 before: before:ease-linear before:h-0 [&.current]:before:h-full before:content-['']">About</Link>

                <ul className="hidden" style={{ display: activeDropdown === 2 ? "block" : "none" }}>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/about" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>About Us</Link></li>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/error" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>404</Link></li>
                </ul>

                <div className={`dropdown-btn absolute right-1.5 top-2 w-8 h-8 leading-11 text-center bg-[rgba(255,255,255,0.10)] rounded-[2px] text-white text-2xl duration-500 ease-linear cursor-pointer [&.open]:rotate-180 ${activeDropdown === 2 ? "open" : ""}`} onClick={() => toggleDropdown(2)}>
                  ^
                </div>
              </li>

              {/* Trading */}
              <li className={`dropdown relative block border-t border-[rgba(255,255,255,0.1)] ${activeDropdown === 3 ? "current" : ""}`}>
                <Link href="/#" className="relative block text-base leading-7 text-white [&.current]:text-yellow-500 font-medium capitalize pt-2.5 pb-2.5 pl-6 pr-6  ease-in before:absolute before:left-0 before:top-0 before:w-1 before:bg-white [&.current]:before:bg-yellow-500 before: before:ease-linear before:h-0 [&.current]:before:h-full before:content-['']">Trading</Link>

                <ul className="hidden" style={{ display: activeDropdown === 3 ? "block" : "none" }}>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/trade" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>Markets</Link></li>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/trade-details" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>Markets Details</Link></li>
                </ul>

                <div className={`dropdown-btn absolute right-1.5 top-2 w-8 h-8 leading-11 text-center bg-[rgba(255,255,255,0.10)] rounded-[2px] text-white text-2xl duration-500 ease-linear cursor-pointer [&.open]:rotate-180 ${activeDropdown === 3 ? "open" : ""}`} onClick={() => toggleDropdown(3)}>
                  ^
                </div>
              </li>

              {/* Blog */}
              <li className={`dropdown relative block border-t border-[rgba(255,255,255,0.1)] ${activeDropdown === 4 ? "current" : ""}`}>
                <Link href="/#" className="relative block text-base leading-7 text-white [&.current]:text-yellow-500 font-medium capitalize pt-2.5 pb-2.5 pl-6 pr-6  ease-in before:absolute before:left-0 before:top-0 before:w-1 before:bg-white [&.current]:before:bg-yellow-500 before: before:ease-linear before:h-0 [&.current]:before:h-full before:content-['']">Blog</Link>

                <ul className="hidden" style={{ display: activeDropdown === 4 ? "block" : "none" }}>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/blog" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>Blog Grid</Link></li>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/blog-2" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>Blog Lists</Link></li>
                  <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/blog-details" className="relative block text-base leading-6 p-2.5 pb-2.5 pl-6 pr-6 ml-5 text-white" onClick={handleMobileMenu}>Blog Details</Link></li>
                </ul>

                <div className={`dropdown-btn absolute right-1.5 top-2 w-8 h-8 leading-11 text-center bg-[rgba(255,255,255,0.10)] rounded-[2px] text-white text-2xl duration-500 ease-linear cursor-pointer [&.open]:rotate-180 ${activeDropdown === 4 ? "open" : ""}`} onClick={() => toggleDropdown(4)}>
                  ^
                </div>
              </li>

              <li className="relative block border-t border-[rgba(255,255,255,0.1)]"><Link href="/contact" className="relative block text-base leading-7 text-white [&.current]:text-yellow-500 font-medium capitalize pt-2.5 pb-2.5 pl-6 pr-6 ease-in" onClick={handleMobileMenu}>Contact</Link></li>
            </ul>
          </div>

          <div className="contact-info relative pt-28 pb-7 pl-7 pr-7">
              <h4 className="text-[20px] leading-7 font-bold text-white mb-5">Contact Info</h4>
              <ul>
                  <li className="mb-1 block text-white opacity-80">Chicago 12, Melborne City, USA</li>
                  <li className="mb-1 block"><Link href="tel:+8801682648101" className="inline-block text-white opacity-80 hover:text-yellow-500 ">+88 01682648101</Link></li>
                  <li className="block"><Link href="mailto:info@example.com" className="inline-block text-white opacity-80 hover:text-yellow-500 ">info@example.com</Link></li>
              </ul>
          </div>
          <div className="social-links pl-7 pr-7 pb-7">
              <ul className="flex items-center gap-4">
                  <li><Link href="i/" className="relative inline-block text-[18px] text-white  hover:text-yellow-500"><i className="icon-2"></i></Link></li>
                  <li><Link href="i/" className="relative inline-block text-[18px] text-white  hover:text-yellow-500"><i className="icon-3"></i></Link></li>
                  <li><Link href="i/" className="relative inline-block text-[18px] text-white  hover:text-yellow-500"><i className="icon-4"></i></Link></li>
                  <li><Link href="i/" className="relative inline-block text-[18px] text-white  hover:text-yellow-500"><i className="icon-5"></i></Link></li>
                  <li><Link href="i/" className="relative inline-block text-[18px] text-white  hover:text-yellow-500"><i className="icon-6"></i></Link></li>
              </ul>
          </div>

        </nav>
      </div>

      {/* Overlay */}
      <div
        className="nav-overlay"
      />
    </>
  );
}
