"use client";

import React from "react";
import Link from "next/link";

interface BreadcrumbProps {
  breadcrumbTitle: string;
  breadcrumbTitleTwo?: string;   // Optional subtitle
  breadcrumbTitleThree?: string; // Optional middle breadcrumb
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  breadcrumbTitle
}) => {
  return (
      <section className="relative sm:pt-[116px] sm:pb-[116px] pt-20 pb-20 bg-theme-dark text-center">
            <div className="absolute left-0 top-0 w-full h-full bg-cover bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-16.png)" }}></div>
            <div className="absolute left-[60px] top-[-172px] animate-pulse w-[233px] h-[249px] bg-no-repeat" style={{ backgroundImage: "url(/assets/images/shape/shape-17.png)" }}></div>
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="relative">
                    <h1 className="sm:text-[64px] sm:leading-[77px] text-[40px] leading-12 text-white mb-5 font-semibold capitalize">{breadcrumbTitle}</h1>
                    <ul className="flex items-center justify-center gap-[15px] text-[15px] leading-[21px] text-white font-normal capitalize">
                        <li><Link href="/" className="text-white hover:text-yellow-500">Home</Link></li>
                        <li><span className="w-2 h-2 relative inline-block rounded-full bg-yellow-500"></span></li>
                        <li>{breadcrumbTitle}</li>
                    </ul>
                </div>
            </div>
        </section>
  );
};

export default Breadcrumb;
