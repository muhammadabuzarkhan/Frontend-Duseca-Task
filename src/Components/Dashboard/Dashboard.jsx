// // import React from "react";
// // import styles from "./Dashboard.module.css";
// // import {
// //   LineChart,
// //   Line,
// //   XAxis,
// //   YAxis,
// //   CartesianGrid,
// //   Tooltip,
// //   ResponsiveContainer,
// // } from "recharts";
// // import { useDashboardSummary } from "../../api/hooks/useDashboard";

// // export default function Dashboard() {
// //   const { data, isLoading, isError } = useDashboardSummary();

// //   if (isLoading) return <p>Loading...</p>;
// //   if (isError) return <p>Failed to load dashboard data</p>;

// //   const postsPerDay = data.postsPerDay;
// //   const commentsOverTime = data.commentsOverTime;

// //   // ✅ Find max posts this week for scaling progress
// //   const maxPosts = Math.max(...postsPerDay.dailyCounts.map((d) => d.count));
// //   const todayCount = postsPerDay.today;
// //   const progressPercent = Math.min((todayCount / maxPosts) * 100, 100);

// //   return (
// //     <div className={styles.dashboard}>
// //       <h1 className={styles.title}>Dashboard</h1>
// //       <div className={styles.cards}>
// //         {/* Card 1 - Posts Per Day */}
// //         <div className={styles.card}>
// //           <h3 className={styles.cardTitle}>Daily Posts</h3>
// //           <p className={styles.value}>{todayCount}</p>
// //           <p className={styles.sub}>
// //             Last 7 Days{" "}
// //             <span className={styles.positive}>
// //               +{postsPerDay.last7DaysChange}%
// //             </span>
// //           </p>

// //           {/* ✅ New Progress Bar */}
// //           <div className={styles.progressBarContainer}>
// //             <div
// //               className={styles.progressBar}
// //               style={{ width: `${progressPercent}%` }}
// //             ></div>
// //           </div>

// //           <div className={styles.weekdays}>
// //             {postsPerDay.dailyCounts.map((d, i) => (
// //               <span key={i}>
// //                 {d.day} ({d.count})
// //               </span>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Card 2 - Total Comments Over Time */}
// //         <div className={styles.card}>
// //           <h3 className={styles.cardTitle}>Total Comments Over Time</h3>
// //           <p className={styles.value}>{commentsOverTime.total}</p>
// //           <p className={styles.sub}>
// //             Last 30 Days{" "}
// //             <span className={styles.positive}>
// //               +{commentsOverTime.last30DaysChange}%
// //             </span>
// //           </p>
// //           <div className={styles.chart}>
// //             <ResponsiveContainer width="100%" height={120}>
// //               <LineChart data={commentsOverTime.weeklyCounts}>
// //                 <CartesianGrid strokeDasharray="3 3" vertical={false} />
// //                 <XAxis dataKey="name" axisLine={false} tickLine={false} />
// //                 <YAxis hide />
// //                 <Tooltip />
// //                 <Line
// //                   type="monotone"
// //                   dataKey="comments"
// //                   stroke="#0EA5E9"
// //                   strokeWidth={2}
// //                   dot={false}
// //                 />
// //               </LineChart>
// //             </ResponsiveContainer>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import React from "react";
// import styles from "./Dashboard.module.css";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { useDashboardSummary } from "../../api/hooks/useDashboard";
// import { FileText, MessageSquare, Users } from "lucide-react"; // ✅ new icons

// export default function Dashboard() {
//   const { data, isLoading, isError } = useDashboardSummary();

//   if (isLoading) return <p>Loading...</p>;
//   if (isError) return <p>Failed to load dashboard data</p>;

//   const postsPerDay = data.postsPerDay;
//   const commentsOverTime = data.commentsOverTime;

//   // ✅ Find max posts this week for scaling progress
//   const maxPosts = Math.max(...postsPerDay.dailyCounts.map((d) => d.count));
//   const todayCount = postsPerDay.today;
//   const progressPercent = Math.min((todayCount / maxPosts) * 100, 100);

//   // ✅ Top 3 summary stats
//   const totalPosts = data.totalPosts;
//   const totalComments = data.totalComments;
//   const totalAuthors = data.totalAuthors;

//   return (
//     <div className={styles.dashboard}>
//       <h1 className={styles.title}>Dashboard</h1>

//       {/* ✅ Top 3 Stats Section */}
//       <div className={styles.statsContainer}>
//         <div className={styles.statCard}>
//           <div className={styles.iconBox}>
//             <FileText className={styles.statIcon} />
//           </div>
//           <div>
//             <p className={styles.statLabel}>Total Posts</p>
//             <h2 className={styles.statValue}>{totalPosts}</h2>
//           </div>
//         </div>

