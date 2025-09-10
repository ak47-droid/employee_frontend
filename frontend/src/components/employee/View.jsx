import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const View = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          setEmployee(response.data.employee);
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      }
    };
    fetchEmployee();
  }, [id]);

  if (!employee)
    return <div className="text-center mt-10 text-gray-500">Loading...</div>;

  return (
    <>
      {employee ? (
        <div className="max-w-5xl mx-auto px-4 py-10 mt-5">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            Employee Details
          </h2>

          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-shrink-0">
              <img
                src={`http://localhost:5000/${employee.userId.profileImage}`}
                alt="Profile"
                className="rounded-full border-4 border-gray-200 w-60 h-60 object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              <div>
                <p className="text-sm text-gray-500">Name:</p>
                <p className="text-lg font-semibold text-gray-800">
                  {employee.userId.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Employee ID:</p>
                <p className="text-lg font-semibold text-gray-800">
                  {employee.employeeId}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Date of Birth:</p>
                <p className="text-lg font-semibold text-gray-800">
                  {new Date(employee.dob).toLocaleDateString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Gender:</p>
                <p className="text-lg font-semibold text-gray-800">
                  {employee.gender}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Department:</p>
                <p className="text-lg font-semibold text-gray-800">
                  {employee.department?.dep_name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Marital Status:</p>
                <p className="text-lg font-semibold text-gray-800">
                  {employee.maritalStatus}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </>
  );
};

export default View;
