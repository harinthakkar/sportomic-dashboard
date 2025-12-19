const mongoose = require("mongoose");

const Venue = require("./models/Venue");
const Member = require("./models/Member");
const Booking = require("./models/Booking");
const Transaction = require("./models/Transaction");

mongoose.connect("mongodb://127.0.0.1:27017/sportomic");

async function seedData() {
  try {
    await Venue.deleteMany({});
    await Member.deleteMany({});
    await Booking.deleteMany({});
    await Transaction.deleteMany({});

    // ---------------- VENUES ----------------
    await Venue.insertMany([
      { venue_id: 1, name: "Grand Slam Arena", location: "North Hills" },
      { venue_id: 2, name: "City Kickers Turf", location: "Downtown" },
      { venue_id: 3, name: "AquaBlue Pool Center", location: "Westside" },
      { venue_id: 4, name: "Smash Point Badminton", location: "East District" },
      { venue_id: 5, name: "Legends Cricket Ground", location: "Suburbs" }
    ]);

    // ---------------- MEMBERS ----------------
    await Member.insertMany([
      { member_id: 1, name: "Rahul Sharma", status: "Active", is_trial_user: false, converted_from_trial: false },
      { member_id: 2, name: "Priya Singh", status: "Active", is_trial_user: true, converted_from_trial: true },
      { member_id: 3, name: "Amit Patel", status: "Inactive", is_trial_user: false, converted_from_trial: false },
      { member_id: 4, name: "Sneha Gupta", status: "Active", is_trial_user: false, converted_from_trial: true },
      { member_id: 5, name: "Vikram Malhotra", status: "Active", is_trial_user: true, converted_from_trial: false },
      { member_id: 6, name: "Anjali Desai", status: "Inactive", is_trial_user: true, converted_from_trial: false },
      { member_id: 7, name: "John Doe", status: "Active", is_trial_user: false, converted_from_trial: false },
      { member_id: 8, name: "Sarah Lee", status: "Active", is_trial_user: true, converted_from_trial: true },
      { member_id: 9, name: "Rohan Mehta", status: "Active", is_trial_user: false, converted_from_trial: false },
      { member_id: 10, name: "Neha Verma", status: "Active", is_trial_user: true, converted_from_trial: true }
    ]);

    // ---------------- BOOKINGS ----------------
    await Booking.insertMany([
      { booking_id: 1, venue_id: 1, sport_id: 1, member_id: 1, booking_date: "2025-12-10T10:00", amount: 500, status: "Completed" },
      { booking_id: 2, venue_id: 2, sport_id: 2, member_id: 2, booking_date: "2025-12-11T14:00", amount: 1200, status: "Confirmed" },
      { booking_id: 3, venue_id: 3, sport_id: 3, member_id: 3, booking_date: "2025-12-12T07:00", amount: 300, status: "Completed" },
      { booking_id: 4, venue_id: 4, sport_id: 4, member_id: 4, booking_date: "2025-12-13T18:00", amount: 400, status: "Confirmed" },
      { booking_id: 5, venue_id: 5, sport_id: 5, member_id: 5, booking_date: "2025-12-14T09:00", amount: 1500, status: "Confirmed" },
      { booking_id: 6, venue_id: 1, sport_id: 1, member_id: 6, booking_date: "2025-12-15T10:00", amount: 500, status: "Confirmed" },
      { booking_id: 7, venue_id: 2, sport_id: 2, member_id: 7, booking_date: "2025-12-15T16:00", amount: 600, status: "Confirmed" },
      { booking_id: 8, venue_id: 3, sport_id: 3, member_id: 8, booking_date: "2025-12-16T15:00", amount: 300, status: "Cancelled" },
      { booking_id: 9, venue_id: 4, sport_id: 4, member_id: 9, booking_date: "2025-12-17T20:00", amount: 700, status: "Completed" },
      { booking_id: 10, venue_id: 5, sport_id: 5, member_id: 10, booking_date: "2025-12-18T08:00", amount: 900, status: "Confirmed" }
    ]);

    // ---------------- TRANSACTIONS ----------------
    await Transaction.insertMany([
      { transaction_id: 101, booking_id: 1, type: "Booking", amount: 500, status: "Success", transaction_date: "2025-12-10" },
      { transaction_id: 102, booking_id: 2, type: "Booking", amount: 1200, status: "Success", transaction_date: "2025-12-11" },
      { transaction_id: 103, booking_id: 3, type: "Booking", amount: 300, status: "Success", transaction_date: "2025-12-12" },
      { transaction_id: 104, booking_id: 4, type: "Booking", amount: 400, status: "Success", transaction_date: "2025-12-13" },
      { transaction_id: 105, booking_id: 5, type: "Booking", amount: 1500, status: "Success", transaction_date: "2025-12-14" },
      { transaction_id: 106, booking_id: 6, type: "Booking", amount: 500, status: "Success", transaction_date: "2025-12-15" },
      { transaction_id: 107, booking_id: 7, type: "Coaching", amount: 600, status: "Dispute", transaction_date: "2025-12-15" },
      { transaction_id: 108, booking_id: 8, type: "Booking", amount: 300, status: "Refunded", transaction_date: "2025-12-16" },
      { transaction_id: 109, booking_id: 9, type: "Booking", amount: 700, status: "Success", transaction_date: "2025-12-17" },
      { transaction_id: 110, booking_id: 10, type: "Booking", amount: 900, status: "Success", transaction_date: "2025-12-18" }
    ]);

    console.log("✅ Database seeded with EXTENDED DATA");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
}

seedData();
