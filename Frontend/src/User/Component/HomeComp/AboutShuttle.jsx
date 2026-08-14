import { GoCheckCircleFill } from "react-icons/go";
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
            <section className="grid grid-cols-1 xl:grid-cols-2 justify-items-center px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 py-10 gap-10 w-full min-h-100">
                <div className="flex flex-col items-start gap-y-4">
                    <span className="text-base font-bold text-[#F0652B]">
                        About Shuttle
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        More Than 25 Years We Provide Bus Charter Service For You
                    </h1>
                    <p className="text-light text-[0.9em]">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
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
                        <button className="mt-8 rounded-full px-7 py-3 text-sm font-semibold">
                            More About
                        </button>
                    </NavLink>
                </div>
                <div className="relative w-full overflow-hidden">
                    <img
                        className="w-full xl:w-100 h-full object-cover rounded-xl"
                        src="/Image/the-girls-enter.jpg"
                        alt="Bus travel"
                    />

                    <div className=" absolute bottom-0 left-0 flex items-end p-2">
                        <div className="min-w-30 py-14 rounded-2xl bg-white">
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 mt-10 md:mt-20 xl:mt-10 w-40 md:w-80 xl:w-55 h-1/2">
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