# Geospatial Insight Services

Geospatial Insight Services Pvt. Ltd. is a Next.js website for a Kathmandu-based geospatial research and surveying company in Nepal. The site presents field-validated geospatial services, open mapping work, selected projects, and open datasets.

## Website

The site is available locally at:

```text
http://localhost:3000
```

The homepage introduces the company and its core work:

- Community geospatial data and OpenStreetMap contribution
- Disaster-risk research, including GLOF, flood, landslide, and drought analysis
- UAV, LiDAR, SLAM, and GNSS field surveys
- Urban and municipal GIS
- Technical proposals and bid support
- Community research engagement with OpenStreetMap, HOT, YouthMappers, and related partners

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Company homepage, focus areas, open mapping programme, project previews, open-data links, and contact CTA |
| `/projects` | Filterable project portfolio with grid and schematic map views |
| `/glacial-lake-downloader` | Interactive Solukhumbu glacial lake dataset browser and exporter |
| `/license` | CC BY 4.0 terms, attribution guidance, citation, and licence download |

## Glacial Lake Dataset

The downloader presents ten monitored lakes in Solukhumbu across three epochs:

- 1992
- 2015
- 2022

Available filters include lake type, elevation band, and growth since 1992. Selected records can be exported as GeoJSON or CSV. The dataset metadata identifies EPSG:32645 and CC BY 4.0 licensing.

The values currently displayed in the downloader are marked as sample values and should be replaced with the published table before production release.

## Technology

- Next.js 16 with the App Router
- React 19
- TypeScript
- CSS with the site-specific visual system and responsive layouts
- Sora, Karla, and Space Mono typography
- Client Components for project filtering, dataset filtering/export, mobile navigation, and licence actions

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Commands

```bash
npm run lint    # Run ESLint
npm run build   # Create a production build
npm run start   # Start the production server
```

## Project Structure

```text
app/
	page.tsx                         Homepage
	projects/page.tsx                Project portfolio route
	glacial-lake-downloader/page.tsx Dataset downloader route
	license/page.tsx                 Licence route
	layout.tsx                       Root metadata and shared site shell
	globals.css                      Site-wide styles
components/
	site-chrome.tsx                  Header, navigation, and footer
	inner-banner.tsx                 Shared inner-page banner
	projects-explorer.tsx            Project filters and map view
	downloader.tsx                   Lake filters and export controls
	license-panel.tsx                Licence download and citation actions
lib/data.ts                        Glacial lake dataset model and values
public/gis-logo.png                Company logo
```

## Contact Details Shown on the Website

- Kathmandu Metropolitan City, Nepal
- `+977 9846789573`
- `+977 9867882278`
- `geospatialservices.gis@gmail.com`
