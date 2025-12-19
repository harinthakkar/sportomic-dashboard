import { useEffect, useState } from "react";
import axios from "axios";
import RevenueChart from "./RevenueChart";
import VenueDropdown from "./VenueDropdown";
import "./dashboard.css";

const API = "http://localhost:5000/api/dashboard";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [venues, setVenues] = useState([]);
  const [venue, setVenue] = useState("All Venues");

  useEffect(() => {
    axios.get(`${API}/stats`).then(res => setStats(res.data));
    axios.get(`${API}/venues`).then(res => setVenues(res.data));
  }, []);

  if (!stats) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div className="dashboard">
      {/* Tabs */}
      <div className="tabs">
        <div className="tab active">General</div>
        <div className="tab">Booking</div>
        <div className="tab">Coaching</div>
      </div>

      <h2 style={{ marginBottom: 16 }}>Dashboard</h2>

      {/* Filters */}
      <div className="filters">
        <VenueDropdown
          venues={venues}
          selected={venue}
          setSelected={setVenue}
        />

        <select>
          <option>All Sports</option>
        </select>

        <select>
          <option>Select Month</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
  <KPI title="Active Members" value={stats.activeMembers} />
  <KPI title="Inactive Members" value={stats.inactiveMembers} />
  <KPI title="New Members (This Month)" value={stats.newMembers} />
  <KPI title="Trial Conversion" value={`${stats.conversionRate}%`} />

  <KPI title="Completed Bookings" value={stats.completedBookings} />
  <KPI title="Cancelled Bookings" value={stats.cancelledBookings} />

  <KPI title="Total Revenue" value={`₹${stats.totalRevenue}`} />
  <KPI title="Refunds / Disputes" value={stats.disputes} />

  <KPI title="Top Performing Venue" value={stats.topVenue} />

  <RevenueSplit revenueSplit={stats.revenueSplit} />
</div>


      {/* Chart */}
      <div className="chart-card">
        <div className="chart-title">Revenue – Venues</div>
        <RevenueChart />
      </div>
    </div>
  );
}

function KPI({ title, value }) {
  return (
    <div className="kpi-card">
      <div className="kpi-title">{title}</div>
      <div className="kpi-value">{value}</div>
    </div>
  );
}


function RevenueSplit({ revenueSplit }) {
  let booking = 0;
  let coaching = 0;

  revenueSplit?.forEach(r => {
    if (r._id === "Booking") booking = r.total;
    if (r._id === "Coaching") coaching = r.total;
  });

  return (
    <div className="kpi-card">
      <div className="kpi-title">Revenue Split</div>
      <div className="kpi-value">Booking: ₹{booking}</div>
      <div className="kpi-value" style={{ fontSize: 14 }}>
        Coaching: ₹{coaching}
      </div>
    </div>
  );
}
