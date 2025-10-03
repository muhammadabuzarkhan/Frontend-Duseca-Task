// import React from "react";
// import Sidebar from "../../Components/Sidebar/Sidebar";
// import styles from "./analytics.module.css";

// const Analytics = () => {
//   const topAuthors = [
//     { name: "Sophia Bennett", posts: 12 },
//     { name: "Ethan Carter", posts: 10 },
//     { name: "Olivia Davis", posts: 8 },
//     { name: "Liam Foster", posts: 7 },
//     { name: "Ava Green", posts: 6 },
//   ];

//   const mostCommented = [
//     { title: "The Future of Sustainable Living", comments: 25 },
//     { title: "Exploring the Latest Tech Trends", comments: 20 },
//     { title: "A Guide to Mindful Travel", comments: 18 },
//     { title: "The Art of Home Cooking", comments: 15 },
//     { title: "Understanding Financial Markets", comments: 12 },
//   ];

//   return (
//     <div className={styles.page}>
//       <main className={styles.content}>
//         <div className={styles.header}>
//           <h2>Analytics</h2>
//           <button className={styles.refreshBtn}>⟳ Refresh</button>
//         </div>

//         <div className={styles.grid}>
//           {/* Top Authors */}
//           <div className={styles.card}>
//             <h3>Top Authors</h3>
//             <table className={styles.table}>
//               <thead>
//                 <tr>
//                   <th>Author</th>
//                   <th>Posts</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {topAuthors.map((author, i) => (
//                   <tr key={i}>
//                     <td>{author.name}</td>
//                     <td>{author.posts}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Most Commented */}
//           <div className={styles.card}>
//             <h3>Most Commented</h3>
//             <ul className={styles.list}>
//               {mostCommented.map((post, i) => (
//                 <li key={i}>
//                   <span>{post.title}</span>
//                   <small>{post.comments} comments</small>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Posts Per Day */}
//       </main>
//     </div>
//   );
// };

// export default Analytics;

// src/pages/Analytics/Analytics.jsx
import React from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import styles from "./analytics.module.css";
import { useTopAuthors, useMostCommented } from "../../api/hooks/useAnalytics";

const Analytics = () => {
  const { data: topAuthors = [], isLoading: loadingAuthors } = useTopAuthors();
  const { data: mostCommented = [], isLoading: loadingCommented } = useMostCommented();

  return (
    <div className={styles.page}>
      <main className={styles.content}>
        <div className={styles.header}>
          <h2>Analytics</h2>
          <button className={styles.refreshBtn} onClick={() => window.location.reload()}>
            ⟳ Refresh
          </button>
        </div>

        <div className={styles.grid}>
          {/* Top Authors */}
          <div className={styles.card}>
            <h3>Top Authors</h3>
            {loadingAuthors ? (
              <p>Loading...</p>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Author</th>
                    <th>Posts</th>
                  </tr>
                </thead>
                <tbody>
                  {topAuthors.map((author, i) => (
                    <tr key={i}>
                      <td>{author._id}</td>
                      <td>{author.postCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Most Commented */}
          <div className={styles.card}>
            <h3>Most Commented</h3>
            {loadingCommented ? (
              <p>Loading...</p>
            ) : (
              <ul className={styles.list}>
                {mostCommented.map((post, i) => (
                  <li key={i}>
                    <span>{post.title}</span>
                    <small>{post.commentCount} comments</small>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Posts Per Day will go here */}
      </main>
    </div>
  );
};

export default Analytics;
