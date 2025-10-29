
import Link from "next/link";

export default function Service() {
  return (
    <>
        <section className="service-section relative sm:pt-[115px] pt-[65px] sm:pb-[85px] pb-10">
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">

                <div className="sec-title text-center mb-14 wow fadeInUp">
                    <div className="sub-title relative pb-9 mb-6">
                        <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                        <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                        <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                    </div>
                    <h2 className="sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">Forex Made Simple, <br />Profits Made Real</h2>
                </div>

                <div className="grid lg:grid-cols-3 sm:gap-[30px] sm:grid-cols-2">
                    <div className="service-block-one wow fadeInUp group relative block border-1 border-[#D1D7DD] rounded-[30px] bg-white pt-14 pb-14 sm:pl-14 sm:pr-14 pl-7 pr-7 hover:border-blue-500 hover:bg-blue-600 duration-500 mb-[30px] dark:bg-[rgba(255,255,255,0.1)] dark:border-[rgba(255,255,255,0.1)]">
                        <div className="icon-box text-[78px] leading-20 text-blue-500  mb-10 group-hover:text-white duration-500"><i className="icon-9"></i></div>
                        <h3 className="text-[28px] leading-9 font-semibold mb-[17px]"><Link href="/trade" className="inline-block text-title-color duration-500 hover:underline group-hover:text-white dark:text-white">Power of Trading</Link></h3>
                        <p className="mb-10 duration-500 group-hover:text-white">Trade with major, minor and exotic currency pairs - With real-time analytics and secure execution.</p>
                        <div className="link group-hover:opacity-0 duration-500"><Link href="/" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: group-hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link></div>
                        <div className="link absolute right-[56px] bottom-[56px] group-hover:scale-[1] scale-[0] duration-500"><Link href="/" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: group-hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link></div>
                    </div>

                    <div className="service-block-one wow fadeInUp group relative block border-1 border-[#D1D7DD] rounded-[30px] bg-white pt-14 pb-14 sm:pl-14 sm:pr-14 pl-7 pr-7 hover:border-blue-500 hover:bg-blue-600 duration-500 mb-[30px] dark:bg-[rgba(255,255,255,0.1)] dark:border-[rgba(255,255,255,0.1)]">
                        <div className="icon-box text-[78px] leading-20 text-blue-500 duration-500 mb-10 group-hover:text-white"><i className="icon-10"></i></div>
                        <h3 className="text-[28px] leading-9 font-semibold mb-[17px]"><Link href="/trade" className="inline-block text-title-color duration-500 hover:underline group-hover:text-white dark:text-white">Choose Right Market</Link></h3>
                        <p className="mb-10 duration-500 group-hover:text-white">Access forex, commodities, indices, and crypto markets — all from a well-designed platform.</p>
                        <div className="link group-hover:opacity-0 duration-500"><Link href="/" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: group-hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link></div>
                        <div className="link absolute right-[56px] bottom-[56px] group-hover:scale-[1] scale-[0] duration-500"><Link href="/" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: group-hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link></div>
                    </div>

                    <div className="service-block-one wow fadeInUp group relative block border-1 border-[#D1D7DD] rounded-[30px] bg-white pt-14 pb-14 sm:pl-14 sm:pr-14 pl-7 pr-7 hover:border-blue-500 hover:bg-blue-600 duration-500 mb-[30px] dark:bg-[rgba(255,255,255,0.1)] dark:border-[rgba(255,255,255,0.1)]">
                        <div className="icon-box text-[78px] leading-20 text-blue-500 duration-500 mb-10 group-hover:text-white"><i className="icon-11"></i></div>
                        <h3 className="text-[28px] leading-9 font-semibold mb-[17px]"><Link href="/trade" className="inline-block text-title-color duration-500 hover:underline group-hover:text-white dark:text-white">Trade Smarter Way</Link></h3>
                        <p className="mb-10 duration-500 group-hover:text-white">Use automated tools, signals, and AI-backed strategies to optimize every move for aspiring traders.</p>
                        <div className="link group-hover:opacity-0 duration-500"><Link href="/" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: group-hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link></div>
                        <div className="link absolute right-[56px] bottom-[56px] group-hover:scale-[1] scale-[0] duration-500"><Link href="/" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: group-hover:after:bg-yellow-500 sm:before:block before:hidden"><i className="icon-8"></i></Link></div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
