import Footer from "../Footer.jsx";
import Navbar from "../Navbar.jsx";
import OpenAcount from "../OpenAcount.jsx";
import Awards from "./Awards.jsx";
import Education from "./Education.jsx";
import Hero from "./Hero.jsx"
import Pricing from "./Pricing.jsx";
import Stats from "./Stats.jsx";
export default function HomePage(){
    return(
        <div>
           
            <Hero/>
            <Awards/>
            <Stats/>
           <Pricing/>
            <Education/>
            <OpenAcount/>
          
        </div>
    )
}