import Image from "next/image";
import Link from "next/link";

export default function Cta() {
  return (
    <>
        <section className="cta-section">
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="relative max-w-[970px] w-full mx-auto mt-[-66px] rounded-[20px] sm:pl-[50px] sm:pr-[50px] pl-[30px] pr-[30px] pt-9 pb-9 bg-white shadow-[3px_5px_16px_-2px_rgba(0,0,0,0.1)] before:absolute before:left-0 before:top-3 before:w-full before:h-full before:rounded-[20px] before:bg-white before:shadow-[3px_5px_16px_-2px_rgba(0,0,0,0.1)] before:z-[-1]">

                    <div className="inner-box sm:flex items-center justify-between gap-[15px] wow fadeInUp">
                        <div className="left-column sm:mb-0 mb-4 sm:flex items-center gap-[25px]">
                            <div className="shape-box sm:mb-0 mb-3"><Image src="/assets/images/shape/shape-9.png" alt="Image" width={80} height={55} priority /></div>
                            <h3 className="text-[28px] leading-[38px] font-semibold text-title-color">Open an Account & Start Trading!</h3>
                        </div>
                        <div className="btn-box"><Link href="/" className="relative inline-block rounded-4xl bg-yellow-500 hover:bg-blue-600 text-center text-[19px] font-medium text-slate-900 leading-7 pt-4 pb-4 pl-11 pr-11  hover:text-white">Get Started Now</Link></div>
                    </div>

                </div>
            </div>
        </section>
    </>
  )
}
