// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

import { EMAIL, SOCIAL_LINKS } from "../../constants";

const Footer = () => {
  const renderSocialIcons = (): React.ReactNode => {
    return Object.keys(SOCIAL_LINKS).map((el: keyof typeof SOCIAL_LINKS) => (
      <a
        href={SOCIAL_LINKS[el]}
        key={el}
        className="link hover:opacity-80 duration-300 md:px-2 px-1"
        rel="noreferrer"
        target="_blank"
      >
        <img src={`/social/${el}.svg`} alt={el} width={40} height={40} />
      </a>
    ));
  };

  const renderFooterContent = (): React.ReactNode => (
  <>
    <h1 className="font-medium text-3xl md:text-4xl text-center">
      Let&apos;s Connect
    </h1>

    <p className="text-[#426382] text-lg text-center mt-4">
      Open to new opportunities and meaningful collaboration.
    </p>

    <div className="flex flex-wrap justify-center gap-4 mt-6">
  <a
    href={`mailto:${EMAIL}`}
    className="link bg-[#115D93] text-white px-8 py-3 rounded-xl hover:opacity-80 transition duration-300"
  >
    Email Me
  </a>

  <a
    href="/Ziyi_Pei_Resume.pdf"
    download
    className="link border-2 border-[#115D93] text-[#115D93] px-8 py-3 rounded-xl hover:bg-[#F6FBFF] transition duration-300"
  >
    Download CV
  </a>

</div>
    <p className="text-[#426382] mt-3">{EMAIL}</p>

    <div className="flex mt-8">{renderSocialIcons()}</div>

    <p className="text-center text-sm mt-8">
      Original template by Ayush Singh · Customized by Ziyi Pei
    </p>
  </>
);

  const footerRef = "contact";

  return (
    <footer
      className="w-full relative select-none bg-cover flex flex-col items-stretch"
      id={footerRef}
    >
      <img
        src="/footer-curve.svg"
        alt="Footer"
        className="w-full"
        loading="lazy"
        height={290}
        role="presentation"
        width={1440}
      />
      <div className="h-full w-full">
        <div className="section-container flex-col flex h-full justify-end z-10 items-center py-12">
          {renderFooterContent()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
