import { NavLink } from "react-router-dom";

const Navbar = ({ setMenu }) => {
    
    const site_page = [
        { url: "/home", name: "Home" },
        { url: "/about-us", name: "About Us" },
        { url: "/services", name: "Services" },
        { url: "/our-bus", name: "Our Bus" },
        { url: "/FAQs", name: "FAQs" },
        { url: "/our-team", name: "Team" },
        { url: "/contact-us", name: "Contact Us" },
    ];

    return (
        <nav className="w-full">
            <ul className="xl:flex items-center justify-center space-y-5 xl:space-y-0 gap-8 xl:gap-7">
                {site_page.map(({ url, name }) => (
                    <li key={url}>
                        <NavLink
                            to={url}
                            onClick={() => setMenu?.(false)}
                            className={({ isActive }) =>
                                isActive
                                    ? "text-[1em] xl:text-[0.91em] font-medium duration-150 capitalize text-[#F0652B]"
                                    : "text-[1em] xl:text-[0.91em] font-medium duration-150 capitalize hover:text-[#F0652B]"
                            }
                        >
                            {name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navbar;