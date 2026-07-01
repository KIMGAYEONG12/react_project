import React, { useState } from "react";

function RSVP({ onAddRSVP }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    side: "",
    name: "",
    attending: "",
    phone: "",
  });

  const containerStyle = {
    padding: "40px 20px",
    backgroundColor: "#fafafa",
  };

  const labelSmallStyle = {
    fontFamily: "'Cormorant Garamond', serif",
    fontStyle: "italic",
    fontSize: "16px",
    color: "#8ca569",
    letterSpacing: "1px",
    textAlign: "center",
    marginBottom: "10px",
  };

  const titleStyle = {
    fontSize: "20px",
    color: "#666",
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "300",
    letterSpacing: "1px",
  };

  const dividerStyle = {
    width: "60px",
    height: "2px",
    backgroundColor: "#d4af84",
    margin: "0 auto 20px",
  };

  const introCardStyle = {
    backgroundColor: "#fff",
    padding: "30px 20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.04)",
  };

  const introTextStyle = {
    fontSize: "13px",
    color: "#666",
    lineHeight: "1.9",
    marginBottom: "22px",
  };

  const formGroupStyle = {
    marginBottom: "15px",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    color: "#666",
    marginBottom: "6px",
    fontWeight: "500",
  };

  const selectStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "inherit",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "inherit",
  };

  const radioGroupStyle = {
    display: "flex",
    gap: "15px",
    marginTop: "8px",
  };

  const radioStyle = {
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    fontSize: "14px",
  };

  const radioInputStyle = {
    marginRight: "6px",
    cursor: "pointer",
  };

  const buttonStyle = {
    width: "100%",
    padding: "13px",
    backgroundColor: "#8ca569",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "5px",
    transition: "background-color 0.3s ease",
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#f0f0f0",
    color: "#666",
    marginTop: "10px",
  };

  const formCardStyle = {
    backgroundColor: "#fff",
    padding: "25px 20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.04)",
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.side && formData.name && formData.attending) {
      onAddRSVP({
        ...formData,
        timestamp: new Date().toLocaleString("ko-KR"),
      });
      setFormData({
        side: "",
        name: "",
        attending: "",
        phone: "",
      });
      setIsFormOpen(false);
      alert("참석 여부가 접수되었습니다.");
    }
  };

  return (
    <div style={containerStyle}>
      <p style={labelSmallStyle}>RSVP</p>
      <h2 style={titleStyle}>참석 여부 전달</h2>

      <div style={dividerStyle} />

      {!isFormOpen ? (
        <div style={introCardStyle}>
          <p style={introTextStyle}>
            결혼식에 오시는 모든 분들을
            <br />
            더욱 특별히 모시고자 하오니,
            <br />
            참석 여부 전달을 부탁드립니다.
          </p>
          <button style={buttonStyle} onClick={() => setIsFormOpen(true)}>
            참석여부 전달하기
          </button>
        </div>
      ) : (
        <div style={formCardStyle}>
          <form onSubmit={handleSubmit}>
            <div style={formGroupStyle}>
              <label style={labelStyle} htmlFor="side">
                신랑측 / 신부측
              </label>
              <select
                id="side"
                name="side"
                value={formData.side}
                onChange={handleInputChange}
                style={selectStyle}
                required
              >
                <option value="">선택해주세요</option>
                <option value="groom">신랑측 (김신랑)</option>
                <option value="bride">신부측 (박신부)</option>
              </select>
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle} htmlFor="name">
                이름
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="이름을 입력해주세요"
                value={formData.name}
                onChange={handleInputChange}
                style={inputStyle}
                required
              />
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>참석 여부</label>
              <div style={radioGroupStyle}>
                <label style={radioStyle}>
                  <input
                    type="radio"
                    name="attending"
                    value="yes"
                    checked={formData.attending === "yes"}
                    onChange={handleInputChange}
                    style={radioInputStyle}
                  />
                  참석
                </label>
                <label style={radioStyle}>
                  <input
                    type="radio"
                    name="attending"
                    value="no"
                    checked={formData.attending === "no"}
                    onChange={handleInputChange}
                    style={radioInputStyle}
                  />
                  불참
                </label>
              </div>
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle} htmlFor="phone">
                연락처 (선택)
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="010-1234-5678"
                value={formData.phone}
                onChange={handleInputChange}
                style={inputStyle}
              />
            </div>

            <button type="submit" style={buttonStyle}>
              참석 여부 전달하기
            </button>
            <button
              type="button"
              style={cancelButtonStyle}
              onClick={() => setIsFormOpen(false)}
            >
              취소
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default RSVP;