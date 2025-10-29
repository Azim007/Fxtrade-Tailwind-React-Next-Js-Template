import Image from "next/image";
import Link from "next/link";

export default function News() {
  return (
    <>
        <section className="relative sm:pt-[115px] pt-[65px] sm:pb-[90px] pb-10">
            <div className="absolute sm:block hidden left-[115px] top-[115px] w-[416px] h-[342px] bg-no-repeat" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-end">
                    <div className="sec-title md:mb-0 mb-10 md:col-span-6 wow fadeInUp">
                        <div className="sub-title relative pb-9 mb-6">
                            <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                            <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                            <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                        </div>
                        <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">latest trading market news & reviews</h2>
                    </div>
                    <div className="title-text md:col-span-6 wow fadeInUp">
                        <p className="md:max-w-[520px]">At its core, our forex trading website empower users to analyze markets, manage risk, and execute trades with precision and confidence, regardless of experience level.</p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 sm:gap-[30px] sm:grid-cols-2 mt-14">
                    <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                        <div className="image-box relative overflow-hidden rounded-[14px]">
                            <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-1.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={165} height={175} priority /></Link></figure>
                            <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                        </div>
                        <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                            <ul className="post-info mb-3.5 flex gap-6">
                                <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 18, 2025</li>
                            </ul>
                            <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Forex Trading 101: A Beginner&apos;s Guide to the Currency Markets</Link></h3>
                            <p className="dark:text-text-color">Empowering traders globally with secure and innovative trading solutions.</p>
                        </div>
                    </div>

                    <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                        <div className="image-box relative overflow-hidden rounded-[14px]">
                            <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-2.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={165} height={175} priority /></Link></figure>
                            <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">economics</span>
                        </div>
                        <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                            <ul className="post-info mb-3.5 flex gap-6">
                                <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 17, 2025</li>
                            </ul>
                            <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Why Risk Management is the Key to Long-Term Trading Success</Link></h3>
                            <p className="dark:text-text-color">Our forex platform can transform your potential into real-world results.</p>
                        </div>
                    </div>

                    <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                        <div className="image-box relative overflow-hidden rounded-[14px]">
                            <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-3.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={165} height={175} priority /></Link></figure>
                            <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                        </div>
                        <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                            <ul className="post-info mb-3.5 flex gap-6">
                                <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 12, 2025</li>
                            </ul>
                            <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">How to Use Our Trading Platform: A Step-by-Step Walkthrough</Link></h3>
                            <p className="dark:text-text-color">Offers personalized dashboards, multi-language support, and tutorials.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
