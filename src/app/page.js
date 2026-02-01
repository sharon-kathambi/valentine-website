"use client";
import { useMemo, useState } from "react";
import styles from "./page.module.css";

const phrases = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Pretty please",
  "Don’t do this to me",
  "I'm gonna cry",
  "You are breaking my heart :(",
];

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesClicked, setYesClicked] = useState(false);

  const yesButtonSize = useMemo(() => {
    const size = 18 + noCount * 3; // gentler growth
    return Math.min(size, 40);
  }, [noCount]);

  const handleNoClick = () => setNoCount((c) => c + 1);
  const noText = phrases[Math.min(noCount, phrases.length - 1)];

  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        {yesClicked ? (
          <div className={styles.stack}>
            <div className={styles.mediaWrap}>
              <img
                alt="kisses"
                src="https://media1.tenor.com/m/R5DEGk33-IoAAAAC/love.gif"
                className={styles.gifLarge}
              />
            </div>

            <h1 className={styles.titleYes}>Yaaay!! 💖</h1>
            <p className={styles.subText}>Best decision you’ve made today 😌</p>

            <button
              className={`${styles.btn} ${styles.btnReset}`}
              onClick={() => {
                setYesClicked(false);
                setNoCount(0);
              }}
            >
              Reset
            </button>
          </div>
        ) : (
          <div className={styles.stack}>
            <div className={styles.mediaWrap}>
              <img
                alt="cat"
                src="https://media.tenor.com/iA_pbov0m2kAAAAi/cat-by-ednastochi.gif"
                className={styles.gifSmall}
              />
            </div>

            <h1 className={styles.title}>Will you be my valentine?</h1>
            <p className={styles.subText}>
              Choose wisely… the “No” button has consequences 😈
            </p>

            <div className={styles.actions}>
              <button
                className={`${styles.btn} ${styles.btnYes}`}
                style={{ fontSize: `${yesButtonSize}px` }}
                onClick={() => setYesClicked(true)}
              >
                Yes 💘
              </button>

              <button
                className={`${styles.btn} ${styles.btnNo}`}
                onClick={handleNoClick}
              >
                {noText}
              </button>
            </div>

            <p className={styles.tip}>Tip: It looks great on mobile too 📱✨</p>
          </div>
        )}
      </section>
    </main>
  );
}
