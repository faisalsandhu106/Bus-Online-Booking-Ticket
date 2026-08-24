import AboutShuttle from "../Component/HomeComp/AboutShuttle"
import ClientReview from "../Component/HomeComp/ClientReview"
import Hero from "../Component/HomeComp/Hero"
import WhyChoose from "../Component/HomeComp/WhyChoose"
import OurServices from "../Component/ServicesComp/OurServices"

const Home = () => {
  return (
    <>
      <main>
        <Hero />
        <div className="mt-130 md:mt-100 lg:mt-60">
          <AboutShuttle />
        </div>
        <WhyChoose />
        <OurServices />
        <ClientReview />
      </main>
    </>
  )
}

export default Home