"use client";
import Calendar from "@/Components/Doctor/Calendar";
import Comment from "@/Components/Doctor/Comment";
import {
  User,
  CalendarClockIcon,
  BarChart2,
  ClipboardList,
  Star,
} from "lucide-react";
import moment, { Moment } from "moment-jalaali";
import { useTherapistScheduleStore } from "@/store/therapistScheduleStore";
import { useEffect } from "react";

// Dummy data for static UI
const therapist = {
  name: "دکتر زهرا رضایی",
  specialty: "روان‌درمانگر کودک و نوجوان",
  phone: "۰۹۱۲۳۴۵۶۷۸۹",
  rating: 4.7,
  totalAppointments: 128,
  commentsCount: 35,
  avatar: "/images/dr/dr-farzane-danesh.gif",
  stats: {
    avgSession: 45,
    satisfaction: 92,
    activeClients: 18,
  },
};
const comments = [
  {
    comment: "بسیار صبور و حرفه‌ای. از جلساتم راضی بودم!",
    user: "مریم احمدی",
    date: "۸ مرداد ۱۴۰۳",  
  },
  {
    comment: "محیط آرام و دلنشین. ممنون از شما.",
    user: "علی رضایی",
    date: "۱۰ مرداد ۱۴۰۳",
  },
];
const appointments = [
  { date: "۱۲ مرداد ۱۴۰۳", time: "۱۰:۰۰ - ۱۱:۰۰", user: "سارا محمدی" },
  { date: "۱۳ مرداد ۱۴۰۳", time: "۱۵:۰۰ - ۱۶:۰۰", user: "رضا کریمی" },
];

