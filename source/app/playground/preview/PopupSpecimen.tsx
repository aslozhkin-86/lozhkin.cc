"use client";

import Image from "next/image";
import { useState } from "react";

import actionStyles from "@/components/ProjectAction/ProjectAction.module.css";
import { Popup } from "@/components/Popup";

/** Opens the real v4 Popup so its rise, settle and late content fade can be checked (Escape or Close to dismiss). */
export function PopupSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={actionStyles.action} style={{ border: 0, cursor: "pointer" }} onClick={() => setOpen(true)}>Open popup</button>
      <Popup id="playground-popup" title="Birmarket" label="Popup specimen" open={open} onClose={() => setOpen(false)}>
        <Image src="/homepage/birmarket/old-logo-wordmark.jpg" width={447} height={447} alt="Original pink Birmarket wordmark" sizes="447px" style={{ display: "block", width: "min(447px, 100%)", height: "auto" }} />
      </Popup>
    </>
  );
}
