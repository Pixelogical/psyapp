import Image from "next/image";
import Link from "next/link";
import { Star, Video } from "lucide-react";
import { useEffect, useState } from "react";
import moment from "moment-jalaali";
import { useRouter } from "next/navigation";
import { useAppointmentStore } from "@/store/appointmentStore";
import TimeSlot from "@/Components/Doctor/TimeSlot"

const Card = ({
  id,
  profile = {
    fullName: "آذرخش مکری",
    isNew: true,
    specialty: "روانشناس",
    avatarUrl: "/images/dr-farzane-danesh.gif",
    review: { score: 4.3, reviewCount: 344 },
    consultationType: "video",
  },
  availableDates = [],
  availableTimes = {},
  defaultSelectedDate = null,
}) => {
  const [showTimes, setShowTimes] = useState(false);
  const [days, setDays] = useState([]);
  const [selectedDate, setSelectedDate] = useState(defaultSelectedDate);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const ZsetSelectedSlot = useAppointmentStore(s => s.setSelectedSlot);
  const ZsetSelectedDate = useAppointmentStore(s => s.setSelectedDate);
  const router = useRouter();

  useEffect(() => {
    moment.loadPersian({ dialect: "persian-modern" });
    const today = moment();
    const next14 = Array.from({ length: 14 }, (_, i) =>
      today.clone().add(i, "day")
    );
    setDays(next14);
  }, []);

  const handleContinue = () => {
    if (selectedDate && selectedSlot) {
      ZsetSelectedSlot(selectedSlot);
      ZsetSelectedDate(selectedDate);
    }
    router.push(`/booking/${id}`);
  };

  return (
    <article className="card bg-base-200 m-auto w-full p-5 shadow-sm">
      <div className="flex self-start">
        <figure className="ml-5 relative">
          <Image
            src={profile.avatarUrl}
            alt={profile.fullName}
            className="rounded-full"
            width={96}
            height={96}
          />
          {profile.consultationType === "video" && (
            <Video
              className="p-1 w-6 h-6 bg-base-100 rounded-full shadow-sm absolute shadow-gray-400 left-1 bottom-1"
              fill="black"
              strokeWidth={0}
            />
          )}
        </figure>
        <Link href="#" className="flex flex-col justify-center">
          <h1 className="card-title text-md py-1">
            {profile.fullName}
            {profile.isNew && <div className="badge badge-secondary">جدید</div>}
          </h1>
          <h2 className="card-title text-sm py-1">{profile.specialty}</h2>
        </Link>
      </div>
      <div className="card-body">
        <div className="flex flex-col">
          <div className="flex text-sm">
            <Star size={18} fill="gold" stroke="0" />
            <div className="text-sm px-1">{profile.review?.score ?? "-"}</div>
            <div className="text-sm px-1 text-gray-400">
              ({profile.review?.reviewCount ?? 0} دیدگاه)
            </div>
          </div>
        </div>
      </div>
      {/* Jalali Calendar Days */}
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs">
        {days.map((day, index) => {
          if (index === 13) {
            return (
              <Link
                key={index}
                href="#"
                className="rounded-xl p-2 text-sm bg-base-200 text-blue-500 hover:underline flex flex-col items-center justify-center">
                بیشتر
              </Link>
            );
          }

          const formatted = day.format("jYYYY-jMM-jDD");
          const isAvailable = availableDates.includes(formatted);
          let dayLabel = day.format("ddd");

          if (index === 0) dayLabel = "امروز";
          else if (index === 1) dayLabel = "فردا";

          return (
            <div
              key={index}
              onClick={() => {
                if (isAvailable) {
                  setSelectedDate(formatted);
                  setShowTimes(true);
                }
              }}
              className={`rounded-xl p-1 m-0 text-base text-md cursor-pointer transition flex flex-col items-center justify-center font-bold
        ${
          isAvailable
            ? "bg-primary border-1 border-primary-content text-green-800 hover:bg-green-200"
            : "border-1 text-gray-400 cursor-not-allowed"
        }`}>
              <div>{day.format("jD")}</div>
              <div className="text-tiny">{dayLabel}</div>
            </div>
          );
        })}
      </div>
      {/* Time slot */}
      {selectedDate && (
        <div
          className={`
   transition-all duration-300 ease-in-out overflow-hidden bg-base-100 absolute left-0 right-0 bottom-0 z-10 rounded-b-xl rounded-t-lg p-4 shadow-sm
    ${showTimes ? "h-48 opacity-100" : "h-0 opacity-0"}
    backdrop-blur-md bg-base-100/50 border-t border-white/20 rounded-b-xl shadow-inner
  `}>
          <div className="alert alert-soft alert-success text-xs font-bold">
            در تاریخ
            <b className="rounded-md py-1 px-2 outline-1">
              {selectedDate.replace(/-/g, "/")}
            </b>
            و ساعت :
          </div>

          <TimeSlot
            availableTimes={availableTimes}
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            setSelectedSlot={setSelectedSlot}
            className={"flex gap-2 justify-start overflow-x-auto py-2 px-1 mx-1"}
          />

          {selectedSlot && (
            <div className="mt-2 flex justify-center gap-3">
              <button
                className="btn btn-sm btn-error"
                onClick={() => {
                  setShowTimes(false);
                  setSelectedSlot(null);
                }}>
                لغو
              </button>
              <button
                className="btn btn-sm btn-primary"
                onClick={handleContinue}>
                ادامه
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export default Card;
