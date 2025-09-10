import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/authContext";



const View = () => {
  const [salaries, setSalaries] = useState(null);
  const [filteredSalaries, setFilteredSalaries] = useState(null);
  const { id } = useParams();
  let sno = 1;
  const { user } = useAuth();

  const fetchSalaries = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/salary/${id}/${user.role}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        setSalaries(response.data.salary);
        setFilteredSalaries(response.data.salary);
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.message);
      }
    }
  };

  useEffect(() => {
    fetchSalaries();
  }, []);

  const filterSalaries = (q) => {
    const filteredRecords = salaries.filter((leave) =>
      leave.employeeId?.employeeId?.toLowerCase().includes(q.toLowerCase())
    );
    setFilteredSalaries(filteredRecords);
  };

  return (
    <>
      {filteredSalaries === null ? (
        <div className="flex min-h-screen items-center justify-center bg-white">
          <div className="text-orange-600 mt-10">Loading...</div>
        </div>
      ) : (
        <div className="min-h-screen bg-white p-6 mt-10">
          {/* Header */}
          <div className="mb-6 rounded-xl bg-orange-600 p-6 text-white shadow">
            <h2 className="text-2xl font-bold">Salary History</h2>
            <p className="text-orange-100">
              Track employee salaries, allowances and deductions
            </p>
          </div>

          {/* Search Input */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search By Emp ID"
              onChange={(e) => filterSalaries(e.target.value)}
              className="w-full rounded-lg border border-orange-300 px-4 py-2 text-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Table */}
          {filteredSalaries.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-orange-200 shadow">
              <table className="min-w-full divide-y divide-orange-200">
                <thead className="bg-orange-600 text-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      SNO
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Emp ID
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Salary
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Allowance
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Deduction
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Total
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">
                      Pay Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-100 bg-white">
                  {filteredSalaries.map((salary) => (
                    <tr key={salary._id} className="hover:bg-orange-50">
                      <td className="px-4 py-3">{sno++}</td>
                      <td className="px-4 py-3">
                        {salary.employeeId?.employeeId}
                      </td>
                      <td className="px-4 py-3">{salary.basicSalary}</td>
                      <td className="px-4 py-3">{salary.allowances}</td>
                      <td className="px-4 py-3">{salary.deductions}</td>
                      <td className="px-4 py-3 font-semibold text-orange-700">
                        {salary.netSalary}
                      </td>
                      <td className="px-4 py-3">
                        {new Date(salary.payDate).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-6 text-center text-orange-600">
              No records found
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default View;
