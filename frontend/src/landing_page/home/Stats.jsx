export default function Stats(){
    return(
       <div className="container mb-5">
        <div className="row ">
            <div className="col-6 p-5 user_confidence">
                <h2 className="mb-5 fs-3 ">Trust with confidence</h2>

                <h3>Customer-first always</h3>
                <p >That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

                <h3>No spam or gimmicks</h3>
                <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>

                <h3>The Zerodha universe</h3>
                <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

                <h3 >Do better with money</h3>
                <p >With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                
            </div>
            <div className="col-6 p-5">
               <a href="">
                 <img src="media\images\ecosystem.png" alt="ecosystem" style={{width:"90%"}} />
               </a>
                <a href="/"className="mx-5 p-5" style={{textDecoration:"none"}}>Explore our products <i class="fa-solid fa-arrow-right"></i></a>
                <a href="/" style={{textDecoration:"none"}}>Try Kite demo <i class="fa-solid fa-arrow-right"></i></a>
            </div>
         <div style={{textAlign:"center"}}>
             <a href="" >
              <img src="media\images\press-logos.png" alt="press-logo" 
          
            style={{width:"50%"}} />
          </a>
         </div>
        </div>
       </div>
    )
}