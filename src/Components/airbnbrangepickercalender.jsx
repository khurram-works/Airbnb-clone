import React from "react";
import { DateRangePicker } from 'react-date-range';
import { useState } from "react";
import { addDays } from 'date-fns';
import "./airbnbrangepickercalender.css"

export default function RangePickerCalender ({ onChange, startDate, endDate, active }){

    const [state, setState] = useState([
    {
      startDate: startDate || new Date(),
      endDate: endDate || new Date(),
      key: "selection",
    },
  ]);

  const handleChange = (ranges) => {
    setState([ranges.selection]);

    if (active === "checkin") {
      onChange(ranges.selection.startDate, endDate);
    } else if (active === "checkout") {
      onChange(startDate, ranges.selection.endDate);
    }
  };

    return (
   
        <DateRangePicker
          onChange={handleChange}
          showSelectionPreview={true}
          moveRangeOnFirstSelection={false}
          months={2}
          ranges={state}
          direction="horizontal"
        />
    )
}