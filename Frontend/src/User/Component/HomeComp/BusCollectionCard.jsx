import { MdAirlineSeatIndividualSuite } from "react-icons/md"
import { BsPeopleFill } from "react-icons/bs";
import { TbManualGearboxFilled } from "react-icons/tb";
import { AiFillInsurance } from "react-icons/ai";
import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const BusCollectionCard = () => {

    const buses = [
        {
            image: "./Image/bus-image4-800x540.jpg",
            name: "Volto 403",
            price: "$250",
            seats: "60 Seat",
            drivers: "2 Driver Staff",
            transmission: "Manual",
            insurance: "Fully Insured",
        },
        {
            image: "./Image/bus-image2-800x540.jpg",
            name: "Etiquette 101",
            price: "$250",
            seats: "50 Seat",
            drivers: "2 Driver Staff",
            transmission: "Manual",
            insurance: "Fully Insured",
        },
        {
            image: "./Image/bus-image1-800x540.jpg",
            name: "Volto 403",
            price: "$250",
            seats: "60 Seat",
            drivers: "2 Driver Staff",
            transmission: "Manual",
            insurance: "Fully Insured",
        },
    ];

    return (
        <>
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-7 xl:gap-x-10 gap-y-12 w-full">
                {buses.map((bus, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center w-full max-w-[360px]"
                    >
                        <img
                            className="w-full h-auto rounded-lg"
                            src={bus.image}
                            alt={bus.name}
                        />

                        <div className="user-box flex flex-col items-center py-8 -mt-10 w-[90%] min-h-[320px] rounded-md shadow-md hover:shadow-lg hover:scale-[1.02] duration-200">
                            {/* name & price */}
                            <div className="flex flex-col items-center pb-4 gap-y-6 border-b-2 border-gray-300">
                                <h2 className="heading-theme text-[1.4em] font-bold">
                                    {bus.name}
                                </h2>

                                <div className="flex items-center font-medium">
                                    <span className="text-[1.2em] text-[#F0652B]">
                                        {bus.price}
                                    </span>

                                    <span className="text-light mt-0.5 text-[0.8em]">
                                        /day
                                    </span>
                                </div>
                            </div>

                            {/* bus feature */}
                            <div className="flex flex-col items-center gap-y-4 mt-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-[#F0652B]">
                                        <BsPeopleFill />
                                    </span>
                                    <span className="text-light text-[0.9em] font-medium">
                                        {bus.seats}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-[#F0652B]">
                                        <MdAirlineSeatIndividualSuite />
                                    </span>
                                    <span className="text-light text-[0.9em] font-medium">
                                        {bus.drivers}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-[#F0652B]">
                                        <TbManualGearboxFilled />
                                    </span>
                                    <span className="text-light text-[0.9em] font-medium">
                                        {bus.transmission}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-[#F0652B]">
                                        <AiFillInsurance />
                                    </span>
                                    <span className="text-light text-[0.9em] font-medium">
                                        {bus.insurance}
                                    </span>
                                </div>
                            </div>

                            {/* detail & booking */}
                            <div className="flex items-center mt-6 gap-3">
                                <button className="px-5 py-[10px] text-sm font-semibold rounded-full">
                                    Book Now
                                </button>
                                <NavLink
                                    to={'#'}
                                    className="text-light flex items-center py-1 gap-2 text-[0.8em] font-bold">
                                    View Detail
                                    <FaLongArrowAltRight size={18} className="text-[#F0652B]" />
                                </NavLink>
                            </div>
                        </div>
                    </div>
                ))}
            </section>
        </>
    )
}

export default BusCollectionCard