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
  faq: ['Common Questions','ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು'],
  team: ['Board & Staff','ಮಂಡಳಿ ಹಾಗೂ ಸಿಬ್ಬಂದಿ'],
  society: ['Maldare Badaga','ಮಾಲ್ದಾರೆ ಬಾಡಗ'],
  sub: ['PAC Co-operative Society Ltd.','ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘ ನಿಯಮಿತ'],
  full: ['Maldare Badaga Primary Agricultural Credit Co-operative Society Ltd.','ಮಾಲ್ದಾರೆ ಬಾಡಗ ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘ ನಿಯಮಿತ'],
  place: ['Maldare, Kodagu','ಮಾಲ್ದಾರೆ, ಕೊಡಗು'],
  credits: ['Photo credits','ಚಿತ್ರಗಳ ಕೃಪೆ'],
  call: ['Call the branch','ಶಾಖೆಗೆ ಕರೆ ಮಾಡಿ'],
  search: ['Search','ಹುಡುಕಿ']
};
const slides = [
  {
    image:'maldare.jpg',
    tag:['Serving Kodagu since 1976','1976ರಿಂದ ಕೊಡಗಿನ ಸೇವೆಯಲ್ಲಿ'],
    first:['Rooted in Kodagu.','ಕೊಡಗಿನಲ್ಲಿ ನಮ್ಮ ಬೇರು.'],
    second:['Growing together.','ಒಟ್ಟಾಗಿ ಬೆಳೆಯೋಣ.'],
    body:['Maldare Badaga Primary Agricultural Credit Co-operative Society Ltd. supports local farmers and families with loans, savings and agricultural services.','ಮಾಲ್ದಾರೆ ಬಾಡಗ ಪ್ರಾಥಮಿಕ ಕೃಷಿ ಪತ್ತಿನ ಸಹಕಾರ ಸಂಘವು ರೈತರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗೆ ಸಾಲ, ಉಳಿತಾಯ ಹಾಗೂ ಕೃಷಿ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.'],
    links:[['loans','Explore Loans','ಸಾಲಗಳ ವಿವರ'],['deposits','View Deposits','ಠೇವಣಿಗಳ ವಿವರ']]
  },
  {
    image:'coffee.webp',
    tag:['Agricultural services','ಕೃಷಿ ಸೇವೆಗಳು'],
    first:['From planting','ಬಿತ್ತನೆಯಿಂದ'],
    second:['to harvest.','ಕೊಯ್ಲಿನವರೆಗೆ.'],
    body:['Find seeds, fertilisers and tools for your farm. Ask us about seasonal credit and loans against black pepper.','ನಿಮ್ಮ ಕೃಷಿಗೆ ಬೇಕಾದ ಬಿತ್ತನೆ ಬೀಜ, ಗೊಬ್ಬರ ಮತ್ತು ಉಪಕರಣಗಳು ಇಲ್ಲಿ ಲಭ್ಯ. ಹಂಗಾಮಿ ಸಾಲ ಮತ್ತು ಕರಿಮೆಣಸು ಈಡು ಸಾಲದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.'],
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
  ['emi','Calculator','Plan your loan','ಮಾಸಿಕ ಕಂತಿನ ಅಂದಾಜು'],
  ['fd','ChartNoAxesCombined','Estimate returns','ಮುಕ್ತಾಯದ ಮೊತ್ತ'],
  ['member','UsersRound','How to join','ಸದಸ್ಯರಾಗುವ ವಿಧಾನ'],
  ['visit','MapPin','Find us in Maldare','ಮಾಲ್ದಾರೆ ಶಾಖೆ']
];
// Icon, bilingual product title, bilingual detail.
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
    ['Tractor','Farm Equipment','ಕೃಷಿ ಉಪಕರಣಗಳು','Contact the society about agricultural implements. Describe the work you need to do and ask about available tools, prices and collection.','ಕೃಷಿ ಉಪಕರಣಗಳಿಗಾಗಿ ಸಂಘವನ್ನು ಸಂಪರ್ಕಿಸಿ. ಮಾಡಬೇಕಾದ ಕೆಲಸವನ್ನು ವಿವರಿಸಿ, ಲಭ್ಯವಿರುವ ಉಪಕರಣಗಳು, ಬೆಲೆ ಮತ್ತು ಪಡೆಯುವ ವಿಧಾನದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.'],
    ['BookOpen','Farmer Guidance','ರೈತರಿಗೆ ಮಾರ್ಗದರ್ಶನ','The society helps members learn modern cultivation practices. Ask the branch about guidance for your crop and upcoming opportunities to learn.','ಆಧುನಿಕ ಕೃಷಿ ವಿಧಾನಗಳನ್ನು ಕಲಿಯಲು ಸಂಘವು ಸದಸ್ಯರಿಗೆ ನೆರವಾಗುತ್ತದೆ. ನಿಮ್ಮ ಬೆಳೆಗೆ ಸಂಬಂಧಿಸಿದ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ತರಬೇತಿ ಅವಕಾಶಗಳ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.']
  ]
};
const villages = ['Maldare, Kodagu Srirangapatna, Badaga Banangala, Karadigodu, Chennangi and Gudlur','ಮಾಲ್ದಾರೆ, ಕೊಡಗು ಶ್ರೀರಂಗಪಟ್ಟಣ, ಬಾಡಗ ಬಾಣಂಗಾಲ, ಕರಡಿಗೋಡು, ಚೆನ್ನಂಗಿ ಮತ್ತು ಗುಡ್ಲೂರು'];
const questions = [
  ['Which villages does the society serve?','ಸಂಘದ ಸೇವೆ ಯಾವ ಗ್ರಾಮಗಳಲ್ಲಿ ಲಭ್ಯ?',villages[0]+'. Call to confirm membership eligibility for your address.',villages[1]+'. ನಿಮ್ಮ ವಿಳಾಸಕ್ಕೆ ಸದಸ್ಯತ್ವದ ಅರ್ಹತೆಯನ್ನು ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'],
  ['How do I apply for a loan?','ಸಾಲಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?','Call or visit the Maldare branch with your loan purpose and approximate amount. Staff can explain membership requirements, documents, security and repayment terms for that loan.','ಸಾಲದ ಉದ್ದೇಶ ಮತ್ತು ಅಂದಾಜು ಮೊತ್ತದೊಂದಿಗೆ ಮಾಲ್ದಾರೆ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ. ಸದಸ್ಯತ್ವ, ದಾಖಲೆಗಳು, ಭದ್ರತೆ ಮತ್ತು ಮರುಪಾವತಿ ಷರತ್ತುಗಳನ್ನು ಸಿಬ್ಬಂದಿ ವಿವರಿಸುತ್ತಾರೆ.'],
  ['Where can I check today’s interest rates?','ಇಂದಿನ ಬಡ್ಡಿದರಗಳನ್ನು ಎಲ್ಲಿ ತಿಳಿಯಬಹುದು?','Call +91 94833 93842 for the latest loan and deposit rates. The calculators use example rates that you can change.','ಸಾಲ ಮತ್ತು ಠೇವಣಿಗಳ ಇಂದಿನ ಬಡ್ಡಿದರಗಳಿಗಾಗಿ +91 94833 93842 ಗೆ ಕರೆ ಮಾಡಿ. ಲೆಕ್ಕಾಚಾರದಲ್ಲಿ ನೀಡಿರುವ ಉದಾಹರಣೆ ದರಗಳನ್ನು ನೀವು ಬದಲಾಯಿಸಬಹುದು.'],
  ['When can I visit the branch?','ಶಾಖೆಗೆ ಯಾವಾಗ ಭೇಟಿ ನೀಡಬಹುದು?','Please call before travelling to confirm opening hours, holidays and which documents to bring for your visit.','ಶಾಖೆಯ ಕೆಲಸದ ಸಮಯ, ರಜೆಗಳು ಮತ್ತು ತರಬೇಕಾದ ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಪ್ರಯಾಣಕ್ಕೂ ಮೊದಲು ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.']
];
