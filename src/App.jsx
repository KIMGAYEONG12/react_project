import React, { useState, useEffect } from "react";
import "./index.css";
import CoverCard from "./components/CoverCard";
import Invitation from "./components/Invitation";
import WeddingDate from "./components/WeddingDate";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import WeddingInfo from "./components/WeddingInfo";
import GuestBook from "./components/GuestBook";
import RSVP from "./components/RSVP";
import GiftWreath from "./components/GiftWreath";
import Footer from "./components/Footer";

function App() {
  const [guestBookMessages, setGuestBookMessages] = useState(() => {
    const saved = localStorage.getItem("guestBookMessages");
    return saved ? JSON.parse(saved) : [];
  });

  const [rsvpData, setRsvpData] = useState(() => {
    const saved = localStorage.getItem("rsvpData");
    return saved ? JSON.parse(saved) : [];
  });

  const weddingData = {
    date: new Date("2026-11-28"),
    time: "11:00",
    location: "빌라드지디 청담 2층 앙파레홀",
    bride: "박신부",
    groom: "김신랑",
    brideFather: "박아빠",
    bridemother: "박엄마",
    groomFather: "김아빠",
    groommother: "김엄마",
    address: "서울 강남구 압구정로 519",
    phone: "010-0000-0000",
  };

  const handleAddMessage = (newMessage) => {
    const updated = [...guestBookMessages, newMessage];
    setGuestBookMessages(updated);
    localStorage.setItem("guestBookMessages", JSON.stringify(updated));
  };

  const handleAddRSVP = (rsvp) => {
    const updated = [...rsvpData, rsvp];
    setRsvpData(updated);
    localStorage.setItem("rsvpData", JSON.stringify(updated));
  };

  return (
    <div className="App">
      <CoverCard weddingData={weddingData} />
      <Invitation weddingData={weddingData} />
      <WeddingDate weddingData={weddingData} />
      <Gallery />
      <Location weddingData={weddingData} />
      <WeddingInfo weddingData={weddingData} />
      <GuestBook messages={guestBookMessages} onAddMessage={handleAddMessage} />
      <RSVP onAddRSVP={handleAddRSVP} />
      <GiftWreath />
      <Footer />
    </div>
  );
}

export default App;