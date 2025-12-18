import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";

export default function ProductsPage(){
    return(
       <div>
        <Hero/>
        <LeftSection
        imgSrc="media\images\products-kite.png"
        productTitle="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
        />
        
        <RightSection
        productTitle="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
       aboutProduct="Learn more"
       ProductLink=""
        imgSrc="media\images\products-console.png"
        />

        <LeftSection
        imgSrc="media\images\products-coin.png"
         productTitle="Coin"
         productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
         tryDemo=""
        learnMore=""
         googlePlay=""
        appStore=""
        />

        <RightSection
        productTitle="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        aboutProduct="Kite connnect"
        ProductLink=""
        imgSrc="media\images\products-console.png"
        />

        <LeftSection
        imgSrc="media\images\varsity-products.png"
        productTitle="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
        />
        <h3 className="text-center fs- mb-5">Want to know more about our technology stack? Check out <a className="fs-5"href=""> Zerodha.tech</a> blog.</h3>
        <Universe/>
       </div>

    )
}