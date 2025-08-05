import React from "react";

const TimeSlot = ({
  availableTimes,
  selectedDate,
  selectedSlot,
  setSelectedSlot,
  className
}) => {
  return (
    
    <div
      className={className}
      style={{ scrollbarWidth: "thin" }}>
      {availableTimes[selectedDate]?.map((slot, i) => (
        <button
          key={i}
          className={`btn btn-xs btn-outline rounded-xl text-2md min-w-[56px] h-9 flex-shrink-0
                  ${
                    selectedSlot === slot
                      ? "btn-primary text-white bg-success"
                      : ""
                  }
                `}
          onClick={() => setSelectedSlot(slot)}>
          {slot}
        </button>
      ))}
    </div>
  );
};

export default TimeSlot;
