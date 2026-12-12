import { Cover } from "./component/cover"
import { Location } from "./component/location"
import "./App.scss"
import { BGEffect } from "./component/bgEffect"
import { Invitation } from "./component/invitation"
import { Calendar } from "./component/calendar"
import { Gallery } from "./component/gallery"
import { Information } from "./component/information"
import { GuestBook } from "./component/guestbook"
import { ShareButton } from "./component/shareButton"
import { STATIC_ONLY } from "./env"

function App() {
  return (
    <div className="background">
      <BGEffect />
      <main className="paper">
        {/* 표지: 리본 아치 + 하트 사진 */}
        <Cover />

        {/* 모시는 글 + 혼주/연락하기 */}
        <Invitation />

        {/* Our Day: 달력 + D-day */}
        <Calendar />

        {/* Gallery */}
        <Gallery />

        {/* 오시는 길 */}
        <Location />

        {/* 식사 안내 · 참석 정보 · 마음 전하실 곳 */}
        <Information />

        {/* 방명록 */}
        {!STATIC_ONLY && <GuestBook />}

        <ShareButton />
      </main>
    </div>
  )
}

export default App
