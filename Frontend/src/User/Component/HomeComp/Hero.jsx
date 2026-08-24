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
                    <div className="h-auto w-fit">
                        <div className="flex flex-col gap-y-1 text-3xl md:text-4xl lg:text-5xl font-bold">
                            <div>
                                <h1>Travel With Comfort</h1>
                            </div>

                            <div>
                                <h1>
                                    <span className="text-[#F0652B]">Reliable</span> Service
                                </h1>
                            </div>

                            <div>
                                <h1>For Every Journey</h1>
                            </div>
                        </div>

                        <p className="mt-4 text-[0.96em] md:w-125 xl:w-1/2">
                            Enjoy safe, comfortable, and reliable transportation with our
                            professional shuttle services. Book your journey online, choose your
                            preferred schedule and seat, and travel with confidence from departure
                            to arrival.
                        </p>

                        <a href="#form">
                            <button className="mt-8 rounded-3xl px-7 py-3 text-base font-semibold">
                                Get Started
                            </button>
                        </a>
                    </div>
                </div>

                {/* Booking Form */}
                <BookingForm />
            </section>
        </>
    )
}

export default Hero