import Link from "next/link";
import Image from "next/image";
import MobileMenu from "@/src/components/layout/MobileMenu";
import Menu from "@/src/components/layout/Menu";

// ✅ Define props type
type Header1Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
};

export default function Header1({ scroll, handleMobileMenu }: Header1Props) {
  return (
    <>
      {/* main header */}
      <header className={`main-header relative w-full z-99999 bg-white dark:bg-theme-dark ${scroll ? "fixed-header" : ""}`}>
        <div className="absolute left-0 top-0 w-full h-[calc(100%-30px)] md:block hidden bg-[length:100%_100%] bg-no-repeat" style={{ backgroundImage: "url(/assets/images/shape/shape-1.png)" }}></div>

        <div className="header-top relative w-full pt-4.5 pb-4.5 bg-theme-dark">
            <div className="max-w-[1660px] pl-[15px] pr-[15px] w-full mx-auto xl:flex md:flex block items-center justify-between text-center">
                <p className="text-white text-[15px] relative md:mb-0 mb-1.5">Trade with confidence - Start funding today!</p>
                <div className="right-column relative sm:flex block justify-center items-center xl:gap-[60px] md:xl:gap-[30px] gap-4">
                    <div className="support-box sm:mb-0 mb-2.5 relative flex items-center justify-center gap-[10px]">
                        <div className="icon-box text-white"><i className="icon-1"></i></div>
                        <Link href="/" className="text-white text-[15px] font-display hover:text-yellow-400 transition-all">Get Free Support</Link>
                    </div>
                    <ul className="social-links relative justify-center flex items-center gap-[8px]">
                        <li><Link href="/" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-[#ffffff] bg-[#2C3F6C] transition-all hover:bg-yellow-500"><i className="icon-2"></i></Link></li>
                        <li><Link href="/" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-[#ffffff] bg-[#2C3F6C] transition-all hover:bg-yellow-500"><i className="icon-3"></i></Link></li>
                        <li><Link href="/" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-[#ffffff] bg-[#2C3F6C] transition-all hover:bg-[#FEBD58]"><i className="icon-4"></i></Link></li>
                        <li><Link href="/" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-[#ffffff] bg-[#2C3F6C] transition-all hover:bg-[#FEBD58]"><i className="icon-5"></i></Link></li>
                    </ul>
                </div>
            </div>
        </div>

        <div className="header-lower relativew-full bg-white dark:bg-black">
            <div className="max-w-[1660px] xl:pl-[75px] xl:pr-[75px] md:pl-[30px] md:pr-[30px] pl-[15px] pr-[15px] w-full mx-auto">
                <div className="flex items-center justify-between">  
                    <figure className="logo-box block dark:hidden relative xl:pt-0 pt-[15px] xl:pb-0 pb-[15px]">
                        <Link href="/" className="relative inline-block"><Image src="/assets/images/logo.png" alt="Image" width={179} height={37} priority /></Link>
                    </figure>
                    <figure className="logo-box hidden dark:block relative xl:pt-0 pt-[15px] xl:pb-0 pb-[15px]">
                        <Link href="/" className="relative inline-block"><Image src="/assets/images/logo-2.png" alt="Image" width={179} height={37} priority /></Link>
                    </figure>
                    <div className="menu-area">
                        
                        <div className="mobile-nav-toggler relative md:hidden w-[50px] block p-[10px] h-[36px] cursor-pointer" onClick={handleMobileMenu}>
                            <span className="relative block h-0.5 w-[30px] mb-1.5 bg-slate-900"></span>
                            <span className="relative block h-0.5 w-[30px] mb-1.5 bg-slate-900"></span>
                            <span className="relative block h-0.5 w-[30px] mb-1.5 bg-slate-900"></span>
                        </div>
                        <nav className="main-menu navbar-expand-md navbar-light hidden md:block">
                            <div className="navbar-collapse show clearfix">
                                <Menu/>
                            </div>
                        </nav>
                    </div>
                    <div className="menu-right-content relative xl:pt-0 pt-[15px] xl:pb-0 pb-[15px] sm:block hidden">
                        <div className="btn-box"><Link href="/" className="relative inline-block rounded-4xl bg-yellow-500 hover:bg-blue-600 text-center text-[19px] font-medium text-slate-900 leading-7 pt-4 pb-4 pl-11 pr-11  hover:text-white">Create Demo Account</Link></div>
                    </div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header fixed opacity-0 invisible left-0 top-0 w-full z-0 bg-white dark:bg-theme-dark dark:border-b dark:border-[rgba(255,255,255,0.1)] border-b border-[rgba(0,0,0,0.1)]  ease-in [.fixed-header_&]:opacity-100 [.fixed-header_&]:visible [.fixed-header_&]:z-[999] [.fixed-header_&]:animate-fadeInDown [.fixed-header_&]:duration-500 [.fixed-header_&]:ease-linear ${scroll ? "animated slideInDown" : ""}`}>
            <div className="max-w-[1660px] xl:pl-[75px] xl:pr-[75px] lg:pl-[30px] lg:pr-[30px] pl-[15px] pr-[15px] w-full mx-auto">
                <div className="flex items-center justify-between">
                    <figure className="logo-box block dark:hidden relative xl:pt-0 pt-[15px] xl:pb-0 pb-[15px]">
                        <Link href="/" className="relative inline-block"><Image src="/assets/images/logo.png" alt="Image" width={179} height={37} priority /></Link>
                    </figure>
                    <figure className="logo-box hidden dark:block relative xl:pt-0 pt-[15px] xl:pb-0 pb-[15px]">
                        <Link href="/" className="relative inline-block"><Image src="/assets/images/logo-2.png" alt="Image" width={179} height={37} priority /></Link>
                    </figure>
                    <div className="menu-area">
                        <div className="mobile-nav-toggler relative md:hidden w-[50px] block p-[10px] h-[36px] cursor-pointer" onClick={handleMobileMenu}>
                            <span className="relative block h-0.5 w-[30px] mb-1.5 bg-slate-900"></span>
                            <span className="relative block h-0.5 w-[30px] mb-1.5 bg-slate-900"></span>
                            <span className="relative block h-0.5 w-[30px] mb-1.5 bg-slate-900"></span>
                        </div>
                        <nav className="main-menu navbar-expand-md navbar-light hidden md:block">
                            <div className="navbar-collapse show clearfix">
                                <Menu/>
                            </div>
                        </nav>
                    </div>
                    <div className="menu-right-content relative xl:pt-0 pt-[10px] xl:pb-0 pb-[10px] sm:block hidden">
                        <div className="btn-box"><Link href="/" className="relative inline-block rounded-4xl bg-yellow-500 hover:bg-blue-600 text-center text-[19px] font-medium text-slate-900 leading-7 pt-4 pb-4 pl-11 pr-11  hover:text-white">Create Demo Account</Link></div>
                    </div>
                </div>
            </div>
        </div>

        {/* ✅ Fixed MobileMenu props */}
        <MobileMenu
          isSidebar={false}
          handleMobileMenu={handleMobileMenu}
        />
      </header>
    </>
  );
}
