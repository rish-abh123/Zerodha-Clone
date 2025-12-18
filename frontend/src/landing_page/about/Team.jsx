export default function Team(){
    return(
       <div className="container">
        <h1 className="text-center fs-3 mb-5">People</h1>
        <div className="row my-5">
            <div className="col-6  text-center p-5">
                <img  style={{width:"45%"}} className="rounded-circle "src="media\images\nithin-kamath.jpg" alt="nitin-kamath" />
                <h5 className="my-3">Nithin Kamath</h5>
                <p>Founder, CEO</p>
            </div>
            
            <div className="col-6 p-5 "style={{fontSize:"18px",lineHeight:"2rem"}}>
              
                <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                <p>Playing basketball is his zen.</p>
                     <p>
                    Connect on <a href=""> Homepage</a>
                     / <a href="">TradingQnA </a>
                     / <a href="">Twitter</a>
                     </p>
            </div>
        </div>
       </div>
    )
}