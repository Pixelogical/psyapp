"use client";
import { Suspense, useEffect, useState } from "react";
import { CalendarClockIcon } from "lucide-react";
import Card from "../../Components/Doctor/Card";
import doctors from "./temp.json";
import DatePicker from "../../Components/Util/DatePicker";
import { useAuthStore } from "@/store/authStore";
import axios from "@/lib/axios";

export default function Booking() {
  const [selected, setSelected] = useState(null);
  const accessToken = useAuthStore((state) => state.accessToken);
  const [me, setMe] = useState(null);
  useEffect(() => {
    async function fetchUser() {
      const res = await axios.get("/me");
      setMe(res.data);
    }

    fetchUser();
  }, [accessToken]);

  return (
    <div className="mx-5">
      {me && <pre>{JSON.stringify(me, null, 2)}</pre>}
      <button className="btn btn-neutral fixed bottom-6 inset-x-0 w-fit mx-auto z-50">
        <CalendarClockIcon color="white" size={18} />
        انتخاب تاریخ
      </button>
      <div className="flex w-full flex-col">
        <div className="card bg-base-300 rounded-box grid h-20 place-items-center">
          <div className="flex w-full relative">
            <div className="card bg-base-300 rounded-box grid h-20 place-items-center relative">
              <DatePicker
                onSelect={(date, time) => setSelected({ date, time })}
                selectedDate={selected?.date}
              />
            </div>
            <div className="divider divider-horizontal"></div>
            <div className="card bg-base-300 rounded-box grid h-20 place-items-center">
              {selected && (
                <div className="text-sm font-medium text-right">
                  <div>تاریخ: {selected.date}</div>
                  <div>
                    ساعت: {selected.time[0]} تا {selected.time[1]}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="divider"></div>
        <div className="card rounded-box grid p-5">
          <div className="flex flex-col items-start gap-1 p-0 m-0">
            <h1 className="ss02 flex items-center gap-2 text-2xl font-bold">
              انتخاب درمانگر
            </h1>
            <p className="text-sm font-normal flex align-center">
              <span className="inline-flex items-center">1159 متخصص</span>
              &nbsp;-&nbsp;
              <span className="inline-flex items-center">
                31 تیر تا 18 مرداد
              </span>
            </p>
          </div>

          <div className="w-full flex justify-center">
            <section className="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] w-full gap-4 mt-10">
              {doctors.map((doctor, idx) => (
                <Card
                  key={doctor.fullName + idx}
                  id={doctor.id}
                  profile={doctor}
                  availableDates={Object.keys(doctor.schedule)}
                  availableTimes={doctor.schedule}
                />
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
