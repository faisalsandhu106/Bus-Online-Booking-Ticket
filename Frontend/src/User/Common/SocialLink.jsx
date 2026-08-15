import { RiInstagramFill, RiWhatsappFill } from "react-icons/ri";
import { FaFacebookF, FaTwitter } from "react-icons/fa"
import { NavLink } from "react-router-dom";


const SocialLink = () => {

    //* Social Link Paths
    //* =================
    const social_Link = [
        //* ====================
        {
            id: "0",
            URL: "#",
            icon: <FaFacebookF />
        },
        {
            id: "1",
            URL: "#",
            icon: <RiInstagramFill />
        },
        
        {
            id: "2",
            URL: "#",
            icon: <FaTwitter  />
        },
        {
            id: "3",
            URL: "https://wa.me/923040343547",
            icon: <RiWhatsappFill   />
        }
    ];


    return (
        <>
            <section className="mt-2 flex items-center gap-x-3">
                {
                    social_Link.map((item) => {
                        return (
                            <NavLink
                                key={item.id}
                                to={''}
                                className="p-[10px] text-lg rounded-lg text-white bg-[#F0652B] hover:scale-105 hover:text-orange-900 transition-all duration-200">
                                {item.icon}
                            </NavLink>
                        )
                    })
                }
            </section>
        </>
    )
}

export default SocialLink