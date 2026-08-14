import { NavLink } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const PageNotFound = () => {
  return (
    <main className="fixed top-0 left-0 z-100 w-full min-h-screen bg-white flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
      <div className="w-full max-w-5xl">
        <div className="grid items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div className="text-center lg:text-left">
            <span className="inline-block rounded-full bg-[#F0652B]/10 px-4 py-2 text-sm font-semibold text-[#F0652B]">
              Page Not Found
            </span>

            <h1 className="mt-5 text-7xl font-extrabold tracking-tight text-gray-900 sm:text-8xl lg:text-9xl">
              404
            </h1>

            <h2 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
              Oops! We lost this page.
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-500 sm:text-base lg:mx-0">
              The page you're looking for may have been removed,
              renamed, or is temporarily unavailable. Let's get
              you back to somewhere useful.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <NavLink
                to="/"
                className="
                  inline-flex w-full items-center justify-center
                  gap-2 rounded-lg bg-[#F0652B]
                  px-6 py-3.5 text-sm font-semibold
                  text-white shadow-lg shadow-[#F0652B]/20
                  transition-all duration-300
                  hover:bg-[#d95420]
                  hover:shadow-xl
                  sm:w-auto
                "
              >
                <FaArrowLeft className="text-xs" />
                Back to Home
              </NavLink>

              <NavLink
                to="/services"
                className="
                  inline-flex w-full items-center justify-center
                  rounded-lg border border-gray-200
                  bg-white px-6 py-3.5 text-sm
                  font-semibold text-gray-700
                  transition-all duration-300
                  hover:border-[#F0652B]
                  hover:text-[#F0652B]
                  sm:w-auto
                "
              >
                Explore Services
              </NavLink>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative flex items-center justify-center">
            {/* Decorative circles */}
            <div className="absolute h-64 w-64 rounded-full bg-[#F0652B]/5 sm:h-80 sm:w-80" />

            <div className="absolute h-48 w-48 rounded-full border border-[#F0652B]/10 sm:h-64 sm:w-64" />

            {/* 404 Card */}
            <div
              className="
                relative flex h-64 w-64
                items-center justify-center
                rounded-4xl
                border border-gray-100
                bg-white
                shadow-[0_25px_70px_rgba(0,0,0,0.08)]
                sm:h-80 sm:w-80
              "
            >
              <div className="text-center">
                <div
                  className="
                    mx-auto flex h-20 w-20
                    items-center justify-center
                    rounded-2xl
                    bg-[#F0652B]
                    text-3xl font-extrabold
                    text-white
                    shadow-lg
                    shadow-[#F0652B]/30
                    sm:h-24 sm:w-24
                    sm:text-4xl
                  "
                >
                  404
                </div>

                <p className="mt-5 text-sm font-medium text-gray-400">
                  Nothing here
                </p>

                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F0652B]" />
              </div>
            </div>

            {/* Floating dots */}
            <span className="absolute left-2 top-10 h-3 w-3 rounded-full bg-[#F0652B] sm:left-8" />
            <span className="absolute bottom-8 right-2 h-4 w-4 rounded-full bg-[#F0652B]/30 sm:right-8" />
            <span className="absolute right-8 top-2 h-2 w-2 rounded-full bg-gray-300" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default PageNotFound;