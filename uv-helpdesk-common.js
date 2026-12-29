/* UV Studio — Common Help Desk (Main Site + Gift Store, rendu site-kum ore file)
   Quick Answers (164 Q&A apdiye) | Live Chat (Telegram, Website Live Chat).
   Tawk.to illa. Popup manual close (X) mattum dhaan — veliya tap / back /
   swipe / Esc la auto close aagadhu. Full English UI; Q&A content mattum
   pazhaya English+Tanglish mix apdiye. */
(function(){
'use strict';
var HELP_CHAT_URL='https://script.google.com/macros/s/AKfycbyADmXQW9cERQju2wXRyXjAuSluLbG9f-QAK4PEiVfLHZkbdfRq-J0cUYLC15sP-nA3sg/exec';
var WA='https://wa.me/917010744548?text='+encodeURIComponent('Hi UV Studio! I need help from the Website Help Desk.');
var SCRIPT_SRC=(document.currentScript&&document.currentScript.src)||'';
var BASE=SCRIPT_SRC?SCRIPT_SRC.replace(/[^\/]*(\?.*)?$/,''):'';
var DP=BASE+'diya-call-centre-dp.jpg';
var LS_S='uvHelpChatSessionV1',LS_N='uvHelpChatNameV1',LS_M='uvHelpChatMsgsV1';
var QA=[{"category":"Photography","service":"General","question":"What photography services do you have?","answer":"Sure! UV Studio la 12 services iruku: Wedding, Maternity, Birthday, Puberty, House Warming, Baby Shoot, Events, Pre-Wedding, Post-Wedding, Outdoor Shoot, Any Occasion and VFX works. Neenga enna function nu just sollunga, naanga plan pannidalam."},{"category":"Photography","service":"General","question":"How much does a photo shoot cost?","answer":"Starts Rs.5000/-, Exact Price depends on function type, duration and venue — fixed rate nu edhuvum kedayadhu. Neenga date, function and venue details WhatsApp 70107 44548 la anupunga, naanga exact quote ready panni solluvom."},{"category":"Photography","service":"General","question":"How to book a shoot?","answer":"Booking romba easy! Function date, time, venue address and unga contact number — indha details WhatsApp la anupunga. Date available na naanga udane confirm panniduvom."},{"category":"Photography","service":"General","question":"Is advance payment needed for booking?","answer":"Yes, date lock panna advance booking dhaan best, because popular muhurtham dates seekiram fill aayidum. Advance amount evlo nu booking time la clear-a confirm pannuvom."},{"category":"Photography","service":"General","question":"When will we get our photos?","answer":"Delivery time work poruthu maarum, so booking time laye eppo photos kedaikum nu naanga clear-a confirm pannuvom. Neenga date mattum munnadiye sollunga."},{"category":"Photography","service":"General","question":"Can we cancel or change the shoot date?","answer":"Yes But Before 2 Weeks from Event Date— Date change illa cancel panna seekiram WhatsApp or Call la sollunga. Vera date available na reschedule panna paakalam, terms ellam booking time la confirm pannuvom."},{"category":"Photography","service":"General","question":"Do you come to our venue / home?","answer":"Yes, of course! Neenga solra venue / veetuke vandhu shoot pannuvom. Venue address munnadiye anupunga, so time plan panna easy-a irukum."},{"category":"Photography","service":"General","question":"Do you do outstation shoots?","answer":"Outstation shoot-um pannalam, no problem. Neenga place um date um sollunga, Section Base Amount Calculate aagum + travel sethu quote ready panni solluvom."},{"category":"Photography","service":"Wedding Photography","question":"What do you need to book wedding photography?","answer":"Sure! Wedding booking ku kalyanam date & muhurtham time, venue address, functions list (Nichayathartham, Reception, Wedding), couple names and contact number — ivlo details irundha pothum."},{"category":"Photography","service":"Wedding Photography","question":"Do you cover reception and engagement also?","answer":"Yes, Nichayathartham, Reception, Wedding — ella function-um cover pannalam. Endha function ellam venum nu list anupunga, adhu base panni quote varum."},{"category":"Photography","service":"Wedding Photography","question":"Is album included in wedding package?","answer":"Album details package base panni maarum, so booking time la enna enna included nu clear-a solluvom. Neenga ellam check panni apram dhaan confirm pannunga."},{"category":"Photography","service":"Birthday Shoot","question":"What details are needed for a birthday shoot?","answer":"Birthday shoot ku date & time, venue address, kutty peru sollunga — naanga plan panniduvom."},{"category":"Photography","service":"Birthday Shoot","question":"Do you do cake smash shoots?","answer":"Yes! Cake smash, family portraits ellame cover panniduvom. Neenga kutty age um theme um sollunga, mathadhu ellam naanga paathukuvom."},{"category":"Photography","service":"Maternity Shoot","question":"When is the best time for a maternity shoot?","answer":"Usually 7-8th month dhaan best time for maternity shoot. Amma comfortable-a iruka madhri slow & relaxed shoot plan pannuvom — studio / outdoor / veedu, unga choice dhaan."},{"category":"Photography","service":"Baby Shoot","question":"When is the best time for a newborn baby shoot?","answer":"Newborn shoot na 5-15 days kulla dhaan best time. Baby oda mood dhaan first, avasaram kedayadhu — paathu paathu edupom. Props ellam namma kitta iruku."},{"category":"Photography","service":"House Warming","question":"Do you cover house warming (grahapravesam)?","answer":"Yes, house warming cover pannuvom! Date & pooja time, pudhu veetu address and family members count anupunga. Pooja start ku 30 mins munnadiye naanga vandhuduven. Min 1 1/2 section Calculate aagum"},{"category":"Photography","service":"Puberty Ceremony","question":"Do you shoot puberty ceremony functions?","answer":"Yes, puberty ceremony traditional + candid rendu style layum cover pannuvom. Neenga date, time, venue and ponnu peru details anupunga, pothum."},{"category":"Photography","service":"Pre-Wedding Shoot","question":"What is needed for a pre-wedding shoot?","answer":"Pre-wedding shoot ku shoot date, location (beach / park / studio — unga choice), couple names and evlo outfit set kondu varuveenga nu sollunga. Sunrise / sunset time na photos super-a varum!"},{"category":"Photography","service":"Post-Wedding Shoot","question":"Do you do post-wedding shoots?","answer":"Yes, post-wedding shoot-um pannuvom — kalyanam mudinju relaxed-a edukura shoot, album ku best pages idhu dhaan. Date, location and outfit details sollunga."},{"category":"Photography","service":"Outdoor Shoot","question":"Do you suggest outdoor shoot locations?","answer":"Locations naanga suggest pannuvom, illa unga choice irundhalum ok! Kaalai / saayandharam golden hour light dhaan outdoor ku best, adhu base panni plan pannalam."},{"category":"Photography","service":"Events Coverage","question":"Do you cover events like school functions and shop openings?","answer":"Yes, stage events, school functions, shop openings, corporate events — ellame cover pannuvom. Neenga event date, venue and evlo neram coverage venum nu sollunga."},{"category":"Photography","service":"VFX Works","question":"Do you do VFX or background change for photos/videos?","answer":"Yes, background change and cinematic effects madhri VFX works pannalam. Original photo / video file anupunga, enna effect venum nu sollunga — sample kaati approve panna apram dhaan final delivery."},{"category":"Photography","service":"General","question":"How can I contact UV Studio?","answer":"Contact us anytime! Call / WhatsApp: 70107 44548. Email: uvstudio100@gmail.com. Instagram: @uvstudiogifts. Website: uvstudiogifts.github.io"},{"category":"Event Booking","service":"General","question":"What is event booking at UV Studio?","answer":"Event Booking na, unga function / event ku date-a munnadiye book panni photography + coverage ella services-um oru idathula plan pandra service. Function details sollunga, date check panni confirm pannuvom."},{"category":"Event Booking","service":"General","question":"Which events can I book?","answer":"Wedding, Reception, Birthday, Puberty, House Warming, Baby Shower, School functions, Shop opening, Corporate events — enna event naalum sollunga, naanga plan pannidalam."},{"category":"Event Booking","service":"General","question":"How to check if my date is available?","answer":"Simple! Function date-a WhatsApp la anupunga, calendar check panni date free-a nu udane solluvom. Popular dates seekiram fill aayidum, so munnadiye kekuradhu nalladhu."},{"category":"Event Booking","service":"General","question":"How to confirm my event booking?","answer":"Date, time, venue and function details confirm panni advance pay panna booking lock aayidum. Ella details-um naanga WhatsApp la anupuvom, so clear-a irukum."},{"category":"Event Booking","service":"General","question":"How much advance should I pay?","answer":"Advance amount event type um services um poruthu maarum. Booking time la exact-a solluvom, neenga apram pay pannunga — no confusion."},{"category":"Event Booking","service":"General","question":"What details do you need for event booking?","answer":"Event booking ku event enna, date & time, venue address, evlo neram coverage venum, contact person peru & mobile number — ivlo details irundha pothum."},{"category":"Event Booking","service":"General","question":"Can I reschedule my event date?","answer":"Reschedule panna seekiram sollunga — pudhu date available na kandippa reschedule panna paakalam. Terms ellam booking time la confirm pannuvom."},{"category":"Event Booking","service":"General","question":"What if I cancel my booking?","answer":"Cancel panna udane WhatsApp la sollunga. Advance / refund details booking time la sonna terms base panni dhaan irukum, so ellam munnadiye clear-a irukum."},{"category":"Event Booking","service":"General","question":"Do you take last minute bookings?","answer":"Date free-a irundha last minute booking-um edukalam. Neenga call panni paarunga — mudinja kandippa help pannuvom."},{"category":"Event Booking","service":"General","question":"Do you come to venues outside the city?","answer":"Yes, outstation events-um cover pannalam. Neenga place um date um sollunga, travel sethu quote ready panni solluvom."},{"category":"Event Booking","service":"General","question":"Can I book only for a few hours?","answer":"Yes, full day illa just few hours — unga need base panni package plan pannalam. Neenga evlo neram venum nu sollunga, pothum."},{"category":"Event Booking","service":"General","question":"What services can I add with event booking?","answer":"Photography, video coverage, Cinematic, Candit,Addt. album, E-Album, VFX — unga event ku enna venumo ellam sethu plan pannalam. Requirement sollunga, quote ready aayidum."},{"category":"Event Booking","service":"General","question":"Do you do school and college events?","answer":"Yes, annual day, sports day, farewell madhri school / college events ellam cover pannuvom. Neenga event details & date anupunga, plan pannidalam."},{"category":"Event Booking","service":"General","question":"Do you cover shop opening and corporate events?","answer":"Yes, shop opening, office events, product launch ellame cover pannuvom. Neenga venue um timing um sollunga, naanga ready aayiduvom."},{"category":"Event Booking","service":"General","question":"How much does event booking cost?","answer":"Cost depends on event type, duration and services — fixed price kedayadhu. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Event Booking","service":"General","question":"When should I book my event?","answer":"Honestly, evlavo seekiram book pandringalo avlavo nalladhu — especially muhurtham & season dates ku. Date fix aanadhum udane WhatsApp pannunga."},{"category":"Event Booking","service":"General","question":"Will you reach the venue before the event starts?","answer":"Yes, setup & plan ku event start ku munnadiye naanga vandhuduven. Neenga start time-a correct-a sollunga, pothum."},{"category":"Event Booking","service":"General","question":"How to book an event on WhatsApp?","answer":"Easy! WhatsApp 70107 44548 la event peru, date and venue anupunga — date check panni quote & booking details reply pannuvom."},{"category":"Gifts","service":"General","question":"What gifts do you have?","answer":"Personalised gifts neraya iruku: Photo Frame, Magic Mug, Photo Cushion, LED Crystal Cube, Acrylic Clock, Resin Arts, Chocolate Explosion Box, Hand Casting, Craft Works — 690+ products catalogue la paarunga."},{"category":"Gifts","service":"General","question":"How to order a gift?","answer":"Ordering simple dhaan — gift select pannunga, WhatsApp la order confirm pannunga, UPI / Pay QR la payment pannunga. Design ready aanadhum quality photo anupuvom, neenga approve panna apram print + courier pannuvom."},{"category":"Gifts","service":"General","question":"How do I send my photo for the gift?","answer":"Photo send panna, nalla quality original photo-va WhatsApp 70107 44548 la anupunga. Blur photo venaam, because print clarity photo quality poruthu dhaan irukum."},{"category":"Gifts","service":"General","question":"What payment methods do you accept?","answer":"Payment easy — UPI / Pay QR la pay pannalam. Order confirm aanadhum QR details WhatsApp la anupuvom."},{"category":"Gifts","service":"General","question":"Is courier available? Will you deliver to my place?","answer":"Yes, courier panniduvom — courier charges extra dhaan. Address details order time la vaanguvom, so correct-a anupunga."},{"category":"Gifts","service":"General","question":"How many days will my gift take?","answer":"Delivery time gift type poruthu maarum, so order confirm pandra time laye exact days solluvom. Function date irundha konjam munnadiye order pannunga, safe."},{"category":"Gifts","service":"General","question":"Do you take bulk / corporate gift orders?","answer":"Yes, bulk orders edukalam! Neenga quantity um gift type um sollunga, adhu base panni best quote ready panni solluvom."},{"category":"Gifts","service":"General","question":"Can I customise the gift with name and message?","answer":"Yes, peru, message, date ellame customise pannalam. Enna varanum nu exact spelling la anupunga, appo dhaan print correct-a varum."},{"category":"Gifts","service":"Photo Frame","question":"What are the photo frame sizes and prices?","answer":"Frame Sizes &amp; Prices — Click here: https://uvstudiogifts.github.io/gifts/ Designing &amp; Courier charges extra."},{"category":"Gifts","service":"Photo Frame","question":"Which frame size is best for my photo?","answer":"Table/Desktop ku chinna size, wall ku periya size nalla irukum. Neenga photo anupunga, naanga best size suggest pannuvom."},{"category":"Gifts","service":"Photo Frame","question":"Can I see how the frame will look on a wall?","answer":"Yes, kandippa! App / WhatsApp la wall demo madhri preview kaatuvom — size select panna wall la eppadi irukum nu paathutu dhaan order pannalam."},{"category":"Gifts","service":"Resin Arts","question":"Do you make resin art gifts?","answer":"Yes, resin keychain, photo stand, frame ellame pannalam. Resin complete aaga 5-6 days aagum, so function/Present date munnadiye order pannunga. Price size base panni maarum."},{"category":"Gifts","service":"Resin Arts","question":"Can I preserve flowers in resin?","answer":"Yes, preserve panna vendiya poo / porul studio ku kondu vaanga illa courier pannunga. Design details WhatsApp la pesalam, plan pannidalam."},{"category":"Gifts","service":"Chocolate Explosion Box","question":"What is a chocolate explosion box?","answer":"Chocolate Explosion Box na photos + chocolates vecha surprise box — birthday / anniversary ku super gift! Evlo layers venum, ulla podavendiya photos and message anupunga. Price layers base panni maarum."},{"category":"Gifts","service":"Hand Casting","question":"Do you do hand casting?","answer":"Yes, couple / baby / family hand casting pannalam. Casting ku nerla varanum, so appointment ku WhatsApp la date fix pannunga."},{"category":"Gifts","service":"Craft Works","question":"Do you make craft gifts?","answer":"Yes, handmade craft works customise panni pannuvom. Enna madhri venum nu idea / sample photo anupunga, naanga quote solluvom."},{"category":"Gifts","service":"E-Album","question":"What is an E-Album?","answer":"E-Album na unga album pages-a online la password oda paakura digital album. Album link UV Studio tharuvaanga — password customer ku mattum, so ellaarukum share panna mudiyadhu, full private."},{"category":"Gifts","service":"General","question":"Can I order a gift for someone in another city?","answer":"Yes, kandippa! Avanga address ku courier panniduvom. Receiver peru, address and mobile number order time la anupunga, pothum."},{"category":"Gifts","service":"General","question":"Is gift wrapping available?","answer":"Yes, gift wrapping venum na order pandra time laye sollunga — sethu neat-a panniduvom."},{"category":"Editing","service":"General","question":"What editing services do you have?","answer":"Editing la photo editing, video editing, album design, reels / shorts editing, colour correction, background change & VFX — ella work-um pannuvom. Neenga enna work nu sollunga, pothum."},{"category":"Editing","service":"General","question":"How much does editing cost?","answer":"Editing price work type and photos / video length poruthu maarum. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Editing","service":"General","question":"How do I send my photos / videos for editing?","answer":"Files WhatsApp, Google Drive link, illa pen drive la anupalam. Periya video na Drive link dhaan best and easy."},{"category":"Editing","service":"General","question":"How many days will editing take?","answer":"Editing time work poruthu maarum — files paathadhum exact days solluvom. Urgent work na munnadiye sollunga, mudinja plan pannuvom."},{"category":"Editing","service":"Photo Editing","question":"Do you retouch and colour correct photos?","answer":"Yes, colour correction, skin retouch, brightness / contrast adjust ellame pannuvom. Sample photo anupunga, style pathi solluvom."},{"category":"Editing","service":"Photo Editing","question":"Can you change the background of a photo?","answer":"Yes, background change pannalam. Original photo anupunga, enna background venum nu sollunga — sample kaati approve panna apram dhaan final tharuven."},{"category":"Editing","service":"Photo Editing","question":"Can you restore old damaged photos?","answer":"Old photo restore panna, adha scan / photo eduthu anupunga. Evlo restore panna mudiyum nu paathu solluvom, apram dhaan work start pannuvom — honest-a solluvom."},{"category":"Editing","service":"Video Editing","question":"Do you edit wedding / function videos?","answer":"Yes, function videos edit panni highlights, teaser, full video madhri unga need ku ready pannuvom. Raw files anupunga, naanga quote solluvom."},{"category":"Editing","service":"Video Editing","question":"Do you make wedding teasers and highlights?","answer":"Yes, teaser & highlights video ready pannuvom. Music / style preference irundha sollunga, adhe madhri pannidalam."},{"category":"Editing","service":"Video Editing","question":"Do you edit reels and YouTube shorts?","answer":"Yes, Instagram reels and YouTube Shorts editing pannuvom. Video files um enna style venum nu anupunga, ready pannidalam."},{"category":"Editing","service":"Album Design","question":"Do you design wedding albums?","answer":"Yes, album design pannuvom — photos select panni anupunga. Design ready aanadhum proof kaatuvom, neenga approve panna print ku pogum."},{"category":"Editing","service":"General","question":"Will you show a sample before final delivery?","answer":"Yes, kandippa — sample / proof kaati neenga approve panna apram dhaan final delivery pannuvom. So no surprise, ellam clear."},{"category":"Editing","service":"General","question":"Can I ask for changes after seeing the edit?","answer":"Small corrections na sollunga, sethu panniduvom. Periya style change na work base panni munnadiye solluvom, so clear-a irukum."},{"category":"Editing","service":"General","question":"In what format will I get the final files?","answer":"Final files unga use ku etha format la tharuven — print na high quality, social media na adhu ku etha size. Enna use nu munnadiye sollunga."},{"category":"Editing","service":"General","question":"My files are very large. How to send them?","answer":"Large files na Google Drive / pen drive dhaan best. WhatsApp la anupina quality koraiyum, so print work ku original files anupunga."},{"category":"Editing","service":"VFX","question":"Do you do VFX for videos?","answer":"Yes, cinematic effects, background change madhri VFX works pannuvom. Video file anupunga, enna effect venum nu sollunga, plan pannalam."},{"category":"Editing","service":"General","question":"Do you edit photos taken by others / mobile photos?","answer":"Yes, mobile / vera photographer edutha photos-um edit pannalam. Neenga original file anupunga, pothum."},{"category":"Editing","service":"General","question":"How to start an editing work?","answer":"Start panna simple — WhatsApp la enna editing venum nu solli files anupunga. Paathutu price um time um confirm pannuvom, apram work start aagum."},{"category":"Graphic Designs","service":"General","question":"What design and printing services do you have?","answer":"Design & Printing la Visiting Cards, Pamphlets, Certificates, Letter Head, Posters, Invitations, Flex Printing, Vinyl Printing, LED Signage — design + print rendu me pannuvom."},{"category":"Graphic Designs","service":"General","question":"How much does design / printing cost?","answer":"Cost size, quantity and material poruthu maarum. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Graphic Designs","service":"General","question":"Will you show the design before printing?","answer":"Yes, design ready aanadhum WhatsApp la proof anupuvom — neenga approve panna apram dhaan print pogum. So mistake varadhu."},{"category":"Graphic Designs","service":"General","question":"I don't have a logo. Can you design one / design without logo?","answer":"No problem! Logo illana namma design panniduvom, illa logo illamaye neat-a design pannuvom. Neenga shop peru & details anupunga, pothum."},{"category":"Graphic Designs","service":"General","question":"Can you design in Tamil?","answer":"Yes, Tamil / English rendu language layum design pannalam. Text-a correct spelling la anupunga, appo dhaan print perfect-a varum."},{"category":"Graphic Designs","service":"Visiting Cards","question":"What do you need for visiting cards?","answer":"Visiting card ku peru & designation, mobile / WhatsApp number, shop peru & address, logo irundha adhu — ivlo venum. Quantity 500 / 1000 nu sollunga."},{"category":"Graphic Designs","service":"Pamphlets","question":"What do you need for pamphlet design?","answer":"Pamphlet ku offer / content text, photos irundha, shop peru, address, contact number, size & quantity anupunga — design ready pannidalam."},{"category":"Graphic Designs","service":"Certificates","question":"Do you print certificates?","answer":"Yes, certificates print pannuvom. Institution peru & logo, participants names list (Excel / Word file best), sign pandravanga peru & designation, quantity anupunga. Names spelling final-a check pannunga."},{"category":"Graphic Designs","service":"Letter Head","question":"What do you need for letter head printing?","answer":"Letter head ku firm / shop peru, address & phone, GST number irundha, logo irundha anupunga, quantity sollunga. Same design la bill book and envelope-um pannidalam."},{"category":"Graphic Designs","service":"Posters","question":"Do you design posters?","answer":"Yes, birthday, shop opening, election — ella poster-um design pannuvom. Main photo (nalla quality), text, size and quantity anupunga."},{"category":"Graphic Designs","service":"Invitations","question":"Do you design wedding invitations?","answer":"Yes, print invitation-um WhatsApp digital invitation-um design pannuvom. Names, date, time, venue, photos and Tamil / English endha language nu sollunga."},{"category":"Graphic Designs","service":"Flex Printing","question":"Do you do flex printing?","answer":"Yes, flex printing — shop board, birthday banner, function backdrop ellame pannuvom. Size adi la sollunga (eg: 6x4), design content & photos anupunga, fixing place details-um sollunga."},{"category":"Graphic Designs","service":"Vinyl Printing","question":"Do you do vinyl printing / stickers?","answer":"Yes, vinyl printing pannuvom — shop glass branding ku romba popular. Size, ottavendiya surface (glass / wall / board), design illa photo, quantity anupunga."},{"category":"Graphic Designs","service":"LED Signage","question":"Do you make LED name boards?","answer":"Yes, LED name boards pannuvom. Shop peru exact spelling, board size, board veika pora place oda photo, single / multi colour preference anupunga — size & cost accurate-a solluvom."},{"category":"Graphic Designs","service":"General","question":"How many days will printing take?","answer":"Printing time work & quantity poruthu maarum — order confirm pandra time la exact days solluvom. Urgent printing na munnadiye sollunga."},{"category":"Graphic Designs","service":"General","question":"Can I order printing on WhatsApp?","answer":"Yes, WhatsApp laye order pannalam! Details & files anupunga — proof anupuvom, approve panna print aagum. Delivery / courier-um pesalam."},{"category":"Graphic Designs","service":"General","question":"Do you deliver printed items?","answer":"Delivery / courier arrange panna mudiyum. Neenga place sollunga, order time la confirm pannuvom."},{"category":"Graphic Designs","service":"General","question":"Can you copy / redesign my old design?","answer":"Yes, old design photo / file anupunga — adhe style la illa pudhu style la redesign panniduvom, unga choice dhaan."},{"category":"Graphic Designs","service":"General","question":"What file format should I send photos in?","answer":"Print ku high quality original photo dhaan best. WhatsApp la vandha quality koraiyum, so mudinja original file / Drive la anupunga."},{"category":"App Develop","service":"General","question":"Do you develop mobile apps?","answer":"Yes, Android app develop pannuvom! Unga business ku enna madhri app venum nu sollunga, plan panni quote solluvom."},{"category":"App Develop","service":"General","question":"How much does it cost to develop an app?","answer":"App cost features poruthu maarum — fixed price kedayadhu. Neenga requirement details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"App Develop","service":"General","question":"How long will app development take?","answer":"App development time features & size poruthu maarum. Requirement full-a pesina apram realistic timeline solluvom, stage stage-a update tharuven."},{"category":"App Develop","service":"General","question":"What details do you need to start an app?","answer":"App start panna business enna, app la enna features venum, logo & colours, sample app irundha adhu — indha details WhatsApp la pesalam."},{"category":"App Develop","service":"General","question":"Do you make apps for shops and small businesses?","answer":"Yes, shop / studio / small business ku catalogue, order, booking, customer contact madhri features oda app pannalam. Unga business ku perfect-a irukum."},{"category":"App Develop","service":"General","question":"Will my app come on Play Store?","answer":"Yes, app Play Store la podalam — adhu ku thevaiyana details & process start time la clear-a solluvom. Illana APK direct share-um pannalam."},{"category":"App Develop","service":"General","question":"Can I get the APK directly without Play Store?","answer":"Yes, APK file direct-a tharuven — WhatsApp la customers ku share panni easy-a install panna sollalam."},{"category":"App Develop","service":"General","question":"Can you add WhatsApp order / call features in the app?","answer":"Yes, WhatsApp order button, call button, catalogue, photo upload madhri features unga need ku sethu pannalam."},{"category":"App Develop","service":"General","question":"Can you update my existing app?","answer":"Yes, existing app la correction / pudhu feature add panna mudiyuma nu paathu solluvom. Neenga app details anupunga, check pannalam."},{"category":"App Develop","service":"General","question":"Will you maintain the app after delivery?","answer":"Support & maintenance pathi delivery apram doubt venaam — start laye pesi clear panniduvom. Update venum na sollunga, plan pannalam."},{"category":"App Develop","service":"General","question":"Can I see a demo / prototype first?","answer":"Yes, prototype / demo mudinja kaati, neenga ok sonna apram dhaan full development start pannuvom. So first paathutu decide pannalam."},{"category":"App Develop","service":"General","question":"Do you develop iPhone (iOS) apps?","answer":"iOS pathi unga requirement sollunga — mudiyum / vera option enna nu honest-a solluvom, no false promise."},{"category":"App Develop","service":"General","question":"What if I want changes during development?","answer":"Development stage stage-a kaatuvom, corrections appopo sollunga. Scope kulla irundha sethu panniduvom, periya change na munnadiye pesiduvom."},{"category":"App Develop","service":"General","question":"Do I need to give content and photos for the app?","answer":"Yes, unga business photos, prices and details neenga thandha dhaan app correct-a varum. Enna enna venum nu list ready panni tharuven, easy-a irukum."},{"category":"App Develop","service":"General","question":"Is my business data safe in the app?","answer":"Unga data & customer details safe-a handle pandradhu dhaan namma policy. Enna data app la varum nu munnadiye clear-a pesiduvom."},{"category":"App Develop","service":"General","question":"How to start app development?","answer":"Start panna easy — WhatsApp la unga idea sollunga. Free-a discuss panni features list & quote ready panni tharuven, neenga ok sonna start pannuvom."},{"category":"PC Software Develop","service":"General","question":"Do you develop PC / computer software?","answer":"Yes, Windows PC ku unga business need ku etha software develop pannuvom. Neenga enna use nu sollunga, plan panni quote solluvom."},{"category":"PC Software Develop","service":"General","question":"What types of software do you make?","answer":"Billing, shop management, stock / inventory, customer records madhri business software unga requirement ku custom-a pannalam."},{"category":"PC Software Develop","service":"General","question":"How much does software development cost?","answer":"Software cost features poruthu maarum — fixed price kedayadhu. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"PC Software Develop","service":"General","question":"How long will it take to develop?","answer":"Development time features poruthu maarum. Full requirement pesina apram timeline solluvom, stage stage-a demo kaatuvom."},{"category":"PC Software Develop","service":"General","question":"What details do you need from me?","answer":"Software ku business la daily enna work nadakum, enna reports venum, yaar use pannuvanga — indha details sollunga, adhu base panni design pannuvom."},{"category":"PC Software Develop","service":"General","question":"Do you make billing software for shops?","answer":"Yes, shop billing software pannalam — bill print, daily sales report madhri features oda. Neenga unga shop flow sollunga, adhe madhri set pannuvom."},{"category":"PC Software Develop","service":"General","question":"Can you customise the software for my business?","answer":"Yes, full custom dhaan! Unga work style ku etha madhriye features set pannuvom, so use panna easy-a irukum."},{"category":"PC Software Develop","service":"General","question":"Will you install and set up the software?","answer":"Yes, unga system la install & setup panni, work pandradha check panni tharuven. Neenga tension venaam."},{"category":"PC Software Develop","service":"General","question":"Will you teach us how to use it?","answer":"Yes, use pandra vidham demo / training kudupom — unga staff kum clear-a solli tharuven."},{"category":"PC Software Develop","service":"General","question":"What if there is a problem after delivery?","answer":"Support pathi delivery time laye clear-a pesiduvom. Problem na WhatsApp / call la sollunga, check panni help pannuvom."},{"category":"PC Software Develop","service":"General","question":"Can you update / add features later?","answer":"Yes, apram pudhu feature venum na add panna mudiyuma nu paathu, cost & time solli panniduvom."},{"category":"PC Software Develop","service":"General","question":"Can you modify my existing software?","answer":"Existing software details anupunga — modify panna mudiyuma, illa pudhu dhaan better-a nu honest-a solluvom."},{"category":"PC Software Develop","service":"General","question":"Is my data safe? Do you provide backup options?","answer":"Data safety ku backup options software la sethu plan pannalam. Backup eppadi edukuradhu nu setup time la solli tharuven."},{"category":"PC Software Develop","service":"General","question":"Does the software work without internet?","answer":"Unga need base panni offline / online rendu madhriyum plan pannalam. Requirement time la detail-a pesalam."},{"category":"PC Software Develop","service":"General","question":"Can multiple staff use it at the same time?","answer":"Multi-user venum na adhu ku etha madhri design pannalam. Neenga evlo system / users nu sollunga, plan pannidalam."},{"category":"PC Software Develop","service":"General","question":"Can I see a demo before final payment / delivery?","answer":"Yes, stage stage-a demo kaatuvom — neenga check panni ok sonna apram dhaan final delivery. So ellam clear-a irukum."},{"category":"PC Software Develop","service":"General","question":"How to start software development?","answer":"Start panna WhatsApp la unga business & need sollunga. Discuss panni features list & quote tharuven, neenga ok sonna start pannuvom."},{"category":"Website Develop","service":"General","question":"Do you develop websites?","answer":"Yes, business website develop pannuvom! Unga business ku enna madhri site venum nu sollunga, plan panni quote solluvom."},{"category":"Website Develop","service":"General","question":"What types of websites do you make?","answer":"Business / shop website, portfolio, catalogue / product website, booking & enquiry website — unga need ku etha type plan pannalam."},{"category":"Website Develop","service":"General","question":"How much does a website cost?","answer":"Website cost pages & features poruthu maarum — fixed price kedayadhu. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Website Develop","service":"General","question":"How long will it take to make a website?","answer":"Website time pages & content ready aaguradhu poruthu maarum. Requirement pesina apram correct timeline solluvom."},{"category":"Website Develop","service":"General","question":"What details and content do you need from me?","answer":"Website ku business peru & details, logo, photos, services list & prices, contact details venum. Enna enna venum nu list ready panni tharuven, easy."},{"category":"Website Develop","service":"General","question":"Do I need a domain name and hosting?","answer":"Yes, website ku domain & hosting thevai. Illa na eppadi vaanguradhu nu guide pannuvom, cost details quote time la clear-a solluvom."},{"category":"Website Develop","service":"General","question":"Can you redesign my existing website?","answer":"Yes, redesign pannalam! Existing site link anupunga, enna change venum nu sollunga — paathutu quote solluvom."},{"category":"Website Develop","service":"General","question":"Will my website work on mobile phones?","answer":"Yes, kandippa — mobile la nalla theriyura madhri responsive-a dhaan design pannuvom. Most customers mobile la dhaan paarpaanga."},{"category":"Website Develop","service":"General","question":"Can customers contact me on WhatsApp from the website?","answer":"Yes, WhatsApp chat / order button, call button, enquiry form madhri features sethu pannalam — customers easy-a contact pannuvaanga."},{"category":"Website Develop","service":"General","question":"Can I update photos and prices on the website myself?","answer":"Unga site type base panni, neenga easy-a update pandra madhri setup panna mudiyuma nu solluvom. Update pandra vidhamum solli tharuven."},{"category":"Website Develop","service":"General","question":"Will you maintain the website after delivery?","answer":"Maintenance & support pathi start laye pesi clear panniduvom. Changes venum na sollunga, plan pannalam."},{"category":"Website Develop","service":"General","question":"Will my website come on Google search?","answer":"Google la varuradhuku thevaiyana basic SEO setup sethu pannuvom. Aana ranking time edukum, adhu yaarum guarantee panna mudiyadhu — honest-a solrom."},{"category":"Website Develop","service":"General","question":"Can you make an online shop / catalogue website?","answer":"Yes, products catalogue, price list, WhatsApp order madhri shop style site plan pannalam. Neenga products details anupunga, pothum."},{"category":"Website Develop","service":"General","question":"Do you write the text content for the website?","answer":"Yes, unga details base panni simple content ready panna help pannuvom. Final text neenga check panni ok sollunga, apram dhaan live pogum."},{"category":"Website Develop","service":"General","question":"What if I want changes after the website is ready?","answer":"Small changes na sollunga, sethu panniduvom. Periya pudhu section / feature na time & cost munnadiye solliduvom, so clear."},{"category":"Website Develop","service":"General","question":"How to start website development?","answer":"Start panna WhatsApp la unga business & idea sollunga. Discuss panni pages, features list & quote tharuven, neenga ok sonna start pannuvom."},{"category":"E-Sevai","service":"General","question":"What E-Sevai services do you have?","answer":"E-Sevai la Community, OBC, Income, Nativity, First Graduate, Unmarried, certificates, Patta / Chitta, Aadhaar services, Ration Card, Voter ID, PAN Card, Passport, E-Shram, Fssai, Udayam RegistrationOnline Application, Ticket Booking, Computer Service (print / xerox / scan) — ellame pannuvom."},{"category":"E-Sevai","service":"General","question":"What should I bring for E-Sevai work?","answer":"E-Sevai work ku original documents + 1 set xerox kondu vaanga. Endha certificate nu sonna, adhu ku thevaiyana documents list WhatsApp laye solliduvom."},{"category":"E-Sevai","service":"General","question":"How long will a certificate take?","answer":"Certificate time type poruthu maarum — apply pandra time la approximate days solluvom. Community Certificate ku approx 7-10 days aagum."},{"category":"E-Sevai","service":"General","question":"What is the service charge?","answer":"Government fees + service charge certificate poruthu maarum"},{"category":"E-Sevai","service":"Community Certificate","question":"What documents are needed for Community Certificate?","answer":"Community Certificate ku indha documents venum: Aadhaar Card, Ration Card / Smart Card, School TC illa Birth Certificate, Appa / Amma-oda Community Certificate, Address proof (EB bill / Voter ID), Passport size photo. Time approx 7-10 days."},{"category":"E-Sevai","service":"Community Certificate","question":"My child needs a Community Certificate for school. What to do?","answer":"Yes, school pasanga ku Community Certificate apply pannalam. School bonafide-um help aagum — Appa / Amma community certificate, TC, Aadhaar and Ration Card kondu vaanga, apply panniduvom."},{"category":"E-Sevai","service":"Income Certificate","question":"What documents are needed for Income Certificate?","answer":"Income Certificate ku indha documents venum: Aadhaar Card, Ration Card, Salary slip / Employer income letter (velai seiranga na), velai illadhavanga na Self-declaration, Address proof, Passport size photo. Kudumbathoda total income dhaan certificate la varum."},{"category":"E-Sevai","service":"Nativity Certificate","question":"What documents are needed for Nativity Certificate?","answer":"Nativity Certificate ku indha documents venum: Aadhaar Card, Ration Card, Birth Certificate illa School TC, Appa-Amma oda address proof, Passport size photo."},{"category":"E-Sevai","service":"First Graduate Certificate","question":"What documents are needed for First Graduate Certificate?","answer":"First Graduate Certificate ku indha documents venum: Aadhaar Card, Ration Card, Community Certificate, Income Certificate, School / College TC, and kudumbathula vera yarum graduate illa nu declaration. Scholarship & college admission ku romba use aagum."},{"category":"E-Sevai","service":"Patta / Chitta","question":"How to get Patta / Chitta copy or transfer?","answer":"Patta / Chitta ku indha documents venum: Aadhaar Card, Sale Deed copy, EC, Old Patta copy irundha, Survey number details. Land documents original verification ku kondu vaanga."},{"category":"E-Sevai","service":"Aadhaar Services","question":"Do you do Aadhaar corrections?","answer":"Yes, Aadhaar corrections pannuvom — Currently Address mattum (Active Reg.Mobile Number Must) Other correction allowed only at Govt.E-Service Center"},{"category":"E-Sevai","service":"Ration Card","question":"Do you do Ration Card (Smart Card) work?","answer":"Yes, Ration Card la pudhu card, peru add / remove ellame pannuvom. Kudumba members ellaaroda Aadhaar, address proof, income proof and family photo kondu vaanga."},{"category":"E-Sevai","service":"Online Application","question":"Can you apply online applications for me?","answer":"Yes, exam / job / college / scholarship applications apply pannuvom. Aadhaar, photo & signature, educational certificates, mobile & email ready-a veinga. Last date munnadiye vaanga, because kadaisi neram website slow aayidum."},{"category":"E-Sevai","service":"Ticket Booking","question":"Do you book bus / train / flight tickets?","answer":"Yes, ticket booking pannuvom! Pora & return date, from-to place, passenger names & age, mobile number anupunga — confirm aanadhum ticket WhatsApp la anupuvom."},{"category":"E-Sevai","service":"Computer Service","question":"Do you take printouts, xerox, scan and lamination?","answer":"Yes, printout / xerox / scan / lamination ellam pannuvom. Document soft copy pen drive / WhatsApp la anupunga, evlo copies venum nu sollunga."},{"category":"E-Sevai","service":"General","question":"Can I send documents on WhatsApp for E-Sevai?","answer":"Small work (print, application) ku documents WhatsApp la anupalam. Aana certificate work ku originals verification thevai, so nerla kondu varanum."},{"category":"E-Sevai","service":"General","question":"Where should I come for E-Sevai? / How to contact?","answer":"Just Call / WhatsApp 70107 44548 la endha work nu sollunga — enna documents kondu varanum nu list anupuvom, so time waste aagama vaanga."},{"category":"E-Sevai","service":"General","question":"Can you check my application status?","answer":"Yes, application number / details anupunga — status check panna mudinja kandippa paarthu solluvom."}];

function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function linkify(t){return esc(t).replace(/(https?:\/\/[^\s<]+|www\.[^\s<]+)/g,function(u){return '<a href="'+(u.indexOf('http')===0?u:'https://'+u)+'" target="_blank" rel="noopener">'+u+'</a>'})}
function timeStr(ts){var d=new Date(ts||Date.now());var h=d.getHours(),ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+String(d.getMinutes()).padStart(2,'0')+' '+ap}
function sessionId(){
 var s=store(LS_S);
 if(!s||!/^[A-Za-z0-9_-]{16,64}$/.test(s)){
  var a=new Uint8Array(18);
  if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);
  else for(var i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);
  s='hc'+Array.prototype.map.call(a,function(b){return('0'+b.toString(16)).slice(-2)}).join('');
  store(LS_S,s);
 }
 return s;
}
var sid=sessionId();

/* ---------- transport: fetch first, JSONP fallback ---------- */
var cbSeq=0;
function qsOf(p){return Object.keys(p).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(p[k])}).join('&')}
function fetchOnce(params,timeoutMs){
 return new Promise(function(resolve,reject){
  if(!window.fetch){reject(new Error('no-fetch'));return}
  var ctrl=null,timer=null;
  try{ctrl=new AbortController()}catch(e){}
  if(ctrl)timer=setTimeout(function(){try{ctrl.abort()}catch(e){}},timeoutMs||20000);
  fetch(HELP_CHAT_URL+'?'+qsOf(params)+'&_='+Date.now(),{method:'GET',mode:'cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl?ctrl.signal:undefined})
   .then(function(r){return r.text()})
   .then(function(txt){if(timer)clearTimeout(timer);var v;try{v=JSON.parse(txt)}catch(e){reject(new Error('bad-json'));return}resolve(v)})
   .catch(function(err){if(timer)clearTimeout(timer);reject(err)});
 });
}
function jsonpOnce(params,timeoutMs){
 return new Promise(function(resolve,reject){
  var cb='uvHelpCb'+(++cbSeq)+'_'+Date.now();
  var s=document.createElement('script'),done=false;
  var timer=setTimeout(function(){finish(new Error('timeout'))},timeoutMs||20000);
  function finish(err,val){if(done)return;done=true;clearTimeout(timer);
   try{delete window[cb]}catch(e){window[cb]=undefined}
   if(s.parentNode)s.parentNode.removeChild(s);
   if(err)reject(err);else resolve(val);}
  window[cb]=function(v){finish(null,v)};
  s.onerror=function(){finish(new Error('network'))};
  s.async=true;try{s.referrerPolicy='no-referrer'}catch(e){}
  s.src=HELP_CHAT_URL+'?'+qsOf(params)+'&callback='+cb+'&_='+Date.now();
  (document.head||document.documentElement).appendChild(s);
 });
}
function api(params,timeoutMs,retries){
 var left=(retries==null?1:retries);
 function attempt(){
  return fetchOnce(params,timeoutMs).catch(function(){return jsonpOnce(params,timeoutMs)})
   .catch(function(err){if(left<=0)throw err;left--;return new Promise(function(r){setTimeout(r,900)}).then(attempt)});
 }
 return attempt();
}

/* ---------- styles ---------- */
function injectCss(){
 if(document.getElementById('uvhdCss'))return;
 var st=document.createElement('style');st.id='uvhdCss';
 st.textContent=[
 '.uvhd-overlay{position:fixed;inset:0;z-index:2147483000;background:rgba(8,0,20,.72);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
 '.uvhd-overlay.show{display:flex}',
 '.uvhd-popup{width:min(560px,100%);height:min(92dvh,860px);background:linear-gradient(165deg,#2a064d,#120022 70%);color:#fff;border:1px solid rgba(167,139,250,.55);border-bottom:0;border-radius:28px 28px 0 0;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 -14px 44px rgba(0,0,0,.6);animation:uvhdUp .25s ease}',
 '@keyframes uvhdUp{from{transform:translateY(44px);opacity:.4}}',
 '.uvhd-popup.shake{animation:uvhdShake .35s}',
 '@keyframes uvhdShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}',
 '.uvhd-head{display:flex;align-items:center;gap:11px;background:linear-gradient(90deg,#4c1d95,#7c3aed 65%,#a21caf);padding:12px 14px;flex:none}',
 '.uvhd-dp{width:46px;height:46px;border-radius:50%;object-fit:cover;border:2px solid #fcd34d;flex:none;background:#fff}',
 '.uvhd-head-t{min-width:0}.uvhd-head-t b{display:block;font-size:16px;line-height:1.25}',
 '.uvhd-status{color:#4ade80;font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:6px}',
 '.uvhd-status i{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 7px #4ade80;flex:none}',
 '.uvhd-status.warn{color:#fde68a}.uvhd-status.warn i{background:#f59e0b;box-shadow:0 0 7px #f59e0b}',
 '.uvhd-x{margin-left:auto;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);color:#fff;width:38px;height:38px;border-radius:50%;cursor:pointer;flex:none;display:grid;place-items:center;padding:0}',
 '.uvhd-x svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round}',
 '.uvhd-tabs{display:flex;gap:10px;padding:14px 16px 4px;flex:none}',
 '.uvhd-tab{flex:1;padding:14px 6px;text-align:center;background:rgba(255,255,255,.13);border:1px solid rgba(167,139,250,.5);color:#fff;font-weight:800;cursor:pointer;border-radius:32px 12px;font-size:14.5px;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:8px}',
 '.uvhd-tab svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
 '.uvhd-tab.on{background:linear-gradient(135deg,#7c3aed,#ec4899);border-color:transparent;box-shadow:0 6px 18px rgba(236,72,153,.35)}',
 '.uvhd-dot{width:9px;height:9px;border-radius:50%;background:#4ade80;box-shadow:0 0 7px #4ade80;display:inline-block}',
 '.uvhd-body{flex:1;min-height:0;display:flex;flex-direction:column}',
 '.uvhd-sec{flex:1;min-height:0;display:none;flex-direction:column}',
 '.uvhd-sec.show{display:flex}',
 /* Quick Answers — Option 3: topics swipe, no All */
 '.uvhd-topics{display:flex;gap:8px;overflow-x:auto;padding:14px 16px 10px;scrollbar-width:none;-webkit-overflow-scrolling:touch;flex:none}',
 '.uvhd-topics::-webkit-scrollbar{display:none}',
 '.uvhd-chip{flex:0 0 auto;padding:9px 16px;background:rgba(255,255,255,.11);color:#fff;border:1px solid rgba(167,139,250,.55);font-weight:700;border-radius:32px 12px;font-size:13.5px;cursor:pointer;font-family:inherit}',
 '.uvhd-chip.on{background:linear-gradient(135deg,#f59e0b,#ec4899);border-color:transparent}',
 '.uvhd-swipe{color:#c4b5fd;font-size:11px;text-align:right;padding:0 18px;flex:none}',
 '.uvhd-count{color:#fcd34d;font-size:12.5px;font-weight:800;padding:8px 18px 2px;flex:none}',
 '.uvhd-qlist{flex:1;overflow-y:auto;padding:6px 16px 20px;-webkit-overflow-scrolling:touch}',
 '.uvhd-q{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2);padding:14px 16px;margin:9px 0;border-radius:32px 12px;cursor:pointer;text-align:left;width:100%;color:#fff;font-family:inherit;display:block}',
 '.uvhd-q b{font-size:14.5px;line-height:1.45;display:block;padding-right:22px;position:relative}',
 '.uvhd-q .arr{position:absolute;right:0;top:0;color:#fcd34d;font-size:15px;transition:transform .2s}',
 '.uvhd-q.open .arr{transform:rotate(90deg)}',
 '.uvhd-q .a{display:none;color:#ede9fe;font-size:13.5px;line-height:1.65;margin-top:10px;white-space:pre-line}',
 '.uvhd-q.open .a{display:block}',
 '.uvhd-q .a a{color:#fde68a;font-weight:700;word-break:break-all}',
 '.uvhd-acts{display:flex;gap:9px;margin-top:12px;flex-wrap:wrap}',
 '.uvhd-acts a{flex:1;min-width:130px;text-align:center;text-decoration:none;font-weight:800;font-size:13.5px;padding:11px 10px;border-radius:32px 12px;color:#fff}',
 '.uvhd-acts .w{background:linear-gradient(160deg,#2bd46b,#16a34a)}',
 '.uvhd-acts .c{background:rgba(255,255,255,.14);border:1px solid rgba(167,139,250,.6)}',
 /* Live Chat — WhatsApp look, site theme colours */
 '.uvhd-gate{padding:26px 22px;overflow-y:auto}',
 '.uvhd-gate h3{margin:0 0 6px;font-size:19px}.uvhd-gate p{color:#ddd6fe;font-size:13.5px;line-height:1.6;margin:0 0 8px}',
 '.uvhd-gate input{width:100%;box-sizing:border-box;padding:14px 16px;border-radius:32px 12px;border:2px solid #f59e0b;margin:12px 0 4px;font-size:15.5px;font-family:inherit;outline:none;color:#1c0b33}',
 '.uvhd-gate input.err{border-color:#ef4444}',
 '.uvhd-err{color:#fca5a5;font-size:12.5px;min-height:18px;font-weight:700}',
 '.uvhd-start{width:100%;padding:15px;border:0;border-radius:32px 12px;background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;font-weight:800;font-size:15.5px;cursor:pointer;font-family:inherit;margin-top:6px}',
 '.uvhd-msgs{flex:1;overflow-y:auto;padding:16px 14px 10px;background:radial-gradient(circle at 18% 8%,rgba(124,58,237,.28),transparent 46%),radial-gradient(circle at 88% 92%,rgba(236,72,153,.2),transparent 46%),#0b1026;-webkit-overflow-scrolling:touch}',
 '.uvhd-sys{align-self:center;background:rgba(255,255,255,.14);color:#ddd6fe;font-size:11.5px;padding:6px 13px;border-radius:999px;text-align:center;margin:0 auto 12px;width:fit-content;max-width:92%}',
 '.uvhd-line{display:flex;gap:7px;margin:9px 0;align-items:flex-end}',
 '.uvhd-bdp{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none;border:1.5px solid #fcd34d;background:#fff}',
 '.uvhd-bub{max-width:77%;padding:9px 12px 7px;border-radius:14px;font-size:14.5px;line-height:1.5;overflow-wrap:break-word;box-shadow:0 2px 7px rgba(0,0,0,.35)}',
 '.uvhd-bub.in{background:#fff;color:#1f2430;border-bottom-left-radius:3px}',
 '.uvhd-bub.out{background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;margin-left:auto;border-bottom-right-radius:3px}',
 '.uvhd-bub a{font-weight:700;word-break:break-all}.uvhd-bub.in a{color:#7c3aed}.uvhd-bub.out a{color:#fde68a}',
 '.uvhd-time{font-size:10.5px;opacity:.7;text-align:right;margin-top:3px;font-weight:600}',
 '.uvhd-typingline{color:#4ade80;font-size:12.5px;font-weight:700;padding:5px 16px 0;min-height:20px;background:#0b1026;flex:none}',
 '.uvhd-composer{display:flex;gap:9px;padding:11px 12px calc(11px + env(safe-area-inset-bottom,0px));background:#1e1b3a;flex:none;align-items:center}',
 '.uvhd-input{flex:1;min-width:0;border-radius:26px;border:1px solid rgba(167,139,250,.5);padding:13px 17px;font-size:15px;font-family:inherit;outline:none;color:#1c0b33;background:#fff}',
 '.uvhd-send{width:48px;height:48px;border-radius:50%;border:0;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;cursor:pointer;flex:none;display:grid;place-items:center;padding:0;box-shadow:0 5px 15px rgba(236,72,153,.4)}',
 '.uvhd-send svg{width:21px;height:21px;fill:none;stroke:#fff;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
 '.uvhd-send:disabled{opacity:.5;cursor:default}',
 '.uvhd-wa{display:block;text-align:center;padding:0 0 12px;background:#1e1b3a;color:#7bf0a8;font-size:13px;font-weight:800;text-decoration:none;flex:none}',
 /* Q&A layout fix: site global button pill (999px!important) must not oval the answer card */
 '.uvhd-overlay button{border-radius:32px 12px!important;box-sizing:border-box!important}',
 '.uvhd-overlay .uvhd-x,.uvhd-overlay .uvhd-send{border-radius:50%!important}',
 '.uvhd-q{border-radius:24px 10px!important;background:rgba(255,255,255,.09)!important;border:1px solid rgba(255,255,255,.2)!important;padding:16px!important;margin:10px 0!important;width:100%!important;box-shadow:none!important}',
 '.uvhd-q.open{background:rgba(255,255,255,.12)!important;border-color:rgba(252,211,77,.45)!important}',
 '.uvhd-q .a{font-size:14px!important;line-height:1.7!important;margin-top:12px!important;overflow-wrap:break-word}',
 '.uvhd-acts{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}',
 '.uvhd-acts a{min-width:0!important;border-radius:20px 8px!important;padding:12px 4px!important;font-size:12.5px!important;letter-spacing:-.2px;display:block;text-align:center;line-height:1.3;box-sizing:border-box;white-space:normal;overflow-wrap:normal;word-break:normal}',
 '.uvhd-overlay button,.uvhd-overlay a,.uvhd-overlay input{transform:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important}',
 '.uvhd-overlay button:hover,.uvhd-overlay button:active,.uvhd-overlay button:focus,.uvhd-overlay a:hover,.uvhd-overlay a:active{transform:none!important;filter:none!important}',
 '.uvhd-tab{background:rgba(255,255,255,.13)!important;border:1px solid rgba(167,139,250,.5)!important;color:#fff!important;box-shadow:none!important;padding:14px 6px!important;font-size:14.5px!important}',
 '.uvhd-tab.on{background:linear-gradient(135deg,#7c3aed,#ec4899)!important;border-color:transparent!important;box-shadow:0 6px 18px rgba(236,72,153,.35)!important}',
 '.uvhd-chip{background:rgba(255,255,255,.11)!important;border:1px solid rgba(167,139,250,.55)!important;color:#fff!important;box-shadow:none!important;padding:9px 16px!important;font-size:13.5px!important}',
 '.uvhd-chip.on{background:linear-gradient(135deg,#f59e0b,#ec4899)!important;border-color:transparent!important}',
 '.uvhd-x{background:rgba(255,255,255,.18)!important;border:1px solid rgba(255,255,255,.4)!important;color:#fff!important;box-shadow:none!important;padding:0!important}',
 '.uvhd-start{background:linear-gradient(135deg,#7c3aed,#ec4899)!important;border:0!important;color:#fff!important;box-shadow:none!important;padding:15px!important}',
 '.uvhd-send{background:linear-gradient(135deg,#f59e0b,#ec4899)!important;border:0!important;color:#fff!important;padding:0!important}',
 '.uvhd-gate input,.uvhd-input{background:#fff!important;color:#1c0b33!important;box-shadow:none!important}',
 '@media(min-width:640px){.uvhd-overlay{align-items:center}.uvhd-popup{border-radius:28px;border-bottom:1px solid rgba(167,139,250,.55);height:min(88dvh,840px)}}'
 ].join('\n');
 document.head.appendChild(st);
}

/* ---------- build UI ---------- */
var overlay=null,popup=null,statusEl=null,typingEl=null,msgsEl=null,inputEl=null,sendBtn=null,
    gateEl=null,chatWrapEl=null,tabQ=null,tabL=null,secQ=null,secL=null;
var isOpen=false,tab='quick',ready=false,checking=false,sending=false,polling=false,
    pollTimer=null,typingUntil=0,lastTypingPing=0,pushedState=false,errorUntil=0;
var msgs=[];try{msgs=JSON.parse(store(LS_M)||'[]')}catch(e){msgs=[]}
if(!Array.isArray(msgs))msgs=[];
var lastSeq=0;msgs.forEach(function(m){if(m.seq>lastSeq)lastSeq=m.seq});

var ICON_Q='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.8.3-.9 1-.9 1.7"/><circle cx="12" cy="17" r=".5"/></svg>';
var ICON_L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8 11h8M8 15h5"/></svg>';
var ICON_X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
var ICON_SEND='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>';

function topics(){
 var out=[];QA.forEach(function(r){if(out.indexOf(r.category)<0)out.push(r.category)});return out;
}
function build(){
 if(overlay)return;
 injectCss();
 overlay=document.createElement('div');overlay.className='uvhd-overlay';overlay.id='uvHelpDesk';
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-label','UV Studio Help Desk');
 overlay.innerHTML=
  '<div class="uvhd-popup">'+
   '<div class="uvhd-head"><img class="uvhd-dp" src="'+DP+'" alt="Diya — UV Studio customer care">'+
    '<div class="uvhd-head-t"><b>Diya · UV Studio Help Desk</b>'+
    '<span class="uvhd-status"><i></i><span class="uvhd-status-t">Online</span></span></div>'+
    '<button type="button" class="uvhd-x" aria-label="Close Help Desk">'+ICON_X+'</button></div>'+
   '<div class="uvhd-tabs" role="tablist">'+
    '<button type="button" class="uvhd-tab on" data-tab="quick" role="tab">'+ICON_Q+'Quick Answers</button>'+
    '<button type="button" class="uvhd-tab" data-tab="live" role="tab"><span class="uvhd-dot"></span>'+ICON_L+'Live Chat</button>'+
   '</div>'+
   '<div class="uvhd-body">'+
    '<section class="uvhd-sec show" data-sec="quick">'+
     '<div class="uvhd-topics"></div><div class="uvhd-swipe">Swipe for more topics ›</div>'+
     '<div class="uvhd-count"></div><div class="uvhd-qlist"></div>'+
    '</section>'+
    '<section class="uvhd-sec" data-sec="live">'+
     '<div class="uvhd-gate"><h3>Start Live Chat</h3>'+
      '<p>Chat with our Studio Team. Please enter your name to start.</p>'+
      '<input type="text" maxlength="60" placeholder="Your name" autocomplete="name" aria-label="Your name">'+
      '<div class="uvhd-err"></div>'+
      '<button type="button" class="uvhd-start">Start Chat</button></div>'+
     '<div class="uvhd-chatwrap" style="display:none;flex:1;min-height:0;flex-direction:column">'+
      '<div class="uvhd-msgs" aria-live="polite"></div>'+
      '<div class="uvhd-typingline"></div>'+
      '<div class="uvhd-composer"><input class="uvhd-input" type="text" maxlength="1000" placeholder="Type your message…" aria-label="Type your message">'+
      '<button type="button" class="uvhd-send" aria-label="Send message">'+ICON_SEND+'</button></div>'+
      '<a class="uvhd-wa" target="_blank" rel="noopener" href="'+WA+'">Or ask on WhatsApp</a>'+
     '</div>'+
    '</section>'+
   '</div>'+
  '</div>';
 document.body.appendChild(overlay);
 popup=overlay.querySelector('.uvhd-popup');
 statusEl=overlay.querySelector('.uvhd-status');
 typingEl=overlay.querySelector('.uvhd-typingline');
 msgsEl=overlay.querySelector('.uvhd-msgs');
 inputEl=overlay.querySelector('.uvhd-input');
 sendBtn=overlay.querySelector('.uvhd-send');
 gateEl=overlay.querySelector('.uvhd-gate');
 chatWrapEl=overlay.querySelector('.uvhd-chatwrap');
 tabQ=overlay.querySelector('[data-tab="quick"]');tabL=overlay.querySelector('[data-tab="live"]');
 secQ=overlay.querySelector('[data-sec="quick"]');secL=overlay.querySelector('[data-sec="live"]');

 overlay.querySelector('.uvhd-x').addEventListener('click',close);
 /* Force manual close: outside tap only shakes, never closes */
 overlay.addEventListener('click',function(e){if(e.target===overlay)shake()});
 tabQ.addEventListener('click',function(){showTab('quick')});
 tabL.addEventListener('click',function(){showTab('live')});

 /* Quick Answers topics */
 var topicsEl=overlay.querySelector('.uvhd-topics');
 topics().forEach(function(t,i){
  var b=document.createElement('button');b.type='button';b.className='uvhd-chip'+(i===0?' on':'');
  b.textContent=t;b.setAttribute('data-topic',t);
  b.addEventListener('click',function(){
   topicsEl.querySelectorAll('.uvhd-chip').forEach(function(c){c.classList.toggle('on',c===b)});
   renderQuestions(t);
  });
  topicsEl.appendChild(b);
 });
 renderQuestions(topics()[0]);

 /* Name gate — mandatory */
 var nameInput=gateEl.querySelector('input'),errEl=gateEl.querySelector('.uvhd-err');
 nameInput.value=store(LS_N)||'';
 function startChat(){
  var name=nameInput.value.trim();
  if(!name){nameInput.classList.add('err');errEl.textContent='Please enter your name.';nameInput.focus();return}
  nameInput.classList.remove('err');errEl.textContent='';
  store(LS_N,name);
  gateEl.style.display='none';chatWrapEl.style.display='flex';
  renderMsgs();checkReady().then(function(ok){if(ok)poll()});
  setTimeout(function(){inputEl.focus()},80);
 }
 gateEl.querySelector('.uvhd-start').addEventListener('click',startChat);
 nameInput.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();startChat()}});
 if(store(LS_N)){gateEl.style.display='none';chatWrapEl.style.display='flex'}

 sendBtn.addEventListener('click',send);
 inputEl.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send()}});
 inputEl.addEventListener('input',function(){
  var now=Date.now();
  if(now-lastTypingPing<3000)return;lastTypingPing=now;
  api({action:'helpChatTyping',session:sid,name:store(LS_N)||''},8000,0).catch(function(){});
 });
 renderMsgs();
}
function renderQuestions(topic){
 var list=overlay.querySelector('.uvhd-qlist'),count=overlay.querySelector('.uvhd-count');
 var rows=QA.filter(function(r){return r.category===topic});
 count.textContent=topic+' · '+rows.length+' questions';
 list.innerHTML='';
 rows.forEach(function(r){
  var b=document.createElement('button');b.type='button';b.className='uvhd-q';
  var waHref='https://wa.me/917010744548?text='+encodeURIComponent('Hi UV Studio! I have a question: '+r.question);
  b.innerHTML='<b>'+esc(r.question)+'<span class="arr">›</span></b>'+
   '<span class="a">'+linkify(r.answer)+
   '<span class="uvhd-acts"><a class="w" target="_blank" rel="noopener" href="'+waHref+'">Continue on WhatsApp</a>'+
   '<a class="c" href="tel:+917010744548">Call Us</a></span></span>';
  b.addEventListener('click',function(e){
   if(e.target.closest&&e.target.closest('a'))return;
   var was=b.classList.contains('open');
   list.querySelectorAll('.uvhd-q.open').forEach(function(q){q.classList.remove('open')});
   if(!was)b.classList.add('open');
  });
  list.appendChild(b);
 });
 list.scrollTop=0;
}
function setStatus(text,warn){
 if(!statusEl)return;
 statusEl.querySelector('.uvhd-status-t').textContent=text;
 statusEl.classList.toggle('warn',!!warn);
}
function showTab(name){
 tab=name;
 tabQ.classList.toggle('on',name==='quick');tabL.classList.toggle('on',name==='live');
 secQ.classList.toggle('show',name==='quick');secL.classList.toggle('show',name==='live');
 if(name==='live'&&store(LS_N)){checkReady();poll();setTimeout(function(){inputEl.focus()},80)}
}
function shake(){if(!popup)return;popup.classList.remove('shake');void popup.offsetWidth;popup.classList.add('shake')}

