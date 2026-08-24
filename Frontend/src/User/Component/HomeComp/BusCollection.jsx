import BusCollectionCard from "./BusCollectionCard"

const BusCollection = () => {
    return (
        <>
            <section className='px-4 md:px-6 lg:px-10 xl:px-20 2xl:px-24 pt-10 sm:pt-12 xl:pt-16 pb-5 w-full h-auto overflow-hidden'>
                <div className="flex flex-col items-center gap-y-2 text-center">
                    <span className="text-base font-bold text-[#F0652B]">
                        Our Bus
                    </span>
                    <h1 className="text-3xl lg:text-4xl font-bold">
                        Our Bus Collection
                    </h1>
                    <p className="text-light mt-1 xl:px-24 text-[0.91em]">
                        Explore our collection of comfortable, safe, and reliable shuttle buses, designed to provide a smooth and enjoyable travel experience for every journey.
                    </p>
                </div>

                <div className="mt-10 w-full">
                    <BusCollectionCard />
                </div>
            </section>
        </>
    )
}

export default BusCollection