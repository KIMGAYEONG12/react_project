import React from "react";

function Location({ weddingData }) {
  const containerStyle = {
    padding: "40px 20px",
    backgroundColor: "#fff",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "20px",
    color: "#666",
    marginBottom: "10px",
    fontWeight: "300",
    letterSpacing: "1px",
  };

  const subtitleStyle = {
    fontSize: "14px",
    color: "#8ca569",
    marginBottom: "20px",
    fontWeight: "500",
  };

  const dividerStyle = {
    width: "60px",
    height: "2px",
    backgroundColor: "#d4af84",
    margin: "0 auto 25px",
  };

  const mapContainerStyle = {
    width: "100%",
    height: "220px",
    borderRadius: "8px",
    overflow: "hidden",
    marginBottom: "25px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  };

  const infoCardStyle = {
    backgroundColor: "#fafafa",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px",
    textAlign: "left",
  };

  const venueNameStyle = {
    fontSize: "16px",
    fontWeight: "500",
    color: "#333",
    marginBottom: "8px",
    textAlign: "center",
  };

  const addressStyle = {
    fontSize: "13px",
    color: "#666",
    textAlign: "center",
    marginBottom: "5px",
  };

  const phoneStyle = {
    fontSize: "13px",
    color: "#8ca569",
    textAlign: "center",
    marginBottom: "20px",
  };

  const buttonGroupStyle = {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  };

  // 카카오맵/네이버지도는 각 브랜드 고유 색상을 사용해야
  // 사용자가 어떤 버튼인지 한눈에 구분할 수 있습니다.
  const navButtonBaseStyle = {
    flex: 1,
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    boxSizing: "border-box",
  };

  const kakaoButtonStyle = {
    ...navButtonBaseStyle,
    backgroundColor: "#FEE500",
    color: "#3C1E1E",
  };

  const naverButtonStyle = {
    ...navButtonBaseStyle,
    backgroundColor: "#03C75A",
    color: "#333",
  };

  const transportSectionStyle = {
    marginTop: "30px",
    textAlign: "left",
  };

  const transportTitleStyle = {
    fontSize: "14px",
    color: "#333",
    fontWeight: "500",
    marginBottom: "10px",
    paddingBottom: "8px",
    borderBottom: "1px solid #f0f0f0",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  };

  const transportTextStyle = {
    fontSize: "13px",
    color: "#666",
    lineHeight: "1.8",
    marginBottom: "20px",
  };

  const subLabelStyle = {
    fontSize: "13px",
    fontWeight: "500",
    color: "#8ca569",
    marginTop: "10px",
    marginBottom: "4px",
  };

  // 카카오맵 / 네이버 지도로 "이동"할 때는 건물명까지 함께 검색해야
  // 사용자가 정확한 장소(빌라드지디 청담)를 바로 찾을 수 있습니다.
  const searchQuery = `${weddingData.location} ${weddingData.address}`;
  const encodedSearchQuery = encodeURIComponent(searchQuery);

  const kakaoMapUrl = `https://map.kakao.com/?q=${encodedSearchQuery}`;
  const naverMapUrl = `https://map.naver.com/v5/search/${encodedSearchQuery}`;

  // ⚠️ 지도 "임베드(iframe 미리보기)"는 반대로, 건물명("2층", "앙파레홀" 등)까지
  // 붙여서 검색하면 구글의 무료 geocoder가 문자열을 제대로 해석하지 못해
  // 엉뚱한 위치(예: 제주 월정리)로 튀는 현상이 발생합니다.
  // 임베드용 지도는 반드시 "도로명 주소"만 사용해야 정확한 위치가 표시됩니다.
  const encodedAddressOnly = encodeURIComponent(weddingData.address);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddressOnly}&z=17&output=embed`;

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Location</h2>
      <p style={subtitleStyle}>오시는 길</p>

      <div style={dividerStyle} />

      <div style={mapContainerStyle}>
        <iframe
          title="wedding-location-map"
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div style={infoCardStyle}>
        <p style={venueNameStyle}>{weddingData.location}</p>
        <p style={addressStyle}>{weddingData.address}</p>
        <p style={phoneStyle}>{weddingData.phone}</p>

        <div style={buttonGroupStyle}>
          <a
            href={kakaoMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={kakaoButtonStyle}
          >
            <span role="img" aria-label="pin">
              📍
            </span>
            카카오맵
          </a>
          <a
            href={naverMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={naverButtonStyle}
          >
            <span role="img" aria-label="map">
              🗺️
            </span>
            네이버 지도
          </a>
        </div>
      </div>

      <div style={transportSectionStyle}>
        {/* 지하철 */}
        <div style={transportTitleStyle}>🚇 지하철</div>
        <p style={transportTextStyle}>지하철 7호선 청담역 12번 출구에서 42m</p>

        {/* 버스 */}
        <div style={transportTitleStyle}>🚌 버스</div>
        <p style={transportTextStyle}>
          청담역 / 경기고교 하차, 도보 1분 내외
          <br />
          지선버스: 2415, 3413, 3426, 4419
          <br />
          간선버스: 301, 401
        </p>

        {/* 자가용 */}
        <div style={transportTitleStyle}>🚗 자가용</div>

        <p style={subLabelStyle}>[분당방면]</p>
        <p style={transportTextStyle}>
          분당수서간도시고속화도로 → 올림픽대로(김포공항 방향) → 청담대교 남단 →
          학동로 → {weddingData.location}
        </p>

        <p style={subLabelStyle}>[강남방면]</p>
        <p style={transportTextStyle}>
          강남대로 → 도산대로 → 학동로 → {weddingData.location}
        </p>

        <p style={subLabelStyle}>[잠실방면]</p>
        <p style={transportTextStyle}>
          올림픽대로(강남 방향) → 청담대교 남단 → 학동로 →{" "}
          {weddingData.location}
        </p>

        {/* 기차 */}
        <div style={transportTitleStyle}>🚄 기차</div>
        <p style={subLabelStyle}>[서울역 하차]</p>
        <p style={transportTextStyle}>
          지하철 이용 시 4호선 탑승 → 이수역에서 7호선 환승 → 청담역 하차 -
          소요시간 약 40분
        </p>

        {/* 주차 */}
        <div style={transportTitleStyle}>🅿️ 주차</div>
        <p style={subLabelStyle}>[{weddingData.location} 주차장 이용]</p>
        <p style={transportTextStyle}>
          · 주차 가능 (실내 / 실외)
          <br />
          · 예식 참석 시 3시간 무료 주차
          <br />· 혼잡할 수 있으니 가급적 대중교통 이용을 권장드립니다.
        </p>

        {/* 항공 */}
        <div style={transportTitleStyle}>✈️ 항공</div>

        <p style={subLabelStyle}>[자가용]</p>
        <p style={transportTextStyle}>
          인천국제공항 고속도로 → 올림픽대로(강남 방향) → 청담대교 남단 → 학동로
          → {weddingData.location}
        </p>

        <p style={subLabelStyle}>[공항철도]</p>
        <p style={transportTextStyle}>
          약 1시간 20분 소요
          <br />
          공항철도 인천공항역 탑승 → 서울역 하차 → 지하철 4호선 환승 → 이수역
          7호선 환승 → 청담역 하차
        </p>
      </div>
    </div>
  );
}

export default Location;