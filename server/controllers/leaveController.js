import Employee from '../model/Employee.js';
import Leave from '../model/Leave.js';

const addLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    // Find the employee based on the authenticated user's ID
    const employee = await Employee.findOne({ userId: req.user._id });

    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }

    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      startDate,
      endDate,
      reason,
    });

    await newLeave.save();

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Leave Add Error:", error);
    return res.status(500).json({ success: false, error: 'Leave add server error' });
  }
};
const getLeave = async (req, res) => {
  try {
    const { id, role } = req.params;
    let leaves = [];

    console.log("Incoming getLeave → id:", id, "role:", role);

    if (role === "admin") {
      // Admin passes Employee._id
      leaves = await Leave.find({ employeeId: id })
        .populate("employeeId", "employeeId designation department");
    } else {
      // Employee passes User._id → find Employee first
      let employee;

      // First, check if id is actually an Employee._id
      employee = await Employee.findById(id);
      
      if (!employee) {
        // If not, treat id as User._id
        employee = await Employee.findOne({ userId: id });
      }

      if (!employee) {
        console.error("Employee not found for id:", id);
        return res.status(404).json({ success: false, error: "Employee not found" });
      }

      leaves = await Leave.find({ employeeId: employee._id })
        .populate("employeeId", "employeeId designation department");
    }

    res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error("getLeave error:", error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};


const getLeaves = async(req,res)=>{
    try {
   const leaves = await Leave.find().populate({
    path:"employeeId",
    populate:[
      {path:'department',
        select:'dep_name',
      },
      {
        path:'userId',
        select:'name profileImage',
      }
    ]
   })
    return res.status(200).json({success: true, leaves})
  } catch (error) {
    console.error("Leave Add Error:", error);
    return res.status(500).json({ success: false, error: 'Leave add server error' });
  }
}

const getLeaveDetail = async(req,res)=>{
  try {
    const {id} = req.params
    const leave = await Leave.findById({_id:id}).populate({
      path: "employeeId",
      populate: [
        { path: 'department', select: 'dep_name' },
        { path: 'userId', select: 'name profileImage' } // ✅ fixed
      ]
    })
    return res.status(200).json({ success: true, leave })
  } catch (error) {
    console.error("Leave Detail Error:", error);
    return res.status(500).json({ success: false, error: 'Leave detail server error' });
  }
}

const updateLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["Approved", "Rejected", "Pending"].includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status" });
    }

    const leave = await Leave.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!leave) {
      return res.status(404).json({ success: false, error: "Leave not found" });
    }

    return res.status(200).json({ success: true, leave });
  } catch (error) {
    console.error("Leave Update Error:", error);
    return res.status(500).json({ success: false, error: "Leave update server error" });
  }
};


export { addLeave,getLeave,getLeaves,getLeaveDetail,updateLeave};
