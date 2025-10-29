import Image from "next/image";
import Link from "next/link";

export default function Chooseus() {
  return (
    <>
        <section className="relative sm:pt-[127px] pt-[75px] sm:pb-[115px] pb-[70px]">
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="grid md:gap-[30px] md:grid-cols-2 items-end">
                    <div className="mr-10">
                        <div className="sec-title mb-[25px] wow fadeInUp">
                            <div className="sub-title relative pb-9 mb-6">
                                <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                                <div className="shape absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                            </div>
                            <h2 className="sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white capitalize">wide range of forex trading accounts</h2>
                        </div>

                        <p className="mb-20 wow fadeInUp">Whether you&apos;re a beginner or a seasoned trader, our accounts are designed to match your trading style and goals.</p>

                        <div className="inner-box pb-10">
                            <div className="single-item wow fadeInUp mb-[55px]">
                                <h5 className="text-[18px] leading-[22px] font-semibold text-title-color dark:text-white mb-2.5 capitalize">Trades executed in less than 1 second</h5>
                                <h2 className="text-[80px] leading-[96px] font-semibold text-yellow-500">98%</h2>
                            </div>
                            <div className="single-item wow fadeInUp mb-[55px]">
                                <h5 className="text-[18px] leading-[22px] font-semibold text-title-color dark:text-white mb-2.5 capitalize">Customer trusted score</h5>
                                <h2 className="text-[80px] leading-[96px] font-semibold text-yellow-500">#1</h2>
                            </div>
                            <div className="single-item wow fadeInUp">
                                <h5 className="text-[18px] leading-[22px] font-semibold text-title-color dark:text-white mb-2.5 capitalize">demo accounts created in 2025</h5>
                                <h2 className="text-[80px] leading-[96px] font-semibold text-yellow-500">2.5k+</h2>
                            </div>
                        </div>
                    </div>

                    <div className="inner-box sm:pt-[55px] pt-0 sm:pb-[55px] pb-0 sm:border-l sm:border-[#D1D7DD] dark:border-[rgba(255,255,255,0.15)]">
                        <div className="single-item wow fadeInUp sm:flex items-center gap-[50px] group pb-[65px] mb-[65px] border-b border-[#D1D7DD] sm:pl-[65px] pl-0 dark:border-[rgba(255,255,255,0.15)]">
                            <div className="image-box relative min-w-[190px] w-[190px] sm:mb-0 mb-4">
                                <figure className="image rounded-[20px] bg-black"><Image src="/assets/images/resource/chooseus-1.jpg" alt="Image" className="w-full rounded-[20px] duration-500 group-hover:opacity-45" width={190} height={163} priority /></figure>
                                <Link href="/" className="absolute left-[50%] top-[50%] ml-[-27px] mt-[-27px] inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden scale-0 group-hover:scale-100"><i className="icon-8"></i></Link>
                            </div>
                            <div className="relative">
                                <h3 className="text-[28px] leading-9 font-semibold mb-[17px]"><Link href="/" className="text-title-color hover:text-yellow-500 capitalize">Standard Account</Link></h3>
                                <p>Ideal for everyday traders looking for flexibility and low spreads in today&apos;s rapidly evolving financial landscape market.</p>
                            </div>
                        </div>

                        <div className="single-item wow fadeInUp sm:flex items-center gap-[50px] group pb-[65px] mb-[65px] border-b border-[#D1D7DD] sm:pl-[65px] pl-0 dark:border-[rgba(255,255,255,0.15)]">
                            <div className="image-box relative min-w-[190px] w-[190px] sm:mb-0 mb-4">
                                <figure className="image rounded-[20px] bg-black"><Image src="/assets/images/resource/chooseus-2.jpg" alt="Image" className="w-full rounded-[20px] duration-500 group-hover:opacity-45" width={190} height={163} priority /></figure>
                                <Link href="/" className="absolute left-[50%] top-[50%] ml-[-27px] mt-[-27px] inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden scale-0 group-hover:scale-100"><i className="icon-8"></i></Link>
                            </div>
                            <div className="relative">
                                <h3 className="text-[28px] leading-9 font-semibold mb-[17px]"><Link href="/" className="text-title-color hover:text-yellow-500 capitalize">premium trade Account</Link></h3>
                                <p>Designed for high-volume traders who want priority support and premium tools, aspiring traders and seasoned investors.</p>
                            </div>
                        </div>

                        <div className="single-item wow fadeInUp sm:flex items-center gap-[50px] group sm:pl-[65px] pl-0 dark:border-[rgba(255,255,255,0.15)]">
                            <div className="image-box relative min-w-[190px] w-[190px] sm:mb-0 mb-4">
                                <figure className="image rounded-[20px] bg-black"><Image src="/assets/images/resource/chooseus-3.jpg" alt="Image" className="w-full rounded-[20px] duration-500 group-hover:opacity-45" width={190} height={163} priority /></figure>
                                <Link href="/" className="absolute left-[50%] top-[50%] ml-[-27px] mt-[-27px] inline-block w-[54px] h-[54px] leading-[54px] rounded-full text-center text-base text-white sm:bottom-0 before:absolute before:top-0 before:right-3 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] group-hover:border-white before:rounded-full before:z-[-1] z-10 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: sm:before:block before:hidden scale-0 group-hover:scale-100"><i className="icon-8"></i></Link>
                            </div>
                            <div className="relative">
                                <h3 className="text-[28px] leading-9 font-semibold mb-[17px]"><Link href="/" className="text-title-color hover:text-yellow-500 capitalize">commission Account</Link></h3>
                                <p>Raw spreads and commission-based pricing for maximum transparency - all within a user-friendly interface.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
