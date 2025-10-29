
import Link from "next/link";

export default function Feature() {
  return (
    <>
        <section className="relative">
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">

                <div className="sm:pt-[115px] pt-[65px] pb-9 border-b border-[#D1D7DD] dark:border-[rgba(255,255,255,0.20)]">
                    <div className="grid lg:grid-cols-3 sm:gap-[30px] sm:grid-cols-2">
                        <div className="feature-block relative mb-7 sm:max-w-[290px] wow fadeInUp">
                            <div className="icon-box relative w-[150px] h-[150px] leading-[150px] rounded-[30px] bg-blue-600 text-center text-[78px] text-white mb-12"><i className="icon-9"></i></div>
                            <h3 className="text-[28px] leading-9 mb-6"><Link href="/index-2" className="text-title-color hover:text-yellow-500 dark:text-white">real-time Trading Currency Pairs</Link></h3>
                            <p className="dark:text-white">Use automated tools, signals, and AI-backed strategies to optimize.</p>
                        </div> 

                        <div className="feature-block relative mb-7 sm:max-w-[290px] wow fadeInUp">
                            <div className="icon-box relative w-[150px] h-[150px] leading-[150px] rounded-[30px] bg-yellow-500 text-center text-[78px] text-white mb-12"><i className="icon-10"></i></div>
                            <h3 className="text-[28px] leading-9 mb-6"><Link href="/index-2" className="text-title-color hover:text-yellow-500 dark:text-white">Live Charts & Technical Analysis</Link></h3>
                            <p className="dark:text-white">Use automated tools, signals, and AI-backed strategies to optimize.</p>
                        </div>

                        <div className="feature-block relative mb-7 sm:max-w-[290px] wow fadeInUp">
                            <div className="icon-box relative w-[150px] h-[150px] leading-[150px] rounded-[30px] bg-theme-dark text-center text-[78px] text-white mb-12 dark:bg-white dark:text-yellow-500"><i className="icon-11"></i></div>
                            <h3 className="text-[28px] leading-9 mb-6"><Link href="/index-2" className="text-title-color hover:text-yellow-500 dark:text-white">choose market and trading right</Link></h3>
                            <p className="dark:text-white">Use automated tools, signals, and AI-backed strategies to optimize.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
