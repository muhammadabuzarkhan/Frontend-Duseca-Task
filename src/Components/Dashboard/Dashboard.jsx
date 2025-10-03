import React from "react";
import styles from "./Dashboard.module.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useDashboardSummary } from "../../api/hooks/useDashboard";

export default function Dashboard() {
  const { data, isLoading, isError } = useDashboardSummary();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load dashboard data</p>;

  const postsPerDay = data.postsPerDay;
  const commentsOverTime = data.commentsOverTime;

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>
      <div className={styles.cards}>
        {/* Card 1 - Posts Per Day */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Posts Per Day</h3>
          <p className={styles.value}>{postsPerDay.today}</p>
          <p className={styles.sub}>
            Last 7 Days{" "}
            <span className={styles.positive}>
              +{postsPerDay.last7DaysChange}%
            </span>
          </p>
          <div className={styles.weekdays}>
            {postsPerDay.dailyCounts.map((d, i) => (
              <span key={i}>
                {d.day} ({d.count})
              </span>
            ))}
          </div>
        </div>

        {/* Card 2 - Total Comments Over Time */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Total Comments Over Time</h3>
          <p className={styles.value}>{commentsOverTime.total}</p>
          <p className={styles.sub}>
            Last 30 Days{" "}
            <span className={styles.positive}>
              +{commentsOverTime.last30DaysChange}%
            </span>
          </p>
          <div className={styles.chart}>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={commentsOverTime.weeklyCounts}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="comments"
                  stroke="#0EA5E9"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
