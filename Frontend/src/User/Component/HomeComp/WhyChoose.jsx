import { FaBus } from "react-icons/fa";
import { MdOutlineSentimentSatisfied } from "react-icons/md";
import { IoCheckmarkDoneCircleSharp } from "react-icons/io5";
import { GiTeamIdea } from "react-icons/gi";
// import CountUp from "react-countup";

const WhyChoose = () => {

    const why_choose = [
        {
            count: 25,
            description: "Buses Ready",
            icon: <FaBus />,
        },
        {
            count: 2640,
            description: "Satisfied Customer",
            icon: <MdOutlineSentimentSatisfied />,
        },
        {
            count: 2836,
            description: "Booking Done",
            icon: <IoCheckmarkDoneCircleSharp />,
        },
        {
            count: 75,
            description: "Professional Team",
            icon: <GiTeamIdea />,
        },
    ];

    return (
        <section className="grid grid-cols-1 xl:grid-cols-2 justify-items-center pt-10 sm:pt-14 xl:pt-16 w-full h-auto">
            {/* Left Side */}
            <div className="w-full h-auto">
                <img
                    className="w-full h-full object-cover"
                    src="/Image/woman-holding-digital.jpg"
                    alt="Bus travel"
                />
            </div>

            {/* Rigth Side */}
            <div className="flex flex-col items-start justify-center gap-y-3 px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-28 py-14 w-full text-gray-100 bg-black">
                <span className="text-base font-bold text-[#F0652B]">
                    Why Choose Us
                </span>

                <h1 className="text-3xl xl:text-4xl font-bold">
                    We Are Experts In Bus Charter Service Company Since 1997
                </h1>

                <p className="text-[0.91em] mt-1 text-gray-300">
                    With years of experience in passenger transportation, we are committed to
                    providing safe, comfortable, and reliable bus charter services. From
                    convenient online booking to professional service and well-maintained
                    vehicles, we make every journey simple, smooth, and stress-free.
                </p>

                {/* Counter Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 justify-items-start mt-8 gap-10 w-full h-auto">
                    {why_choose.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-start justify-start gap-x-4"
                        >
                            {/* Icon */}
                            <span className="text-[2.2em] text-[#F0652B]">
                                {item.icon}
                            </span>

                            <div className="flex flex-col gap-y-1">
                                <div className="flex items-center gap-x-1">
                                    <h1 className="text-[1.6em] font-bold">
                                        {item.count}
                                        {/* <CountUp
                                        end={item.count}
                                        separator=","
                                        duration={4}
                                        enableScrollSpy
                                        scrollSpyOnce
                                    /> */}
                                    </h1>
                                    <span className="text-xl font-semibold text-[#F0652B]">+</span>
                                </div>

                                <span className="text-[0.9em] font-medium text-gray-400">
                                    {item.description}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;