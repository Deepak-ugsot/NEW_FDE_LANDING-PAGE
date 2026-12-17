"use client";

import { useState } from "react";

/*
 * The footer disclaimer, cut to two lines with a "Read more" toggle. The whole
 * text is always in the page; only its height changes.
 */

const text =
  "upGrad School of Technology is not a college/ university, and the AI Forward Deployed Engineer Program is offered for upskilling purposes only. All video lessons are available free of charge on the upGrad School of Technology YouTube channel; free access is limited to viewing video content and does not constitute enrolment in a course. Notes, assignments, projects, leaderboard, community access and the certificate of completion are available only to learners who subscribe to the LMS at ₹99 (inclusive of GST) for a period of three months from the date of enrolment; the subscription does not auto-renew. Projects and labs are simulated, industry-inspired exercises designed for learning purposes and do not involve deployment for any actual business or client; individual review or feedback on projects is / is not provided. The certificate of completion is issued by upGrad School of Technology on meeting the completion criteria in the LMS and is not a degree, diploma or accredited qualification. The programme does not guarantee employment, placement, interviews or salary outcomes. AMA sessions are held periodically, subject to scheduling, and may be modified or discontinued. Role descriptions and examples in this brochure are simplified, indicative and for illustration only; actual responsibilities vary by organisation. Images are for representation purposes only. YouTube is a trademark of Google LLC, and this programme is not endorsed by or affiliated with YouTube or Google. Terms and conditions apply.";

export default function Disclaimer() {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-white/10 pt-5 pb-8">
      <p
        id="footer-disclaimer"
        className={`text-[12px] leading-[1.7] text-white/40 ${open ? "" : "line-clamp-2"}`}
      >
        <span className="font-medium text-white/55">Disclaimer:</span> {text}
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="footer-disclaimer"
        onClick={() => setOpen((o) => !o)}
        className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-white/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
      >
        {open ? "Show less" : "Read more"}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
    </div>
  );
}
