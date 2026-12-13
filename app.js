/* Recall Quest — UGC NET Paper 1 memory game
   Learning facts are adapted from the supplied Wave 1, Wave 2 and Wave 3 Memory Tables.
   Runs locally; progress and wrong-answer review are saved in localStorage. */
'use strict';

const STORE_KEY = 'recallQuest.v1';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const shuffle = (arr) => { const copy = [...arr]; for (let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];} return copy; };
const sample = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));
const yearSort = (str) => { const m = String(str).match(/\d{4}/); return m ? Number(m[0]) : 9999; };

const committees = [
  {id:'hunter',name:'Hunter Commission (Indian Education Commission)',year:'1882–83',sort:1882,chair:'W. W. Hunter',hook:'Primary education to local boards; government withdraws from direct management of collegiate education.',asked:9},
  {id:'raleigh',name:'Indian Universities Commission',year:'1902',sort:1902,chair:'Thomas Raleigh',hook:'Led to the Indian Universities Act 1904: control of affiliation, Senate and Syndicate, university teaching.',asked:6},
  {id:'sadler',name:'Calcutta University Commission',year:'1917–19',sort:1917,chair:'M. E. Sadler',hook:'Intermediate separated from the degree; 3-year degree; Honours; mofussil colleges as future university centres.',asked:6},
  {id:'hartog',name:'Hartog Committee',year:'1929',sort:1929,chair:'Philip Hartog',hook:'Wastage and stagnation in primary education; consolidation before expansion.',asked:3},
  {id:'sargent',name:'Sargent Plan (CABE)',year:'1944',sort:1944,chair:'John Sargent',hook:'Post-war plan: universal compulsory education (6–14) over 40 years; technical education.',asked:2},
  {id:'radhakrishnan',name:'University Education Commission (Radhakrishnan Commission)',year:'1948–49',sort:1948,chair:'S. Radhakrishnan',hook:'First commission of independent India: recommended the UGC; 3-year degree; rural universities.',asked:15},
  {id:'mudaliar',name:'Secondary Education Commission (Mudaliar Commission)',year:'1952–53',sort:1952,chair:'A. L. Mudaliar',hook:'Diversified and multipurpose schools; 3-language formula; teacher training.',asked:9},
  {id:'shrimali',name:'Committee on Higher Education for Rural Areas',year:'1954',sort:1954,chair:'K. L. Shrimali',hook:'Rural institutes of higher education.',asked:1},
  {id:'sanskrit',name:'Sanskrit Commission',year:'1956–57',sort:1956,chair:'Suniti Kumar Chatterji',hook:'Place of Sanskrit in education.',asked:2},
  {id:'sriprakasa',name:'Sri Prakasa Committee',year:'1959',sort:1959,chair:'',hook:'Religious and moral instruction.',asked:2},
  {id:'sampurnanand',name:'Sampurnanand Committee',year:'1961',sort:1961,chair:'',hook:'Emotional integration.',asked:2},
  {id:'kothari',name:'Education Commission (Kothari Commission)',year:'1964–66',sort:1964,chair:'D. S. Kothari',hook:'10+2+3; 6% of GDP; common school system; 3-language formula; “India’s destiny is being shaped in her classrooms”.',asked:18},
  {id:'chattopadhyay',name:'Chattopadhyay Commission (teachers)',year:'1983–85',sort:1983,chair:'D. P. Chattopadhyay',hook:'Teachers’ status and education.',asked:1},
  {id:'ramamurti',name:'Acharya Ramamurti Committee (review of NPE 1986)',year:'1990',sort:1990,chair:'',hook:'Towards an Enlightened and Humane Society: Gramshalas, common school system.',asked:4},
  {id:'yashpal',name:'Yashpal Committee',year:'1993 / 2009',sort:1993,chair:'Yash Pal',hook:'1993: Learning Without Burden. 2009: Renovation and Rejuvenation of Higher Education (single regulator).',asked:3},
  {id:'nkc',name:'National Knowledge Commission',year:'2005–09',sort:2005,chair:'Sam Pitroda',hook:'50 national universities; independent regulator for higher education.',asked:8},
  {id:'kasturirangan',name:'Kasturirangan Committee (NEP 2020 draft)',year:'2017–19',sort:2017,chair:'K. Kasturirangan',hook:'Drafted NEP 2020. Source warning: a question planted Sukhdev Thorat as chair; this is identified as a trap in the source.',asked:2}
];

const policies = [
  {id:'npe68',name:'National Policy on Education 1968',year:'1968',sort:1968,hook:'First national policy (Kothari-based): common school system, 3-language formula, 6% of GDP.',asked:1},
  {id:'npe86',name:'National Policy on Education 1986 / Programme of Action 1992',year:'1986 / 1992',sort:1986,hook:'Rajiv Gandhi government: National System of Education, common core, Operation Blackboard, Navodayas, open universities, autonomous colleges, NAAC. POA 1992 revised it after the Ramamurti Review.',asked:8},
  {id:'navodaya',name:'Navodaya Vidyalayas',year:'1986',sort:1986,hook:'Residential schools for talented rural children (begun 1985–86 under NPE 1986).',asked:3},
  {id:'blackboard',name:'Operation Blackboard',year:'1987',sort:1987,hook:'Primary schools: at least two rooms, two teachers (one woman), teaching material.',asked:2},
  {id:'nlm',name:'National Literacy Mission',year:'1988',sort:1988,hook:'Adult literacy campaigns; Saakshar Bharat followed in 2009. Asked in a chronology with SSA.',asked:3},
  {id:'midday',name:'Mid-Day Meal Scheme → PM POSHAN',year:'1995 → 2021',sort:1995,hook:'National Programme of Nutritional Support to Primary Education began 15 Aug 1995; renamed PM POSHAN in 2021.',asked:2},
  {id:'rte',name:'86th Amendment: Article 21A and RTE Act',year:'2002 / 2009 (in force 2010)',sort:2002,hook:'Article 21A: free and compulsory education 6–14. RTE Act 2009: 25% seats for disadvantaged children in private unaided schools, no detention till Class 8, neighbourhood schools. Source trap: RTE was Manmohan Singh-era; the 86th Amendment was Vajpayee-era.',asked:5},
  {id:'fyp',name:'Five-Year Plans',year:'1951–2017',sort:1951,hook:'Planning-era education targets. Asked as: plan that set up IIM Indore, Third Plan features, Sixth–Ninth Plans and higher-education focus.',asked:6},
  {id:'cbcs',name:'Choice Based Credit System (CBCS)',year:'2015',sort:2015,hook:'UGC: flexible course choice, credit transfer, grading.',asked:2},
  {id:'skill',name:'Skill India / PMKVY',year:'2015',sort:2015,hook:'Short-term skill training with certification.',asked:2},
  {id:'nep20',name:'National Education Policy 2020',year:'2020',sort:2020,hook:'Approved 29 July 2020 (Kasturirangan Committee). 5+3+3+4; GER 50% by 2035; mother tongue; ABC; NRF; HECI with four verticals. Source trap: NEP-linked scheme is PM SHRI, not “PM-Viksit Bharat Schools”.',asked:36},
  {id:'abc',name:'Academic Bank of Credits (ABC)',year:'2021',sort:2021,hook:'Launched 29 July 2021; UGC regulations 2021; digital credit storage; credits valid up to 7 years; supports multiple entry and exit.',asked:5},
  {id:'pmshri',name:'PM SHRI Schools',year:'2022',sort:2022,hook:'About 14,500 schools to showcase NEP 2020.',asked:1},
  {id:'parakh',name:'PARAKH (National Assessment Centre)',year:'2023',sort:2023,hook:'Set up in NCERT on 8 Feb 2023 (NEP 2020): standard-setting for school assessment; Holistic Progress Card.',asked:3},
  {id:'nrf',name:'National Research Foundation (NRF)',year:'2023',sort:2023,hook:'NEP 2020 proposal; Anusandhan NRF Act 2023; governed by a rotating board of eminent researchers.',asked:4},
  {id:'foreign',name:'Foreign university campuses in India',year:'2023',sort:2023,hook:'UGC regulations (2023) allow approved foreign HEIs; source notes typed questions link it to GATS and GIFT City.',asked:3},
  {id:'rusa',name:'RUSA → PM-USHA',year:'2013 → 2023',sort:2013,hook:'RUSA funds state universities and colleges; PM-USHA (June 2023) is its NEP-era successor.',asked:1},
  {id:'ssa',name:'Sarva Shiksha Abhiyan (SSA) — chronology-only item',year:'2001',sort:2001,hook:'Appears in the source’s policy chronology between Mid-Day Meal and RTE; no separate row or expanded details are provided in this memory table.',asked:0}
];

const regulators = [
  {id:'cabe',name:'Central Advisory Board of Education (CABE)',year:'1920 / 1935',sort:1920,hook:'Advisory body; created 1920, dissolved 1923, revived 1935. Sargent Plan came from it.',asked:2},
  {id:'aicte',name:'All India Council for Technical Education (AICTE)',year:'1945 (Act 1987)',sort:1945,hook:'Technical education: planning, recognition, regulation.',asked:6},
  {id:'ugc',name:'University Grants Commission (UGC)',year:'1953 (Act 1956)',sort:1953,hook:'Standards and grants for universities. Source also notes guidelines 2022, research/publication ethics for PhD, and value programmes; it says to check the paper key for that programme question.',asked:33},
  {id:'ncert',name:'National Council of Educational Research and Training (NCERT)',year:'1961',sort:1961,hook:'School curriculum and textbooks; PARAKH sits in it.',asked:1},
  {id:'icssr',name:'Indian Council of Social Science Research (ICSSR)',year:'1969',sort:1969,hook:'Social science research funding. Source also lists ICHR (1972), ICMR and ICAR as public research funders.',asked:1},
  {id:'ignou',name:'Indira Gandhi National Open University (IGNOU)',year:'1985',sort:1985,hook:'Open university; SWAYAM national coordinator; runs Gyan Vani FM.',asked:15},
  {id:'naac',name:'NAAC / NBA',year:'1994',sort:1994,hook:'NAAC (UGC body) assesses and accredits institutions including private ones; NBA accredits technical programmes.',asked:7},
  {id:'ncte',name:'National Council for Teacher Education (NCTE)',year:'1995 (Act 1993)',sort:1995,hook:'Teacher education; appears in domain matches and standard-setting options.',asked:5},
  {id:'nirf',name:'National Institutional Ranking Framework (NIRF)',year:'2015',sort:2015,hook:'Ranking by the Ministry of Education; asked in a chronology and research-ranking question.',asked:2}
];
const regulatorChronology = [
  {id:'universities1857',label:'Universities of Calcutta, Bombay and Madras',year:'1857',sort:1857,fact:'The source lists the three universities together in 1857.'},
  {id:'panjab1882',label:'Panjab University (Lahore)',year:'1882',sort:1882,fact:'Listed in the establishment chronology.'},
  {id:'bhu1916',label:'BHU',year:'1916',sort:1916,fact:'Listed in the establishment chronology.'},
  {id:'delhi1922',label:'University of Delhi',year:'1922',sort:1922,fact:'Listed in the establishment chronology.'},
  {id:'planning1950',label:'Planning Commission',year:'1950',sort:1950,fact:'Listed in the establishment chronology.'},
  {id:'ugc1953',label:'UGC',year:'1953',sort:1953,fact:'Listed in the establishment chronology.'},
  {id:'ncert1961',label:'NCERT',year:'1961',sort:1961,fact:'Listed in the establishment chronology.'},
  {id:'jnu1969',label:'JNU and ICSSR',year:'1969',sort:1969,fact:'The source lists JNU and ICSSR in 1969.'},
  {id:'ignou1985',label:'IGNOU',year:'1985',sort:1985,fact:'Listed in the establishment chronology.'},
  {id:'naac1994',label:'NAAC',year:'1994',sort:1994,fact:'Listed in the establishment chronology.'},
  {id:'nirf2015',label:'NIRF and NITI Aayog',year:'2015',sort:2015,fact:'The source lists both NIRF and NITI Aayog in 2015.'}
];

