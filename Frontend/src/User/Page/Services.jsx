import PageHeader from "../Common/PageHeader"
import GeneralQuestion from "../Component/FAQComp/GeneralQuestion"
import WhyChoose from "../Component/HomeComp/WhyChoose"
import BookingSteps from "../Component/ServicesComp/BookingSteps"
import OurServices from "../Component/ServicesComp/OurServices"

const Services = () => {
  return (
    <>
      <PageHeader
        img="/Image/servies-page-with-sun-shining.jpg"
        page="Services"
        description="Our shuttle bus online booking service makes travel simple, convenient, and hassle-free. Easily browse available routes, select your preferred date and time, choose your seat, and book your journey online. Enjoy a safe, comfortable, and reliable shuttle service with a smooth booking experience from start to finish."
      />
      <main>
        <OurServices />
        <WhyChoose />
        <BookingSteps />
        <section className="mt-14 sm:mt-18 xl:mt-28 pb-14">
          <GeneralQuestion />
        </section>
      </main>
    </>
  )
}

export default Services