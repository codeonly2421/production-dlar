"use client";

import { useEffect, useRef, useState } from "react";

import { getFeedbackPreference } from "../actions";

import FeedbackModal from "./feedback-modal";

const FEEDBACK_SESSION_KEY = "dlar-feedback-shown";

// 30 minutes active time
const REQUIRED_ACTIVE_SECONDS = 30 * 60;

// Testing: 5 seconds active time
// const REQUIRED_ACTIVE_SECONDS = 5;

// User is considered active if they interacted within the last 60 seconds
const ACTIVE_TIMEOUT = 60 * 1000;

export default function FeedbackProvider() {
  const [open, setOpen] = useState(false);

  const activeSeconds = useRef(0);
  const lastActivity = useRef(Date.now());

  useEffect(() => {
    async function startFeedbackTimer() {
      const preference = await getFeedbackPreference();

      // User selected "Don't show this feedback request again"
      if (preference.dontShowAgain) {
        return;
      }

      // Already shown during this browser session
      if (sessionStorage.getItem(FEEDBACK_SESSION_KEY)) {
        return;
      }

      const updateActivity = () => {
        lastActivity.current = Date.now();
      };

      const events = [
        "mousemove",
        "mousedown",
        "keydown",
        "scroll",
        "touchstart",
      ] as const;

      events.forEach((event) =>
        window.addEventListener(event, updateActivity, {
          passive: true,
        }),
      );

      const interval = window.setInterval(() => {
        // Don't count if user switched tabs
        if (document.visibilityState !== "visible") {
          return;
        }

        // Don't count if user is idle
        if (Date.now() - lastActivity.current > ACTIVE_TIMEOUT) {
          return;
        }

        activeSeconds.current++;

        if (activeSeconds.current >= REQUIRED_ACTIVE_SECONDS) {
          setOpen(true);

          sessionStorage.setItem(FEEDBACK_SESSION_KEY, "true");

          window.clearInterval(interval);
        }
      }, 1000);

      return () => {
        window.clearInterval(interval);

        events.forEach((event) =>
          window.removeEventListener(event, updateActivity),
        );
      };
    }

    startFeedbackTimer();
  }, []);

  return <FeedbackModal open={open} onOpenChange={setOpen} />;
}
