import React, { useEffect, useState } from "react";
import BannerImage from "../../assets/banner.jpg";

const Banner = () => {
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
      className="h-[60vh] mt-[14vh] bg-cover bg-top"
      style={{ backgroundImage: `url(${BannerImage})` }}
    >
      <div className="max-w[1325px] mx-auto px-12 flex flex-col justify-center h-full gap-4">
        <h1 className="text-red-600 text-7xl uppercase font-bold tracking-widest">
          Big Sale!
        </h1>
        <h2 className="text-zinc-800 text-3xl">
          UP to 50% OFF Limited Time Only!
        </h2>
        <h3 className="text-5xl font-bold text-zinc-800 flex gap-x-3 mt-5">
          <span className="text-white bg-zinc-800 p-3">{hours}</span> :
          <span className="text-white bg-zinc-800 p-3">{minutes}</span> :
          <span className="text-white bg-zinc-800 p-3">{seconds}</span>
        </h3>
      </div>
    </section>
  );
};

export default Banner;
