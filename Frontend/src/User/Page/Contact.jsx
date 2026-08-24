import PageHeader from "../Common/PageHeader"
import SocialLink from "../Common/SocialLink"
import { useForm } from "react-hook-form";
import { BsFillSendPlusFill } from "react-icons/bs";
import { FaCity, FaMapMarkerAlt } from "react-icons/fa";
import { IoCallSharp } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import GeneralQuestion from "../Component/FAQComp/GeneralQuestion";


const why_choose = [
    {
        title: "Denpasar",
        description: "Khurrianwala, Faisalabad",
        icon: <FaCity />,
    },
    {
        title: "Badung",
        description: "Khurrianwala, Faisalabad",
        icon: <FaMapMarkerAlt />,
    },
    {
        title: "Call Us",
        description: "+92304 6594966",
        icon: <IoCallSharp />,
    },
    {
        title: "Email Information",
        description: "faisalsandhu106@gmail.com",
        icon: <MdEmail />,
    },
];

const Contact = () => {

    //* React Hook Form
    //* ===============
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
        defaultValues: { fullName: "", phoneNumber: "", email: "", subject: "", cityName: "", message: "" }
    });


    //* Contact Form Function
    //* =====================
    const onSubmit = async (data, reset) => {
        // await hendleContactForm(data, reset)
    };


    return (
        <>
            <PageHeader
                img="/Image/contact-us-page.jpg"
                page="Contact Us"
                description="Have questions or need assistance with your shuttle bus booking? Our team is here to help. Contact us for information about routes, schedules, bookings, payments, or any other travel-related queries. We are committed to providing friendly and reliable support to ensure you have a smooth booking experience. Get in touch with us today—we’re happy to assist you with your journey."
            />

            <div className="px-4 md:px-6 lg:px-10 xl:px-16 2xl:px-20 w-full h-auto">
                <div className="grid grid-cols-1 xl:grid-cols-2 items-center pt-10 sm:pt-14 xl:pt-16 gap-12 sm:gap-14 xl:gap-16 w-full min-h-[500px] overflow-hidden">
                    {/* Contact Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="user-card flex flex-col px-4 sm:px-6 md:px-8 py-6 md:py-8 gap-y-5 w-full rounded-lg order-2 xl:order-1">
                        <div className="flex flex-col sm:flex-row gap-5">
                            <div className="flex flex-col gap-y-1 w-full">
                                <label
                                    htmlFor="fullName"
                                    className="user-label">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="user-input"
                                    {...register("fullName", {
                                        required: 'name is required'
                                    })}
                                />
                                {errors.fullName && <span className='text-[0.85em] text-red-500'>{errors.fullName?.message}</span>}
                            </div>
                            <div className="flex flex-col gap-y-1 w-full">
                                <label
                                    htmlFor="phoneNumber"
                                    className="user-label">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    placeholder="Your Phone Number"
                                    className="user-input"
                                    {...register("phoneNumber", {
                                        required: 'phone number is required'
                                    })}
                                />
                                {errors.phoneNumber && <span className='text-[0.85em] text-red-500'>{errors.phoneNumber?.message}</span>}
                            </div>
                        </div>
                        <div className="flex flex-col gap-y-1 w-full">
                            <label
                                htmlFor="email"
                                className="user-label">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Your Email address"
                                className="user-input"
                                {...register("email", {
                                    required: 'email address is required'
                                })}
                            />
                            {errors.email && <span className='text-[0.85em] text-red-500'>{errors.email.message}</span>}
                        </div>
                        <div className="flex flex-col gap-y-1 w-full">
                            <label
                                htmlFor="subject"
                                className="user-label">
                                Subject
                            </label>
                            <input
                                type="text"
                                placeholder="Your Subject"
                                className="user-input"
                                {...register("subject", {
                                    required: 'subject is required'
                                })}
                            />
                            {errors.subject && <span className='text-[0.85em] text-red-500'>{errors.subject.message}</span>}
                        </div>
                        <div className='flex flex-col gap-y-1'>
                            <label
                                htmlFor="message"
                                className="user-label">
                                Message
                            </label>
                            <textarea
                                type="text"
                                placeholder='Enter Your Message'
                                className='user-input w-full min-h-[200px]'
                                {...register("message", {
                                    required: 'message is required',
                                    minLength: {
                                        value: 30,
                                        message: "message must be at least 30 characters"
                                    }
                                })} />
                            {errors.message && <span className='text-[0.9em] text-red-500'>{errors.message?.message}</span>}
                        </div>

                        {/* Submit button */}
                        <button type='submit' disabled={isSubmitting} className={`w-full mt-2 py-2.5 text-base font-medium rounded-full ${isSubmitting ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}>
                            {isSubmitting ?
                                <div className="flex justify-center items-center gap-x-3">
                                    <span>Submitting...</span>
                                    <div className="w-6 h-6 border-4 border-blue-100 border-t-transparent rounded-full animate-spin"></div>
                                </div>
                                :
                                <div className='flex items-center justify-center gap-x-2'>
                                    <span>Submit Button</span>
                                    <BsFillSendPlusFill />
                                </div>
                            }
                        </button>
                    </form>

                    {/* Get In Touch */}
                    <div className="flex flex-col w-full order-1 xl:order-2">
                        {/* Info Heading */}
                        <div className="flex flex-col gap-y-2">
                            <span className="text-base font-bold text-[#F0652B]">
                                Contact Us
                            </span>
                            <h1 className="text-3xl lg:text-4xl font-bold">
                                Get In Touch
                            </h1>
                            <p className="text-light mt-1 text-[0.91em]">
                                Let’s connect! Have a question, idea, or just want to say hello? We’d love to hear from you. Reach out and let’s start a conversation.
                            </p>
                        </div>

                        {/* Contact Info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 justify-items-start py-10 gap-10 w-full h-auto border-b border-gray-300">
                            {why_choose.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start justify-start gap-x-4"
                                >
                                    {/* Icon */}
                                    <div className="group flex items-center justify-center w-11 h-11 rounded-xl bg-[#F0652B]">
                                        <span className="text-xl text-white group-hover:text-orange-900 transition-all duration-300">
                                            {item.icon}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-y-1">
                                        <h1 className="heading-theme text-[0.98em] font-bold">
                                            {item.title}
                                        </h1>
                                        <span className="text-light text-[0.8em] font-medium">
                                            {item.description}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Link */}
                        <div className="flex flex-col gap-y-2 mt-6">
                            <h1 className="text-lg font-bold">Our Social Links</h1>
                            <SocialLink />
                        </div>
                    </div>
                </div>

                <div className="mt-10 sm:mt-14 xl:mt-16 w-full h-[310px] lg:h-[380px] xl:h-[410px] rounded-md overflow-hidden bg-gray-100">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22858.433202128694!2d73.25277448896718!3d31.49158719566044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39226e035f67f90d%3A0xa4d3c7d11054e1be!2sKhurrianwala%2C%20Pakistan!5e1!3m2!1sen!2s!4v1787421711288!5m2!1sen!2s" width="100%" height="100%" loading="lazy"></iframe>
                </div>
            </div>

            <div className="my-12 md:my-14 xl:mt-20">
                <GeneralQuestion />
            </div>
        </>
    )
}

export default Contact