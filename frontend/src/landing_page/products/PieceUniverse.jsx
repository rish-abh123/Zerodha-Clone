export default function PieceUniverse({imgSrc,desc}){
    return(
        <div className="px-5 py-3 universe">
            <a href="">
                <img style={{height:"58px"
                    , width:"200px",
                    }} src={imgSrc} alt="uni_image" />
           
            <p className="text-muted pt-3"  >
                {desc}
            </p>
             </a>
        </div>
    )
}