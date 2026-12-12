import { useEffect, useMemo, useState } from "react"
import {
  BRIDE_FIRSTNAME,
  dayjs,
  GROOM_FIRSTNAME,
  HOLIDAYS,
  WEDDING_DATE,
  WEDDING_DATE_FORMAT,
} from "../../const"
import { LazyDiv } from "../lazyDiv"
import { SectionTitle } from "../sectionTitle"

const firstDayOfWeek = WEDDING_DATE.startOf("month").day()
const daysInMonth = WEDDING_DATE.daysInMonth()
const WEEK = ["S", "M", "T", "W", "T", "F", "S"]

export const Calendar = () => {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(interval)
  }, [])

  // whole calendar days between today and the wedding day (KST)
  const dayDiff = useMemo(() => {
    const today = dayjs(now).tz("Asia/Seoul").startOf("day")
    return WEDDING_DATE.startOf("day").diff(today, "day")
  }, [now])

  return (
    <LazyDiv className="section calendar">
      <SectionTitle script="Our Day" />
      <div className="date-line">
        {WEDDING_DATE.format(WEDDING_DATE_FORMAT)}
      </div>
      <div className="month">{WEDDING_DATE.format("M월")}</div>

      <div className="calendar-grid">
        {WEEK.map((d, i) => (
          <div key={"h" + i} className={"head" + (i === 0 ? " holiday" : "")}>
            {d}
          </div>
        ))}
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={"e" + i} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const date = i + 1
          const isSunday = (i + firstDayOfWeek) % 7 === 0
          const isWedding = date === WEDDING_DATE.date()
          const cls = [
            isSunday || (HOLIDAYS as number[]).includes(date) ? "holiday" : "",
            isWedding ? "wedding-date" : "",
          ]
            .filter(Boolean)
            .join(" ")
          return (
            <div key={i} className={cls || undefined}>
              {isWedding && (
                <svg className="heart" viewBox="0 0 1 1" aria-hidden="true">
                  <path d="M0.5,0.22 C0.44,0.1 0.34,0.06 0.25,0.06 C0.12,0.06 0.04,0.17 0.04,0.31 C0.04,0.55 0.27,0.72 0.5,0.94 C0.73,0.72 0.96,0.55 0.96,0.31 C0.96,0.17 0.88,0.06 0.75,0.06 C0.66,0.06 0.56,0.1 0.5,0.22 Z" />
                </svg>
              )}
              <span>{date}</span>
            </div>
          )
        })}
      </div>

      <div className="d-day-message">
        {GROOM_FIRSTNAME} <span className="heart-char">♥</span>{" "}
        {BRIDE_FIRSTNAME}의 결혼식이{" "}
        {dayDiff > 0 ? (
          <>
            <span className="d-day">{dayDiff}</span>일 남았습니다.
          </>
        ) : dayDiff === 0 ? (
          <>오늘입니다.</>
        ) : (
          <>
            <span className="d-day">{-dayDiff}</span>일 지났습니다.
          </>
        )}
      </div>
    </LazyDiv>
  )
}
