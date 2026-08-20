"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dataOpen, setDataOpen] = useState(false);
  return <>
    <div className="util"><div className="wrap"><span>KATHMANDU METROPOLITAN CITY, NEPAL</span><span><a href="tel:+9779846789573">+977 9846789573</a> · <a href="tel:+9779867882278">+977 9867882278</a> · <a href="mailto:geospatialservices.gis@gmail.com">geospatialservices.gis@gmail.com</a></span></div></div>
    <header className="mast"><div className="wrap">
      <Link className="brand" href="/"><Image src="/gis-logo.png" alt="Geospatial Insight Services logo" width={63} height={88} priority /><span><b>Geospatial Insight Services</b><span>Pvt. Ltd. · Nepal</span></span></Link>
      <button className="burger" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "CLOSE" : "MENU"}</button>
      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <Link href="/#focus">Focus areas</Link><Link href="/#open-mapping">Open mapping</Link><Link href="/projects">Projects</Link>
        <div className={`drop ${dataOpen ? "open" : ""}`}><button onClick={() => setDataOpen(!dataOpen)} aria-expanded={dataOpen}>Open data <span>⌄</span></button><div className="drop-menu"><Link href="/glacial-lake-downloader"><b>Glacial lake downloader</b><span>Filter and export the Solukhumbu lake boundaries</span></Link><Link href="/license"><b>Licence &amp; download</b><span>CC BY 4.0 terms, citation and licence file</span></Link></div></div>
        <Link className="btn" href="/#contact">Start a project</Link>
      </nav>
    </div></header>
    {children}
    <footer className="foot"><div className="wrap"><div className="spectrum" style={{marginBottom:"clamp(34px,5vw,54px)"}}><i/><i/><i/><i/><i/><i/></div><div className="cols"><div><Link className="brand" href="/"><Image src="/gis-logo.png" alt="" width={63} height={88}/><span><b>Geospatial Insight Services</b><span>Pvt. Ltd. · Nepal</span></span></Link><p style={{fontSize:15,maxWidth:"36ch",marginTop:16}}>Open mapping, community research engagement and field-validated geospatial evidence — from Kathmandu, across Nepal.</p></div><div><h4>Focus areas</h4><ul><li><Link href="/#focus">Community geospatial data</Link></li><li><Link href="/#focus">Disaster-risk analysis</Link></li><li><Link href="/#focus">UAV, LiDAR &amp; GNSS survey</Link></li><li><Link href="/#focus">Urban &amp; municipal GIS</Link></li><li><Link href="/#focus">Proposals &amp; technical bids</Link></li></ul></div><div><h4>Open data</h4><ul><li><Link href="/glacial-lake-downloader">Glacial lake downloader</Link></li><li><Link href="/license">Licence &amp; download</Link></li><li><Link href="/projects">Projects</Link></li><li><Link href="/#open-mapping">Open mapping programme</Link></li></ul></div><div><h4>Contact</h4><ul className="mono" style={{fontSize:14}}><li>Kathmandu Metropolitan City, Nepal</li><li><a href="tel:+9779846789573">+977 9846789573</a></li><li><a href="mailto:geospatialservices.gis@gmail.com">geospatialservices.gis@gmail.com</a></li><li>Registration / PAN — to add</li></ul></div></div><div className="bar"><span>© 2026 GEOSPATIAL INSIGHT SERVICES PVT. LTD.</span><span>OPEN DATA UNDER CC BY 4.0 · CONTRIBUTIONS BACK TO OPENSTREETMAP</span></div></div></footer>
  </>;
}