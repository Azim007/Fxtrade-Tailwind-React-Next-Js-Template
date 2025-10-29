
import Layout from "@/src/components/layout/Layout";

import Image from "next/image";
import Link from "next/link";
export default function Blog_Page_Two() {

    return (
        <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Blog - List">
            <section className="relative sm:pt-[115px] pt-[70px] sm:pb-[115px] pb-[70px]">
                <div className="max-w-[1320px] mx-auto pl-[15px] pr-[15px]">

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[30px]">
                        <div className="md:mb-0 mb-10 md:col-span-8">
                            <div className="group p-5 bg-white rounded-[20px] sm:mb-[60px] mb-[30px] wow fadeInUp">
                                <div className="image-box relative overflow-hidden rounded-[14px]">
                                    <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-10.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={810} height={430} priority /></Link></figure>
                                    <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                                </div>
                                <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                    <ul className="post-info mb-3.5 flex gap-6">
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 27, 2025</li>
                                    </ul>
                                    <h3 className="mb-[20px] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Forex Trading 101: A Beginner&apos;s Guide to the Currency Markets</Link></h3>
                                    <p className="dark:text-text-color pb-[30px] border-b border-[#D1D7DD] mb-9">Empowering traders globally with secure and innovative trading solutions. Diam nec vehicula justo comyas. Orci tortor urna vitae tristique tellus in. Pharetra ac amet non in interdum pellent esque. Eleifend sit dui non nisl at leo viverra. Convallis auctor facilisi leo enim eget...</p>
                                    <Link href="/blog-details" className="text-[17px] leading-[26px] font-medium text-title-color border border-[#0F172A] rounded-[100px] pt-3 pb-3 pl-9 pr-9 relative inline-block hover:text-white hover:bg-yellow-500 hover:border-yellow-500 duration-500">Learn More</Link>
                                </div>
                            </div>

                            <div className="group p-5 bg-white rounded-[20px] sm:mb-[60px] mb-[30px] wow fadeInUp">
                                <div className="image-box relative overflow-hidden rounded-[14px]">
                                    <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-11.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={810} height={430} priority /></Link></figure>
                                    <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                                </div>
                                <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                    <ul className="post-info mb-3.5 flex gap-6">
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 22, 2025</li>
                                    </ul>
                                    <h3 className="mb-[20px] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Why Risk Management is the Key to Long-Term Trading Success</Link></h3>
                                    <p className="dark:text-text-color pb-[30px] border-b border-[#D1D7DD] mb-9">Empowering traders globally with secure and innovative trading solutions. Diam nec vehicula justo comyas. Orci tortor urna vitae tristique tellus in. Pharetra ac amet non in interdum pellent esque. Eleifend sit dui non nisl at leo viverra. Convallis auctor facilisi leo enim eget...</p>
                                    <Link href="/blog-details" className="text-[17px] leading-[26px] font-medium text-title-color border border-[#0F172A] rounded-[100px] pt-3 pb-3 pl-9 pr-9 relative inline-block hover:text-white hover:bg-yellow-500 hover:border-yellow-500 duration-500">Learn More</Link>
                                </div>
                            </div>

                            <div className="group p-5 bg-white rounded-[20px] sm:mb-[60px] mb-[30px] wow fadeInUp">
                                <div className="image-box relative overflow-hidden rounded-[14px]">
                                    <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-12.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={810} height={430} priority /></Link></figure>
                                    <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                                </div>
                                <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                    <ul className="post-info mb-3.5 flex gap-6">
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 21, 2025</li>
                                    </ul>
                                    <h3 className="mb-[20px] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">How to Use Our Trading Platform: A Step-by-Step Walkthrough</Link></h3>
                                    <p className="dark:text-text-color pb-[30px] border-b border-[#D1D7DD] mb-9">Empowering traders globally with secure and innovative trading solutions. Diam nec vehicula justo comyas. Orci tortor urna vitae tristique tellus in. Pharetra ac amet non in interdum pellent esque. Eleifend sit dui non nisl at leo viverra. Convallis auctor facilisi leo enim eget...</p>
                                    <Link href="/blog-details" className="text-[17px] leading-[26px] font-medium text-title-color border border-[#0F172A] rounded-[100px] pt-3 pb-3 pl-9 pr-9 relative inline-block hover:text-white hover:bg-yellow-500 hover:border-yellow-500 duration-500">Learn More</Link>
                                </div>
                            </div>

                            <div className="group p-5 bg-white rounded-[20px] sm:mb-[60px] mb-[30px] wow fadeInUp">
                                <div className="image-box relative overflow-hidden rounded-[14px]">
                                    <figure className="image"><Link href="/blog-details"><Image src="/assets/images/news/news-13.jpg" className="w-full group-hover:transform group-hover:scale-110 duration-500" alt="Image" width={810} height={430} priority /></Link></figure>
                                    <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                                </div>
                                <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                    <ul className="post-info mb-3.5 flex gap-6">
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 18, 2025</li>
                                    </ul>
                                    <h3 className="mb-[20px] text-[26px] leading-[34px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Weekly Forex Market Outlook: Key Events to Watch</Link></h3>
                                    <p className="dark:text-text-color pb-[30px] border-b border-[#D1D7DD] mb-9">Empowering traders globally with secure and innovative trading solutions. Diam nec vehicula justo comyas. Orci tortor urna vitae tristique tellus in. Pharetra ac amet non in interdum pellent esque. Eleifend sit dui non nisl at leo viverra. Convallis auctor facilisi leo enim eget...</p>
                                    <Link href="/blog-details" className="text-[17px] leading-[26px] font-medium text-title-color border border-[#0F172A] rounded-[100px] pt-3 pb-3 pl-9 pr-9 relative inline-block hover:text-white hover:bg-yellow-500 hover:border-yellow-500 duration-500">Learn More</Link>
                                </div>
                            </div>

                            <ul className="pagination flex items-center justify-center sm:pt-5 text-[18px] font-semibold sm:gap-[15px] gap-[10px]">
                                <li className="mr-[30px]"><Link href="/blog-2" className="four-column-prev-btn relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:left-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 dark:after:bg-blue-500 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 after:duration-500 sm:before:block before:hidden"><i className="icon-23"></i></Link></li>
                                <li><Link href="/blog-2">1</Link></li>
                                <li><Link href="/blog-2">2</Link></li>
                                <li><Link href="/blog-2">3</Link></li>
                                <li>...</li>
                                <li><Link href="/blog-2">9</Link></li>
                                <li className="ml-[30px]"><Link href="blog-2.html" className="four-column-next-btn relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute dark:after:bg-blue-500 before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden after:duration-500"><i className="icon-8"></i></Link></li>
                            </ul>
                        </div>
                        
                        <div className="md:col-span-4">
                            <div className="relative rounded-[20px] bg-white pt-10 xs:pr-10 pb-12 xs:pl-10 pr-7 pl-7 mb-[50px]">
                                <h3 className="text-[24px] leading-7 mb-7 text-title-color">Search</h3>
                                <form action="blog-2.html" method="post">
                                    <div className="relative">
                                        <input type="text" name="search" placeholder="Search There" required className="border-[#D1D7DD] pr-20" />
                                        <button type="submit" className="absolute top-0 right-0 w-[66px] h-[66px] leading-[66px] bg-yellow-500 text-[18px] text-title-color duration-500 cursor-pointer rounded-tr-[12px] rounded-br-[12px]"><i className="icon-27"></i></button>
                                    </div>
                                </form>
                            </div>
                            <div className="relative rounded-[20px] bg-white pt-10 xs:pr-10 pb-12 xs:pl-10 pr-7 pl-7 mb-[50px]">
                                <h3 className="text-[24px] leading-7 mb-7 text-title-color">Categories</h3>
                                <ul className="relative">
                                    <li className="mb-[15px]"><Link href="/blog-details" className="text-[19px] group leading-[26px] font-medium text-title-color flex gap-[15px] pt-5 pb-5 pl-7 pr-7 bg-[#ECF2FB] rounded-[6px] hover:bg-yellow-500 duration-500"><i className="icon-8 relative inline-block rotate-35 text-blue-600 duration-500 group-hover:text-title-color"></i><span>Forex Trading</span></Link></li>
                                    <li className="mb-[15px]"><Link href="/blog-details" className="text-[19px] group leading-[26px] font-medium text-title-color flex gap-[15px] pt-5 pb-5 pl-7 pr-7 bg-[#ECF2FB] rounded-[6px] hover:bg-yellow-500 duration-500"><i className="icon-8 relative inline-block rotate-35 text-blue-600 duration-500 group-hover:text-title-color"></i><span>Account Types</span></Link></li>
                                    <li className="mb-[15px]"><Link href="/blog-details" className="text-[19px] group leading-[26px] font-medium text-title-color flex gap-[15px] pt-5 pb-5 pl-7 pr-7 bg-[#ECF2FB] rounded-[6px] hover:bg-yellow-500 duration-500"><i className="icon-8 relative inline-block rotate-35 text-blue-600 duration-500 group-hover:text-title-color"></i><span>Money Matters</span></Link></li>
                                    <li><Link href="/blog-details" className="text-[19px] group leading-[26px] font-medium text-title-color flex gap-[15px] pt-5 pb-5 pl-7 pr-7 bg-[#ECF2FB] rounded-[6px] hover:bg-yellow-500 duration-500"><i className="icon-8 relative inline-block rotate-35 text-blue-600 duration-500 group-hover:text-title-color"></i><span>Trading Ideas</span></Link></li>
                                </ul>
                            </div>
                            <div className="relative rounded-[20px] bg-white pt-10 xs:pr-10 pb-12 xs:pl-10 pr-7 pl-7 mb-[50px]">
                                <h3 className="text-[24px] leading-7 mb-10 text-title-color">Recent Posts</h3>
                                <div className="post-inner">
                                    <article className="relative xs:flex gap-[30px] pb-[30px] mb-8 border-b border-[#D1D7DD]">
                                        <figure className="image xs:mb-0 mb-3 w-[78px] h-[78px] rounded-[5px] min-w-[78px]"><Link href="/blog-details"><Image src="/assets/images/news/post-1.jpg" className="w-full rounded-[5px]" alt="Image" width={78} height={78} priority /></Link></figure>
                                        <div className="text">
                                            <h5 className="text-[18px] font-semibold leading-[25px] mb-[15px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Forex Trading 101: A Beginner&apos;s Guide to the Currency Markets</Link></h5>
                                            <div className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase opacity-50 hover:opacity-100">By Admin</Link></div>
                                        </div>
                                    </article>

                                    <article className="relative xs:flex gap-[30px] pb-[30px] mb-8 border-b border-[#D1D7DD]">
                                        <figure className="image xs:mb-0 mb-3 w-[78px] h-[78px] rounded-[5px] min-w-[78px]"><Link href="/blog-details"><Image src="/assets/images/news/post-2.jpg" className="w-full rounded-[5px]" alt="Image" width={78} height={78} priority /></Link></figure>
                                        <div className="text">
                                            <h5 className="text-[18px] font-semibold leading-[25px] mb-[15px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">Why Risk Management is the Key to Long-Term Trading Success</Link></h5>
                                            <div className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase opacity-50 hover:opacity-100">By Admin</Link></div>
                                        </div>
                                    </article>

                                    <article className="relative xs:flex gap-[30px]">
                                        <figure className="image xs:mb-0 mb-3 w-[78px] h-[78px] rounded-[5px] min-w-[78px]"><Link href="/blog-details"><Image src="/assets/images/news/post-3.jpg" className="w-full rounded-[5px]" alt="Image" width={78} height={78} priority /></Link></figure>
                                        <div className="text">
                                            <h5 className="text-[18px] font-semibold leading-[25px] mb-[15px]"><Link href="/blog-details" className="text-title-color hover:text-yellow-500">How to Use Our Trading Platform: A Step-by-Step Walkthrough</Link></h5>
                                            <div className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase opacity-50 hover:opacity-100">By Admin</Link></div>
                                        </div>
                                    </article>
                                </div>
                            </div>
                            <div className="relative rounded-[20px] bg-white pt-10 xs:pr-10 pb-12 xs:pl-10 pr-7 pl-7">
                                <h3 className="text-[24px] leading-7 mb-10 text-title-color">Tags</h3>
                                <ul className="flow-root ml-[-6px] mr-[-6px]"> 
                                    <li className="ml-1.5 mr-1.5 mb-3 float-left"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-2 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-blue-600 hover:border-blue-600 duration-500">trading</Link></li>
                                    <li className="ml-1.5 mr-1.5 mb-3 float-left"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-2 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-blue-600 hover:border-blue-600 duration-500">WEB DESIGNS</Link></li>
                                    <li className="ml-1.5 mr-1.5 mb-3 float-left"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-2 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-blue-600 hover:border-blue-600 duration-500">forex</Link></li>
                                    <li className="ml-1.5 mr-1.5 mb-3 float-left"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-2 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-blue-600 hover:border-blue-600 duration-500">DATA SCIENCE</Link></li>
                                    <li className="ml-1.5 mr-1.5 mb-3 float-left"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-2 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-blue-600 hover:border-blue-600 duration-500">finance</Link></li>
                                    <li className="ml-1.5 mr-1.5 mb-3 float-left"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-2 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-blue-600 hover:border-blue-600 duration-500">money</Link></li>
                                    <li className="ml-1.5 mr-1.5 mb-3 float-left"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-2 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-blue-600 hover:border-blue-600 duration-500">Machine learning</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
