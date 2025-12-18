export default function Hero(){
    return(

      

       <section className="container-fluid Support ">
        <div className="support_Title p-5">
            <h5>Support Portal</h5>
            <a href="">Track Tickets</a>
        </div>
        <div className="row px-5 mx-5">
            <div className="col-6 p-5 create_ticket">
                <h4>
                    Search for an answer or browse help topics to create a ticket
                </h4>
                <input placeholder="Eg:how do i activate F&O,why is my order getting rejected" type="text" /><br />
                <a href="">Track account opening</a>
                <a href="">Track segment activation</a>
                <a href="">Intraday</a>
                <a href="">margins</a>
                <a href="">Kite user manual</a>

            </div>
            <div className="col-6 p-5 ">
                <h3>Featured</h3>
                <ol>
                    <li><a href="">Current takeovers and Delisting January-2024</a></li>
                    <li>
                        <a href="">Latest intaday leverages- MIS & CO</a>
                    </li>
                </ol>
            </div>
        </div>
       </section>
    )
}