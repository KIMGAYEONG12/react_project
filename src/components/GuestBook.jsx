import React, { useState } from "react";

function GuestBook({ messages, onAddMessage }) {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
    message: "",
  });

  const containerStyle = {
    padding: "40px 20px",
    backgroundColor: "#fafafa",
  };

  const titleStyle = {
    fontSize: "20px",
    color: "#666",
    textAlign: "center",
    marginBottom: "10px",
    fontWeight: "300",
    letterSpacing: "1px",
  };

  const subtitleStyle = {
    fontSize: "13px",
    color: "#999",
    textAlign: "center",
    marginBottom: "30px",
  };

  const formGroupStyle = {
    marginBottom: "15px",
  };

  const labelStyle = {
    display: "none",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "inherit",
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "80px",
    resize: "vertical",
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
    transition: "background-color 0.3s ease",
  };

  const messagesContainerStyle = {
    marginTop: "30px",
    maxHeight: "400px",
    overflowY: "auto",
  };

  const messageItemStyle = {
    backgroundColor: "#fff",
    padding: "15px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid #f0f0f0",
  };

  const messageNameStyle = {
    fontSize: "13px",
    fontWeight: "500",
    color: "#333",
    marginBottom: "6px",
  };

  const messageTextStyle = {
    fontSize: "13px",
    color: "#666",
    lineHeight: "1.6",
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
    if (formData.name && formData.message) {
      onAddMessage({
        ...formData,
        timestamp: new Date().toLocaleString("ko-KR"),
      });
      setFormData({
        name: "",
        password: "",
        message: "",
      });
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Guest Book</h2>
      <p style={subtitleStyle}>축복의 메시지를 남겨주세요</p>

      <div style={dividerStyle} />

      <form onSubmit={handleSubmit}>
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
          <label style={labelStyle} htmlFor="password">
            비밀번호
          </label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="비밀번호 (선택)"
            value={formData.password}
            onChange={handleInputChange}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle} htmlFor="message">
            메시지
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="축하 메시지를 입력해주세요"
            value={formData.message}
            onChange={handleInputChange}
            style={textareaStyle}
            required
          ></textarea>
        </div>

        <button type="submit" style={buttonStyle}>
          작성하기
        </button>
      </form>

      {messages.length > 0 && (
        <div style={messagesContainerStyle}>
          {messages.map((msg, index) => (
            <div key={index} style={messageItemStyle}>
              <div style={messageNameStyle}>{msg.name}</div>
              <div style={messageTextStyle}>{msg.message}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const dividerStyle = {
  width: "60px",
  height: "2px",
  backgroundColor: "#d4af84",
  margin: "0 auto 20px",
};

export default GuestBook;
