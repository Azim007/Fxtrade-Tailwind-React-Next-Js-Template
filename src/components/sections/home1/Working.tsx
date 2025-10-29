import Image from "next/image";
import Link from "next/link";

export default function Working() {
  return (
    <>
        <section className="working-section">
            <div className="max-w-[1630px] w-full mx-auto rounded-[30px] bg-theme-dark dark:bg-black sm:pt-[115px] pt-[65px] sm:pb-[120px] pb-7">
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <div className="grid md:gap-[30px] md:grid-cols-2 mb-[110px] items-center">
                        <figure className="image max-w-[479px] md:mb-0 mb-10 animate-float-y"><Image src="/assets/images/resource/working-1.png" className="w-full" alt="Image" width={479} height={373} priority /></figure>

                        <div className="sec-title max-w-[550px] relative">
                            <span className="big-text text-[200px] leading-[140px] font-bold text-transparent [-webkit-text-stroke-width:1px] [-webkit-text-stroke-color:#2B3D68] absolute left-[-78px] top-[-63px] md:block hidden">FXTrade</span>
                            <div className="sub-title wow fadeInUp relative pb-9 mb-6">
                                <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-yellow-500 uppercase">welcome to forex trading</span>
                                <div className="shape-light absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-left" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                            </div>
                            <h2 className="sm:text-[50px] wow fadeInUp text-4xl mb-[25px] leading-11 sm:leading-[63px] text-white font-semibold dark:text-white capitalize">our trading benefits</h2>
                            <p className="text-white wow fadeInUp">Your edge in the global markets starts with these powerful advantages - A professional forex platform not only provides access to major and minor currency pairs but also delivers essential trading tools.</p>
                        </div>
                    </div>

                    <div className="grid sm:gap-[100px] lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2">
                        <div className="single-item wow fadeInUp sm:mb-0 mb-10">
                            <span className="relative block text-yellow-500 text-[135px] leading-[95px] font-bold opacity-30 mb-[60px]">01</span>
                            <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/" className="text-white hover:text-yellow-500 ">expert & quick support</Link></h3>
                            <p className="text-white">Around-the-clock help from real experts. Begin your trading journey with as little as $50 in deposit today.</p>
                        </div>
                        <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[55px]">
                            <span className="relative block text-yellow-500 text-[135px] leading-[95px] font-bold opacity-30 mb-[60px]">02</span>
                            <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/" className="text-white hover:text-yellow-500 ">over 1M users platform </Link></h3>
                            <p className="text-white">The forex market may be complex and fast-paced, but with the right website as your trading partner.</p>
                        </div>
                        <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[110px]">
                            <span className="relative block text-yellow-500 text-[135px] leading-[95px] font-bold opacity-30 mb-[60px]">03</span>
                            <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/" className="text-white hover:text-yellow-500 ">100+ forex trading pairs</Link></h3>
                            <p className="text-white">We help navigating forex trading that becomes more manageable, strategic and rewarding.</p>
                        </div>

                        <div className="single-item wow fadeInUp sm:mb-0 mb-10">
                            <span className="relative block text-yellow-500 text-[135px] leading-[95px] font-bold opacity-30 mb-[60px]">04</span>
                            <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/" className="text-white hover:text-yellow-500 ">access platform globally</Link></h3>
                            <p className="text-white">Access our trading platform anytime, anywhere—globally available on web and mobile for seamless.</p>
                        </div>
                        <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[55px]">
                            <span className="relative block text-yellow-500 text-[135px] leading-[95px] font-bold opacity-30 mb-[60px]">05</span>
                            <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/" className="text-white hover:text-yellow-500 ">high volume traders</Link></h3>
                            <p className="text-white">Get benefit from lower spreads, faster execution, premium tools and support for optimized performance.</p>
                        </div>
                        <div className="single-item wow fadeInUp sm:mb-0 mb-10 lg:mt-[110px]">
                            <span className="relative block text-yellow-500 text-[135px] leading-[95px] font-bold opacity-30 mb-[60px]">06</span>
                            <h3 className="text-[22px] leading-7 font-semibold mb-4.5 capitalize"><Link href="/" className="text-white hover:text-yellow-500 ">effective risk management</Link></h3>
                            <p className="text-white">Protects your capital, minimizes losses, and ensures long-term trading success through smart strategies.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
