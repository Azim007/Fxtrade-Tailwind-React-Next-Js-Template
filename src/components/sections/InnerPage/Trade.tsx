import ChartComponent from "@/src/components/elements/ChartComponent";
import Image from "next/image";
import Link from "next/link";

export default function Trade() {
  return (
    <>
        <section className="relative rounded-[20px] sm:pt-[183px] pt-[65px] sm:pb-[120px] pb-[70px] bg-[#192A51]">
            <figure className="absolute animate-pulse sm:block hidden left-[150px] top-[180px] mix-blend-color-dodge"><Image src="/assets/images/icons/world-1.png" alt="Image" width={416} height={417} priority /></figure>
            <div className="absolute sm:block dark:hidden hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]"  style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
            <div className="absolute sm:dark:block hidden left-0 top-0 w-full h-[156px] bg-no-repeat bg-[length:100%_100%]" style={{ backgroundImage: "url(/assets/images/shape/shape-23.png)" }}></div>
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="md:grid md:gap-[60px] md:grid-cols-2 md:items-end">
                    <div className="md:mb-0 mb-10">
                        <div className="sec-title mb-9">
                            <div className="sub-title relative pb-9 mb-6">
                                <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-yellow-500 uppercase">welcome to forex trading</span>
                                <div className="shape-light absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                            </div>
                            <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-white font-semibold dark:text-white">Precision. Speed. Control. Trade with an Edge — Backed by Technology</h2>
                        </div>
                        <p className="text-white mb-[50px] md:max-w-[470px]">We provide a secure, transparent and intuitive platform that empowers traders of all levels to make informed decisions in real-time seeking opportunities.</p>
                        <Link href="/about" className="theme-btn">Start Trading now</Link>
                    </div>

                    <div className="relative">
                        <h4 className="mb-12 text-[20px] leading-[30px] text-white text-center">Annual growth report from 2022 to 2025</h4>
                        <div className="overflow-x-auto w-full relative">
                            <div className="w-full max-w-[730px] min-w-[500px] h-[320px]">
                                <ChartComponent />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
