import React from "react";
import coupleMain from "../assets/couple-main.jpg";

function CoverCard({ weddingData }) {
  const containerStyle = {
    backgroundColor: "#fff",
    padding: "30px 25px 25px",
  };

  const headerRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "25px",
  };

  const namesStyle = {
    fontSize: "16px",
    color: "#333",
    fontWeight: "500",
    letterSpacing: "0.5px",
  };

  const dateBadgeStyle = {
    fontSize: "14px",
    color: "#8ca569",
    fontWeight: "500",
    textAlign: "right",
    lineHeight: "1.4",
  };

  const imageWrapperStyle = {
    width: "100%",
    aspectRatio: "3/4",
    borderRadius: "6px",
    overflow: "hidden",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "top center",
  };

  const dateTextStyle = {
    fontSize: "14px",
    color: "#8ca569",
    textAlign: "center",
    fontWeight: "500",
    marginBottom: "6px",
  };

  const venueTextStyle = {
    fontSize: "13px",
    color: "#666",
    textAlign: "center",
  };

  return (
    <div style={containerStyle}>
      <div style={headerRowStyle}>
        <div style={namesStyle}>
          {weddingData.groom} &nbsp;&amp;&nbsp; {weddingData.bride}
        </div>
        <div style={dateBadgeStyle}>
          11
          <br />
          28
        </div>
      </div>

      <div style={imageWrapperStyle}>
        <img
          src={coupleMain}
          alt={`${weddingData.groom} & ${weddingData.bride}`}
          style={imageStyle}
        />
      </div>

      <p style={dateTextStyle}>2026년 11월 28일 토요일, 오전 11시</p>
      <p style={venueTextStyle}>{weddingData.location}</p>
    </div>
  );
}

export default CoverCard;
