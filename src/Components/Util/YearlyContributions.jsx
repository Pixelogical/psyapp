"use client";
import moment from "moment-jalaali";
import { useEffect, useState } from "react";

const YearlyContributions = ({ data = {}, selectedDate, onDateSelect }) => {
  const [weeks, setWeeks] = useState([]);
  const [monthLabels, setMonthLabels] = useState([]);
  const [maxCount, setMaxCount] = useState(1);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    // Calculate the past year from today
    const startDate = moment().subtract(1, 'year').startOf('week');
    const endDate = moment().endOf('week');
    
    // Find maximum count for color scaling
    const counts = Object.values(data);
    const currentMax = counts.length > 0 ? Math.max(...counts) : 1;
    setMaxCount(currentMax);

    // Generate all days in the range
    const days = [];
    let day = startDate.clone();
    while (day.isSameOrBefore(endDate)) {
      days.push(day.clone());
      day.add(1, 'day');
    }

    // Group by weeks
    const weeksData = [];
    for (let i = 0; i < days.length; i += 7) {
      const week = days.slice(i, i + 7);
      weeksData.push(week);
    }

    // Generate month labels
    const labels = [];
    let currentMonth = null;
    weeksData.forEach((week, weekIndex) => {
      const firstDay = week[0];
      if (firstDay.jMonth() !== currentMonth) {
        currentMonth = firstDay.jMonth();
        labels.push({
          weekIndex,
          monthName: firstDay.format('jMMMM'),
          monthLength: 1
        });
      } else {
        const lastLabel = labels[labels.length - 1];
        lastLabel.monthLength += 1;
      }
    });

    setMonthLabels(labels);
    setWeeks(weeksData);
  }, [data]);

  const getColor = (count) => {
    if (count === 0) return 'bg-base-200';
    const intensity = Math.min(5, Math.ceil((count / maxCount) * 4) + 1);
    return `bg-primary/${intensity}00`;
  };

  const handleDayClick = (day) => {
    const formatted = day.format('jYYYY-jMM-jDD');
    onDateSelect(formatted);
  };

  const handleMouseEnter = (day, count, rect) => {
    if (count > 0) {
      setTooltip({
        date: day.format('jD jMMMM jYYYY'),
        count: `${count} جلسه`,
        x: rect.left,
        y: rect.top - 40
      });
    }
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <div className="relative">
      <div className="flex items-start gap-1 overflow-x-auto py-2">
        {/* Day labels */}
        <div className="flex flex-col gap-1 mr-1">
          {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((day, i) => (
            <div key={i} className="h-3 text-xs text-center w-3">
              {day}
            </div>
          ))}
        </div>

        {/* Month labels */}
        <div className="flex flex-col">
          <div className="flex mb-1 h-4">
            {monthLabels.map((label, i) => (
              <div 
                key={i} 
                className="text-xs text-neutral-500"
                style={{ width: `${label.monthLength * 12}px` }}
              >
                {label.monthName}
              </div>
            ))}
          </div>

          {/* Contributions grid */}
          <div className="flex gap-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((day, dayIndex) => {
                  const formatted = day.format('jYYYY-jMM-jDD');
                  const count = data[formatted] || 0;
                  const isSelected = selectedDate === formatted;
                  
                  return (
                    <div
                      key={dayIndex}
                      className={`w-3 h-3 rounded-sm cursor-pointer relative 
                        ${getColor(count)} 
                        ${isSelected ? 'ring-2 ring-primary ring-offset-1' : ''}
                        ${count > 0 ? 'hover:opacity-80' : ''}`}
                      onClick={() => handleDayClick(day)}
                      onMouseEnter={(e) => handleMouseEnter(day, count, e.target.getBoundingClientRect())}
                      onMouseLeave={handleMouseLeave}
                      data-tip={`${day.format('jD jMMMM')}: ${count} جلسه`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div 
          className="absolute z-10 p-2 text-xs bg-neutral-800 text-white rounded shadow-lg"
          style={{ 
            left: `${tooltip.x}px`, 
            top: `${tooltip.y}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="font-bold">{tooltip.date}</div>
          <div>{tooltip.count}</div>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center justify-end mt-2 gap-1">
        <span className="text-xs text-neutral-500 mr-2">کمتر</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div 
            key={level} 
            className={`w-3 h-3 rounded-sm ${getColor(level * Math.ceil(maxCount / 4))}`}
          />
        ))}
        <span className="text-xs text-neutral-500 ml-1">بیشتر</span>
      </div>
    </div>
  );
};

export default YearlyContributions;