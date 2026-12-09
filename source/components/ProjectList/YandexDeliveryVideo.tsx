"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import styles from "./ProjectList.module.css";

export function YandexDeliveryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const endedRef = useRef(false);

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;
    endedRef.current = false;
    video.currentTime = 0;
    void video.play().catch(() => {});
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const syncPlayback = () => {
      if (visible && !motionPreference.matches && !endedRef.current) void video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      syncPlayback();
    }, { threshold: 0.5 });
    observer.observe(video);
    motionPreference.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <div className={styles.deliveryRow}>
      <button className={`${styles.deliveryCard} ${styles.deliveryVideoCard}`} type="button" onClick={replay} aria-label="Replay the Yandex Market delivery model animation">
        <video ref={videoRef} className={styles.deliveryVideo} src="/homepage/yandex/delivery-model.mp4" poster="/homepage/yandex/delivery-model-poster.jpg" muted playsInline preload="metadata" aria-hidden="true" onEnded={() => { endedRef.current = true; videoRef.current?.pause(); }} />
      </button>
      <div className={`${styles.deliveryCard} ${styles.deliveryTextCard}`}>
        <Image className={styles.deliveryIcon} src="/homepage/yandex/delivery-icon.svg" alt="" width={48} height={50} />
        <div className={styles.deliveryCopy}>
          <p>Legacy tariffs made delivery inconsistent</p>
          <p>With a product manager, I proposed and built one model with clear rules for express, on-demand and standard delivery</p>
        </div>
      </div>
    </div>
  );
}
