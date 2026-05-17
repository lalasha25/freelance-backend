const express = require("express");
const router = express.Router();

const portfolioController = require("../controllers/portfolioController");
const authMiddleware = require("../middleware/authMiddleware");

/**
 * @swagger
 * /api/portfolio/{id}:
 *   put:
 *     summary: Update portfolio
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *               videoUrl:
 *                 type: string
 *     responses:
 *       200:
 *         description: Portfolio updated successfully
 */
router.post(
  "/",
  authMiddleware,
  portfolioController.createPortfolio
);

/**
 * @swagger
 * /api/portfolio/{id}:
 *   get:
 *     summary: Get portfolio detail
 *     tags: [Portfolio]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Success get portfolio detail
 */

router.get(
  "/",
  portfolioController.getAllPortfolio
);

router.get(
  "/:id",
  portfolioController.getPortfolioById
);

router.put(
  "/:id",
  authMiddleware,
  portfolioController.updatePortfolio
);
/**
 * @swagger
 * /api/portfolio/{id}:
 *   delete:
 *     summary: Delete portfolio
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Portfolio deleted successfully
 */
router.delete(
  "/:id",
  authMiddleware,
  portfolioController.deletePortfolio
);
module.exports = router;