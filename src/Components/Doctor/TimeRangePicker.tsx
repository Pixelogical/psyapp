"use client";

import { useState } from "react";
import { Range, getTrackBackground } from "react-range";

const STEP = 0.25; // 15 mins = 0.25 hours
const MIN = 8; // 08:00
const MAX = 22; // 22:00

function toTimeString(value: number): string {
  const hour = Math.floor(value);
  const minute = Math.round((value - hour) * 60);
  return `${hour.toString().padStart(2, "0")}:${minute
    .toString()
    .padStart(2, "0")}`;
}

export default function TimeRangeSlider() {
  const [values, setValues] = useState<number[]>([10, 18]); // default: 10:00 to 18:00

  return (
    <>
      <div className="mt-4 text-xs text-right mb-1 font-medium">
        بازه زمانی:
      </div>

      <div dir="rtl" className="w-full max-w-xl pb-8 pt-2 px-4">
        <div className="text-center mb-4 text-md font-semibold text-gray-700">
          از ساعت {toTimeString(values[0])} تا ساعت {toTimeString(values[1])}
        </div>
        <Range
          values={values}
          step={STEP}
          min={MIN}
          max={MAX}
          rtl={true}
          onChange={vals => setValues(vals)}
          renderTrack={({ props, children }) => (
            <div
              onMouseDown={props.onMouseDown}
              onTouchStart={props.onTouchStart}
              className="h-2 flex w-full rounded bg-gray-200"
              style={props.style}>
              <div
                ref={props.ref}
                className="h-full w-full rounded"
                style={{
                  background: getTrackBackground({
                    values,
                    colors: ["#ccc", "#3b82f6", "#ccc"],
                    min: MIN,
                    max: MAX,
                    rtl: true,
                  }),
                }}>
                {children}
              </div>
            </div>
          )}
          renderThumb={({ props, index }) => (
            <div
              {...props}
              className="h-5 w-5 rounded-full bg-blue-500 border-2 border-white shadow-md relative">
              <div className="text-tiny text-info font-bold absolute -bottom-5 left-1/2 -translate-x-1/2">
                {toTimeString(values[index])}
              </div>
            </div>
          )}
        />
      </div>
    </>
  );
}
