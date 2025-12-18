export default function Education(){
    return(
       <div className="container">
        <div className="row mb-5 p-5">
            <div className="col-6">
               <a href="">
                 <img src="media\images\index-education.svg"
                 alt="index_education" 
                 style={{width:"70%"}}/>
               </a>
            </div>
            <div className="col-6">
                <h2 className="mb-3 pb-2 fs-3">Free and open market education</h2>
                <p>Varsity, the largest online stock market education book in the world <br />
                covering everything from the basics to advanced trading.</p>
                 <a href="/" style={{textDecoration:"none"}}>
                   Varsity <i class="fa-solid fa-arrow-right mb-5 p-3"></i></a>
                   <p>TradingQ&A, the most active trading and investment community in <br />
                    India for all your market related queries.</p>
                     <a href="/" style={{textDecoration:"none"}}>
                  TrandingQ&A<i class="fa-solid fa-arrow-right"></i></a>
            </div>
        </div>
       </div>
    )
}