import React from "react";
import WhatsAppButton from "@/components/common/WhatsAppButton";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <WhatsAppButton />
    </>
  );
};

export default Wrapper;
