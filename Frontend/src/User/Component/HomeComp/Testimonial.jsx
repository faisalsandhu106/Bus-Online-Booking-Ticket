import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonials = [
    {
        imgUrl: "/Image/client-review-img.jpg",
        name: "John Doe",
        role: "Business Owner",
        text: "Excellent service. The bus was clean, comfortable and arrived on time.",
    },
    {
        imgUrl: "/Image/client-review-img.jpg",
        name: "Sarah Smith",
        role: "Travel Manager",
        text: "Very professional service. Everything was handled perfectly.",
    },
    {
        imgUrl: "/Image/client-review-img.jpg",
        name: "Michael Brown",
        role: "Event Organizer",
        text: "Great experience. The drivers were friendly and professional.",
    },
    {
        imgUrl: "/Image/client-review-img.jpg",
        name: "David Wilson",
        role: "Business Manager",
        text: "The booking process was simple and the service was excellent.",
    },
    {
        imgUrl: "/Image/client-review-img.jpg",
        name: "David Wilson",
        role: "Business Manager",
        text: "The booking process was simple and the service was excellent.",
    }
];

export default function Testimonial() {
    return (
        <section className="px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 -mt-14">
            {/* Slider */}
            <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                spaceBetween={24}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                // pagination={{
                //     clickable: true,
                // }}
                navigation={false}
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    },
                    1400: {
                        slidesPerView: 4,
                    }
                }}
            >
                {testimonials.map((testimonial, index) => (
                    <SwiperSlide key={index}>
                        <div className="user-box mb-2 flex flex-col rounded-xl bg-white p-5 shadow-md cursor-grab border border-gray-300">

                            {/* Stars */}
                            <div className="mb-4 text-lg text-yellow-400">
                                ★★★★★
                            </div>

                            {/* Text */}
                            <p className="text-light flex-1 text-sm sm:text-base">
                                {testimonial.text}
                            </p>

                            {/* Customer */}
                            <div className="flex items-center gap-x-2 mt-6 border-t border-gray-300 pt-4">
                                <div className="flex items-center w-12 h-12 rounded-full overflow-hidden">
                                    <img
                                        className="w-full h-auto bg-center scale-150"
                                        src={testimonial.imgUrl}
                                        alt="client-img"
                                    />
                                </div>
                                <div>
                                    <h3 className="heading-theme font-semibold">
                                        {testimonial.name}
                                    </h3>

                                    <p className="text-light text-sm">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}