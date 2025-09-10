import React, { useEffect, useState } from 'react'
import SummaryCard from './SummaryCard'
import {
  FaBuilding,
  FaCheckCircle,
  FaFileAlt,
  FaHourglassHalf,
  FaMoneyBillWave,
  FaTimesCircle,
  FaUsers,
} from 'react-icons/fa'
import axios from 'axios'

const AdminSummary = () => {
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const summary = await axios.get(
          'http://localhost:5000/api/dashboard/summary',
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        )
        setSummary(summary.data)
      } catch (error) {
        if (error.response) {
          alert(error.response.data.error)
        }
        console.log(error.message)
      }
    }
    fetchSummary()
  }, [])

  if (!summary) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-orange-500"></div>
      </div>
    )
  }

  return (
    <div className="p-6 mt-12 space-y-10">
      {/* Dashboard Overview */}
      <section>
        <h3 className="text-3xl font-extrabold text-gray-800 mb-6">
          Dashboard Overview
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <SummaryCard
            icon={<FaUsers />}
            text="Total Employees"
            number={summary.totalEmployees}
            color="bg-gradient-to-r from-orange-500 to-orange-600"
          />
          <SummaryCard
            icon={<FaBuilding />}
            text="Total Departments"
            number={summary.totalDepartments}
            color="bg-gradient-to-r from-yellow-500 to-yellow-600"
          />
          <SummaryCard
            icon={<FaMoneyBillWave />}
            text="Monthly Salary"
            number={summary.totalSalaries}
            color="bg-gradient-to-r from-teal-500 to-teal-600"
          />
        </div>
      </section>

      {/* Leave Summary */}
      <section>
        <h3 className="text-3xl font-extrabold text-gray-800 mb-6">
          Leave Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SummaryCard
            icon={<FaFileAlt />}
            text="Leave Applied"
            number={summary.leaveSummary.appliedFor}
            color="bg-gradient-to-r from-orange-400 to-orange-500"
          />
          <SummaryCard
            icon={<FaCheckCircle />}
            text="Leave Approved"
            number={summary.leaveSummary.approved}
            color="bg-gradient-to-r from-green-500 to-green-600"
          />
          <SummaryCard
            icon={<FaHourglassHalf />}
            text="Leave Pending"
            number={summary.leaveSummary.pending}
            color="bg-gradient-to-r from-yellow-400 to-yellow-500"
          />
          <SummaryCard
            icon={<FaTimesCircle />}
            text="Leave Rejected"
            number={summary.leaveSummary.rejected}
            color="bg-gradient-to-r from-red-500 to-red-600"
          />
        </div>
      </section>
    </div>
  )
}

export default AdminSummary
