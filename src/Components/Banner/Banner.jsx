import React, { useEffect, useState } from "react";
import BannerImage from "../../assets/banner.jpg";

const Banner = ({ handleScroll }) => {
  const initialTime = 5 * 60 * 60;

  const [timeLeft, setTimeLeft] = useState(() => {
    const storedTime = localStorage.getItem("remainingTime");
    return storedTime && parseInt(storedTime, 10) > 0
      ? parseInt(storedTime, 10)
      : initialTime;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          localStorage.setItem("remainingTime", 0);
          clearInterval(timer);
          return 0;
        }
        const newTime = prev - 1;
        localStorage.setItem("remainingTime", newTime);
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const { hours, minutes, seconds } = formatTime(timeLeft);

  return (
    <section
      className="relative h-[65vh] mt-[10vh] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${BannerImage})` }}
    >
      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      <div className="relative max-w-[1325px] mx-auto px-12 flex flex-col justify-center h-full gap-5">
        {/* Sale badge */}
        <span className="inline-flex items-center gap-2 bg-red-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full w-fit tracking-wider uppercase">
          🔥 Limited Time Offer
        </span>

        <h1 className="text-white text-6xl md:text-7xl uppercase font-extrabold tracking-widest drop-shadow-lg">
          Big Sale!
        </h1>
        <h2 className="text-white/90 text-2xl md:text-3xl font-medium">
          Up to <span className="text-yellow-400 font-bold">50% OFF</span> — Don't miss out!
        </h2>

        {/* Countdown Timer */}
        <div className="flex items-center gap-3 mt-2">
          {[
            { label: "HRS", value: hours },
            { label: "MIN", value: minutes },
            { label: "SEC", value: seconds },
          ].map(({ label, value }, i) => (
            <React.Fragment key={label}>
              <div className="flex flex-col items-center">
                <span className="text-white bg-zinc-900/80 backdrop-blur-sm text-4xl font-bold px-5 py-3 rounded-xl min-w-[72px] text-center shadow-lg">
                  {value}
                </span>
                <span className="text-white/60 text-xs mt-1 tracking-widest">{label}</span>
              </div>
              {i < 2 && (
                <span className="text-white text-4xl font-bold mb-4">:</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={handleScroll}
          className="mt-3 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold text-lg px-8 py-3 rounded-full w-fit transition-all duration-200 shadow-lg hover:shadow-green-500/40 hover:scale-105"
        >
          Shop Now →
        </button>
      </div>
    </section>
  );
};

export default Banner;
