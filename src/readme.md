# 📱 모바일 청첩장 (초대장)

## 📝 프로젝트 개요

React를 이용하여 만든 모바일 청첩장입니다.
반응형 디자인으로 모바일 기기에 최적화되어 있으며, 스크롤을 통해 모든 청첩장 정보를 한 화면에서 확인할 수 있습니다.

**개발 기간**: 2026.06.30 ~ 2026.07.01

---

## ✨ 구현된 기능

### 1. **인사말 페이지** (Welcome Section)

- 신랑신부 인사말 및 초대 메시지 표시
- 감정적인 텍스트 레이아웃으로 따뜻한 분위기 연출

### 2. **결혼식 정보** (Wedding Date Section)

- 결혼식 날짜 및 시간 표시
- 실시간 카운트다운 타이머 (일, 시, 분, 초)
- 남은 일수 표시

### 3. **갤러리** (Gallery Section)

- 신부 사진 슬라이더 (좌우 네비게이션)
- 사진 개수 표시 (1/12 형식)
- 촬영지 정보 표시

### 4. **위치 정보** (Location Section)

- Kakao Map API를 이용한 실시간 지도 표시
- 지하철 경로 안내
- 버스 정보 (노선번호 및 정류장)
- 주차장 위치 및 주차 정보 안내
- 카카오맵/네이버지도 버튼

### 5. **행사 정보** (Wedding Information)

- **피로연 안내**: 시간, 위치, 신청 기한
- **포토부스**: 시간, 위치, 신청 방법
- **식사 안내**: 시간, 메뉴 설명, 예절
- **전세버스**: 운행 시간, 집결 시간, 담당자 연락처

### 6. **게스트북** (Guest Book)

- 축하 메시지 작성 및 저장
- 작성자 정보 입력
- 메시지 조회 기능

### 7. **RSVP** (참석 여부 확인)

- 신랑측/신부측 별도 RSVP
- 참석 여부 선택
- 데이터 저장 기능

### 8. **축하 화환** (Gift Wreath)

- 축하 화환 보내기 기능
- 친절한 안내 메시지

### 9. **Footer**

- 저작권 정보 표시
- 제작사 크레딧

---

## 🏗️ 프로젝트 구조

### 📁 전체 폴더 구조

```
mobile-invitation/
│
├── public/
│   ├── index.html                  # 메인 HTML 파일
│   └── favicon.ico
│
├── src/
│   ├── App.js                      # 메인 애플리케이션 컴포넌트 (모든 섹션 통합)
│   ├── App.css                     # 글로벌 스타일 및 반응형 디자인
│   ├── index.js                    # React 앱 진입점
│   ├── index.css                   # 기본 스타일
│   │
│   ├── components/                 # 각 페이지 섹션 컴포넌트
│   │   ├── WelcomeSection.js        # [1] 인사말 페이지
│   │   ├── WeddingDate.js           # [2] 결혼식 날짜 & 카운트다운
│   │   ├── Gallery.js               # [3] 사진 갤러리
│   │   ├── Location.js              # [4] 위치 정보 & 지도
│   │   ├── WeddingInfo.js           # [5] 행사 정보 (피로연, 포토부스, 식사, 버스)
│   │   ├── GuestBook.js             # [6] 게스트북 (방명록)
│   │   ├── RSVP.js                  # [7] 참석 여부 확인
│   │   ├── GiftWreath.js            # [8] 축하 화환 보내기
│   │   └── Footer.js                # [9] 하단 정보
│   │
│   ├── data/                       # 정적 데이터
│   │   ├── weddingData.js          # 신랑신부 및 결혼식 정보
│   │   ├── galleryData.js          # 갤러리 이미지 데이터
│   │   └── locationData.js         # 위치 정보 데이터
│   │
│   ├── hooks/                      # 커스텀 React 훅
│   │   ├── useCountdown.js         # 카운트다운 타이머 로직
│   │   ├── useLocalStorage.js      # 로컬스토리지 관리
│   │   └── useNavigation.js        # 페이지 네비게이션
│   │
│   └── styles/                     # 공용 스타일 모듈 (선택)
│       ├── colors.css              # 색상 변수 정의
│       ├── typography.css          # 폰트 및 텍스트 스타일
│       └── responsive.css          # 반응형 미디어쿼리
│
├── .gitignore                      # Git 무시 파일
├── package.json                    # 프로젝트 의존성 및 스크립트
├── package-lock.json               # 의존성 잠금 파일
├── README.md                       # 프로젝트 설명서
└── .env (선택)                    # 환경 변수 (API 키 등)
```

### 📄 파일별 상세 설명

#### **Root Level Files**

| 파일           | 설명                                |
| -------------- | ----------------------------------- |
| `package.json` | 프로젝트 메타데이터 및 npm 스크립트 |
| `README.md`    | 프로젝트 개요 및 사용 설명서        |
| `.gitignore`   | Git에서 무시할 파일 목록            |

