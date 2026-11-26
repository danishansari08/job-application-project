const applications = require("../data/applications");

// =============================
// GET ALL APPLICATIONS
// =============================

exports.getApplications = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Applications fetched successfully",
    data: applications,
  });
};


// =============================
// GET SINGLE APPLICATION
// =============================

exports.getApplicationById = (req, res) => {
  const id = Number(req.params.id);

  const application = applications.find((app) => app.id === id);

  if (!application) {
    return res.status(404).json({
      success: false,
      message: "Application not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Application fetched successfully",
    data: application,
  });
};


// =============================
// CREATE APPLICATION
// =============================

exports.createApplication = (req, res) => {
  const { company, role, status, date, jobType, notes } = req.body;

  if (!company || !role) {
    return res.status(400).json({
      success: false,
      message: "Company and role are required",
    });
  }

  const newApplication = {
    id: Date.now(),
    company,
    role,
    status: status || "Applied",
    date: date || new Date().toISOString().slice(0, 10),
    jobType: jobType || "Full Time",
    notes: notes || "",
  };

  applications.push(newApplication);

  res.status(201).json({
    success: true,
    message: "Application created successfully",
    data: newApplication,
  });
};


// =============================
// UPDATE APPLICATION
// =============================

exports.updateApplication = (req, res) => {
  const id = Number(req.params.id);

  const application = applications.find((app) => app.id === id);

  if (!application) {
    return res.status(404).json({
      success: false,
      message: "Application not found",
    });
  }

  const { company, role, status, date, jobType, notes } = req.body;

  if (!company || !role) {
    return res.status(400).json({
      success: false,
      message: "Company and role are required",
    });
  }

  application.company = company;
  application.role = role;
  application.status = status || application.status;
  application.date = date || application.date;
  application.jobType = jobType || application.jobType;
  application.notes = notes ?? application.notes;

  res.status(200).json({
    success: true,
    message: "Application updated successfully",
    data: application,
  });
};


// =============================
// DELETE APPLICATION
// =============================

exports.deleteApplication = (req, res) => {
  const id = Number(req.params.id);

  const index = applications.findIndex((app) => app.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Application not found",
    });
  }

  const deletedApplication = applications.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Application deleted successfully",
    data: deletedApplication[0],
  });
};