import React from "react";
import TimeRangePicker from "@/Components/Doctor/TimeRangePicker";
import moment, { Moment } from "moment-jalaali";
moment.loadPersian({ dialect: "persian-modern", usePersianDigits: false });

const Calendar = ({
  month,
  disablePrev,
  disableNext,
  handleSelectDay,
  selected,
  hasTimeRange,
  className
}) => {
  const buildDaysOfJMonth = () => {
    const startOfMonth = month.clone().startOf("jMonth");

    // Moment's .day(): 0=Sun..6=Sat. Your header starts Saturday (ش).
    // So rotate so that Saturday -> 0.
    const gregorianDow = startOfMonth.day();
    const weekdayOffset = (gregorianDow + 1) % 7;

    const days = Array(weekdayOffset).fill(null);

    // Total days in this Jalali month (static helper)
    const totalDays = moment.jDaysInMonth(
      startOfMonth.jYear(),
      startOfMonth.jMonth()
    );

    for (let jDay = 1; jDay <= totalDays; jDay++) {
      days.push(startOfMonth.clone().jDate(jDay));
    }

    return days;
  };
  const daysCells = buildDaysOfJMonth(month);
  const formatJDate = m => m.format("jYYYY-jMM-jDD");

  return (
    <div
      className={className}
      dir="rtl">
      {/* Month header */}
      <div className="text-center mb-2 font-bold">
        {month.format("jMMMM jYYYY")}
      </div>

      {/* Month nav (±2 jMonths from today) */}
      <div className="flex justify-between mb-2">
        <button
          onClick={() => setMonth(prev => prev.clone().subtract(1, "jMonth"))}
          disabled={disablePrev}
          className="btn btn-xs btn-outline">
          قبلی
        </button>
        <button
          onClick={() => setMonth(prev => prev.clone().add(1, "jMonth"))}
          disabled={disableNext}
          className="btn btn-xs btn-outline">
          بعدی
        </button>
      </div>

      {/* Week headers: Saturday→Friday */}
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold mb-1">
        {"ش ی د س چ پ ج".split(" ").map(d => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 aspect-[7/5] gap-1 text-center text-xs">
        {daysCells.map((day, idx) => {
          if (!day) {
            return <div key={idx} />;
          }
          // Friday? (Moment day(): 5=Friday when 0=Sun..6=Sat)
          const isFriday = day.day() === 5;
          const isSelected = selected === formatJDate(day);
          const isPast = day.isBefore(moment(), "day");
          return (
            <button
              key={idx}
              onClick={() => handleSelectDay(day)}
              className={[
                "rounded-lg py-2 transition-all box-content border-base-100 hover:border-base-content border-1 font-bold",
                isSelected ? "bg-primary text-white" : "",
                isPast
                  ? isFriday
                    ? "text-red-300"
                    : "text-gray-400 line-through"
                  : isFriday
                  ? "text-red-500"
                  : "text-gray-700",
                !isPast && "hover:bg-primary hover:text-white",
              ].join(" ")}>
              {day.format("jD")}
            </button>
          );
        })}
      </div>

      {/* Time range */}
      {hasTimeRange && <TimeRangePicker />}
    </div>
  );
};

export default Calendar;