/* ---------- live chat ---------- */
function saveMsgs(){store(LS_M,JSON.stringify(msgs.filter(function(m){return m.seq>0}).slice(-60)))}
function renderMsgs(){
 if(!msgsEl)return;
 msgsEl.innerHTML='';
 var sys=document.createElement('div');sys.className='uvhd-sys';
 sys.textContent='Connected to UV Studio · Our Studio Team will reply here';
 msgsEl.appendChild(sys);
 var name=store(LS_N)||'';
 var g=document.createElement('div');g.className='uvhd-line';
 g.innerHTML='<img class="uvhd-bdp" src="'+DP+'" alt=""><div class="uvhd-bub in">Hello'+(name?' '+esc(name):'')+'! I am Diya from UV Studio. How can I help you?<div class="uvhd-time">UV Studio</div></div>';
 msgsEl.appendChild(g);
 msgs.forEach(function(m){
  var line=document.createElement('div');line.className='uvhd-line';
  if(m.who==='admin'){
   line.innerHTML='<img class="uvhd-bdp" src="'+DP+'" alt=""><div class="uvhd-bub in">'+linkify(m.text)+
    '<div class="uvhd-time">UV Studio · '+timeStr(m.ts)+'</div></div>';
  }else{
   line.innerHTML='<div class="uvhd-bub out">'+linkify(m.text)+
    '<div class="uvhd-time">'+timeStr(m.ts)+' ✓✓</div></div>';
  }
  msgsEl.appendChild(line);
 });
 msgsEl.scrollTop=msgsEl.scrollHeight;
}
function merge(incoming){
 if(!Array.isArray(incoming))return false;
 var changed=false,gotAdmin=false;
 incoming.forEach(function(m){
  if(!m||!m.seq||!m.text)return;
  if(m.seq>lastSeq)lastSeq=m.seq;
  var who=m.who==='admin'?'admin':'customer';
  var exists=msgs.some(function(x){return x.seq===m.seq&&x.who===who&&x.text===String(m.text)});
  if(!exists){
   /* optimistic temp bubble with same text -> replace it */
   var ti=-1;
   if(who==='customer')msgs.forEach(function(x,i){if(x.seq<0&&x.text===String(m.text))ti=i});
   if(ti>=0)msgs.splice(ti,1);
   msgs.push({seq:m.seq,who:who,text:String(m.text),ts:m.ts||Date.now()});
   changed=true;if(who==='admin')gotAdmin=true;
  }
 });
 if(changed){
  msgs.sort(function(a,b){return (a.seq-b.seq)||((a.ts||0)-(b.ts||0))});
  saveMsgs();renderMsgs();
  if(gotAdmin){typingUntil=0;setStatus('Online');if(typingEl)typingEl.textContent=''}
 }
 return changed;
}
function checkReady(){
 if(checking)return Promise.resolve(ready);
 checking=true;
 return api({action:'config'},15000,1).then(function(r){
  ready=!!(r&&r.ok&&r.helpChat);
  setStatus(ready?'Online':'Live Chat is being set up — please use WhatsApp',!ready);
  return ready;
 }).catch(function(){
  ready=false;setStatus('Connection problem — please use WhatsApp',true);return false;
 }).then(function(v){checking=false;return v});
}
function poll(){
 if(polling||!isOpen)return;
 polling=true;
 api({action:'helpChatPoll',session:sid,since:0},15000,0)
  .then(function(r){if(r&&r.ok){ready=true;if(Date.now()>typingUntil&&Date.now()>errorUntil)setStatus('Online');merge(r.messages)}})
  .catch(function(){})
  .then(function(){polling=false});
}
function send(){
 var text=inputEl.value.trim();
 var name=(store(LS_N)||'').trim();
 if(!text||sending)return;
 if(!name){gateEl.style.display='block';chatWrapEl.style.display='none';return}
 sending=true;sendBtn.disabled=true;
 inputEl.value='';
 /* instant bubble */
 msgs.push({seq:-Date.now(),who:'customer',text:text,ts:Date.now()});
 renderMsgs();
 errorUntil=0;
 setStatus('Sending...');
 var clientMsgId='cm'+Date.now()+'_'+Math.floor(Math.random()*1e9);
 function trySend(){
  return api({action:'helpChatSend',session:sid,clientMsgId:clientMsgId,name:name,text:text,
   page:(location.pathname+location.search).slice(0,120)},25000,0);
 }
 trySend().catch(function(){
  return api({action:'helpChatPoll',session:sid,since:0},15000,0).then(function(r){
   var landed=r&&r.ok&&(r.messages||[]).some(function(m){return m.who!=='admin'&&m.text===text});
   if(landed){merge(r.messages);return {ok:true}}
   return trySend();
  });
 }).then(function(r){
  if(r&&r.ok&&r.sent!==false){
   if(r.message)merge([r.message]);
   /* typing ONLY after Telegram confirm */
   setStatus('typing...');
   typingEl.textContent='Diya is typing...';
   typingUntil=Date.now()+25000;
   setTimeout(function(){if(Date.now()>=typingUntil&&Date.now()>errorUntil){setStatus('Online');typingEl.textContent=''}},25500);
   poll();
  }else{
   typingUntil=0;typingEl.textContent='';errorUntil=Date.now()+30000;
   setStatus((r&&r.error)||'Message could not be sent — please use WhatsApp',true);
  }
 }).catch(function(){
  typingUntil=0;typingEl.textContent='';errorUntil=Date.now()+30000;
  setStatus('Message could not be sent — please check your connection',true);
 }).then(function(){sending=false;sendBtn.disabled=false;inputEl.focus()});
}

