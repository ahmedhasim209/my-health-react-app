// import React, { useEffect, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import Slider from 'react-slick';

// export default function DepartmentCarousel({ data }) {
//   const sliderRef = useRef(null);
//   const isRTL = document.documentElement.dir === 'rtl';

//   // 🔄 Fix missing slides when switching RTL/LTR
// useEffect(() => {
//   if (sliderRef.current) {
//     setTimeout(() => {
//       sliderRef.current.slickGoTo(0);
//       window.dispatchEvent(new Event('resize'));
//     }, 100); // تأخير بسيط لضمان تحميل السليك بالكامل
//   }
// }, [isRTL]);


//   // 🔹 Left Arrow (previous)
//   const SlickArrowLeft = ({ currentSlide, slideCount, ...props }) => {
//     const isRTL = document.documentElement.dir === 'rtl';
//     return (
//       <div
//         {...props}
//         className={
//           'cs_slider_prev cs_center' +
//           (currentSlide === 0 ? ' slick-disabled' : '')
//         }
//         aria-hidden="true"
//         aria-disabled={currentSlide === 0 ? true : false}
//       >
//         <img
//           src={
//             isRTL
//               ? 'images/icons/right_arrow_blue.svg' // In RTL, visually flips
//               : 'images/icons/left_arrow_blue.svg'
//           }
//           alt="Icon"
//         />
//       </div>
//     );
//   };

//   // 🔹 Right Arrow (next)
//   const SlickArrowRight = ({ currentSlide, slideCount, ...props }) => {
//     const isRTL = document.documentElement.dir === 'rtl';
//     return (
//       <div
//         {...props}
//         className={
//           'cs_slider_next cs_center' +
//           (currentSlide === slideCount - 1 ? ' slick-disabled' : '')
//         }
//         aria-hidden="true"
//         aria-disabled={currentSlide === slideCount - 1 ? true : false}
//       >
//         <img
//           src={
//             isRTL
//               ? 'images/icons/left_arrow_blue.svg' // In RTL, visually flips
//               : 'images/icons/right_arrow_blue.svg'
//           }
//           alt="Icon"
//         />
//       </div>
//     );
//   };

//   // ⚙️ Slick slider configuration
//   const settings = {
//     centerMode: false,
//     focusOnSelect: false,
//     dots: false,
//     prevArrow: <SlickArrowLeft />,
//     nextArrow: <SlickArrowRight />,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     speed: 1000,
//     slidesToShow: 6,
//     swipeToSlide: true,
//     rtl: isRTL,
//     responsive: [
//       { breakpoint: 1700, settings: { slidesToShow: 5 } },
//       { breakpoint: 1200, settings: { slidesToShow: 4 } },
//       { breakpoint: 992, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 420, settings: { slidesToShow: 1 } },
//     ],
//   };
//   return (
//     <Slider
//       ref={sliderRef}
//       key={isRTL ? 'rtl' : 'ltr'}
//       {...settings}

//     >
//       {data?.map((item, index) => (
//         <div key={index}>
//           <Link
//             to={item.href}
//             className="cs_department cs_shadow_1 cs_radius_20 cs_white_bg"
//           >
//             <img src={item.iconUrl} alt="Icon" />
//             <p className="cs_department_title cs_medium cs_heading_color cs_fs_20 mb-0">
//               {item.title}
//             </p>
//           </Link>
//         </div>
//       ))}
//     </Slider>
//   );
// }




import React from "react";
import Slider from "react-slick";
import { useEffect } from "react";
import { Link } from "react-router-dom";


export default function DepartmentCarousel ({ data })  {
//   const sliderRef = useRef(null);
  const sliderRef = React.useRef(null);
    const isRTL = document.documentElement.dir === 'rtl';

      // 🔄 Fix missing slides when switching RTL/LTR
useEffect(() => { 
  if (sliderRef.current) {
    setTimeout(() => {
      sliderRef.current.slickGoTo(0);
      window.dispatchEvent(new Event('resize'));
    }, 100); // تأخير بسيط لضمان تحميل السليك بالكامل
  }
}, [isRTL]);


    // 🔹 Left Arrow (previous)
  const SlickArrowLeft = ({ currentSlide, slideCount, ...props }) => {
    const isRTL = document.documentElement.dir === 'rtl';
    return (
      <div
        {...props}
        className={
          'cs_slider_prev cs_center' +
          (currentSlide === 0 ? ' slick-disabled' : '')
        }
        aria-hidden="true"
        aria-disabled={currentSlide === 0 ? true : false}
      >
        <img
          src={
            isRTL
              ? 'images/icons/right_arrow_blue.svg' // In RTL, visually flips
              : 'images/icons/left_arrow_blue.svg'
          }
          alt="Icon"
        />
      </div>
    );
  };

  // 🔹 Right Arrow (next)
  const SlickArrowRight = ({ currentSlide, slideCount, ...props }) => {
    const isRTL = document.documentElement.dir === 'rtl';
    return (
      <div
        {...props}
        className={
          'cs_slider_next cs_center' +
          (currentSlide === slideCount - 1 ? ' slick-disabled' : '')
        }
        aria-hidden="true"
        aria-disabled={currentSlide === slideCount - 1 ? true : false}
      >
        <img
          src={
            isRTL
              ? 'images/icons/left_arrow_blue.svg' // In RTL, visually flips
              : 'images/icons/right_arrow_blue.svg'
          }
          alt="Icon"
        />
      </div>
    );
  };
  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 6,
    speed: 1000,
    prevArrow: <SlickArrowLeft />,
    nextArrow: <SlickArrowRight />,
    responsive: [
    { breakpoint: 1700, settings: { slidesToShow: 5 } },
    { breakpoint: 1200, settings: { slidesToShow: 4 } },
    { breakpoint: 992, settings: { slidesToShow: 3 } },
    { breakpoint: 768, settings: { slidesToShow: 2 } },
    { breakpoint: 420, settings: { slidesToShow: 1 } },
    ],
  };
  return (
    <div className="slider-container">
      <Slider
      ref={sliderRef}
      key={isRTL ? 'rtl' : 'ltr'}
       {...settings}
       className="custom-slider cs_gap_20 cs_cs_slider_navigation_1" >
              {data?.map((item, index) => (
        <div key={index} className="departments-carts-container" >
          <Link
            to={item.href}
            className="cs_department cs_shadow_1 cs_radius_20 cs_white_bg"
          >
            <img src={item.iconUrl} alt="Icon" />
            <p className="cs_department_title cs_medium cs_heading_color cs_fs_20 mb-0">
              {item.title}
            </p>
          </Link>
        </div>
      ))}
      </Slider>
    </div>
  )
}
