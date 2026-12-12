import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { FormatQuote } from "@mui/icons-material";



// eslint-disable-next-line react/prop-types
const Reviews = ({reviews=[]}) => {
    var settings = {
        
        dots: true,
        infinite: reviews?.length>1,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        initialSlide: 0,
        
        responsive: [
          {
            breakpoint: 1440,
            settings: {
              slidesToShow: 4,
              slidesToScroll: 1,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 1280,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 1,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 650,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              initialSlide: 1
            }
          },
          
        ]
      };
      
  return (
    <div>
      <div className="slider_wrapper bg-[url('/images/review.jpg')] bg-cover bg-no-repeat bg-center relative overflow-hidden">
      <div className="contt flex justify-center mb-10">
        <div className="para z-20 text-center">
        <p className="test-para text-2xl lg:text-4xl text-white font-bold font-sans">Reviews</p>
        <p className="text-xl font-sans font-bold text-white">Real customer reviews</p>
        </div>
      </div>
      {/* <div className="img chand absolute top-0 right-40 max-">
        <img src="./image/chand.png" alt="" />
      </div> */}
      <Slider {...settings}>
        {
            reviews?.map((d)=>{
                return(
                  <div key={d._id} className=" px-2">
                      <div className="card m-auto h-[320px] overflow-hidden relative px-4 py-6 rounded-md bg-white">
                        <div className=" absolute top-2 right-2">
                          <FormatQuote sx={{fontSize:"40px"}}/>
                        </div>
                                <img src={d.profile} className=" rounded-full w-20 h-20 object-cover m-auto my-4" width="100%" alt="" />
                    <div className="body">
                        <p className=" w-[100%] text-gray-500 line-clamp-6">{d.message}</p>
                    </div>
                    </div>
                  </div>
                )
            })
        }
        </Slider>
      </div>
    </div>
  )
}

export default Reviews
