const prisma = require("../prisma");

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

    res.json(portfolios);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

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

exports.updateProfile = async (req, res) => {
  try {

    const {
      username,
      bio,
      skills,
      experience,
      services,
    } = req.body;

    const user = await prisma.user.update({
      where: {
        id: req.user.id,
      },

      data: {
        username,
        bio,
        skills,
        experience,
        services,
      },
    });

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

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