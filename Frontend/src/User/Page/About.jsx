import PageHeader from "../Common/PageHeader"
import AboutShuttle from "../Component/HomeComp/AboutShuttle"
import WhyChoose from "../Component/HomeComp/WhyChoose"

const About = () => {
  return (
    <>
      <PageHeader
        img="/Image/about-page-header-img-suitcase.jpg"
        page="About Us"
        description="We are a trusted online shuttle bus booking platform dedicated to making travel easier, faster, and more convenient. Our platform allows passengers to explore available shuttle services, check schedules, select seats, and book their journeys online with just a few simple steps."
      />
      <AboutShuttle />
      <WhyChoose />
      <div className="py-5"></div>
    </>
  )
}

export default About