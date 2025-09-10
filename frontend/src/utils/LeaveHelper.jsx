import { useNavigate } from "react-router-dom";
import React from "react";

export const columns = [
  {
    name: "S No",
    selector: (row) => row.sno,
    width: "70px",
  },
  {
    name: "Emp ID",
    selector: (row) => row.employeeId,
    width: "120px",
  },
  {
    name: "Name",
    selector: (row) => row.name,
    width: "120px",
  },
  {
    name: "Leave Type",
    selector: (row) => row.leaveType, // ✅ fixed
    width: "140px",
  },
  {
    name: "Department",
    selector: (row) => row.department,
    width: "170px",
  },
  {
    name: "Days",
    selector: (row) => row.days,
    width: "80px",
  },
  {
    name: "Status",
    cell: (row) => (
      <span
        className={`px-2 py-1 rounded text-xs font-semibold ${
          row.status === "Pending"
            ? "bg-yellow-100 text-yellow-700 border border-yellow-300"
            : row.status === "Approved"
            ? "bg-green-100 text-green-700 border border-green-300"
            : "bg-red-100 text-red-700 border border-red-300"
        }`}
      >
        {row.status}
      </span>
    ),
    width: "120px",
    center: true,
  },
  {
    name: "Action",
    selector: (row) => row.action,
    center: true,
  },
];


export const LeaveButtons = ({Id})=>{
    const navigate = useNavigate();

    const handleView = (id)=>{
        navigate(`/admin-dashboard/leaves/${id}`);
    };

    return(
        <button className="px-4 py-1 bg-orange-500 rounded text-white hover:bg-orange-600" onClick={()=>handleView(Id)}>
            View
        </button>
    );
};