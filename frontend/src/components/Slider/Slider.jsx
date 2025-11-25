import React from 'react';
import {Swiper,SwiperSlide} from 'swiper/react';
import Banner1 from '../../assets/images/banner1.png'
import Banner2 from '../../assets/images/banner2.png'
import Banner3 from '../../assets/images/banner3.png'
import Banner4 from '../../assets/images/register4.png'
import 'swiper/css'
import { Autoplay } from 'swiper/modules';



const Slider = () => {

    const images = [Banner1,Banner2,Banner3,Banner4];
  return (
    <>
    <Swiper
    modules={[Autoplay]}
    spaceBetween={10}
    slidesPerView={1}
    loop={true}
    autoplay={{delay:3000,disableOnInteraction:false}}
    >
     {images.map((data,i)=>(
        <SwiperSlide key={i}>
            <img src={data} alt='Silder Images' styles={{width:'50%',height:'300px'}}/>
        </SwiperSlide>
     ))}
    </Swiper>
    </>
  )
}

export default Slider