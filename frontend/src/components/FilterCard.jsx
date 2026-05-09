import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "./redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: [
      "Frontend Developer",
      "Backend Developer",
      "FullStack Developer",
    ],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "40k-1 Lakh", "1 Lakh - 5 Lakh"],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");

  const dispatch = useDispatch();

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue, dispatch]);

  return (
    <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100">

      <h1 className="font-bold text-lg text-gray-800">
        Filter Jobs
      </h1>

      <hr className="my-3" />

      {filterData.map((data, index) => (
        <div key={index} className="mb-4">

          <h2 className="font-semibold text-gray-700 mb-2">
            {data.filterType}
          </h2>

          <div className="space-y-2">
            {data.array.map((item, idx) => (
              <label
                key={idx}
                className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-[#6A38C2]"
              >
                <input
                  type="radio"
                  name={data.filterType}
                  value={item}
                  checked={selectedValue === item}
                  onChange={() => changeHandler(item)}
                  className="accent-[#6A38C2]"
                />

                {item}
              </label>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
};

export default FilterCard;