const heci = [
  {id:'nherc',left:'NHERC',right:'Single point regulator for higher education',fact:'NHERC is the single-point regulator for higher education.'},
  {id:'nac',left:'NAC',right:'Accreditation of institutions',fact:'NAC is responsible for accreditation of institutions.'},
  {id:'hegc',left:'HEGC',right:'Funding and financing of higher education',fact:'HEGC handles funding and financing of higher education.'},
  {id:'gec',left:'GEC',right:'Frames graduate attributes and the national qualification framework',fact:'GEC frames graduate attributes and the national qualification framework.'}
];
const domainPairs = [
  {id:'legal',left:'Legal',right:'BCI',fact:'Legal — Bar Council of India (BCI).'},
  {id:'technical',left:'Technical',right:'AICTE',fact:'Technical — AICTE.'},
  {id:'teacher',left:'Teacher education',right:'NCTE',fact:'Teacher education — NCTE.'},
  {id:'pharmacy',left:'Pharmacy',right:'PCI',fact:'Pharmacy — PCI.'},
  {id:'medical',left:'Medical',right:'NMC',fact:'Medical — NMC.'}
];
const environmentTreatyHooks = [
  {id:'wetlands',left:'Wetlands of international importance',right:'Ramsar Convention',fact:'Ramsar Convention (1971) — wetlands of international importance.'},
  {id:'humanenv',left:'First UN conference on the human environment; UNEP; World Environment Day',right:'Stockholm Conference (1972)',fact:'Stockholm Conference (UNCHE), 1972.'},
  {id:'ozone',left:'Ozone-depleting substances',right:'Montreal Protocol',fact:'Montreal Protocol (1987); the source notes Vienna Convention 1985 came first.'},
  {id:'hazwaste',left:'Transboundary movement of hazardous wastes',right:'Basel Convention',fact:'Basel Convention (1989).'},
  {id:'riohooks',left:'UNFCCC • Convention on Biological Diversity • Agenda 21',right:'Earth Summit, Rio (1992)',fact:'Earth Summit, Rio (UNCED), 1992.'},
  {id:'ghg',left:'Binding greenhouse-gas cuts for developed countries',right:'Kyoto Protocol',fact:'Kyoto Protocol (1997).'},
  {id:'ndc',left:'Well below 2 °C; pursue 1.5 °C; nationally determined contributions',right:'Paris Agreement',fact:'Paris Agreement, adopted 12 December 2015 at COP21.'}
];
const environmentActsChronology = [
  {id:'wildlife',label:'Wildlife (Protection) Act',year:'1972',sort:1972,fact:'The source’s Indian environmental acts chain begins with Wildlife Protection 1972.'},
  {id:'wateract',label:'Water Act',year:'1974',sort:1974,fact:'Water Act 1974.'},
  {id:'forestact',label:'Forest (Conservation) Act',year:'1980',sort:1980,fact:'Forest (Conservation) 1980.'},
  {id:'airact',label:'Air Act',year:'1981',sort:1981,fact:'Air Act 1981.'},
  {id:'environmentact',label:'Environment (Protection) Act',year:'1986',sort:1986,fact:'Environment (Protection) 1986, noted in the source as after Bhopal.'},
  {id:'biodiversity',label:'Biological Diversity Act',year:'2002',sort:2002,fact:'Later Indian environmental law listed in the source.'},
  {id:'ngt',label:'National Green Tribunal (NGT)',year:'2010',sort:2010,fact:'NGT 2010 is included in the later developments note.'}
];

const plagiarism = [
  {level:'Level 0',similarity:'Up to 10%',student:'No penalty',teacher:'No penalty'},
  {level:'Level 1',similarity:'Above 10% to 40%',student:'Revised thesis within 6 months',teacher:'Withdraw manuscript'},
  {level:'Level 2',similarity:'Above 40% to 60%',student:'Debarred from submitting a revised thesis for 1 year',teacher:'Withdraw manuscript; one annual increment denied; no new supervisees for 2 years'},
  {level:'Level 3',similarity:'Above 60%',student:'Registration cancelled',teacher:'Withdraw; two increments denied; no new supervisees for 3 years (standard summary; verify)'}
];

const portals = [
  {id:'nptel',name:'NPTEL',year:'2003',sort:2003,hook:'IITs and IISc: engineering video and web courses; SWAYAM coordinator for engineering. Provides SWAYAM Prabha content.',asked:3},
  {id:'sakshat',name:'SAKSHAT',year:'2006 (verify)',sort:2006,hook:'One-stop education portal. Source explicitly marks the 2006 launch year “verify”; a 2025 question’s 2014 date is described as a likely planted error.',asked:2},
  {id:'inflibnet',name:'INFLIBNET / Shodhganga / VIDWAN',year:'1991 / 2010',sort:1991,hook:'UGC centre; Shodhganga = repository of theses; VIDWAN = database of Indian researchers. INFLIBNET maintains the SWAYAM Prabha web portal.',asked:5},
  {id:'swayam',name:'SWAYAM',year:'2017',sort:2017,hook:'Study Webs of Active–Learning for Young Aspiring Minds; launched 9 July 2017 by President Pranab Mukherjee; free to learners.',asked:11},
  {id:'prabha',name:'SWAYAM Prabha',year:'2017',sort:2017,hook:'DTH educational channels on GSAT-15, uplinked from BISAG-N, Gandhinagar; content from NPTEL, IITs, UGC-CEC, IGNOU, NCERT and NIOS. Source warns that “launched by Abul Kalam Azad” is wrong.',asked:18},
  {id:'diksha',name:'DIKSHA',year:'2017',sort:2017,hook:'School-education digital infrastructure.',asked:2},
  {id:'initiatives',name:'GIAN / IMPRINT / Unnat Bharat Abhiyan',year:'2014–15',sort:2014,hook:'GIAN: foreign faculty courses; IMPRINT: research on engineering challenges; UBA: institutions adopt villages.',asked:3},
  {id:'nishtha',name:'NISHTHA / PARAKH / SAKSHAM',year:'2019 / 2023',sort:2019,hook:'NISHTHA: in-service training of school heads and teachers; PARAKH: performance assessment; SAKSHAM: for disabled students.',asked:2},
  {id:'evidya',name:'PM e-VIDYA',year:'2020',sort:2020,hook:'Multi-mode access to digital and online learning (DIKSHA, one class–one channel, radio). Not free textbooks or scholarships.',asked:3},
  {id:'abcportal',name:'Academic Bank of Credits',year:'2021',sort:2021,hook:'Credit store; see the policies and schemes table.',asked:5}
];
const coordinators = [
  ['AICTE','Self-paced and international courses'],['NPTEL','Engineering UG and PG'],['UGC','Non-technology postgraduate'],['CEC','Non-technology undergraduate'],['NCERT','School education (Classes 9–12)'],['NIOS','School / open schooling (9–12)'],['IGNOU','Out-of-school learners; certificate and diploma'],['IIMB','Management'],['NITTTR','Teacher training']
].map((x,i)=>({id:'coord'+i,left:x[0],right:x[1],fact:`${x[0]} coordinates ${x[1].toLowerCase()} on SWAYAM.`}));
const channels = [
  ['01','Vageesh','Language and Literature'],['02','Sanskriti','History, Culture and Philosophy'],['03','Prabodh','Social and Behavioural Sciences'],['04','Saaraswat','Education and Home Science'],['05','Prabandhan','Information, Communication and Management Studies'],['06','Vidhik','Law and Legal Studies'],['07','Kautilya','Economics and Commerce'],['08','Aryabhatt','Physical and Earth Sciences'],['09','Spandan','Life Sciences'],['10','Daksh','Applied Sciences']
].map((x)=>({id:'channel'+x[0],left:`Channel ${x[0]} — ${x[1]}`,right:x[2],fact:`Channel ${x[0]} is ${x[1]}: ${x[2]}. Provider shown in the source: CEC–UGC.`}));
const quadrants = [
  {id:'q1',left:'I',right:'e-Tutorial',fact:'Quadrant I = e-Tutorial.'},
  {id:'q2',left:'II',right:'e-Content',fact:'Quadrant II = e-Content.'},
  {id:'q3',left:'III',right:'Web resources',fact:'Quadrant III = Web resources.'},
  {id:'q4',left:'IV',right:'Self-assessment',fact:'Quadrant IV = Self-assessment.'}
];

const environment = [
  {id:'ramsar',name:'Ramsar Convention',year:'1971',sort:1971,hook:'Wetlands of international importance.',asked:1},
  {id:'stockholm',name:'Stockholm Conference (UNCHE)',year:'1972',sort:1972,hook:'First UN conference on the human environment; UNEP; World Environment Day. Do not confuse with the Stockholm Convention (2001), which concerns persistent organic pollutants.',asked:5},
  {id:'indianacts',name:'Indian environmental acts',year:'1972–86',sort:1972,hook:'Wildlife Protection 1972 → Water 1974 → Forest (Conservation) 1980 → Air 1981 → Environment (Protection) 1986 (after Bhopal). Later: Biological Diversity 2002, NGT 2010.',asked:6},
  {id:'montreal',name:'Montreal Protocol',year:'1987',sort:1987,hook:'Ozone-depleting substances (Vienna Convention 1985 came first). Kigali Amendment 2016 covers HFCs.',asked:13},
  {id:'basel',name:'Basel Convention',year:'1989',sort:1989,hook:'Transboundary movement of hazardous wastes.',asked:2},
  {id:'rio',name:'Earth Summit, Rio (UNCED)',year:'1992',sort:1992,hook:'UNFCCC, Convention on Biological Diversity (opened for signature) and Agenda 21. India became party to the CBD in 1994.',asked:8},
  {id:'kyoto',name:'Kyoto Protocol',year:'1997',sort:1997,hook:'Binding greenhouse-gas cuts for developed countries: about 5.2% below 1990 levels in 2008–12. Mechanisms: Joint Implementation, Clean Development Mechanism, Emission Trading. Doha Amendment 2012: second period 2013–20, adds NF3.',asked:16},
  {id:'mdg',name:'Millennium Development Goals',year:'2000',sort:2000,hook:'Eight goals for 2015.',asked:7},
  {id:'napcc',name:'National Action Plan on Climate Change',year:'2008',sort:2008,hook:'India’s plan with eight national missions.',asked:1},
  {id:'paris',name:'Paris Agreement',year:'2015',sort:2015,hook:'Adopted 12 Dec 2015 (COP21): well below 2 °C, pursue 1.5 °C; nationally determined contributions.',asked:7},
  {id:'isa',name:'International Solar Alliance',year:'2015',sort:2015,hook:'Launched by India and France at COP21; headquarters Gurugram; member countries lie between the Tropics of Cancer and Capricorn.',asked:7},
  {id:'sdgs',name:'Sustainable Development Goals',year:'2015',sort:2015,hook:'17 goals, Agenda 2030.',asked:17}
];
const sdgs = [
  ['1','No poverty'],['2','Zero hunger'],['3','Good health and well-being'],['4','Quality education'],['5','Gender equality'],['6','Clean water and sanitation'],['7','Affordable and clean energy'],['8','Decent work and economic growth'],['9','Industry, innovation and infrastructure'],['10','Reduced inequalities'],['11','Sustainable cities and communities'],['12','Responsible consumption and production'],['13','Climate action'],['14','Life below water'],['15','Life on land'],['16','Peace, justice and strong institutions'],['17','Partnerships for the goals']
].map(([n,g])=>({id:'sdg'+n,left:`SDG ${n}`,right:g,fact:`SDG ${n}: ${g}.`}));
const mdgs = [
  ['1','Poverty and hunger (halve the share living on under $1.25 a day)'],['2','Universal primary education'],['3','Gender equality'],['4','Child mortality (cut under-5 deaths by two-thirds)'],['5','Maternal health'],['6','HIV/AIDS and malaria'],['7','Environmental sustainability'],['8','Global partnership']
].map(([n,g])=>({id:'mdg'+n,left:`MDG ${n}`,right:g,fact:`Millennium Development Goal ${n}: ${g}.`}));
const movements = [
  {id:'chipko',left:'Chipko Movement',right:'Sunderlal Bahuguna',fact:'Chipko — Sunderlal Bahuguna.'},
  {id:'appiko',left:'Appiko Movement',right:'Karnataka',fact:'Appiko — Karnataka.'},
  {id:'salimali',left:'Salim Ali',right:'Ornithology',fact:'Salim Ali — ornithology.'},
  {id:'swaminathan',left:'M. S. Swaminathan',right:'Agriculture',fact:'M. S. Swaminathan — agriculture.'}
];

const chronology = {
  committees: committees.map(c=>({id:c.id,label:c.name,year:c.year,sort:c.sort,fact:c.hook})),
  policies: [
    {id:'npe68',label:'National Policy on Education 1968',year:'1968',sort:1968,fact:'First national policy; source associates it with common school system, 3-language formula and 6% of GDP.'},
    {id:'npe86',label:'NPE 1986',year:'1986',sort:1986,fact:'National Policy on Education 1986.'},
    {id:'blackboard',label:'Operation Blackboard',year:'1987',sort:1987,fact:'Primary-school rooms, teachers and teaching material.'},
    {id:'nlm',label:'National Literacy Mission',year:'1988',sort:1988,fact:'Adult literacy campaigns.'},
    {id:'midday',label:'Mid-Day Meal Scheme',year:'1995',sort:1995,fact:'Began 15 August 1995.'},
    {id:'ssa',label:'Sarva Shiksha Abhiyan (SSA)',year:'2001',sort:2001,fact:'Included in the source’s chronology only; no separate row is provided.'},
    {id:'rte',label:'RTE Act',year:'2009',sort:2009,fact:'Right to Education Act 2009; in force 2010.'},
    {id:'cbcs',label:'Choice Based Credit System',year:'2015',sort:2015,fact:'UGC flexible course choice, credit transfer and grading.'},
    {id:'nep20',label:'National Education Policy 2020',year:'2020',sort:2020,fact:'Approved 29 July 2020.'},
    {id:'abc',label:'Academic Bank of Credits',year:'2021',sort:2021,fact:'Launched 29 July 2021.'},
    {id:'pmshri',label:'PM SHRI Schools',year:'2022',sort:2022,fact:'About 14,500 schools to showcase NEP 2020.'},
    {id:'2023cluster',label:'PARAKH • PM-USHA • NRF',year:'2023',sort:2023,fact:'The source groups these as 2023 milestones in its chronology.'}
  ],
  environment: [
    {id:'ramsar',label:'Ramsar Convention',year:'1971',sort:1971,fact:'Wetlands of international importance.'},
    {id:'stockholm',label:'Stockholm Conference',year:'1972',sort:1972,fact:'First UN conference on the human environment.'},
    {id:'vienna',label:'Vienna Convention',year:'1985',sort:1985,fact:'The source places Vienna before Montreal.'},
    {id:'montreal',label:'Montreal Protocol',year:'1987',sort:1987,fact:'Ozone-depleting substances.'},
    {id:'basel',label:'Basel Convention',year:'1989',sort:1989,fact:'Transboundary movement of hazardous wastes.'},
    {id:'rio',label:'Earth Summit, Rio',year:'1992',sort:1992,fact:'UNFCCC, CBD and Agenda 21.'},
    {id:'kyoto',label:'Kyoto Protocol',year:'1997',sort:1997,fact:'Binding greenhouse-gas cuts for developed countries.'},
    {id:'paris',label:'Paris Agreement',year:'2015',sort:2015,fact:'Adopted 12 December 2015 at COP21.'}
  ],
  portals: [
    {id:'krishi',label:'Krishi Darshan',year:'1967',sort:1967,fact:'First item in the environmental/education TV chronology strip.'},
    {id:'site',label:'SITE',year:'1975–76',sort:1975,fact:'Satellite Instructional Television Experiment.'},
    {id:'countrywide',label:'UGC Country-Wide Classroom',year:'1984',sort:1984,fact:'Educational TV chronology item.'},
    {id:'ignou',label:'IGNOU',year:'1985',sort:1985,fact:'Open university; Gyan Vani FM.'},
    {id:'gyandarshan',label:'Gyan Darshan',year:'2000',sort:2000,fact:'Educational TV chronology item.'},
    {id:'prabha',label:'SWAYAM Prabha',year:'2017',sort:2017,fact:'DTH educational channels.'},
    {id:'evidya',label:'PM e-VIDYA',year:'2020',sort:2020,fact:'Multi-mode digital/online learning access.'}
  ]
};

