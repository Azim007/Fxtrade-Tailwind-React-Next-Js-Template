
'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Image from "next/image";
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Pagination
    pagination: {
        el: '.single-column-pagination',
        clickable: true,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        575: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        767: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        991: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1199: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1350: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
    }
}

export default function Testimonial() {
  return (
    <>
        <section className="testimonial-section sm:pt-[115px] sm:pb-[120px] pb-[70px] pt-[65px]">
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="sec-title text-center mb-15 wow fadeInUp overflow-hidden">
                    <div className="sub-title relative pb-9 mb-6">
                        <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                        <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                        <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                    </div>
                    <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">what traders&apos; are saying</h2>
                </div>

                <div className="relative max-w-[1070px] mx-auto overflow-hidden">
                    <Swiper {...swiperOptions} className="single-column-carousel">
                        <SwiperSlide>
                            <div className="sm:flex sm:gap-10 md:gap-20">
                                <figure className="image min-w-[302px] w-[302px] rounded-[30px]"><Image src="/assets/images/resource/testimonial-1.jpg" className="w-full rounded-[30px]" alt="Image" width={302} height={304} priority /></figure>
                                <div className="relative pt-4 w-full">
                                    <div className="icon-box dark:text-white sm:absolute relative block leading-[70px] sm:top-2.5 right-0 text-[70px] text-title-color mb-4 sm:mb-0"><i className="icon-15"></i></div>
                                    <h4 className="text-[20px] dark:text-white leading-[30px] font-medium text-title-color">Adam J. Hilton</h4>
                                    <span className="designation dark:text-white relative block text-[12px] leading-[26px] font-semibold uppercase text-[#444444] mb-2.5">Senior trader</span>
                                    <ul className="flex items-center gap-1 mb-8">
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                    </ul>
                                    <p>FXTrade helped me take my trading to the next level. The interface is intuitive, the support is unmatched, and I love the speed of execution. Mobile compatibility is another hallmark of a high-quality forex trading platform.</p>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="sm:flex sm:gap-10 md:gap-20">
                                <figure className="image min-w-[302px] w-[302px] rounded-[30px]"><Image src="/assets/images/resource/testimonial-1.jpg" className="w-full rounded-[30px]" alt="Image" width={302} height={304} priority /></figure>
                                <div className="relative pt-4 w-full">
                                    <div className="icon-box dark:text-white sm:absolute relative block leading-[70px] sm:top-2.5 right-0 text-[70px] text-title-color mb-4 sm:mb-0"><i className="icon-15"></i></div>
                                    <h4 className="text-[20px] dark:text-white leading-[30px] font-medium text-title-color">Adam J. Hilton</h4>
                                    <span className="designation dark:text-white relative block text-[12px] leading-[26px] font-semibold uppercase text-[#444444] mb-2.5">Senior trader</span>
                                    <ul className="flex items-center gap-1 mb-8">
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                    </ul>
                                    <p>FXTrade helped me take my trading to the next level. The interface is intuitive, the support is unmatched, and I love the speed of execution. Mobile compatibility is another hallmark of a high-quality forex trading platform.</p>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="sm:flex sm:gap-10 md:gap-20">
                                <figure className="image min-w-[302px] w-[302px] rounded-[30px]"><Image src="/assets/images/resource/testimonial-1.jpg" className="w-full rounded-[30px]" alt="Image" width={302} height={304} priority /></figure>
                                <div className="relative pt-4 w-full">
                                    <div className="icon-box sm:absolute relative block leading-[70px] sm:top-2.5 right-0 text-[70px] text-title-color mb-4 sm:mb-0 dark:text-white"><i className="icon-15"></i></div>
                                    <h4 className="text-[20px] leading-[30px] font-medium text-title-color dark:text-white">Adam J. Hilton</h4>
                                    <span className="designation dark:text-white relative block text-[12px] leading-[26px] font-semibold uppercase text-[#444444] mb-2.5">Senior trader</span>
                                    <ul className="flex items-center gap-1 mb-8">
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                        <li className="text-[18px] text-yellow-500"><i className="icon-7"></i></li>
                                    </ul>
                                    <p>FXTrade helped me take my trading to the next level. The interface is intuitive, the support is unmatched, and I love the speed of execution. Mobile compatibility is another hallmark of a high-quality forex trading platform.</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                    <div className="single-column-pagination absolute md:!left-[380px] sm:!left-[342px] !bottom-0 z-20 sm:flex items-center w-max gap-4 hidden"></div>
                </div>
            </div>
        </section>
    </>
  )
}
