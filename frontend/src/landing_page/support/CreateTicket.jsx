export default function CreateTicket(){
    return(
       <div className="container">
        <div className="row p-5 ticket_creater">
           <div className="p-5">
             <h3>To create a ticket, select a relevant topic</h3>
           </div>
            <div className="col-4 px-5">
                <p className="mb-4">
                    <i class="fa-solid fa-square-plus"></i> Account Opening
                </p>
                <a href="">
                     Online Account Opening
                </a> <br />
                <a href="">
                     Offline Account Opening
                </a><br />
                <a href="">
                     Company, Partnership and HUF Account Opening
                </a><br />
               
                <a href="">
                      NRI Account Opening
                </a><br />
                <a href="">
                     Charges at Zerodha
                </a><br />
                <a href="">
                     Zerodha IDFC FIRST Bank 3-in-1 Account
                </a><br />
                <a href="">
                      Getting Started
                </a><br />
            </div>

            <div className="col-4 px-5">
                <p className="mb-4">
                   <i class="fa-solid fa-user"></i> Your Zerodha Account
                </p>
                <a href="">Login Credentials </a><br />
                <a href=""> Account Modification and Segment Addition</a><br />
                <a href="">DP Id and bank detail</a><br />
                <a href="">Your Profile</a><br />
                <a href=""> Transfer and conversion of shares</a><br />
            </div>

            <div className="col-4 px-5">
                <p className="mb-4">
                    <i class="fa-solid fa-chart-simple"></i> Your Zerodha Account
                </p>
                <a href="">
                    Margin/leverage, Product and Order types
                </a><br />
                <a href="">
                    Kite Web and Mobile
                </a><br />
                <a href="">Trading FAQs</a><br />
                <a href="">Corporate Actions</a><br />
                <a href="">Sentinel</a><br />
                <a href="">Kite API</a><br />
                <a href="">Pi and other platform</a><br />
                <a href="">Stocksreports+</a><br />
                <a href="">GTT</a><br />
               
            </div>

        </div>
       </div>
    )
}