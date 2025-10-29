
import ContactForm from "@/src/components/elements/ContactForm";
import Layout from "@/src/components/layout/Layout";
import Download from "@/src/components/sections/home1/Download";
import Faq from "@/src/components/sections/InnerPage/Faq";


import Link from "next/link";
export default function Contact_Page() {

    return (
        <Layout headerStyle={2} footerStyle={1} breadcrumbTitle="Contact us">
            <section className="sm:pt-[115px] pt-[65px] sm:pb-[115px] pb-[70px]">
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    
                    <div className="sm:pb-[80px] pb-[50px]">
                        <div className="sec-title text-center mb-14">
                            <div className="sub-title relative pb-9 mb-6">
                                <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                                <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                                <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                            </div>
                            <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">Get in touch with us for <br />a better future</h2>
                        </div>
                        <div className="grid lg:grid-cols-3 sm:gap-[30px] sm:grid-cols-2">
                            <div className="relative sm:mb-0 mb-[30px] border border-[#D1D7DD] rounded-[30px] sm:p-[60px] p-[30px]">
                                <div className="text-7xl dark:text-white text-title-color mb-9 leading-20"><i className="icon-28"></i></div>
                                <h3 className="text-[28px] leading-9 text-title-color mb-5 dark:text-white">our office</h3>
                                <p className="mb-12">Suite # 369, Westview Road, <br />New York 12345</p>
                                <div className="flex items-center gap-5">
                                    <Link href="https://www.google.com/maps" target="_blank" className="relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                    <Link href="https://www.google.com/maps" target="_blank" className="text-[12px] leading-[26px] uppercase font-semibold underline hover:text-yellow-500 dark:text-white">View on map</Link>
                                </div>
                            </div>

                            <div className="relative sm:mb-0 mb-[30px] border border-[#D1D7DD] rounded-[30px] sm:p-[60px] p-[30px]">
                                <div className="text-7xl dark:text-white text-title-color mb-9 leading-20"><i className="icon-29"></i></div>
                                <h3 className="text-[28px] leading-9 text-title-color mb-5 dark:text-white">Existing Clients</h3>
                                <p className="mb-[2px] text-title-color dark:text-white">Reach out via email</p>
                                <Link href="mailto:trading-fx@example.com" className="text-[18px] leading-[22px] inline-block font-semibold text-title-color mb-[30px] dark:text-white hover:text-yellow-500">trading-fx@example.com</Link>
                                <p className="mb-[2px] text-title-color dark:text-white">Get 24/7 Support</p>
                                <Link href="tel:9992223456" className="text-[18px] leading-[22px] inline-block font-semibold text-title-color dark:text-white hover:text-yellow-500">Call us (999) 222 3456</Link>
                            </div>

                            <div className="relative sm:mb-0 mb-[30px] border border-[#D1D7DD] rounded-[30px] sm:p-[60px] p-[30px]">
                                <div className="text-7xl dark:text-white text-title-color mb-9 leading-20"><i className="icon-30"></i></div>
                                <h3 className="text-[28px] leading-9 text-title-color mb-5 dark:text-white">new accounts</h3>
                                <p className="mb-[2px] text-title-color dark:text-white">Reach out via email</p>
                                <Link href="mailto:trading-fx@example.com" className="text-[18px] leading-[22px] inline-block font-semibold text-title-color mb-[30px] dark:text-white hover:text-yellow-500">trading-fx@example.com</Link>
                                <p className="mb-[2px] text-title-color dark:text-white">Get 24/7 Support</p>
                                <Link href="tel:9992223456" className="text-[18px] leading-[22px] inline-block font-semibold text-title-color dark:text-white hover:text-yellow-500">Call us (999) 222 3456</Link>
                            </div>
                        </div>
                    </div>
                    
                    <Faq/>
                    
                    <div className="relative">
                        <div className="relative border border-[#D1D7DD] rounded-[30px] sm:p-[60px] p-[30px]">
                            <h2 className="text-[33px] leading-10 mb-9 text-title-color dark:text-white">send a message</h2>
                            <ContactForm/>
                        </div>
                    </div>
                </div>
            </section>
            <Download/>
        </Layout>
    )
}
