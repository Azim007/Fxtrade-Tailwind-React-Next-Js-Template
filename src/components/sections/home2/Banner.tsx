'use client'

import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import Link from "next/link";
import "swiper/css/effect-fade";

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation, EffectFade],
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },

  // ✅ Enable Fade Effect
  effect: "fade",
  fadeEffect: {
    crossFade: true,
  },
};

export default function Banner() {
  return (
    <>
        <section className="banner-two relative">
            <Swiper {...swiperOptions} className="banner-carousel">
                <SwiperSlide className="swiper-slide">
                    <div className="relative sm:pt-[123px] pt-20 sm:pb-[122px] pb-20 bg-[rgba(236,242,251,1)] dark:bg-theme-dark">
                        <div className="absolute md:block hidden top-0 right-0 w-1/2 h-full bg-no-repeat bg-cover bg-center" style={{ backgroundImage: "url(/assets/images/banner/banner-1.jpg)" }}></div>
                        <div className="absolute dark:opacity-5 left-1/4 top-0 w-full h-full bg-no-repeat bg-center -translate-x-1/2 animate-pulse dark:animate-none" style={{ backgroundImage: "url(/assets/images/shape/shape-10.png)" }}></div>
                        <div className="shape absolute top-[110px] left-[55px] w-12 h-[84px] bg-no-repeat animate-bounce" style={{ backgroundImage: "url(/assets/images/shape/shape-11.png)" }}></div>
                        <div className="absolute right-16 bottom-14 w-[54px] h-[105px] bg-no-repeat animate-bounce duration-1000" style={{ backgroundImage: "url(/assets/images/shape/shape-3.png)" }}></div>
                        <div className="max-w-[1660px] pl-[15px] pr-[15px] w-full mx-auto">
                            <div className="grid lg:grid-cols-2">
                                <div className="relative xl:mb-0 mb-10">
                                    <div className="max-w-[650px]">
                                        <h2 className="sm:text-[60px] dark:text-white text-[36px] leading-11 relative sm:leading-[72px] mb-10 text-title-color [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] capitalize">The premier platform for <span className="relative inline-block bg-gradient-to-b from-[#0F172A] to-[#91B1FF] text-transparent bg-clip-text">secure & real-time</span> trading growth</h2>
                                        <div className="sm:flex block relative justify-between gap-8 [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] z-10">
                                            <p className="text-[20px] sm:mb-0 mb-7 leading-[33px] sm:max-w-[370px]">Gain insights, access powerful tools, and trade with confidence on one of the most trusted platforms in the industry.</p>
                                            <Link href="/index-2" className="relative inline-block w-[76px] h-[76px] leading-20 rounded-full text-center bg-yellow-500 text-2xl text-theme-dark sm:bottom-0 before:absolute before:top-0 before:right-4 before:w-full before:h-full before:border-2 before:border-blue-600 before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-blue-600 after:duration-500 before:duration-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                        </div>
                                    </div>
                                    <figure className="lg:absolute lg:right-[-140px] lg:bottom-[-32px] rounded-[20px] shadow-[4px_8px_25px_-2px_rgba(0,0,0,0.1)] max-w-[213px] xl:mb-0 mt-7"><Image src="/assets/images/resource/dashboard-2.jpg" className="w-full rounded-[20px] min-w-[213px]" alt="Image" width={213} height={242} priority /></figure>
                                </div>
                                <div className="relative">
                                    <div className="xl:inline-flex relative sm:inline-block items-center gap-7 lg:top-[-60px] lg:left-21 p-[25px] bg-[rgba(15,23,42,0.40)] rounded-[20px]">

                                        <ul className="flex items-center mb-3">
                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-1.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-2.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-3.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] rounded-full border-4 border-white bg-theme-dark"><Image src="/assets/images/resource/clients-4.png" className="w-full opacity-45" alt="Image" width={53} height={53} priority /><span className="absolute left-0 top-0 w-full h-full flex items-center justify-center text-3xl text-white font-semibold z-10">+</span></li>
                                        </ul>

                                        <div className="relative">
                                            <h3 className="text-[28px] font-semibold text-white leading-9 mb-0.5">160k+</h3>
                                            <span className="relative block text-[12px] leading-6 font-semibold text-white uppercase">Realtime Users</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide">
                    <div className="relative sm:pt-[123px] pt-20 sm:pb-[122px] pb-20 bg-[rgba(236,242,251,1)] dark:bg-theme-dark">
                        <div className="absolute md:block hidden top-0 right-0 w-1/2 h-full bg-no-repeat bg-cover bg-center" style={{ backgroundImage: "url(/assets/images/banner/banner-2.jpg)" }}></div>
                        <div className="absolute dark:opacity-5 left-1/4 top-0 w-full h-full bg-no-repeat bg-center -translate-x-1/2 animate-pulse dark:animate-none" style={{ backgroundImage: "url(/assets/images/shape/shape-10.png)" }}></div>
                        <div className="shape absolute top-[110px] left-[55px] w-12 h-[84px] bg-no-repeat animate-bounce" style={{ backgroundImage: "url(/assets/images/shape/shape-11.png)" }}></div>
                        <div className="absolute right-16 bottom-14 w-[54px] h-[105px] bg-no-repeat animate-bounce duration-1000" style={{ backgroundImage: "url(/assets/images/shape/shape-3.png)" }}></div>
                        <div className="max-w-[1660px] pl-[15px] pr-[15px] w-full mx-auto">
                            <div className="grid lg:grid-cols-2">
                                <div className="relative xl:mb-0 mb-10">
                                    <div className="max-w-[650px]">
                                        <h2 className="sm:text-[60px] dark:text-white text-[36px] leading-11 relative sm:leading-[72px] mb-10 text-title-color [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] capitalize">The premier platform for <span className="relative inline-block bg-gradient-to-b from-[#0F172A] to-[#91B1FF] text-transparent bg-clip-text">secure & real-time</span> trading growth</h2>
                                        <div className="sm:flex block relative justify-between gap-8 [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] z-10">
                                            <p className="text-[20px] sm:mb-0 mb-7 leading-[33px] sm:max-w-[370px]">Gain insights, access powerful tools, and trade with confidence on one of the most trusted platforms in the industry.</p>
                                            <Link href="/index-2" className="relative inline-block w-[76px] h-[76px] leading-20 rounded-full text-center bg-yellow-500 text-2xl text-theme-dark sm:bottom-0 before:absolute before:top-0 before:right-4 before:w-full before:h-full before:border-2 before:border-blue-600 before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-blue-600 after:duration-500 before:duration-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                        </div>
                                    </div>
                                    <figure className="lg:absolute lg:right-[-140px] lg:bottom-[-32px] rounded-[20px] shadow-[4px_8px_25px_-2px_rgba(0,0,0,0.1)] max-w-[213px] xl:mb-0 mt-7"><Image src="/assets/images/resource/dashboard-2.jpg" className="w-full rounded-[20px] min-w-[213px]" alt="Image" width={213} height={242} priority /></figure>
                                </div>
                                <div className="relative">
                                    <div className="xl:inline-flex relative sm:inline-block items-center gap-7 lg:top-[-60px] lg:left-21 p-[25px] bg-[rgba(15,23,42,0.40)] rounded-[20px]">

                                        <ul className="flex items-center mb-3">
                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-1.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-2.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-3.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] rounded-full border-4 border-white bg-theme-dark"><Image src="/assets/images/resource/clients-4.png" className="w-full opacity-45" alt="Image" width={53} height={53} priority /><span className="absolute left-0 top-0 w-full h-full flex items-center justify-center text-3xl text-white font-semibold z-10">+</span></li>
                                        </ul>

                                        <div className="relative">
                                            <h3 className="text-[28px] font-semibold text-white leading-9 mb-0.5">160k+</h3>
                                            <span className="relative block text-[12px] leading-6 font-semibold text-white uppercase">Realtime Users</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide">
                    <div className="relative sm:pt-[123px] pt-20 sm:pb-[122px] pb-20 bg-[rgba(236,242,251,1)] dark:bg-theme-dark">
                        <div className="absolute md:block hidden top-0 right-0 w-1/2 h-full bg-no-repeat bg-cover bg-center" style={{ backgroundImage: "url(/assets/images/banner/banner-1.jpg)" }}></div>
                        <div className="absolute dark:opacity-5 left-1/4 top-0 w-full h-full bg-no-repeat bg-center -translate-x-1/2 animate-pulse dark:animate-none" style={{ backgroundImage: "url(/assets/images/shape/shape-10.png)" }}></div>
                        <div className="shape absolute top-[110px] left-[55px] w-12 h-[84px] bg-no-repeat animate-bounce" style={{ backgroundImage: "url(/assets/images/shape/shape-11.png)" }}></div>
                        <div className="absolute right-16 bottom-14 w-[54px] h-[105px] bg-no-repeat animate-bounce duration-1000" style={{ backgroundImage: "url(/assets/images/shape/shape-3.png)" }}></div>
                        <div className="max-w-[1660px] pl-[15px] pr-[15px] w-full mx-auto">
                            <div className="grid lg:grid-cols-2">
                                <div className="relative xl:mb-0 mb-10">
                                    <div className="max-w-[650px]">
                                        <h2 className="sm:text-[60px] dark:text-white text-[36px] leading-11 relative sm:leading-[72px] mb-10 text-title-color [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] capitalize">The premier platform for <span className="relative inline-block bg-gradient-to-b from-[#0F172A] to-[#91B1FF] text-transparent bg-clip-text">secure & real-time</span> trading growth</h2>
                                        <div className="sm:flex block relative justify-between gap-8 [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] z-10">
                                            <p className="text-[20px] sm:mb-0 mb-7 leading-[33px] sm:max-w-[370px]">Gain insights, access powerful tools, and trade with confidence on one of the most trusted platforms in the industry.</p>
                                            <Link href="/index-2" className="relative inline-block w-[76px] h-[76px] leading-20 rounded-full text-center bg-yellow-500 text-2xl text-theme-dark sm:bottom-0 before:absolute before:top-0 before:right-4 before:w-full before:h-full before:border-2 before:border-blue-600 before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-blue-600 after:duration-500 before:duration-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                        </div>
                                    </div>
                                    <figure className="lg:absolute lg:right-[-140px] lg:bottom-[-32px] rounded-[20px] shadow-[4px_8px_25px_-2px_rgba(0,0,0,0.1)] max-w-[213px] xl:mb-0 mt-7"><Image src="/assets/images/resource/dashboard-2.jpg" className="w-full rounded-[20px] min-w-[213px]" alt="Image" width={213} height={242} priority /></figure>
                                </div>
                                <div className="relative">
                                    <div className="xl:inline-flex relative sm:inline-block items-center gap-7 lg:top-[-60px] lg:left-21 p-[25px] bg-[rgba(15,23,42,0.40)] rounded-[20px]">

                                        <ul className="flex items-center mb-3">
                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-1.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-2.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-3.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] rounded-full border-4 border-white bg-theme-dark"><Image src="/assets/images/resource/clients-4.png" className="w-full opacity-45" alt="Image" width={53} height={53} priority /><span className="absolute left-0 top-0 w-full h-full flex items-center justify-center text-3xl text-white font-semibold z-10">+</span></li>
                                        </ul>

                                        <div className="relative">
                                            <h3 className="text-[28px] font-semibold text-white leading-9 mb-0.5">160k+</h3>
                                            <span className="relative block text-[12px] leading-6 font-semibold text-white uppercase">Realtime Users</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide">
                    <div className="relative sm:pt-[123px] pt-20 sm:pb-[122px] pb-20 bg-[rgba(236,242,251,1)] dark:bg-theme-dark">
                        <div className="absolute md:block hidden top-0 right-0 w-1/2 h-full bg-no-repeat bg-cover bg-center" style={{ backgroundImage: "url(/assets/images/banner/banner-2.jpg)" }}></div>
                        <div className="absolute dark:opacity-5 left-1/4 top-0 w-full h-full bg-no-repeat bg-center -translate-x-1/2 animate-pulse dark:animate-none" style={{ backgroundImage: "url(/assets/images/shape/shape-10.png)" }}></div>
                        <div className="shape absolute top-[110px] left-[55px] w-12 h-[84px] bg-no-repeat animate-bounce" style={{ backgroundImage: "url(/assets/images/shape/shape-11.png)" }}></div>
                        <div className="absolute right-16 bottom-14 w-[54px] h-[105px] bg-no-repeat animate-bounce duration-1000" style={{ backgroundImage: "url(/assets/images/shape/shape-3.png)" }}></div>
                        <div className="max-w-[1660px] pl-[15px] pr-[15px] w-full mx-auto">
                            <div className="grid lg:grid-cols-2">
                                <div className="relative xl:mb-0 mb-10">
                                    <div className="max-w-[650px]">
                                        <h2 className="sm:text-[60px] dark:text-white text-[36px] leading-11 relative sm:leading-[72px] mb-10 text-title-color [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] capitalize">The premier platform for <span className="relative inline-block bg-gradient-to-b from-[#0F172A] to-[#91B1FF] text-transparent bg-clip-text">secure & real-time</span> trading growth</h2>
                                        <div className="sm:flex block relative justify-between gap-8 [.swiper-slide-active_&]:opacity-100 opacity-0 duration-1000 transition delay-[1000ms] z-10">
                                            <p className="text-[20px] sm:mb-0 mb-7 leading-[33px] sm:max-w-[370px]">Gain insights, access powerful tools, and trade with confidence on one of the most trusted platforms in the industry.</p>
                                            <Link href="/index-2" className="relative inline-block w-[76px] h-[76px] leading-20 rounded-full text-center bg-yellow-500 text-2xl text-theme-dark sm:bottom-0 before:absolute before:top-0 before:right-4 before:w-full before:h-full before:border-2 before:border-blue-600 before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-blue-600 after:duration-500 before:duration-500 sm:before:block before:hidden"><i className="icon-8"></i></Link>
                                        </div>
                                    </div>
                                    <figure className="lg:absolute lg:right-[-140px] lg:bottom-[-32px] rounded-[20px] shadow-[4px_8px_25px_-2px_rgba(0,0,0,0.1)] max-w-[213px] xl:mb-0 mt-7"><Image src="/assets/images/resource/dashboard-2.jpg" className="w-full rounded-[20px] min-w-[213px]" alt="Image" width={213} height={242} priority /></figure>
                                </div>
                                <div className="relative">
                                    <div className="xl:inline-flex relative sm:inline-block items-center gap-7 lg:top-[-60px] lg:left-21 p-[25px] bg-[rgba(15,23,42,0.40)] rounded-[20px]">

                                        <ul className="flex items-center mb-3">
                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-1.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-2.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-3.png" className="rounded-full w-full" alt="Image" width={53} height={53} priority /></li>

                                            <li className="relative inline-block w-[53px] h-[53px] rounded-full border-4 border-white bg-theme-dark"><Image src="/assets/images/resource/clients-4.png" className="w-full opacity-45" alt="Image" width={53} height={53} priority /><span className="absolute left-0 top-0 w-full h-full flex items-center justify-center text-3xl text-white font-semibold z-10">+</span></li>
                                        </ul>

                                        <div className="relative">
                                            <h3 className="text-[28px] font-semibold text-white leading-9 mb-0.5">160k+</h3>
                                            <span className="relative block text-[12px] leading-6 font-semibold text-white uppercase">Realtime Users</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>
    </>
  )
}
