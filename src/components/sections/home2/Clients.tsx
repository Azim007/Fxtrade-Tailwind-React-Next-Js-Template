import Image from "next/image";
import Link from "next/link";

export default function Clients() {
  return (
    <>
        <section className="relative sm:pb-[115px] pb-10">
            <div className="absolute sm:block hidden left-[125px] bottom-20 w-[416px] h-[342px] bg-no-repeat z-[-1]" style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}></div>
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="grid lg:grid-cols-4 sm:gap-[30px] sm:grid-cols-2 wow fadeInUp">
                    <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                        <Link href="/index-2"><Image src="/assets/images/clients/clients-1.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                    </div>
                    <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                        <Link href="/index-2"><Image src="/assets/images/clients/clients-2.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                    </div>
                    <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                        <Link href="/index-2"><Image src="/assets/images/clients/clients-3.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                    </div>
                    <div className="bg-white rounded-[20px] border border-[#D1D7DD] md:mb-0 mb-7">
                        <Link href="/index-2"><Image src="/assets/images/clients/clients-4.png" className="w-full" alt="Image" width={300} height={150} priority /></Link>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
