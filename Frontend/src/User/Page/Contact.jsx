import PageHeader from "../Common/PageHeader"
import ContactForm from "../Component/ContactComp/ContactForm"

const Contact = () => {
    return (
        <>
            <PageHeader
                img="/Image/contact-us-page.jpg"
                page="Contact Us"
                description="Have questions or need assistance with your shuttle bus booking? Our team is here to help. Contact us for information about routes, schedules, bookings, payments, or any other travel-related queries. We are committed to providing friendly and reliable support to ensure you have a smooth booking experience. Get in touch with us today—we’re happy to assist you with your journey."
            />
            <ContactForm />
        </>
    )
}

export default Contact