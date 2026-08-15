import BookingForm from "./BookingForm"

const Hero = () => {
    return (
        <>
            <section className="relative w-full h-screen md:h-150 lg:h-180 xl:h-screen">
                <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src="/Image/image-7ccqBRt94dA-unsplash.jpg"
                    alt="Bus travel"
                />
                <div className="relative z-10 flex h-full items-center xl:pt-20 px-3 md:px-12 xl:px-20 text-white bg-black/40">
                    <div className="w-fit h-auto">
                        <div className="flex flex-col gap-y-1 text-3xl md:text-4xl lg:text-5xl font-bold">
                            <div>
                                <h1>
                                    We Are Best
                                </h1>
                            </div>
                            <div>
                                <h1>
                                    <span className="text-[#F0652B]">Bus Charter</span> Service
                                </h1>
                            </div>
                            <div>
                                <h1>
                                    In The World
                                </h1>
                            </div>
                        </div>

                        <p className="mt-4 md:w-125 xl:w-1/2 text-[0.96em]">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam placeat culpa quidem tenetur nam unde perferendis omnis quia.
                        </p>
                        <button className="mt-8 rounded-3xl px-7 py-3 text-base font-semibold">
                            Get Started
                        </button>
                    </div>
                </div>

                {/* Booking Form */}
                <BookingForm />
            </section>
        </>
    )
}

export default Hero