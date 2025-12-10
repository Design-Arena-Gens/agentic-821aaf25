"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  Sparkles,
  Heart,
  Cake,
  Timer,
  Sun,
  Moon,
} from "lucide-react";

interface AgeResult {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  nextBirthday: number;
  zodiacSign: string;
}

export default function Home() {
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("00:00");
  const [age, setAge] = useState<AgeResult | null>(null);
  const [liveSeconds, setLiveSeconds] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const getZodiacSign = (month: number, day: number): string => {
    const zodiacSigns = [
      { sign: "Capricorn", start: [12, 22], end: [1, 19] },
      { sign: "Aquarius", start: [1, 20], end: [2, 18] },
      { sign: "Pisces", start: [2, 19], end: [3, 20] },
      { sign: "Aries", start: [3, 21], end: [4, 19] },
      { sign: "Taurus", start: [4, 20], end: [5, 20] },
      { sign: "Gemini", start: [5, 21], end: [6, 20] },
      { sign: "Cancer", start: [6, 21], end: [7, 22] },
      { sign: "Leo", start: [7, 23], end: [8, 22] },
      { sign: "Virgo", start: [8, 23], end: [9, 22] },
      { sign: "Libra", start: [9, 23], end: [10, 22] },
      { sign: "Scorpio", start: [10, 23], end: [11, 21] },
      { sign: "Sagittarius", start: [11, 22], end: [12, 21] },
    ];

    for (const zodiac of zodiacSigns) {
      const [startMonth, startDay] = zodiac.start;
      const [endMonth, endDay] = zodiac.end;

      if (
        (month === startMonth && day >= startDay) ||
        (month === endMonth && day <= endDay)
      ) {
        return zodiac.sign;
      }
    }
    return "Capricorn";
  };

  const calculateAge = () => {
    if (!birthDate) return;

    const [year, month, day] = birthDate.split("-").map(Number);
    const [hours, minutes] = birthTime.split(":").map(Number);

    const birthDateTime = new Date(year, month - 1, day, hours, minutes, 0);
    const now = new Date();

    let years = now.getFullYear() - birthDateTime.getFullYear();
    let months = now.getMonth() - birthDateTime.getMonth();
    let days = now.getDate() - birthDateTime.getDate();
    let hoursDiff = now.getHours() - birthDateTime.getHours();
    let minutesDiff = now.getMinutes() - birthDateTime.getMinutes();
    let secondsDiff = now.getSeconds() - birthDateTime.getSeconds();

    if (secondsDiff < 0) {
      secondsDiff += 60;
      minutesDiff--;
    }
    if (minutesDiff < 0) {
      minutesDiff += 60;
      hoursDiff--;
    }
    if (hoursDiff < 0) {
      hoursDiff += 24;
      days--;
    }
    if (days < 0) {
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }
    if (months < 0) {
      months += 12;
      years--;
    }

    const totalMilliseconds = now.getTime() - birthDateTime.getTime();
    const totalDays = Math.floor(totalMilliseconds / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(totalMilliseconds / (1000 * 60 * 60));
    const totalMinutes = Math.floor(totalMilliseconds / (1000 * 60));
    const totalSeconds = Math.floor(totalMilliseconds / 1000);

    const nextBirthday = new Date(
      now.getFullYear(),
      birthDateTime.getMonth(),
      birthDateTime.getDate()
    );
    if (nextBirthday < now) {
      nextBirthday.setFullYear(now.getFullYear() + 1);
    }
    const daysToNextBirthday = Math.ceil(
      (nextBirthday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );

    const zodiacSign = getZodiacSign(month, day);

    setAge({
      years,
      months,
      days,
      hours: hoursDiff,
      minutes: minutesDiff,
      seconds: secondsDiff,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      nextBirthday: daysToNextBirthday,
      zodiacSign,
    });

    setLiveSeconds(totalSeconds);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  useEffect(() => {
    if (age) {
      const interval = setInterval(() => {
        setLiveSeconds((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [age]);

  const StatCard = ({
    icon: Icon,
    label,
    value,
    color,
    delay,
  }: {
    icon: any;
    label: string;
    value: string | number;
    color: string;
    delay: number;
  }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 100 }}
      className="glass-effect rounded-2xl p-6 hover:glow-border transition-all duration-300 group"
    >
      <div className="flex items-center gap-4">
        <div
          className={`p-3 rounded-xl ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-gray-400 text-sm">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <main className="min-h-screen p-4 md:p-8 lg:p-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block mb-4"
          >
            <Cake className="w-16 h-16 text-purple-500 mx-auto" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 gradient-text">
            Age Calculator
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Discover your exact age with precision and style
          </p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-effect rounded-3xl p-8 md:p-12 mb-12 max-w-2xl mx-auto"
        >
          <div className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-3 text-lg">
                <Calendar className="w-5 h-5 text-purple-400" />
                Birth Date
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                max={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-300 mb-3 text-lg">
                <Clock className="w-5 h-5 text-purple-400" />
                Birth Time (Optional)
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={calculateAge}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Calculate My Age
            </motion.button>
          </div>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {age && (
            <>
              {/* Main Age Display */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6 }}
                className="glass-effect rounded-3xl p-8 md:p-12 mb-8 text-center relative overflow-hidden"
              >
                {showConfetti && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 3 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    {[...Array(50)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{
                          x: Math.random() * window.innerWidth,
                          y: -20,
                          rotate: 0,
                        }}
                        animate={{
                          y: window.innerHeight + 20,
                          rotate: 360,
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          delay: Math.random() * 0.5,
                        }}
                        className="absolute w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      />
                    ))}
                  </motion.div>
                )}

                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-purple-400">
                  Your Age
                </h2>
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8">
                  <div className="text-center">
                    <motion.div
                      key={age.years}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-5xl md:text-7xl font-bold text-white mb-2"
                    >
                      {age.years}
                    </motion.div>
                    <div className="text-gray-400">Years</div>
                  </div>
                  <div className="text-center">
                    <motion.div
                      key={age.months}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-5xl md:text-7xl font-bold text-white mb-2"
                    >
                      {age.months}
                    </motion.div>
                    <div className="text-gray-400">Months</div>
                  </div>
                  <div className="text-center">
                    <motion.div
                      key={age.days}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-5xl md:text-7xl font-bold text-white mb-2"
                    >
                      {age.days}
                    </motion.div>
                    <div className="text-gray-400">Days</div>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-yellow-400" />
                    <span>
                      {age.hours}h {age.minutes}m {age.seconds}s
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard
                  icon={Calendar}
                  label="Total Days"
                  value={age.totalDays.toLocaleString()}
                  color="bg-blue-500"
                  delay={0}
                />
                <StatCard
                  icon={Clock}
                  label="Total Hours"
                  value={age.totalHours.toLocaleString()}
                  color="bg-purple-500"
                  delay={0.1}
                />
                <StatCard
                  icon={Timer}
                  label="Total Minutes"
                  value={age.totalMinutes.toLocaleString()}
                  color="bg-pink-500"
                  delay={0.2}
                />
                <StatCard
                  icon={Sparkles}
                  label="Live Seconds"
                  value={liveSeconds.toLocaleString()}
                  color="bg-indigo-500"
                  delay={0.3}
                />
                <StatCard
                  icon={Cake}
                  label="Next Birthday"
                  value={`${age.nextBirthday} days`}
                  color="bg-rose-500"
                  delay={0.4}
                />
                <StatCard
                  icon={Heart}
                  label="Zodiac Sign"
                  value={age.zodiacSign}
                  color="bg-violet-500"
                  delay={0.5}
                />
              </div>

              {/* Fun Facts */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="glass-effect rounded-3xl p-8 md:p-12"
              >
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center text-purple-400 flex items-center justify-center gap-2">
                  <Sparkles className="w-6 h-6" />
                  Fun Facts About You
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
                  <div className="flex items-start gap-3">
                    <Moon className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1">
                        Heartbeats
                      </p>
                      <p className="text-sm">
                        Your heart has beaten approximately{" "}
                        {(liveSeconds * 1.2).toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}{" "}
                        times
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Sun className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1">Breaths</p>
                      <p className="text-sm">
                        You've taken around{" "}
                        {(age.totalMinutes * 16).toLocaleString()} breaths
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1">Weeks</p>
                      <p className="text-sm">
                        You've lived {Math.floor(age.totalDays / 7)} weeks
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-white mb-1">
                        Earth Rotations
                      </p>
                      <p className="text-sm">
                        Earth has rotated {age.totalDays} times since your birth
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center mt-12 text-gray-500"
        >
          <p>Made with ❤️ using Next.js & Tailwind CSS</p>
        </motion.div>
      </div>
    </main>
  );
}
