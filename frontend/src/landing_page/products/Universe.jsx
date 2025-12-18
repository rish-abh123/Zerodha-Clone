import PieceUniverse from "./pieceUniverse";

export default function Universe(){
    return(
      <div className="container p-5">
        <div className="p-5 text-center">
            <h2 className="fs-3">The Zerodha Universe</h2>
        <p style={{fontSize:"17px"}}>Extend your trading and investment experience even further with our partner platforms</p>
         </div>
        <div className="p-5">
            <div className="row mx-3">
            <div className="col-4">
                <PieceUniverse
                imgSrc="media\images\zerodhafundhouse.png"
                desc ="Our asset management venture
                        that is creating simple and transparent index
                       funds to help you save for your goals."
                />
            </div>
            <div className="col-4">
                <PieceUniverse
                imgSrc="media\images\sensibull-logo.svg"
                desc="Options trading platform that lets you 
                create strategies, analyze positions, and examine 
                data points like open interest, FII/DII, and more. "
                />
            </div>
            <div className="col-4">
                <PieceUniverse
                imgScr="media\images\tijori.svg"
                desc="Investment research platform 
                that offers detailed insights on stocks, 
                sectors, supply chains, and more."/>
            </div>
        </div>
        <div className="row">
            <div className="col-4">
                <PieceUniverse
                imgSrc="media\images\streak-logo.png"
                desc="Systematic trading platform 
                      that allows you to create and backtest 
                      strategies without coding."
                />
                
            </div>
            <div className="col-4">
                <PieceUniverse
                imgSrc="media\images\smallcase-logo.png"
                desc="Thematic investing platform 
                       that helps you invest in diversified 
                       baskets of stocks on ETFs."
                />
            </div>
            <div className="col-4">
                 <PieceUniverse
                imgSrc="media\images\ditto-logo.png"
                desc="Personalized advice on life 
                       and health insurance. No spam 
                       and no mis-selling."
                />
            </div>
        </div>
        </div>
        <div className="row">
            <button className="mx-auto btn btn-primary fs-5"style={{maxWidth:"20%"}}>Sign up for free</button>
        </div>

       
      </div>
    )
}