const quizzes = {
  policy: [
    {q:'Which committee drafted NEP 2020, according to the memory table?',opts:['Kothari Committee','Kasturirangan Committee','Yashpal Committee','Ramamurti Committee'],a:1,why:'The source identifies the Kasturirangan Committee as the NEP 2020 drafting committee and flags Sukhdev Thorat as a planted chairperson distractor.'},
    {q:'Which scheme is identified as NEP 2020-linked in the source?',opts:['PM-Viksit Bharat Schools','PM SHRI Schools','Operation Blackboard','Saakshar Bharat'],a:1,why:'The source explicitly says the NEP-linked scheme is PM SHRI, not “PM-Viksit Bharat Schools”.'},
    {q:'Which commission is associated with the 6% of GDP recommendation?',opts:['Hunter Commission','Mudaliar Commission','Kothari Commission','Sadler Commission'],a:2,why:'The source associates 6% of GDP with the Kothari Commission and also notes NPE 1968.'},
    {q:'Which provision is linked to Article 21A?',opts:['Free and compulsory education for ages 6–14','Credit storage for 7 years','Residential schools for rural children','Foreign faculty courses'],a:0,why:'The source connects Article 21A to free and compulsory education for children aged 6–14.'},
    {q:'What did the Academic Bank of Credits support, according to the table?',opts:['Only school assessment','Multiple entry and exit','Foreign faculty courses','Adult literacy campaigns'],a:1,why:'The table describes digital credit storage, credits valid up to 7 years, and multiple entry and exit.'},
    {q:'Which programme revised NPE 1986 after the Ramamurti Review?',opts:['POA 1992','PMKVY','CBCS','PM-USHA'],a:0,why:'The Programme of Action 1992 is described as the revision after the Ramamurti Review.'}
  ],
  regulators: [
    {q:'Which body regulates technical education?',opts:['NCTE','AICTE','NAAC','NIRF'],a:1,why:'AICTE is linked to technical education planning, recognition and regulation.'},
    {q:'Which institution is described as the open university and SWAYAM national coordinator?',opts:['IGNOU','NCERT','ICSSR','UGC'],a:0,why:'The source identifies IGNOU as an open university, SWAYAM national coordinator and operator of Gyan Vani FM.'},
    {q:'Which body accredits technical programmes?',opts:['NAAC','NBA','NCTE','NIRF'],a:1,why:'The source distinguishes NAAC institutional accreditation from NBA accreditation of technical programmes.'},
    {q:'UGC plagiarism Level 1 similarity range is:',opts:['Up to 10%','Above 10% to 40%','Above 40% to 60%','Above 60%'],a:1,why:'The source table lists Level 1 as above 10% to 40%.'},
    {q:'At plagiarism Level 2, the student thesis consequence shown is:',opts:['No penalty','Revised thesis within 6 months','Debarred from revised thesis for 1 year','Registration cancelled'],a:2,why:'The source table lists a one-year bar on submitting a revised thesis at Level 2.'},
    {q:'Which HECI vertical handles funding and financing of higher education?',opts:['NHERC','NAC','HEGC','GEC'],a:2,why:'HEGC = funding and financing of higher education.'}
  ],
  portals: [
    {q:'Which SWAYAM quadrant is “e-Content”?',opts:['Quadrant I','Quadrant II','Quadrant III','Quadrant IV'],a:1,why:'Quadrant II = e-Content.'},
    {q:'Who is the SWAYAM national coordinator for engineering UG and PG?',opts:['CEC','NPTEL','UGC','IIMB'],a:1,why:'NPTEL coordinates engineering UG and PG.'},
    {q:'Which portal is described as school-education digital infrastructure?',opts:['DIKSHA','Shodhganga','VIDWAN','NPTEL'],a:0,why:'The table gives the match: digital infrastructure ↔ DIKSHA.'},
    {q:'What does SWAYAM Prabha provide?',opts:['DTH educational channels','Only university rankings','Adult literacy surveys','Student scholarships'],a:0,why:'The source describes SWAYAM Prabha as DTH educational channels on GSAT-15.'},
    {q:'Which SWAYAM Prabha channel is named Prabandhan?',opts:['01','04','05','07'],a:2,why:'Channel 05 is Prabandhan; its theme is Information, Communication and Management Studies.'},
    {q:'Which organisation runs Gyan Vani FM?',opts:['NCERT','IGNOU','AICTE','NIRF'],a:1,why:'The regulator table says IGNOU runs Gyan Vani FM.'}
  ],
  environment: [
    {q:'Which treaty is associated with transboundary movement of hazardous wastes?',opts:['Basel Convention','Ramsar Convention','Kyoto Protocol','Paris Agreement'],a:0,why:'The source links Basel Convention (1989) to transboundary movement of hazardous wastes.'},
    {q:'Which agreement came before the Montreal Protocol in the source chronology?',opts:['Basel Convention','Vienna Convention','Rio Summit','Kyoto Protocol'],a:1,why:'The source chronology places Vienna Convention 1985 before Montreal Protocol 1987.'},
    {q:'Which protocol is linked with binding greenhouse-gas cuts for developed countries?',opts:['Montreal Protocol','Kyoto Protocol','Ramsar Convention','Basel Convention'],a:1,why:'The Kyoto Protocol row describes binding greenhouse-gas cuts for developed countries.'},
    {q:'How many Sustainable Development Goals are listed?',opts:['8','12','17','20'],a:2,why:'The SDG table lists 17 goals under Agenda 2030.'},
    {q:'SDG 4 is:',opts:['Gender equality','Quality education','Climate action','Zero hunger'],a:1,why:'SDG 4 = Quality education.'},
    {q:'The source describes MDGs as how many goals?',opts:['4','8','10','17'],a:1,why:'The source’s MDG strip lists eight goals.'}
  ],
  committees: [
    {q:'Which commission recommended the UGC and is described as the first commission of independent India?',opts:['Kothari Commission','University Education Commission','Sadler Commission','Hunter Commission'],a:1,why:'The University Education Commission (Radhakrishnan Commission), 1948–49, recommended the UGC.'},
    {q:'“Learning Without Burden” is linked to:',opts:['Yashpal Committee (1993)','Ramamurti Committee','Kasturirangan Committee','Hartog Committee'],a:0,why:'The Yashpal Committee’s 1993 hook is Learning Without Burden.'},
    {q:'Who chaired the National Knowledge Commission?',opts:['K. Kasturirangan','Sam Pitroda','D. S. Kothari','S. Radhakrishnan'],a:1,why:'The table lists Sam Pitroda as chair of the National Knowledge Commission.'},
    {q:'Which committee is associated with Gramshalas?',opts:['Ramamurti Committee','Sadler Commission','Sargent Plan','Raleigh Commission'],a:0,why:'The Acharya Ramamurti Committee hook includes Gramshalas and a common school system.'},
    {q:'Which chairman is matched with the Calcutta University Commission?',opts:['Thomas Raleigh','Philip Hartog','M. E. Sadler','A. L. Mudaliar'],a:2,why:'M. E. Sadler chaired the Calcutta University Commission (1917–19).'}
  ]
};

