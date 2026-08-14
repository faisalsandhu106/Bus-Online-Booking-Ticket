import { FaFacebookF } from "react-icons/fa"
import { IoIosArrowForward } from "react-icons/io";
import { IoCallSharp, IoLogoWhatsapp, IoLogoYoutube, IoMail } from "react-icons/io5"
import { FaLocationDot } from "react-icons/fa6";
import { NavLink } from "react-router-dom"
import { RiInstagramFill } from "react-icons/ri";

const Footer = () => {

  //* Current Year Method
  //* ===================
  const currentYear = new Date().getFullYear();


  //* GoTOTop Function 
  //* ================
  const GoMoveToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    })
  };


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
      URL: "https://wa.me/923040343547",
      icon: <IoLogoWhatsapp />
    },
    {
      id: "3",
      URL: "#",
      icon: <IoLogoYoutube />
    }
  ];


  //* Site Link Paths
  //* ===============
  const Quick_Link = [
    {
      title: "Home",
      url: "/home"
    },
    {
      title: "About Us",
      url: "/about-us"
    },
    {
      title: "Services",
      url: "/services"
    },
    {
      title: "Our Bus",
      url: "/our-bus"
    },
    {
      title: "Contact Us",
      url: "/contact-us"
    }
  ];


  //* Contact Link Paths
  //* ==================
  const Contact_Info = [
    {
      title: 'Khurrianwala, Faisalabad, Punjab',
      url: "",
      icon: <FaLocationDot />
    },
    {
      title: '+92304 6594966',
      url: "tel:923040343547",
      icon: <IoCallSharp />
    },
    {
      title: 'faisalsandhu106@gmail.com',
      url: "mailto:faisalsandhu106@gmail.com",
      icon: <IoMail />
    }
  ];


  return (
    <>
      <footer className="px-4 sm:px-6 lg:px-10 xl:px-20 2xl:px-24 w-full h-auto text-[0.99em] text-gray-300 bg-black">
        <div className="pt-10 md:pt-16 xl:pt-20 pb-5 md:pb-16 xl:pb-24 grid md:grid-cols-3 xl:grid-cols-4 justify-items-center gap-y-8 md:gap-y-10 w-full">
          {/* social_Link */}
          <div className="flex flex-col gap-y-4 w-full md:w-fit">
            <img
              className="w-40 md:w-44 xl:w-52 h-auto"
              src="./Image/logo-white-footer.png" alt="site-logo"
            />
            <p className="text-[0.85em]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
            </p>
            <div className="mt-2 flex items-center gap-x-3">
              {
                social_Link.map((item) => {
                  return (
                    <NavLink
                      key={item.id}
                      to="#"
                      className="p-2 text-base rounded-lg text-white bg-[#F0652B] hover:scale-105 transition-all duration-150">
                      {item.icon}
                    </NavLink>
                  )
                })
              }
            </div>
          </div>

          {/* Quick_Link */}
          <div className="flex flex-col gap-y-5 w-full md:w-fit xl:1/2">
            <h1 className="text-xl font-semibold text-amber-50">
              Quick Links
            </h1>
            <ul className="flex flex-col gap-y-2 font-medium">
              {
                Quick_Link.map((item) => {
                  return (
                    <li
                      key={item.title}
                      className="flex items-center gap-x-3"
                    >
                      <span className="text-[0.9em] text-[#F0652B]">
                        <IoIosArrowForward />
                      </span>
                      <NavLink
                        to={item.url}
                        className={"text-[0.82em] hover:text-[#F0652B] transition-all duration-150"}
                      >
                        {item.title}
                      </NavLink>
                    </li>
                  )
                })
              }
            </ul>
          </div>

          {/* Contact_Info */}
          <div className="flex flex-col gap-y-5 w-full xl:mr-16 md:w-fit">
            <h1 className="text-xl font-semibold text-amber-50">
              Contact Info
            </h1>
            <ul className="flex flex-col gap-y-3 font-medium">
              {
                Contact_Info.map((item) => {
                  return (
                    <li
                      key={item.title}
                      className="flex items-center gap-x-3 pb-2 border-b border-gray-600"
                    >
                      <span className="text-[1em] text-[#F0652B]">
                        {item.icon}
                      </span>
                      <NavLink
                        to={item.url}
                        className={"text-[0.82em] hover:text-[#F0652B] transition-all duration-150"}
                      >
                        {item.title}
                      </NavLink>
                    </li>
                  )
                })
              }
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col md:items-start gap-y-5 w-full xl:w-fit">
            <h1 className="text-xl font-semibold text-amber-50">
              Newsletter
            </h1>
            <div className="flex flex-col gap-y-4 font-medium">
              <p className="text-[0.85em]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
              </p>
              <form className="flex items-center justify-center w-fit rounded-sm overflow-hidden">
                <input
                  type="search"
                  placeholder="Enter Your Email"
                  required
                  className="px-3 py-3 text-gray-800 bg-white focus:outline-none"
                />
                <button className="flex items-center justify-center w-12 h-full text-xl text-amber-50 bg-[#F0652B] hover:scale-100">
                  <IoMail />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between py-6 gap-y-1 border-t text-[0.82em]">
          <div className="flex items-center gap-x-1">
            <span>Bus Charter Service. Develop by</span>
            <NavLink
              target="_blank"
              to="https://faisal-nazir-portfolio.vercel.app/"
              className={" hover:underline hover:text-[#F0652B] transition-all duration-150"}>
              Faisal Nazir
            </NavLink>
          </div>
          <span>
            Copyright © {currentYear}. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  )
}

export default Footer