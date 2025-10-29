import Image from "next/image";
import Link from "next/link";

export default function Download() {
  return (
    <>
        <section className="relative bg-[#192A51] rounded-[20px] sm:pt-[90px] pt-[65px] sm:pb-[80px] pb-[65px]">
            <div className="absolute sm:block dark:hidden hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-8.png)" }}></div>
            <div className="absolute sm:dark:block hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-23.png)" }}></div>
            <figure className="absolute animate-pulse sm:block hidden left-[150px] top-[180px] mix-blend-color-dodge"><Image src="/assets/images/icons/world-1.png" alt="Image" width={416} height={417} priority /></figure>
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">

                    <div className="sm:mb-0 mb-10 md:col-span-5">

                        <div className="sec-title mb-10 wow fadeInUp">
                            <div className="sub-title relative pb-9 mb-6">
                                <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-yellow-500 uppercase">welcome to forex trading</span>
                                <div className="shape absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                            </div>
                            <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] font-semibold text-white">trade like a pro download our app</h2>
                        </div>

                        <ul className="block mb-12 wow fadeInUp">
                            <li className="flex text-white items-center gap-3.5 text-[20px] leading-[30px] font-medium  mb-3.5"><i className="icon-13 text-[12px] text-yellow-500"></i><span>Huge Market Range</span></li>
                            <li className="flex text-white items-center gap-3.5 text-[20px] leading-[30px] font-medium  mb-3.5"><i className="icon-13 text-[12px] text-yellow-500"></i><span>Trade On-the-Go, Faster!</span></li>
                            <li className="flex text-white items-center gap-3.5 text-[20px] leading-[30px] font-medium  mb-3.5"><i className="icon-13 text-[12px] text-yellow-500"></i><span>Get Secure Transctions</span></li>
                        </ul>

                        <ul className="download-list flex items-center gap-4 wow fadeInUp">
                            <li><Link href="/" className="relative inline-block w-20 h-16 rounded-[14px] leading-15 border-2 border-blue-500 text-center text-[28px]  hover:bg-blue-600 text-white"><i className="icon-17"></i></Link></li>
                            <li><Link href="/" className="relative inline-block w-20 h-16 rounded-[14px] leading-15 border-2 border-blue-500 text-center text-[28px]  hover:bg-blue-600 text-white"><i className="icon-18"></i></Link></li>
                        </ul>
                    </div>

                    <div className="relative sm:pr-[378px] pr-0 md:col-span-7 md:mr-[-43px] wow fadeInUp">
                        <div className="content-box relative block sm:mb-0 mb-7 bg-blue-600 pt-[72px] pr-7 pl-7 pb-7 rounded-[20px] z-10">
                            <div className="logo-icon block text-center mb-4"><Image src="/assets/images/icons/logo-1.png" className="inline-block" alt="Image" width={90} height={52} priority /></div>
                            <h2 className="text-center text-[54px] leading-[67px] text-white font-bold mb-[50px]">FXTrade</h2>
                            <div className="text-box bg-[rgba(255,255,255,0.2)] rounded-[20px] pt-10 pr-11 pl-11 pb-[30px]">
                                <div className="icon-box text-[36px] leading-9 mb-[16px] text-white"><i className="icon-16"></i></div>
                                <h3 className="text-[33px] leading-10 text-white mb-3">best trading platform</h3>
                                <p className="text-white mb-7">Buy and sell cryptocurrince</p>
                                <Link href="/" className="theme-btn w-full !rounded-2xl !text-white">Start Trading</Link>
                            </div>
                        </div>
                        <figure className="dashboard sm:absolute sm:min-w-[400px] relative right-0 sm:bottom-[-25px] bottom-0 rounded-[20px] shadow-[0px_4px_45px_0px_rgba(0,0,0,0.1)]"><Image src="/assets/images/resource/dashboard-1.jpg" className="w-full rounded-[20px]" alt="Image" width={400} height={731} priority /></figure>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
