"use client";

import { useState } from "react";
import InterfaceIcon from "./components/ui/InterfaceIcon";

import HomeHeader from "./components/home/HomeHeader";
import AboutMenu from "./components/home/AboutMenu";
import ShopMenu from "./components/home/ShopMenu";
import ProductInfoMenu from "./components/home/ProductInfoMenu";
import ContactMenu from "./components/home/ContactMenu";
import HomeHero from "./components/home/HomeHero";
import HomeFooter from "./components/home/HomeFooter";
import PlansMenu from "./components/home/PlansMenu";

type Lang = "ka" | "en";

type Menu =
  | "about"
  | "shop"
  | "productInfo"
  | "plans"
  | "contact"
  | null;

export default function HomePage() {
  const [language, setLanguage] = useState<Lang>("ka");
  const [openMenu, setOpenMenu] = useState<Menu>(null);

  const toggleMenu = (menu: Exclude<Menu, null>) => {
    setOpenMenu((current) =>
      current === menu ? null : menu
    );
  };

  const ka = language === "ka";

  return (
    <main
      className="homePalette"
      style={{
        minHeight: "100vh",
        background: "#F7F9FC",
      }}
    >
      <HomeHeader
        language={language}
        openMenu={openMenu}
        setLanguage={setLanguage}
        toggleMenu={toggleMenu}
      />

      {openMenu && <div style={{background:"#f5f8fb",padding:"10px 24px"}}><button type="button" onClick={() => setOpenMenu(null)} style={{display:"flex",alignItems:"center",gap:8,border:0,borderRadius:8,padding:"10px 12px",background:"#fff",color:"#193c59",fontFamily:"var(--font-georgian)",fontSize:14,cursor:"pointer"}}><InterfaceIcon name="back" size={18}/>{ka ? "უკან დაბრუნება" : "Back"}</button></div>}
      {openMenu === "about" && <AboutMenu ka={ka} />}

      {openMenu === "shop" && (
        <ShopMenu ka={ka} />
      )}

      {openMenu === "productInfo" && (
        <ProductInfoMenu ka={ka} />
      )}

      {openMenu === "plans" && <PlansMenu ka={ka} />}

      {openMenu === "contact" && (
        <ContactMenu ka={ka} />
      )}

      <HomeHero ka={ka} />
      <style jsx global>{`
        .homePalette .homeHeader {background:#fff!important;border-bottom:1px solid #e2e8f0!important;}
        .homePalette .homeBrand strong,.homePalette .homeNav button,.homePalette .homeLanguages button.activeLanguage {color:#102a43!important;}
        .homePalette .homeBrand span,.homePalette .homeLanguages button {color:#52677d!important;}
        .homePalette .homeBrandLogo {background:#123b65!important;color:white!important;}
        .homePalette .homeAuth {background:#123b65!important;color:white!important;border-color:#123b65!important;}
        .homePalette .homeAuth[href="/login"] {background:white!important;color:#123b65!important;}
        .homePalette .homeHero {background:linear-gradient(160deg,#102a43,#164c78)!important;padding-top:36px!important;}
        .homePalette .heroStage {transform:none!important;min-height:340px!important;gap:36px!important;}
        .homePalette .ecosystemCircle {max-width:480px!important;width:100%!important;aspect-ratio:auto!important;min-height:240px;border:0!important;border-radius:24px!important;background:transparent!important;box-shadow:none!important;transform:none!important;text-align:left!important;padding:24px!important;}
        .homePalette .ecosystemCircle:before {display:none!important;}
        .homePalette .ecosystemCircle h1 {max-width:460px!important;font-size:clamp(30px,4vw,54px)!important;line-height:1.18!important;}
        .homePalette .ecosystemCircle h1 strong {color:#a8d9ff!important;}
        .homePalette .productShowcase {margin-top:42px!important;}
        .homePalette .productRail {grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:18px!important;overflow:visible!important;padding:4px!important;}
        .homePalette .productRail .dogProduct {min-width:0!important;width:100%!important;background:#fff!important;border-radius:20px;padding:14px;box-sizing:border-box;box-shadow:0 8px 22px #061b3326;}
        .homePalette .productRail .dogVisual {width:100%!important;max-width:none!important;border-radius:14px!important;border:0!important;box-shadow:none!important;}
        .homePalette .dogVisual img {animation:none!important;}
        .homePalette .productRail .dogCopy {color:#102a43!important;min-height:125px!important;}
        .homePalette .productRail .dogCopy h3 {color:#102a43!important;text-shadow:none!important;font-size:16px!important;}
        .homePalette .dogCopy a {background:#123b65!important;box-shadow:none!important;}
        .homePalette .dogCopy:before {background:#75b9e9!important;}
        .homePalette .productDetails summary,.homePalette .productDetailsBody {color:#102a43!important;background:#edf4fa!important;box-shadow:none!important;}
        .homePalette .productDetailsBody strong {color:#123b65!important;}
        @media(max-width:850px){.homePalette .productRail{grid-template-columns:repeat(2,minmax(0,1fr))!important;}.homePalette .ecosystemCircle{min-height:0!important;}.homePalette .heroStage{min-height:0!important;}}
        @media(max-width:380px){.homePalette .productRail{grid-template-columns:1fr!important;}}
        @media(max-width:430px){.homePalette .homeLanguages{display:flex!important;}.homePalette .homeHeaderInner{grid-template-columns:1fr!important;}.homePalette .homeActions{justify-self:start!important;flex-wrap:wrap;}}
      `}</style>
      <HomeFooter ka={ka} />
    </main>
  );
}
