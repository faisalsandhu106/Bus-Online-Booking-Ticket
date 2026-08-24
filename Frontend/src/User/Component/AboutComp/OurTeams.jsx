
//* Our Teams

import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { NavLink } from "react-router-dom";

//* =========
const our_expert = [
    {
        id: 0,
        name: "Peter Owt",
        role: "Driver",
        image: "/Image/bus-driver-1.jpg",
        socialLink: {
            facebook: "https://facebook.com/",
            twitter: "https://x.com/i/jf/onboarding/web?redirect_after_login=%2F%40&mode=login",
            instagram: "https://instagram.com/",
        },
    },
    {
        id: 1,
        name: "Jack Aranda",
        role: "Driver",
        image: "/Image/bus-driver-2.jpg",
        socialLink: {
            facebook: "https://facebook.com/",
            twitter: "https://x.com/i/jf/onboarding/web?redirect_after_login=%2F%40&mode=login",
            instagram: "https://instagram.com/",
        },
    },
    {
        id: 2,
        name: "Bess Twish",
        role: "Driver",
        image: "/Image/bus-driver-3.jpg",
        socialLink: {
            facebook: "https://facebook.com/",
            twitter: "https://x.com/i/jf/onboarding/web?redirect_after_login=%2F%40&mode=login",
            instagram: "https://instagram.com/",
        },
    },
];

const OurTeams = () => {
    return (
        <>
            <section className="flex flex-col md:flex-row px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 pt-6 gap-6">
                {our_expert.map((item) => (
                    <div
                        key={item.id}
                        className="relative w-full sm:w-1/2 h-[450px] md:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden group"
                    >
                        <img
                            src={item.image}
                            alt={item.role}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* overlay name & role */}
                        <div className="absolute bottom-4 right-4 z-10 flex items-end justify-end w-full h-full bg-[#11111106]">
                            <div className="p-4 w-fit rounded-xl text-center bg-black">
                                <h1 className="text-base font-semibold text-white">
                                    {item.name}
                                </h1>
                                <h1 className="text-[0.85em] font-semibold text-[#F0652B]">
                                    {item.role}
                                </h1>
                            </div>
                        </div>

                        {/* overlay social links */}
                        <div className="absolute top-0 left-0 z-10 flex items-center justify-center w-full h-full xl:h-0 group-hover:h-full transition-all duration-300 bg-[#11111129]">
                            <div className="flex items-center gap-x-3">
                                <NavLink
                                    to={item.socialLink.facebook}
                                    target="_blank"
                                    className="flex items-center justify-center w-9 h-9 rounded-full xl:opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-125 text-white bg-[#F0652B]">
                                    <FaFacebookF />
                                </NavLink>
                                <NavLink
                                    to={item.socialLink.twitter}
                                    target="_blank"
                                    className="flex items-center justify-center w-9 h-9 rounded-full xl:opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-125 text-white bg-[#333]">
                                    <FaTwitter />
                                </NavLink>
                                <NavLink
                                    to={item.socialLink.instagram}
                                    target="_blank"
                                    className="flex items-center justify-center w-9 h-9 rounded-full xl:opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-125 text-white bg-[#F0652B]">
                                    <GrInstagram />
                                </NavLink>
                            </div>
                        </div>
                    </div>
                ))}
            </section>
        </>
    )
}

export default OurTeams