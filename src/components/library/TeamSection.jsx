import React, { useState, useEffect } from 'react';
import CustomButton from '../ui/Button';
import DownloadButton from '../ui/DownloadButton';
import { fetchLibraryServices } from '../api/LibraryAPI'; // Import the API
import { useTranslation } from "react-i18next";


const ContactSection = () => {
  const [downloadUrl, setDownloadUrl] = useState(null); // State to store the download URL

  useEffect(() => {
    const fetchDownloadLink = async () => {
      try {
        const response = await fetchLibraryServices(); // Fetch data from API
        if (response && response.data) {
          setDownloadUrl(response.data); // Directly set the URL from the response
        }
      } catch (error) {
        console.error('Error fetching download link:', error);
      }
    };

    fetchDownloadLink(); // Fetch the download link when the component mounts
  }, []); // Empty dependency array to fetch once on mount

  const handleOpenInNewTab = () => {
    if (downloadUrl) {
      window.open(downloadUrl, '_blank'); // Open the URL in a new tab
    } else {
      console.log('No download link available');
    }
  };
  const { t,i18n } = useTranslation("library");
  const isRussian = i18n.language === "ru"; // Check if the language is Russian



  return (
    <div className="p-5 sm:p-[100px] flex flex-col justify-center items-center gap-5 text-center ellipsebg">
      <div className="max-w-[818px] flex flex-col justify-center items-center text-center gap-5">
        <h1 className="web-heading-section px-12">
          {t("join_team")}
        </h1>
          <p className={`body-large-30 text-[#F0F0F0B2] ${isRussian ? 'lang-ru-contact-desc' : ''}`}>
         {t("join_team_description")}
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <CustomButton>
            <div className="flex items-center justify-center gap-2">
              {t("send_resume")}
            </div>
          </CustomButton>

          {/* <DownloadButton transparent onClick={handleOpenInNewTab}>
            <div className="flex items-center justify-center gap-2">
              {t("download_library")}
            </div>
          </DownloadButton> */}
        </div>

        <h2 className="title-xl-2">{t("spontaneous_applications")}</h2>

        <p className={`body-large-30 text-[#F0F0F0B2] ${isRussian ? 'lang-ru-contact-desc' : ''}`}>
          {t("spontaneous_applications_description")}
        </p>
      </div>
    </div>
  );
};

export default ContactSection;
