import Image from "next/image";
import Link from "next/link";

export default function Trade() {
  return (
    <>
        <section className="trade-section relative sm:pt-[115px] pt-[65px] sm:pb-[145px] pb-[105px]">

            <div className="absolute opacity-20 left-0 top-0 w-full h-full bg-no-repeat bg-center rounded-[20px] bg-cover" style={{ backgroundImage: "url(/assets/images/background/market-bg.jpg)" }}></div>
            <div className="absolute sm:block dark:hidden hidden left-0 top-0 w-full h-[156px] bg-no-repeat 
            bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
            <div className="absolute sm:dark:block hidden left-0 top-0 w-full h-[156px] bg-no-repeat 
            bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-23.png)" }}></div>

            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="sec-title text-center wow fadeInUp mb-14">
                    <div className="sub-title relative pb-9 mb-6">
                        <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                        <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                        <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                    </div>
                    <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">today&apos;s market listings</h2>
                </div>

                <div className="grid lg:grid-cols-4 sm:gap-[30px] sm:grid-cols-2">
                    <div className="market-block-one wow fadeInUp bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                        <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                            <div className="flex items-center justify-between mb-3 relative">
                                <ul className="flex items-center">
                                    <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                </ul>
                                <Link href="/" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 after:duration-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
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

                    <div className="market-block-one wow fadeInUp bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                        <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                            <div className="flex items-center justify-between mb-3 relative">
                                <ul className="flex items-center">
                                    <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-3.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                </ul>
                                <Link href="/" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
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

                    <div className="market-block-one wow fadeInUp bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                        <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                            <div className="flex items-center justify-between mb-3 relative">
                                <ul className="flex items-center">
                                    <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-4.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                </ul>
                                <Link href="/" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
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

                    <div className="market-block-one wow fadeInUp bg-theme-dark rounded-[30px] pt-8 pb-8 pl-7 pr-7 relative mb-[30px]">
                        <div className="upper-box pb-[17px] mb-12 border-b border-[rgba(209,215,221,0.3)]">
                            <div className="flex items-center justify-between mb-3 relative">
                                <ul className="flex items-center">
                                    <li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-5.png" className="rounded-full w-full" alt="Image" width={41} height={42} priority /></li>
                                </ul>
                                <Link href="/" className="absolute top-0 right-0 inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-2 before:border-[rgba(209,215,221,0.3)] before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-blue-600 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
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
            </div>
        </section>
    </>
  )
}
