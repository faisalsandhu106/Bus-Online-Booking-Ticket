import { IoIosArrowDroprightCircle } from "react-icons/io"
import { NavLink } from "react-router-dom"

const PageHeader = ({ img, page, description }) => {
    return (
        <>
            <section className="relative w-full h-[480px] xl:h-[550px] overflow-hidden">
                <img
                    className="w-full h-full sm:h-auto"
                    src={img} alt="page-header-image"
                />

                <div className="absolute top-0 left-0 flex flex-col sm:flex-row items-center sm:items-end justify-end sm:justify-between px-4 sm:px-6 md:px-8 lg:px-10 xl:px-20 2xl:px-24 pb-10 sm:pb-20 xl:pb-28 gap-y-5 w-full h-full text-white bg-black/65">
                    <div className="w-full sm:w-[60%] lg:w-[65%] text-center sm:text-start">
                        <h1 className="text-[1.8em] font-bold">
                            {page}
                        </h1>
                        <p className="mt-5 text-[0.9em] text-gray-100">
                            {description}
                        </p>
                    </div>
                    <div className="flex items-center gap-x-2 text-sm font-medium sm:h-1/2 text-gray-100">
                        <NavLink
                            to={'/home'}
                            className={'hover:text-[#F0652B] hover:underline transition-all duration-200'}
                        >
                            Home
                        </NavLink>
                        <span className="text-xl text-[#F0652B]">
                            <IoIosArrowDroprightCircle />
                        </span>
                        <h1>
                            {page}
                        </h1>
                    </div>
                </div>
            </section>
        </>
    )
}

export default PageHeader