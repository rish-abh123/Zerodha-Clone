export default function Hero(){
    return(
        <div className="container my-5">
            <div className="text-center p-5 border-bottom">
                <h1 className="mb-3">Pricing</h1>
                <p className="fs-5 text-muted"> Free equity investments and flat ₹20 traday and F&O trades</p>
            </div>
            

             <div className="row m-5 p-5 text-center">
                    <div className="col-4" >
                        <img src="media\images\pricingEquity.svg" alt="pricing_equity" />
                        <h2 className=" fs-3">Free equity delivery</h2>
                        <p> All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.</p>
                    </div>
                    <div className="col-4 ">
                        <img src="media\images\intradayTrades.svg" alt="interday_trades" />
                        <h2 className=" fs-3">Intraday and F&O trades</h2>
                        <p > Flat Rs. 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.</p>
                    </div>
                    <div className="col-4 ">
                        <img src="media\images\pricingEquity.svg" alt="" />
                        <h2 className="fs-3">Free direct MF</h2>
                        <p >  All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.</p>
                    </div>
                </div>
            </div>
        
    )
}
       
    