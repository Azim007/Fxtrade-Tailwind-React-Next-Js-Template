
'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
import Link from "next/link";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Navigation
    navigation: {
        nextEl: '.four-column-prev-btn',
        prevEl: '.four-column-next-btn',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    }
}

export default function Trade() {
  return (
    <>
        <section className="trade-section">
            <div className="max-w-[1630px] w-full mx-auto  sm:pt-[115px] pt-[65px] relative before:bg-theme-dark dark:before:bg-black before:rounded-[30px] before:absolute before:content-[''] before:w-full before:h-[calc(100%-237px)] before:left-0 before:top-0">

                <span className="big-text text-[200px] leading-[140px] font-bold text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#2B3D68] absolute left-[105px] top-[110px] md:block hidden">FXTrade</span>

                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-end mb-16">
                        <div className="sec-title md:mb-0 mb-10 md:col-span-6 wow fadeInUp">
                            <div className="sub-title relative pb-9 mb-6">
                                <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                                <div className="shape-light absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                            </div>
                            <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-white font-semibold dark:text-white">forex trading accounts</h2>
                        </div>
                        <div className="title-text md:col-span-6 wow fadeInUp">
                            <p className="text-white relative">Your edge in the global markets starts with these powerful advantages - A professional forex platform not only provides access to major and minor currency pairs but also delivers essential trading tools.</p>
                        </div>
                    </div>

                    <div className="overflow-hidden">
                        <Swiper {...swiperOptions} className="four-column-carousel">
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-1.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">demo account</Link></h3>
                                        <p className="text-white">Practice without risk</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-2.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">standard account</Link></h3>
                                        <p className="text-white">Traditional retail trading</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-3.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">premium account</Link></h3>
                                        <p className="text-white">Direct market access</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-4.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">commission account</Link></h3>
                                        <p className="text-white">Get passive investement</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-1.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">demo account</Link></h3>
                                        <p className="text-white">Practice without risk</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-2.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">standard account</Link></h3>
                                        <p className="text-white">Traditional retail trading</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-3.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">premium account</Link></h3>
                                        <p className="text-white">Direct market access</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="trading-block relative">
                                    <figure className="image relative rounded-[20px] overflow-hidden before:absolute before:content-[''] before:w-full before:h-3/4 before:left-0 before:bottom-0 before:z-10 before:bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]"><Image src="/assets/images/resource/trade-4.jpg" className="w-full rounded-[20px]" alt="Image" width={300} height={400} priority /></figure>
                                    <div className="absolute left-t bottom-0 z-20 pl-11 pb-11">
                                        <h3 className="text-[22px] capitalize leading-[26px] mb-2"><Link href="/trade-details" className="text-white hover:text-yellow-500">commission account</Link></h3>
                                        <p className="text-white">Get passive investement</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                        <div className="nav-btn flex item-center gap-12 justify-center pt-18">
                            <button type="button" className="four-column-prev-btn relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute before:top-0 before:left-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 dark:after:bg-blue-500 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 after:duration-500 sm:before:block before:hidden"><i className="icon-23"></i></button>
                            <button type="button" className="four-column-next-btn relative inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center bg-yellow-500 text-base text-white sm:bottom-0 before:absolute dark:after:bg-blue-500 before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] hover:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white duration-500 after:absolute after:left-0 after:top-0 after:bg-theme-dark after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-yellow-500 sm:before:block before:hidden after:duration-500"><i className="icon-8"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
