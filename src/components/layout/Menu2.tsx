"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Menu2() {
  const pathname = usePathname();

  // Active route helpers
  const isActive = (path: string) => pathname === path;
  const isDropdownActive = (paths: string[]) =>
    paths.some((path) => pathname.startsWith(path));

  return (
    <ul className="navigation sm:flex items-center">
      {/* Home */}
      <li className="dropdown md:inline-block relative group">
        <Link
          href="/"
          className={`md:pl-[22px] md:pr-[22px] md:pt-[37px] md:pb-[37px] sm:pl-2.5 sm:pr-2.5 relative md:inline-block text-slate-900 text-[19px] font-medium hover:text-yellow-500 [&.current]:text-yellow-500 dark:text-white capitalize ${
            isActive("/") ? "text-yellow-500" : ""
          }`}
        >
          Home
        </Link>

        <ul className="lg:absolute bg-white block lg:left-0 lg:pt-3.5 lg:pb-3.5 w-full lg:w-55 lg:opacity-0 lg:invisible lg:translate-y-10 z-10 mt-0 text-left  lg:group-hover:opacity-100 lg:group-hover:visible lg:group-hover:translate-y-0 max-lg:hidden shadow-[0_0_30px_0_rgba(0,0,0,0.1)] sub-menu duration-500 dark:bg-black">
          <li className="relative">
            <Link
              href="/"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              Home Page 01
            </Link>
          </li>

          <li className="relative">
            <Link
              href="/index-2"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              Home Page 02
            </Link>
          </li>
        </ul>
      </li>

      {/* About */}
      <li className="dropdown sm:inline-block relative group">
        <Link
          href="/about"
          className={`md:pl-[22px] md:pr-[22px] md:pt-[37px] md:pb-[37px] sm:pl-2.5 sm:pr-2.5 relative md:inline-block text-slate-900 text-[19px] font-medium hover:text-yellow-500 [&.current]:text-yellow-500 dark:text-white capitalize ${
            isDropdownActive(["/about"]) ? "text-yellow-500" : ""
          }`}
        >
          About
        </Link>

        <ul className="lg:absolute bg-white block lg:left-0 lg:pt-3.5 lg:pb-3.5 w-full lg:w-55 lg:opacity-0 lg:invisible lg:translate-y-10 z-10 mt-0 text-left dark:bg-black lg:group-hover:opacity-100 lg:group-hover:visible lg:group-hover:translate-y-0 max-lg:hidden shadow-[0_0_30px_0_rgba(0,0,0,0.1)] sub-menu duration-500">
          <li className="relative">
            <Link
              href="/about"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              About
            </Link>
          </li>

          <li className="relative">
            <Link
              href="/error"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              404
            </Link>
          </li>
        </ul>
      </li>

      {/* Trading */}
      <li className="dropdown lg:inline-block relative group">
        <Link
          href="/trade"
          className={`md:pl-[22px] md:pr-[22px] md:pt-[37px] md:pb-[37px] sm:pl-2.5 sm:pr-2.5 relative md:inline-block text-slate-900 text-[19px] font-medium hover:text-yellow-500 [&.current]:text-yellow-500 dark:text-white capitalize ${
            isDropdownActive(["/trade"]) ? "text-yellow-500" : ""
          }`}
        >
          Trading
        </Link>

        <ul className="lg:absolute bg-white block lg:left-0 lg:pt-3.5 lg:pb-3.5 w-full lg:w-55 lg:opacity-0 lg:invisible lg:translate-y-10 z-10 mt-0 text-left  lg:group-hover:opacity-100 lg:group-hover:visible lg:group-hover:translate-y-0 max-lg:hidden shadow-[0_0_30px_0_rgba(0,0,0,0.1)] sub-menu duration-500 dark:bg-black">
          <li className="relative">
            <Link
              href="/trade"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              Markets
            </Link>
          </li>

          <li className="relative">
            <Link
              href="/trade-details"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              Markets Details
            </Link>
          </li>
        </ul>
      </li>

      {/* Blog */}
      <li className="dropdown lg:inline-block relative group">
        <Link
          href="/blog"
          className={`md:pl-[22px] md:pr-[22px] md:pt-[37px] md:pb-[37px] sm:pl-2.5 sm:pr-2.5 relative md:inline-block text-slate-900 text-[19px] font-medium hover:text-yellow-500 [&.current]:text-yellow-500 dark:text-white capitalize ${
            isDropdownActive(["/blog"]) ? "text-yellow-500" : ""
          }`}
        >
          Blog
        </Link>

        <ul className="lg:absolute bg-white block lg:left-0 lg:pt-3.5 lg:pb-3.5 w-full lg:w-55 lg:opacity-0 lg:invisible lg:translate-y-10 z-10 mt-0 text-left dark:bg-black lg:group-hover:opacity-100 lg:group-hover:visible lg:group-hover:translate-y-0 max-lg:hidden shadow-[0_0_30px_0_rgba(0,0,0,0.1)] sub-menu duration-500">
          <li className="relative">
            <Link
              href="/blog"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              Blog Grid
            </Link>
          </li>

          <li className="relative">
            <Link
              href="/blog-list"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5  hover:text-yellow-500 dark:text-white"
            >
              Blog Lists
            </Link>
          </li>

          <li className="relative">
            <Link
              href="/blog-details"
              className="block relative capitalize text-slate-900 text-base font-medium py-1.25 lg:px-7.5 dark:text-white hover:text-yellow-500"
            >
              Blog Details
            </Link>
          </li>
        </ul>
      </li>

      {/* Contact */}
      <li className="lg:inline-block">
        <Link
          href="/contact"
          className={`md:pl-[22px] md:pr-[22px] md:pt-[37px] md:pb-[37px] sm:pl-2.5 sm:pr-2.5 relative md:inline-block text-slate-900 text-[19px] font-medium hover:text-yellow-500 [&.current]:text-yellow-500 dark:text-white capitalize ${
            isActive("/contact") ? "text-yellow-500" : ""
          }`}
        >
          Contact
        </Link>
      </li>
    </ul>
  );
}
