import React, { useState } from "react";
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay,
} from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function AirbnbCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [canGoBack, setCanGoBack] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  const nextMonth = () => {
    setDirection(1);
    setCurrentMonth(addMonths(currentMonth, 1));
    setCanGoBack(true);
  };

  const prevMonth = () => {
    setDirection(-1);
    const prev = subMonths(currentMonth, 1);
    setCurrentMonth(prev);
    if (format(prev, "yyyy-MM") === format(new Date(), "yyyy-MM")) {
      setCanGoBack(false);
    }
  };

  const renderMonth = (monthDate) => {
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    let days = [];
    const rows = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        days.push(
          <div
            key={day}
            onClick={() => setSelectedDate(cloneDay)}
            className={`text-center p-1 cursor-pointer select-none justify-center
              ${!isSameMonth(day, monthStart) ? "text-gray-300 items-center justify-center" : "text-black items-center justify-center"}
              ${isSameDay(day, selectedDate) ? "bg-black text-white rounded-full items-center justify-center" : ""}`}
          >
            {format(day, "d")}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day}>
          {days}
        </div>
      );
      days = [];
    }

    return (
      <div className="w-72 px-4">
        <div className="text-center font-medium mb-2">
          {format(monthDate, "MMMM yyyy")}
        </div>
        <div className="grid grid-cols-7 text-gray-500 mb-1">
          {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
            <div key={d} className="text-center">{d}</div>
          ))}
        </div>
        {rows}
      </div>
    );
  };

  return (
    <div className="relative bg-white p-6 rounded-2xl w-fit mx-auto overflow-hidden">
      {/* Navigation Arrows */}
      {canGoBack && (
        <button
          onClick={prevMonth}
          className="absolute left-4 top-6 text-2xl font-bold text-gray-600 hover:text-black"
        >
          ‹
        </button>
      )}
      <button
        onClick={nextMonth}
        className="absolute right-4 top-6 text-2xl font-bold text-gray-600 hover:text-black"
      >
        ›
      </button>

      {/* Animated Months */}
      <div className="relative w-[640px] h-[360px] overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={format(currentMonth, "yyyy-MM")}
            custom={direction}
            variants={{
              enter: (dir) => ({
                x: dir > 0 ? 300 : -300,
                opacity: 0,
              }),
              center: { x: 0, opacity: 1 },
              exit: (dir) => ({
                x: dir > 0 ? -300 : 300,
                opacity: 0,
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="absolute top-0 left-0 flex gap-8"
          >
            {renderMonth(currentMonth)}
            {renderMonth(addMonths(currentMonth, 1))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
