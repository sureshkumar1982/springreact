import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-extrabold mb-4">
        ⚡ Welcome to <span className="text-indigo-600">SpringReact</span>
      </h1>
      <p className="text-lg text-slate-600 mb-8">
        A production-ready React + Spring Boot starter kit — ship full-stack apps in minutes, not days.
      </p>

      <Link
        to={isAuthenticated ? "/tasks" : "/register"}
        className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        {isAuthenticated ? "Go to your tasks →" : "Get started →"}
      </Link>
    </div>
  );
}
