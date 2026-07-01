import React from "react";
import "./Invitation.css";

function Invitation({ weddingData }) {
  return (
    <div className="invitation">
      <p className="invitation__ornament">♥</p>
      <p className="invitation__label">Invitation</p>
      <h2 className="invitation__title">모시는 말씀</h2>

      <p className="invitation__message">
        두 사람이 사랑으로 만나
        <br />
        진실과 이해로써 하나를 이루려 합니다.
      </p>

      <p className="invitation__message">
        저희 둘을 아끼고 돌봐주신 분들을 모시고
        <br />
        서약을 맺고자 하오니
        <br />
        저희 두 사람의 앞날을 가까이에서
        <br />
        축복해 주시면 감사하겠습니다.
      </p>

      <div className="invitation__parents">
        <p className="invitation__parent-line">
          <span className="invitation__highlight">
            {weddingData.groomFather} · {weddingData.groommother}
          </span>{" "}
          아들 <span className="invitation__highlight">{weddingData.groom}</span>
        </p>
        <p className="invitation__parent-line">
          <span className="invitation__highlight">
            {weddingData.brideFather} · {weddingData.bridemother}
          </span>{" "}
          딸 <span className="invitation__highlight">{weddingData.bride}</span>
        </p>
      </div>

      <a href={`tel:${weddingData.phone}`} className="invitation__contact-btn">
        <span role="img" aria-label="phone">
          📞
        </span>
        연락하기
      </a>
    </div>
  );
}

export default Invitation;