import { GoCheckCircleFill } from "react-icons/go";
import { MdOutlineSentimentSatisfied } from "react-icons/md";
import { NavLink } from 'react-router-dom'

const AboutShuttle = () => {

    const shuttle_Service = [
        {
            id: "0",
            title: "Brilient Client Service"
        },
        {
            id: "1",
            title: "User Experience"
        },
        {
            id: "2",
            title: "24/7 Support"
        },
        {
            id: "3",
            title: "Big Data & Analytics"
        },
        {
            id: "4",
            title: "Free Consultations"
        },
        {
            id: "5",
            title: "Quick Tips and Advice"
        }
    ];


    return (
        <>
            <section className="grid grid-cols-1 xl:grid-cols-2 justify-items-center px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 pt-10 sm:pt-14 xl:pt-16 gap-10 w-full min-h-100">
                {/* Left Side */}
                <div className="flex flex-col items-start gap-y-2">
                    <span className="text-base font-bold text-[#F0652B]">
                        About Shuttle
                    </span>
                    <h1 className="text-3xl font-bold">
                        More Than 25 Years We Provide Bus Charter Service For You
                    </h1>
                    <p className="text-light mt-1 text-[0.91em]">
                        For more than 25 years, we have been providing safe, comfortable, and
                        reliable bus charter services for individuals, families, and groups. Our
                        experienced team and well-maintained vehicles ensure a smooth and
                        convenient travel experience from booking to arrival.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 mt-5 gap-x-14 gap-y-3">
                        {
                            shuttle_Service.map((item) => {
                                const { id, title } = item
                                return (
                                    <div
                                        key={id}
                                        className="flex items-center gap-x-5">
                                        <GoCheckCircleFill className="text-lg text-[#F0652B]" />

                                        <h1 className="text-light text-sm font-medium">
                                            {title}
                                        </h1>
                                    </div>
                                )
                            })
                        }
                    </div>
                    <NavLink to="/about-us">
                        <button className="mt-6 rounded-full px-7 py-3 text-sm font-semibold">
                            More About
                        </button>
                    </NavLink>
                </div>

                {/* Rigth Side */}
                <div className="relative w-full overflow-hidden">
                    <img
                        className="w-full xl:w-100 h-full object-cover rounded-xl"
                        src="/Image/the-girls-enter.jpg"
                        alt="Bus travel"
                    />

                    <div className="absolute bottom-4 left-2 md:left-4 flex items-end">
                        <div className="user-box flex items-start px-3 py-4 gap-2 rounded-lg">
                            <span className="text-[2.2em] text-[#F0652B]">
                                <MdOutlineSentimentSatisfied />
                            </span>
                            <div className="flex flex-col gap-y-1">
                                <div className="flex items-center gap-x-1">
                                    <h1 className="heading-theme text-[1.5em] font-bold">
                                        25
                                    </h1>
                                    <span className="text-xl font-semibold text-[#F0652B]">+</span>
                                </div>
                                <span className="text-light text-[0.9em] font-medium">
                                    Years Experience
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 mt-7 md:mt-20 xl:mt-10 w-36 md:w-80 xl:w-55 h-1/2">
                        <img
                            className="w-full object-cover rounded-xl border-8 border-white"
                            src="/Image/man-wearing-a-protective.jpg"
                            alt="Bus travel"
                        />
                    </div>
                </div>
            </section>
        </>
    )
}

export default AboutShuttle