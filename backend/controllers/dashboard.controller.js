const Member = require("../models/Member");
const Transaction = require("../models/Transaction");
const Booking = require("../models/Booking");
const Venue = require("../models/Venue");

/* ===============================
   MAIN DASHBOARD STATS
================================ */
exports.getDashboardStats = async (req, res) => {
  try {
    // 1️⃣ Members
    const activeMembers = await Member.countDocuments({ status: "Active" });
    const inactiveMembers = await Member.countDocuments({ status: "Inactive" });

    const newMembers = await Member.countDocuments({
      join_date: { $gte: new Date("2025-12-01") }
    });

    const trialUsers = await Member.countDocuments({ is_trial_user: true });
    const convertedUsers = await Member.countDocuments({
      converted_from_trial: true
    });

    const conversionRate =
      trialUsers === 0
        ? 0
        : ((convertedUsers / trialUsers) * 100).toFixed(1);

    // 2️⃣ Bookings
    const completedBookings = await Booking.countDocuments({
      status: "Completed"
    });
    const cancelledBookings = await Booking.countDocuments({
      status: "Cancelled"
    });

    // 3️⃣ Revenue
    const totalRevenueAgg = await Transaction.aggregate([
      { $match: { status: "Success" } },
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const totalRevenue = totalRevenueAgg[0]?.total || 0;

    const revenueSplit = await Transaction.aggregate([
      { $match: { status: "Success" } },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    // 4️⃣ Disputes
    const disputes = await Transaction.countDocuments({
      status: "Dispute"
    });

    // 5️⃣ Top Venue
    const topVenueAgg = await Booking.aggregate([
      {
        $group: {
          _id: "$venue_id",
          totalRevenue: { $sum: "$amount" }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 1 }
    ]);

    let topVenue = "N/A";
    if (topVenueAgg.length > 0) {
      const venue = await Venue.findOne({
        venue_id: topVenueAgg[0]._id
      });
      topVenue = venue?.name || "N/A";
    }

    // ✅ Final response
    res.json({
      activeMembers,
      inactiveMembers,
      newMembers,
      conversionRate,
      completedBookings,
      cancelledBookings,
      totalRevenue,
      revenueSplit,
      disputes,
      topVenue
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   REVENUE OVER TIME
================================ */
exports.getRevenueOverTime = async (req, res) => {
  try {
    const { venueId } = req.query;
    let match = { status: "Success" };

    if (venueId) {
      const bookings = await Booking.find({ venue_id: Number(venueId) });
      const bookingIds = bookings.map(b => b.booking_id);
      match.booking_id = { $in: bookingIds };
    }

    const revenue = await Transaction.aggregate([
      { $match: match },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$transaction_date"
            }
          },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json(revenue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ===============================
   VENUES LIST
================================ */
exports.getVenues = async (req, res) => {
  const venues = await Venue.find({}, { _id: 0 });
  res.json(venues);
};
