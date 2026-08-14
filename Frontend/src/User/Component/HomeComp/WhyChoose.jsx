import CountUp from 'react-countup';
import { FaBus } from "react-icons/fa"
import { MdOutlineSentimentSatisfied } from "react-icons/md";
import { IoCheckmarkDoneCircleSharp } from "react-icons/io5";
import { GiTeamIdea } from "react-icons/gi";

const WhyChoose = () => {

    const why_choose = [
        {
            title: 25,
            description: "Buses Ready",
            icon: <FaBus />
        },
        {
            title: 2640,
            description: "Satisfied Customer",
            icon: <MdOutlineSentimentSatisfied />
        },
        {
            title: 2836,
            description: "Booking Done",
            icon: <IoCheckmarkDoneCircleSharp />
        },
        {
            title: 75,
            description: "Professional Team",
            icon: <GiTeamIdea />
        }
    ];


    return (
        <>
            <section className="grid grid-cols-1 xl:grid-cols-2 justify-items-center w-full h-auto">
                <div className="w-full h-auto">
                    <img
                        className="w-full h-full object-cover"
                        src="/Image/woman-holding-digital.jpg"
                        alt="Bus travel"
                    />
                </div>
                <div className="flex flex-col items-start justify-center gap-y-4 px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-8 py-10 w-full text-white bg-black">
                    <span className="text-base font-bold text-[#F0652B]">
                        Why Choose Us
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        We Are Experts In Bus Charter Service Company Since 1997
                    </h1>
                    <p className="text-[0.91em] text-gray-300">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 justify-items-start mt-5 gap-10 w-full h-auto">
                        {
                            why_choose.map((item, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="flex items-center justify-start gap-x-4">
                                        <span className="text-[2.4em] text-[#F0652B]">
                                            {item.icon}
                                        </span>
                                        <div className="flex flex-col gap-y-1">
                                            {/* <div className="flex items-center gap-x-1 text-xl font-bold">
                                                <CountUp
                                                    end={item.title}
                                                    separator=","
                                                    duration={4}
                                                    enableScrollSpy
                                                    scrollSpyOnce
                                                />
                                                <span>+</span>
                                            </div> */}
                                            <span className="text-[0.9em] font-medium text-gray-300">
                                                {item.description}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default WhyChoose