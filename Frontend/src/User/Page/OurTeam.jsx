import PageHeader from "../Common/PageHeader"
import OurExpert from "../Component/AboutComp/OurExpert"
import OurTeams from "../Component/AboutComp/OurTeams"
import ClientReview from "../Component/HomeComp/ClientReview"

const OurTeam = () => {
    return (
        <>
            <PageHeader
                img="/Image/bus-driver-from-behind.jpg"
                page="Our Team"
                description="Our team is dedicated to making every journey simple, reliable, and stress-free. With a strong focus on customer service and seamless travel experiences, our experts work together to provide reliable shuttle services, easy online booking, flexible schedules, and helpful support from booking to arrival."
            />

            <main  className="pt-10 sm:pt-14 xl:pt-16">
                <OurExpert />
                <OurTeams />
                <ClientReview />
            </main>
        </>
    )
}

export default OurTeam