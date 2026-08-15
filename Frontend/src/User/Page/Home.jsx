import AboutShuttle from "../Component/HomeComp/AboutShuttle"
import ClientReview from "../Component/HomeComp/ClientReview"
import Hero from "../Component/HomeComp/Hero"
import OurServices from "../Component/HomeComp/OurServices"
import WhyChoose from "../Component/HomeComp/WhyChoose"

const Home = () => {
  return (
    <>
      <Hero />
      <div className="mt-130 md:mt-100 lg:mt-60">
        <AboutShuttle />
      </div>
      <WhyChoose />
      <OurServices />
      <ClientReview />
    </>
  )
}

export default Home