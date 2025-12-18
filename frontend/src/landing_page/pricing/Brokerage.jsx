export default function Brokerage(){
    return(
        <div className="container border-top">

            <div className="row m-5 pb-5">
                <div className="col-6">
                    <a style={{paddingLeft:"18.67rem"}} className="text-center d-block fs-4 mb-3" href="">
                        Brokerage calculator
                    </a>
                    <ul>
                        <li>  Call & Trade and RMS auto-squareoff:Additional charges of ₹50 +
              GST per order.</li>

                        <li>Digital contract notes will be sent via e-mail.</li>

                        <li>  Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.</li>

                        <li>For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).</li>

                        <li> For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).</li>

                        <li>If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.</li>

                    </ul>
                </div>
                <div className="col-6">
                    <a  style={{paddingLeft:"18.67rem"}} className="text-center d-block fs-4 mb-3" href="">
                        List of charges
                    </a>
                </div>
            </div>
        </div>
    )
}