import React from "react";
import HeroSection from "../../components/library/HeroSection";
import Efficiency from "../../components/library/Efficiency";
import LibraryCardSection from "../../components/library/LibraryCardSection";
import TeamSection from "../../components/library/TeamSection";

const Library = () => {
  return (
    <div>
      <HeroSection />
      <Efficiency />
      <LibraryCardSection />
      <TeamSection />
    </div>
  );
};

export default Library;
