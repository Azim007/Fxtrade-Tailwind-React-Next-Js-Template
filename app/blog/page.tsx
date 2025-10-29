
import Layout from "@/src/components/layout/Layout";

import Image from "next/image";
import Link from "next/link";
export default function Blog_Page() {

    return (
        <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Blog - Grid">
            <section className="relative sm:pt-[115px] pt-[70px] sm:pb-[115px] pb-[70px]">
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">

                    <div className="grid lg:grid-cols-3 sm:gap-[30px] sm:grid-cols-2">

                        <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                            <div className="image-box relative overflow-hidden rounded-[14px]">
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-1.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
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
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-2.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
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
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-3.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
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

                        <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                            <div className="image-box relative overflow-hidden rounded-[14px]">
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-4.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
                                <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                            </div>
                            <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                <ul className="post-info mb-3.5 flex gap-6">
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 18, 2025</li>
                                </ul>
                                <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">10 Forex Terms Every New Trader Must Know before start</Link></h3>
                                <p className="dark:text-text-color">Empowering traders globally with secure and innovative trading solutions.</p>
                            </div>
                        </div>

                        <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                            <div className="image-box relative overflow-hidden rounded-[14px]">
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-5.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
                                <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">economics</span>
                            </div>
                            <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                <ul className="post-info mb-3.5 flex gap-6">
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 17, 2025</li>
                                </ul>
                                <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Demo vs. Live Forex Accounts: Which Should You consider</Link></h3>
                                <p className="dark:text-text-color">Our forex platform can transform your potential into real-world results.</p>
                            </div>
                        </div>

                        <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                            <div className="image-box relative overflow-hidden rounded-[14px]">
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-6.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
                                <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                            </div>
                            <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                <ul className="post-info mb-3.5 flex gap-6">
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 12, 2025</li>
                                </ul>
                                <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">How to Read Forex Charts: A Simple Step-by-Step Tutorial</Link></h3>
                                <p className="dark:text-text-color">Offers personalized dashboards, multi-language support, and tutorials.</p>
                            </div>
                        </div>

                        <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                            <div className="image-box relative overflow-hidden rounded-[14px]">
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-7.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
                                <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                            </div>
                            <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                <ul className="post-info mb-3.5 flex gap-6">
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 18, 2025</li>
                                </ul>
                                <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Top 5 Proven Forex Trading Strategies for this year</Link></h3>
                                <p className="dark:text-text-color">Empowering traders globally with secure and innovative trading solutions.</p>
                            </div>
                        </div>

                        <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                            <div className="image-box relative overflow-hidden rounded-[14px]">
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-8.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
                                <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">economics</span>
                            </div>
                            <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                <ul className="post-info mb-3.5 flex gap-6">
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 17, 2025</li>
                                </ul>
                                <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Weekly Forex Market Outlook: Key Events to Watch</Link></h3>
                                <p className="dark:text-text-color">Our forex platform can transform your potential into real-world results.</p>
                            </div>
                        </div>

                        <div className="group p-5 bg-white rounded-[20px] mb-[30px] wow fadeInUp">
                            <div className="image-box relative overflow-hidden rounded-[14px]">
                                <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-9.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={370} height={267} priority /></Link></figure>
                                <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                            </div>
                            <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                <ul className="post-info mb-3.5 flex gap-6">
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                    <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 12, 2025</li>
                                </ul>
                                <h3 className="pb-[30px] mb-[30px] border-b border-[#D9D9D9] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">NFP Fridays: Why Non-Farm Payroll Data Rocks the Markets</Link></h3>
                                <p className="dark:text-text-color">Offers personalized dashboards, multi-language support, and tutorials.</p>
                            </div>
                        </div>
                        
                    </div>

                    <ul className="pagination flex items-center justify-center sm:pt-5 text-[18px] font-semibold sm:gap-[15px] gap-[10px]">
                        <li className="mr-[30px]"><Link href="/blog" className="four-column-prev-btn relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:left-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 dark:after:bg-blue-500 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 after:duration-500 sm:before:block before:hidden"><i className="icon-23"></i></Link></li>
                        <li><Link href="/blog">1</Link></li>
                        <li><Link href="/blog">2</Link></li>
                        <li><Link href="/blog">3</Link></li>
                        <li>...</li>
                        <li><Link href="/blog">9</Link></li>
                        <li className="ml-[30px]"><Link href="blog-2.html" className="four-column-next-btn relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute dark:after:bg-blue-500 before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden after:duration-500"><i className="icon-8"></i></Link></li>
                    </ul>
                </div>
            </section>
        </Layout>
    )
}
