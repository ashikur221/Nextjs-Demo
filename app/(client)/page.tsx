import Banner from "@/components/homeComponents/Banner";
import CallToAction from "@/components/homeComponents/CallToAction";
import Example from "@/components/homeComponents/Example";
import FAQ from "@/components/homeComponents/FAQ";
import Portfolio from "@/components/homeComponents/Portfolio";
import React from "react";

const page = () => {
  return (
    <div className="flex flex-col ">
      <Banner />
      <FAQ />
      <Example />
      <CallToAction />
    </div>
  );
};

export default page;
