import { useState } from "react"
import { BRIDE_INFO, GROOM_INFO } from "../../const"
import { LazyDiv } from "../lazyDiv"
import { SectionTitle } from "../sectionTitle"
import { DoveMark } from "../ornament"
import { AttendanceInfo } from "./attendance"

const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    alert(text + "\n복사되었습니다.")
  } catch {
    alert("복사에 실패했습니다.")
  }
}

const AccountAccordion = ({
  label,
  list,
}: {
  label: string
  list: typeof GROOM_INFO
}) => {
  const [open, setOpen] = useState(false)
  const accounts = list.filter(({ account }) => !!account)
  return (
    <div className={"accordion" + (open ? " open" : "")}>
      <button
        className="accordion-head"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {label}
        <span className="chevron" aria-hidden="true" />
      </button>
      <div className="accordion-body">
        <div>
          {accounts.map(({ relation, name, account }) => (
            <div className="account-row" key={relation + name}>
              <div className="who">
                <span className="relation">{relation}</span> {name}
                <div className="number">{account}</div>
              </div>
              <button className="copy" onClick={() => copy(account)}>
                복사
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export const Information = () => {
  return (
    <>
      <LazyDiv className="section information notice">
        <DoveMark />
        <div className="notice-title">식사 안내</div>
        <div className="notice-body">식사 안내는 추후 공지드리겠습니다.</div>
      </LazyDiv>

      <AttendanceInfo />

      <LazyDiv className="section information account">
        <SectionTitle eyebrow="Account" title="마음 전하실 곳" />
        <p className="message">
          참석이 어려워 직접 축하를 전하지 못하는
          <br />
          분들을 위해 계좌번호를 기재하였습니다.
          <br />
          넓은 마음으로 양해 부탁드립니다.
        </p>
        <AccountAccordion label="신랑측" list={GROOM_INFO} />
        <AccountAccordion label="신부측" list={BRIDE_INFO} />
      </LazyDiv>
    </>
  )
}