const worlds = [
  {id:'committees',title:'Commissions & Committees',short:'Committees',subtitle:'Match the year, identify the chair and rebuild the education timeline.',icon:'🏛️',color:'#65e1dc',tint:'#65e1dc1c',source:'Pages 1–3 • R21',rows:committees,
    stages:[
      {id:'committees-years',title:'Year ↔ Commission Match',type:'match',desc:'Select a year card, then the commission or committee it belongs to.',pairs:committees.map(x=>({id:x.id,left:x.year,right:x.name,fact:x.hook})),leftTitle:'YEAR',rightTitle:'COMMISSION / COMMITTEE',size:8},
      {id:'committees-chronology',title:'Build the Timeline',type:'order',desc:'Arrange the commissions and committees from earliest to latest.',items:chronology.committees,size:9},
      {id:'committees-chairs',title:'Chairperson Recall',type:'match',desc:'Match each commission with its chairperson.',pairs:committees.filter(x=>x.chair).map(x=>({id:x.id,left:x.name,right:x.chair,fact:`${x.chair} — ${x.name} (${x.year}).`})),leftTitle:'COMMISSION',rightTitle:'CHAIRPERSON',size:8},
      {id:'committees-hooks',title:'Recommendation Hooks',type:'match',desc:'Connect the clue or recommendation to the right committee.',pairs:[
        {id:'hook-kothari',left:'6% of GDP • 10+2+3',right:'Kothari Commission',fact:'Kothari: 10+2+3, 6% of GDP, common school system and 3-language formula.'},
        {id:'hook-rama',left:'Gramshalas',right:'Acharya Ramamurti Committee',fact:'Ramamurti: Towards an Enlightened and Humane Society; Gramshalas.'},
        {id:'hook-yash',left:'Learning Without Burden',right:'Yashpal Committee (1993)',fact:'Yashpal Committee (1993): Learning Without Burden.'},
        {id:'hook-sadler',left:'Intermediate separated; 3-year degree',right:'Calcutta University Commission',fact:'Sadler Commission: intermediate separated from the degree; 3-year degree; Honours.'},
        {id:'hook-hartog',left:'Wastage and stagnation',right:'Hartog Committee',fact:'Hartog: wastage and stagnation in primary education; consolidation before expansion.'},
        {id:'hook-rad',left:'Recommended the UGC',right:'University Education Commission',fact:'Radhakrishnan Commission: first commission of independent India; recommended UGC.'},
        {id:'hook-shrimali',left:'Rural institutes of higher education',right:'K. L. Shrimali Committee',fact:'Committee on Higher Education for Rural Areas — K. L. Shrimali.'},
        {id:'hook-pitroda',left:'50 national universities',right:'National Knowledge Commission',fact:'National Knowledge Commission — Sam Pitroda: 50 national universities; independent regulator.'}
      ],leftTitle:'CLUE',rightTitle:'COMMITTEE',size:8},
      {id:'committees-pronouncements',title:'Education Pronouncements',type:'match',desc:'Match the historical education pronouncement with its year or hook.',pairs:[
        {id:'charter1813',left:'Charter Act',right:'1813 • One lakh rupees a year for education',fact:'Charter Act 1813 — one lakh rupees a year for education.'},
        {id:'macaulay1835',left:'Macaulay’s Minute',right:'1835 • English as medium',fact:'Macaulay’s Minute 1835 — English as medium.'},
        {id:'woods1854',left:'Wood’s Despatch',right:'1854 • Grant-in-aid and universities',fact:'Wood’s Despatch 1854 — grant-in-aid and universities.'}
      ],leftTitle:'PRONOUNCEMENT',rightTitle:'YEAR / HOOK',size:3}
    ]},
  {id:'policies',title:'Policies, Acts & Schemes',short:'Policies',subtitle:'Memorise policy years, identify key provisions and put milestones in order.',icon:'📜',color:'#ffbd78',tint:'#ffbd781c',source:'Pages 3–5 • R25',rows:policies,
    stages:[
      {id:'policies-years',title:'Year ↔ Policy Match',type:'match',desc:'Pair each year with the correct policy, act or scheme.',pairs:policies.map(x=>({id:x.id,left:x.year,right:x.name,fact:x.hook})),leftTitle:'YEAR',rightTitle:'POLICY / ACT / SCHEME',size:8},
      {id:'policies-chronology',title:'Policy Timeline Sort',type:'order',desc:'Arrange the milestones in the exact order shown in the source chronology.',items:chronology.policies,size:8},
      {id:'policies-provisions',title:'Policy ↔ Key Provision',type:'match',desc:'Connect important policies and schemes to their defining provision or hook.',pairs:[
        {id:'prov-npe68',left:'NPE 1968',right:'First national policy • 6% of GDP',fact:'The source calls NPE 1968 the first national policy and links it to the 6% of GDP target.'},
        {id:'prov-blackboard',left:'Operation Blackboard',right:'At least two rooms • two teachers • teaching material',fact:'Operation Blackboard: primary schools with at least two rooms, two teachers (one woman), and teaching material.'},
        {id:'prov-nlm',left:'National Literacy Mission',right:'Adult literacy campaigns',fact:'National Literacy Mission (1988) — adult literacy campaigns.'},
        {id:'prov-rte',left:'RTE Act 2009',right:'25% seats for disadvantaged children in private unaided schools',fact:'RTE Act 2009: 25% seats for disadvantaged children in private unaided schools.'},
        {id:'prov-nep',left:'NEP 2020',right:'5+3+3+4 • GER 50% by 2035',fact:'NEP 2020: 5+3+3+4 structure; GER 50% by 2035.'},
        {id:'prov-abc',left:'Academic Bank of Credits',right:'Digital credit storage • credits valid up to 7 years',fact:'ABC supports digital credit storage; credits valid up to 7 years.'},
        {id:'prov-pmshri',left:'PM SHRI Schools',right:'About 14,500 schools to showcase NEP 2020',fact:'PM SHRI: about 14,500 schools to showcase NEP 2020.'},
        {id:'prov-evidya',left:'PM e-VIDYA',right:'Multi-mode access • DIKSHA • one class–one channel • radio',fact:'PM e-VIDYA provides multi-mode access to digital and online learning.'}
      ],leftTitle:'POLICY / SCHEME',rightTitle:'KEY PROVISION',size:8},
      {id:'policies-quiz',title:'Provision & Trap Check',type:'quiz',desc:'Check the high-yield provisions and common distractors.',questions:quizzes.policy}
    ]},
  {id:'regulators',title:'Regulators & Apex Bodies',short:'Regulators',subtitle:'Recall establishment years, domain responsibilities, HECI verticals and plagiarism levels.',icon:'⚖️',color:'#a99aff',tint:'#a99aff1c',source:'Pages 5–7 • R24',rows:regulators,
    stages:[
      {id:'regulators-years',title:'Body ↔ Establishment Year',type:'match',desc:'Match the regulatory or apex body with the establishment year shown in the table.',pairs:regulators.map(x=>({id:x.id,left:x.year,right:x.name,fact:x.hook})),leftTitle:'YEAR',rightTitle:'BODY',size:8},
      {id:'domain-regulators',title:'Domain ↔ Regulator Match',type:'match',desc:'Match each professional domain to its regulator.',pairs:domainPairs,leftTitle:'DOMAIN',rightTitle:'REGULATOR',size:5},
      {id:'regulators-chronology',title:'Institution Establishment Timeline',type:'order',desc:'Rebuild the establishment chronology listed in the source memory table.',items:regulatorChronology,size:8},
      {id:'heci-verticals',title:'HECI Vertical ↔ Function',type:'match',desc:'Learn the four HECI verticals proposed in NEP 2020.',pairs:heci.map(x=>({id:x.id,left:x.left,right:x.right,fact:x.fact})),leftTitle:'VERTICAL',rightTitle:'FUNCTION',size:4},
      {id:'plagiarism-quiz',title:'UGC Plagiarism Levels',type:'quiz',desc:'Recall similarity bands and the student-side consequence.',questions:plagiarism.map((p,i)=>({q:`UGC plagiarism ${p.level}: which similarity band is shown in the table?`,opts:[p.similarity,...plagiarism.filter((_,j)=>j!==i).map(x=>x.similarity)],a:0,why:`Student consequence: ${p.student}. Teacher / researcher: ${p.teacher}.`}))}
    ]},
  {id:'portals',title:'Digital Portals & Initiatives',short:'Digital portals',subtitle:'Match portals to years, connect SWAYAM coordinators and practise SWAYAM Prabha channels.',icon:'💻',color:'#78a9ff',tint:'#78a9ff1c',source:'Pages 7–9 • R17',rows:portals,
    stages:[
      {id:'portals-years',title:'Year ↔ Portal Match',type:'match',desc:'Pair the portal or initiative with its year. Some years intentionally repeat.',pairs:portals.map(x=>({id:x.id,left:x.year,right:x.name,fact:x.hook})),leftTitle:'YEAR',rightTitle:'PORTAL / INITIATIVE',size:8},
      {id:'portals-tv-chronology',title:'Educational TV Timeline',type:'order',desc:'Arrange the educational TV milestones in the source chronology.',items:chronology.portals,size:7},
      {id:'swayam-coordinators',title:'SWAYAM Coordinator Match',type:'match',desc:'Match each national coordinator to its sector.',pairs:coordinators,leftTitle:'COORDINATOR',rightTitle:'SECTOR',size:9},
      {id:'prabha-channels',title:'SWAYAM Prabha Channel Match',type:'match',desc:'Channel number and name/theme recall. Channels 1–10 are the verified list in the source.',pairs:channels.map(x=>({id:x.id,left:x.left,right:x.right,fact:x.fact})),leftTitle:'CHANNEL / NAME',rightTitle:'THEME',size:10},
      {id:'swayam-quadrants',title:'SWAYAM Four Quadrants',type:'match',desc:'Match each quadrant number with its learning component.',pairs:quadrants,leftTitle:'QUADRANT',rightTitle:'COMPONENT',size:4},
      {id:'portals-quiz',title:'Quadrants & Quick Facts',type:'quiz',desc:'Test SWAYAM quadrants and portal purpose matches.',questions:quizzes.portals}
    ]},
  {id:'environment',title:'Environment & Sustainability',short:'Environment',subtitle:'Order conventions and agreements, match their purpose, and master SDG numbers.',icon:'🌍',color:'#83e5b2',tint:'#83e5b21c',source:'Pages 10–11 • R18',rows:environment,
    stages:[
      {id:'environment-years',title:'Year ↔ Treaty Match',type:'match',desc:'Match environmental agreements, goals and acts to their years.',pairs:environment.map(x=>({id:x.id,left:x.year,right:x.name,fact:x.hook})),leftTitle:'YEAR',rightTitle:'AGREEMENT / ACT / GOAL',size:8},
      {id:'environment-purpose',title:'Treaty ↔ Concern Match',type:'match',desc:'Match each agreement with the environmental issue or key hook shown in the source.',pairs:environmentTreatyHooks,leftTitle:'CONCERN / HOOK',rightTitle:'AGREEMENT',size:7},
      {id:'environment-chronology',title:'Treaty Timeline',type:'order',desc:'Arrange the key international agreements from earliest to latest.',items:chronology.environment,size:8},
      {id:'environment-acts',title:'Indian Environmental Acts Timeline',type:'order',desc:'Arrange the Indian environmental acts and later developments by year.',items:environmentActsChronology,size:7},
      {id:'sdg-match',title:'SDG Number ↔ Goal',type:'match',desc:'Connect all 17 Sustainable Development Goal numbers to their names.',pairs:sdgs,leftTitle:'SDG NUMBER',rightTitle:'GOAL',size:9},
      {id:'mdg-match',title:'Eight Millennium Goals',type:'match',desc:'Match the eight MDG numbers with the goal summaries in the source.',pairs:mdgs,leftTitle:'MDG NUMBER',rightTitle:'GOAL',size:8},
      {id:'environment-movements',title:'Movements & People',type:'match',desc:'Recall the movement/person and field/location associations from the source strip.',pairs:movements,leftTitle:'MOVEMENT / PERSON',rightTitle:'PERSON / FIELD',size:4}
    ]}
];


