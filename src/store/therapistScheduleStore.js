import { create } from "zustand";

export const useTherapistScheduleStore = create((set, get) => ({
  schedule: {},
  selectedDate: null,
  async loadSchedule() {
    const res = await fetch("/database/temp2.json");
    const data = await res.json();

    set({ schedule: data.schedule });
  },
  setSelectedDate(date) {
    set({ selectedDate: date });
  },
  async toggleTimeSlot(date, timeSlot) {
    const schedule = { ...get().schedule };
    let slots = schedule[date] ? [...schedule[date]] : [];
    if (slots.includes(timeSlot)) {
      slots = slots.filter(t => t !== timeSlot);
    } else {
      slots.push(timeSlot);
      slots.sort();
    }
    schedule[date] = slots;
    // Persist to API
    console.log("before API");

    try {
      const res = await fetch("/api/therapist-schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schedule }),
      });
      console.log(res.status);
      
      if (res.ok) {
        set({ schedule });
      } else {
        const errorText = await res.text(); // Optional: get error message from server
        console.error("Server error:", errorText);
        alert("خطا در ذخیره‌سازی زمان‌بندی!");
      }
    } catch (error) {
      console.error("Network or fetch error:", error);
      alert("ارتباط با سرور برقرار نشد!");
    }
  },
}));
