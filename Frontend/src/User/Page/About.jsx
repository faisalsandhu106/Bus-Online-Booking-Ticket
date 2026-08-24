import PageHeader from "../Common/PageHeader"
import OurExpert from "../Component/AboutComp/OurExpert"
import AboutShuttle from "../Component/HomeComp/AboutShuttle"
import WhyChoose from "../Component/HomeComp/WhyChoose"

const About = () => {
  return (
    <>
      <div className="pb-14">
        <PageHeader
          img="/Image/about-page-header-img-suitcase.jpg"
          page="About Us"
          description="We are a trusted online shuttle bus booking platform dedicated to making travel easier, faster, and more convenient. Our platform allows passengers to explore available shuttle services, check schedules, select seats, and book their journeys online with just a few simple steps."
        />

        <main>
          <AboutShuttle />
          <WhyChoose />
          <div className="mt-12 sm:mt-14 xl:mt-20">
            <OurExpert />
          </div>
        </main>
      </div>
    </>
  )
}

export default About