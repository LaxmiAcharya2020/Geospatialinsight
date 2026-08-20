import InnerBanner from "@/components/inner-banner";
import LicensePanel from "@/components/license-panel";

export default function LicensePage() { return <main><InnerBanner eyebrow="Licence" title="Licence & download" description="Everything we publish as open data carries the same licence: Creative Commons Attribution 4.0 International. Use it commercially, adapt it, redistribute it — credit us and say if you changed it."/><section className="sec"><div className="wrap"><LicensePanel/></div></section></main>; }