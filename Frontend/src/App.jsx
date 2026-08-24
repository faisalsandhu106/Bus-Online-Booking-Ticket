import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./User/Page/Home";
import About from "./User/Page/About";
import Services from "./User/Page/Services";
import Header from "./User/Common/Header";
import Footer from "./User/Common/Footer";
import PageNotFound from "./User/Page/PageNotFound ";
import OurBus from "./User/Page/OurBus";
import Contact from "./User/Page/Contact";
import OurTeam from "./User/Page/OurTeam";
import FAQ from "./User/Page/FAQ";


const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={< Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/about-us/team" element={<OurTeam />} />
        <Route path="/services" element={<Services />} />
        <Route path="/our-bus" element={<OurBus />} />
        <Route path="/FAQs" element={<FAQ />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App