import { IoCallSharp } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { RiCloseLargeFill } from "react-icons/ri";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { AnimatePresence, motion } from "framer-motion";
import ThemeComp from "../../Common/ThemeComp";

const Header = () => {

  //* Toggle Menu Bar State
  //* =====================
  const [isMenu, setMenu] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);


  //* ScrollY Full Screen Header Hide & Show useEffect
  //* ================================================
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide after one full screen scroll
      if (currentScrollY > window.innerHeight) {
        if (currentScrollY > lastScrollY) {
          // scrolling down
          setHideHeader(true);
        } else {
          // scrolling up
          setHideHeader(false);
        }
      } else {
        setHideHeader(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);


  return (
    <>
      <motion.header
        animate={{ y: hideHeader ? "-100%" : "0%" }}
        transition={{
          duration: 0.3,
          ease: "easeInOut"
        }}
        className="fixed top-0 left-0 z-30 px-2 md:px-12 xl:px-16 2xl:px-20 py-4 w-full h-auto">
        <div className="user-box flex items-center justify-between px-5 xl:px-0 xl:pl-4 w-full h-16 xl:h-18 rounded-lg shadow-sm overflow-hidden">
          {/* Site Logo */}
          <img
            className="w-28 md:w-32 xl:w-36 h-auto"
            src="/Image/logo-black-new-1024x260.png" alt="site-logo"
          />

          {/* Navbar Links */}
          <div className="hidden xl:flex">
            <Navbar />
          </div>

          {/* Contact Number */}
          <div className="relative hidden xl:flex flex-col items-center justify-center w-48 h-full text-white bg-[#F0652B]">
            <div className="absolute top-0 -left-7 flex items-center w-fit h-full">
              <span className="user-box group p-1  text-lg rounded-full bg-[#F0652B">
                {/* <IoCallSharp className="animate-pulse group-hover:animate-none" /> */}
                <ThemeComp />
              </span>
            </div>

            <h1 className="text-[1em] font-semibold">Contact Us Now</h1>
            <a href={"tel:+923046594966"} className="text-[0.8em]">
              +92304 6594966
            </a>
          </div>

          {/* Menu Button */}
          <span
            onClick={() => setMenu(true)}
            className="xl:hidden text-3xl text-[#e1622b]">
            <IoMdMenu />
          </span>
        </div>
      </motion.header>

      {/* Responsive Navbar */}
      <AnimatePresence>
        {isMenu && (
          <motion.div
            initial={{ x: -400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            transition={{ duration: 0.6, ease: [0.6, 0.2, 0.2, 1] }}
            className="user-box fixed top-0 left-0 z-30 px-6 py-8 w-[90%] sm:w-80 h-screen xl:hidden">
            <div className="flex items-center justify-between">
              <img
                className="w-32 h-auto"
                src="./Image/logo-black-new-1024x260.png" alt="site-logo"
              />

              <span
                onClick={() => setMenu(false)}
                className="xl:hidden text-2xl text-[#e1622b]">
                <RiCloseLargeFill />
              </span>
            </div>

            <div className="mt-14">
              <Navbar
                setMenu={setMenu} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header