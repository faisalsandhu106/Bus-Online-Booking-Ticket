import PageHeader from "../Common/PageHeader"
import GeneralQuestion from "../Component/FAQComp/GeneralQuestion"
import MoreQuestion from "../Component/FAQComp/MoreQuestion"

const FAQ = () => {
  return (
    <>
      <PageHeader
        img="/Image/bus-interior-image-of-without-passengers.jpg"
        page="FAQs"
        description="Find answers to the most frequently asked questions about our shuttle bus service and online booking process. Learn more about booking your journey, available routes and schedules, seat selection, payments, cancellations, and other important travel information. We’re here to make your shuttle booking experience simple, convenient, and hassle-free."
      />

      <main>
        <section className="mt-12 xl:mt-16">
          <GeneralQuestion />
        </section>
        <MoreQuestion />
      </main>
    </>
  )
}

export default FAQ