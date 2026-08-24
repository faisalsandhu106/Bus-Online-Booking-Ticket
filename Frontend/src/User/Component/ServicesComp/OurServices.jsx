import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { AiOutlineSafety } from "react-icons/ai";
import { MdOutlineDiscount } from "react-icons/md";
import { SiLinuxprofessionalinstitute } from "react-icons/si";
import { LuAlarmClockCheck } from "react-icons/lu";
import { MdOutlineBookOnline } from "react-icons/md";
import { BiSupport } from "react-icons/bi";

//* Our Services
//* ============
const Our_Services = [
    {
        icon: <AiOutlineSafety />,
        title: "Safety Guarantee",
        description: "Travel with confidence knowing that safety is our priority, with well-maintained buses and reliable service for every journey.",
    },
    {
        icon: <MdOutlineDiscount />,
        title: "Discount & Promo",
        description: "Enjoy competitive fares and special promotions designed to give you greater value and make your journey more affordable.",
    },
    {
        icon: <SiLinuxprofessionalinstitute />,
        title: "Professional Staff",
        description: "Our experienced and professional staff are committed to providing friendly, reliable, and efficient service throughout your journey.",
    },
    {
        icon: <LuAlarmClockCheck />,
        title: "Schedule On Time",
        description: "We value your time and work to maintain dependable schedules so you can travel with confidence and avoid unnecessary delays.",
    },
    {
        icon: <MdOutlineBookOnline />,
        title: "Online Booking",
        description: "Book your journey quickly and conveniently online, select your preferred schedule, choose your seat, and confirm your trip with ease.",
    },
    {
        icon: <BiSupport />,
        title: "24/7 Support",
        description: "Our dedicated support team is available around the clock to assist with bookings, travel information, and any questions you may have.",
    },
];


const OurServices = () => {
    return (
        <>
            <section className="px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 pt-10 sm:pt-14 xl:pt-16 w-full h-auto">
                <div className="flex flex-col items-center gap-y-2 text-center">
                    <span className="text-base font-bold text-[#F0652B]">
                        Our Services
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        We Provide Best Services For You
                    </h1>
                    <p className="text-light mt-1 text-[0.91em]">
                        We offer a complete range of reliable shuttle and bus transportation
                        services designed to make every journey comfortable, convenient, and
                        stress-free. From easy online booking and flexible travel options to
                        professional service, well-maintained vehicles, and dependable schedules,
                        we focus on delivering a safe and seamless experience from departure to
                        arrival. Whether you are travelling alone, with family, or as part of a
                        group, our services are designed to meet your travel needs with comfort,
                        efficiency, and peace of mind.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center mt-8 sm:mt-10 gap-x-6 gap-y-6 sm:gap-y-10 w-full">
                    {
                        Our_Services.map((item) => {
                            const { title, description, icon } = item
                            return (
                                <div
                                    key={title}
                                    className="user-card group relative isolate flex flex-col items-start justify-between gap-y-2 overflow-hidden rounded-lg px-4 py-8 sm:px-7 transition-all duration-200 ease-in-out after:absolute after:bottom-0 after:left-0 after:-z-10 after:h-0 after:w-full after:bg-[var(--button-bgColor)] after:content-[''] after:transition-all after:duration-500 after:ease-in-out hover:after:h-full"
                                >
                                    <div className="flex flex-col gap-y-2">
                                        <span className="text-4xl text-[#F0652B] transition-colors duration-300 group-hover:text-white">
                                            {icon}
                                        </span>
                                        <h1 className="mt-1 text-xl font-semibold transition-colors duration-300 group-hover:text-white">
                                            {title}
                                        </h1>
                                        <p className="text-[0.85em] text-gray-400 transition-colors duration-300 group-hover:text-white">
                                            {description}
                                        </p>
                                    </div>
                                    <NavLink
                                        to="/services"
                                        className="mt-2 flex gap-x-1 text-[0.85em] font-semibold text-[#F0652B] transition-colors duration-300 group-hover:text-white">
                                        <span>Read More</span>
                                        <FaLongArrowAltRight className="mt-[6px] transition-transform duration-300 group-hover:translate-x-2" />
                                    </NavLink>
                                </div>
                            )
                        })
                    }
                </div>
            </section>
        </>
    )
}

export default OurServices