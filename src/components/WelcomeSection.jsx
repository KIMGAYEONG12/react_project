import React from "react";
import coupleMain from "../assets/couple-main.jpg";

function WelcomeSection({ weddingData }) {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "60px 30px",
    backgroundColor: "#fafafa",
    textAlign: "center",
    minHeight: "calc(100vh - 60px)",
  };

  const titleStyle = {
    fontSize: "28px",
    color: "#666",
    marginBottom: "30px",
    fontWeight: "300",
    letterSpacing: "2px",
  };

  const coupleNameStyle = {
    fontSize: "18px",
    color: "#8ca569",
    marginBottom: "20px",
    fontWeight: "500",
  };

  const profileImageWrapperStyle = {
    width: "280px",
    height: "380px",
    margin: "30px auto",
    backgroundImage:
      'url("https://images.unsplash.com/photo-1494955900211-5a62d8e2d0c1?w=400&h=500&fit=crop")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
  };

  const profileImageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "top center",
  };

  const messageStyle = {
    fontSize: "14px",
    color: "#555",
    lineHeight: "1.8",
    marginTop: "30px",
    maxWidth: "400px",
    margin: "30px auto 0",
  };

  const highlightStyle = {
    color: "#8ca569",
    fontWeight: "500",
  };

  const dividerStyle = {
    width: "60px",
    height: "2px",
    backgroundColor: "#d4af84",
    margin: "30px auto",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>모시는 말씀</h1>

      <div style={coupleNameStyle}>
        {weddingData.groom} & {weddingData.bride}
      </div>

      <div style={dividerStyle}></div>

      <p style={messageStyle}>
        두 사람이 사랑으로 만나
        <br />
        진심과 아래존재 하나를 이루려 합니다.
      </p>

      <p style={messageStyle}>
        저희 둘을 아끼고 돌봐주신 분들을 모시고
        <br />
        서약을 맺고자 하오니
        <br />
        저희 두 사랑의 앞날을 가까이에서
        <br />
        축복해 주시면 감사하겠습니다.
      </p>

      <div style={profileImageWrapperStyle}>
        <img
          src={coupleMain}
          alt={`${weddingData.groom} & ${weddingData.bride}`}
          style={profileImageStyle}
        />
      </div>

      <div style={messageStyle}>
        <p style={{ marginBottom: "10px" }}>
          <span style={highlightStyle}>
            {weddingData.groomFather} · {weddingData.groommother}
          </span>{" "}
          아들 <span style={highlightStyle}>{weddingData.groom}</span>
        </p>
        <p style={{ marginBottom: "10px" }}>
          <span style={highlightStyle}>
            {weddingData.brideFather} · {weddingData.bridemother}
          </span>{" "}
          딸 <span style={highlightStyle}>{weddingData.bride}</span>
        </p>
      </div>
    </div>
  );
}

export default WelcomeSection;
