import { useEffect, useState } from "react";

interface TimeProps {
  morning?: string;
  day?: string;
  night?: string;
  showDate?: boolean;
  fontFamily?: string;
  fontSize?: number;
  fontColor?: string;
}

export default function Time({
  morning = "yellow",
  day = "aqua",
  night = "black",
  showDate = false,
  fontFamily = "Arial",
  fontSize = 18,
  fontColor = "white",
}: TimeProps) {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [date, setDate] = useState({ year: 2000, month: 1, day: 1 });
  const [background, setBackground] = useState("");

  useEffect(() => {
    function TimeNow() {
      const timeNow: Date = new Date();
      const currentHours = timeNow.getHours();

      setTime({
        hours: currentHours,
        minutes: timeNow.getMinutes(),
        seconds: timeNow.getSeconds(),
      });

      if (showDate)
        setDate({
          year: timeNow.getFullYear(),
          month: timeNow.getMonth() + 1,
          day: timeNow.getDate(),
        });

      if (currentHours >= 6 && currentHours < 12) setBackground(morning);
      else if (currentHours >= 12 && currentHours < 18) setBackground(day);
      else setBackground(night);
    }

    TimeNow();
    const intervalId = setInterval(TimeNow, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      style={{
        backgroundColor: background,
        fontFamily: fontFamily,
        fontSize: fontSize,
        color: fontColor,
      }}
    >
      <p>
        {time.hours < 10 ? `0${time.hours}` : `${time.hours}`}:
        {time.minutes < 10 ? `0${time.minutes}` : `${time.minutes}`}:
        {time.seconds < 10 ? `0${time.seconds}` : `${time.seconds}`}
      </p>
      {showDate && (
        <p>
          {date.day < 10 ? `0${date.day}` : `${date.day}`}.
          {date.month < 10 ? `0${date.month}` : `${date.month}`}.{date.year}
        </p>
      )}
    </div>
  );
}
