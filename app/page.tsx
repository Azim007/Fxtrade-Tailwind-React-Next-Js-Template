
import Layout from "@/src/components/layout/Layout";
import About from "@/src/components/sections/home1/About";
import Banner from "@/src/components/sections/home1/Banner";
import Chooseus from "@/src/components/sections/home1/Chooseus";
import Cta from "@/src/components/sections/home1/Cta";
import Download from "@/src/components/sections/home1/Download";
import News from "@/src/components/sections/home1/News";
import Service from "@/src/components/sections/home1/Service";
import Testimonial from "@/src/components/sections/home1/Testimonial";
import Trade from "@/src/components/sections/home1/Trade";
import Working from "@/src/components/sections/home1/Working";
export default function Home_One() {

    return (
        <Layout headerStyle={1} footerStyle={1}>
            <Banner/>
            <Service/>
            <About/>
            <Trade/>
            <Cta/>
            <Chooseus/>
            <Working/>
            <Testimonial/>
            <Download/>
            <News/>
        </Layout>
    )
}
