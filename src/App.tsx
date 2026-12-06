import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Countdown from "./components/Countdown";
import EnvelopeIntro from "./components/EnvelopeIntro";
import Extras from "./components/Extras";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import HeartBurst from "./components/HeartBurst";
import Hero from "./components/Hero";
import LoveLetter from "./components/LoveLetter";
import PasswordGate from "./components/PasswordGate";
import Playlist from "./components/Playlist";
import Reasons from "./components/Reasons";
import Timeline from "./components/Timeline";
import { content } from "./data/love";
import { recordVisit } from "./lib/visit";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [unlocked, setUnlocked] = useState(!content.privacy.enabled);

  useEffect(() => {
    void recordVisit();
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!opened && (
          <EnvelopeIntro key="envelope" onOpen={() => setOpened(true)} />
        )}
      </AnimatePresence>

      {opened &&
        (unlocked ? (
          <main>
            <Hero />
            <Timeline />
            <Gallery />
            <LoveLetter />
            <Reasons />
            <Countdown />
            <Playlist />
            <Extras />
            <Footer />
            <HeartBurst />
          </main>
        ) : (
          <PasswordGate onUnlock={() => setUnlocked(true)} />
        ))}
    </>
  );
}
