import AboutShuttle from "../Component/HomeComp/AboutShuttle"
import BusCollection from "../Component/HomeComp/BusCollection"
import ClientReview from "../Component/HomeComp/ClientReview"
import Hero from "../Component/HomeComp/Hero"
import OurServices from "../Component/HomeComp/OurServices"
import WhyChoose from "../Component/HomeComp/WhyChoose"

const Home = () => {
  return (
    <>
      <Hero />
      <AboutShuttle />
      <WhyChoose />
      <OurServices />
      <BusCollection />
      <ClientReview />
    </>
  )
}

export default Home