import React, { useState, useEffect } from "react";

function WeddingDate({ weddingData }) {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const weddingDate = new Date(weddingData.date);
      const diff = weddingDate - now;

      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [weddingData.date]);

  const containerStyle = {
    padding: "50px 20px",
    textAlign: "center",
    backgroundColor: "#fafafa",
  };

  const titleStyle = {
    fontSize: "18px",
    color: "#999",
    fontWeight: "300",
    letterSpacing: "1px",
    marginBottom: "30px",
  };

  const dateStyle = {
    fontSize: "24px",
    color: "#333",
    marginBottom: "10px",
    fontWeight: "500",
  };

  const timeStyle = {
    fontSize: "14px",
    color: "#666",
    marginBottom: "30px",
  };

  const calendarStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "30px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
  };

  const weekRowStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "8px",
    marginBottom: "10px",
    fontSize: "12px",
  };

  const dayStyle = {
    padding: "8px",
    fontSize: "16px",
    fontWeight: "500",
  };

  const dayHighlightStyle = {
    ...dayStyle,
    backgroundColor: "#8ca569",
    color: "#fff",
    borderRadius: "6px",
  };

  const dayRedStyle = {
    ...dayStyle,
    color: "#d9534f",
  };

  const countdownStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    marginBottom: "30px",
    fontSize: "32px",
    fontWeight: "bold",
    color: "#333",
  };

  const countdownItemStyle = {
    textAlign: "center",
  };

  const countdownLabelStyle = {
    fontSize: "11px",
    color: "#999",
    marginTop: "8px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  };

  const remainDaysStyle = {
    fontSize: "14px",
    color: "#8ca569",
    marginTop: "15px",
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Wedding day</h2>

      <p style={dateStyle}>2026년 11월 28일</p>
      <p style={timeStyle}>토요일 오전 11시</p>

      <div style={calendarStyle}>
        <div style={weekRowStyle}>
          <div>일</div>
          <div>월</div>
          <div>화</div>
          <div>수</div>
          <div>목</div>
          <div>금</div>
          <div>토</div>
        </div>
        <div style={weekRowStyle}>
          <div style={dayRedStyle}>1</div>
          <div>2</div>
          <div>3</div>
          <div>4</div>
          <div>5</div>
          <div>6</div>
          <div>7</div>
        </div>
        <div style={weekRowStyle}>
          <div style={dayRedStyle}>8</div>
          <div>9</div>
          <div>10</div>
          <div>11</div>
          <div>12</div>
          <div>13</div>
          <div>14</div>
        </div>
        <div style={weekRowStyle}>
          <div style={dayRedStyle}>15</div>
          <div>16</div>
          <div>17</div>
          <div>18</div>
          <div>19</div>
          <div>20</div>
          <div>21</div>
        </div>
        <div style={weekRowStyle}>
          <div style={dayRedStyle}>22</div>
          <div>23</div>
          <div>24</div>
          <div>25</div>
          <div>26</div>
          <div>27</div>
          <div style={dayHighlightStyle}>28</div>
        </div>
        <div style={weekRowStyle}>
          <div style={dayRedStyle}>29</div>
          <div style={dayRedStyle}>30</div>
          <div>1</div>
          <div>2</div>
          <div>3</div>
          <div>4</div>
          <div>5</div>
        </div>
      </div>

      <div style={countdownStyle}>
        <div style={countdownItemStyle}>
          <div>{String(countdown.days).padStart(3, "0")}</div>
          <div style={countdownLabelStyle}>Days</div>
        </div>
        <div>:</div>
        <div style={countdownItemStyle}>
          <div>{String(countdown.hours).padStart(2, "0")}</div>
          <div style={countdownLabelStyle}>Hour</div>
        </div>
        <div>:</div>
        <div style={countdownItemStyle}>
          <div>{String(countdown.minutes).padStart(2, "0")}</div>
          <div style={countdownLabelStyle}>Min</div>
        </div>
        <div>:</div>
        <div style={countdownItemStyle}>
          <div>{String(countdown.seconds).padStart(2, "0")}</div>
          <div style={countdownLabelStyle}>Sec</div>
        </div>
      </div>

      <p style={remainDaysStyle}>
        김신랑 ❤ 박신부의 결혼식의 150일 남았습니다.
      </p>
    </div>
  );
}

export default WeddingDate;
