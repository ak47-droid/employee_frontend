import axios from "axios";
import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { columns } from "../../utils/LeaveHelper"; // ✅ FIXED import
import { LeaveButtons } from "../../utils/LeaveHelper";

const Table = () => {
  const [leaves, setLeaves] = useState(null);
  const [filteredLeaves,setFilteredLeaves] = useState(null);

  const fetchLeaves = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/leave", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.data.success) {
        let sno = 1;
        const data = response.data.leaves.map((leave) => ({
          _id: leave._id,
          sno: sno++,
          employeeId: leave.employeeId?.employeeId || "N/A",
          name: leave.employeeId?.userId?.name || "N/A",
          leaveType: leave.leaveType,
          department: leave.employeeId?.department?.dep_name || "N/A", // ✅ FIXED
          days:
            Math.ceil(
              (new Date(leave.endDate) - new Date(leave.startDate)) /
                (1000 * 60 * 60 * 24)
            ) + 1, // ✅ FIXED
          status: leave.status,
          action: <LeaveButtons Id={leave._id} />,
        }));
        setLeaves(data);
        setFilteredLeaves(data)
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const filterByInput = (e)=>{
    const data = leaves.filter(leave=>leave.employeeId.toLowerCase().includes(e.target.value.toLowerCase()))
    setFilteredLeaves(data)
  }
  const filterByButton = (status)=>{
    const data = leaves.filter(leave=>leave.status.toLowerCase().includes(status.toLowerCase()))
    setFilteredLeaves(data)
  }

  return (
    <>
      {filteredLeaves ? (
        <div className="bg-white p-6 rounded-xl shadow border border-orange-200 mt-18">
          {/* Header */}
          <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
            <h3 className="text-2xl font-bold text-orange-600">Manage Leaves</h3>

            {/* Controls */}
            <div className="flex flex-col md:flex-row items-center gap-4 mt-4 md:mt-0">
              {/* Search Input */}
              <input
                type="text"
                placeholder="Search by Emp Id"
                className="w-full md:w-64 rounded-lg border border-orange-300 px-4 py-2 text-sm text-gray-700 placeholder-orange-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500 outline-none"
                onChange={filterByInput}
              />

              {/* Filter Buttons */}
              <div className="flex gap-2">
                <button className="rounded-lg border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700 hover:bg-orange-100 focus:ring-2 focus:ring-orange-400"
                onClick={()=>filterByButton("Pending")}
                >
                  Pending
                </button>
                <button className="rounded-lg border border-green-300 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100 focus:ring-2 focus:ring-green-400"
                onClick={()=>filterByButton("Approved")}
                >
                  Approved
                </button>
                <button className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 focus:ring-2 focus:ring-red-400"
                onClick={()=>filterByButton("Rejected")}
                >
                  Rejected
                </button>
              </div>
            </div>
          </div>
            <div className="mt-3"></div>
          <DataTable columns={columns} data={filteredLeaves} pagination />
        </div>
      ) : (
        <div className="mt-20">Loading...</div>
      )}
    </>
  );
};

export default Table;
