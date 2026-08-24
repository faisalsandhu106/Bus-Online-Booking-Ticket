import PageHeader from "../Common/PageHeader"
import BusCollection from "../Component/HomeComp/BusCollection"
import ClientReview from "../Component/HomeComp/ClientReview"
import BookingSteps from "../Component/ServicesComp/BookingSteps"

const OurBus = () => {
    return (
        <>
            <PageHeader
                img="/Image/our-bus-pointing-at-wrist-watch.jpg"
                page="Our Bus"
                description="Explore our range of comfortable, safe, and reliable shuttle buses designed to make every journey convenient and enjoyable. Our buses are maintained to high standards and equipped to provide passengers with a smooth travel experience. "
            />
            <main>
                <BusCollection />
                <ClientReview />
                <BookingSteps />
            </main>
        </>
    )
}

export default OurBus