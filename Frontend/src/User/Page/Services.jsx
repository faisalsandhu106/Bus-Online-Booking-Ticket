import PageHeader from "../Common/PageHeader"
import OurServices from "../Component/HomeComp/OurServices"
import WhyChoose from "../Component/HomeComp/WhyChoose"
import BookingSteps from "../Component/ServicesComp/BookingSteps"

const Services = () => {
  return (
    <>
      <PageHeader
        img="/Image/servies-page-with-sun-shining.jpg"
        page="Services"
        description="Our shuttle bus online booking service makes travel simple, convenient, and hassle-free. Easily browse available routes, select your preferred date and time, choose your seat, and book your journey online. Enjoy a safe, comfortable, and reliable shuttle service with a smooth booking experience from start to finish."
      />
      <OurServices />
      <WhyChoose />
      <BookingSteps />
    </>
  )
}

export default Services