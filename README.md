# Maldare Badaga PAC Co-operative Society Ltd.

For GitHub Pages, upload **[github-ready/index.html](github-ready/index.html)** directly to the root of the published branch, replacing the existing index.html. This single file includes all photos, fonts, licenses, styles, icons and scripts. Leave the CNAME file unchanged. GitHub Pages does not extract ZIP files automatically.

For local editing, open [index.html](index.html) in the project root. This version needs style.css, content.js, site.js and the complete assets folder next to it. After editing, run `node build-pages.cjs` to regenerate the single-file copy. The ZIP holds the multi-file version and must be extracted before hosting.

## Editing the site

- Update the bilingual service catalogue and homepage copy in content.js. Text pairs use English first and Kannada second.
- Update the phone, map, member figures, leadership, calculator examples and other page templates in site.js. Check the fallback phone in index.html if the number changes.
- Set colours, typography, responsive layouts and spacing in style.css. The new sunrise and farmland emblem is in assets/emblem.svg.
- Language and text size preferences stay in browser storage. Calculator values stay in memory while the dialog is open. The embedded Google Maps view and outbound links require a connection. When the browser reports that it is offline, the branch photograph replaces the map.
- This public information site has no account sign-in, application collection, payment processing or online banking integration.

## Interest rates

The supplied Kannada schedule shows rates effective 1 October 2021. The gold jewellery loan rate was updated separately to 9.90% without a specified effective date. Before publishing a newer schedule, verify it with the branch and update the bilingual date, deposit terms, general and senior rates, and loan entries in `interestRates` in `content.js`. Review the notice in `rates()` in `site.js` at the same time. Calculator defaults are separate examples.

## Financial statements

Place only PDFs approved for public release in `assets/`. Add one entry per document to `financialStatements` in `content.js`, newest first. Use this example format with the actual year, filename and titles.

```js
{year:'2025–26', file:'statement-2025-26.pdf', title:['Annual financial statements','ವಾರ್ಷಿಕ ಹಣಕಾಸು ವಿವರಗಳು']}
```

Run `node build-pages.cjs` to include the listed PDFs in the single-file release. When the list is empty, the section shows only the branch contact option.

## Checks before public release

The [society profile on Search Coorg](https://searchcoorg.com/archives/8999) supplies the history, service list, contact, management details and the three authentic society photographs. Confirm permission to republish the building and leadership photographs. No generated photography is included.

- Confirm the current president. The introductory listing names ಚೇರಂಡ ನಂದ ಸುಬ್ಬಯ್ಯ and the leadership photograph says ಸಿ.ಎ.ಸುಬ್ಬಯ್ಯ. The page follows the photograph caption and attributes the roles to the published profile. Confirm names and English spellings of other staff and the board, particularly the shared director entry.
- Confirm the phone, service area and current opening hours with the branch. The embedded map and the Google Maps link both use the supplied branch coordinates in `branchCoordinates` in `site.js`. The [India Post listing](https://indiapostgdsonline1.cept.gov.in/MasterPDF/Post_Details.pdf#page=155) lists 571253 for Maldare.
- The published membership count is for 2021–22. The share capital figures are those in the profile. Check for updated figures, the audit period, product availability, rates and terms before advertising current offers.
- The EMI calculator assumes fixed monthly payments on a reducing balance. The fixed deposit calculator assumes quarterly compounding over whole years. Both round displayed amounts to rupees. Rates are editable examples. Confirm actual rates, fees, tax treatment and compounding with the branch.
- Confirm the proposed emblem and English and Kannada copy with the society.

## Photograph credits

The [Kodagu coffee](https://commons.wikimedia.org/wiki/File:Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg) and [Balamuri farmland](https://commons.wikimedia.org/wiki/File:Areca_Paddy_Mist_Balamuri_Coorg_Feb24_A7C_09428.jpg) photographs are by Timothy A. Gonsalves, via Wikimedia Commons. The resized WebP versions retain the [CC BY-SA 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/). The photographer requests contact before commercial use. His contact information appears on both source pages. The footer links to the photo credits.
