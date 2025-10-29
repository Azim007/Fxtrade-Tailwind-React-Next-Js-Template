
import Layout from "@/src/components/layout/Layout";
import Testimonial from "@/src/components/sections/home1/Testimonial";
import Working from "@/src/components/sections/home1/Working";
import Feature from "@/src/components/sections/home2/Feature";
import Trade from "@/src/components/sections/InnerPage/Trade";
import Image from "next/image";
import Link from "next/link";
export default function About_Page() {

    return (
        <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="About FXTrade">
            <Feature/>
            <section className="about-section relative sm:pt-[115px] pt-[65px] sm:pb-[120px] pb-[70px]">
                <div className="absolute sm:block hidden left-[115px] top-[115px] w-[416px] h-[342px] bg-no-repeat" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px] wow fadeInUp">
                    <div className="grid md:gap-[60px] md:grid-cols-2 items-end">
                        <div className="image-column title-column md:mb-0 mb-10 md:mr-[60px] mr-0">
                            <div className="sec-title mb-12">
                                <div className="sub-title relative pb-9 mb-6">
                                    <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                                    <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                                    <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                                </div>
                                <h2 className="sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">Global Trusted & Stable Trading Broker</h2>
                            </div>
                            <div className="image-box relative">
                                <figure className="image rounded-[30px]"><Image src="/assets/images/resource/about-1.jpg" className="w-full rounded-[30px]" alt="Image" width={550} height={681} priority /></figure>
                                <figure className="image-2 relative sm:absolute sm:bottom-20 md:right-[-52px] right-0 max-w-[213px] mx-auto sm:mt-0 mt-10 rounded-[20px] shadow-[4px_8px_25px_-2px_rgba(0,0,0,0.1)]"><Image src="/assets/images/resource/about-2.jpg" className="w-full rounded-[20px] min-w-[213px]" alt="Image" width={213} height={242} priority /></figure>
                            </div>
                        </div>

                        <div className="content-column">
                            <p className="max-w-[480px] mb-[70px]">We provide a secure, transparent, and intuitive platform that empowers traders of all levels to make informed decisions in real-time seeking opportunities.</p>

                            <div className="sm:flex items-end border-b border-[#D1D7DD] dark:border-[rgba(255,255,255,0.2)] sm:gap-[50px] mb-16">
                                <div className="sm:max-w-[320px] max-w-full sm:mb-0 sm:pb-13 pb-8">
                                    <div className="icon-box text-[66px] leading-[70px] text-blue-500 mb-10"><i className="icon-12"></i></div>
                                    <h3 className="text-[22px] mb-[18px] leading-[26px] font-semibold"><Link href="/" className="text-title-color hover:text-yellow-500  dark:text-white">trade with Confidence</Link></h3>
                                    <p>Stay connected to the markets 24/7 with real-time alerts, seamless trading, and portfolio tracking on the go.</p>
                                </div>
                                <div className="experience-box pt-14 sm:pl-[55px] sm:border-l sm:border-[#D1D7DD] sm:pb-13 pb-8 dark:border-[rgba(255,255,255,0.2)]">
                                    <h1 className="text-[135px] mb-5 leading-[100px] font-bold text-yellow-500">8+</h1>
                                    <h4 className="text-[20px] dark:text-white leading-[30px] font-medium text-title-color">Years of Experience</h4>
                                </div>
                            </div>

                            <div className="sm:flex items-center sm:gap-[30px] mb-15 max-w-[555px]">
                                <ul className="block sm:mb-0 mb-6">
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Commission-Free</span></li>
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Risk Management</span></li>
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Market Insights</span></li>
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>24Hrs Trade Support</span></li>
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Secure & Authentic</span></li>
                                </ul>
                                <div className="relative">
                                    <div className="shape absolute top-16 right-[-75px] w-[45px] h-[84px] bg-no-repeat animate-pulse" style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}></div>
                                    <figure className="rounded-[20px]"><Image src="/assets/images/resource/about-3.jpg" className="w-full rounded-[20px] min-w-[247px]" alt="Image" width={247} height={207} priority /></figure>
                                </div>
                            </div>

                            <div className="btn-box">
                                <Link href="/" className="relative inline-block rounded-4xl bg-yellow-500 hover:bg-blue-600 text-center text-[19px] font-medium text-slate-900 leading-7 pt-4 pb-4 pl-11 pr-11  hover:text-white">Learn More</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="elative sm:pb-[115px] pb-10">
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <div className="grid lg:grid-cols-4 sm:gap-[30px] sm:grid-cols-2 wow fadeInUp">
                        <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                            <Link href="/index-2"><Image src="/assets/images/clients/clients-1.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                        </div>
                        <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                            <Link href="/index-2"><Image src="/assets/images/clients/clients-2.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                        </div>
                        <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                            <Link href="/index-2"><Image src="/assets/images/clients/clients-3.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                        </div>
                        <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                            <Link href="/index-2"><Image src="/assets/images/clients/clients-4.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                        </div>
                    </div>
                </div>
            </section>
            <Working/>
            <section className="sm:pt-[115px] pt-[65px] sm:pb-[60px] pb-2.5">
                <div className="max-w-[1470px] mx-auto pl-[15px] pr-[15px]">
                    <div className="sec-title text-center mb-14">
                        <div className="sub-title relative pb-9 mb-6">
                            <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                            <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                            <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                        </div>
                        <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">Our Team of Dedicated <br />forex traders</h2>
                    </div>

                    <div className="grid lg:grid-cols-4 sm:mb-[60px] mb-[30px] sm:gap-[60px] gap-[30px] sm:grid-cols-2">

                        <div className="team-block group relative text-center before:absolute before:content-[''] before:left-0 before:top-0 before:w-full before:h-full before:rounded-[30px] before:border before:border-[#D1D7DD] dark:before:border-[rgba(255,255,255,0.20)]">
                            <figure className="rounded-[30px] overflow-hidden"><Image src="/assets/images/team/team-1.jpg" className="w-full rounded-[30px] duration-500 group-hover:scale-110" alt="Image" width={316} height={353} priority /></figure>
                            <div className="relative pt-[35px] pb-[45px]">
                                <h3 className="mb-[9px] text-[24px] leading-[31px]"><Link href="/about" className="text-title-color dark:text-white hover:text-yellow-500">john smith</Link></h3>
                                <span className="relative block mb-10">Founder & Trader</span>
                                <ul className="social-links relative justify-center flex items-center gap-[8px] duration-500 group-hover:scale-0">
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-2"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-3"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-4"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-6"></i></Link></li>
                                </ul>
                                <div className="scale-0 group-hover:scale-100 absolute left-0 bottom-[36px] right-0 duration-500">
                                    <Link href="index.html" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                            </div>
                        </div>

                        <div className="team-block group relative text-center before:absolute before:content-[''] before:left-0 before:top-0 before:w-full before:h-full before:rounded-[30px] before:border before:border-[#D1D7DD] dark:before:border-[rgba(255,255,255,0.20)]">
                            <figure className="rounded-[30px] overflow-hidden"><Image src="/assets/images/team/team-2.jpg" className="w-full rounded-[30px] duration-500 group-hover:scale-110" alt="Image" width={316} height={353} priority /></figure>
                            <div className="relative pt-[35px] pb-[45px]">
                                <h3 className="mb-[9px] text-[24px] leading-[31px]"><Link href="/about" className="text-title-color dark:text-white hover:text-yellow-500">Alex Hudson</Link></h3>
                                <span className="relative block mb-10">Senior Official</span>
                                <ul className="social-links relative justify-center flex items-center gap-[8px] duration-500 group-hover:scale-0">
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-2"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-3"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-4"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-6"></i></Link></li>
                                </ul>
                                <div className="scale-0 group-hover:scale-100 absolute left-0 bottom-[36px] right-0 duration-500">
                                    <Link href="index.html" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                            </div>
                        </div>

                        <div className="team-block group relative text-center before:absolute before:content-[''] before:left-0 before:top-0 before:w-full before:h-full before:rounded-[30px] before:border before:border-[#D1D7DD] dark:before:border-[rgba(255,255,255,0.20)]">
                            <figure className="rounded-[30px] overflow-hidden"><Image src="/assets/images/team/team-3.jpg" className="w-full rounded-[30px] duration-500 group-hover:scale-110" alt="Image" width={316} height={353} priority /></figure>
                            <div className="relative pt-[35px] pb-[45px]">
                                <h3 className="mb-[9px] text-[24px] leading-[31px]"><Link href="/about" className="text-title-color dark:text-white hover:text-yellow-500">Jennifer Capps</Link></h3>
                                <span className="relative block mb-10">Expert Trader</span>
                                <ul className="social-links relative justify-center flex items-center gap-[8px] duration-500 group-hover:scale-0">
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-2"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-3"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-4"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-6"></i></Link></li>
                                </ul>
                                <div className="scale-0 group-hover:scale-100 absolute left-0 bottom-[36px] right-0 duration-500">
                                    <Link href="index.html" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                            </div>
                        </div>

                        <div className="team-block group relative text-center before:absolute before:content-[''] before:left-0 before:top-0 before:w-full before:h-full before:rounded-[30px] before:border before:border-[#D1D7DD] dark:before:border-[rgba(255,255,255,0.20)]">
                            <figure className="rounded-[30px] overflow-hidden"><Image src="/assets/images/team/team-4.jpg" className="w-full rounded-[30px] duration-500 group-hover:scale-110" alt="Image" width={316} height={353} priority /></figure>
                            <div className="relative pt-[35px] pb-[45px]">
                                <h3 className="mb-[9px] text-[24px] leading-[31px]"><Link href="/about" className="text-title-color dark:text-white hover:text-yellow-500">Michael Root</Link></h3>
                                <span className="relative block mb-10">Expert Trader</span>
                                <ul className="social-links relative justify-center flex items-center gap-[8px] duration-500 group-hover:scale-0">
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-2"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-3"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-4"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-6"></i></Link></li>
                                </ul>
                                <div className="scale-0 group-hover:scale-100 absolute left-0 bottom-[36px] right-0 duration-500">
                                    <Link href="index.html" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 sm:gap-[60px] gap-[30px] sm:grid-cols-2 max-w-[1070px] mx-auto">

                        <div className="team-block group relative text-center before:absolute before:content-[''] before:left-0 before:top-0 before:w-full before:h-full before:rounded-[30px] before:border before:border-[#D1D7DD] dark:before:border-[rgba(255,255,255,0.20)]">
                            <figure className="rounded-[30px] overflow-hidden"><Image src="/assets/images/team/team-5.jpg" className="w-full rounded-[30px] duration-500 group-hover:scale-110" alt="Image" width={316} height={353} priority /></figure>
                            <div className="relative pt-[35px] pb-[45px]">
                                <h3 className="mb-[9px] text-[24px] leading-[31px]"><Link href="/about" className="text-title-color dark:text-white hover:text-yellow-500">Karen Sharkey</Link></h3>
                                <span className="relative block mb-10">Junior Trader</span>
                                <ul className="social-links relative justify-center flex items-center gap-[8px] duration-500 group-hover:scale-0">
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-2"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-3"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-4"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-6"></i></Link></li>
                                </ul>
                                <div className="scale-0 group-hover:scale-100 absolute left-0 bottom-[36px] right-0 duration-500">
                                    <Link href="index.html" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                            </div>
                        </div>

                        <div className="team-block group relative text-center before:absolute before:content-[''] before:left-0 before:top-0 before:w-full before:h-full before:rounded-[30px] before:border before:border-[#D1D7DD] dark:before:border-[rgba(255,255,255,0.20)]">
                            <figure className="rounded-[30px] overflow-hidden"><Image src="/assets/images/team/team-6.jpg" className="w-full rounded-[30px] duration-500 group-hover:scale-110" alt="Image" width={316} height={353} priority /></figure>
                            <div className="relative pt-[35px] pb-[45px]">
                                <h3 className="mb-[9px] text-[24px] leading-[31px]"><Link href="/about" className="text-title-color dark:text-white hover:text-yellow-500">Eric B. Parker</Link></h3>
                                <span className="relative block mb-10">Junior Trader</span>
                                <ul className="social-links relative justify-center flex items-center gap-[8px] duration-500 group-hover:scale-0">
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-2"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-yellow-500"><i className="icon-3"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-4"></i></Link></li>
                                    <li><Link href="index.html" className="relative text-[16px] inline-block w-[34px] h-[34px] leading-[34px] text-center rounded text-title-color bg-[#ECF2FB] transition-all hover:bg-[#FEBD58]"><i className="icon-6"></i></Link></li>
                                </ul>
                                <div className="scale-0 group-hover:scale-100 absolute left-0 bottom-[36px] right-0 duration-500">
                                    <Link href="index.html" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                            </div>
                        </div>
                        
                        <div className="relative rounded-[30px] overflow-hidden pt-[177px] pr-[30px] pb-[45px] pl-9">
                            <div className="absolute left-0 top-0 w-full h-full bg-cover bg-no-repeat bg-center before:absolute before:content-[''] before:left-0 before:top-0 before:w-full before:h-full before:bg-black before:opacity-70" style={{ backgroundImage: "url(/assets/images/resource/ads-1.jpg)" }}></div>
                            <div className="relative">
                                <div className="mb-8 relative"><Image src="/assets/images/icons/icon-2.png" alt="Image" width={93} height={105} priority /></div>
                                <h3 className="text-[28px] leading-9 text-white mb-5 capitalize">Get a free trading account</h3>
                                <h3 className="text-[24px] leading-[31px] text-white mb-[30px] capitalize">Join our team</h3>
                                <Link href="/about" className="theme-btn">Apply Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Trade/>
            <Testimonial/>
        </Layout>
    )
}