export default function TherapistProfile() {
  const tomorrow = moment().add(1, "day").format("jYYYY-jMM-jDD");
  const schedule = useTherapistScheduleStore(state => state.schedule);
  const loadSchedule = useTherapistScheduleStore(state => state.loadSchedule);
  const selectedDate = useTherapistScheduleStore(state => state.selectedDate);
  const setSelectedDate = useTherapistScheduleStore(
    state => state.setSelectedDate
  );
  const toggleTimeSlot = useTherapistScheduleStore(state => state.toggleTimeSlot);

  useEffect(() => {
    loadSchedule();
  }, [loadSchedule]);

  useEffect(() => {
    if (!selectedDate && Object.keys(schedule).length > 0) {
      if (schedule?.[tomorrow]) {
        setSelectedDate(tomorrow);
      } else {
        const firstDate = Object.keys(schedule)[0];
        if (firstDate) setSelectedDate(firstDate);
      }
    }
  }, [schedule, selectedDate]);

  // ✅ Now this will work once selectedDate is set
  const timeSlots = selectedDate ? schedule?.[selectedDate] || [] : [];

  const getTimeRange = index => {
    const hour = index;
    return `${String(hour).padStart(2, "0")}:00 - ${String(hour).padStart(
      2,
      "0"
    )}:45`;
  };

  const handleCalendarSelect = date => {
    const formatted = moment(date).format("jYYYY-jMM-jDD");
    setSelectedDate(formatted);
  };

  const handleTimeClick = timeLabel => {
    if (!selectedDate) return;
    toggleTimeSlot(selectedDate, timeLabel);
  };

  return (
    <div className="flex w-full max-w-screen-xl m-auto p-6 gap-4">
      {/* Sidebar */}
      <aside className="flex-1/4 border-2 border-base-300 rounded-lg bg-base-100 p-4 min-w-[260px] max-w-xs sticky top-20 self-start">
        <div className="flex flex-col items-center gap-3">
          <img
            src={therapist.avatar}
            alt="avatar"
            className="w-24 h-24 rounded-full border-2 border-primary object-cover"
          />
          <h2 className="text-xl font-bold text-center">{therapist.name}</h2>
          <p className="text-base-content/70 text-sm">{therapist.specialty}</p>
          <div className="flex items-center gap-1 mt-2">
            <Star className="text-yellow-400" size={18} />
            <span className="font-bold text-lg">{therapist.rating}</span>
            <span className="text-xs">({therapist.commentsCount})</span>
          </div>
          <div className="flex flex-col gap-1 w-full mt-4">
            <div className="flex items-center gap-2 text-sm">
              <User size={18} />
              <span>تلفن: {therapist.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <BarChart2 size={18} />
              <span>مراجعین فعال: {therapist.stats.activeClients}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <ClipboardList size={18} />
              <span>کل جلسات: {therapist.totalAppointments}</span>
            </div>
          </div>
        </div>
        <div className="divider my-4"></div>
        <nav className="flex flex-col gap-2">
          <a className="btn btn-ghost w-full justify-start" href="#profile">
            اطلاعات پروفایل
          </a>
          <a className="btn btn-ghost w-full justify-start" href="#calendar">
            تنظیم زمان‌های آزاد
          </a>
          <a
            className="btn btn-ghost w-full justify-start"
            href="#appointments">
            نوبت‌های آینده
          </a>
          <a className="btn btn-ghost w-full justify-start" href="#comments">
            نظرات کاربران
          </a>
          <a className="btn btn-ghost w-full justify-start" href="#stats">
            آمار عملکرد
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-3/4 border-2 border-base-300 rounded-lg bg-base-100 p-6 flex flex-col gap-8">
        {/* Profile Info */}
        <section id="profile" className="mb-4">
          <h3 className="text-lg font-bold mb-2">اطلاعات پروفایل</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="mb-2 text-base-content/70">
                نام و نام خانوادگی:
              </div>
              <div className="font-bold">{therapist.name}</div>
            </div>
            <div>
              <div className="mb-2 text-base-content/70">تخصص:</div>
              <div className="font-bold">{therapist.specialty}</div>
            </div>
            <div>
              <div className="mb-2 text-base-content/70">شماره تماس:</div>
              <div className="font-bold">{therapist.phone}</div>
            </div>
            <div>
              <div className="mb-2 text-base-content/70">بیوگرافی:</div>
              <div className="font-bold">
                روان‌درمانگر با ۱۰ سال سابقه کار در حوزه کودک و نوجوان.
              </div>
            </div>
          </div>
        </section>

        {/* Set Available Times */}
        <section id="calendar" className="mb-4">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <CalendarClockIcon size={20} /> تنظیم زمان‌های آزاد
          </h3>
          <div className="flex w-full">
            <div className="flex-1/2 m-2">
              <Calendar
                month={moment()}
                disablePrev={false}
                disableNext={false}
                handleSelectDay={handleCalendarSelect}
                selected={selectedDate}
                hasTimeRange={false}
                className={"h-full"}
              />
            </div>

            <div className="flex-1/2 m-2">
              {["صبح", "قبل از ظهر", "بعد از ظهر", "شب"].map(
                (category, cat_index) => (
                  <fieldset
                    key={cat_index}
                    className="fieldset p-2 bg-base-200 border-base-300 rounded-box w-full border">
                    <legend className="fieldset-legend">{category}</legend>

                    {/* Use grid here instead of flex */}
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2">
                      {[...Array(4)].map((_, i) => {
                        const index = cat_index * 4 + i;
                        const timeLabel = getTimeRange(8 + index); // Starting from 08:00

                        const isAvailable = timeSlots.includes(timeLabel);

                        return (
                          <input
                            key={i}
                            type="checkbox"
                            aria-label={timeLabel}
                            className="btn text-xs w-full"
                            checked={isAvailable}
                            onClick={() => handleTimeClick(timeLabel)}
                          />
                        );
                      })}
                    </div>
                  </fieldset>
                )
              )}
            </div>
          </div>
        </section>

        {/* Upcoming Appointments */}
        <section id="appointments" className="mb-4">
          <h3 className="text-lg font-bold mb-2">نوبت‌های آینده</h3>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr>
                  <th>تاریخ</th>
                  <th>ساعت</th>
                  <th>مراجع</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a, i) => (
                  <tr key={i} className="hover">
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td>{a.user}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* User Comments */}
        <section id="comments" className="mb-4">
          <Comment comments={comments} />
        </section>

        {/* Performance Statistics */}
        <section id="stats" className="mb-4">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <BarChart2 size={20} /> آمار عملکرد
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card bg-base-200 p-4 flex flex-col items-center">
              <span className="text-2xl font-bold">
                {therapist.stats.avgSession} دقیقه
              </span>
              <span className="text-xs mt-1">میانگین زمان هر جلسه</span>
            </div>
            <div className="card bg-base-200 p-4 flex flex-col items-center">
              <span className="text-2xl font-bold">
                {therapist.stats.satisfaction}%
              </span>
              <span className="text-xs mt-1">رضایت کاربران</span>
            </div>
            <div className="card bg-base-200 p-4 flex flex-col items-center">
              <span className="text-2xl font-bold">
                {therapist.stats.activeClients}
              </span>
              <span className="text-xs mt-1">مراجعین فعال</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
