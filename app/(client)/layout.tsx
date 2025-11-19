import ResponsiveFooter from "@/components/homeComponents/ResponsiveFooter";
import ResponsiveNavbar from "@/components/homeComponents/ResponsiveNavbar";
import React from "react";

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div>
      <ResponsiveNavbar />
      {children}
      <ResponsiveFooter />
    </div>
  );
};

export default layout;
