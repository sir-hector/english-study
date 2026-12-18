import { useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import { useAppData } from "./data.tsx";
import { Dashboard } from "./pages/Dashboard.tsx";
import { Insights } from "./pages/Insights.tsx";
import { LessonDetail } from "./pages/LessonDetail.tsx";
import { Lessons } from "./pages/Lessons.tsx";
import { Mistakes } from "./pages/Mistakes.tsx";
import { NotFound } from "./pages/NotFound.tsx";
import { Practice } from "./pages/Practice.tsx";
import { Progress } from "./pages/Progress.tsx";
import { TopicPage } from "./pages/TopicPage.tsx";
import { Topics } from "./pages/Topics.tsx";

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? "active" : "");

export function App() {
  const { overview, error } = useAppData();
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const due = overview?.stats.due ?? 0;
  const mis = overview?.stats.openMistakes ?? 0;

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" to="/">
            <span className="brand-mark">G</span> Grammar Fundamentals
          </Link>
          <nav className="nav" aria-label="Main">
            <NavLink to="/" end className={navClass}>Home</NavLink>
            <NavLink to="/topics" className={navClass}>Topics</NavLink>
            <NavLink to="/practice/review" className={navClass}>
              Review {due > 0 && <span className="badge">{due}</span>}
            </NavLink>
            <NavLink to="/mistakes" className={navClass}>
              Mistakes {mis > 0 && <span className="badge badge-bad">{mis}</span>}
            </NavLink>
            <NavLink to="/lessons" className={navClass}>Lessons</NavLink>
            <NavLink to="/insights" className={navClass}>Insights</NavLink>
            <NavLink to="/progress" className={navClass}>Progress</NavLink>
          </nav>
        </div>
      </header>
      <main className="wrap" aria-live="polite">
        {error && !overview ? (
          <div className="feedback bad">
            <span className="fb-title">Can't reach the API</span>
            {error}. Is the server running (<code>npm run dev</code>) and the database seeded (<code>npm run db:seed</code>)?
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/topics/:id" element={<TopicPage />} />
            <Route path="/practice/topic/:id" element={<Practice mode="topic" />} />
            <Route path="/practice/review" element={<Practice mode="review" />} />
            <Route path="/practice/mixed" element={<Practice mode="mixed" />} />
            <Route path="/practice/mistakes" element={<Practice mode="mistakes" />} />
            <Route path="/mistakes" element={<Mistakes />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/lessons/:id" element={<LessonDetail />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </main>
    </>
  );
}
