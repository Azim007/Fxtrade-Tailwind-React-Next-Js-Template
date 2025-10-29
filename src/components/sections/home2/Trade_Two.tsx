
import Image from "next/image";
import Link from "next/link";

export default function Trade_Two() {
  return (
    <>
        <section className="sm:pt-[115px] pt-[65px] sm:pb-[115px] pb-[65px]">
            <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                <div className="sec-title text-center wow fadeInUp mb-14">
                    <div className="sub-title relative pb-9 mb-6">
                        <span className="relative inline-block text-[12px] leading-[26px] font-semibold text-blue-500 uppercase">welcome to forex trading</span>
                        <div className="shape dark:hidden absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-4.png)" }}></div>
                        <div className="shape-light hidden dark:block absolute left-0 bottom-0 w-full h-3.5 bg-no-repeat bg-center" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
                    </div>
                    <h2 className="relative capitalize sm:text-[50px] text-4xl leading-11 sm:leading-[63px] text-title-color font-semibold dark:text-white">Top currency exchange rates</h2>
                </div>

                <div className="bg-white wow fadeInUp shadow-[0px_4px_45px_0px_rgba(0,0,0,0.05)] rounded-[20px] dark:bg-black overflow-x-auto w-full">
                    <table className="trading-table min-w-[1280px] w-full table-auto">
                        <thead>
                            <tr className="items-center justify-between border-b border-[#D9D9D9] capitalize table-row">
                                <td className="pt-7 pb-[15px] pl-[50px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Name</span></td>
                                <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Sell</span></td>
                                <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">buy</span></td>
                                <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Spread</span></td>
                                <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold">Action</span></td>
                                <td className="pt-7 pb-[15px]"><span className="text-[18px] leading-[22px] text-title-color dark:text-white font-semibold"></span></td>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="table-row">
                                <td className="pt-[25px] pb-[25px] pl-[50px]">
                                    <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">EUR-USD</li></ul>
                                </td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.229778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">0.229778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                            </tr>

                            <tr className="table-row bg-[#F0F5F9] dark:bg-[rgba(255,255,255,0.1)]">
                                <td className="pt-[25px] pb-[25px] pl-[50px]">
                                    <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-6.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">EUR-JYP</li></ul>
                                </td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.759778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.439778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                            </tr>

                            <tr className="table-row">
                                <td className="pt-[25px] pb-[25px] pl-[50px]">
                                    <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-7.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-2.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">GBP-USD</li></ul>
                                </td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.879778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.529778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                            </tr>

                            <tr className="table-row bg-[#F0F5F9] dark:bg-[rgba(255,255,255,0.1)]">
                                <td className="pt-[25px] pb-[25px] pl-[50px]">
                                    <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-5.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-4.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">AUD-CAD</li></ul>
                                </td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.009778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">0.989778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                            </tr>

                            <tr className="table-row">
                                <td className="pt-[25px] pb-[25px] pl-[50px]">
                                    <ul className="flex items-center"><li className="relative inline-block w-[42px] h-[42px] mr-[-15px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-1.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="relative inline-block w-[42px] h-[42px] border-2 border-white rounded-full bg-white"><Image src="/assets/images/icons/flag-8.png" className="rounded-full w-full" alt="Image" width={42} height={42} priority /></li>
                                    <li className="ml-5 text-[20px] leading-[30px] font-medium text-title-color dark:text-white">EUR-PKR</li></ul>
                                </td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.339778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-medium">1.239778</span></td>
                                <td className="pt-[25px] pb-[25px]"><span className="text-[20px] leading-[30px] font-normal text-[#34C759]"><i className="icon-14 text-[14px] text-blue-600"></i>&nbsp;2.228779</span></td>
                                <td className="pt-[25px] pb-[25px]"><div className="chart"><Image src="/assets/images/icons/chart-1.png" className="rounded-full w-full" alt="Image" width={94} height={36} priority /></div></td>
                                <td className="pt-[25px] pb-[25px] pr-[50px] text-center"><Link href="/" className="relative inline-block w-[34px] h-[34px] leading-[34px] rounded-full text-center text-base text-title-color sm:bottom-0 before:absolute before:top-0 before:right-2 before:w-full before:h-full before:border-1 before:border-[#D1D7DD] before:rounded-full before:z-[-1] z-10 hover:after:bg-blue-600 hover:text-white after:duration-500 after:absolute after:left-0 after:top-0 after:bg-yellow-500 after:w-full after:h-full after:rounded-full after:z-[-1] sm:before:block before:hidden text-[10px]"><i className="icon-8"></i></Link></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p className="font-semibold text-[12px] leading-[26px] uppercase mt-12 relative before:absolute before:left-0 before:top-3 pl-3 before:w-[3px] before:h-[3px] before:rounded-full before:bg-[#515151] before:content-[''] dark:before:bg-white">Refreshes automatically every 60 sec</p>
            </div>
        </section>
    </>
  )
}
