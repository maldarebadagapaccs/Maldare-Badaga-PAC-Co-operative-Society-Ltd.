// Each text pair contains the English and Kannada versions, in that order.
const names = {
  home: ['Home','ಮುಖಪುಟ'],
  about: ['About Us','ನಮ್ಮ ಬಗ್ಗೆ'],
  loans: ['Loans','ಸಾಲಗಳು'],
  deposits: ['Deposits','ಠೇವಣಿಗಳು'],
  services: ['Services','ಸೇವೆಗಳು'],
  contact: ['Contact Us','ಸಂಪರ್ಕಿಸಿ'],
  farm: ['Farm Services','ಕೃಷಿ ಸೇವೆಗಳು'],
  emi: ['EMI Calculator','ಇಎಂಐ ಲೆಕ್ಕಾಚಾರ'],
  fd: ['FD Calculator','ಠೇವಣಿ ಲೆಕ್ಕಾಚಾರ'],
  member: ['Membership','ಸದಸ್ಯತ್ವ'],
  visit: ['Branch Locator','ಶಾಖೆಯ ಸ್ಥಳ'],
  team: ['Board & Staff','ಮಂಡಳಿ ಹಾಗೂ ಸಿಬ್ಬಂದಿ'],
  staff: ['Branch staff','ಶಾಖೆಯ ಸಿಬ್ಬಂದಿ'],
  statements: ['Financial Statements','ಹಣಕಾಸು ವಿವರಗಳು'],
  rates: ['Interest Rates','ಬಡ್ಡಿದರಗಳು'],
  society: ['Maldare Badaga','ಮಾಲ್ದಾರೆ ಬಾಡಗ'],
  sub: ['PAC Co-operative Society Ltd.','ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘ ನಿಯಮಿತ'],
  full: ['Maldare Badaga Primary Agricultural Credit Co-operative Society Ltd.','ಮಾಲ್ದಾರೆ ಬಾಡಗ ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘ ನಿಯಮಿತ'],
  place: ['Maldare, Kodagu','ಮಾಲ್ದಾರೆ, ಕೊಡಗು'],
  credits: ['Photo credits','ಚಿತ್ರಗಳ ಕೃಪೆ'],
  call: ['Call the branch','ಶಾಖೆಗೆ ಕರೆ ಮಾಡಿ'],
  search: ['Search','ಹುಡುಕಿ']
};
const branchStaff = [
  {photo:'staff-3.jpg', name:['Priya C. T.','ಪ್ರಿಯ ಸಿ. ಟಿ.'], role:['Accountant','ಲೆಕ್ಕಿಗರು']},
  {photo:'staff-2.jpg', name:['Nikhitha K. S.','ನಿಖಿತ ಕೆ. ಎಸ್.'], role:['Clerk','ಗುಮಾಸ್ತರು']},
  {photo:'staff-1.jpg', name:['G. C. Gagan','ಜಿ. ಸಿ. ಗಗನ್'], role:['Attender','ಪರಿಚಾರಕರು']}
];

// Kannada rate sheet with a separate correction to the gold jewellery loan rate.
const interestRates = {
  effective: ['1 October 2021','1 ಅಕ್ಟೋಬರ್ 2021'],
  // Upper limit in days, general rate, senior citizen rate.
  deposits: [
    [45, 4.50, 5.00],
    [90, 5.00, 5.50],
    [180, 6.00, 6.50],
    [365, 7.50, 8.00]
  ],
  loans: [
    ['KCC loan','ಕೆಸಿಸಿ ಸಾಲ',0],
    ['Medium-term loan','ಮಧ್ಯಮಾವಧಿ ಸಾಲ',3],
    ['Surety loan','ಜಾಮೀನು ಸಾಲ',11],
    ['Document loan','ದಾಖಲಾತಿ ಸಾಲ',11],
    ['Pledge loan','ಈಡು ಸಾಲ',11],
    ['Gold jewellery loan','ಚಿನ್ನಾಭರಣ ಸಾಲ',9.90],
    ['Self-help group loan','ಸ್ವಸಹಾಯ ಸಂಘದ ಸಾಲ',11],
    ['JLG loan','ಜೆಎಲ್‌ಜಿ ಸಾಲ',11],
    ['Pigmy overdraft','ಪಿಗ್ಮಿ ಓವರ್‌ಡ್ರಾಫ್ಟ್',13],
    ['Loan against deposit','ಠೇವಣಿ ಆಧಾರಿತ ಸಾಲ',['Deposit rate + 2 percentage points','ಠೇವಣಿ ಬಡ್ಡಿದರ + 2%']]
  ]
};

