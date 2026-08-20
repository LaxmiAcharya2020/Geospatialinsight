"use client";

import { useState } from "react";

const projects = [
  ["research", "Solukhumbu · Research · Open data", "Glacial lake change detection, 1992–2022", "Automated boundary extraction over Landsat and Sentinel-2 for ten monitored lakes, validated against manual digitisation."],
  ["survey", "Mugling–Narayanghat · Highway · 2025", "Road corridor inventory survey", "Thirty-five kilometres of highway captured on foot with handheld SLAM LiDAR, without lane closures."],
  ["osm", "Bagmati Province · OSM / HOT · Mapathon", "Ward-level building footprint campaign", "Remote digitisation with YouthMappers-aligned student chapters, followed by a field pass."],
  ["research", "Koshi basin · Hazard mapping · 2024", "Monsoon inundation & settlement exposure", "Flood extents traced from radar imagery across three monsoon seasons and overlaid on building footprints."],
  ["research", "Mid-hills · Susceptibility model · 2025", "Landslide susceptibility on a district road", "Slope, aspect, lithology, land cover and rainfall combined into a susceptibility surface."],
  ["urban", "Kathmandu Valley · Municipal · 2026", "UAV base map for ward-level planning", "Photogrammetric orthomosaic and surface model flown with RTK ground control."],
];

export default function ProjectsExplorer() {
  const [filter, setFilter] = useState("all");
  const [map, setMap] = useState(false);
  const visible = projects.filter(([cat]) => filter === "all" || cat === filter);
  return <>
    <div className="toolbar"><div className="chips">{[["all", "All projects"], ["research", "Disaster-risk research"], ["survey", "Field survey"], ["osm", "Open mapping"], ["urban", "Urban & municipal"]].map(([value, label]) => <button key={value} className={filter === value ? "on" : ""} onClick={() => setFilter(value)}>{label}</button>)}</div><div className="views"><button className={!map ? "on" : ""} onClick={() => setMap(false)}>▦ Grid view</button><button className={map ? "on" : ""} onClick={() => setMap(true)}>⌗ Map view</button></div></div>
    <p className="legend"><span><i style={{background:"var(--lime)"}}/>Ongoing project</span><span><i style={{background:"#B9C4BF"}}/>Completed project</span><span>{visible.length} projects</span></p>
    {map ? <div className="mapview"><div className="plot"><svg viewBox="0 0 900 520" role="img" aria-label="Schematic map of Nepal showing project locations"><path d="M15 202L53 52L180 29L350 116L561 231L704 289L874 312L879 370L815 485L593 439L487 376L328 358L116 260L64 231Z" fill="#E9EFE9" stroke="#0C3B33" strokeWidth="2"/><g fill="#7DC242" stroke="#0C3B33" strokeWidth="2"><circle cx="743" cy="312" r="9"/><circle cx="574" cy="334" r="9"/><circle cx="600" cy="362" r="9"/></g><g fill="#B9C4BF" stroke="#0C3B33" strokeWidth="2"><circle cx="482" cy="326" r="9"/><circle cx="758" cy="448" r="9"/><circle cx="392" cy="254" r="9"/></g></svg><p className="maphint">Schematic outline — not a survey boundary.</p></div><aside className="mapcard"><p className="meta">Selected project</p><h3>{visible[0]?.[2]}</h3><p>{visible[0]?.[3]}</p><a className="btn btn--sm" href="#grid">Read the project</a></aside></div> : <div className="grid g2" id="grid">{visible.map(([cat, meta, title, description]) => <article className="pj" key={title}><div className="thumb"><span className={`status ${cat === "research" || cat === "osm" ? "on" : ""}`}>{cat === "research" || cat === "osm" ? "Ongoing" : "Completed"}</span><svg viewBox="0 0 480 270"><path d="M0 150C70 120 120 190 200 168S340 118 480 148" stroke="#7DC242" strokeWidth="8" fill="none"/><circle cx="180" cy="142" r="28" fill="#0E9E86"/></svg></div><div className="body"><p className="meta">{meta}</p><h3>{title}</h3><p>{description}</p><div className="facts"><span>Method <b>Field validated</b></span><span>Output <b>GIS layer</b></span></div></div></article>)}</div>}
  </>;
}