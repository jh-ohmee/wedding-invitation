import {
  BRIDE_FULLNAME,
  GROOM_FULLNAME,
  LOCATION,
  WEDDING_DATE,
  WEDDING_DATE_FORMAT,
} from "../../const"
import { COVER_IMAGE } from "../../images"
import { LazyDiv } from "../lazyDiv"
import { Candles, HeartPhoto, RibbonArch } from "../ornament"

const spaced = (name: string) => name.split("").join(" ")

export const Cover = () => {
  return (
    <LazyDiv className="section cover">
      <div className="cover-head">
        <RibbonArch />
        <h1 className="cover-title">
          We are getting
          <br />
          Married
        </h1>
        <div className="couple">
          <div className="person">
            <span className="role">groom</span>
            <span className="name">{spaced(GROOM_FULLNAME)}</span>
          </div>
          <div className="divider" />
          <div className="person">
            <span className="role">bride</span>
            <span className="name">{spaced(BRIDE_FULLNAME)}</span>
          </div>
        </div>
      </div>

      <HeartPhoto src={COVER_IMAGE} alt="wedding" />

      <div className="cover-info">
        <div>{LOCATION}</div>
        <div>{WEDDING_DATE.format(WEDDING_DATE_FORMAT)}</div>
      </div>

      <Candles className="cover-candles" />
    </LazyDiv>
  )
}
