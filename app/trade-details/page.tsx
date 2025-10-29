
import Layout from "@/src/components/layout/Layout";
import Faq from "@/src/components/sections/InnerPage/Faq";

import Image from "next/image";
import Link from "next/link";
export default function Trade_Details_Page() {

    return (
        <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Markets Details">
            <section className="about-section relative sm:pt-[115px] pt-[65px] sm:pb-[110px] pb-[70px]">
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <div className="grid md:gap-[80px] md:grid-cols-2 items-end">

                        <div className="relative md:mb-0 mb-10">
                            <h2 className="sm:text-[50px] sm:leading-[63px] text-[36px] leading-11 mb-12 text-title-color dark:text-white capitalize">Your Gateway to the Global Currency Markets</h2>
                            <figure className="image rounded-[20px] mb-16"><Image src="/assets/images/resource/about-4.jpg" className="rounded-[20px] w-full" alt="Image" width={622} height={400} priority /></figure>
                            <div className="sm:pt-[7px] sm:pl-12 sm:pb-[11px] sm:border-l-4 sm:border-blue-600">
                                <h3 className="max-w-[460px] text-[22px] leading-[33px] text-title-color mb-8 dark:text-white">Unlock the power of online trading and experience the lightning-fast forex execution</h3>
                                <Link href="/trade-details" className="theme-btn">Get Started Now</Link>
                            </div>
                        </div>

                        <div className="relative sm:pb-[42px] pb-0">
                            <div className="relative pb-[46px] flow-root mb-[60px] border-b border-[#D1D7DD] dark:border-[rgba(255,255,255,0.15)]">
                                <ul className="sm:float-left sm:w-1/2">
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Market Insights</span></li>
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Commission-Free</span></li>
                                </ul>
                                <ul className="sm:float-left sm:w-1/2">
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>24Hrs Trade Support</span></li>
                                    <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Secure & Authentic</span></li>
                                </ul>
                            </div>
                            <h3 className="text-[22px] leading-[26px] capitalize text-title-color dark:text-white mb-4.5">trade with Confidence</h3>
                            <p className="dark:text-white mb-12 max-w-[480px]">Stay connected to the markets 24/7 with real-time alerts, seamless trading, and portfolio tracking on the go.</p>
                            <h3 className="text-[22px] leading-[26px] capitalize text-title-color dark:text-white mb-4.5">Real-Time Markets. Real-World Results</h3>
                            <p className="dark:text-white mb-12 max-w-[480px]">Stay connected to the markets 24/7 with real-time alerts, seamless trading, and portfolio tracking on the go.</p>
                            <h3 className="text-[22px] leading-[26px] capitalize text-title-color dark:text-white mb-4.5">Smarter Forex Trading</h3>
                            <p className="dark:text-white max-w-[480px]">Stay connected to the markets 24/7 with real-time alerts, seamless trading, and portfolio tracking on the go.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="relative sm:pb-[115px] pb-10">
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
            
            <section className="sm:pt-[115px] pt-[65px] sm:pb-[115px] pb-[65px] relative">
                <div className="absolute dark:opacity-20 left-0 top-0 w-full h-full bg-no-repeat bg-center bg-cover z-[-1]" style={{ backgroundImage: "url(/assets/images/shape/shape-21.png)" }}></div>
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <div className="sec-title text-center wow fadeInUp mb-14">
                        <div className="sub-title relative pb-9 mb-6">
                            <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                            <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                            <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                        </div>
                        <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">Top currency exchange rates</h2>
                    </div>

                    <div className="bg-white wow fadeInUp shadow-[0px_4px_45px_0px_rgba(0,0,0,0.05)] rounded-[20px] dark:bg-black overflow-x-auto w-full">
                        <table className="trading-table min-w-[1280px] w-full table-auto">
                            <thead>
                                <tr className="items-center justify-between border-b border-[#D9D9D9] capitalize table-row">
                                    <td className="pt-7 pb-[15px] pl-[50px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Name</span></td>
                                    <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Sell</span></td>
                                    <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">buy</span></td>
                                    <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Spread</span></td>
                                    <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Action</span></td>
                                    <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold"></span></td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="table-row">
                                    <td className="pt-[25px] pb-[25px] pl-[50px]">
                                        <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">EUR-USD</li></ul>
                                    </td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.229778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">0.229778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                    <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                    <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                                </tr>

                                <tr className="table-row bg-[#F0F5F9] dark:bg-[rgba(255,255,255,0.1)]">
                                    <td className="pt-[25px] pb-[25px] pl-[50px]">
                                        <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-6.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">EUR-JYP</li></ul>
                                    </td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.759778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.439778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                    <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                    <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                                </tr>

                                <tr className="table-row">
                                    <td className="pt-[25px] pb-[25px] pl-[50px]">
                                        <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-7.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">GBP-USD</li></ul>
                                    </td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.879778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.529778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                    <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                    <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                                </tr>

                                <tr className="table-row bg-[#F0F5F9] dark:bg-[rgba(255,255,255,0.1)]">
                                    <td className="pt-[25px] pb-[25px] pl-[50px]">
                                        <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-5.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-4.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">AUD-CAD</li></ul>
                                    </td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.009778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">0.989778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                    <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                    <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                                </tr>

                                <tr className="table-row">
                                    <td className="pt-[25px] pb-[25px] pl-[50px]">
                                        <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-8.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">EUR-PKR</li></ul>
                                    </td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.339778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.239778</span></td>
                                    <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                    <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                    <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="font-semibold text-[12px] leading-[26px] uppercase mt-12 relative before:absolute before:left-0 before:top-3 pl-3 before:w-[3px] before:h-[3px] before:rounded-full before:bg-[#515151] before:content-[''] dark:before:bg-white">Refreshes automatically every 60 sec</p>
                </div>
            </section>

            <section className="relative bg-[#192A51] rounded-[20px] sm:pt-[183px] pt-[65px] sm:pb-[80px] pb-[65px]">
                <div className="absolute left-0 top-0 w-full h-full rounded-[20px] bg-no-repeat bg-cover bg-center"  style={{ backgroundImage: "url(/assets/images/shape/shape-22.png)" }}></div>
                <div className="absolute sm:block dark:hidden hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                <div className="absolute sm:dark:block hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-23.png)" }}></div>
                <figure className="absolute animate-pulse sm:block hidden left-[150px] top-[180px] mix-blend-color-dodge"><Image src="/assets/images/icons/world-1.png" alt="Image" width={416} height={417} priority /></figure>
                <figure className="absolute sm:flex hidden justify-center right-[340px] bottom-0 wow fadeInUp"><Image src="/assets/images/banner/banner-img-1.png" alt="Image" width={755} height={700} priority /></figure>
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">

                        <div className="sm:mb-0 mb-10 md:col-span-5">

                            <div className="sec-title mb-10">
                                <div className="sub-title relative pb-9 mb-6">
                                    <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-yellow-500 uppercase">welcome to forex trading</span>
                                    <div className="shape absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                                </div>
                                <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] font-semibold text-white">Open an account with FXTrade</h2>
                            </div>

                            <ul className="block mb-12 relative">
                                <li className="flex text-white items-center gap-3.5 text-[20px] leading-[30px] font-medium  mb-3.5"><i className="icon-13 text-[12px] text-yellow-500"></i><span>Trade on the go with market insights</span></li>
                                <li className="flex text-white items-center gap-3.5 text-[20px] leading-[30px] font-medium  mb-3.5"><i className="icon-13 text-[12px] text-yellow-500"></i><span>Commission-Free trading</span></li>
                                <li className="flex text-white items-center gap-3.5 text-[20px] leading-[30px] font-medium  mb-3.5"><i className="icon-13 text-[12px] text-yellow-500"></i><span>Fully secure with trusted providers</span></li>
                            </ul>

                            <Link href="/trade-details" className="theme-btn">Start Trading now</Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="working-section">
                <div className="max-w-[1630px] w-full mx-auto rounded-[30px] dark:bg-transparent sm:pt-[115px] pt-[65px] sm:pb-[120px] pb-7">
                    <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                        <div className="sec-title text-center mb-14">
                            <div className="sub-title relative pb-9 mb-6">
                                <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                                <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                                <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                            </div>
                            <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">benefits of trading <br />with FXTrade</h2>
                        </div>

                        <div className="grid sm:gap-[100px] lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2">
                            <div className="single-item wow fadeInUp sm:mb-0 mb-10">
                                <span className="relative block text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#FEBD58] text-[135px] leading-[95px] font-bold opacity-50 mb-[60px]">01</span>
                                <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/trade-details" className="dark:text-white hover:text-yellow-500 text-title-color">expert & quick support</Link></h3>
                                <p>Around-the-clock help from real experts. Begin your trading journey with as little as $50 in deposit today.</p>
                            </div>
                            <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[55px]">
                                <span className="relative block text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#FEBD58] text-[135px] leading-[95px] font-bold opacity-50 mb-[60px]">02</span>
                                <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/trade-details" className="dark:text-white hover:text-yellow-500 text-title-color">over 1M users platform </Link></h3>
                                <p>The forex market may be complex and fast-paced, but with the right website as your trading partner.</p>
                            </div>
                            <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[110px]">
                                <span className="relative block text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#FEBD58] text-[135px] leading-[95px] font-bold opacity-50 mb-[60px]">03</span>
                                <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/trade-details" className="dark:text-white hover:text-yellow-500 text-title-color">100+ forex trading pairs</Link></h3>
                                <p>We help navigating forex trading that becomes more manageable, strategic and rewarding.</p>
                            </div>

                            <div className="single-item wow fadeInUp sm:mb-0 mb-10">
                                <span className="relative block text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#FEBD58] text-[135px] leading-[95px] font-bold opacity-50 mb-[60px]">04</span>
                                <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/trade-details" className="dark:text-white hover:text-yellow-500 text-title-color">access platform globally</Link></h3>
                                <p>Access our trading platform anytime, anywhere—globally available on web and mobile for seamless.</p>
                            </div>
                            <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[55px]">
                                <span className="relative block text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#FEBD58] text-[135px] leading-[95px] font-bold opacity-50 mb-[60px]">05</span>
                                <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/trade-details" className="dark:text-white hover:text-yellow-500 text-title-color">high volume traders</Link></h3>
                                <p>Get benefit from lower spreads, faster execution, premium tools and support for optimized performance.</p>
                            </div>
                            <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[110px]">
                                <span className="relative block text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#FEBD58] text-[135px] leading-[95px] font-bold opacity-50 mb-[60px]">06</span>
                                <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/trade-details" className="dark:text-white hover:text-yellow-500 text-title-color">effective risk management</Link></h3>
                                <p>Protects your capital, minimizes losses, and ensures long-term trading success through smart strategies.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Faq/>
        </Layout>
    )
}
