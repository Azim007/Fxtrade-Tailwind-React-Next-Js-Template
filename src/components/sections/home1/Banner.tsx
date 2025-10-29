import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  return (
    <>
        <section className="banner-section relative">
            <div className="max-w-[1630px] w-full mx-auto">
                <div className="relative bg-theme-dark rounded-4xl xl:pt-[90px] xl:pb-[230px] pt-[90px] pb-[100px] xl:pl-[120px] xl:pr-[120px] md:pl-[30px] md:pr-[30px] sm:pl-[30px] sm:pr-[30px] overflow-hidden pl-7 pr-7">

                    <div className="anim-box delay-500 xl:block sm:hidden">
                        <div className="absolute top-[70px] right-[470px]"><Image src="/assets/images/icons/icon-1.png" alt="Icon" width={15} height={15} priority /></div>
                        <div className="absolute top-[105px] right-[470px]"><Image src="/assets/images/icons/icon-1.png" alt="Icon" width={15} height={15} priority /></div>
                        <div className="absolute top-[140px] right-[470px]"><Image src="/assets/images/icons/icon-1.png" alt="Icon" width={15} height={15} priority /></div>
                        <div className="absolute top-[105px] right-[440px]"><Image src="/assets/images/icons/icon-1.png" alt="Icon" width={15} height={15} priority /></div>
                    </div>

                    <div>
                        <div className="absolute left-0 top-0 w-full h-full bg-cover bg-no-repeat animate-pulse" style={{ backgroundImage: "url(/assets/images/shape/shape-2.png)" }}></div>

                        <div className="absolute left-24 bottom-14 w-[54px] h-[105px] bg-no-repeat animate-bounce duration-1000" style={{ backgroundImage: "url(/assets/images/shape/shape-3.png)" }}></div>

                        <figure className="absolute sm:flex hidden justify-center left-0 bottom-0 w-full text-center wow fadeInUp"><Image src="/assets/images/banner/banner-img-1.png" alt="Image" width={755} height={700} priority /></figure>
                    </div>

                    <div className="relative">
                        <div className="relative max-w-[600px] xl:mb-0 sm:mb-7">
                            <h2 className="text-[30px] leading-10 xl:text-[64px] sm:text-4xl xl:leading-[77px] sm:leading-11 text-white font-semibold mb-12">Trading & Forex Experts for <span className="text-yellow-500">Financial Growth</span></h2>
                            <div className="xl:flex sm:block items-center gap-7 mb-2.5">

                                <ul className="flex items-center mb-3">
                                    <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-1.png" alt="Icon" width={53} height={53} className="rounded-full w-full" priority /></li>

                                    <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-2.png" alt="Icon" width={53} height={53} className="rounded-full w-full" priority /></li>

                                    <li className="relative inline-block w-[53px] h-[53px] mr-[-15px] border-4 border-white rounded-full bg-white"><Image src="/assets/images/resource/clients-3.png" alt="Icon" width={53} height={53} className="rounded-full w-full" priority /></li>

                                    <li className="relative inline-block w-[53px] h-[53px] rounded-full border-4 border-white bg-theme-dark"><Image src="/assets/images/resource/clients-1.png" alt="Icon" width={53} height={53} className="opacity-45 w-full" priority /><span className="absolute left-0 top-0 w-full h-full flex items-center justify-center text-3xl text-white font-semibold z-10">+</span></li>
                                </ul>

                                <div className="relative">
                                    <h3 className="text-[28px] font-semibold text-white leading-9 mb-0.5">160k+</h3>
                                    <span className="relative block text-[12px] leading-6 font-semibold text-white uppercase">Realtime Users</span>
                                </div>
                            </div>

                            <ul className="flex items-center gap-1 xl:mb-0 mb-2.5">
                                <li className="text-[18px] text-blue-600"><i className="icon-7"></i></li>
                                <li className="text-[18px] text-blue-600"><i className="icon-7"></i></li>
                                <li className="text-[18px] text-blue-600"><i className="icon-7"></i></li>
                                <li className="text-[18px] text-blue-600"><i className="icon-7"></i></li>
                                <li className="text-[18px] text-blue-600"><i className="icon-7"></i></li>
                            </ul>
                        </div>

                        <div className="xl:absolute sm:relative xl:top-40 top-0 right-0 xl:max-w-[370px] max-w-full xl:mb-0 mb-5">
                            <p className="text-white text-[20px] font-medium leading-[30px]">Gain insights, access powerful tools, and trade with confidence on one of the most trusted platforms in the industry.</p>
                        </div>

                        <div className="xl:absolute sm:relative right-0 bottom-0"><Link href="/" className="relative inline-block w-[76px] h-[76px] leading-20 rounded-full text-center bg-yellow-500 text-2xl text-theme-dark xl:bottom-[-160px] sm:bottom-0 before:absolute before:top-0 before:right-4 before:w-full before:h-full before:border-2 before:border-white before:rounded-full before:z-[-1] z-10 hover:bg-blue-600 hover:text-white  after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] after: hover:after:bg-blue-600 after:duration-500 before:duration-500 xl:before:block sm:before:hidden"><i className="icon-8"></i></Link></div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
