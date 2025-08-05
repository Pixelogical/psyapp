// app/booking/[id]/page.jsx
"use client";
import { notFound } from "next/navigation";
import { useState } from "react";
import { useAppointmentStore } from "@/store/appointmentStore";
import { use } from "react";
import TimeSlot from "@/Components/Doctor/TimeSlot";
import doctors from "@/app/booking/temp.json";
import moment, { Moment } from "moment-jalaali";
import Calendar from "@/Components/Doctor/Calendar";
import Toman from "../../../../public/images/util/toman.svg";
import Info from "@/Components/Doctor/Info"

export default function BookingDetail({ params }) {
  const { id } = use(params);
  const [selected, setSelected] = useState(null);
  const appointmentStore = useAppointmentStore.getState();
  const ZsetSelectedSlot = useAppointmentStore(s => s.setSelectedSlot);
  if (!id) notFound();
  const doctor = doctors.find(doctor => String(doctor.id) === String(id));
  if (!doctor) notFound();
  const [month, setMonth] = useState(moment()); // current displayed month (Jalali aware)

  const selectedDate = appointmentStore.selectedDate;
  const [selectedCalendar, setSelectedCalendar] = useState(selectedDate);


  // Ensure doctor exists

  // Get available times for the selected date from doctor's schedule
  const availableTimes =
    doctor.schedule && selectedDate ? doctor.schedule || {} : {};
  const minMonth = moment().clone().subtract(2, "jMonth").startOf("jMonth");
  const maxMonth = moment().clone().add(2, "jMonth").startOf("jMonth");

  const disablePrev = month.isSameOrBefore(minMonth, "day");
  const disableNext = month.isSameOrAfter(maxMonth, "day");

  const handleSelectDay = day => {
    // const dateStr = formatJDate(day);
    // setSelected(dateStr);
    // // Keep picker open until user picks time? or close immediately? You currently close.
    // setShow(false);
    // onSelect(dateStr, timeRange);
  };

  return (
    <div className="flex">
      <div className="flex flex-3/12 bg-amber-300 p-5 sticky top-15 self-start">
        <div className="card p-5 w-full h-fit bg-base-100 card-border border-base-300 from-base-content/5 bg-linear-to-bl to-50%">
          <h1 className="font-bold">تاریخ و زمان جلسه</h1>
          <div className="divider"></div>
          <Calendar
            month={month}
            disablePrev={disablePrev}
            disableNext={disableNext}
            handleSelectDay={handleSelectDay}
            selected={selectedCalendar}
            hasTimeRange={false}
          />
          <TimeSlot
            availableTimes={availableTimes}
            selectedDate={selectedDate}
            selectedSlot={appointmentStore.selectedSlot}
            setSelectedSlot={ZsetSelectedSlot}
            className="flex flex-wrap gap-2 justify-start py-2 px-1"
          />
          <div className="divider"></div>
          <div className="flex justify-between items-center my-4">
            <h2>جمع پرداختی</h2>
            <div className="flex flex-row items-center">
              <span className="ml-1 text-h4">25000</span>
              <div className="flex mb-0.5">
                <Toman style={{ width: 14, height: 14, fill: "black" }} />
              </div>
            </div>
          </div>
          <button className="btn btn-primary">پرداخت</button>
        </div>
      </div>
      <div className="flex flex-9/12 p-5">
        <Info id={id} /> {/* whitin is two h-80 */} 
      </div>
      {/* <div className="flex flex-wrap flex-1/12 bg-cyan-700">
        <h1>appointmentStore.selectedDate: {appointmentStore.selectedDate}</h1>
        <h1>appointmentStore.selectedSlot: {appointmentStore.selectedSlot}</h1>
      </div> */}
    </div>
  );
}