/* ---------- open / close (manual force close only) ---------- */
function open(which){
 build();
 var tm=document.getElementById('topMenu');if(tm)tm.classList.remove('on');
 if(window.closeSheets)try{closeSheets()}catch(e){}
 overlay.classList.add('show');isOpen=true;
 document.documentElement.style.overflow='hidden';
 showTab(which==='live'?'live':'quick');
 if(!pushedState){try{history.pushState({uvhd:1},'');pushedState=true}catch(e){}}
 if(pollTimer)clearInterval(pollTimer);
 pollTimer=setInterval(function(){
  if(!isOpen||document.visibilityState!=='visible')return;
  if(tab==='live'&&store(LS_N))poll();
 },1500);
 if(store(LS_N)){checkReady();poll()}
}
function close(){
 if(!overlay)return;
 overlay.classList.remove('show');isOpen=false;
 document.documentElement.style.overflow='';
 if(pollTimer){clearInterval(pollTimer);pollTimer=null}
 if(pushedState){pushedState=false;try{history.back()}catch(e){}}
}
window.addEventListener('popstate',function(){
 if(isOpen){try{history.pushState({uvhd:1},'')}catch(e){}shake()}
 else pushedState=false;
});
document.addEventListener('keydown',function(e){
 if(isOpen&&e.key==='Escape')shake(); /* Esc close pannadhu — X mattum dhaan */
});
document.addEventListener('visibilitychange',function(){
 if(isOpen&&document.visibilityState==='visible'&&tab==='live')poll();
});

/* Old Help Desk triggers -> common popup (capture: pazhaya sheet open aagadhu) */
document.addEventListener('click',function(e){
 var t=e.target;
 if(!t||!t.closest)return;
 if(overlay&&overlay.contains(t))return;
 var trig=t.closest('[data-act="help"],#openLiveChat,[onclick*="helpSheet"],[onclick*="sheet-help"],[onclick*="openSheet(\'help\')"]');
 if(trig){e.preventDefault();e.stopPropagation();open(trig.id==='openLiveChat'?'live':'quick')}
},true);

window.UVHelpDesk={open:function(){open('quick')},openLive:function(){open('live')},close:close};
window.UVopenLiveChat=function(){open('live')};
})();
