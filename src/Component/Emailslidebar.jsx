import React from "react";

const EmailSidebarVertical = () => {
    return (
    <div className="p-2 fixed bottom-8 -right-28 flex flex-col ">
      {/* Email rotated vertically */}
      <a
        href="mailto:anuragsahu4176@gmail.com"
        className="text-white text-lg font-bold  tracking-widest transform rotate-90  mb-30 hover:text-white-300"
      >
     anuragsahu4176@gmail.com 
      </a>
    </div>
  );
};

export default EmailSidebarVertical;
