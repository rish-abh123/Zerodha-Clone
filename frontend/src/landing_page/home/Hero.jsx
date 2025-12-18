export default function Hero(){
    return(
        <div className="container">

            <div class="row text-center p-5 my-5">

                <img src="media\images\landing.png" alt="hero_image" 
                className=" img-fluid"
                 />
                <h1 className="mt-5">Invest in everything</h1>

                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button
                 className=" p-2 btn btn-primary fs-5 mt-4 mx-auto"
                  style={{maxWidth:"20%"}}>
                  Sign up for free
                  </button>
            </div>
        </div>
    )
}