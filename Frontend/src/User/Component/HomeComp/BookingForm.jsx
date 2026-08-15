import { useEffect } from "react";
import { useForm } from "react-hook-form";

const destinations = [
    { value: "karachi", label: "Karachi" },
    { value: "lahore", label: "Lahore" },
    { value: "islamabad", label: "Islamabad" },
    { value: "rawalpindi", label: "Rawalpindi" },
    { value: "faisalabad", label: "Faisalabad" },
    { value: "multan", label: "Multan" },
    { value: "peshawar", label: "Peshawar" },
    { value: "quetta", label: "Quetta" },
    { value: "sialkot", label: "Sialkot" },
    { value: "gujranwala", label: "Gujranwala" },
    { value: "hyderabad", label: "Hyderabad" },
    { value: "bahawalpur", label: "Bahawalpur" },
];

const times = [
    { value: "06:00", label: "06:00 AM" },
    { value: "07:00", label: "07:00 AM" },
    { value: "08:00", label: "08:00 AM" },
    { value: "09:00", label: "09:00 AM" },
    { value: "10:00", label: "10:00 AM" },
    { value: "17:00", label: "05:00 PM" },
    { value: "18:00", label: "06:00 PM" },
    { value: "19:00", label: "07:00 PM" },
    { value: "20:00", label: "08:00 PM" },
    { value: "21:00", label: "09:00 PM" },
];

const seats = Array.from({ length: 10 }, (_, index) => ({
    value: String(index + 1),
    label: `Seat ${index + 1}`,
}));

function FieldError({ message }) {
    if (!message) return null;

    return (
        <p className="mt-1.5 text-xs font-medium text-red-500">
            {message}
        </p>
    );
}

function SelectField({
    label,
    name,
    register,
    error,
    options,
    placeholder,
    validation,
}) {
    return (
        <div>
            <label
                htmlFor={name}
                className="mb-2 block text-sm font-bold text-[#111111]"
            >
                {label}
            </label>

            <div className="relative">
                <select
                    id={name}
                    {...register(name, validation)}
                    className={`h-[55px] w-full appearance-none rounded-[5px] border bg-white px-[15px] pr-11 text-sm outline-none transition focus:border-[#f45f28] focus:ring-4 focus:ring-[#f45f28]/10
                    ${error
                            ? "border-red-400"
                            : "border-[#e5e5e5]"
                        }
                    ${error
                            ? "text-gray-700"
                            : "text-[#999999]"
                        }`}>
                    <option value="" disabled>
                        {placeholder}
                    </option>

                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <span className="pointer-events-none absolute right-[17px] top-1/2 -translate-y-[30%] border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-[#c5c5c5]" />
            </div>

            <FieldError message={error?.message} />
        </div>
    );
}

export default function BookingForm() {
    const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm({
        defaultValues: { from: "", to: "", date: "", time: "", seat: "", }, mode: "onBlur",
    });

    const from = watch("from");

    const today = new Date().toISOString().split("T")[0];

    const onSubmit = async (data) => {
        // Replace this with your API request.
        console.log("Booking data:", data);

        // Example:
        // await fetch("/api/bookings", {
        //   method: "POST",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify(data),
        // });

        await new Promise((resolve) => setTimeout(resolve, 600));
    };

    useEffect(() => {
        if (!isSubmitSuccessful) return;

        const timer = setTimeout(() => {
            reset();
        }, 3500);

        return () => clearTimeout(timer);
    }, [isSubmitSuccessful, reset]);

    return (
        <section className="relative min-h-auto px-3 pb-40 sm:px-7">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="relative z-10 -mt-16 sm:-mt-6 mx-auto w-full max-w-[1180px] rounded-[11px] bg-white p-[28px_18px] shadow-[0_10px_28px_rgba(0,0,0,0.08)] sm:p-[35px_30px] lg:p-[43px_40px_39px]">
                <div className="grid grid-cols-1 gap-y-5 gap-x-5 md:grid-cols-2 md:gap-y-6 lg:grid-cols-3">
                    {/* FROM */}
                    <SelectField
                        label="From"
                        name="from"
                        register={register}
                        error={errors.from}
                        placeholder="Select Destination"
                        options={destinations}
                        validation={{
                            required: "Please select a departure location.",
                        }}
                    />

                    {/* TO */}
                    <SelectField
                        label="To"
                        name="to"
                        register={register}
                        error={errors.to}
                        placeholder="Select Destination"
                        options={destinations}
                        validation={{
                            required: "Please select a destination.",
                            validate: (value) =>
                                value !== from ||
                                "From and To locations must be different.",
                        }}
                    />

                    {/* DATE */}
                    <div>
                        <label
                            htmlFor="date"
                            className="mb-2 block text-sm font-bold text-[#111111]">
                            When
                        </label>
                        <input
                            id="date"
                            type="date"
                            min={today}
                            {...register("date", {
                                required: "Please select a date.",
                            })}
                            className={`h-[55px] w-full rounded-[5px] border bg-white px-[15px] text-sm outline-none transition focus:border-[#f45f28] focus:ring-4 focus:ring-[#f45f28]/10
                                    ${errors.date
                                    ? "border-red-400"
                                    : "border-[#e5e5e5]"
                                }
                                `} />

                        <FieldError message={errors.date?.message} />
                    </div>

                    {/* TIME */}
                    <SelectField
                        label="Time"
                        name="time"
                        register={register}
                        error={errors.time}
                        placeholder="Select Time"
                        options={times}
                        validation={{
                            required: "Please select a time.",
                        }}
                    />

                    {/* SEAT */}
                    <SelectField
                        label="Seat"
                        name="seat"
                        register={register}
                        error={errors.seat}
                        placeholder="Set Seat"
                        options={seats}
                        validation={{
                            required: "Please select a seat.",
                        }}
                    />

                    {/* SUBMIT */}
                    <div className="flex items-end md:col-span-2 lg:col-span-1">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="h-[55px] w-full rounded-full bg-[#f45f28] px-6 text-sm font-bold text-white shadow-none transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#df4e1d] hover:shadow-[0_7px_18px_rgba(244,95,40,.24)] focus:outline-none focus:ring-4 focus:ring-[#f45f28]/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70">
                            {isSubmitting ? "Submitting..." : "Submit Button"}
                        </button>
                    </div>
                </div>

                {/* Success message */}
                {isSubmitSuccessful && (
                    <div className="mt-5 rounded-[7px] bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-700">
                        Your booking request has been submitted successfully.
                    </div>
                )}
            </form>
        </section>
    );
}