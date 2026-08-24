import { useState } from "react";
import { motion } from "framer-motion"
import { FaCaretDown } from "react-icons/fa";


const facilitiesQuestions = [
    {
        id: 1,
        question: "What facilities are available on the shuttle bus?",
        answer: "Our shuttle buses are equipped with comfortable seating and essential facilities to make your journey safe and convenient."
    },
    {
        id: 2,
        question: "Are the shuttle buses air-conditioned?",
        answer: "Yes, our shuttle buses are air-conditioned to provide a comfortable travel experience."
    },
    {
        id: 3,
        question: "Is comfortable seating available?",
        answer: "Yes, our buses provide comfortable seating for passengers throughout the journey."
    },
    {
        id: 4,
        question: "Is luggage space available?",
        answer: "Yes, luggage space is available for passengers. Please check our luggage policy for size and quantity limits."
    },
    {
        id: 5,
        question: "Are charging ports available on the bus?",
        answer: "Charging facilities may be available on selected buses. Please check your bus details before booking."
    },
    {
        id: 6,
        question: "Is Wi-Fi available on the shuttle bus?",
        answer: "Wi-Fi availability depends on the shuttle service and vehicle. Please check the facilities listed for your selected journey."
    },
    {
        id: 7,
        question: "Are the buses accessible for passengers with disabilities?",
        answer: "Accessibility facilities may vary by vehicle. Please contact our support team before booking so we can assist with your requirements."
    },
    {
        id: 8,
        question: "Are restrooms available on the shuttle bus?",
        answer: "Restroom facilities are generally not available onboard. Rest stops may be provided on longer journeys where applicable."
    },
    {
        id: 9,
        question: "Can I bring extra luggage?",
        answer: "Additional luggage may be subject to availability and extra charges. Please check the luggage policy before travelling."
    },
    {
        id: 10,
        question: "Are facilities available for children and elderly passengers?",
        answer: "Our services are designed to provide a comfortable journey for passengers of all ages. Please contact us in advance if you require special assistance."
    }
];

const paymentQuestions = [
    {
        id: 1,
        question: "What payment methods are available?",
        answer: "We accept multiple secure payment methods, including credit cards, debit cards, and other available online payment options."
    },
    {
        id: 2,
        question: "Is online payment secure?",
        answer: "Yes, our online payment process uses secure payment technology to protect your payment and personal information."
    },
    {
        id: 3,
        question: "Can I pay for my ticket online?",
        answer: "Yes, you can conveniently pay for your shuttle ticket online during the booking process."
    },
    {
        id: 4,
        question: "Will I receive a payment confirmation?",
        answer: "Yes, after a successful payment, you will receive a confirmation of your booking and payment."
    },
    {
        id: 5,
        question: "What should I do if my payment fails?",
        answer: "If your payment fails, please check your payment details and try again. If the problem continues, contact our customer support team for assistance."
    },
    {
        id: 6,
        question: "What should I do if money is deducted but my booking is not confirmed?",
        answer: "If money has been deducted but your booking is not confirmed, please contact our support team with your payment details so we can verify the transaction."
    },
    {
        id: 7,
        question: "Can I get a refund for my booking?",
        answer: "Refunds are subject to our cancellation and refund policy. Please review the applicable terms for your booking."
    },
    {
        id: 8,
        question: "Are there any additional payment or service charges?",
        answer: "Any applicable service charges or additional fees will be displayed during the booking process before you complete your payment."
    },
    {
        id: 9,
        question: "Can I pay for multiple passengers in one transaction?",
        answer: "Yes, you can book seats for multiple passengers and make a single payment for the entire booking."
    },
    {
        id: 10,
        question: "Can I change my payment method after booking?",
        answer: "Payment methods generally cannot be changed after a booking has been completed. Please contact customer support if you need assistance."
    }
];

