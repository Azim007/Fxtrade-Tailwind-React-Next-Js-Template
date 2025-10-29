
import Image from "next/image";

export default function Analysis() {
  return (
    <>
        <section className="relative sm:pt-[170px] pt-[65px] bg-[#ECF2FB] dark:bg-theme-dark sm:pb-0 pb-[70px]">
            <div className="absolute rounded-[20px] sm:block hidden dark:opacity-30 left-0 top-0 w-full h-full bg-cover bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-14.png)" }}></div>
            <div className="absolute sm:block dark:hidden hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
            <div className="absolute sm:dark:block hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-23.png)" }}></div>
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="grid md:gap-[60px] md:grid-cols-2">
                    <div className="sec-title md:pb-[120px] pb-8">
                        <div className="sub-title relative pb-9 mb-6 wow fadeInUp">
                            <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                            <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                            <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                        </div>
                        <h2 className="relative wow fadeInUp capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white mb-[30px]">tools to analyze the market, manage risk, and execute trades effectively</h2>
                        <p className="relative wow fadeInUp">Forex trading tools are essential resources that help traders analyze the market, manage risk, and make informed decisions. These tools include charting platforms like MetaTrader & TradingView, which offer technical indicators, trendlines and price action analysis.</p>
                    </div>
                    <div className="relative z-10 sm:mb-[-45px] max-w-[494px] md:ml-[110px]">
                        <div className="relative pt-[40px] pl-[35px] pr-[35px] pb-[43px] bg-white wow fadeInUp rounded-[20px] dark:bg-black shadow-[0px_4px_45px_0px_rgba(0,0,0,0.05)] before:absolute before:content-[''] before:left-0 before:top-[25px] before:bg-white before:w-full before:h-full before:shadow-[0px_4px_45px_0px_rgba(0,0,0,0.05)] before:rounded-[20px] before:z-[-1] after:absolute after:content-[''] after:left-0 after:top-[50px] after:bg-white after:w-full after:h-full after:shadow-[0px_4px_45px_0px_rgba(0,0,0,0.05)] after:rounded-[20px] after:z-[-2] dark:after:bg-black dark:before:bg-black dark:after:shadow-[0px_4px_45px_0px_rgba(255,255,255,0.05)] dark:before:shadow-[0px_4px_45px_0px_rgba(255,255,255,0.2)] dark:shadow-[0px_4px_45px_0px_rgba(255,255,255,0.2)]">
                            <figure className="image rounded-[20px] mb-11"><Image src="/assets/images/resource/analysis-1.jpg" className="w-full rounded-[20px]" alt="Image" width={424} height={163} priority /></figure>
                            <h3 className="block text-[22px] leading-[26px] text-title-color dark:text-white pb-7 border-b border-[#D1D7DD] mb-10">Charting & Technical Analysis</h3>
                            <p className="mb-9">These help traders analyze price movements and identify trends.</p>
                            <ul className="block sm:mb-0 mb-6">
                                <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] text-title-color mb-4"><i className="icon-13 w-8 h-8 leading-8 bg-blue-600 text-center rounded-full text-[12px] text-yellow-500"></i><span>Candlestick Charts</span></li>
                                <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] text-title-color mb-4"><i className="icon-13 w-8 h-8 leading-8 bg-blue-600 text-center rounded-full text-[12px] text-yellow-500"></i><span>Moving Averages</span></li>
                                <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] text-title-color"><i className="icon-13 w-8 h-8 leading-8 bg-blue-600 text-center rounded-full text-[12px] text-yellow-500"></i><span>Trendlines & Channels</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
