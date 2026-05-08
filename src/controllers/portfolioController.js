const prisma = require("../prisma");


// CREATE PORTFOLIO
exports.createPortfolio = async (req, res) => {
  try {

    const {
      title,
      description,
      category,
      imageUrl,
      videoUrl,
    } = req.body;

    const portfolio = await prisma.portfolio.create({
      data: {
        title,
        description,
        category,
        imageUrl,
        videoUrl,
        userId: req.user.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Portfolio created successfully",
      data: portfolio,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL PORTFOLIO
exports.getAllPortfolio = async (req, res) => {
  try {

    const { category } = req.query;

    const portfolios = await prisma.portfolio.findMany({

      where: category
        ? {
            category: category,
          }
        : {},

      include: {
        user: true,
      },
    });

    res.status(200).json({
      success: true,
      message: "Portfolio fetched successfully",
      data: portfolios,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET PORTFOLIO DETAIL
exports.getPortfolioById = async (req, res) => {
  try {

    const portfolio = await prisma.portfolio.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    res.status(200).json({
      success: true,
      data: portfolio,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE PORTFOLIO
exports.updatePortfolio = async (req, res) => {
  try {

    const {
      title,
      description,
      category,
      imageUrl,
      videoUrl,
    } = req.body;

    const portfolio = await prisma.portfolio.update({
      where: {
        id: Number(req.params.id),
      },

      data: {
        title,
        description,
        category,
        imageUrl,
        videoUrl,
      },
    });

    res.status(200).json({
      success: true,
      message: "Portfolio updated successfully",
      data: portfolio,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE PORTFOLIO
exports.deletePortfolio = async (req, res) => {
  try {

    await prisma.portfolio.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Portfolio deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};