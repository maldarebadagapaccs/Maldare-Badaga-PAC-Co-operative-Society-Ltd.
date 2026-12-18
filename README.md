# Maldare Badaga PAC Co-operative Society Ltd.

For GitHub Pages, upload **[github-ready/index.html](github-ready/index.html)** directly to the root of the published branch, replacing the existing index.html. This single file includes all photos, fonts, licenses, styles, icons and scripts. Leave the CNAME file unchanged. GitHub Pages does not extract ZIP files automatically.

For local editing, open [index.html](index.html) in the project root. This version needs financial-statements.html, hospitals.html, event-gallery.html, documents.html, style.css, content.js, site.js and the complete assets folder next to it. After editing, run `node build-pages.cjs` to regenerate the single-file copy. The ZIP holds the multi-file version and must be extracted before hosting.

## Editing the site

- Update the bilingual service catalogue and homepage copy in content.js. Text pairs use English first and Kannada second.
- Update the phone, map, member figures, leadership, calculator examples and other page templates in site.js. Check the fallback phone in index.html if the number changes.
- Set colours, typography, responsive layouts and spacing in style.css. The new sunrise and farmland emblem is in assets/emblem.svg.
- Language and text size preferences stay in browser storage. Calculator values stay in memory while the dialog is open. The embedded Google Maps view and outbound links require a connection. When the browser reports that it is offline, the branch photograph replaces the map.
- This public information site has no account sign-in, application collection, payment processing or online banking integration.

## Staff and event photos

The staff gallery and the Board & Staff list share the `branchStaff` entries in `content.js`. The separate [Event Gallery](event-gallery.html) shows the original `assets/board-meeting.mp4` with a preview frame in `assets/board-meeting.jpg`. The `eventRows` entries hold two or three photos each with bilingual captions and their original dimensions. The portable file uses `?page=events` and embeds the video.

## Interest rates

The website owner confirmed the displayed rates including 9.90% for gold jewellery loans. Update the deposit and loan entries in `interestRates` in `content.js` when the schedule changes. Calculator defaults are separate examples.

## Documents and licences

[Documents & Licences](documents.html) links to the original GST and society registration PDFs. The bilingual `certificates` entries in `content.js` supply their filenames, titles and page counts. The portable site uses `?page=documents`. Check the GST annexures for personal details before publishing.

## Financial statements

Update the six-year financial summary in `annualFigures` in `content.js`. The financial year ends in the year shown on the supplied spreadsheet. All three columns are in ₹ crore. The 2025–26 summary and report show different profit amounts. Review the bilingual note in `annualTable` when either source changes.

The dedicated [financial statements page](financial-statements.html) lists all 14 amounts in the two columns of the original PDF and notes the missing fertiliser amount on page two. The owner confirmed 2025–26 as the reporting period. The supplied document has no printed totals, and the two columns of amounts do not sum to the same figure. Verify the complete statement with the society before release.

For future reports, add the PDF to `assets/` and a new entry to `financialStatements` in `content.js` with the year, file, bilingual tables and any accompanying note. Rebuild the portable version with `node build-pages.cjs`. The portable file uses `?page=statements` to load the separate report page and embeds the original PDF.

## Yashaswini Hospitals

[Yashaswini Hospitals](hospitals.html) uses the `hospitalDirectory` entry in `content.js`. Check the creation date, page count and Kodagu page number whenever the PDF changes. The portable file uses `?page=hospitals`.

## Checks before public release

Confirm permission to republish the building and leadership photographs. No generated photography is included.

- Confirm the current president. The introductory listing names ಚೇರಂಡ ನಂದ ಸುಬ್ಬಯ್ಯ and the leadership photograph says ಸಿ.ಎ.ಸುಬ್ಬಯ್ಯ. The page follows the photograph caption. The owner confirmed that T. R. Sumitha and C. N. Malathi are separate directors. Edit the bilingual names and titles in the directors list in content.js. Staff names remain untitled.
- Confirm the phone, service area and current opening hours with the branch. The embedded map and the Google Maps link both use the supplied branch coordinates in `branchCoordinates` in `site.js`. The [India Post listing](https://indiapostgdsonline1.cept.gov.in/MasterPDF/Post_Details.pdf#page=155) lists 571253 for Maldare.
- The published membership count is for 2021–22. The share capital figures are those in the profile. Check for updated figures, the audit period, product availability, rates and terms before advertising current offers.
- The EMI calculator assumes fixed monthly payments on a reducing balance. The fixed deposit calculator assumes quarterly compounding over whole years. Both round displayed amounts to rupees. Rates are editable examples. Confirm actual rates, fees, tax treatment and compounding with the branch.
- Confirm the proposed emblem and English and Kannada copy with the society.

## Photograph credits

The [Kodagu coffee](https://commons.wikimedia.org/wiki/File:Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg) and [Balamuri farmland](https://commons.wikimedia.org/wiki/File:Areca_Paddy_Mist_Balamuri_Coorg_Feb24_A7C_09428.jpg) photographs are by Timothy A. Gonsalves, via Wikimedia Commons. The resized WebP versions retain the [CC BY-SA 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/). The photographer requests contact before commercial use. His contact information appears on both source pages. These two archive images are unused and excluded from the portable build and ZIP.
