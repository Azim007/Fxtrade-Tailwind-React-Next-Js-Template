
import Layout from "@/src/components/layout/Layout";
import Link from "next/link"
export default function Error_Page() {

    return (
        <Layout headerStyle={2} footerStyle={1}>
            <section className="error-section text-center sm:pt-[120px] pt-[70px] sm:pb-[120px] pb-[70px]">
                <div className="max-w-[1310px] mx-auto pl-[15px] pr-[15px]">
                    <h1 className="sm:text-[200px] smleading-[200px] text-[150px] leading-[150px] font-bold text-title-color dark:text-white mb-6">404</h1>
                    <h4 className="text-[20px] leading-[30px] font-semibold text-title-color dark:text-white mb-10">This page doesn&apos;t exist or was removed! <span className="hidden sm:inline"><br /></span>We suggest you go back to home.</h4>
                    <Link href="/" className="theme-btn">Back To Home</Link>
                </div>
            </section>
        </Layout>
    )
}
