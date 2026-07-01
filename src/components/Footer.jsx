import React from "react";

function Footer() {
  const containerStyle = {
    padding: "40px 20px",
    backgroundColor: "#fff",
    borderTop: "1px solid #f0f0f0",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "18px",
    color: "#666",
    marginBottom: "20px",
    fontWeight: "300",
    letterSpacing: "1px",
  };

  const dividerStyle = {
    width: "60px",
    height: "2px",
    backgroundColor: "#d4af84",
    margin: "20px auto",
  };

  const textStyle = {
    fontSize: "13px",
    color: "#666",
    lineHeight: "1.8",
    marginBottom: "15px",
  };

  const copyrightStyle = {
    fontSize: "12px",
    color: "#999",
    marginTop: "30px",
    paddingTop: "20px",
    borderTop: "1px solid #f0f0f0",
  };

  const linkStyle = {
    color: "#8ca569",
    textDecoration: "none",
    fontWeight: "500",
    cursor: "pointer",
  };

  return (
    <footer style={containerStyle}>
      <h2 style={titleStyle}>Thank You</h2>

      <div style={dividerStyle} />

      <p style={textStyle}>마음 전해주실 곳</p>

      <p style={textStyle}>
        강선이 어러운신 분들은
        <br />
        축하의 마음을 전해드세요.
      </p>

      <p
        style={{
          ...textStyle,
          marginTop: "25px",
          fontWeight: "500",
          color: "#333",
        }}
      >
        신랑측 계좌번호
      </p>
      <p style={textStyle}>
        신한은행 123-456-789012
        <br />
        예금주: 김신랑
      </p>

      <p
        style={{
          ...textStyle,
          marginTop: "25px",
          fontWeight: "500",
          color: "#333",
        }}
      >
        신부측 계좌번호
      </p>
      <p style={textStyle}>
        국민은행 987-654-321098
        <br />
        예금주: 박신부
      </p>

      <div style={copyrightStyle}>
        <p style={{ marginBottom: "8px" }}>
          Copyright © 2026 Wedding of Groom & Bride
        </p>
        <p style={{ marginBottom: "8px" }}>All rights reserved.</p>
        <p style={{ fontSize: "11px", color: "#ccc", marginTop: "12px" }}>
          이 웹사이트는 사랑으로 만들어진 웹사이트입니다.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
