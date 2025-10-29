
import Layout from "@/src/components/layout/Layout";
import Download from "@/src/components/sections/home1/Download";
import News from "@/src/components/sections/home1/News";
import About from "@/src/components/sections/home2/About";
import Analysis from "@/src/components/sections/home2/Analysis";
import Banner from "@/src/components/sections/home2/Banner";
import Clients from "@/src/components/sections/home2/Clients";
import Feature from "@/src/components/sections/home2/Feature";
import Trade from "@/src/components/sections/home2/Trade";
import Trade_Two from "@/src/components/sections/home2/Trade_Two";
import Working from "@/src/components/sections/home2/Working";
export default function Home_Two() {

    return (
        <Layout headerStyle={2} footerStyle={1}>
            <Banner/>
            <Feature/>
            <About/>
            <Clients/>
            <Trade/>
            <Trade_Two/>
            <Analysis/>
            <Working/>
            <Download/>
            <News/>
        </Layout>
    )
}
