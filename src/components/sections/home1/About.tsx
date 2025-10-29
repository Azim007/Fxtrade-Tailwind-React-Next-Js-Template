import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
        <section className="about-section relative sm:pb-[120px] pb-[70px]">
            <div className="absolute sm:block hidden left-[115px] top-0 w-[416px] h-[342px] bg-no-repeat" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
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
    </>
  )
}
