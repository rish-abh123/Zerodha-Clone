export default function LeftSection(
    {
        imgSrc,
    productTitle,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore
    }
){
    return(
       <div className="container">
        <div className="row px-5 ">
            <div className="col-7 p-5 mb-5">
                <a href="">
                    <img src={imgSrc} alt="product_image" />
                </a>
            </div>
            <div className="col-5 "
             style={{
                padding:"0px 60px 0px 50px",
                display:"flex",
                      justifyContent:"center",
                      alignItems:"center"
             }} >
               <div>
                 <h2 className="fs-3">{productTitle}</h2>
                <p style={{fontSize:"17px"}}>{productDescription}</p>
                <div className="mb-4">
                    <a  href={tryDemo}>Try demo <i class="fa-solid fa-arrow-right"></i></a>
                <a className="m-5"  href={learnMore}>Learn more <i class="fa-solid fa-arrow-right"></i></a>
                </div>
               <div>
                 <a href={googlePlay}>
                    <img style={{width:"35%"}} src="media\images\google-play-badge.svg" alt="" />
                </a>
                <a href={appStore}>
                    <img style={{width:"35%"}} className="mx-5" src="media\images\appstore-badge.svg" alt="" />
                </a>
               </div>
               </div>
            </div>
        </div>
       </div>
    )
}