import { FaWpforms } from "react-icons/fa";
import { FaBusSimple, FaMapLocationDot } from "react-icons/fa6";
import { MdOutlinePayment } from "react-icons/md";

const BookingSteps = () => {

    const bookingSteps = [
        {
            id: 1,
            title: "Select Your Bus",
            description:
                "Choose your preferred bus, route, date and time that suits your travel plans.",
            icon: <FaBusSimple />,
        },
        {
            id: 2,
            title: "Booking & Confirm",
            description:
                "Enter your booking details, review your information and confirm your reservation.",
            icon: <FaWpforms />,
        },
        {
            id: 3,
            title: "Booking Payment",
            description:
                "Complete your payment securely using your preferred payment method.",
            icon: <MdOutlinePayment />,
        },
        {
            id: 4,
            title: "Start Your Roadtrip",
            description:
                "Get ready for your journey and enjoy a comfortable and reliable road trip.",
            icon: <FaMapLocationDot />,
        },
    ];


    return (
        <>
            <section className="px-4 sm:px-6 md:px-8 xl:px-20 2xl:px-28 mt-12 sm:mt-14 lg:mt-16 xl:mt-20 w-full h-auto">
                <div className="flex flex-col items-center gap-y-2 text-center">
                    <span className="text-base font-bold text-[#F0652B]">
                        How It Works
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        4 Steps To Booking a Bus On Shuttle
                    </h1>
                    <p className="text-light text-[0.91em] mt-1">
                        Book your bus journey quickly and easily. Choose your route, confirm your booking, make a secure payment, and get ready for a comfortable journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-10 sm:mt-12 gap-8">
                    {
                        bookingSteps.map((item) => {
                            return (
                                <div
                                    key={item.id}
                                    className="user-card group flex flex-col items-center px-5 py-7 gap-y-4 w-full rounded-lg transition-all duration-300">
                                    <span className="flex items-center justify-center w-16 h-14 rounded-lg text-3xl text-white bg-[#F0652B] group-hover:bg-black group-hover:text-[#F0652B] transition-all duration-300">
                                        {item.icon}
                                    </span>
                                    <h1 className="text-[1.3em] sm:text-[1.25em] lg:text-[1.1em] font-bold text-center text-gray-700">
                                        {item.title}
                                    </h1>
                                    <p className="text-[0.9em] text-center text-gray-700">
                                        {item.description}
                                    </p>
                                </div>
                            )
                        })
                    }
                </div>
            </section>
        </>
    )
}

export default BookingSteps