//         <div className={styles.statCard}>
//           <div className={styles.iconBox}>
//             <MessageSquare className={styles.statIcon} />
//           </div>
//           <div>
//             <p className={styles.statLabel}>Total Comments</p>
//             <h2 className={styles.statValue}>{totalComments}</h2>
//           </div>
//         </div>

//         <div className={styles.statCard}>
//           <div className={styles.iconBox}>
//             <Users className={styles.statIcon} />
//           </div>
//           <div>
//             <p className={styles.statLabel}>Total Authors</p>
//             <h2 className={styles.statValue}>{totalAuthors}</h2>
//           </div>
//         </div>
//       </div>

//       {/* ✅ Main Cards Section */}
//       <div className={styles.cards}>
//         {/* Card 1 - Posts Per Day */}
//         <div className={styles.card}>
//           <h3 className={styles.cardTitle}>Daily Posts</h3>
//           <p className={styles.value}>{todayCount}</p>
//           <p className={styles.sub}>
//             Last 7 Days{" "}
//             <span className={styles.positive}>
//               +{postsPerDay.last7DaysChange}%
//             </span>
//           </p>

//           {/* Progress Bar */}
//           <div className={styles.progressBarContainer}>
//             <div
//               className={styles.progressBar}
//               style={{ width: `${progressPercent}%` }}
//             ></div>
//           </div>

//           <div className={styles.weekdays}>
//             {postsPerDay.dailyCounts.map((d, i) => (
//               <span key={i}>
//                 {d.day} ({d.count})
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Card 2 - Total Comments Over Time */}
//         <div className={styles.card}>
//           <h3 className={styles.cardTitle}>Total Comments Over Time</h3>
//           <p className={styles.value}>{commentsOverTime.total}</p>
//           <p className={styles.sub}>
//             Last 30 Days{" "}
//             <span className={styles.positive}>
//               +{commentsOverTime.last30DaysChange}%
//             </span>
//           </p>
//           <div className={styles.chart}>
//             <ResponsiveContainer width="100%" height={120}>
//               <LineChart data={commentsOverTime.weeklyCounts}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} />
//                 <XAxis dataKey="name" axisLine={false} tickLine={false} />
//                 <YAxis hide />
//                 <Tooltip />
//                 <Line
//                   type="monotone"
//                   dataKey="comments"
//                   stroke="#0EA5E9"
//                   strokeWidth={2}
//                   dot={false}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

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
import { FileText, MessageSquare, Users } from "lucide-react";

export default function Dashboard() {
  const { data, isLoading, isError } = useDashboardSummary();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load dashboard data</p>;

  const postsPerDay = data.postsPerDay;
  const commentsOverTime = data.commentsOverTime;

  // ✅ Progress bar calculation
  const maxPosts = Math.max(...postsPerDay.dailyCounts.map((d) => d.count));
  const todayCount = postsPerDay.today;
  const progressPercent = Math.min((todayCount / maxPosts) * 100, 100);

  // ✅ Top 3 stats
  const totalPosts = data.totalPosts;
  const totalComments = data.totalComments;
  const totalAuthors = data.totalAuthors;

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>

      {/* ✅ Top Stats Section */}
      <div className={styles.statsContainer}>
        <div className={styles.statCard}>
          <div className={styles.iconBox}>
            <FileText className={styles.statIcon} />
          </div>
          <div>
            <p className={styles.statLabel}>Total Posts</p>
            <h2 className={styles.statValue}>{totalPosts}</h2>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.iconBox}>
            <MessageSquare className={styles.statIcon} />
          </div>
          <div>
            <p className={styles.statLabel}>Total Comments</p>
            <h2 className={styles.statValue}>{totalComments}</h2>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.iconBox}>
            <Users className={styles.statIcon} />
          </div>
          <div>
            <p className={styles.statLabel}>Total Authors</p>
            <h2 className={styles.statValue}>{totalAuthors}</h2>
          </div>
        </div>
      </div>

      {/* ✅ Main Cards */}
      <div className={styles.cards}>
        {/* 🟦 Card 1 - Daily Posts */}
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Daily Posts</h3>
          <p className={styles.value}>{todayCount}</p>
          <p className={styles.sub}>
            Last 7 Days{" "}
            <span className={styles.positive}>
              +{postsPerDay.last7DaysChange}%
            </span>
          </p>

          {/* Progress Bar */}
          <div className={styles.progressBarContainer}>
            <div
              className={styles.progressBar}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          {/* ✅ New Line Chart for Daily Posts */}
          <div className={styles.chart}>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={postsPerDay.dailyCounts}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#34D399" // teal color
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🟩 Card 2 - Comments Over Time */}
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
                  stroke="#0EA5E9" // blue color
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
