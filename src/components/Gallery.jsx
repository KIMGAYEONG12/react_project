import React, { useState } from "react";
import brideGallery from "../assets/bride-gallery.jpg";

function Gallery() {
  // 실제 업로드된 사진을 사용합니다.
  // 추후 사진이 더 생기면 이 배열에 import 후 추가하면 됩니다.
  const galleryImages = [brideGallery];

  const [currentIndex, setCurrentIndex] = useState(0);

  const containerStyle = {
    padding: "60px 20px",
    textAlign: "center",
    backgroundColor: "#fdfcfa",
  };

  const labelStyle = {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "13px",
    color: "#b3a489",
    letterSpacing: "4px",
    textTransform: "uppercase",
    marginBottom: "10px",
  };

  const titleStyle = {
    fontSize: "22px",
    color: "#444",
    marginBottom: "8px",
    fontWeight: "300",
    letterSpacing: "2px",
  };

  const subtitleStyle = {
    fontSize: "13px",
    color: "#8ca569",
    marginBottom: "28px",
    fontWeight: "500",
  };

  const imageContainerStyle = {
    position: "relative",
    width: "100%",
    aspectRatio: "3/4",
    marginBottom: "18px",
    overflow: "hidden",
    boxShadow: "0 6px 18px rgba(0, 0, 0, 0.08)",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "top center",
  };

  const navButtonStyle = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "38px",
    height: "38px",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    color: "#333",
    transition: "all 0.3s ease",
  };

  const prevButtonStyle = { ...navButtonStyle, left: "10px" };
  const nextButtonStyle = { ...navButtonStyle, right: "10px" };

  const navButtonHoverStyle = {
    backgroundColor: "rgba(255, 255, 255, 1)",
    color: "#8ca569",
  };

  const counterStyle = {
    fontSize: "13px",
    color: "#aaa",
    letterSpacing: "1px",
    marginBottom: "26px",
  };

  const locationStyle = {
    fontSize: "13px",
    color: "#777",
    lineHeight: "1.8",
  };

  const locationTitleStyle = {
    marginBottom: "8px",
    fontWeight: "500",
    color: "#555",
    letterSpacing: "1px",
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <div style={containerStyle}>
      <p style={labelStyle}>Gallery</p>
      <h2 style={titleStyle}>갤러리</h2>

      <div style={imageContainerStyle}>
        <img
          src={galleryImages[currentIndex]}
          alt={`Wedding photo ${currentIndex + 1}`}
          style={imageStyle}
        />
        {galleryImages.length > 1 && (
          <>
            <button
              style={prevButtonStyle}
              onClick={handlePrev}
              onMouseEnter={(e) =>
                Object.assign(
                  e.target.style,
                  prevButtonStyle,
                  navButtonHoverStyle,
                )
              }
              onMouseLeave={(e) =>
                Object.assign(e.target.style, prevButtonStyle)
              }
            >
              ‹
            </button>
            <button
              style={nextButtonStyle}
              onClick={handleNext}
              onMouseEnter={(e) =>
                Object.assign(
                  e.target.style,
                  nextButtonStyle,
                  navButtonHoverStyle,
                )
              }
              onMouseLeave={(e) =>
                Object.assign(e.target.style, nextButtonStyle)
              }
            >
              ›
            </button>
          </>
        )}
      </div>

      {galleryImages.length > 1 && (
        <p style={counterStyle}>
          {currentIndex + 1} / {galleryImages.length}
        </p>
      )}

      <div style={locationStyle}>
        <p style={locationTitleStyle}>촬영지</p>
        <p>{`빌라드지디 청담 2층 앙파레홀`}</p>
        <p>서울 강남구 압구정로 519</p>
      </div>
    </div>
  );
}

export default Gallery;