#### **src/App.js**

- **역할**: 메인 애플리케이션 컴포넌트
- **기능**:
  - 모든 섹션 컴포넌트를 통합
  - useState를 사용한 전역 상태 관리 (게스트북, RSVP)
  - localStorage를 통한 데이터 영속성 처리
  - 컴포넌트 간 데이터 전달 (props)

#### **src/App.css**

- **역할**: 글로벌 스타일시트
- **포함 내용**:
  - 기본 리셋 스타일 (margin, padding, box-sizing)
  - 공통 클래스 (.section, .btn, .card 등)
  - 모바일 반응형 미디어쿼리
  - 색상 및 배경 정의

#### **src/components/** - 각 섹션 컴포넌트

**WelcomeSection.js**

```
📍 역할: 청첩장 첫 화면
📍 포함:
  - 인사말 메시지
  - 신랑신부 프로필 사진
  - 신랑신부 및 부모님 이름
  - 따뜻한 감정 표현
```

**WeddingDate.js**

```
📍 역할: 결혼식 날짜 및 실시간 카운트다운
📍 포함:
  - 결혼식 날짜 (2026년 11월 28일)
  - 결혼식 시간 (11:00)
  - 11월 달력 (28일 하이라이트)
  - 실시간 카운트다운 (일시분초)
  - useEffect로 1초마다 업데이트
```

**Gallery.js**

```
📍 역할: 신부 사진 갤러리
📍 포함:
  - 이미지 슬라이더 (이전/다음 버튼)
  - 12개의 웨딩 사진
  - 현재 사진 번호 표시 (1/12 형식)
  - 촬영지 정보 (9사는길, 청담)
  - 상태 관리 (currentIndex)
```

**Location.js**

```
📍 역할: 결혼식 장소 및 교통 정보
📍 포함:
  - 지도 플레이스홀더 (Kakao/Naver 지도)
  - 지하철 정보 (7호선 정담역)
  - 버스 정보 (노선 번호 나열)
  - 주차 정보
  - 항공 정보
  - 지도 선택 토글
```

**WeddingInfo.js**

```
📍 역할: 행사별 상세 정보
📍 포함:
  - 피로연 안내
  - 포토부스 안내
  - 식사 안내
  - 전세버스 정보
  - 기차/항공 경로 정보
```

**GuestBook.js**

```
📍 역할: 축하 메시지 작성 및 조회
📍 포함:
  - 이름 입력
  - 비밀번호 입력 (선택)
  - 메시지 입력 textarea
  - 제출 버튼
  - 작성된 메시지 목록 표시
  - localStorage 저장/로드
```

**RSVP.js**

```
📍 역할: 참석 여부 확인
📍 포함:
  - 신랑측/신부측 선택
  - 이름 입력
  - 참석/불참 라디오 버튼
  - 연락처 입력 (선택)
  - 데이터 제출
```

**GiftWreath.js**

```
📍 역할: 축하 화환 주문 및 FAQ
📍 포함:
  - 축하 화환 설명
  - 아코디언 형식 FAQ
  - 문의 연락처
  - 토글 상태 관리
```

**Footer.js**

```
📍 역할: 하단 정보
📍 포함:
  - 계좌 정보 (신랑/신부측)
  - 저작권 정보
  - 감사 인사
```

---

## 🎯 상태 관리 흐름

```
App.js (전역 상태)
├── guestBookMessages (게스트북 메시지)
│   └── GuestBook.js (메시지 표시 & 작성)
├── rsvpData (참석 여부)
│   └── RSVP.js (RSVP 폼)
└── 각 컴포넌트 (로컬 상태)
    ├── WeddingDate (countdown 상태)
    ├── Gallery (currentIndex 상태)
    ├── Location (mapType 상태)
    └── GiftWreath (expandedSections 상태)
```

---

## 🔄 컴포넌트 라이프사이클

### WeddingDate Component

```javascript
useEffect(() => {
  // 1초마다 카운트다운 업데이트
  const timer = setInterval(() => {
    // 현재시간과 결혼식 날짜 차이 계산
    // 일시분초로 변환
  }, 1000);

  return () => clearInterval(timer); // 정리
}, [weddingData.date]);
```

### Gallery Component

```javascript
// 이전 버튼 클릭 → currentIndex 감소
// 다음 버튼 클릭 → currentIndex 증가
// 배열 끝에서 처음으로 순환
```

---

## 💾 데이터 저장 메커니즘

### localStorage 활용

```javascript
// 저장
localStorage.setItem("guestBookMessages", JSON.stringify(messages));

// 로드
const saved = localStorage.getItem("guestBookMessages");
const data = saved ? JSON.parse(saved) : [];
```

### 저장되는 데이터

