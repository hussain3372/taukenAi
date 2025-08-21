import React from "react";
import { useTranslation } from "react-i18next";
import CustomButton from "../ui/Button";


const HeroSection = () => {
  const { t } = useTranslation("library");

  return (
    <div className="relative py-28 md:pt-[140px] px-5 sm:px-10 xl:pl-[140px] md:pb-[387px]">
      {/* Image Background */}
      <img
        src="/assets/libraryhero.svg"
        className="w-full h-full object-cover absolute top-0 left-0"
        alt="background"
      />

      {/* <div className="absolute inset-0 bg-[#00000099]"></div>  */}

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-start items-start sm:gap-5 container-class">
        <div className="max-w-[818px]">
          <h1 className="web-heading-main text-2xl md:text-4xl">
            {t("library")}
          </h1>
          <p className="text-color body-xl md:text-xl max-w-5xl py-[20px] text-sm">
            {t("library_description")}
          </p>
          <CustomButton>
            <a href="/library/browse-library">
              <div className="flex items-center justify-center gap-2">
              {t("download_library")}
              </div>
            </a>
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
