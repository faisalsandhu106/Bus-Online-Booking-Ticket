import { motion } from "framer-motion";
import { FaCaretDown } from "react-icons/fa";

const GeneralQuestionList = ({ General_Question, isActive, onToggle }) => {
    return (
        <li
            onClick={onToggle}
            className="user-card w-full cursor-pointer overflow-hidden rounded-md px-3 py-3 sm:px-5"
        >
            {/* Question */}
            <div className="flex w-full items-center justify-between gap-x-3">
                <h3 className="text-sm font-bold text-gray-600">
                    {General_Question.question}
                </h3>

                <span className="shrink-0 p-1.5 text-base">
                    <FaCaretDown
                        size={22}
                        className={`transition-transform duration-300 text-[#F0652B] ${isActive ? "rotate-180" : "rotate-0"}`}
                    />
                </span>
            </div>

            {/* Answer */}
            <motion.div
                initial={false}
                animate={{
                    height: isActive ? "auto" : 0,
                    opacity: isActive ? 1 : 0,
                    marginTop: isActive ? 12 : 0,
                }}
                transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                }}
                className="overflow-hidden"
            >
                <p className="text-[0.8em] sm:text-[0.85em] leading-5 text-gray-500">
                    {General_Question.answer}
                </p>
            </motion.div>
        </li>
    );
};

export default GeneralQuestionList;