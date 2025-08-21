import React from 'react';
import { useTranslation } from "react-i18next";


const Defence = () => {
    const { t } = useTranslation("home");

    return (
        <div className="relative mx-auto px-[30px] max-w-[1220px] flex flex-col md:flex-row items-center mt-[49px] mb-[48px]">
            {/* Left Section with Bullet Points */}
            <div className="md:w-1/2 w-full mb-8 md:mb-0 text-white">
                <ul className="text-color title-xl-2 list-disc space-y-1 pl-8">        

                    <li>{t("enhanced_productivity")}</li>
                    <li>{t("real_time_insights")}</li>
                    <li>{t("sustainability_focus")}</li>
                    <li>{t("trusted_industry_leaders")}</li>
                    <li>{t("proven_safety_solutions")}</li>
                </ul>
            </div>

            {/* Right Section with Text */}
            <div className="md:w-1/2 w-full text-white flex flex-col justify-center md:pl-10">
                <div className="title-small font-semibold py-2 px-4 rounded-full mb-4 border border-color w-fit">
                    <span className="gradient-text">
                        {t("why_dfense")}
                    </span>
                </div>
                <div className='max-w-[551px]'>

                <h2 className="web-heading-card-2 tracking-[-1.2px] mb-4">{t("revolutionizing_safety_efficiency")}</h2>
                <p className="body-large-2 text-color mb-4">
                {t("dfense_technology_description")}
                </p>
                </div>
            </div>
        </div>
    );
};

export default Defence;