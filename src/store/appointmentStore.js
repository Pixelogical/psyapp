import { create } from "zustand";

export const useAppointmentStore = create((set) => ({
  selectedDate: null,
  selectedSlot: null,
  setSelectedDate: (selectedDate) => set({ selectedDate }),
  setSelectedSlot: (selectedSlot) => {
    console.log("Selected Slot set to:", selectedSlot); // 👈 debug log
    set({ selectedSlot });
  },
  reset: () =>
    set({ showTimes: false, selectedDate: null, selectedSlot: null }),
}));