// List approved public PDFs from assets/ here, newest first.
// Each entry has a year, a file name and a title pair [English, Kannada].
const financialStatements = [];
if(typeof module!=='undefined' && module.exports) module.exports={financialStatements};

// The branch board gives no dates for its first four entries or end date for the last.
// Keep the roll separate from the nine photos supplied for the gallery.
const presidents = {
  madappa: ['C. N. Madappa','ಸಿ. ಎನ್. ಮಾದಪ್ಪ'],
  achaiah: ['M. B. Achaiah','ಎಂ. ಬಿ. ಅಚ್ಚಯ್ಯ'],
  somanna: ['P. M. Somanna','ಪಿ. ಎಂ. ಸೋಮಣ್ಣ'],
  'mk-subbaiah': ['M. K. Subbaiah','ಎಂ. ಕೆ. ಸುಬ್ಬಯ್ಯ'],
  nanjappa: ['M. M. Nanjappa','ಎಂ. ಎಂ. ನಂಜಪ್ಪ'],
  manjunath: ['M. S. Manjunath','ಎಂ. ಎಸ್. ಮಂಜುನಾಥ'],
  kaverappa: ['M. T. Kaverappa','ಎಂ. ಟಿ. ಕಾವೇರಪ್ಪ'],
  ayyappa: ['N. S. Ayyappa','ಎನ್. ಎಸ್. ಅಯ್ಯಪ್ಪ'],
  subbaiah: ['C. A. Subbaiah','ಸಿ. ಎ. ಸುಬ್ಬಯ್ಯ'],
  ganesh: ['T. N. Ganesh','ಟಿ. ಎನ್. ಗಣೇಶ್']
};
const presidentPhotos = ['madappa','somanna','mk-subbaiah','nanjappa','manjunath','kaverappa','ayyappa','ganesh','subbaiah'];
const presidentTerms = [
  ['madappa'],['achaiah'],['somanna'],['mk-subbaiah'],
  ['achaiah',1977,1978],['nanjappa',1978,1980],['manjunath',1981,1983],
  ['kaverappa',1983,1986],['ayyappa',1987,1991],['subbaiah',1991,1996],
  ['ganesh',1996,1999],['subbaiah',1999]
];
const slides = [
  {
    image:'maldare.jpg',
    tag:['Kodagu · Established 1976','ಕೊಡಗು · ಸ್ಥಾಪನೆ 1976'],
    first:['Maldare Badaga','ಮಾಲ್ದಾರೆ ಬಾಡಗ'],
    second:['Co-operative Society','ಸಹಕಾರ ಸಂಘ'],
    body:['Members can apply for agricultural and gold loans or choose a savings or fixed deposit.','ಸದಸ್ಯರಿಗೆ ಕೃಷಿ ಸಾಲ, ಚಿನ್ನಾಭರಣ ಸಾಲ ಮತ್ತು ಠೇವಣಿ ಸೌಲಭ್ಯಗಳು ಲಭ್ಯ.'],
    links:[['loans','Explore Loans','ಸಾಲಗಳ ವಿವರ'],['deposits','View Deposits','ಠೇವಣಿಗಳ ವಿವರ']]
  },
  {
    image:'coffee.webp',
    tag:['Agricultural services','ಕೃಷಿ ಸೇವೆಗಳು'],
    first:['From planting','ಬಿತ್ತನೆಯಿಂದ'],
    second:['to harvest.','ಕೊಯ್ಲಿನವರೆಗೆ.'],
    body:['Get seeds and fertilisers for your farm. Ask the branch about storage for coffee and black pepper.','ಬಿತ್ತನೆ ಬೀಜ ಮತ್ತು ಗೊಬ್ಬರ ಇಲ್ಲಿ ಲಭ್ಯ. ಕಾಫಿ ಮತ್ತು ಕರಿಮೆಣಸು ಸಂಗ್ರಹಣೆಯ ಬಗ್ಗೆ ಶಾಖೆಯಲ್ಲಿ ವಿಚಾರಿಸಿ.'],
    links:[['farm','Farm Services','ಕೃಷಿ ಸೇವೆಗಳು'],['loans','Explore Loans','ಸಾಲಗಳ ವಿವರ']]
  },
  {
    image:'hills.webp',
    tag:['Savings & deposits','ಉಳಿತಾಯ ಮತ್ತು ಠೇವಣಿ'],
    first:['Small savings.','ಸಣ್ಣ ಉಳಿತಾಯ.'],
    second:['Bigger plans.','ದೊಡ್ಡ ಕನಸುಗಳು.'],
    body:['Set aside a little each day with Nitya Nidhi or explore a fixed deposit for a future expense.','ನಿತ್ಯ ನಿಧಿಯೊಂದಿಗೆ ಪ್ರತಿದಿನ ಸ್ವಲ್ಪ ಹಣ ಉಳಿಸಿ ಅಥವಾ ಭವಿಷ್ಯದ ವೆಚ್ಚಗಳಿಗಾಗಿ ನಿರಖು ಠೇವಣಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.'],
    links:[['deposits','View Deposits','ಠೇವಣಿಗಳ ವಿವರ'],['fd','FD Calculator','ಠೇವಣಿ ಲೆಕ್ಕಾಚಾರ']]
  }
];
const quickLinks = [
  ['emi','Calculator'], ['fd','ChartNoAxesCombined'],
  ['member','UsersRound'], ['visit','MapPin']
];
// Icon, bilingual product title, bilingual detail, optional search terms.
const catalogue = {
  loans: [
    ['Sprout','Agricultural Loans','ಕೃಷಿ ಸಾಲ','Short and medium-term credit for crop production. Tell the branch which crop you grow, the costs you expect and when you plan to harvest.','ಬೆಳೆ ಉತ್ಪಾದನೆಗೆ ಅಲ್ಪಾವಧಿ ಮತ್ತು ಮಧ್ಯಮಾವಧಿ ಸಾಲ. ನೀವು ಬೆಳೆಯುವ ಬೆಳೆ, ನಿರೀಕ್ಷಿತ ವೆಚ್ಚ ಮತ್ತು ಕೊಯ್ಲಿನ ಸಮಯವನ್ನು ಶಾಖೆಗೆ ತಿಳಿಸಿ.'],
    ['Gem','Gold Loans','ಚಿನ್ನಾಭರಣ ಸಾಲ','Use gold jewellery as security for a loan. Ask the branch about valuation, safekeeping and how to collect your jewellery after repayment.','ಚಿನ್ನಾಭರಣವನ್ನು ಈಡಾಗಿಟ್ಟು ಸಾಲ ಪಡೆಯಬಹುದು. ಮೌಲ್ಯಮಾಪನ, ಸುರಕ್ಷಿತ ಸಂಗ್ರಹ ಮತ್ತು ಸಾಲ ತೀರಿಸಿದ ನಂತರ ಆಭರಣ ಹಿಂಪಡೆಯುವ ಕ್ರಮವನ್ನು ವಿಚಾರಿಸಿ.'],
    ['Car','Vehicle Loans','ವಾಹನ ಸಾಲ','Planning to buy a vehicle? Discuss the model and price with the branch to check which vehicles qualify and how much you would need to contribute.','ವಾಹನ ಖರೀದಿಸುವ ಯೋಜನೆಯಿದೆಯೇ? ವಾಹನದ ಮಾದರಿ ಮತ್ತು ಬೆಲೆಯನ್ನು ತಿಳಿಸಿ, ಅರ್ಹತೆ ಹಾಗೂ ನೀವು ಭರಿಸಬೇಕಾದ ಮೊತ್ತದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.'],
    ['UsersRound','Self-help Group Loans','ಸ್ವಸಹಾಯ ಗುಂಪಿನ ಸಾಲ','Self-help groups, including Stree Shakti groups, can discuss a shared borrowing need. Ask which meeting records and savings details the group should bring.','ಸ್ತ್ರೀಶಕ್ತಿ ಸೇರಿದಂತೆ ಸ್ವಸಹಾಯ ಗುಂಪುಗಳು ತಮ್ಮ ಸಾಲದ ಅಗತ್ಯವನ್ನು ಚರ್ಚಿಸಬಹುದು. ಗುಂಪಿನ ಸಭೆಯ ದಾಖಲೆಗಳು ಹಾಗೂ ಉಳಿತಾಯದ ಯಾವ ವಿವರಗಳು ಬೇಕೆಂದು ವಿಚಾರಿಸಿ.'],
    ['Leaf','Black Pepper Pledge Loans','ಕರಿಮೆಣಸು ಈಡು ಸಾಲ','Ask about borrowing against harvested black pepper. Check how the produce is valued, stored and released before pledging your crop.','ಕೊಯ್ಲು ಮಾಡಿದ ಕರಿಮೆಣಸನ್ನು ಈಡಾಗಿಟ್ಟು ಸಾಲ ಪಡೆಯುವ ಕುರಿತು ವಿಚಾರಿಸಿ. ಈಡು ಇಡುವ ಮೊದಲು ಮೌಲ್ಯಮಾಪನ, ಸಂಗ್ರಹ ಮತ್ತು ಬಿಡುಗಡೆ ಕ್ರಮವನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ.'],
    ['Tractor','Fertiliser Loans','ಗೊಬ್ಬರ ಸಾಲ','For fertiliser purchases during the growing season. Share your crop, acreage and purchase plan when enquiring at the branch.','ಬೆಳೆ ಅವಧಿಯಲ್ಲಿ ಗೊಬ್ಬರ ಖರೀದಿಸಲು ನೆರವಾಗುವ ಸಾಲ. ಶಾಖೆಯಲ್ಲಿ ವಿಚಾರಿಸುವಾಗ ಬೆಳೆ, ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಖರೀದಿಯ ಯೋಜನೆಯನ್ನು ತಿಳಿಸಿ.'],
    ['House','Household Loans','ಗೃಹ ಬಳಕೆ ಸಾಲ','Discuss the household purchase you have in mind and ask about eligible expenses and repayment options.','ಮನೆ ಬಳಕೆಗೆ ಖರೀದಿಸಬೇಕಾದ ವಸ್ತುಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ. ಯಾವ ವೆಚ್ಚಕ್ಕೆ ಸಾಲ ಸಿಗುತ್ತದೆ ಮತ್ತು ಮರುಪಾವತಿ ಹೇಗೆ ಎಂಬುದನ್ನು ವಿಚಾರಿಸಿ.'],
    ['Sun','Solar Loans','ಸೌರಶಕ್ತಿ ಸಾಲ','Planning a solar installation? Ask the society which equipment and installation costs it can finance and whether a supplier quote is needed.','ಸೌರ ವಿದ್ಯುತ್ ವ್ಯವಸ್ಥೆ ಅಳವಡಿಸಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಾ? ಯಾವ ಉಪಕರಣ ಮತ್ತು ಅಳವಡಿಕೆ ವೆಚ್ಚಕ್ಕೆ ಸಾಲ ಲಭ್ಯ ಹಾಗೂ ದರಪಟ್ಟಿ ಬೇಕೇ ಎಂದು ವಿಚಾರಿಸಿ.'],
    ['Landmark','Loans Against Deposits','ಠೇವಣಿ ಈಡು ಸಾಲ','Ask whether your deposit can serve as security, how much you can borrow against it and what happens when it matures.','ನಿಮ್ಮ ಠೇವಣಿಯನ್ನು ಈಡಾಗಿ ಬಳಸಬಹುದೇ, ಎಷ್ಟು ಸಾಲ ಸಿಗಬಹುದು ಮತ್ತು ಠೇವಣಿ ಅವಧಿ ಮುಗಿದಾಗ ಅನುಸರಿಸುವ ಕ್ರಮವೇನು ಎಂದು ವಿಚಾರಿಸಿ.'],
    ['Handshake','Joint Liability Group Loans','ಜಂಟಿ ಹೊಣೆಗಾರಿಕೆ ಗುಂಪಿನ ಸಾಲ','Members of a joint liability group can enquire together. Check the group requirements and each member’s repayment obligations.','ಜಂಟಿ ಹೊಣೆಗಾರಿಕೆ ಗುಂಪಿನ ಸದಸ್ಯರು ಒಟ್ಟಾಗಿ ವಿಚಾರಿಸಬಹುದು. ಗುಂಪಿನ ಅರ್ಹತೆ ಮತ್ತು ಪ್ರತಿ ಸದಸ್ಯರ ಮರುಪಾವತಿ ಹೊಣೆಗಾರಿಕೆಯ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ.'],
    ['FileText','Loans Against Documents','ದಾಖಲಾತಿ ಈಡು ಸಾಲ','The society offers credit against eligible documents. Check which documents are accepted and the terms of their release.','ಅರ್ಹ ದಾಖಲೆಗಳನ್ನು ಈಡಾಗಿಟ್ಟು ಸಾಲ ಪಡೆಯಬಹುದು. ಸ್ವೀಕರಿಸುವ ದಾಖಲೆಗಳು ಮತ್ತು ಅವುಗಳನ್ನು ಹಿಂಪಡೆಯುವ ಷರತ್ತುಗಳನ್ನು ವಿಚಾರಿಸಿ.'],
    ['UserRoundCheck','Surety Loans','ಜಾಮೀನು ಸಾಲ','Ask about borrowing with a guarantor. Both the borrower and guarantor can discuss their responsibilities with the branch before applying.','ಜಾಮೀನುದಾರರ ನೆರವಿನಿಂದ ಸಾಲ ಪಡೆಯುವ ಕುರಿತು ವಿಚಾರಿಸಿ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಸಾಲಗಾರರು ಮತ್ತು ಜಾಮೀನುದಾರರು ತಮ್ಮ ಹೊಣೆಗಾರಿಕೆಗಳ ಬಗ್ಗೆ ಶಾಖೆಯಲ್ಲಿ ಚರ್ಚಿಸಬಹುದು.']
  ],
  deposits: [
    ['PiggyBank','Savings & Thrift Deposits','ಸಂಚಯ, ಖಾತ್ರಿ ಮತ್ತು ಮಿತವ್ಯಯ ಠೇವಣಿ','Put money aside regularly. Ask about Sanchaya, Khatri and thrift options, including how often you can deposit or withdraw funds.','ನಿಯಮಿತವಾಗಿ ಹಣ ಉಳಿಸಿ. ಸಂಚಯ, ಖಾತ್ರಿ ಮತ್ತು ಮಿತವ್ಯಯ ಠೇವಣಿಗಳಲ್ಲಿ ಹಣ ಜಮೆ ಮಾಡುವ ಹಾಗೂ ಹಿಂಪಡೆಯುವ ನಿಯಮಗಳನ್ನು ವಿಚಾರಿಸಿ.'],
    ['Coins','Nitya Nidhi','ನಿತ್ಯ ನಿಧಿ ಠೇವಣಿ','A daily savings option for members who prefer to set aside smaller amounts. Ask about collection in your village and how payments are recorded.','ಪ್ರತಿದಿನ ಸಣ್ಣ ಮೊತ್ತವನ್ನು ಉಳಿಸಲು ಬಯಸುವ ಸದಸ್ಯರಿಗೆ ಈ ಯೋಜನೆ. ನಿಮ್ಮ ಗ್ರಾಮದಲ್ಲಿ ಹಣ ಸಂಗ್ರಹಿಸುವ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಜಮೆಯ ದಾಖಲೆಯ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.'],
    ['Landmark','Fixed Deposits','ನಿರಖು ಠೇವಣಿ','Deposit a lump sum for an agreed period. Check the current rate, interest payment schedule, maturity date and early withdrawal terms with the branch.','ನಿಗದಿತ ಅವಧಿಗೆ ಒಟ್ಟಾಗಿ ಹಣ ಜಮೆ ಮಾಡಿ. ಪ್ರಸ್ತುತ ಬಡ್ಡಿದರ, ಬಡ್ಡಿ ಪಾವತಿ ಕ್ರಮ, ಮುಕ್ತಾಯದ ದಿನಾಂಕ ಮತ್ತು ಅವಧಿಗೆ ಮುನ್ನ ಹಣ ಹಿಂಪಡೆಯುವ ಷರತ್ತುಗಳನ್ನು ಶಾಖೆಯಲ್ಲಿ ವಿಚಾರಿಸಿ.']
  ],
  farm: [
    ['Wheat','Seeds & Fertilisers','ಬೀಜ ಮತ್ತು ಗೊಬ್ಬರ','Members can enquire about sowing seeds, manure and chemical fertilisers. Call with the crop name and quantity to check stock before travelling.','ಸದಸ್ಯರಿಗೆ ಬಿತ್ತನೆ ಬೀಜ, ಸಾವಯವ ಮತ್ತು ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ದೊರೆಯುತ್ತದೆ. ಬರುವ ಮೊದಲು ಬೆಳೆಯ ಹೆಸರು ಮತ್ತು ಬೇಕಾದ ಪ್ರಮಾಣ ತಿಳಿಸಿ ದಾಸ್ತಾನು ವಿಚಾರಿಸಿ.'],
    ['Warehouse','Agricultural Storage','ಕೃಷಿ ಉತ್ಪನ್ನಗಳ ಸಂಗ್ರಹಣೆ','Members can store coffee and black pepper at the society. Before bringing your produce, call the Maldare branch to check available space, storage charges and how long you can store it.','ಸದಸ್ಯರು ಸಂಘದ ಗೋದಾಮಿನಲ್ಲಿ ಕಾಫಿ ಮತ್ತು ಕರಿಮೆಣಸು ಸಂಗ್ರಹಿಸಬಹುದು. ಉತ್ಪನ್ನಗಳನ್ನು ತರುವ ಮೊದಲು ಸ್ಥಳಾವಕಾಶ, ಸಂಗ್ರಹಣಾ ಶುಲ್ಕ ಮತ್ತು ಅವಧಿಯ ಬಗ್ಗೆ ಮಾಲ್ದಾರೆ ಶಾಖೆಗೆ ಕರೆ ಮಾಡಿ ವಿಚಾರಿಸಿ.','coffee black pepper farm warehouse godown ಕಾಫಿ ಕರಿಮೆಣಸು ಮೆಣಸು ಗೋದಾಮು'],
    ['BookOpen','Farmer Guidance','ರೈತರಿಗೆ ಮಾರ್ಗದರ್ಶನ','The society helps members learn modern cultivation practices. Ask the branch about guidance for your crop and upcoming opportunities to learn.','ಆಧುನಿಕ ಕೃಷಿ ವಿಧಾನಗಳನ್ನು ಕಲಿಯಲು ಸಂಘವು ಸದಸ್ಯರಿಗೆ ನೆರವಾಗುತ್ತದೆ. ನಿಮ್ಮ ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ತರಬೇತಿ ಅವಕಾಶಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.']
  ]
};
const villages = ['Maldare, Kodagu Srirangapatna, Badaga Banangala, Karadigodu, Chennangi and Gudlur','ಮಾಲ್ದಾರೆ, ಕೊಡಗು ಶ್ರೀರಂಗಪಟ್ಟಣ, ಬಾಡಗ ಬಾಣಂಗಾಲ, ಕರಡಿಗೋಡು, ಚೆನ್ನಂಗಿ ಮತ್ತು ಗುಡ್ಲೂರು'];