1. **게스트북**: 이름, 메시지, 타임스탬프
2. **RSVP**: 신랑측/신부측, 이름, 참석여부, 연락처

---

## 🎨 스타일링 전략

### 인라인 스타일 사용

- 모든 컴포넌트에서 `style` 객체 직접 사용
- CSS 파일 임포트 최소화
- 동적 스타일 쉽게 적용

### 색상 팔레트

```javascript
const colors = {
  primary: "#8ca569", // 회색-초록색 (버튼, 강조)
  secondary: "#d4af84", // 금색 (구분선)
  text: "#333", // 진한 회색 (본문)
  textLight: "#999", // 밝은 회색 (보조)
  background: "#fafafa", // 밝은 베이지
};
```

---

## 🎨 기술 스택

- **Frontend**: React 18+
- **Styling**: CSS3 (Flexbox, Grid, Media Query)
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: localStorage (게스트북, RSVP 데이터 저장)
- **Maps API**: Kakao Maps API
- **Deployment**: Vercel / Netlify

---

## 📱 반응형 디자인

### Breakpoints

- **모바일**: max-width 480px (기본)
- **태블릿**: min-width 768px
- **데스크톱**: min-width 1024px

### 모바일 최적화

- 터치 친화적 버튼 (min 40px × 40px)
- 가독성 높은 폰트 크기
- 단일 컬럼 레이아웃
- 확대/축소 허용
- 모바일 우선 접근 방식

---

## 🚀 설치 및 실행

### 1. 프로젝트 클론

```bash
git clone https://github.com/your-username/mobile-invitation.git
cd mobile-invitation
```

### 2. 패키지 설치

```bash
npm install
```

### 3. 개발 서버 실행

```bash
npm start
```

### 4. 프로덕션 빌드

```bash
npm run build
```

---

## 💾 데이터 저장

### LocalStorage 활용

- **게스트북**: 방문자가 작성한 축하 메시지 저장
- **RSVP**: 참석 여부 및 참석자 정보 저장
- **화환 주문**: 화환 주문 정보 임시 저장

---

## 🔧 주요 컴포넌트 상세 설명

### WeddingDate Component

- `useCountdown` 커스텀 훅을 사용하여 실시간 카운트다운 구현
- 결혼식 D-Day 계산

### Gallery Component

- 상태 관리를 통한 이미지 슬라이더
- 좌우 네비게이션 버튼으로 이미지 전환

### Location Component

- Kakao Maps API 연동
- 동적 마커 표시 및 인포윈도우

### GuestBook Component

- 메시지 작성 폼
- localStorage를 이용한 데이터 영속성

### RSVP Component

- 신랑측/신부측 선택
- 참석 여부 선택 폼
- 이름 및 연락처 입력

---

## 📌 주의사항

1. **Kakao Maps API Key**
   - `.env` 파일에 Kakao Maps API Key 설정 필요

   ```
   REACT_APP_KAKAO_API_KEY=your_api_key_here
   ```

2. **이미지 경로**
   - 모든 이미지는 `public/images/` 디렉토리에 저장

3. **모바일 최적화**
   - 메타 뷰포트 설정 확인: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`

---

## 🚀 배포 체크리스트

- [ ] 모든 컴포넌트 테스트
- [ ] localStorage 데이터 초기화 확인
- [ ] 모바일 기기에서 반응형 테스트
- [ ] 이미지 로딩 확인
- [ ] API 키 환경 변수 설정
- [ ] 배포 전 빌드 테스트 (`npm run build`)
- [ ] Vercel/Netlify 배포

---

## 📝 개발 팁

### 새 섹션 추가 방법

1. `src/components/` 에 새 파일 생성
2. 컴포넌트 작성 (인라인 스타일 사용)
3. `App.js` 에서 import 및 추가
4. `App.css` 에 필요한 전역 스타일 추가

### 상태 추가 방법

```javascript
// App.js에서
const [newState, setNewState] = useState(initialValue);

// 자식 컴포넌트로 전달
<ChildComponent data={newState} onUpdate={setNewState} />;
```

### 스타일 재사용

```javascript
const commonStyle = {
  padding: "20px",
  borderRadius: "8px",
};

// 여러 요소에서 사용
<div style={commonStyle}>...</div>;
```

---

## 🔌 외부 라이브러리 & API

### 예정된 통합

- **Kakao Maps API**: 위치 정보 지도 표시
- **Unsplash API**: 웨딩 사진 샘플 제공

### 환경 변수

```
REACT_APP_KAKAO_API_KEY=your_api_key_here
```

---

## 📄 라이센스

Copyright © 2026. All rights reserved.

---

## 👥 기여자

- 신랑: 김신랑
- 신부: 박신부

---

## 📞 문의

이 청첩장에 관한 문의사항이 있으시면 연락주세요.

- 신랑 연락처: 010-XXXX-XXXX
- 신부 연락처: 010-XXXX-XXXX