// Wave 2 + Wave 3 expansions (source: uploaded memory tables).
const mediaTimeline = [
 ['Printing press (Gutenberg)','c. 1450',1450,'Starting point for media chronology.'],['Hickey’s Bengal Gazette','1780',1780,'First newspaper in India.'],['Telegraph','1830s–40s',1835,'Early electrical communication milestone.'],['Times of India','1838',1838,'Newspaper chronology item.'],['Telephone','1876',1876,'Telephone milestone.'],['Phonograph / gramophone','1877',1877,'Sound recording milestone.'],['The Hindu','1878',1878,'Newspaper chronology item.'],['The Tribune','1881',1881,'Newspaper chronology item.'],['Lumière screening','1895',1895,'Early cinema milestone abroad.'],['Hindustan Times','1924',1924,'Newspaper chronology item.'],['Indian Express','1932',1932,'Newspaper chronology item.'],['Raja Harishchandra','1913',1913,'First Indian feature film.'],['Alam Ara','1931',1931,'First Indian talkie.'],['Radio Club of Calcutta','1923',1923,'Early organised radio broadcasting in India.'],['All India Radio name adopted','1936',1936,'ISBS became All India Radio.'],['War of the Worlds broadcast','1938',1938,'Famous radio broadcast event.'],['Press Trust of India','1947',1947,'News agency.'],['Delhi television centre','1959',1959,'Indian television broadcast milestone.'],['Vividh Bharati','1957',1957,'AIR service launched 2 October 1957.'],['Sputnik','1957',1957,'Satellite-era media milestone.'],['Intelsat','1965',1965,'International satellite communications.'],['SITE','1975–76',1975,'Satellite Instructional Television Experiment.'],['FM at Madras','1977',1977,'FM broadcasting milestone in India.'],['Hum Log','1984',1984,'Indian television serial.'],['Buniyaad','1986',1986,'Indian television serial.'],['Ramayan','1987',1987,'Indian television serial.'],['Mahabharat','1988',1988,'Indian television serial.'],['CNN Gulf coverage','1991',1991,'Global satellite news coverage milestone.'],['Chandrakanta','1994',1994,'Indian television serial.'],['First social network','1997',1997,'Early social-network milestone.'],['Facebook','2004',2004,'Social media milestone.'],['Twitter','2006',2006,'Social media milestone.'],['YouTube','2005',2005,'Online video platform; chronology endpoint in source mnemonic.']
].sort((a,b)=>a[2]-b[2]);
const mediaBodies = [
 ['Indian Language Newspapers Association (ILNA)','1941 (verify)','Media body; year marked verify in source.'],['Advertising Agencies Association of India','1945','Advertising industry body.'],['Press Trust of India (PTI)','1947','News agency.'],['All India Federation of Working Journalists','1950','Working journalists’ federation.'],['Indian Society of Advertisers','1951 (verify)','Advertising body; year marked verify.'],['United News of India (UNI)','1961','News agency.'],['Press Council of India','1966','Press standards and self-regulation body.'],['Chanda Committee','1966','Communication committee.'],['Varghese Committee','1978','Communication committee.'],['MacBride Commission','1980','International communication and media report.'],['Joshi Committee','1985','Communication committee.']
];
const communicationModels = [
 ['Aristotle','4th c. BCE','Speaker → speech → audience; earliest model.'],['Lasswell','1948','Who says what, in which channel, to whom, with what effect.'],['Shannon–Weaver','1949','Source, transmitter, signal, receiver, destination; noise; linear model.'],['Newcomb (ABX)','1953','A, B and X; balance in a social setting.'],['Osgood–Schramm','1954','Circular; encoding, decoding, interpretation and feedback.'],['Gerbner','1956','General model of communication; also associated with cultivation theory.'],['Westley–MacLean','1957','Adds gatekeeper C and feedback.'],['Berlo (SMCR)','1960','Source, Message, Channel, Receiver.'],['Dance (helical)','1967','Communication develops as an expanding spiral.']
];
const mediaTheories = [
 ['Hypodermic needle','1930s','Direct, powerful media-effects view.'],['Two-step flow','1944 / 1955','Lazarsfeld; opinion leaders mediate media influence.'],['Four theories of the press','1956','Authoritarian, libertarian, social responsibility, Soviet communist.'],['Cognitive dissonance','1957','Festinger; discomfort from conflicting beliefs.'],['Diffusion of innovations','1962','Rogers; innovators 2.5%, early adopters 13.5%, early majority 34%, late majority 34%, laggards 16%.'],['McLuhan','1964','The medium is the message; global village; hot and cool media.'],['Agenda setting','1972','McCombs and Shaw; media tell people what to think about.'],['Cultivation','1976','Gerbner; heavy television viewing shapes perceived reality.']
];
const logicPairs = [
 ['Pratyaksha','Perception through the senses.'],['Anumana','Inference through an invariably related mark (hetu).'],['Upamana','Knowledge through comparison or similarity.'],['Shabda','Reliable verbal testimony.'],['Arthapatti','Postulation to explain an otherwise unexplained fact.'],['Anupalabdhi','Knowledge of non-existence through non-apprehension.'],['Hetvabhasa','Fallacious reason / apparent inference.'],['Pratijna','Proposition in the Nyaya syllogism.'],['Hetu','Reason in the Nyaya syllogism.'],['Udaharana','Example illustrating the universal relation.'],['Upanaya','Application of the reason to the case.'],['Nigamana','Conclusion.']
];
const ethicsPairs = [
 ['Plagiarism','Using another’s work or ideas without proper acknowledgement.'],['Fabrication','Making up data or results.'],['Falsification','Manipulating research materials, processes or data.'],['Citation','Acknowledging the source of ideas, words or data.'],['H-index','A researcher has h papers cited at least h times each.'],['Impact factor','Journal-level citation metric; not a direct measure of an individual paper.'],['Peer review','Expert evaluation before publication.'],['Predatory journal','Publication outlet exploiting authors without proper scholarly standards.']
];
const learnerPairs = [
 ['Piaget','Cognitive development; sensorimotor → preoperational → concrete operational → formal operational.'],['Bandura','Observational learning: attention → retention → reproduction → motivation.'],['Gagné','Eight types of learning, including chaining and verbal association.'],['Knowles','Andragogy: theory and practice of adult learning.'],['Freud','Psychosexual stages: oral → anal → phallic → latency → genital.'],['Kagan','Reflective versus impulsive cognitive styles.'],['Joyce and Weil','Four teaching-model families: social interaction, information processing, personal, behavioural systems.']
];
const researchPairs = [
 ['Quantitative strategy','Deductive; tests theory; positivist epistemology; objectivist ontology.'],['Qualitative strategy','Inductive; generates theory; interpretivist; constructionist.'],['Credibility','Qualitative criterion analogous to internal validity.'],['Transferability','Qualitative criterion analogous to external validity.'],['Dependability','Qualitative criterion analogous to reliability.'],['Confirmability','Qualitative criterion analogous to objectivity.'],['Construct validity','Whether a measure represents the intended concept.'],['Internal validity','Whether a causal relationship is supported.'],['External validity','Whether findings generalise.'],['Ecological validity','Whether findings fit natural settings.'],['Test–retest reliability','Stability of results over time.'],['Inter-rater reliability','Consistency between different raters.'],['Experimental design','Manipulates a variable and uses a control group.'],['Cross-sectional design','Many cases observed at one point in time.'],['Longitudinal design','Same cases observed over time; attrition can be a problem.'],['Case study','In-depth study of one setting or case.'],['Comparative design','Contrasts two or more cases.'],['Deduction','Theory → hypothesis → data → findings → test → theory revision.'],['Induction','Observations → patterns → generalisation.'],['Action research','Plan → Action → Observe → Reflect → Follow up.'],['Fundamental research','Knowledge for its own sake; “pure = know”.'],['Applied research','Solves practical problems; “applied = do”.'],['Probability sampling','Each unit has a known chance of selection.'],['Simple random sampling','Every unit has an equal chance in a simple random design.'],['Systematic sampling','Select every kth unit after a starting point.'],['Stratified sampling','Divide population into strata, then sample each group.'],['Cluster sampling','Sample naturally occurring groups or clusters.'],['Convenience sampling','Select accessible participants.'],['Purposive sampling','Select participants for a defined purpose.'],['Quota sampling','Fill predetermined subgroup quotas.'],['Snowball sampling','Participants recruit or refer further participants.'],['Null hypothesis','Statement about a population parameter, usually no effect/difference.'],['p-value','Probability, assuming the null is true, of results at least as extreme as observed.'],['Open question','Respondent answers in their own terms; harder to code.'],['Closed question','Structured response; easier to compare and process.'],['Triangulation','Use multiple methods or sources to strengthen validity.']
];
const pollutionPairs = [
 ['CO₂','100-year GWP (IPCC AR5) = 1; pre-industrial concentration about 280 ppm.'],['CH₄','100-year GWP (AR5) = 28; atmospheric lifetime about 12 years.'],['N₂O','100-year GWP (AR5) = 265; lifetime about 120 years.'],['CFC-11','100-year GWP (AR5) = 4,660.'],['CFC-12','100-year GWP (AR5) = 10,200.'],['SF₆','100-year GWP (AR5) = 23,500; lifetime about 3,200 years.'],['Primary pollutants','Emitted directly: CO, NO, SO₂, hydrocarbons and particulates.'],['Secondary pollutants','Form in air: ozone, PAN, sulphuric/nitric acids and photochemical smog.'],['BOD','Oxygen microbes need to break down organic matter; 5 days at 20°C; higher BOD generally means more polluted water.'],['Eutrophication','Nitrogen/phosphorus enrichment → algal bloom → oxygen depletion.'],['Oligotrophic','Nutrient-poor water body.'],['Leachate','Liquid from landfill that can contaminate groundwater.'],['Pyrolysis','Heating material without oxygen.'],['3Rs','Reduce, reuse, recycle.'],['Stratospheric ozone','Absorbs UV-B radiation.'],['Positive feedback','Amplifies an initial change; example: ice–albedo feedback.'],['Negative feedback','Dampens or counteracts an initial change.'],['GCM','General circulation model.'],['Ocean acidification','CO₂ dissolves in seawater and forms carbonic acid.'],['Noise scale','Logarithmic; +10 dB means ten times the sound intensity.'],['L10','Noise level exceeded for 10% of the measurement period; peak/noisier condition indicator.'],['L50','Median noise level.'],['L90','Background noise indicator.'],['NIPTS','Noise-induced permanent threshold shift.'],['Green muffler','Tree barrier used to reduce noise.'],['Primary sewage treatment','Physical processes: screening, grit removal and sedimentation.'],['Secondary sewage treatment','Biological treatment.'],['Tertiary sewage treatment','Advanced polishing / treatment stage.'],['Electrostatic precipitator','Control device for particulate matter.'],['Scrubber','Control device commonly used for gaseous pollutants.']
];
logicPairs.push(['Vyapti','Invariable concomitance between hetu and sadhya; e.g. wherever smoke, there is fire.'],['Savyabhichara','Irregular reason: middle term occurs in both positive and negative instances.'],['Viruddha','Contradictory reason: middle term proves the opposite.'],['Satpratipaksha','Counterbalanced reason: an equally strong opposite reason exists.'],['Asiddha','Unproved reason: hetu is not established in the subject (paksha).'],['Badhita','Contradicted reason: conclusion is opposed by another valid means of knowledge.'],['Abhava','Four kinds: prior, after destruction, absolute and mutual non-existence.']);
ethicsPairs.push(['h-index','Largest h such that h papers each have at least h citations; sort citations descending and find the last rank meeting the threshold.'],['i10-index','Number of papers with 10 or more citations (Google Scholar).'],['Citation count','Total citations received by a researcher’s publications.'],['Impact factor','Journal-level average citations to recent articles; two-year metric in the source.'],['DOI','Digital Object Identifier for an article or publication.'],['ORCID','Unique researcher identifier.'],['Google Scholar','Search and profile platform showing publications and citation metrics.'],['Mendeley','Reference manager.'],['VIDWAN','Database of Indian researchers.'],['APA journal reference','Authors → year → article title → journal → volume(issue) → pages → DOI.'],['Fabrication','Inventing data or results.'],['Falsification','Manipulating research materials, processes or data.'],['Predatory journal warning signs','No genuine peer review, aggressive solicitation, rapid-publication promises, false information and lack of transparency.'],['UGC research ethics course','Research and publication ethics is a compulsory PhD coursework component in the source table.']);
learnerPairs.push(['Transfer of learning','Positive transfer helps; negative transfer interferes; zero transfer has no effect. Near/far and low-road/high-road transfer are also tested.'],['Metacognition (Flavell)','Knowing about one’s own thinking: planning, monitoring and evaluating.'],['Atkinson–Shiffrin memory model','Sensory → short-term → long-term memory.'],['Episodic memory','Explicit long-term memory for events.'],['Semantic memory','Explicit long-term memory for facts.'],['Procedural memory','Implicit long-term memory for skills.'],['Maslow hierarchy','Physiological → safety → belonging → esteem → self-actualisation.'],['Kolb: Diverger','Concrete experience + reflective observation (CE + RO).'],['Kolb: Assimilator','Abstract conceptualisation + reflective observation (AC + RO).'],['Kolb: Converger','Abstract conceptualisation + active experimentation (AC + AE).'],['Kolb: Accommodator','Concrete experience + active experimentation (CE + AE).'],['Constructivism','Learner actively constructs knowledge; associated with Piaget, Vygotsky and Bruner.'],['Classical conditioning','Pavlov.'],['Trial-and-error learning','Thorndike.'],['Operant conditioning','Skinner; reinforcement schedules include fixed/variable ratio and interval.'],['Vygotsky','Zone of proximal development, scaffolding and more knowledgeable other.']);
const mediaRows = mediaTimeline.map(x=>({id:'media-'+x[2]+'-'+x[0].toLowerCase().replace(/[^a-z0-9]+/g,'-'),name:x[0],year:x[1],sort:x[2],hook:x[3]}));
function makePairs(list,prefix){return list.map((x,i)=>({id:prefix+i,left:x[0],right:x[1],fact:x[1]}));}
function extraWorld(id,title,short,subtitle,icon,color,source,rows,stages){return {id,title,short,subtitle,icon,color,tint:color+'1c',source,rows,stages};}
worlds.push(
 extraWorld('mass-media','Mass Media: Timeline & Institutions','Mass media','Rebuild the global and Indian media timeline; recall newspapers, radio, television, media bodies and committees.','📻','#f5ad68','Wave 2 • R11',mediaRows,[
  {id:'media-timeline-match',title:'Year ↔ Media Milestone',type:'match',desc:'Match dates to media events, inventions, newspapers and Indian broadcasting milestones.',pairs:mediaTimeline.map((x,i)=>({id:'mt'+i,left:x[1],right:x[0],fact:x[3]})),leftTitle:'YEAR',rightTitle:'EVENT',size:10},
  {id:'media-timeline-order',title:'Media History Timeline',type:'order',desc:'Arrange major milestones from earliest to latest.',items:mediaTimeline.filter((x,i)=>[0,1,2,4,5,8,11,13,14,15,17,20,21,23,25,27,29,30,31,32].includes(i)).map((x,i)=>({id:'mo'+i,label:x[0],year:x[1],sort:x[2],fact:x[3]})),size:9},
  {id:'media-bodies-match',title:'Institution ↔ Year',type:'match',desc:'Recall the establishment years and names of media institutions and committees. “Verify” flags are retained from the source.',pairs:mediaBodies.map((x,i)=>({id:'mb'+i,left:x[1],right:x[0],fact:x[2]})),leftTitle:'YEAR',rightTitle:'INSTITUTION',size:8},
  {id:'media-tv-order',title:'Indian Radio & Television',type:'order',desc:'Arrange key Indian broadcasting milestones.',items:[['Radio Club of Calcutta','1923',1923],['All India Radio','1936',1936],['Vividh Bharati','1957',1957],['Delhi TV centre','1959',1959],['SITE','1975–76',1975],['FM at Madras','1977',1977],['Hum Log','1984',1984],['Buniyaad','1986',1986],['Ramayan','1987',1987],['Mahabharat','1988',1988],['CNN Gulf coverage','1991',1991],['Chandrakanta','1994',1994]].map((x,i)=>({id:'tv'+i,label:x[0],year:x[1],sort:x[2],fact:'Indian broadcasting / television timeline item.'})),size:8}
 ]),
 extraWorld('communication','Communication Models & Theories','Communication','Match theorists to models, decode communication concepts and practise media-effects theories.','📡','#8fa8ff','Wave 2 • R9',communicationModels.map((x,i)=>({id:'cm'+i,name:x[0],year:x[1],hook:x[2]})),[
  {id:'communication-model-match',title:'Model ↔ Proposer / Concept',type:'match',desc:'Match communication models with their central idea.',pairs:makePairs(communicationModels.map(x=>[x[0],x[2]]),'cmatch'),leftTitle:'MODEL',rightTitle:'KEY IDEA',size:8},
  {id:'communication-model-order',title:'Chronology of Models',type:'order',desc:'Arrange the key communication models chronologically.',items:communicationModels.map((x,i)=>({id:'cmo'+i,label:x[0],year:x[1],sort: i===0?-400:x[1]==='4th c. BCE'?-400:Number((x[1].match(/\d{4}/)||[])[0]||9999),fact:x[2]})),size:9},
  {id:'media-theory-match',title:'Media Theory ↔ Core Idea',type:'match',desc:'Recall media-effects theories and their defining concepts.',pairs:makePairs(mediaTheories.map(x=>[x[0],x[2]]),'theory'),leftTitle:'THEORY',rightTitle:'CORE IDEA',size:8},
  {id:'media-theory-order',title:'Theories Timeline',type:'order',desc:'Arrange key theories by the years shown in the memory table.',items:mediaTheories.map((x,i)=>({id:'th'+i,label:x[0],year:x[1],sort:Number((x[1].match(/\d{4}/)||[])[0]||1930),fact:x[2]})),size:8}
 ]),
 extraWorld('indian-logic','Indian Logic & Pramanas','Indian logic','Practise pramanas, Nyaya syllogism parts and core logic vocabulary.','🪷','#b99aff','Wave 2 • R13',logicPairs.map((x,i)=>({id:'logic'+i,name:x[0],year:'Nyaya logic',hook:x[1]})),[
  {id:'pramana-match',title:'Term ↔ Meaning',type:'match',desc:'Match Indian logic terms to their meanings.',pairs:makePairs(logicPairs,'logicpair'),leftTitle:'TERM',rightTitle:'MEANING',size:9},
  {id:'nyaya-order',title:'Five Parts of Nyaya Syllogism',type:'order',desc:'Arrange the five members of the Nyaya inference.',items:[{id:'pr',label:'Pratijna — proposition',year:'1',sort:1},{id:'he',label:'Hetu — reason',year:'2',sort:2},{id:'ud',label:'Udaharana — example',year:'3',sort:3},{id:'up',label:'Upanaya — application',year:'4',sort:4},{id:'ni',label:'Nigamana — conclusion',year:'5',sort:5}],size:5}
 ]),
 extraWorld('ethics-metrics','Research Ethics & Metrics','Research ethics','Recall research misconduct, publication ethics and commonly tested research metrics.','🧭','#73cdb5','Wave 2 • R8',ethicsPairs.map((x,i)=>({id:'eth'+i,name:x[0],year:'Research ethics',hook:x[1]})),[
  {id:'ethics-match',title:'Term ↔ Definition',type:'match',desc:'Connect research ethics and metrics terminology with its meaning.',pairs:makePairs(ethicsPairs,'ethics'),leftTitle:'TERM',rightTitle:'DEFINITION',size:8}
 ]),
 extraWorld('learner-theories','Learner & Teaching Theories','Learner theories','Match major learning theorists with their concepts, stages and teaching models.','🎓','#e88db1','Wave 2 • R2',learnerPairs.map((x,i)=>({id:'learn'+i,name:x[0],year:'Learning theory',hook:x[1]})),[
  {id:'learner-match',title:'Theorist ↔ Theory',type:'match',desc:'Recall theorists and their associated learning concepts.',pairs:makePairs(learnerPairs,'learner'),leftTitle:'THEORIST',rightTitle:'CONCEPT',size:7}
 ]),
 extraWorld('research-methods','Research Methods & Sampling','Research methods','Master paradigms, validity, designs, sampling, deduction, hypotheses and research tools.','🔬','#65c9d8','Wave 3 • R5 + R6',researchPairs.map((x,i)=>({id:'research'+i,name:x[0],year:'Research methods',hook:x[1]})),[
  {id:'research-concepts',title:'Concept ↔ Definition',type:'match',desc:'Match core research methods terminology to the concise definition in the Wave 3 memory table.',pairs:makePairs(researchPairs,'researchpair'),leftTitle:'CONCEPT',rightTitle:'DEFINITION',size:10},
  {id:'sampling-match',title:'Sampling Method Recall',type:'match',desc:'Separate probability and non-probability sampling methods.',pairs:makePairs(researchPairs.filter(x=>/sampling$/.test(x[0])||['Simple random sampling','Systematic sampling','Stratified sampling','Cluster sampling','Convenience sampling','Purposive sampling','Quota sampling','Snowball sampling'].includes(x[0])),'sample'),leftTitle:'METHOD',rightTitle:'DEFINITION',size:8},
  {id:'research-process-order',title:'Research Process Timeline',type:'order',desc:'Arrange the research workflow from problem identification to reporting.',items:['Research problem','Literature review','Hypothesis','Research design','Sampling and data collection','Data analysis','Report'].map((x,i)=>({id:'rp'+i,label:x,year:String(i+1),sort:i+1,fact:'Research process sequence.'})),size:7},
  {id:'deduction-order',title:'Deduction Sequence',type:'order',desc:'Rebuild the deductive research sequence.',items:['Theory','Hypothesis','Data collection','Findings','Hypothesis tested (confirmed or rejected)','Revision of theory'].map((x,i)=>({id:'ded'+i,label:x,year:String(i+1),sort:i+1,fact:'Deductive process: theory first.'})),size:6}
 ]),
 extraWorld('pollution-climate','Pollution, Climate & Health','Pollution & climate','Recall air, water, noise, waste, greenhouse gases, ozone and climate feedbacks.','🌱','#7bcf91','Wave 3 • R19',pollutionPairs.map((x,i)=>({id:'poll'+i,name:x[0],year:'Environment',hook:x[1]})),[
  {id:'pollution-match',title:'Topic ↔ Key Fact',type:'match',desc:'Match pollution and climate terms with the facts to remember.',pairs:makePairs(pollutionPairs,'pollpair'),leftTitle:'TERM',rightTitle:'KEY FACT',size:10},
  {id:'gwp-order',title:'Greenhouse Gas GWP Order',type:'order',desc:'Arrange gases by increasing 100-year GWP using the IPCC AR5 values shown in the source.',items:[['CO₂','1',1],['CH₄','28',28],['N₂O','265',265],['CFC-11','4,660',4660],['CFC-12','10,200',10200],['SF₆','23,500',23500]].map((x,i)=>({id:'gwp'+i,label:x[0],year:x[1],sort:x[2],fact:`100-year GWP (IPCC AR5): ${x[1]}.`})),size:6},
  {id:'noise-limits',title:'Noise Pollution Limits',type:'match',desc:'Recall Noise Rules 2000 day/night limits in dB(A).',pairs:[['Industrial','75 day / 70 night'],['Commercial','65 day / 55 night'],['Residential','55 day / 45 night'],['Silence zone','50 day / 40 night']].map((x,i)=>({id:'noise'+i,left:x[0],right:x[1],fact:'Noise Rules 2000 limits as listed in Wave 3.'})),leftTitle:'ZONE',rightTitle:'DAY / NIGHT',size:4},
  {id:'sewage-order',title:'Sewage Treatment Stages',type:'order',desc:'Arrange the three broad sewage treatment stages.',items:[['Primary','Physical: screening, grit removal, sedimentation.',1],['Secondary','Biological treatment.',2],['Tertiary','Advanced treatment / polishing.',3]].map((x,i)=>({id:'sew'+i,label:x[0],year:String(x[2]),sort:x[2],fact:x[1]})),size:3}
 ])
);

