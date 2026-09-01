import React from "react";
import { mediaicons } from "../Data";

const SocialSidebarBottom = () => {
  return (
    <div className="fixed bottom-10 left-5 flex flex-col gap-4 z-50">
      {/* WhatsApp */}
      <a
        href="https://api.whatsapp.com/send/?phone=7580863557text&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transform transition duration-300 hover:scale-125"
      >
        {React.cloneElement(mediaicons.whatsapp, { className: "h-7 w-7 text-white", fill: "white", stroke: "white" })}
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com/official__anurag__sahu?igsh=ZmJ1YmFtbHVrc20z"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transform transition duration-300 hover:scale-125"
      >
        {React.cloneElement(mediaicons.instaicon, { className: "h-7 w-7 text-white", fill: "white", stroke: "white" })}
      </a>

      {/* LinkedIn */}
      <a
        href="http://www.linkedin.com/in/anurag-4176s"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transform transition duration-300 hover:scale-125"
      >
        {React.cloneElement(mediaicons.linkdinicon, { className: "h-7 w-7 text-white", fill: "white", stroke: "white" })}
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/anuragSahuOfficial"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transform transition duration-300 hover:scale-125"
      >
        {React.cloneElement(mediaicons.github, { className: "h-7 w-7 text-white", fill: "white", stroke: "white" })}
      </a>

      {/* Facebook */}
      <a
        href="https://www.facebook.com/share/14Qh5ywP8Ap/"
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full transform transition duration-300 hover:scale-125"
      >
        {React.cloneElement(mediaicons.facebookicon, { className: "h-7 w-7 text-white", fill: "white", stroke: "white" })}
      </a>

      {/* LeetCode */}
{/* LeetCode */}
<a
  href="https://takeuforward.org/profile/anurag_01_sahu"
  target="_blank"
  rel="noopener noreferrer"
  className="p-2 rounded-full transition duration-300 hover:scale-125"
>
  {React.cloneElement(mediaicons.leetcode, {
    className: "h-7 w-7 text-white",
    fill: "white",
    stroke: "white",
  })}
</a>



    </div>
  );
};

export default SocialSidebarBottom;
