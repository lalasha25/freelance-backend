const express = require("express");
const router = express.Router();

const chatController = require("../controllers/chatController");
const authMiddleware = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Chat API
 */


/**
 * @swagger
 * /api/chat:
 *   post:
 *     summary: Send message
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               receiverId:
 *                 type: integer
 *               requestId:
 *                 type: integer
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Message sent successfully
 */
router.post(
  "/",
  authMiddleware,
  chatController.sendMessage
);


/**
 * @swagger
 * /api/chat/{requestId}:
 *   get:
 *     summary: Get chats by request
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: requestId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Success get chats
 */
router.get(
  "/:requestId",
  authMiddleware,
  chatController.getChats
);

module.exports = router;