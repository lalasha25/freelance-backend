const prisma = require("../prisma");


// CREATE REQUEST
exports.createRequest = async (req, res) => {
  try {
    const request = await prisma.request.create({
      data: {
        clientId: req.user.id,
        freelancerId: req.body.freelancerId,

        projectTitle: req.body.projectTitle,
        category: req.body.category,
        description: req.body.description,
        budget: req.body.budget,
        deadline: new Date(req.body.deadline),
      },
    });

    res.status(201).json({
      success: true,
      data: request,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// GET ALL REQUEST
exports.getRequests = async (req, res) => {
  try {
    const requests = await prisma.request.findMany();

    res.status(200).json({
      success: true,
       message: "Requests successfully",
      data: requests,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// UPDATE REQUEST
exports.updateRequest = async (req, res) => {
  try {
    const request = await prisma.request.update({
      where: {
        id: Number(req.params.id),
      },

      data: {
        status: req.body.status,
      },
    });

    res.status(200).json({
      success: true,
        message: "Requests successfully",
      data: request,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET CLIENT REQUESTS
exports.getClientRequests = async (req, res) => {
  try {

    const requests = await prisma.request.findMany({
      where: {
        clientId: req.user.id,
      },
    });

    res.status(200).json({
      success: true,
       message: "Requests successfully",
      data: requests,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// GET FREELANCER REQUESTS
exports.getFreelancerRequests = async (req, res) => {
  try {

    const requests = await prisma.request.findMany({
      where: {
        freelancerId: req.user.id,
      },
    });

    res.status(200).json({
      success: true,
       message: "Requests successfully",
      data: requests,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};