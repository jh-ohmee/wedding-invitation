import {
  BRIDE_FATHER,
  BRIDE_FULLNAME,
  BRIDE_INFO,
  BRIDE_MOTHER,
  BRIDE_TITLE,
  GROOM_FATHER,
  GROOM_FULLNAME,
  GROOM_INFO,
  GROOM_MOTHER,
  GROOM_TITLE,
} from "../../const"
import { LazyDiv } from "../lazyDiv"
import { Candles } from "../ornament"
import { useModal } from "../modal"
import { Button } from "../button"
import PhoneIcon from "../../icons/phone-flip-icon.svg?react"
import EnvelopeIcon from "../../icons/envelope-icon.svg?react"

const ParentLine = ({
  father,
  mother,
  title,
  name,
}: {
  father: string
  mother: string
  title: string
  name: string
}) => {
  const parents = [father, mother].filter(Boolean).join(" · ")
  return (
    <div className="family-row">
      {parents ? (
        <span className="parents">
          {parents} <span className="of">의 {title || "자녀"}</span>
        </span>
      ) : (
        <span className="parents solo">{title}</span>
      )}
      <span className="child">{name}</span>
    </div>
  )
}

const ContactList = ({ list }: { list: typeof GROOM_INFO }) => (
  <>
    {list
      .filter(({ phone }) => !!phone)
      .map(({ relation, name, phone }) => (
        <div className="contact-row" key={relation + name}>
          <div>
            <span className="relation">{relation}</span> {name}
          </div>
          <div className="actions">
            <a href={`tel:${phone}`} aria-label={`${name}에게 전화하기`}>
              <PhoneIcon />
            </a>
            <a href={`sms:${phone}`} aria-label={`${name}에게 문자하기`}>
              <EnvelopeIcon />
            </a>
          </div>
        </div>
      ))}
  </>
)

export const Invitation = () => {
  const { openModal, closeModal } = useModal()

  return (
    <LazyDiv className="section invitation">
      <div className="poem">
        <p>
          봄날의 따스한 햇살 아래
          <br />
          소중한 분들을 모시고
          <br />
          사랑의 약속을 하려고 합니다.
        </p>
        <p>
          함께 걸어갈 날들이
          <br />
          꽃처럼 아름답도록
          <br />
          서로의 봄이 되겠습니다.
        </p>
        <p>
          기쁜 날 함께 하시어
          <br />
          저희의 앞날을 축복해 주세요.
        </p>
      </div>

      <Candles className="divider-candles" />

      <div className="family">
        <ParentLine
          father={GROOM_FATHER}
          mother={GROOM_MOTHER}
          title={GROOM_TITLE || "신랑"}
          name={GROOM_FULLNAME}
        />
        <ParentLine
          father={BRIDE_FATHER}
          mother={BRIDE_MOTHER}
          title={BRIDE_TITLE || "신부"}
          name={BRIDE_FULLNAME}
        />
      </div>

      <Button
        buttonStyle="style2"
        className="contact-button"
        onClick={() =>
          openModal({
            className: "contact-modal",
            closeOnClickBackground: true,
            header: <div className="title">연락하기</div>,
            content: (
              <>
                <div className="contact-group">
                  <div className="group-label">신랑측</div>
                  <ContactList list={GROOM_INFO} />
                </div>
                <div className="contact-group">
                  <div className="group-label">신부측</div>
                  <ContactList list={BRIDE_INFO} />
                </div>
              </>
            ),
            footer: (
              <Button buttonStyle="style1" onClick={closeModal}>
                닫기
              </Button>
            ),
          })
        }
      >
        연락하기
      </Button>
    </LazyDiv>
  )
}
