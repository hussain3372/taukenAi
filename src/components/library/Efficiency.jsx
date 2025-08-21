import React from "react";
import { useTranslation } from "react-i18next";


const Efficiency = () => {
  const { t } = useTranslation("library");

  return (
    <div className="relative mx-auto px-[30px] max-w-[1220px] flex flex-col md:flex-row items-center mt-[63px] mb-[70.45px]">
      <div className="flex flex-col md:flex-row-reverse items-center w-full">
        {/* <div style={{
                        position: 'absolute',
                        right: '-13rem',
                        top: '-8rem',
                    }}>
                        <img src="/assets/ellipse.svg" alt="Ellipse" className="w-81" />
                    </div> */}
        {/* Right Section with Card */}
        <div className="w-full md:w-1/2 mb-8 md:mb-0 h-[581px] md:pl-16">
          <div className="relative rounded-xl overflow-hidden shadow-lg h-full">
            <img
              src="/assets/empower.png"
              alt="Safety Work Environment"
              className="w-[514px] h-[581px] object-cover transition-transform duration-700 ease-in-out transform hover:scale-125"
            />
          </div>
        </div>

        {/* Left Section with Text */}
        <div className="w-full md:w-1/2 text-white flex flex-col justify-center">
          <div className="title-small gradient-text font-semibold py-2 px-4 rounded-full mb-4 border border-color w-fit">
            {t("boost_workforce_efficiency")}
          </div>
          <h2 className="web-heading-card-4 text-color-2 mb-4">
            {t("why_choose_tauken_library")}
          </h2>
          {/* <p className="body-large-2 text-color mb-4">
                            With Tauken.ai™, you can easily identify areas for workforce training that will maximize your ROI. Our real-time monitoring tools equip your team with critical data on equipment location, status, and site conditions to enhance productivity across the board.
                        </p> */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h3 className="title-medium-2 text-color-2 mb-2">
                {t("trusted_expertise")}
              </h3>
              <p className="body-medium-3 text-color mb-4">
                {t("curated_content")}
              </p>
            </div>
            <div className="flex-1">
              <h3 className="title-medium-2 text-color-2 mb-4 lg:whitespace-nowrap">
                {t("comprehensive_coverage")}
              </h3>
              <p className="body-medium-3 text-color mb-4">
                {t("intro_to_advanced")}
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h3 className="title-medium-2 text-color-2 mb-2">
                {t("User-Friendly Design")}
              </h3>
              <p className="body-medium-3 text-color mb-4">
                {t("Intuitive navigation ensures you find what you need, fast.")}
              </p>
            </div>
            <div className="flex-1">
              <div className='max-w-[301px]'>
                <h3 className="title-medium-2 text-color-2 mb-4 lg:whitespace-nowrap">
                  {t("user_friendly_design")}
                </h3>
              </div>
              <div className='max-w-[254px]'>

                <p className="body-medium-3 text-color mb-4">
                  {t("increase_productivity")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Efficiency;
