
import Layout from "@/src/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
export default function Trade_Page() {

    return (
        <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Markets">
            <section className="sm:pt-[115px] pt-[70px] sm:pb-[90px] pb-10">
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <div className="grid lg:grid-cols-3 sm:gap-[30px] sm:grid-cols-2">

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-5.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">forex trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-6.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">gold & silver trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-7.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">crypto trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-8.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">Steel & iron trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-9.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">shares trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-10.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">coal & Uranium trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-11.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">Livestock trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-12.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">Oil & gas trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                        <div className="relative group p-5 rounded-[30px] duration-500 border border-[#D1D7DD] hover:border-[#0F172A] dark:border-[rgba(255,255,255,0.20)] dark:hover:border-yellow-500 mb-[30px] bg-[#F8FAFC] dark:bg-theme-dark">
                            <div className="relative">
                                <figure className="image relative rounded-[14px] bg-theme-dark"><Image src="/assets/images/resource/trade-13.jpg" className="w-full rounded-[14px] duration-500 group-hover:opacity-30" alt="Image" width={370} height={267} priority /></figure>
                                <div className="absolute duration-500 dark:opacity-0 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-18.png)" }}></div>
                                <div className="absolute duration-500 opacity-0 dark:opacity-100 left-0 bottom-0 w-full h-[41px] bg-no-repeat bg-[length:100%_100%] bg-center z-10" style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}></div>
                                <div className="absolute left-0 bottom-0 w-full h-full bg-no-repeat bg-center z-20 scale-0 group-hover:scale-100 duration-500" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                            </div>
                            <div className="relative pt-[31px] pl-5 pr-5 pb-6">
                                <h3 className="text-[26px] leading-[34px] mb-4.5"><Link href="trade-details.html" className="inline-block text-title-color dark:text-white hover:text-yellow-500">metals trading</Link></h3>
                                <p className="mb-10">Trade with major, minor and exotic currency pairs - With real-time analytics ...</p>
                                <Link href="/trade" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white hover:text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-theme-dark dark:after:bg-yellow-500 hover:after:bg-yellow-500 after:duration-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            

            <section className="trade-section relative sm:pt-[115px] pt-[65px] sm:pb-[100px] pb-[75px]">

                <div className="absolute dark:opacity-10 left-0 top-0 w-full h-full bg-no-repeat bg-center rounded-[20px] bg-cover" style={{ backgroundImage: "url(/assets/images/background/market-bg.jpg)" }}></div>
                <div className="absolute sm:block dark:hidden hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
                <div className="absolute sm:dark:block hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-23.png)" }}></div>

                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <div className="sec-title text-center  mb-14">
                        <div className="sub-title relative pb-9 mb-6">
                            <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                            <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                            <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                        </div>
                        <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">today&apos;s market listings</h2>
                    </div>

                    <div className="grid lg:grid-cols-4 sm:gap-[30px] sm:grid-cols-2">
                        <div className="market-block-one bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                            <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                                <div className="flex items-center justify-between mb-3 relative">
                                    <ul className="flex items-center">
                                        <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    </ul>
                                    <Link href="/trade" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 after:duration-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                                <h4 className="text-[20px] leading-[30px] font-medium text-white capitalize">EUR-USD</h4>
                            </div>
                            <div className="lower-box">
                                <ul>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">ask</h5><span className="text-white relative block">1.22977</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Bid</h5><span className="text-white relative block">1.21477</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Spread</h5><span className="text-green-500 relative block"><i className="icon-14 text-[14px]"></i> 4%</span></li>
                                </ul>
                            </div>
                        </div>

                        <div className="market-block-one bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                            <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                                <div className="flex items-center justify-between mb-3 relative">
                                    <ul className="flex items-center">
                                        <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-3.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    </ul>
                                    <Link href="/trade" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                                <h4 className="text-[20px] leading-[30px] font-medium text-white capitalize">GBP-USD</h4>
                            </div>
                            <div className="lower-box">
                                <ul>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">ask</h5><span className="text-white relative block">-1.22977</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Bid</h5><span className="text-white relative block">-1.21477</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Spread</h5><span className="text-red-500 relative block"><i className="icon-14 text-[14px] rotate-180 relative inline-block"></i> 4%</span></li>
                                </ul>
                            </div>
                        </div>

                        <div className="market-block-one bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                            <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                                <div className="flex items-center justify-between mb-3 relative">
                                    <ul className="flex items-center">
                                        <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-4.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    </ul>
                                    <Link href="/trade" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                                <h4 className="text-[20px] leading-[30px] font-medium text-white capitalize">EUR-CAD</h4>
                            </div>
                            <div className="lower-box">
                                <ul>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">ask</h5><span className="text-white relative block">1.68977</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Bid</h5><span className="text-white relative block">0.98477</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Spread</h5><span className="text-green-500 relative block"><i className="icon-14 text-[14px]"></i> 7%</span></li>
                                </ul>
                            </div>
                        </div>

                        <div className="market-block-one bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                            <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                                <div className="flex items-center justify-between mb-3 relative">
                                    <ul className="flex items-center">
                                        <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                        <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-5.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    </ul>
                                    <Link href="/trade" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                </div>
                                <h4 className="text-[20px] leading-[30px] font-medium text-white capitalize">USD-AUD</h4>
                            </div>
                            <div className="lower-box">
                                <ul>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">ask</h5><span className="text-white relative block">1.58977</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Bid</h5><span className="text-white relative block">1.98477</span></li>
                                    <li className="flex items-center justify-between gap-2.5 mb-3.5"><h5 className="text-[18px] leading-[22px] font-semibold text-white capitalize">Spread</h5><span className="text-green-500 relative block"><i className="icon-14 text-[14px]"></i> 1.4%</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="relative max-w-[970px] mt-[70px] w-full mx-auto rounded-[20px] sm:pl-[50px] sm:pr-[50px] pl-[30px] pr-[30px] pt-9 pb-9 bg-white shadow-[3px_5px_16px_-2px_rgba(0,0,0,0.1)] before:absolute before:left-0 before:top-3 before:w-full before:h-full before:rounded-[20px] before:bg-white before:shadow-[3px_5px_16px_-2px_rgba(0,0,0,0.1)] before:z-[-1]">

                        <div className="inner-box sm:flex items-center justify-between gap-[15px]">
                            <div className="left-column sm:mb-0 mb-4 sm:flex items-center gap-[25px]">
                                <div className="shape-box sm:mb-0 mb-3"><Image src="/assets/images/shape/shape-9.png" alt="Image" width={80} height={55} priority /></div>
                                <h3 className="text-[28px] leading-[38px] font-semibold text-title-color">Open an Account & Start Trading!</h3>
                            </div>
                            <div className="btn-box"><Link href="/trade" className="relative inline-block rounded-4xl bg-yellow-500 hover:bg-blue-600 text-center text-[19px] font-medium text-slate-900 leading-7 pt-4 pb-4 pl-11 pr-11  hover:text-white">Get Started Now</Link></div>
                        </div>

                    </div>
                </div>
            </section>
        </Layout>
    )
}
