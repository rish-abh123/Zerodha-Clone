export default function RightSection({

    productTitle,
    productDescription,
    aboutProduct,
    ProductLink,
    imgSrc

}){
    return(
       <div className="container">
        <div className="row">
            <div className="col-5" style=
            {
                {
                    padding:"0px 80px 0px 110px",
                    
                    display:"flex",
                     justifyContent:"center",
                      alignItems:"center"

            }}>
                 <div>
                    <h2 className="fs-3">{productTitle}</h2>
                 <p style={{fontSize:"17px"}}>{productDescription}</p>
                <a  href={ProductLink}>{aboutProduct} <i class="fa-solid fa-arrow-right"></i></a>
                 </div>
            </div>
            <div className="col-7 ">
                <a href="">
                    <img src={imgSrc} alt="product_image" />
                </a>
            </div>
        </div>
       </div>
    )
}