const defaultState = () => ({xp:0,completed:[],mistakes:[],rounds:0,correct:0,wrong:0,dailyCount:0,lastDay:'',lastWorld:'committees',lastStage:null,sessionDates:[]});
let state = loadState();
function loadState(){try{return {...defaultState(),...JSON.parse(localStorage.getItem(STORE_KEY)||'{}')};}catch{return defaultState();}}
function saveState(){localStorage.setItem(STORE_KEY,JSON.stringify(state));updateGlobalStats();}
function updateGlobalStats(){
  $('#top-xp').textContent=`${state.xp} XP`;
  const today=new Date().toISOString().slice(0,10);
  if(state.lastDay!==today){$('#daily-count').textContent='0 / 10';$('#daily-fill').style.width='0%';}else{$('#daily-count').textContent=`${Math.min(10,state.dailyCount)} / 10`;$('#daily-fill').style.width=`${Math.min(100,state.dailyCount*10)}%`;}
}
function markDaily(){const today=new Date().toISOString().slice(0,10);if(state.lastDay!==today){state.lastDay=today;state.dailyCount=0;}state.dailyCount=Math.min(10,(state.dailyCount||0)+1);}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2200);}
function completedCount(){return state.completed.length;}
function allStages(){return worlds.flatMap(w=>w.stages.map(s=>({...s,worldId:w.id,worldTitle:w.title})));}
function stageDone(id){return state.completed.includes(id);}
function getWorld(id){return worlds.find(w=>w.id===id)||worlds[0];}
function getStage(worldId,stageId){return getWorld(worldId).stages.find(s=>s.id===stageId);}
function goNav(action){
  $$('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.action===action));
  if(action==='home')renderHome();else if(action==='study')renderStudy();else if(action==='mistakes')renderMistakes();else if(action==='progress')renderProgress();
}
function setCrumb(value){$('#crumb-current').textContent=value;}
function setActiveNav(action){$$('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.action===action));}

function renderHome(){
  setCrumb('Dashboard');setActiveNav('home');
  const pct=allStages().length?Math.round(completedCount()/allStages().length*100):0;
  const totalRows=worlds.reduce((a,w)=>a+w.rows.length,0);
  $('#app-content').innerHTML=`
    <section class="hero">
      <div class="hero-copy"><div class="eyebrow">YOUR MEMORY TRAINING ARENA</div><h1 class="page-title">Turn facts into <span style="color:var(--cyan)">reflexes.</span></h1><p class="page-subtitle">Match the years. Rebuild the timelines. Recall the hooks. A multi-world active-recall game built from your UGC NET Paper 1 Wave 1, 2 and 3 memory tables.</p><div class="hero-tags"><span class="tag">12 learning worlds</span><span class="tag">Active recall</span><span class="tag">Progress saved locally</span></div></div>
      <div class="hero-orbit"><div class="orbit-core">RQ</div></div>
    </section>
    <section class="stats-grid">
      <div class="stat-card"><div class="stat-top"><span>TOTAL XP</span><span class="stat-icon">✦</span></div><div class="stat-value">${state.xp}</div><div class="stat-foot">Earned through completed rounds</div></div>
      <div class="stat-card"><div class="stat-top"><span>ROUNDS PLAYED</span><span class="stat-icon">◷</span></div><div class="stat-value">${state.rounds}</div><div class="stat-foot">Practice is progress</div></div>
      <div class="stat-card"><div class="stat-top"><span>STAGES CLEARED</span><span class="stat-icon">✓</span></div><div class="stat-value">${completedCount()}<small style="font-size:12px;color:var(--muted)"> / ${allStages().length}</small></div><div class="stat-foot">${pct}% of the game completed</div></div>
      <div class="stat-card"><div class="stat-top"><span>MEMORY CARDS</span><span class="stat-icon">▤</span></div><div class="stat-value">${totalRows}</div><div class="stat-foot">Source-based facts in your decks</div></div>
    </section>
    <div class="section-head"><div><h2>Choose your learning world</h2><p>Start with committees, then move through the remaining Paper 1 memory tables.</p></div><button class="text-link" data-action="study">Open all study cards ↗</button></div>
    <section class="world-grid">${worlds.map((w,i)=>{
      const done=w.stages.filter(s=>stageDone(s.id)).length;const percent=Math.round(done/w.stages.length*100);
      return `<article class="world-card" style="--world-glow:${w.color};--world-tint:${w.tint}"><div class="world-top"><div class="world-icon">${w.icon}</div><span class="world-index">WORLD 0${i+1}</span></div><h3>${w.title}</h3><p>${w.subtitle}</p><div class="world-meta"><span>${done}/${w.stages.length} stages cleared</span><strong>${percent}%</strong></div><div class="progress-track"><span style="width:${percent}%;background:linear-gradient(90deg,${w.color},#a99aff)"></span></div><div class="world-actions"><button class="btn btn-primary" data-world="${w.id}" data-action="world">${done?'Continue world':'Enter world'} <span>→</span></button><button class="btn btn-secondary" data-world="${w.id}" data-action="study-world">Study</button></div></article>`;
    }).join('')}</section>
    <section class="quick-row"><div class="quick-panel"><div class="eyebrow">QUICK REVISION</div><h3>Take a 2-minute memory lap</h3><p>Flip through the study deck without pressure. Read the clue, try to recall the answer, then reveal the explanation.</p><button class="btn btn-secondary" data-action="study">Open study deck →</button></div><div class="quick-panel"><div class="eyebrow">RECALL CHECK</div><div class="streak-number">${state.mistakes.length}</div><h3>Items in your revision list</h3><p>Every missed match or quiz answer is saved here so you can revisit weak spots.</p><button class="btn btn-secondary" data-action="mistakes">Review mistakes →</button></div></section>
    <div class="source-note"><strong>Content note:</strong> Learning facts are adapted from the uploaded UGC NET Paper 1 Wave 1, Wave 2 and Wave 3 Memory Tables. Items marked “verify” or qualified in the document stay marked that way in the game; this is a study aid, not an independent fact-check.</div>`;
}

function renderWorld(worldId){
  const w=getWorld(worldId);state.lastWorld=w.id;saveState();setCrumb(w.short);setActiveNav('home');
  const cleared=w.stages.filter(s=>stageDone(s.id)).length;
  $('#app-content').innerHTML=`
    <button class="back-btn" data-action="home">← Back to dashboard</button>
    <div class="world-heading"><div class="world-heading-left"><div class="world-icon" style="background:${w.tint}">${w.icon}</div><div><div class="eyebrow">${w.source} • WORLD ${String(worlds.indexOf(w)+1).padStart(2,'0')}</div><h1>${w.title}</h1><p>${w.subtitle}</p></div></div><button class="btn btn-secondary" data-action="study-world" data-world="${w.id}">▤ Study cards</button></div>
    <div class="section-head" style="margin-top:10px"><div><h2>Level path</h2><p>${cleared} of ${w.stages.length} stages completed. Replay any cleared stage to strengthen recall.</p></div><span class="tag">${w.stages.length} challenges</span></div>
    <div class="stage-list">${w.stages.map((s,i)=>{
      const done=stageDone(s.id);const locked=i>0&&!stageDone(w.stages[i-1].id)&&!done;const type=s.type==='match'?'MATCH PAIRS':s.type==='order'?'CHRONOLOGY':'QUICK QUIZ';
      const descr=s.desc;
      return `<article class="stage-card ${locked?'locked':''}"><div class="stage-number">${done?'✓':String(i+1).padStart(2,'0')}</div><div class="stage-info"><h3>${s.title}</h3><p>${descr}</p><div class="stage-type">${type}</div></div>${done?'<span class="stage-status">CLEARED</span>':''}<button class="btn ${done?'btn-secondary':'btn-primary'}" data-action="play" data-world="${w.id}" data-stage="${s.id}" ${locked?'disabled':''}>${locked?'Locked':done?'Replay':'Play'} →</button></article>`;
    }).join('')}</div>
    <div class="world-side-grid"><div class="info-tile"><strong>Study tip</strong><p>Try the first match round without opening the study deck. When finished, revisit the cards that felt difficult and repeat the round.</p></div><div class="info-tile"><strong>Source coverage</strong><p>${w.source}. The round uses the names, years and hooks found in the supplied memory-table document.</p></div></div>`;
}

let game = null;
function startStage(worldId,stageId,forceFull=false){
  const w=getWorld(worldId),s=getStage(worldId,stageId);if(!s)return;
  state.lastWorld=worldId;state.lastStage=stageId;saveState();
  game={worldId,stageId,world:w,stage:s,mode:s.type,forceFull,completed:false,score:0,wrong:0,matched:0,total:0,feedback:'',round:1,xpBefore:state.xp};
  if(s.type==='match')prepareMatch();else if(s.type==='order')prepareOrder();else if(s.type==='quiz')prepareQuiz();
  renderGame();
}
function prepareMatch(){
  const s=game.stage;const source=game.forceFull?s.pairs:sample(s.pairs,s.size||8);
  game.pairs=source;game.total=source.length;game.leftCards=shuffle(source.map((p,i)=>({id:`l${i}`,value:p.left,matched:false})));game.rightCards=shuffle(source.map((p,i)=>({id:`r${i}`,pair:p,value:p.right,matched:false})));game.selectedLeft=null;game.selectedRight=null;game.feedback='Choose a card on the left, then its matching card on the right.';game.done=false;
}
function prepareOrder(){
  const s=game.stage;const source=game.forceFull?s.items:sample(s.items,s.size||8);game.orderExpected=[...source].sort((a,b)=>a.sort-b.sort||a.label.localeCompare(b.label));game.orderItems=source.map((x,i)=>({...x,_uid:`o${i}`}));game.orderItems=shuffle(game.orderItems);game.orderInitial=game.orderItems.map(x=>x._uid);game.total=source.length;game.done=false;game.feedback='Drag the rows or use the arrows to arrange them from earliest to latest.';game.checked=false;
}
function prepareQuiz(){game.questions=shuffle(game.stage.questions.map(q=>({...q,opts:[...q.opts]})));game.quizIndex=0;game.quizScore=0;game.quizWrong=0;game.answered=false;game.done=false;game.total=game.questions.length;}
function renderGame(){
  const {world:w,stage:s}=game;setCrumb(s.title);setActiveNav('home');
  let inner='';if(game.done)inner=renderCompletion();else if(game.mode==='match')inner=renderMatch();else if(game.mode==='order')inner=renderOrder();else inner=renderQuiz();
  $('#app-content').innerHTML=`<div class="game-top"><button class="back-btn" data-action="world" data-world="${w.id}">← Back to ${w.short}</button><div class="game-meta"><span class="meta-chip">${w.source}</span><span class="meta-chip">${s.type.toUpperCase()}</span><span class="meta-chip">${state.xp} XP TOTAL</span></div></div><section class="game-panel">${inner}</section>`;
  bindGameEvents();
}
function renderGameProgress(done,total){return `<div class="game-progress"><span style="width:${total?done/total*100:0}%"></span></div>`;}
function renderMatch(){
  const done=game.matched;return `<div class="game-intro"><div><div class="eyebrow">MATCHING CHALLENGE • ${game.roundSizeLabel||`${game.total} PAIRS`}</div><h1>${game.stage.title}</h1><p>${game.stage.desc}</p></div><div class="round-switch"><button class="${game.forceFull?'':'active'}" data-action="round-small">Quick round</button><button class="${game.forceFull?'active':''}" data-action="round-full">Full set</button></div></div>${renderGameProgress(done,game.total)}<div class="match-columns"><div class="match-column"><h4>${game.stage.leftTitle||'MATCH'}</h4><div class="match-grid">${game.leftCards.map((c,i)=>`<button class="match-card ${c.matched?'matched':''} ${game.selectedLeft===c.id?'selected':''}" data-left="${c.id}" ${c.matched?'disabled':''}><span class="card-marker">${String(i+1).padStart(2,'0')}</span><span>${escapeHTML(c.value)}</span></button>`).join('')}</div></div><div class="match-column"><h4>${game.stage.rightTitle||'PAIR'}</h4><div class="match-grid">${game.rightCards.map((c,i)=>`<button class="match-card ${c.matched?'matched':''} ${game.selectedRight===c.id?'selected':''}" data-right="${c.id}" ${c.matched?'disabled':''}><span class="card-marker">${String.fromCharCode(65+i)}</span><span>${escapeHTML(c.value)}</span></button>`).join('')}</div></div></div><div class="feedback ${game.feedbackType||''}">${escapeHTML(game.feedback||'')}</div><div class="game-actions"><span class="hint-text">${done} of ${game.total} pairs matched • No penalty for trying again.</span><button class="btn btn-quiet" data-action="restart">↻ Restart round</button></div>`;
}
function renderOrder(){
  return `<div class="game-intro"><div><div class="eyebrow">CHRONOLOGY CHALLENGE • ${game.total} ITEMS</div><h1>${game.stage.title}</h1><p>${game.stage.desc}</p></div><div class="round-switch"><button class="${game.forceFull?'':'active'}" data-action="round-small">Quick round</button><button class="${game.forceFull?'active':''}" data-action="round-full">Full set</button></div></div>${renderGameProgress(game.checked?game.total:0,game.total)}<div class="order-list" id="order-list">${game.orderItems.map((item,i)=>`<div class="order-row" draggable="true" data-order-id="${item._uid}"><span class="order-index">${String(i+1).padStart(2,'0')}</span><span class="order-label">${escapeHTML(item.label)}</span><span class="order-date">${escapeHTML(item.year)}</span><div class="order-controls"><button data-move="up" data-id="${item._uid}" aria-label="Move up">↑</button><button data-move="down" data-id="${item._uid}" aria-label="Move down">↓</button></div></div>`).join('')}</div><div class="feedback ${game.feedbackType||''}">${escapeHTML(game.feedback)}</div>${game.checked?`<div class="explanation">${game.orderResult.map((x,i)=>`<div><strong>${i+1}. ${escapeHTML(x.label)} (${escapeHTML(x.year)})</strong> — ${escapeHTML(x.fact||'')}</div>`).join('<br>')}</div>`:''}<div class="game-actions"><span class="hint-text">Drag rows or tap ↑ / ↓ to reorder.</span><div style="display:flex;gap:8px"><button class="btn btn-quiet" data-action="restart">↻ Shuffle</button><button class="btn btn-primary" data-action="check-order">Check order →</button></div></div>`;
}
function renderQuiz(){
  const q=game.questions[game.quizIndex];if(!q)return renderCompletion();
  return `<div class="game-intro"><div><div class="eyebrow">QUICK RECALL QUIZ • ${game.quizIndex+1} / ${game.total}</div><h1>${game.stage.title}</h1><p>${game.stage.desc}</p></div><span class="tag">${game.quizScore} correct</span></div>${renderGameProgress(game.quizIndex+(game.answered?1:0),game.total)}<div class="quiz-card"><div class="question-count">QUESTION ${String(game.quizIndex+1).padStart(2,'0')}</div><div class="question-text">${escapeHTML(q.q)}</div><div class="option-list">${q.opts.map((op,i)=>`<button class="option-btn ${game.answered&&i===q.a?'correct':''} ${game.answered&&i===game.selectedOption&&i!==q.a?'incorrect':''}" data-option="${i}" ${game.answered?'disabled':''}>${String.fromCharCode(65+i)}. ${escapeHTML(op)}</button>`).join('')}</div>${game.answered?`<div class="explanation">${escapeHTML(q.why)}</div><div class="game-actions"><span class="hint-text">${game.selectedOption===q.a?'Correct answer.':'This one is saved to your revision list.'}</span><button class="btn btn-primary" data-action="next-question">${game.quizIndex===game.total-1?'See results':'Next question'} →</button></div>`:''}</div>`;
}
function renderCompletion(){
  const correct=game.mode==='quiz'?game.quizScore:game.score;const wrong=game.mode==='quiz'?game.quizWrong:game.wrong;const accuracy=(correct+wrong)?Math.round(correct/(correct+wrong)*100):100;
  return `<div class="completion"><div class="completion-icon">✦</div><div class="eyebrow">CHALLENGE COMPLETE</div><h2>${accuracy>=80?'Excellent recall!':accuracy>=50?'Good practice. Keep going!':'Every attempt builds memory.'}</h2><p>You completed <strong>${escapeHTML(game.stage.title)}</strong>. ${accuracy>=80?'Strong work — try a full set or move to the next stage.':'Review the facts you missed, then replay this stage to improve your recall.'}</p><div class="completion-stats"><div class="completion-stat"><strong>${correct}/${game.total}</strong><span>Correct</span></div><div class="completion-stat"><strong>${accuracy}%</strong><span>Accuracy</span></div><div class="completion-stat"><strong>+${game.earnedXP||0}</strong><span>XP earned</span></div></div><div style="display:flex;justify-content:center;gap:9px;flex-wrap:wrap"><button class="btn btn-primary" data-action="next-stage">Continue →</button><button class="btn btn-secondary" data-action="restart">Play again</button><button class="btn btn-quiet" data-action="world" data-world="${game.worldId}">Level path</button></div></div>`;
}
function bindGameEvents(){
  $$('[data-left]').forEach(btn=>btn.addEventListener('click',()=>selectMatch('left',btn.dataset.left)));
  $$('[data-right]').forEach(btn=>btn.addEventListener('click',()=>selectMatch('right',btn.dataset.right)));
  $$('[data-option]').forEach(btn=>btn.addEventListener('click',()=>answerQuiz(Number(btn.dataset.option))));
  $$('[data-action]', $('#app-content')).forEach(btn=>btn.addEventListener('click',()=>handleGameAction(btn.dataset.action,btn)));
  $$('[data-move]').forEach(btn=>btn.addEventListener('click',()=>moveOrder(btn.dataset.id,btn.dataset.move)));
  bindDragDrop();
}
function selectMatch(side,id){
  if(game.done)return;
  if(side==='left')game.selectedLeft=id;else game.selectedRight=id;
  if(game.selectedLeft&&game.selectedRight){
    const l=game.leftCards.find(c=>c.id===game.selectedLeft),r=game.rightCards.find(c=>c.id===game.selectedRight);
    if(l&&r&&l.value===r.pair.left){
      l.matched=true;r.matched=true;game.matched++;game.score++;game.feedback=`Correct! ${r.pair.fact}`;game.feedbackType='good';
      state.correct++;state.xp+=5;markDaily();
      if(game.matched===game.total){completeStage(game.score,game.wrong);return;}
    }else{
      game.wrong++;state.wrong++;game.feedback='Not quite — try again. The correct match is shown after you finish the round in your revision list.';game.feedbackType='bad';
      const chosenLeft=l?.value||'Unknown';const chosenRight=r?.value||'Unknown';
      addMistake(`${chosenLeft} ↔ ${chosenRight}`,`Correct pairing: ${r?.pair.left||''} ↔ ${r?.pair.right||''}. ${r?.pair.fact||''}`,game.world.title,game.stage.title);
    }
    game.selectedLeft=null;game.selectedRight=null;saveState();
  } else {game.feedback=side==='left'?'Now select the matching card on the right.':'Now select the matching card on the left.';game.feedbackType='';}
  renderGame();
}
function moveOrder(id,direction){const from=game.orderItems.findIndex(x=>x._uid===id);const to=direction==='up'?from-1:from+1;if(from<0||to<0||to>=game.orderItems.length)return;const a=game.orderItems;[a[from],a[to]]=[a[to],a[from]];game.checked=false;renderGame();}
function bindDragDrop(){
  const list=$('#order-list');if(!list)return;let dragId=null;
  $$('.order-row',list).forEach(row=>{
    row.addEventListener('dragstart',e=>{dragId=row.dataset.orderId;row.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',dragId);});
    row.addEventListener('dragend',()=>{row.classList.remove('dragging');$$('.order-row',list).forEach(x=>x.classList.remove('over'));});
    row.addEventListener('dragover',e=>{e.preventDefault();row.classList.add('over');});
    row.addEventListener('dragleave',()=>row.classList.remove('over'));
    row.addEventListener('drop',e=>{e.preventDefault();row.classList.remove('over');const target=row.dataset.orderId;const from=game.orderItems.findIndex(x=>x._uid===(dragId||e.dataTransfer.getData('text/plain')));const to=game.orderItems.findIndex(x=>x._uid===target);if(from>=0&&to>=0&&from!==to){const [m]=game.orderItems.splice(from,1);game.orderItems.splice(to,0,m);game.checked=false;renderGame();}});
  });
}
function answerQuiz(index){if(game.answered)return;const q=game.questions[game.quizIndex];game.selectedOption=index;game.answered=true;if(index===q.a){game.quizScore++;game.score++;state.correct++;state.xp+=8;markDaily();game.feedbackType='good';}else{game.quizWrong++;game.wrong++;state.wrong++;game.feedbackType='bad';addMistake(q.q,`Correct answer: ${q.opts[q.a]}. ${q.why}`,game.world.title,game.stage.title);}saveState();renderGame();}
function nextQuestion(){if(game.quizIndex<game.total-1){game.quizIndex++;game.answered=false;game.selectedOption=null;renderGame();}else{completeStage(game.quizScore,game.quizWrong);}}
function checkOrder(){
  const expected=game.orderExpected;
  // Items with the same year/order remain adjacent; source groups are kept stable by their sort value.
  const correctOrder=game.orderItems.map(x=>x.id).join('|')===expected.map(x=>x.id).join('|');
  game.checked=true;game.orderResult=expected;game.feedback=correctOrder?'Perfect timeline — every item is in order.':'Not quite. Compare your sequence with the correct timeline below, then retry.';game.feedbackType=correctOrder?'good':'bad';
  if(correctOrder){game.score=game.total;state.correct+=game.total;state.xp+=Math.max(10,game.total*3);markDaily();completeStage(game.score,0);}else{game.wrong++;state.wrong++;addMistake(game.stage.title,'Correct order: '+expected.map(x=>`${x.label} (${x.year})`).join(' → '),game.world.title,game.stage.title);saveState();renderGame();}
}
function handleGameAction(action,button){
  if(action==='round-small'){startStage(game.worldId,game.stageId,false);}
  else if(action==='round-full'){startStage(game.worldId,game.stageId,true);}
  else if(action==='restart'){startStage(game.worldId,game.stageId,game.forceFull);}
  else if(action==='check-order')checkOrder();
  else if(action==='next-question')nextQuestion();
  else if(action==='next-stage'){
    const idx=game.world.stages.findIndex(x=>x.id===game.stageId);const next=game.world.stages[idx+1];if(next)startStage(game.worldId,next.id);else renderWorld(game.worldId);
  }else if(action==='world')renderWorld(button.dataset.world||game.worldId);
}
function completeStage(correct,wrong){
  if(game.done)return;game.done=true;state.rounds++;if(!stageDone(game.stageId)){state.completed.push(game.stageId);}game.earnedXP=Math.max(0,state.xp-(game.xpBefore||0));
  // Wrong answers are tracked separately. Record daily practice and persist the completion.
  saveState();renderGame();
}
function addMistake(question,answer,world,stage){
  const signature=`${question}||${answer}`;if(!state.mistakes.some(m=>m.signature===signature)){state.mistakes.push({id:`m${Date.now()}${Math.random().toString(16).slice(2,6)}`,signature,question,answer,world,stage,date:new Date().toISOString().slice(0,10)});}saveState();
}

function allStudyCards(worldId='all'){
  const selected=worldId==='all'?worlds:[getWorld(worldId)];const cards=[];
  selected.forEach(w=>w.rows.forEach(row=>{
    cards.push({world:w.title,front:row.name,year:row.year,detail:row.hook||'Review the key association from the source memory table.',extra:[row.chair?`Chair: ${row.chair}`:'',Number.isFinite(row.asked)?`Times asked in source table: ${row.asked}`:''].filter(Boolean).join(' • ')});
  }));
  // Add dedicated memory cards for high-density sub-tables that aren't main rows.
  if(worldId==='all'||worldId==='committees'){
    cards.push({world:'Committees • additional source note',front:'Adiseshiah Committee',year:'1977–78',detail:'Vocationalisation',extra:'Report title in the source note: “Learning to Do”. The file says this item is left in the master file rather than a main Wave 1 table.'});
    cards.push({world:'Committee chronology mnemonic',front:'Hungry Rats Sit Happily, Sipping Rich Milk',year:'First seven committees',detail:'Hunter → Raleigh → Sadler → Hartog → Sargent → Radhakrishnan → Mudaliar',extra:'Mnemonic printed in the source document.'});
  }
  if(worldId==='all'||worldId==='regulators'){
    regulatorChronology.forEach(x=>cards.push({world:'Institution establishment chronology',front:x.label,year:x.year,detail:x.fact,extra:'Establishment-order recall strip.'}));
    domainPairs.forEach(x=>cards.push({world:'Domain regulators',front:x.left,year:'Domain match',detail:x.right,extra:x.fact}));
    heci.forEach(x=>cards.push({world:'HECI verticals',front:x.left,year:'NEP 2020',detail:x.right,extra:'HECI vertical ↔ function.'}));
    cards.push({world:'Domain regulators',front:'Bar Council of India (BCI)',year:'Domain: Legal',detail:'Legal regulator',extra:'Domain regulator match in the source: Legal — BCI.'});
    cards.push({world:'Domain regulators',front:'AICTE',year:'Domain: Technical',detail:'Technical education regulator',extra:'Domain regulator match in the source: Technical — AICTE.'});
    cards.push({world:'Domain regulators',front:'NCTE',year:'Domain: Teacher education',detail:'Teacher education regulator',extra:'Domain regulator match in the source: Teacher — NCTE.'});
    cards.push({world:'Domain regulators',front:'PCI',year:'Domain: Pharmacy',detail:'Pharmacy regulator',extra:'Domain regulator match in the source: Pharmacy — PCI.'});
    cards.push({world:'Domain regulators',front:'NMC',year:'Domain: Medical',detail:'Medical regulator',extra:'Domain regulator match in the source: Medical — NMC.'});
    plagiarism.forEach(x=>cards.push({world:'UGC plagiarism levels',front:`${x.level} • ${x.similarity}`,year:'UGC Regulations 2018',detail:`Student: ${x.student}`,extra:`Teacher / researcher: ${x.teacher}`}));
  }
  if(worldId==='all'||worldId==='portals'){
    chronology.portals.forEach(x=>cards.push({world:'Educational TV chronology',front:x.label,year:x.year,detail:x.fact,extra:'Educational TV chronology strip.'}));
    coordinators.forEach(x=>cards.push({world:'SWAYAM coordinators',front:x.left,year:'SWAYAM',detail:x.right,extra:'National coordinator and sector.'}));
    channels.forEach(x=>cards.push({world:'SWAYAM Prabha channels',front:x.left,year:'Channel 1–10',detail:x.right,extra:x.fact}));
    cards.push({world:'SWAYAM Prabha channels',front:'Channel 11 (verify)',year:'Provider: IGNOU',detail:'Social Sciences and Humanities',extra:'The source marks this channel entry “verify”. It also warns that the channel list has been reorganised repeatedly.'});
    cards.push({world:'SWAYAM Prabha channels',front:'Channel 25 (verify)',year:'Provider: IIT Kanpur',detail:'Humanities and Social Sciences',extra:'The source marks this channel entry “verify”. Check the current official list before memorising this item.'});
    quadrants.forEach(x=>cards.push({world:'SWAYAM quadrants',front:`Quadrant ${x.left}`,year:'SWAYAM',detail:x.right,extra:x.fact}));
  }
  if(worldId==='all'||worldId==='environment'){
    environmentActsChronology.forEach(x=>cards.push({world:'Indian environmental acts',front:x.label,year:x.year,detail:x.fact,extra:'Source act chronology.'}));
    movements.forEach(x=>cards.push({world:'Movements and people',front:x.left,year:'Environmental recall strip',detail:x.right,extra:x.fact}));
    environmentTreatyHooks.forEach(x=>cards.push({world:'Treaty and concern matches',front:x.right,year:'Environmental governance',detail:x.left,extra:x.fact}));
    sdgs.forEach(x=>cards.push({world:'Sustainable Development Goals',front:x.left,year:'Agenda 2030',detail:x.right,extra:x.fact}));
    mdgs.forEach(x=>cards.push({world:'Millennium Development Goals',front:x.left,year:'MDGs',detail:x.right,extra:x.fact}));
  }
  return cards;
}
let study={cards:[],index:0,flipped:false,worldId:'all'};
function renderStudy(worldId='all'){
  study.worldId=worldId;study.cards=shuffle(allStudyCards(worldId));study.index=0;study.flipped=false;setCrumb('Study deck');setActiveNav('study');renderStudyView();
}
function renderStudyView(){
  const cards=study.cards;const c=cards[study.index];
  $('#app-content').innerHTML=`<div class="eyebrow">ACTIVE RECALL • FLASHCARDS</div><h1 class="page-title">Study deck</h1><p class="page-subtitle">Look at the year or topic first. Try to recall the matching fact before flipping the card to reveal the explanation.</p><div class="study-tools"><select class="select-control" id="study-filter"><option value="all" ${study.worldId==='all'?'selected':''}>All learning worlds</option>${worlds.map(w=>`<option value="${w.id}" ${study.worldId===w.id?'selected':''}>${w.title}</option>`).join('')}</select><button class="btn btn-secondary" id="shuffle-deck">↻ Shuffle deck</button><span class="tag">${cards.length} cards</span></div>${c?`<div class="flashcard-wrap"><button class="flashcard ${study.flipped?'flipped':''}" id="flashcard"><div class="flash-year">${escapeHTML(c.year||c.world)}</div><h2>${escapeHTML(study.flipped?c.front:c.front)}</h2>${study.flipped?`<div class="flash-detail">${escapeHTML(c.detail)}</div>${c.extra?`<div class="flash-sub">${escapeHTML(c.extra)}</div>`:''}`:`<div class="flash-sub">Think of the key year, chair or fact — then tap to reveal the answer.</div>`}</button><div class="flash-nav"><button class="btn btn-secondary" id="flash-prev">← Previous</button><span>${study.index+1} / ${cards.length}</span><button class="btn btn-primary" id="flash-next">Next →</button></div><div class="deck-hint">${escapeHTML(c.world)} • Tap the card to ${study.flipped?'hide':'reveal'} the explanation.</div></div>`:`<div class="empty-state"><div class="empty-icon">▤</div><h3>No cards here yet</h3><p>Choose another topic to study.</p></div>`}<div class="source-note"><strong>Study method:</strong> active recall works best when you pause and retrieve the answer before revealing it. All cards are based on the supplied memory tables; uncertainty labels from the source are retained.</div>`;
  $('#study-filter').addEventListener('change',e=>renderStudy(e.target.value));$('#shuffle-deck').addEventListener('click',()=>{study.cards=shuffle(study.cards);study.index=0;study.flipped=false;renderStudyView();});
  if(c){$('#flashcard').addEventListener('click',()=>{study.flipped=!study.flipped;renderStudyView();});$('#flash-prev').addEventListener('click',()=>{study.index=(study.index-1+cards.length)%cards.length;study.flipped=false;renderStudyView();});$('#flash-next').addEventListener('click',()=>{study.index=(study.index+1)%cards.length;study.flipped=false;renderStudyView();});}
}
function renderMistakes(){
  setCrumb('Wrong answers');setActiveNav('mistakes');
  $('#app-content').innerHTML=`<div class="eyebrow">PERSONALISED REVISION</div><h1 class="page-title">Wrong answers</h1><p class="page-subtitle">Every missed match and quiz question is saved here. Clear an item once you have revised it.</p><div class="section-head"><div><h2>${state.mistakes.length} items to revisit</h2><p>Use this list as your own weak-topic tracker.</p></div>${state.mistakes.length?'<button class="btn btn-quiet" data-action="clear-mistakes">Clear all</button>':''}</div>${state.mistakes.length?`<div class="mistake-list">${state.mistakes.slice().reverse().map(m=>`<article class="mistake-card"><div class="mistake-symbol">!</div><div class="mistake-content"><strong>${escapeHTML(m.question)}</strong><p>${escapeHTML(m.answer)}</p><small>${escapeHTML(m.world)} · ${escapeHTML(m.stage)} · ${escapeHTML(m.date)}</small></div><button data-clear-mistake="${m.id}">Revised ✓</button></article>`).join('')}</div>`:`<div class="empty-state"><div class="empty-icon">✦</div><h3>Your revision list is clear</h3><p>Play a challenge. Missed answers will appear here so you can focus your next revision session.</p><button class="btn btn-primary" data-action="home">Go to dashboard →</button></div>`}`;
  $$('[data-clear-mistake]').forEach(btn=>btn.addEventListener('click',()=>{state.mistakes=state.mistakes.filter(m=>m.id!==btn.dataset.clearMistake);saveState();renderMistakes();toast('Removed from your revision list.');}));
  $('[data-action="clear-mistakes"]')?.addEventListener('click',()=>{state.mistakes=[];saveState();renderMistakes();});
}
function renderProgress(){
  setCrumb('My progress');setActiveNav('progress');const total=allStages().length;const pct=Math.round(completedCount()/total*100);const accuracy=state.correct+state.wrong?Math.round(state.correct/(state.correct+state.wrong)*100):0;
  $('#app-content').innerHTML=`<div class="eyebrow">YOUR LEARNING ANALYTICS</div><h1 class="page-title">My progress</h1><p class="page-subtitle">A quick view of the topics you have practised and the challenges you have cleared. This data stays in this browser.</p><div class="stats-grid"><div class="stat-card"><div class="stat-top"><span>OVERALL COMPLETION</span><span class="stat-icon">✓</span></div><div class="stat-value">${pct}%</div><div class="stat-foot">${completedCount()} of ${total} stages cleared</div></div><div class="stat-card"><div class="stat-top"><span>TOTAL XP</span><span class="stat-icon">✦</span></div><div class="stat-value">${state.xp}</div><div class="stat-foot">Points earned through play</div></div><div class="stat-card"><div class="stat-top"><span>ANSWER ACCURACY</span><span class="stat-icon">◎</span></div><div class="stat-value">${accuracy}%</div><div class="stat-foot">${state.correct} correct / ${state.wrong} missed</div></div><div class="stat-card"><div class="stat-top"><span>REVISION ITEMS</span><span class="stat-icon">↻</span></div><div class="stat-value">${state.mistakes.length}</div><div class="stat-foot">Saved for another look</div></div></div><div class="progress-layout" style="margin-top:16px"><section class="progress-panel"><h3>World completion</h3>${worlds.map(w=>{const d=w.stages.filter(s=>stageDone(s.id)).length;const p=Math.round(d/w.stages.length*100);return `<div class="world-progress-row"><div class="world-progress-head"><span>${w.icon} ${w.title}</span><span>${d}/${w.stages.length} · ${p}%</span></div><div class="progress-track"><span style="width:${p}%;background:linear-gradient(90deg,${w.color},#a99aff)"></span></div></div>`;}).join('')}</section><section class="progress-panel"><h3>Milestones</h3><div class="achievement-grid"><div class="achievement"><span>🌱</span><strong>First steps</strong><small>${completedCount()>=1?'Unlocked':'Clear your first stage.'}</small></div><div class="achievement"><span>🧠</span><strong>Active recall</strong><small>${state.rounds>=5?'Unlocked':'Complete 5 challenge rounds.'}</small></div><div class="achievement"><span>🏆</span><strong>Consistent learner</strong><small>${completedCount()>=5?'Unlocked':'Clear 5 different stages.'}</small></div><div class="achievement"><span>✨</span><strong>Recall master</strong><small>${pct===100?'Unlocked':'Clear every stage across all worlds.'}</small></div></div><div class="source-note"><strong>Data privacy:</strong> Progress is saved in localStorage on this device. Clearing browser site data will reset your game progress.</div></section></div><div style="margin-top:17px"><button class="btn btn-quiet" id="reset-progress">Reset all progress</button></div>`;
  $('#reset-progress').addEventListener('click',()=>{if(confirm('Reset all Recall Quest progress, XP and wrong answers on this browser?')){state=defaultState();saveState();renderProgress();toast('Progress reset.');}});
}

// Global action delegation for dashboard and world screens.
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action;
  if(['round-small','round-full','restart','check-order','next-question','next-stage'].includes(action))return;
  if(action==='home')goNav('home');
  else if(action==='study')renderStudy('all');
  else if(action==='study-world')renderStudy(el.dataset.world||'all');
  else if(action==='mistakes')goNav('mistakes');
  else if(action==='progress')goNav('progress');
  else if(action==='world')renderWorld(el.dataset.world);
  else if(action==='play')startStage(el.dataset.world,el.dataset.stage);
  else if(action==='clear-mistakes'){state.mistakes=[];saveState();renderMistakes();}
});
$('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#sidebar')&&!e.target.closest('#mobile-menu'))$('#sidebar').classList.remove('open');});

// Restore global indicators and first screen.
updateGlobalStats();renderHome();
