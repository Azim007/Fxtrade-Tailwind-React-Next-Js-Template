import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
        <section className="about-section relative sm:pt-[115px] pt-[65px] sm:pb-[110px] pb-[70px]">
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="grid md:gap-[60px] md:grid-cols-2">
                    <div className="relative md:mb-0 mb-10">
                        <h2 className="sm:text-[50px] sm:leading-[63px] text-[36px] leading-11 mb-12 text-title-color dark:text-white capitalize wow fadeInUp">Your Gateway to the Global Currency Markets</h2>
                        <p className="dark:text-white mb-12 max-w-[480px] wow fadeInUp">We provide a secure, transparent, and intuitive platform that empowers traders of all levels to make informed decisions in real-time seeking opportunities.</p>

                        <h3 className="text-[22px] leading-[26px] wow fadeInUp capitalize text-title-color dark:text-white mb-4.5">trade with Confidence</h3>
                        <p className="dark:text-white wow fadeInUp mb-12 max-w-[480px]">Stay connected to the markets 24/7 with real-time alerts, seamless trading, and portfolio tracking on the go.</p>
                        <h3 className="text-[22px] wow fadeInUp leading-[26px] capitalize text-title-color dark:text-white mb-4.5">Real-Time Markets. Real-World Results</h3>
                        <p className="dark:text-white wow fadeInUp mb-12 max-w-[480px]">Stay connected to the markets 24/7 with real-time alerts, seamless trading, and portfolio tracking on the go.</p>
                        <h3 className="text-[22px] wow fadeInUp leading-[26px] capitalize text-title-color dark:text-white mb-4.5">Smarter Forex Trading</h3>
                        <p className="dark:text-white wow fadeInUp max-w-[480px]">Stay connected to the markets 24/7 with real-time alerts, seamless trading, and portfolio tracking on the go.</p>
                    </div>

                    <div className="relative">
                        <div className="relative wow fadeInUp pb-[50px] flow-root">
                            <ul className="sm:float-left sm:w-1/2">
                                <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Market Insights</span></li>
                                <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Commission-Free</span></li>
                            </ul>
                            <ul className="sm:float-left sm:w-1/2">
                                <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>24Hrs Trade Support</span></li>
                                <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-white text-center rounded-full text-[12px] text-yellow-500"></i><span>Secure & Authentic</span></li>
                            </ul>
                        </div>
                        <figure className="image wow fadeInUp rounded-[20px] mb-16"><Image src="/assets/images/resource/about-4.jpg" className="rounded-[20px] w-full" alt="Image" width={165} height={175} priority /></figure>
                        <div className="sm:pt-[7px] wow fadeInUp sm:pl-12 sm:pb-[11px] sm:border-l-4 sm:border-blue-600">
                            <h3 className="max-w-[460px] text-[22px] leading-[33px] text-title-color mb-8 dark:text-white">Unlock the power of online trading and experience the lightning-fast forex execution</h3>
                            <Link href="/index-2" className="theme-btn">Get Started Now</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
