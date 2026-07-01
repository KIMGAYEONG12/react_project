import React, { useState } from "react";

function GiftWreath() {
  const [expandedSections, setExpandedSections] = useState({});

  const containerStyle = {
    padding: "40px 20px",
    backgroundColor: "#fafafa",
  };

  const titleStyle = {
    fontSize: "18px",
    color: "#666",
    textAlign: "center",
    marginBottom: "30px",
    fontWeight: "300",
    letterSpacing: "1px",
  };

  const dividerStyle = {
    width: "60px",
    height: "2px",
    backgroundColor: "#d4af84",
    margin: "0 auto 30px",
  };

  const introTextStyle = {
    fontSize: "13px",
    color: "#666",
    lineHeight: "1.8",
    textAlign: "center",
    marginBottom: "30px",
  };

  const sectionStyle = {
    marginBottom: "20px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    border: "1px solid #f0f0f0",
    overflow: "hidden",
  };

  const sectionHeaderStyle = {
    padding: "15px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    borderBottom: "1px solid #f0f0f0",
  };

  const sectionTitleStyle = {
    fontSize: "14px",
    fontWeight: "500",
    color: "#333",
  };

  const toggleIconStyle = {
    fontSize: "18px",
    color: "#8ca569",
  };

  const sectionContentStyle = {
    padding: "15px",
    fontSize: "13px",
    color: "#666",
    lineHeight: "1.8",
  };

  const listItemStyle = {
    marginBottom: "10px",
    paddingLeft: "15px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#8ca569",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "20px",
    transition: "background-color 0.3s ease",
  };

  const wreathImageStyle = {
    width: "60px",
    height: "60px",
    margin: "15px auto",
    backgroundImage:
      'url("https://images.unsplash.com/photo-1590695214519-d8f5edd12b8f?w=100&h=100&fit=crop")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "8px",
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>축하 화환 보내기</h2>

      <div style={dividerStyle} />

      <p style={introTextStyle}>
        예식일에 맞춰 행당된 간편한 화훼 주문 매송비는 매송되는 간편한 화훼
        서비스 준비했습니다.
      </p>

      {/* 축하 화환 섹션 */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection("wreath")}>
          <span style={sectionTitleStyle}>축하 화환 보내기</span>
          <span style={toggleIconStyle}>
            {expandedSections.wreath ? "▼" : "▶"}
          </span>
        </div>
        {expandedSections.wreath && (
          <div style={sectionContentStyle}>
            <div style={wreathImageStyle} />
            <p
              style={{
                marginBottom: "10px",
                fontWeight: "500",
                textAlign: "center",
              }}
            >
              신랑, 신부님께
            </p>
            <p style={{ textAlign: "center", marginBottom: "15px" }}>
              축하의 마음을 전해드세요.
            </p>
            <div style={listItemStyle}>· 화환 크기: 대형 (높이 약 100cm)</div>
            <div style={listItemStyle}>· 배송일시: 결혼식 당일 아침</div>
            <div style={listItemStyle}>· 배송 위치: 결혼식 장소 입구</div>
            <div style={listItemStyle}>· 가격: 상담 문의</div>
            <button style={buttonStyle}>화환 주문하기</button>
          </div>
        )}
      </div>

      {/* FAQ 섹션 */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection("faq")}>
          <span style={sectionTitleStyle}>자주 묻는 질문</span>
          <span style={toggleIconStyle}>
            {expandedSections.faq ? "▼" : "▶"}
          </span>
        </div>
        {expandedSections.faq && (
          <div style={sectionContentStyle}>
            <div style={{ marginBottom: "15px" }}>
              <p style={{ fontWeight: "500", marginBottom: "6px" }}>
                Q. 화환은 언제 도착하나요?
              </p>
              <p>
                A. 결혼식 당일 오전에 도착하며, 정확한 시간은 전화로
                연락드리겠습니다.
              </p>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <p style={{ fontWeight: "500", marginBottom: "6px" }}>
                Q. 화환 외에 다른 선물도 가능한가요?
              </p>
              <p>
                A. 화분, 과일 바구니 등 다양한 선물이 준비되어 있습니다. 문의
                바랍니다.
              </p>
            </div>
            <div>
              <p style={{ fontWeight: "500", marginBottom: "6px" }}>
                Q. 취소는 어떻게 하나요?
              </p>
              <p>A. 결혼식 3일전까지 취소 가능하며, 전액 환불됩니다.</p>
            </div>
          </div>
        )}
      </div>

      {/* 연락처 */}
      <div style={sectionStyle}>
        <div
          style={sectionHeaderStyle}
          onClick={() => toggleSection("contact")}
        >
          <span style={sectionTitleStyle}>문의 연락처</span>
          <span style={toggleIconStyle}>
            {expandedSections.contact ? "▼" : "▶"}
          </span>
        </div>
        {expandedSections.contact && (
          <div style={sectionContentStyle}>
            <div style={listItemStyle}>신랑측: 010-0000-0000</div>
            <div style={listItemStyle}>신부측: 010-0000-0000</div>
            <div style={listItemStyle}>
              운영 시간: 10:00 AM ~ 6:00 PM (주중)
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default GiftWreath;
