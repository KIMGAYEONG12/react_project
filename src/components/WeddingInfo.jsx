import React from "react";

function WeddingInfo({ weddingData }) {
  const containerStyle = {
    padding: "40px 20px",
    backgroundColor: "#fafafa",
  };

  const labelStyle = {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "13px",
    color: "#b3a489",
    letterSpacing: "4px",
    textTransform: "uppercase",
    textAlign: "center",
    marginBottom: "6px",
  };

  const titleStyle = {
    fontSize: "20px",
    color: "#444",
    textAlign: "center",
    marginBottom: "35px",
    fontWeight: "300",
    letterSpacing: "1px",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "25px 20px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.04)",
  };

  const sectionTitleStyle = {
    fontSize: "15px",
    color: "#8ca569",
    fontWeight: "500",
    textAlign: "center",
    marginBottom: "18px",
    paddingBottom: "10px",
    borderBottom: "1px solid #e8e2d6",
  };

  const imageStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "18px",
  };

  const bodyTextStyle = {
    fontSize: "13px",
    color: "#666",
    lineHeight: "1.9",
    textAlign: "center",
    marginBottom: "6px",
  };

  const infoLineStyle = {
    fontSize: "13px",
    color: "#333",
    fontWeight: "500",
    textAlign: "center",
    marginTop: "16px",
    lineHeight: "1.8",
  };

  // 실제 이미지가 준비되면 src만 교체하면 됩니다.
  const receptionImg =
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop";
  const photoboothImg =
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop";
  const diningImg =
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop";
  const busImg =
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop";

  return (
    <div style={containerStyle}>
      <p style={labelStyle}>Infomation</p>
      <h2 style={titleStyle}>공지사항</h2>

      {/* 피로연 안내 */}
      <div style={cardStyle}>
        <h3 style={sectionTitleStyle}>피로연 안내</h3>
        <img src={receptionImg} alt="피로연 안내" style={imageStyle} />
        <p style={bodyTextStyle}>
          귀한 분들과 함께할
          <br />
          작은 피로연 자리를 준비했습니다.
          <br />
          부디 참석하시어 즐거운 시간을
          <br />
          함께 나눠주시면 감사하겠습니다.
        </p>
        <p style={infoLineStyle}>
          2026년 11월 28일 토요일 오전 11시
          <br />
          서울 강남구 아름대로 23길 12, 아름 식당
        </p>
      </div>

      {/* 포토부스 안내 */}
      <div style={cardStyle}>
        <h3 style={sectionTitleStyle}>포토부스 안내</h3>
        <img src={photoboothImg} alt="포토부스 안내" style={imageStyle} />
        <p style={bodyTextStyle}>
          특별한 순간을 사진으로 남겨 보세요.
          <br />
          소중한 분들과의 추억을 오래도록 간직할 수 있도록
          <br />
          포토부스를 준비했습니다.
          <br />
          기념 사진도 남기시고, 행복한 시간 함께해주세요!
        </p>
      </div>

      {/* 식사 안내 */}
      <div style={cardStyle}>
        <h3 style={sectionTitleStyle}>식사 안내</h3>
        <img src={diningImg} alt="식사 안내" style={imageStyle} />
        <p style={bodyTextStyle}>
          저희 결혼식에 참석해 주시는 분들께
          <br />
          감사의 마음을 전하고자 식사를 준비하였습니다.
          <br />
          식사는 뷔페로 제공될 예정이오니,
          <br />
          예식 후 편안히 즐겨 주시면 감사하겠습니다.
        </p>
      </div>

      {/* 전세버스 안내 */}
      <div style={cardStyle}>
        <h3 style={sectionTitleStyle}>전세버스 안내</h3>
        <img src={busImg} alt="전세버스 안내" style={imageStyle} />
        <p style={bodyTextStyle}>
          멀리서 오시는 하객분들의 편의를 위해
          <br />
          결혼식 당일 전세버스를 운행할 예정입니다.
          <br />
          아래의 일정과 승차 장소를 확인하시고
          <br />
          편안하게 이용해 주시기 바랍니다.
        </p>
        <p style={infoLineStyle}>
          출발 시간 : 오전 0시
          <br />
          승차 장소 : 00역 0번 출구
          <br />
          연락처 : {weddingData.phone}
        </p>
      </div>
    </div>
  );
}

export default WeddingInfo;
