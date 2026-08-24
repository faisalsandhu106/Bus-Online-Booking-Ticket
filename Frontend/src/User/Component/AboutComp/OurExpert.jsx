import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { NavLink } from "react-router-dom";

//* Our Expert
//* ==========
const our_expert = [
    {
        id: 0,
        name: "Faisal Nazir",
        role: "Shuttle Owner",
        image: "/Image/our-expert-image.jpg",
        socialLink: {
            facebook: "https://facebook.com/",
            twitter: "https://x.com/i/jf/onboarding/web?redirect_after_login=%2F%40&mode=login",
            instagram: "https://instagram.com/",
        },
    },
    {
        id: 1,
        name: "Jane Smith",
        role: "General Manager",
        image: "/Image/our-expert-image.jpg",
        socialLink: {
            facebook: "https://facebook.com/",
            twitter: "https://x.com/i/jf/onboarding/web?redirect_after_login=%2F%40&mode=login",
            instagram: "https://instagram.com/",
        },
    },
];

const OurExpert = () => {
    return (
        <>
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-10 px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 w-full">
                {/* Expert Content */}
                <div className="flex flex-col items-start gap-y-2">
                    <span className="text-base font-bold text-[#F0652B]">
                        Our Team
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        Our Expert Team
                    </h1>
                    <p className="mt-1 text-light text-[0.91em]">
                       Our experienced team is dedicated to making your shuttle journey simple, comfortable, and reliable. From booking assistance to travel support, we work together to provide a smooth experience for every passenger.
                    </p>
                    <NavLink to="/about-us/team">
                        <button className="mt-6 rounded-full px-7 py-3 text-sm font-semibold">
                            Show All Team
                        </button>
                    </NavLink>
                </div>

                {/* Expert Image */}
                <div className="xl:col-span-2 flex flex-col sm:flex-row gap-6">
                    {our_expert.map((item) => (
                        <div
                            key={item.id}
                            className="relative w-full sm:w-1/2 h-[500px] lg:h-[600px] xl:h-[500px] rounded-2xl overflow-hidden group"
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
                </div>
            </section>
        </>
    )
}

export default OurExpert