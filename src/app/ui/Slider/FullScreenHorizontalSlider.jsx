"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Pagination, Navigation, Autoplay } from "swiper/modules";
import { Icon } from "@iconify/react";
import parse from "html-react-parser";
import Div from "../Div";
import Link from "next/link";

export default function FullScreenHorizontalSlider({ data }) {
  return (
    <Div className="cs-swiper_arrow_style_1">
      <Div className="swiper-button image-swiper-button-next">
        Siguiente <Icon icon="bi:arrow-right" />
      </Div>
      <Div className="swiper-button image-swiper-button-prev">
        <Icon icon="bi:arrow-left" /> Anterior
      </Div>
      <Swiper
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        spaceBetween={0}
        mousewheel={false}
        pagination={{
          clickable: true,
        }}
        speed={1000}
        modules={[Autoplay, Mousewheel, Pagination, Navigation]}
        className="mySwiper"
        navigation={{
          nextEl: ".image-swiper-button-next",
          prevEl: ".image-swiper-button-prev",
          disabledClass: "swiper-button-disabled",
        }}
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <Div
              className="cs-hero cs-style4 cs-bg"
              style={{ backgroundImage: `url(${item.imgUrl})` }}
              role="img"
              aria-label={item.alt || item.title || "Imai Photo"}
            >
            </Div>
          </SwiperSlide>
        ))}
      </Swiper>
    </Div>
  );
}
