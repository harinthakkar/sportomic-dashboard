const router = require("express").Router();
const {
  getDashboardStats,
  getRevenueOverTime,
  getVenues
} = require("../controllers/dashboard.controller");

router.get("/stats", getDashboardStats);
router.get("/revenue", getRevenueOverTime);
router.get("/venues", getVenues);

module.exports = router;