const MoreQuestion = () => {

    //* State for Active FAQ Item
    //* =========================
    const [isFacilitieFAQ, setFacilitieFAQ] = useState(false);
    const [isPaymentFAQ, setPaymentFAQ] = useState(false);


    //* Handle Facilitie FAQs Toggle
    //* ============================
    const hendleFacilitieFAQ = (id) => {
        setFacilitieFAQ((prev) => (prev === id ? false : id))
    };

    //* Handle Paymeny FAQs Toggle
    //* ==========================
    const hendlePaymenyFAQ = (id) => {
        setPaymentFAQ((prev) => (prev === id ? false : id))
    };


    return (
        <>
            <section className="grid grid-cols-1 lg:grid-cols-2 justify-items-center px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 mt-10 sm:mt-12 lg:mt-16 xl:mt-20 pb-16 gap-14 lg:gap-12 xl:gap-14 w-full h-auto">
                {/* Facilitie FAQ */}
                <div className="flex flex-col gap-5 w-full">
                    <h1 className="text-xl font-bold text-gray-800">
                        Facilities Questions
                    </h1>
                    <ul className="flex h-auto w-full flex-col gap-y-3">
                        {facilitiesQuestions.map((item) => {
                            const isOpen = isFacilitieFAQ === item.id;
                            return (
                                <li
                                    key={item.id}
                                    onClick={() => hendleFacilitieFAQ(item.id)}
                                    className="user-card w-full cursor-pointer overflow-hidden rounded-md px-3 py-3 sm:px-5"
                                >
                                    {/* Question */}
                                    <div className="flex w-full items-center justify-between gap-x-3">
                                        <h3 className="text-sm font-bold text-gray-600">
                                            {item.question}
                                        </h3>

                                        <span className="shrink-0 p-1.5 text-base">
                                            <FaCaretDown
                                                size={22}
                                                className={`transition-transform duration-300 text-[#F0652B] ${isOpen ? "rotate-180" : "rotate-0"}`}
                                            />
                                        </span>
                                    </div>

                                    {/* Answer */}
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            height: isOpen ? "auto" : 0,
                                            opacity: isOpen ? 1 : 0,
                                            marginTop: isOpen ? 12 : 0,
                                        }}
                                        transition={{
                                            duration: 0.3,
                                            ease: "easeInOut",
                                        }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-[0.8em] sm:text-[0.85em] leading-5 text-gray-500">
                                            {item.answer}
                                        </p>
                                    </motion.div>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Payment FAQ */}
                <div className="flex flex-col gap-5 w-full">
                    <h1 className="text-xl font-bold text-gray-800">
                        Payment Questions
                    </h1>
                    <ul className="flex h-auto w-full flex-col gap-y-3">
                        {paymentQuestions.map((item) => {
                            const isOpen = isPaymentFAQ === item.id;
                            return (
                                <li
                                    key={item.id}
                                    onClick={() => hendlePaymenyFAQ(item.id)}
                                    className="user-card w-full cursor-pointer overflow-hidden rounded-md px-3 py-3 sm:px-5"
                                >
                                    {/* Question */}
                                    <div className="flex w-full items-center justify-between gap-x-3">
                                        <h3 className="text-sm font-bold text-gray-600">
                                            {item.question}
                                        </h3>

                                        <span className="shrink-0 p-1.5 text-base">
                                            <FaCaretDown
                                                size={22}
                                                className={`transition-transform duration-300 text-[#F0652B] ${isOpen ? "rotate-180" : "rotate-0"}`}
                                            />
                                        </span>
                                    </div>

                                    {/* Answer */}
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            height: isOpen ? "auto" : 0,
                                            opacity: isOpen ? 1 : 0,
                                            marginTop: isOpen ? 12 : 0,
                                        }}
                                        transition={{
                                            duration: 0.3,
                                            ease: "easeInOut",
                                        }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-[0.8em] sm:text-[0.85em] leading-5 text-gray-500">
                                            {item.answer}
                                        </p>
                                    </motion.div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>
        </>
    )
}

export default MoreQuestion