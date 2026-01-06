
import { useEffect, useState } from "react";

const API_URL = "https://min-api.cryptocompare.com/data/v2/news/?lang=EN";

export default function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setNews(data.Data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#0f172a,_#020617)] text-white px-6 py-10">
      {/* HEADER */}
      <header className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
          CoinPulse News
        </h1>
        <p className="mt-4 text-gray-400 text-lg">
          Institutional-grade Cryptocurrency Intelligence
        </p>
      </header>

      {/* CONTENT */}
      {loading ? (
        <div className="flex justify-center mt-32">
          <div className="h-12 w-12 rounded-full border-4 border-emerald-400 border-t-transparent animate-spin" />
        </div>
      ) : (
        <section className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            // <a
            //   key={item.id}
            //   href={item.url}
            //   target="_blank"
            //   rel="noreferrer"
            //   className="group relative rounded-2xl p-6 bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-emerald-400/50 transition-all duration-300 hover:-translate-y-1"
            // >
            //   {/* Glow */}
            //   <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 blur-xl transition" />

            //   {/* Content */}
            //   <div className="relative z-10">
            //     <div className="flex items-center justify-between mb-4">
            //       <span className="text-xs uppercase tracking-widest text-emerald-400">
            //         {item.source}
            //       </span>
            //       <span className="text-xs px-3 py-1 rounded-full bg-emerald-400/10 text-emerald-300">
            //         {item.categories}
            //       </span>
            //     </div>

            //     <h2 className="text-lg font-semibold leading-snug group-hover:text-emerald-300 transition">
            //       {item.title}
            //     </h2>

            //     <p className="mt-4 text-sm text-gray-400 line-clamp-3">
            //       {item.body}
            //     </p>

            //     <div className="mt-6 flex justify-between text-xs text-gray-500">
            //       <span>Crypto Market</span>
            //       <span>
            //         {new Date(item.published_on * 1000).toLocaleDateString()}
            //       </span>
            //     </div>
            //   </div>
            // </a>
            <a
  key={item.id}
  href={item.url}
  target="_blank"
  rel="noreferrer"
  className="group relative rounded-2xl p-6 bg-white/5 backdrop-blur-2xl 
             border border-white/10 hover:border-emerald-400/50 
             transition-all duration-300 hover:-translate-y-1 
             flex flex-col h-[340px]"
>
  {/* Glow */}
  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br 
                  from-emerald-400/10 to-cyan-400/10 
                  opacity-0 group-hover:opacity-100 blur-xl transition" />

  {/* CONTENT */}
  <div className="relative z-10 flex flex-col h-full">
    {/* Top */}
    <div className="flex items-start justify-between gap-3 mb-3">
      <span className="text-xs uppercase tracking-widest text-emerald-400">
        {item.source}
      </span>

      {/* CATEGORY BADGE */}
      <span className="text-[10px] px-3 py-1 rounded-full 
                       bg-emerald-400/10 text-emerald-300 
                       max-w-[140px] truncate">
        {item.categories}
      </span>
    </div>

    {/* TITLE */}
    <h2 className="text-lg font-semibold leading-snug 
                   group-hover:text-emerald-300 transition
                   line-clamp-2">
      {item.title}
    </h2>

    {/* DESCRIPTION */}
    <p className="mt-3 text-sm text-gray-400 
                  line-clamp-3 flex-grow">
      {item.body}
    </p>

    {/* FOOTER */}
    <div className="mt-4 flex justify-between text-xs text-gray-500">
      <span>Crypto Market</span>
      <span>
        {new Date(item.published_on * 1000).toLocaleDateString()}
      </span>
    </div>
  </div>
</a>

          ))}
        </section>
      )}

      {/* FOOTER */}
      <footer className="mt-20 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} CoinPulse · Real-time Crypto News Engine
      </footer>
    </div>
  );
}
