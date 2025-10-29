
import Layout from "@/src/components/layout/Layout";

import Image from "next/image";
import Link from "next/link";
export default function Blog_Details() {

    return (
        <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Blog - Details">
            <section className="relative sm:pt-[115px] pt-[70px] sm:pb-[115px] pb-[70px]">
                <div className="max-w-[1320px] mx-auto pl-[15px] pr-[15px]">

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[30px]">
                        <div className="md:mb-0 mb-10 md:col-span-8">
                            <div className="group p-[30px] bg-white rounded-[20px] sm:mb-20 mb-10">
                                <div className="image-box relative overflow-hidden rounded-[14px]">
                                    <figure className="image"><Image src="/assets/images/news/news-10.jpg" className="w-full" alt="Image" width={810} height={430} priority /></figure>
                                    <span className="category absolute top-0 right-0 bg-yellow-500 text-[12px] leading-[26px] font-semibold uppercase text-title-color pt-1.5 pb-1.5 pl-5 pr-5 rounded-tr-[12px] rounded-bl-[12px] z-10">Trading Guide</span>
                                </div>
                                <div className="lower-content pt-10 sm:pl-5 sm:pr-5 pb-5">
                                    <ul className="post-info mb-3.5 flex gap-6">
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-19 text-[18px] text-blue-600"></i><Link href="/blog-details" className="text-title-color hover:text-yellow-500 uppercase">By Admin</Link></li>
                                        <li className="flex items-center gap-3 text-[12px] leading-[26px] font-semibold uppercase text-title-color"><i className="icon-20 text-[18px] text-blue-600"></i>May 27, 2025</li>
                                    </ul>
                                    <h3 className="mb-[20px] text-[26px] leading-[34px] text-title-color">Forex Trading 101: A Beginner&apos;s Guide to the Currency Markets</h3>
                                    <p className="mb-6 dark:text-text-color">Empowering traders globally with secure and innovative trading solutions. Diam nec vehicula justo comyas. Orci tortor urna vitae tristique tellus in. Pharetra ac amet non in interdum pellent esque. Eleifend sit dui non nisl at leo viverra. Convallis auctor facilisi leo enim eget...</p>
                                    <p className="dark:text-text-color mb-9">Tempor dolor posuere urna nunc ullamcorper cras egestas massa. Proin mi fermentum amet scelerisque mauris dui tristique quisque. At a integer erat imperdiet risus hac. Morbi mi ac consequat ipsum nulla potenti. Sed tellus vestibulum ullamcorper tincidunt tristique. Accumsan arcu morbi sit euismod risus fringilla turpis consectetur. Molestie dolor rhoncus eleifend diam quis fringilla senectus odio.</p>
                                    <blockquote className="mb-10 bg-[#ECF2FB] rounded-[20px] text-center pt-12 sm:pr-20 pr-7 pb-12 sm:pl-20 pl-7">
                                        <div className="inline-block text-[40px] leading-[40px] text-yellow-500 mb-6"><i className="icon-15"></i></div>
                                        <p className="text=[18px] leading-[27px] font-medium text-title-color">Overall, my experience has been fairly positive. The platform is user-friendly, especially for someone like me who&apos;s relatively new to forex trading. The real-time charts and indicators are helpful, and I appreciate the educational resources they provide for beginners.</p>
                                    </blockquote>
                                    <p className="dark:text-text-color mb-6">Laoreet mauris aliquam lectus aliquam nulla mi odio nibh sit. Ligula laoreet gravida arcu netus eu diam massa posuere.</p>
                                    <p className="dark:text-text-color mb-10">Morbi augue posuere vestibulum a nisl egestas. Eget mi ipsum facilisi turpis. Dolor suspendisse semper velit velit lorem fringilla. Sit pellentesque non erat volutpat eros enim augue ut morbi. Morbi hendrerit lectus auctor consequat sit mauris lacus. Non pharetra ornare tempor nibh.</p>
                                    <div className="grid sm:gap-[30px] sm:grid-cols-2 items-center pb-12 border-b border-[#D1D7DD] mb-10">
                                        <figure className="image sm:mb-0 mb-7 rounded-[20px]"><Image src="/assets/images/news/news-14.jpg" className="w-full rounded-[20px]" alt="Image" width={367} height={208} priority /></figure>
                                        <ul className="relative">
                                            <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-[#ECF2FB] text-center rounded-full text-[12px] text-yellow-500"></i><span>Commission-Free</span></li>
                                            <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-[#ECF2FB] text-center rounded-full text-[12px] text-yellow-500"></i><span>Risk Management</span></li>
                                            <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-[#ECF2FB] text-center rounded-full text-[12px] text-yellow-500"></i><span>Market Insights</span></li>
                                            <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color mb-3.5"><i className="icon-13 w-8 h-8 leading-8 bg-[#ECF2FB] text-center rounded-full text-[12px] text-yellow-500"></i><span>24Hrs Trade Support</span></li>
                                            <li className="flex dark:text-white items-center gap-5 text-[20px] leading-[30px] font-medium text-title-color"><i className="icon-13 w-8 h-8 leading-8 bg-[#ECF2FB] text-center rounded-full text-[12px] text-yellow-500"></i><span>Secure &amp; Authentic</span></li>
                                        </ul>
                                    </div>

                                    <div className="sm:flex items-center justify-between">
                                        <ul className="flex items-center gap-3.5 sm:mb-0 mb-5">
                                            <li><span className="relative inline-block text-[15px] leading-[21px] text-title-color font-medium">Share This:</span></li>
                                            <li><Link href="/blog-details" className="text-[16px] text-[#CCCCCC] hover:text-yellow-500"><i className="icon-2"></i></Link></li>
                                            <li><Link href="/blog-details" className="text-[16px] text-[#CCCCCC] hover:text-yellow-500"><i className="icon-3"></i></Link></li>
                                            <li><Link href="/blog-details" className="text-[16px] text-[#CCCCCC] hover:text-yellow-500"><i className="icon-6"></i></Link></li>
                                        </ul>
                                        <ul className="xs:flex items-center gap-2.5">
                                            <li className="inline-block mb-2 xs:mb-0"><span className="relative inline-block text-[15px] leading-[21px] text-title-color font-medium">Tags:</span></li>
                                            <li className="inline-block mb-2 xs:mb-0"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-1.5 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-yellow-500 hover:border-yellow-500 duration-500">ACCOUNT</Link></li>
                                            <li className="inline-block mb-2 xs:mb-0"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-1.5 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-yellow-500 hover:border-yellow-500 duration-500">careers</Link></li>
                                            <li className="inline-block mb-2 xs:mb-0"><Link href="/blog-details" className="relative inline-block text-[12px] leading-[26px] uppercase font-semibold text-title-color pt-1.5 pb-1.5 pl-4 pr-4 border border-[#D9D9D9] rounded-[6px] hover:text-white hover:bg-yellow-500 hover:border-yellow-500 duration-500">trading</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="relative">
                                <h3 className="mb-7 text-[26px] leading-[34px] text-title-color">Leave A Comment</h3>
                                <form action="/blog-details" method="post">
                                    <div className="grid grid-cols-1 lg:grid-cols-12 sm:gap-[30px]">
                                        <div className="sm:col-span-6 relative form-group sm:mb-2.5 mb-7">
                                            <label className="relative block mb-[15px]">Full Name</label>
                                            <input type="text" name="fullname" required className="!border-[#D1D7DD] focus:!border-yellow-500" />
                                        </div>
                                        <div className="sm:col-span-6 relative form-group sm:mb-2.5 mb-7">
                                            <label className="relative block mb-[15px]">Email</label>
                                            <input type="email" name="email" required className="!border-[#D1D7DD] focus:!border-yellow-500" />
                                        </div>
                                        <div className="sm:col-span-12 relative form-group sm:mb-2.5 mb-7">
                                            <label className="relative block mb-[15px]">Message</label>
                                            <textarea name="message" className="!border-[#D1D7DD] focus:!border-yellow-500 !h-[156px] resize-none"></textarea>
                                        </div>
                                        <div className="sm:col-span-12 relative form-group mb-0">
                                            <button type="submit" className="theme-btn duration-500">Send Message</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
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
