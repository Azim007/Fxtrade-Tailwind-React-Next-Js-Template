// ✅ SERVER COMPONENT (no "use client")

import React from "react";
import Header from "./Header";         // ✅ Client component (should have "use client" at top)
import Footer from "./Footer";         // ✅ Server component
import Breadcrumb from "./Breadcrumb"; // adjust the import path as needed

interface LayoutProps {
  children: React.ReactNode;
  headerStyle?: 1 | 2;  // Header variant
  footerStyle?: 1;      // Footer variant
  breadcrumbTitle?: string;
  breadcrumbTitleTwo?: string;
  breadcrumbTitleThree?: string;
}

export default function Layout({
  children,
  headerStyle = 1,
  footerStyle = 1,
  breadcrumbTitle,
}: LayoutProps) {
  const hasBreadcrumb =
    breadcrumbTitle;

  return (
    <div className="boxed_wrapper relative mx-auto w-full min-w-[300px] overflow-hidden" id="top">
      {/* ✅ Header (Client Component) */}
      <Header style={headerStyle} />

      {/* ✅ Breadcrumb (Single render with multiple props) */}
      {hasBreadcrumb && (
        <Breadcrumb
          breadcrumbTitle={breadcrumbTitle ?? ""}
        />
      )}

      {/* ✅ Main Page Content */}
      <main>{children}</main>

      {/* ✅ Footer (Server Component) */}
      <Footer style={footerStyle} />
    </div>
  );
}
