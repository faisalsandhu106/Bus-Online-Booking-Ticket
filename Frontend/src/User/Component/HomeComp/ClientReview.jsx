import Testimonial from "./Testimonial"

const ClientReview = () => {
    return (
        <>
            <section className="pt-10 sm:pt-16 pb-10 w-full h-auto overflow-hidden">
                <div className="relative w-full h-[400px] xl:h-[450px] overflow-hidden">
                    <img
                        className="w-full h-full object-cover"
                        src="/Image/client-review-img.jpg"
                        alt="client-review"
                    />

                    <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full bg-[#222222cb]">
                        <div className="flex flex-col items-center px-4 sm:px-0 gap-y-3 w-full sm:w-1/2 text-center">
                            <span className="text-base font-bold text-[#F0652B]">
                                Our Testimonial
                            </span>
                            <h1 className="text-3xl lg:text-4xl font-bold text-white">
                                What Our Clients Say
                            </h1>
                            <p className="text-[0.91em] text-gray-200">
                                Read what our customers have to say about their experience with our bus rental service.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Testimonials */}
                <Testimonial />
            </section>
        </>
    )
}

export default ClientReview