import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { AiOutlineSafety } from "react-icons/ai";
import { MdOutlineDiscount } from "react-icons/md";
import { SiLinuxprofessionalinstitute } from "react-icons/si";
import { LuAlarmClockCheck } from "react-icons/lu";
import { MdOutlineBookOnline } from "react-icons/md";
import { BiSupport } from "react-icons/bi";


const OurServices = () => {

    const Our_Services = [
        {
            icon: <AiOutlineSafety />,
            title: "Safety Guarantee",
            description: "Lorem ipsum dolor sit amet, consectet adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
        },
        {
            icon: <MdOutlineDiscount />,
            title: "Discount & Promo",
            description: "Lorem ipsum dolor sit amet, consectet adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
        },
        {
            icon: <SiLinuxprofessionalinstitute />,
            title: "Professional Staff",
            description: "Lorem ipsum dolor sit amet, consectet adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
        },
        {
            icon: <LuAlarmClockCheck />,
            title: "Schedule On Time",
            description: "Lorem ipsum dolor sit amet, consectet adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
        },
        {
            icon: <MdOutlineBookOnline />,
            title: "Online Booking",
            description: "Lorem ipsum dolor sit amet, consectet adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
        },
        {
            icon: <BiSupport />,
            title: "24/7 Support",
            description: "Lorem ipsum dolor sit amet, consectet adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
        },
    ];


    return (
        <>
            <section className="px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 py-16 w-full h-auto">
                <div className="flex flex-col items-center gap-y-3 text-center">
                    <span className="text-base font-bold text-[#F0652B]">
                        Our Services
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        We Provide Best Services For You
                    </h1>
                    <p className="text-light text-[0.9em]">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center mt-8 sm:mt-10 gap-x-6 gap-y-6 sm:gap-y-10 w-full">
                    {
                        Our_Services.map((item) => {
                            const { title, description, icon } = item
                            return (
                                <div
                                    key={title}
                                    className="group relative isolate flex flex-col items-start gap-y-2 overflow-hidden rounded-lg border-2 px-4 py-8 sm:px-7 shadow-[var(--userCard-shadow)] border-[var(--user-card-borderColor)] transition-all duration-200 ease-in-out   after:absolute after:bottom-0 after:left-0 after:-z-10 after:h-0 after:w-full after:bg-[var(--button-bgColor)] after:content-[''] after:transition-all after:duration-500 after:ease-in-out hover:after:h-full"
                                >
                                    <span className="text-4xl text-[#F0652B] transition-colors duration-300 group-hover:text-white">
                                        {icon}
                                    </span>
                                    <h1 className="mt-1 text-xl font-semibold transition-colors duration-300 group-hover:text-white">
                                        {title}
                                    </h1>
                                    <p className="text-[0.85em] text-gray-500 transition-colors duration-300 group-hover:text-white">
                                        {description}
                                    </p>
                                    <NavLink
                                        to="/services"
                                        className="mt-2 flex items-center gap-x-1 text-[0.8em] font-semibold text-[#F0652B] transition-colors duration-300 group-hover:text-white">
                                        <span>Read More</span>
                                        <FaLongArrowAltRight className="mt-1 text-sm transition-transform duration-300 group-hover:translate-x-1" />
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