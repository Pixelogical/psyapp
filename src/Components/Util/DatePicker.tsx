"use client";
import { useEffect, useRef, useState } from "react";
import moment, { Moment } from "moment-jalaali";
import Calendar from "@/Components/Doctor/Calendar";

// Configure Persian once at module load
moment.loadPersian({ dialect: "persian-modern", usePersianDigits: false });

type Props = {
  onSelect: (date: string, timeRange?: [number, number]) => void;
  selectedDate?: string;
};

// Utility: format selected date consistently
const formatJDate = (m: Moment) => m.format("jYYYY-jMM-jDD");

// Build an array representing the visible cells for the current Jalali month.
// Each entry is either null (leading blank) or a Moment for that day.

const DatePicker = ({ onSelect, selectedDate }: Props) => {
  const [show, setShow] = useState(false);
  const [month, setMonth] = useState(moment()); // current displayed month (Jalali aware)
  const [selected, setSelected] = useState<string | null>(selectedDate || null);
  const [timeRange, setTimeRange] = useState<[number, number]>([600, 1200]); // minutes: 10:00 -> 20:00

  const containerRef = useRef<HTMLDivElement>(null);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShow(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Precompute min/max allowed months (±2 Jalali months from "today")
  const minMonth = moment().clone().subtract(2, "jMonth").startOf("jMonth");
  const maxMonth = moment().clone().add(2, "jMonth").startOf("jMonth");

  const disablePrev = month.isSameOrBefore(minMonth, "day");
  const disableNext = month.isSameOrAfter(maxMonth, "day");

  const handleSelectDay = (day: Moment) => {
    const dateStr = formatJDate(day);
    setSelected(dateStr);
    // Keep picker open until user picks time? or close immediately? You currently close.
    setShow(false);
    onSelect(dateStr, timeRange);
  };

  // Convert stored minutes to a human string (HH:MM, 24h)
  const toHM = (mins: number) => {
    const h = Math.floor(mins / 60)
      .toString()
      .padStart(2, "0");
    const m = (mins % 60).toString().padStart(2, "0");
    return `${h}:${m}`;
  };

  return (
    <div className="relative inline-block" ref={containerRef}>
      <button onClick={() => setShow(s => !s)} className="btn">
        انتخاب تاریخ
        {selected && (
          <span className="text-xs mx-2">
            {selected} ({toHM(timeRange[0])}-{toHM(timeRange[1])})
          </span>
        )}
      </button>

      {show && (
        <Calendar
          month={month}
          disablePrev={disablePrev}
          disableNext={disableNext}
          handleSelectDay={handleSelectDay}
          selected={selected}
          hasTimeRange={true}
          className={"absolute mt-2 z-50 bg-base-100 p-4 shadow-xl rounded-xl w-80 text-sm right-0"}
        />
      )}
    </div>
  );
};

export default DatePicker;
