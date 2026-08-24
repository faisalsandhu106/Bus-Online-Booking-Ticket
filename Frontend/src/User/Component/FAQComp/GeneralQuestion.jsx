import { useState } from "react";
import { motion } from "framer-motion"
import { NavLink } from "react-router-dom"
import GeneralQuestionList from "./GeneralQuestionList";
import { FaLongArrowAltRight } from "react-icons/fa";

//* General_Question 
//* ================
const General_Question = [
    {
        id: "1",
        question: "How can I book a shuttle?",
        answer:
            "You can book a shuttle online by selecting your departure location, destination, travel date, preferred schedule, and available seat. Simply follow the booking steps to complete your reservation.",
    },
    {
        id: "2",
        question: "Can I select my preferred seat?",
        answer:
            "Yes, when seat selection is available for your chosen shuttle, you can select your preferred seat during the booking process.",
    },
    {
        id: "3",
        question: "Can I cancel or modify my booking?",
        answer:
            "Cancellation and modification options depend on the booking terms of the selected shuttle service. Please review the cancellation policy before confirming your reservation.",
    },
    {
        id: "4",
        question: "How can I check my booking details?",
        answer:
            "After completing your booking, you can review your journey details, including the shuttle schedule, departure location, destination, and seat information from your booking confirmation.",
    },
    {
        id: "5",
        question: "What information do I need to make a booking?",
        answer:
            "You will generally need your name, contact information, travel date, departure location, destination, and preferred shuttle schedule to complete your booking.",
    },
    {
        id: "6",
        question: "How will I receive my booking confirmation?",
        answer:
            "Once your booking is successfully completed, your confirmation details will be provided through the contact information you submitted during the booking process.",
    },
];


//* DownToUp Animation Motion JS
//* ============================
const DownToUpAnimation = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            // Stagger children by 0.1s, starting after a 0.2s delay
            delayChildren: 0.1,
            staggerChildren: 0.1,
        },
    },
};

const GeneralQuestion = () => {

    //* State for Active FAQ Item
    //* =========================
    const [isActive, setIsActive] = useState(false);


    //* Handle FAQ Item Toggle
    //* ======================
    const hendleButton = (id) => {
        setIsActive((prev) => (prev === id ? false : id))
    };


    return (
        <>
            <div className="grid grid-cols-1 xl:grid-cols-2 justify-items-center px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 gap-10 w-full h-auto">
                {/* Left Side */}
                <div className="flex flex-col gap-10 w-full">
                    <div className="flex flex-col items-start gap-y-2">
                        <span className="text-base font-bold text-[#F0652B]">
                            FAQs
                        </span>
                        <h1 className="text-3xl lg:text-4xl font-bold">
                            General Questions
                        </h1>
                        <p className="text-light mt-1 text-[0.91em]">
                            Find quick answers to common questions about our shuttle services, including booking, routes, schedules, facilities, payments, cancellations, and your overall travel experience.
                        </p>
                        <NavLink to="/FAQs">
                            <button className="mt-4 rounded-full px-7 py-3 text-sm font-semibold">
                                More FAQs
                            </button>
                        </NavLink>
                    </div>

                    <motion.ul
                        initial={"hidden"}
                        whileInView={"show"}
                        variants={DownToUpAnimation}
                        viewport={{ once: true }}
                        className='flex flex-col gap-y-3 w-full h-auto'>
                        {
                            General_Question.map((items) => {
                                return <GeneralQuestionList
                                    key={items.id}
                                    General_Question={items}
                                    isActive={isActive === items.id}
                                    onToggle={() => hendleButton(items.id)}
                                />
                            })
                        }
                    </motion.ul>
                </div>

                {/* Rigth Side */}
                <div className="relative w-full overflow-hidden">
                    <img
                        className="w-full h-full object-cover rounded-xl"
                        src="/Image/young-pretty-female-with-backpack.jpg"
                        alt="Bus travel"
                    />

                    <div className="absolute bottom-4 left-2 md:left-4 flex items-end">
                        <div className="user-box flex flex-col p-4 gap-1 w- rounded-lg">
                            <h1 className="text-base font-bold">
                                If You Need Help, Get Contact
                            </h1>
                            <NavLink
                                to={'/contact-us'}
                                className="group flex items-center gap-x-2 text-[0.8em] font-medium text-[#F0652B] hover:text-[#c34713] transition-all duration-200">
                                View All
                                <FaLongArrowAltRight size={16} className="mt-0.5 group-hover:translate-x-1.5 transition-all duration-200" />
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default GeneralQuestion