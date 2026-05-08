const prisma = require("../prisma");


// SEND MESSAGE
exports.sendMessage = async (req, res) => {
  try {

    const chat = await prisma.chat.create({
      data: {
        senderId: req.user.id,
        receiverId: req.body.receiverId,
        requestId: req.body.requestId,
        message: req.body.message,
      },
    });

    res.status(201).json({
      success: true,
      data: chat,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// GET CHAT BY REQUEST
exports.getChats = async (req, res) => {
  try {

    const chats = await prisma.chat.findMany({
      where: {
        requestId: Number(req.params.requestId),
      },

      orderBy: {
        createdAt: "asc",
      },
    });

    res.status(200).json({
      success: true,
      data: chats,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};