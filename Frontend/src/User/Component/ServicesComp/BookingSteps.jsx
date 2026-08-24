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
            <section className="px-4 sm:px-6 md:px-8 xl:px-20 2xl:px-28 my-12 sm:my-14 lg:my-16 xl:my-20 w-full h-auto">
                <div className="flex flex-col items-center gap-y-2 text-center">
                    <span className="text-base font-bold text-[#F0652B]">
                        How It Works
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        4 Steps To Booking a Bus On Shuttle
                    </h1>
                    <p className="mt-1 xl:px-24 text-light text-[0.91em]">
                        Book your bus journey quickly and easily. Choose your route, confirm your booking, make a secure payment, and get ready for a comfortable journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-10 sm:mt-12 gap-8 lg:gap-5 xl:gap-7">
                    {
                        bookingSteps.map((item) => {
                            return (
                                <div
                                    key={item.id}
                                    className="user-card group flex flex-col items-center px-5 py-7 w-full rounded-lg">
                                    <span className="flex items-center justify-center w-16 h-14 rounded-lg text-3xl text-gray-50 bg-[#F0652B] group-hover:bg-black group-hover:text-[#F0652B] transition-all duration-200">
                                        {item.icon}
                                    </span>
                                    <h1 className="heading-theme mt-5 text-[1.15em] sm:text-[1.02em] lg:text-base font-bold text-center">
                                        {item.title}
                                    </h1>
                                    <p className="mt-2 text-sm font-medium text-center text-gray-400">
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