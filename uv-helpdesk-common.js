/* UV Studio — Common Help Desk (Main Site + Gift Store, rendu site-kum ore file)
   Quick Answers (164 Q&A apdiye) | Live Chat (Moontalk Website Live Chat,
   Firebase project uv-studio-gifts, chats/openroom/messages).
   Popup manual close (X) mattum dhaan — veliya tap / back /
   swipe / Esc la auto close aagadhu. Full English UI; Q&A content mattum
   pazhaya English+Tanglish mix apdiye. */
(function(){
'use strict';
var FB_CONFIG={apiKey:"AIzaSyAImvsJ1C6b3QKL544QnwqFHArk6TsKtHg",authDomain:"uv-studio-gifts.firebaseapp.com",projectId:"uv-studio-gifts",messagingSenderId:"267887543173",appId:"1:267887543173:web:ec429ddc7cb66cda75faec",measurementId:"G-LJETQ24XY4"};
var PUSH_RELAY_URL='https://script.google.com/macros/s/AKfycbywMENHhyYLC1wTzlCTgAd4pQn3rXkF8KW-QKKpGMLp_QIYa0-2Ts_JVpd0N0UrThgb/exec';
var FS_DOCS='https://firestore.googleapis.com/v1/projects/uv-studio-gifts/databases/(default)/documents/chats/openroom/messages';
var FS_QUERY='https://firestore.googleapis.com/v1/projects/uv-studio-gifts/databases/(default)/documents/chats/openroom:runQuery';
var SCRIPT_SRC=(document.currentScript&&document.currentScript.src)||'';
var BASE=SCRIPT_SRC?SCRIPT_SRC.replace(/[^\/]*(\?.*)?$/,''):'';
var DP=BASE+'diya-call-centre-dp.jpg';
var LS_W='uvWebsiteChatV1',LS_M='uvHelpChatMsgsV1';
var QA=[{"category":"Photography","service":"General","question":"What photography services do you have?","answer":"Sure! UV Studio la 12 services iruku: Wedding, Maternity, Birthday, Puberty, House Warming, Baby Shoot, Events, Pre-Wedding, Post-Wedding, Outdoor Shoot, Any Occasion and VFX works. Neenga enna function nu just sollunga, naanga plan pannidalam."},{"category":"Photography","service":"General","question":"How much does a photo shoot cost?","answer":"Starts Rs.5000/-, Exact Price depends on function type, duration and venue — fixed rate nu edhuvum kedayadhu. Neenga date, function and venue details WhatsApp 70107 44548 la anupunga, naanga exact quote ready panni solluvom."},{"category":"Photography","service":"General","question":"How to book a shoot?","answer":"Booking romba easy! Function date, time, venue address and unga contact number — indha details WhatsApp la anupunga. Date available na naanga udane confirm panniduvom."},{"category":"Photography","service":"General","question":"Is advance payment needed for booking?","answer":"Yes, date lock panna advance booking dhaan best, because popular muhurtham dates seekiram fill aayidum. Advance amount evlo nu booking time la clear-a confirm pannuvom."},{"category":"Photography","service":"General","question":"When will we get our photos?","answer":"Delivery time work poruthu maarum, so booking time laye eppo photos kedaikum nu naanga clear-a confirm pannuvom. Neenga date mattum munnadiye sollunga."},{"category":"Photography","service":"General","question":"Can we cancel or change the shoot date?","answer":"Yes But Before 2 Weeks from Event Date— Date change illa cancel panna seekiram WhatsApp or Call la sollunga. Vera date available na reschedule panna paakalam, terms ellam booking time la confirm pannuvom."},{"category":"Photography","service":"General","question":"Do you come to our venue / home?","answer":"Yes, of course! Neenga solra venue / veetuke vandhu shoot pannuvom. Venue address munnadiye anupunga, so time plan panna easy-a irukum."},{"category":"Photography","service":"General","question":"Do you do outstation shoots?","answer":"Outstation shoot-um pannalam, no problem. Neenga place um date um sollunga, Section Base Amount Calculate aagum + travel sethu quote ready panni solluvom."},{"category":"Photography","service":"Wedding Photography","question":"What do you need to book wedding photography?","answer":"Sure! Wedding booking ku kalyanam date & muhurtham time, venue address, functions list (Nichayathartham, Reception, Wedding), couple names and contact number — ivlo details irundha pothum."},{"category":"Photography","service":"Wedding Photography","question":"Do you cover reception and engagement also?","answer":"Yes, Nichayathartham, Reception, Wedding — ella function-um cover pannalam. Endha function ellam venum nu list anupunga, adhu base panni quote varum."},{"category":"Photography","service":"Wedding Photography","question":"Is album included in wedding package?","answer":"Album details package base panni maarum, so booking time la enna enna included nu clear-a solluvom. Neenga ellam check panni apram dhaan confirm pannunga."},{"category":"Photography","service":"Birthday Shoot","question":"What details are needed for a birthday shoot?","answer":"Birthday shoot ku date & time, venue address, kutty peru sollunga — naanga plan panniduvom."},{"category":"Photography","service":"Birthday Shoot","question":"Do you do cake smash shoots?","answer":"Yes! Cake smash, family portraits ellame cover panniduvom. Neenga kutty age um theme um sollunga, mathadhu ellam naanga paathukuvom."},{"category":"Photography","service":"Maternity Shoot","question":"When is the best time for a maternity shoot?","answer":"Usually 7-8th month dhaan best time for maternity shoot. Amma comfortable-a iruka madhri slow & relaxed shoot plan pannuvom — studio / outdoor / veedu, unga choice dhaan."},{"category":"Photography","service":"Baby Shoot","question":"When is the best time for a newborn baby shoot?","answer":"Newborn shoot na 5-15 days kulla dhaan best time. Baby oda mood dhaan first, avasaram kedayadhu — paathu paathu edupom. Props ellam namma kitta iruku."},{"category":"Photography","service":"House Warming","question":"Do you cover house warming (grahapravesam)?","answer":"Yes, house warming cover pannuvom! Date & pooja time, pudhu veetu address and family members count anupunga. Pooja start ku 30 mins munnadiye naanga vandhuduven. Min 1 1/2 section Calculate aagum"},{"category":"Photography","service":"Puberty Ceremony","question":"Do you shoot puberty ceremony functions?","answer":"Yes, puberty ceremony traditional + candid rendu style layum cover pannuvom. Neenga date, time, venue and ponnu peru details anupunga, pothum."},{"category":"Photography","service":"Pre-Wedding Shoot","question":"What is needed for a pre-wedding shoot?","answer":"Pre-wedding shoot ku shoot date, location (beach / park / studio — unga choice), couple names and evlo outfit set kondu varuveenga nu sollunga. Sunrise / sunset time na photos super-a varum!"},{"category":"Photography","service":"Post-Wedding Shoot","question":"Do you do post-wedding shoots?","answer":"Yes, post-wedding shoot-um pannuvom — kalyanam mudinju relaxed-a edukura shoot, album ku best pages idhu dhaan. Date, location and outfit details sollunga."},{"category":"Photography","service":"Outdoor Shoot","question":"Do you suggest outdoor shoot locations?","answer":"Locations naanga suggest pannuvom, illa unga choice irundhalum ok! Kaalai / saayandharam golden hour light dhaan outdoor ku best, adhu base panni plan pannalam."},{"category":"Photography","service":"Events Coverage","question":"Do you cover events like school functions and shop openings?","answer":"Yes, stage events, school functions, shop openings, corporate events — ellame cover pannuvom. Neenga event date, venue and evlo neram coverage venum nu sollunga."},{"category":"Photography","service":"VFX Works","question":"Do you do VFX or background change for photos/videos?","answer":"Yes, background change and cinematic effects madhri VFX works pannalam. Original photo / video file anupunga, enna effect venum nu sollunga — sample kaati approve panna apram dhaan final delivery."},{"category":"Photography","service":"General","question":"How can I contact UV Studio?","answer":"Contact us anytime! Call / WhatsApp: 70107 44548. Email: uvstudio100@gmail.com. Instagram: @uvstudiogifts. Website: uvstudiogifts.github.io"},{"category":"Event Booking","service":"General","question":"What is event booking at UV Studio?","answer":"Event Booking na, unga function / event ku date-a munnadiye book panni photography + coverage ella services-um oru idathula plan pandra service. Function details sollunga, date check panni confirm pannuvom."},{"category":"Event Booking","service":"General","question":"Which events can I book?","answer":"Wedding, Reception, Birthday, Puberty, House Warming, Baby Shower, School functions, Shop opening, Corporate events — enna event naalum sollunga, naanga plan pannidalam."},{"category":"Event Booking","service":"General","question":"How to check if my date is available?","answer":"Simple! Function date-a WhatsApp la anupunga, calendar check panni date free-a nu udane solluvom. Popular dates seekiram fill aayidum, so munnadiye kekuradhu nalladhu."},{"category":"Event Booking","service":"General","question":"How to confirm my event booking?","answer":"Date, time, venue and function details confirm panni advance pay panna booking lock aayidum. Ella details-um naanga WhatsApp la anupuvom, so clear-a irukum."},{"category":"Event Booking","service":"General","question":"How much advance should I pay?","answer":"Advance amount event type um services um poruthu maarum. Booking time la exact-a solluvom, neenga apram pay pannunga — no confusion."},{"category":"Event Booking","service":"General","question":"What details do you need for event booking?","answer":"Event booking ku event enna, date & time, venue address, evlo neram coverage venum, contact person peru & mobile number — ivlo details irundha pothum."},{"category":"Event Booking","service":"General","question":"Can I reschedule my event date?","answer":"Reschedule panna seekiram sollunga — pudhu date available na kandippa reschedule panna paakalam. Terms ellam booking time la confirm pannuvom."},{"category":"Event Booking","service":"General","question":"What if I cancel my booking?","answer":"Cancel panna udane WhatsApp la sollunga. Advance / refund details booking time la sonna terms base panni dhaan irukum, so ellam munnadiye clear-a irukum."},{"category":"Event Booking","service":"General","question":"Do you take last minute bookings?","answer":"Date free-a irundha last minute booking-um edukalam. Neenga call panni paarunga — mudinja kandippa help pannuvom."},{"category":"Event Booking","service":"General","question":"Do you come to venues outside the city?","answer":"Yes, outstation events-um cover pannalam. Neenga place um date um sollunga, travel sethu quote ready panni solluvom."},{"category":"Event Booking","service":"General","question":"Can I book only for a few hours?","answer":"Yes, full day illa just few hours — unga need base panni package plan pannalam. Neenga evlo neram venum nu sollunga, pothum."},{"category":"Event Booking","service":"General","question":"What services can I add with event booking?","answer":"Photography, video coverage, Cinematic, Candit,Addt. album, E-Album, VFX — unga event ku enna venumo ellam sethu plan pannalam. Requirement sollunga, quote ready aayidum."},{"category":"Event Booking","service":"General","question":"Do you do school and college events?","answer":"Yes, annual day, sports day, farewell madhri school / college events ellam cover pannuvom. Neenga event details & date anupunga, plan pannidalam."},{"category":"Event Booking","service":"General","question":"Do you cover shop opening and corporate events?","answer":"Yes, shop opening, office events, product launch ellame cover pannuvom. Neenga venue um timing um sollunga, naanga ready aayiduvom."},{"category":"Event Booking","service":"General","question":"How much does event booking cost?","answer":"Cost depends on event type, duration and services — fixed price kedayadhu. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Event Booking","service":"General","question":"When should I book my event?","answer":"Honestly, evlavo seekiram book pandringalo avlavo nalladhu — especially muhurtham & season dates ku. Date fix aanadhum udane WhatsApp pannunga."},{"category":"Event Booking","service":"General","question":"Will you reach the venue before the event starts?","answer":"Yes, setup & plan ku event start ku munnadiye naanga vandhuduven. Neenga start time-a correct-a sollunga, pothum."},{"category":"Event Booking","service":"General","question":"How to book an event on WhatsApp?","answer":"Easy! WhatsApp 70107 44548 la event peru, date and venue anupunga — date check panni quote & booking details reply pannuvom."},{"category":"Gifts","service":"General","question":"What gifts do you have?","answer":"Personalised gifts neraya iruku: Photo Frame, Magic Mug, Photo Cushion, LED Crystal Cube, Acrylic Clock, Resin Arts, Chocolate Explosion Box, Hand Casting, Craft Works — 690+ products catalogue la paarunga."},{"category":"Gifts","service":"General","question":"How to order a gift?","answer":"Ordering simple dhaan — gift select pannunga, WhatsApp la order confirm pannunga, UPI / Pay QR la payment pannunga. Design ready aanadhum quality photo anupuvom, neenga approve panna apram print + courier pannuvom."},{"category":"Gifts","service":"General","question":"How do I send my photo for the gift?","answer":"Photo send panna, nalla quality original photo-va WhatsApp 70107 44548 la anupunga. Blur photo venaam, because print clarity photo quality poruthu dhaan irukum."},{"category":"Gifts","service":"General","question":"What payment methods do you accept?","answer":"Payment easy — UPI / Pay QR la pay pannalam. Order confirm aanadhum QR details WhatsApp la anupuvom."},{"category":"Gifts","service":"General","question":"Is courier available? Will you deliver to my place?","answer":"Yes, courier panniduvom — courier charges extra dhaan. Address details order time la vaanguvom, so correct-a anupunga."},{"category":"Gifts","service":"General","question":"How many days will my gift take?","answer":"Delivery time gift type poruthu maarum, so order confirm pandra time laye exact days solluvom. Function date irundha konjam munnadiye order pannunga, safe."},{"category":"Gifts","service":"General","question":"Do you take bulk / corporate gift orders?","answer":"Yes, bulk orders edukalam! Neenga quantity um gift type um sollunga, adhu base panni best quote ready panni solluvom."},{"category":"Gifts","service":"General","question":"Can I customise the gift with name and message?","answer":"Yes, peru, message, date ellame customise pannalam. Enna varanum nu exact spelling la anupunga, appo dhaan print correct-a varum."},{"category":"Gifts","service":"Photo Frame","question":"What are the photo frame sizes and prices?","answer":"Frame Sizes &amp; Prices — Click here: https://uvstudiogifts.github.io/gifts/ Designing &amp; Courier charges extra."},{"category":"Gifts","service":"Photo Frame","question":"Which frame size is best for my photo?","answer":"Table/Desktop ku chinna size, wall ku periya size nalla irukum. Neenga photo anupunga, naanga best size suggest pannuvom."},{"category":"Gifts","service":"Photo Frame","question":"Can I see how the frame will look on a wall?","answer":"Yes, kandippa! App / WhatsApp la wall demo madhri preview kaatuvom — size select panna wall la eppadi irukum nu paathutu dhaan order pannalam."},{"category":"Gifts","service":"Resin Arts","question":"Do you make resin art gifts?","answer":"Yes, resin keychain, photo stand, frame ellame pannalam. Resin complete aaga 5-6 days aagum, so function/Present date munnadiye order pannunga. Price size base panni maarum."},{"category":"Gifts","service":"Resin Arts","question":"Can I preserve flowers in resin?","answer":"Yes, preserve panna vendiya poo / porul studio ku kondu vaanga illa courier pannunga. Design details WhatsApp la pesalam, plan pannidalam."},{"category":"Gifts","service":"Chocolate Explosion Box","question":"What is a chocolate explosion box?","answer":"Chocolate Explosion Box na photos + chocolates vecha surprise box — birthday / anniversary ku super gift! Evlo layers venum, ulla podavendiya photos and message anupunga. Price layers base panni maarum."},{"category":"Gifts","service":"Hand Casting","question":"Do you do hand casting?","answer":"Yes, couple / baby / family hand casting pannalam. Casting ku nerla varanum, so appointment ku WhatsApp la date fix pannunga."},{"category":"Gifts","service":"Craft Works","question":"Do you make craft gifts?","answer":"Yes, handmade craft works customise panni pannuvom. Enna madhri venum nu idea / sample photo anupunga, naanga quote solluvom."},{"category":"Gifts","service":"E-Album","question":"What is an E-Album?","answer":"E-Album na unga album pages-a online la password oda paakura digital album. Album link UV Studio tharuvaanga — password customer ku mattum, so ellaarukum share panna mudiyadhu, full private."},{"category":"Gifts","service":"General","question":"Can I order a gift for someone in another city?","answer":"Yes, kandippa! Avanga address ku courier panniduvom. Receiver peru, address and mobile number order time la anupunga, pothum."},{"category":"Gifts","service":"General","question":"Is gift wrapping available?","answer":"Yes, gift wrapping venum na order pandra time laye sollunga — sethu neat-a panniduvom."},{"category":"Editing","service":"General","question":"What editing services do you have?","answer":"Editing la photo editing, video editing, album design, reels / shorts editing, colour correction, background change & VFX — ella work-um pannuvom. Neenga enna work nu sollunga, pothum."},{"category":"Editing","service":"General","question":"How much does editing cost?","answer":"Editing price work type and photos / video length poruthu maarum. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Editing","service":"General","question":"How do I send my photos / videos for editing?","answer":"Files WhatsApp, Google Drive link, illa pen drive la anupalam. Periya video na Drive link dhaan best and easy."},{"category":"Editing","service":"General","question":"How many days will editing take?","answer":"Editing time work poruthu maarum — files paathadhum exact days solluvom. Urgent work na munnadiye sollunga, mudinja plan pannuvom."},{"category":"Editing","service":"Photo Editing","question":"Do you retouch and colour correct photos?","answer":"Yes, colour correction, skin retouch, brightness / contrast adjust ellame pannuvom. Sample photo anupunga, style pathi solluvom."},{"category":"Editing","service":"Photo Editing","question":"Can you change the background of a photo?","answer":"Yes, background change pannalam. Original photo anupunga, enna background venum nu sollunga — sample kaati approve panna apram dhaan final tharuven."},{"category":"Editing","service":"Photo Editing","question":"Can you restore old damaged photos?","answer":"Old photo restore panna, adha scan / photo eduthu anupunga. Evlo restore panna mudiyum nu paathu solluvom, apram dhaan work start pannuvom — honest-a solluvom."},{"category":"Editing","service":"Video Editing","question":"Do you edit wedding / function videos?","answer":"Yes, function videos edit panni highlights, teaser, full video madhri unga need ku ready pannuvom. Raw files anupunga, naanga quote solluvom."},{"category":"Editing","service":"Video Editing","question":"Do you make wedding teasers and highlights?","answer":"Yes, teaser & highlights video ready pannuvom. Music / style preference irundha sollunga, adhe madhri pannidalam."},{"category":"Editing","service":"Video Editing","question":"Do you edit reels and YouTube shorts?","answer":"Yes, Instagram reels and YouTube Shorts editing pannuvom. Video files um enna style venum nu anupunga, ready pannidalam."},{"category":"Editing","service":"Album Design","question":"Do you design wedding albums?","answer":"Yes, album design pannuvom — photos select panni anupunga. Design ready aanadhum proof kaatuvom, neenga approve panna print ku pogum."},{"category":"Editing","service":"General","question":"Will you show a sample before final delivery?","answer":"Yes, kandippa — sample / proof kaati neenga approve panna apram dhaan final delivery pannuvom. So no surprise, ellam clear."},{"category":"Editing","service":"General","question":"Can I ask for changes after seeing the edit?","answer":"Small corrections na sollunga, sethu panniduvom. Periya style change na work base panni munnadiye solluvom, so clear-a irukum."},{"category":"Editing","service":"General","question":"In what format will I get the final files?","answer":"Final files unga use ku etha format la tharuven — print na high quality, social media na adhu ku etha size. Enna use nu munnadiye sollunga."},{"category":"Editing","service":"General","question":"My files are very large. How to send them?","answer":"Large files na Google Drive / pen drive dhaan best. WhatsApp la anupina quality koraiyum, so print work ku original files anupunga."},{"category":"Editing","service":"VFX","question":"Do you do VFX for videos?","answer":"Yes, cinematic effects, background change madhri VFX works pannuvom. Video file anupunga, enna effect venum nu sollunga, plan pannalam."},{"category":"Editing","service":"General","question":"Do you edit photos taken by others / mobile photos?","answer":"Yes, mobile / vera photographer edutha photos-um edit pannalam. Neenga original file anupunga, pothum."},{"category":"Editing","service":"General","question":"How to start an editing work?","answer":"Start panna simple — WhatsApp la enna editing venum nu solli files anupunga. Paathutu price um time um confirm pannuvom, apram work start aagum."},{"category":"Graphic Designs","service":"General","question":"What design and printing services do you have?","answer":"Design & Printing la Visiting Cards, Pamphlets, Certificates, Letter Head, Posters, Invitations, Flex Printing, Vinyl Printing, LED Signage — design + print rendu me pannuvom."},{"category":"Graphic Designs","service":"General","question":"How much does design / printing cost?","answer":"Cost size, quantity and material poruthu maarum. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Graphic Designs","service":"General","question":"Will you show the design before printing?","answer":"Yes, design ready aanadhum WhatsApp la proof anupuvom — neenga approve panna apram dhaan print pogum. So mistake varadhu."},{"category":"Graphic Designs","service":"General","question":"I don't have a logo. Can you design one / design without logo?","answer":"No problem! Logo illana namma design panniduvom, illa logo illamaye neat-a design pannuvom. Neenga shop peru & details anupunga, pothum."},{"category":"Graphic Designs","service":"General","question":"Can you design in Tamil?","answer":"Yes, Tamil / English rendu language layum design pannalam. Text-a correct spelling la anupunga, appo dhaan print perfect-a varum."},{"category":"Graphic Designs","service":"Visiting Cards","question":"What do you need for visiting cards?","answer":"Visiting card ku peru & designation, mobile / WhatsApp number, shop peru & address, logo irundha adhu — ivlo venum. Quantity 500 / 1000 nu sollunga."},{"category":"Graphic Designs","service":"Pamphlets","question":"What do you need for pamphlet design?","answer":"Pamphlet ku offer / content text, photos irundha, shop peru, address, contact number, size & quantity anupunga — design ready pannidalam."},{"category":"Graphic Designs","service":"Certificates","question":"Do you print certificates?","answer":"Yes, certificates print pannuvom. Institution peru & logo, participants names list (Excel / Word file best), sign pandravanga peru & designation, quantity anupunga. Names spelling final-a check pannunga."},{"category":"Graphic Designs","service":"Letter Head","question":"What do you need for letter head printing?","answer":"Letter head ku firm / shop peru, address & phone, GST number irundha, logo irundha anupunga, quantity sollunga. Same design la bill book and envelope-um pannidalam."},{"category":"Graphic Designs","service":"Posters","question":"Do you design posters?","answer":"Yes, birthday, shop opening, election — ella poster-um design pannuvom. Main photo (nalla quality), text, size and quantity anupunga."},{"category":"Graphic Designs","service":"Invitations","question":"Do you design wedding invitations?","answer":"Yes, print invitation-um WhatsApp digital invitation-um design pannuvom. Names, date, time, venue, photos and Tamil / English endha language nu sollunga."},{"category":"Graphic Designs","service":"Flex Printing","question":"Do you do flex printing?","answer":"Yes, flex printing — shop board, birthday banner, function backdrop ellame pannuvom. Size adi la sollunga (eg: 6x4), design content & photos anupunga, fixing place details-um sollunga."},{"category":"Graphic Designs","service":"Vinyl Printing","question":"Do you do vinyl printing / stickers?","answer":"Yes, vinyl printing pannuvom — shop glass branding ku romba popular. Size, ottavendiya surface (glass / wall / board), design illa photo, quantity anupunga."},{"category":"Graphic Designs","service":"LED Signage","question":"Do you make LED name boards?","answer":"Yes, LED name boards pannuvom. Shop peru exact spelling, board size, board veika pora place oda photo, single / multi colour preference anupunga — size & cost accurate-a solluvom."},{"category":"Graphic Designs","service":"General","question":"How many days will printing take?","answer":"Printing time work & quantity poruthu maarum — order confirm pandra time la exact days solluvom. Urgent printing na munnadiye sollunga."},{"category":"Graphic Designs","service":"General","question":"Can I order printing on WhatsApp?","answer":"Yes, WhatsApp laye order pannalam! Details & files anupunga — proof anupuvom, approve panna print aagum. Delivery / courier-um pesalam."},{"category":"Graphic Designs","service":"General","question":"Do you deliver printed items?","answer":"Delivery / courier arrange panna mudiyum. Neenga place sollunga, order time la confirm pannuvom."},{"category":"Graphic Designs","service":"General","question":"Can you copy / redesign my old design?","answer":"Yes, old design photo / file anupunga — adhe style la illa pudhu style la redesign panniduvom, unga choice dhaan."},{"category":"Graphic Designs","service":"General","question":"What file format should I send photos in?","answer":"Print ku high quality original photo dhaan best. WhatsApp la vandha quality koraiyum, so mudinja original file / Drive la anupunga."},{"category":"App Develop","service":"General","question":"Do you develop mobile apps?","answer":"Yes, Android app develop pannuvom! Unga business ku enna madhri app venum nu sollunga, plan panni quote solluvom."},{"category":"App Develop","service":"General","question":"How much does it cost to develop an app?","answer":"App cost features poruthu maarum — fixed price kedayadhu. Neenga requirement details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"App Develop","service":"General","question":"How long will app development take?","answer":"App development time features & size poruthu maarum. Requirement full-a pesina apram realistic timeline solluvom, stage stage-a update tharuven."},{"category":"App Develop","service":"General","question":"What details do you need to start an app?","answer":"App start panna business enna, app la enna features venum, logo & colours, sample app irundha adhu — indha details WhatsApp la pesalam."},{"category":"App Develop","service":"General","question":"Do you make apps for shops and small businesses?","answer":"Yes, shop / studio / small business ku catalogue, order, booking, customer contact madhri features oda app pannalam. Unga business ku perfect-a irukum."},{"category":"App Develop","service":"General","question":"Will my app come on Play Store?","answer":"Yes, app Play Store la podalam — adhu ku thevaiyana details & process start time la clear-a solluvom. Illana APK direct share-um pannalam."},{"category":"App Develop","service":"General","question":"Can I get the APK directly without Play Store?","answer":"Yes, APK file direct-a tharuven — WhatsApp la customers ku share panni easy-a install panna sollalam."},{"category":"App Develop","service":"General","question":"Can you add WhatsApp order / call features in the app?","answer":"Yes, WhatsApp order button, call button, catalogue, photo upload madhri features unga need ku sethu pannalam."},{"category":"App Develop","service":"General","question":"Can you update my existing app?","answer":"Yes, existing app la correction / pudhu feature add panna mudiyuma nu paathu solluvom. Neenga app details anupunga, check pannalam."},{"category":"App Develop","service":"General","question":"Will you maintain the app after delivery?","answer":"Support & maintenance pathi delivery apram doubt venaam — start laye pesi clear panniduvom. Update venum na sollunga, plan pannalam."},{"category":"App Develop","service":"General","question":"Can I see a demo / prototype first?","answer":"Yes, prototype / demo mudinja kaati, neenga ok sonna apram dhaan full development start pannuvom. So first paathutu decide pannalam."},{"category":"App Develop","service":"General","question":"Do you develop iPhone (iOS) apps?","answer":"iOS pathi unga requirement sollunga — mudiyum / vera option enna nu honest-a solluvom, no false promise."},{"category":"App Develop","service":"General","question":"What if I want changes during development?","answer":"Development stage stage-a kaatuvom, corrections appopo sollunga. Scope kulla irundha sethu panniduvom, periya change na munnadiye pesiduvom."},{"category":"App Develop","service":"General","question":"Do I need to give content and photos for the app?","answer":"Yes, unga business photos, prices and details neenga thandha dhaan app correct-a varum. Enna enna venum nu list ready panni tharuven, easy-a irukum."},{"category":"App Develop","service":"General","question":"Is my business data safe in the app?","answer":"Unga data & customer details safe-a handle pandradhu dhaan namma policy. Enna data app la varum nu munnadiye clear-a pesiduvom."},{"category":"App Develop","service":"General","question":"How to start app development?","answer":"Start panna easy — WhatsApp la unga idea sollunga. Free-a discuss panni features list & quote ready panni tharuven, neenga ok sonna start pannuvom."},{"category":"PC Software Develop","service":"General","question":"Do you develop PC / computer software?","answer":"Yes, Windows PC ku unga business need ku etha software develop pannuvom. Neenga enna use nu sollunga, plan panni quote solluvom."},{"category":"PC Software Develop","service":"General","question":"What types of software do you make?","answer":"Billing, shop management, stock / inventory, customer records madhri business software unga requirement ku custom-a pannalam."},{"category":"PC Software Develop","service":"General","question":"How much does software development cost?","answer":"Software cost features poruthu maarum — fixed price kedayadhu. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"PC Software Develop","service":"General","question":"How long will it take to develop?","answer":"Development time features poruthu maarum. Full requirement pesina apram timeline solluvom, stage stage-a demo kaatuvom."},{"category":"PC Software Develop","service":"General","question":"What details do you need from me?","answer":"Software ku business la daily enna work nadakum, enna reports venum, yaar use pannuvanga — indha details sollunga, adhu base panni design pannuvom."},{"category":"PC Software Develop","service":"General","question":"Do you make billing software for shops?","answer":"Yes, shop billing software pannalam — bill print, daily sales report madhri features oda. Neenga unga shop flow sollunga, adhe madhri set pannuvom."},{"category":"PC Software Develop","service":"General","question":"Can you customise the software for my business?","answer":"Yes, full custom dhaan! Unga work style ku etha madhriye features set pannuvom, so use panna easy-a irukum."},{"category":"PC Software Develop","service":"General","question":"Will you install and set up the software?","answer":"Yes, unga system la install & setup panni, work pandradha check panni tharuven. Neenga tension venaam."},{"category":"PC Software Develop","service":"General","question":"Will you teach us how to use it?","answer":"Yes, use pandra vidham demo / training kudupom — unga staff kum clear-a solli tharuven."},{"category":"PC Software Develop","service":"General","question":"What if there is a problem after delivery?","answer":"Support pathi delivery time laye clear-a pesiduvom. Problem na WhatsApp / call la sollunga, check panni help pannuvom."},{"category":"PC Software Develop","service":"General","question":"Can you update / add features later?","answer":"Yes, apram pudhu feature venum na add panna mudiyuma nu paathu, cost & time solli panniduvom."},{"category":"PC Software Develop","service":"General","question":"Can you modify my existing software?","answer":"Existing software details anupunga — modify panna mudiyuma, illa pudhu dhaan better-a nu honest-a solluvom."},{"category":"PC Software Develop","service":"General","question":"Is my data safe? Do you provide backup options?","answer":"Data safety ku backup options software la sethu plan pannalam. Backup eppadi edukuradhu nu setup time la solli tharuven."},{"category":"PC Software Develop","service":"General","question":"Does the software work without internet?","answer":"Unga need base panni offline / online rendu madhriyum plan pannalam. Requirement time la detail-a pesalam."},{"category":"PC Software Develop","service":"General","question":"Can multiple staff use it at the same time?","answer":"Multi-user venum na adhu ku etha madhri design pannalam. Neenga evlo system / users nu sollunga, plan pannidalam."},{"category":"PC Software Develop","service":"General","question":"Can I see a demo before final payment / delivery?","answer":"Yes, stage stage-a demo kaatuvom — neenga check panni ok sonna apram dhaan final delivery. So ellam clear-a irukum."},{"category":"PC Software Develop","service":"General","question":"How to start software development?","answer":"Start panna WhatsApp la unga business & need sollunga. Discuss panni features list & quote tharuven, neenga ok sonna start pannuvom."},{"category":"Website Develop","service":"General","question":"Do you develop websites?","answer":"Yes, business website develop pannuvom! Unga business ku enna madhri site venum nu sollunga, plan panni quote solluvom."},{"category":"Website Develop","service":"General","question":"What types of websites do you make?","answer":"Business / shop website, portfolio, catalogue / product website, booking & enquiry website — unga need ku etha type plan pannalam."},{"category":"Website Develop","service":"General","question":"How much does a website cost?","answer":"Website cost pages & features poruthu maarum — fixed price kedayadhu. Neenga details WhatsApp 70107 44548 la anupunga, naanga exact quote solluvom."},{"category":"Website Develop","service":"General","question":"How long will it take to make a website?","answer":"Website time pages & content ready aaguradhu poruthu maarum. Requirement pesina apram correct timeline solluvom."},{"category":"Website Develop","service":"General","question":"What details and content do you need from me?","answer":"Website ku business peru & details, logo, photos, services list & prices, contact details venum. Enna enna venum nu list ready panni tharuven, easy."},{"category":"Website Develop","service":"General","question":"Do I need a domain name and hosting?","answer":"Yes, website ku domain & hosting thevai. Illa na eppadi vaanguradhu nu guide pannuvom, cost details quote time la clear-a solluvom."},{"category":"Website Develop","service":"General","question":"Can you redesign my existing website?","answer":"Yes, redesign pannalam! Existing site link anupunga, enna change venum nu sollunga — paathutu quote solluvom."},{"category":"Website Develop","service":"General","question":"Will my website work on mobile phones?","answer":"Yes, kandippa — mobile la nalla theriyura madhri responsive-a dhaan design pannuvom. Most customers mobile la dhaan paarpaanga."},{"category":"Website Develop","service":"General","question":"Can customers contact me on WhatsApp from the website?","answer":"Yes, WhatsApp chat / order button, call button, enquiry form madhri features sethu pannalam — customers easy-a contact pannuvaanga."},{"category":"Website Develop","service":"General","question":"Can I update photos and prices on the website myself?","answer":"Unga site type base panni, neenga easy-a update pandra madhri setup panna mudiyuma nu solluvom. Update pandra vidhamum solli tharuven."},{"category":"Website Develop","service":"General","question":"Will you maintain the website after delivery?","answer":"Maintenance & support pathi start laye pesi clear panniduvom. Changes venum na sollunga, plan pannalam."},{"category":"Website Develop","service":"General","question":"Will my website come on Google search?","answer":"Google la varuradhuku thevaiyana basic SEO setup sethu pannuvom. Aana ranking time edukum, adhu yaarum guarantee panna mudiyadhu — honest-a solrom."},{"category":"Website Develop","service":"General","question":"Can you make an online shop / catalogue website?","answer":"Yes, products catalogue, price list, WhatsApp order madhri shop style site plan pannalam. Neenga products details anupunga, pothum."},{"category":"Website Develop","service":"General","question":"Do you write the text content for the website?","answer":"Yes, unga details base panni simple content ready panna help pannuvom. Final text neenga check panni ok sollunga, apram dhaan live pogum."},{"category":"Website Develop","service":"General","question":"What if I want changes after the website is ready?","answer":"Small changes na sollunga, sethu panniduvom. Periya pudhu section / feature na time & cost munnadiye solliduvom, so clear."},{"category":"Website Develop","service":"General","question":"How to start website development?","answer":"Start panna WhatsApp la unga business & idea sollunga. Discuss panni pages, features list & quote tharuven, neenga ok sonna start pannuvom."},{"category":"E-Sevai","service":"General","question":"What E-Sevai services do you have?","answer":"E-Sevai la Community, OBC, Income, Nativity, First Graduate, Unmarried, certificates, Patta / Chitta, Aadhaar services, Ration Card, Voter ID, PAN Card, Passport, E-Shram, Fssai, Udayam RegistrationOnline Application, Ticket Booking, Computer Service (print / xerox / scan) — ellame pannuvom."},{"category":"E-Sevai","service":"General","question":"What should I bring for E-Sevai work?","answer":"E-Sevai work ku original documents + 1 set xerox kondu vaanga. Endha certificate nu sonna, adhu ku thevaiyana documents list WhatsApp laye solliduvom."},{"category":"E-Sevai","service":"General","question":"How long will a certificate take?","answer":"Certificate time type poruthu maarum — apply pandra time la approximate days solluvom. Community Certificate ku approx 7-10 days aagum."},{"category":"E-Sevai","service":"General","question":"What is the service charge?","answer":"Government fees + service charge certificate poruthu maarum"},{"category":"E-Sevai","service":"Community Certificate","question":"What documents are needed for Community Certificate?","answer":"Community Certificate ku indha documents venum: Aadhaar Card, Ration Card / Smart Card, School TC illa Birth Certificate, Appa / Amma-oda Community Certificate, Address proof (EB bill / Voter ID), Passport size photo. Time approx 7-10 days."},{"category":"E-Sevai","service":"Community Certificate","question":"My child needs a Community Certificate for school. What to do?","answer":"Yes, school pasanga ku Community Certificate apply pannalam. School bonafide-um help aagum — Appa / Amma community certificate, TC, Aadhaar and Ration Card kondu vaanga, apply panniduvom."},{"category":"E-Sevai","service":"Income Certificate","question":"What documents are needed for Income Certificate?","answer":"Income Certificate ku indha documents venum: Aadhaar Card, Ration Card, Salary slip / Employer income letter (velai seiranga na), velai illadhavanga na Self-declaration, Address proof, Passport size photo. Kudumbathoda total income dhaan certificate la varum."},{"category":"E-Sevai","service":"Nativity Certificate","question":"What documents are needed for Nativity Certificate?","answer":"Nativity Certificate ku indha documents venum: Aadhaar Card, Ration Card, Birth Certificate illa School TC, Appa-Amma oda address proof, Passport size photo."},{"category":"E-Sevai","service":"First Graduate Certificate","question":"What documents are needed for First Graduate Certificate?","answer":"First Graduate Certificate ku indha documents venum: Aadhaar Card, Ration Card, Community Certificate, Income Certificate, School / College TC, and kudumbathula vera yarum graduate illa nu declaration. Scholarship & college admission ku romba use aagum."},{"category":"E-Sevai","service":"Patta / Chitta","question":"How to get Patta / Chitta copy or transfer?","answer":"Patta / Chitta ku indha documents venum: Aadhaar Card, Sale Deed copy, EC, Old Patta copy irundha, Survey number details. Land documents original verification ku kondu vaanga."},{"category":"E-Sevai","service":"Aadhaar Services","question":"Do you do Aadhaar corrections?","answer":"Yes, Aadhaar corrections pannuvom — Currently Address mattum (Active Reg.Mobile Number Must) Other correction allowed only at Govt.E-Service Center"},{"category":"E-Sevai","service":"Ration Card","question":"Do you do Ration Card (Smart Card) work?","answer":"Yes, Ration Card la pudhu card, peru add / remove ellame pannuvom. Kudumba members ellaaroda Aadhaar, address proof, income proof and family photo kondu vaanga."},{"category":"E-Sevai","service":"Online Application","question":"Can you apply online applications for me?","answer":"Yes, exam / job / college / scholarship applications apply pannuvom. Aadhaar, photo & signature, educational certificates, mobile & email ready-a veinga. Last date munnadiye vaanga, because kadaisi neram website slow aayidum."},{"category":"E-Sevai","service":"Ticket Booking","question":"Do you book bus / train / flight tickets?","answer":"Yes, ticket booking pannuvom! Pora & return date, from-to place, passenger names & age, mobile number anupunga — confirm aanadhum ticket WhatsApp la anupuvom."},{"category":"E-Sevai","service":"Computer Service","question":"Do you take printouts, xerox, scan and lamination?","answer":"Yes, printout / xerox / scan / lamination ellam pannuvom. Document soft copy pen drive / WhatsApp la anupunga, evlo copies venum nu sollunga."},{"category":"E-Sevai","service":"General","question":"Can I send documents on WhatsApp for E-Sevai?","answer":"Small work (print, application) ku documents WhatsApp la anupalam. Aana certificate work ku originals verification thevai, so nerla kondu varanum."},{"category":"E-Sevai","service":"General","question":"Where should I come for E-Sevai? / How to contact?","answer":"Just Call / WhatsApp 70107 44548 la endha work nu sollunga — enna documents kondu varanum nu list anupuvom, so time waste aagama vaanga."},{"category":"E-Sevai","service":"General","question":"Can you check my application status?","answer":"Yes, application number / details anupunga — status check panna mudinja kandippa paarthu solluvom."}];

function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function linkify(t){return esc(t).replace(/(https?:\/\/[^\s<]+|www\.[^\s<]+)/g,function(u){return '<a href="'+(u.indexOf('http')===0?u:'https://'+u)+'" target="_blank" rel="noopener">'+u+'</a>'})}
function timeStr(ts){var d=new Date(ts||Date.now());var h=d.getHours(),ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+String(d.getMinutes()).padStart(2,'0')+' '+ap}
function tsNum(v){
 if(typeof v==='number')return v;
 if(v&&typeof v.toMillis==='function')return v.toMillis();
 if(v&&typeof v.seconds==='number')return v.seconds*1000;
 return 0;
}
function chatSession(){
 try{var o=JSON.parse(store(LS_W)||'null');if(o&&o.sessionId&&o.name)return o}catch(e){}
 return null;
}
function chatName(){var o=chatSession();return o?o.name:''}
function sid(){var o=chatSession();return o?o.sessionId:''}
function newSessionId(){
 var a=new Uint8Array(16);
 if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);
 else for(var i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);
 return 'ws'+Array.prototype.map.call(a,function(b){return('0'+b.toString(16)).slice(-2)}).join('');
}
function randPart(){return Math.random().toString(36).slice(2,10)}

/* ---------- transport: Firestore SDK onSnapshot, REST poll fallback ----------
   Same project + collection as Moontalk: chats/openroom/messages.
   Session doc: website-chat-<sessionId> (type website-chat).
   Message doc: website-msg-<sessionId>-<ts>-<rand> (type website-msg). */
var fb=null,db=null,msgsCol=null,fbPromise=null,fbFailedAt=0;
var unsubMsgs=null,unsubSession=null,listeningSid='';
var sessionState=null,sessionKnown=false,blocked=false,closedRemote=false;
var pushEndpoints=null,pushEndpointsAt=0;
var sendTimes=[],lastSendAt=0,lastReadMarkAt=0,lastMarkedAdminTs=0,typingClearTimer=null;

function ensureFb(){
 if(db)return Promise.resolve(true);
 if(fbPromise)return fbPromise;
 if(fbFailedAt&&Date.now()-fbFailedAt<60000)return Promise.reject(new Error('sdk-unavailable'));
 fbPromise=Promise.all([
  import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js')
 ]).then(function(mods){
  var app;
  try{app=mods[0].initializeApp(FB_CONFIG,'uv-website-chat')}
  catch(e){app=mods[0].getApp('uv-website-chat')}
  fb=mods[1];db=fb.getFirestore(app);
  msgsCol=fb.collection(db,'chats','openroom','messages');
  return true;
 }).catch(function(err){fbPromise=null;fbFailedAt=Date.now();throw err});
 return fbPromise;
}
function docRef(id){return fb.doc(db,'chats','openroom','messages',id)}

/* REST fallback helpers (Firestore REST, same collection) */
function fsEnc(v){
 if(typeof v==='string')return{stringValue:v};
 if(typeof v==='boolean')return{booleanValue:v};
 if(typeof v==='number')return{integerValue:String(Math.round(v))};
 return{stringValue:String(v)};
}
function fsDec(fields){
 var out={};if(!fields)return out;
 Object.keys(fields).forEach(function(k){
  var f=fields[k];
  if('stringValue' in f)out[k]=f.stringValue;
  else if('booleanValue' in f)out[k]=f.booleanValue;
  else if('integerValue' in f)out[k]=Number(f.integerValue);
  else if('doubleValue' in f)out[k]=f.doubleValue;
  else if('timestampValue' in f)out[k]=Date.parse(f.timestampValue)||0;
 });
 return out;
}
function restFetch(url,opts){
 opts=opts||{};
 var ctrl=null,timer=null;
 try{ctrl=new AbortController()}catch(e){}
 if(ctrl)timer=setTimeout(function(){try{ctrl.abort()}catch(e){}},20000);
 opts.signal=ctrl?ctrl.signal:undefined;opts.cache='no-store';opts.credentials='omit';
 return fetch(url,opts).then(function(r){
  if(timer)clearTimeout(timer);return r;
 },function(err){if(timer)clearTimeout(timer);throw err});
}
function restGetDoc(id){
 return restFetch(FS_DOCS+'/'+encodeURIComponent(id)+'?key='+encodeURIComponent(FB_CONFIG.apiKey))
  .then(function(r){
   if(r.status===404)return null;
   if(!r.ok)throw new Error('firestore-'+r.status);
   return r.json().then(function(j){return fsDec(j.fields)});
  });
}
function restPatchDoc(id,obj,mask){
 var fields={};Object.keys(obj).forEach(function(k){fields[k]=fsEnc(obj[k])});
 var url=FS_DOCS+'/'+encodeURIComponent(id)+'?key='+encodeURIComponent(FB_CONFIG.apiKey);
 if(mask)Object.keys(obj).forEach(function(k){url+='&updateMask.fieldPaths='+encodeURIComponent(k)});
 return restFetch(url,{method:'PATCH',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({fields:fields})}).then(function(r){
   if(!r.ok)throw new Error('firestore-'+r.status);return true;
  });
}
function restQuery(field,value){
 var body={structuredQuery:{from:[{collectionId:'messages'}],
  where:{fieldFilter:{field:{fieldPath:field},op:'EQUAL',value:{stringValue:value}}}}};
 return restFetch(FS_QUERY+'?key='+encodeURIComponent(FB_CONFIG.apiKey),
  {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
  .then(function(r){
   if(!r.ok)throw new Error('firestore-'+r.status);
   return r.json();
  }).then(function(rows){
   var out=[];
   (rows||[]).forEach(function(row){
    if(!row.document)return;
    var d=fsDec(row.document.fields);
    d.id=row.document.name.split('/').pop();out.push(d);
   });
   return out;
  });
}

/* unified doc access: SDK first, REST if the SDK cannot load or stalls.
   Writes use fixed doc ids / fixed values, so a late SDK write landing
   after the REST fallback is idempotent. */
function withTimeout(promise,ms){
 return Promise.race([promise,new Promise(function(resolve,reject){
  setTimeout(function(){reject(new Error('sdk-timeout'))},ms);
 })]);
}
function getDocData(id){
 return ensureFb().then(function(){
  return withTimeout(fb.getDoc(docRef(id)),12000).then(function(snap){
   return snap.exists()?snap.data():null;
  });
 }).catch(function(){return restGetDoc(id)});
}
function writeDocData(id,obj,merge){
 return ensureFb().then(function(){
  return withTimeout(fb.setDoc(docRef(id),obj,merge?{merge:true}:undefined),12000);
 }).catch(function(){return restPatchDoc(id,obj,!!merge)});
}
function updateDocData(id,obj){
 return ensureFb().then(function(){
  return withTimeout(fb.updateDoc(docRef(id),obj),12000);
 }).catch(function(err){
  /* SDK update fails if the doc is gone; REST mask-patch would recreate a
     partial doc, so only fall back on SDK-unavailable / stall. */
  if(db&&err&&err.message!=='sdk-timeout')throw err;
  return restPatchDoc(id,obj,true);
 });
}
function sessionDocId(s){return 'website-chat-'+s}

/* ---------- styles ---------- */
function injectCss(){
 if(document.getElementById('uvhdCss'))return;
 var st=document.createElement('style');st.id='uvhdCss';
 st.textContent=[
 '.uvhd-overlay{position:fixed;left:0;right:0;top:0;height:100dvh;z-index:2147483000;background:#0b1026;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
 '.uvhd-overlay.show{display:flex}',
 '.uvhd-popup{width:min(560px,100%);height:min(92%,860px);max-height:100%;background:#1d0640;color:#fff;border:1px solid rgba(167,139,250,.55);border-bottom:0;border-radius:28px 28px 0 0;overflow:hidden;display:flex;flex-direction:column;box-shadow:none;}',
 '.uvhd-popup.shake{animation:uvhdShake .35s}',
 '@keyframes uvhdShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}',
 '.uvhd-head{display:flex;align-items:center;gap:11px;background:linear-gradient(90deg,#4c1d95,#7c3aed 65%,#a21caf);padding:12px 14px;flex:none}',
 '.uvhd-dp{width:46px;height:46px;border-radius:50%;object-fit:cover;border:2px solid #fcd34d;flex:none;background:#fff}',
 '.uvhd-head-t{min-width:0}.uvhd-head-t b{display:block;font-size:16px;line-height:1.25}',
 '.uvhd-status{color:#4ade80;font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:6px}',
 '.uvhd-status i{width:8px;height:8px;border-radius:50%;background:#4ade80;flex:none}',
 '.uvhd-status.warn{color:#fde68a}.uvhd-status.warn i{background:#f59e0b}',
 '.uvhd-x{margin-left:auto;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);color:#fff;width:38px;height:38px;border-radius:50%;cursor:pointer;flex:none;display:grid;place-items:center;padding:0}',
 '.uvhd-x svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round}',
 '.uvhd-tabs{display:flex;gap:10px;padding:14px 16px 4px;flex:none}',
 '.uvhd-tab{flex:1;padding:14px 6px;text-align:center;background:rgba(255,255,255,.13);border:1px solid rgba(167,139,250,.5);color:#fff;font-weight:800;cursor:pointer;border-radius:32px 12px;font-size:14.5px;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:8px}',
 '.uvhd-tab svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
 '.uvhd-tab.on{background:linear-gradient(135deg,#7c3aed,#ec4899);border-color:transparent;box-shadow:0 6px 18px rgba(236,72,153,.35)}',
 '.uvhd-dot{width:9px;height:9px;border-radius:50%;background:#4ade80;display:inline-block}',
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
 '.uvhd-gate input::placeholder{color:#8b7fa8!important;opacity:1!important}',
 '.uvhd-err{color:#fca5a5;font-size:12.5px;min-height:18px;font-weight:700}',
 '.uvhd-start{width:100%;padding:15px;border:0;border-radius:32px 12px;background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;font-weight:800;font-size:15.5px;cursor:pointer;font-family:inherit;margin-top:6px}',
 '.uvhd-msgs{flex:1;overflow-y:auto;padding:16px 14px 10px;background:#0b1026;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;contain:layout paint}',
 '.uvhd-sys{align-self:center;background:rgba(255,255,255,.14);color:#ddd6fe;font-size:11.5px;padding:6px 13px;border-radius:999px;text-align:center;margin:0 auto 12px;width:fit-content;max-width:92%}',
 '.uvhd-line{display:flex;gap:7px;margin:9px 0;align-items:flex-end}',
 '.uvhd-bdp{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none;border:1.5px solid #fcd34d;background:#fff}',
 '.uvhd-bub{max-width:77%;padding:9px 12px 7px;border-radius:14px;font-size:14.5px;line-height:1.5;overflow-wrap:break-word}',
 '.uvhd-bub.in{background:#fff;color:#1f2430;border-bottom-left-radius:3px}',
 '.uvhd-bub.out{background:#7c3aed;color:#fff;margin-left:auto;border-bottom-right-radius:3px}',
 '.uvhd-bub a{font-weight:700;word-break:break-all}.uvhd-bub.in a{color:#7c3aed}.uvhd-bub.out a{color:#fde68a}',
 '.uvhd-time{font-size:10.5px;opacity:.7;text-align:right;margin-top:3px;font-weight:600}',
 '.uvhd-typingline{color:#4ade80;font-size:12.5px;font-weight:700;padding:5px 16px 0;min-height:20px;background:#0b1026;flex:none}',
 '.uvhd-composer{display:flex;gap:9px;padding:11px 12px calc(11px + env(safe-area-inset-bottom,0px));background:#1e1b3a;flex:none;align-items:center}',
 '.uvhd-input{flex:1;min-width:0;border-radius:26px;border:1px solid rgba(167,139,250,.5);padding:13px 17px;font-size:15px;font-family:inherit;outline:none;color:#1c0b33;background:#fff}',
 '.uvhd-send{width:48px;height:48px;border-radius:50%;border:0;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;cursor:pointer;flex:none;display:grid;place-items:center;padding:0}',
 '.uvhd-send svg{width:21px;height:21px;fill:none;stroke:#fff;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
 '.uvhd-send:disabled{opacity:.5;cursor:default}',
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
  '.uvhd-head-t{flex:1}',
  '.uvhd-closechat{background:rgba(255,255,255,.18)!important;border:1px solid rgba(255,255,255,.45)!important;color:#fff!important;font-size:12px!important;font-weight:800;padding:8px 11px!important;cursor:pointer;font-family:inherit;flex:none;box-shadow:none!important}',
  '.uvhd-head .uvhd-x{margin-left:8px}',
  '.uvhd-input:disabled{background:#e5e7eb!important;color:#6b7280!important}',
 '.uvhd-popup{width:100%!important;height:100%!important;max-height:100%!important;border-radius:0!important;border:0!important}',
 '.uvhd-tabs{display:none!important}',
 '.uvhd-sub{display:none;margin:2px 0 6px}',
 '.uvhd-sub.show{display:block}',
 '.uvhd-subrow{display:flex!important;align-items:center;gap:10px;width:100%!important;box-sizing:border-box!important;text-align:left!important;padding:11px 14px 11px 30px!important;margin:0!important;background:rgba(124,58,237,.16)!important;border:0!important;border-left:3px solid #f59e0b!important;border-radius:0 10px 10px 0!important;color:inherit!important;font-family:inherit!important;cursor:pointer;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;transform:none!important}',
 '.uvhd-subrow b{display:block;font-size:14.5px;line-height:1.35}',
 '.uvhd-subrow small{display:block;font-size:12px;line-height:1.45;opacity:.75;font-weight:600;margin-top:2px}',
 '.uvhd-subrow .go{margin-left:auto;color:#f59e0b;font-size:20px;font-weight:800;flex:none}',
 '.uvhd-emoji-btn{width:44px;height:44px;border-radius:50%!important;border:0!important;background:transparent!important;color:#fcd34d!important;font-size:25px;cursor:pointer;flex:none;padding:0!important;box-shadow:none!important}',
 '.uvhd-emojipanel{display:none;grid-template-columns:repeat(8,1fr);gap:2px;padding:10px 12px;background:#171233;flex:none;height:190px;box-sizing:border-box;overflow-y:auto;contain:layout paint}',
 '.uvhd-emojipanel.show{display:grid}.uvhd-emojipanel button{background:transparent!important;border:0!important;font-size:24px;padding:7px 0!important;cursor:pointer;box-shadow:none!important}',
 '.uvhd-recbar{display:none;align-items:center;gap:10px;padding:9px 16px;background:#3b0764;color:#fff;font-size:13.5px;font-weight:700;flex:none}',
 '.uvhd-recbar.show{display:flex}.uvhd-recdot{width:11px;height:11px;border-radius:50%;background:#ef4444;animation:uvhdBlink 1s infinite}',
 '@keyframes uvhdBlink{50%{opacity:.25}}',
 '.uvhd-audio{width:210px;max-width:100%;height:36px}',
 '.uvhd-qlist{background:#0b1026;overscroll-behavior:contain;contain:layout paint}',
 '.uvhd-q{background:#7c3aed!important;border:0!important;color:#fff!important;border-radius:14px 14px 3px 14px!important;width:auto!important;max-width:86%;margin:10px 0 10px auto!important;box-shadow:none!important}',
 '.uvhd-q .a{background:#fff;color:#1f2430;border-radius:14px 14px 14px 3px;padding:11px 13px;margin:12px -4px 2px -38px}',
 '.uvhd-q .a a{color:#7c3aed}',
 '.uvhd-q.open{background:#7c3aed!important}',
 '.uvhd-acts .w{color:#fff!important}.uvhd-acts .c{color:#7c3aed!important;background:#ede9fe}',
 '.uvhd-search{padding:10px 14px 2px;flex:none}.uvhd-search input{width:100%;box-sizing:border-box;border-radius:26px;border:1px solid rgba(167,139,250,.5);padding:12px 17px;font-size:14.5px;font-family:inherit;outline:none;color:#1c0b33;background:#fff!important}',
 '@media(min-width:640px){.uvhd-overlay{align-items:stretch}.uvhd-popup{width:min(620px,100%)!important;height:100%!important;border-radius:0!important}}',
 /* keyboard open: popup visual viewport ulla dhaan, header/textbox theriyum */
 '.uvhd-overlay.kb{align-items:stretch}.uvhd-overlay.kb .uvhd-popup{height:100%;max-height:100%;border-radius:0}'
 ].join('\n');
 document.head.appendChild(st);
}

/* ---------- build UI ---------- */
var overlay=null,popup=null,statusEl=null,typingEl=null,msgsEl=null,inputEl=null,sendBtn=null,
    gateEl=null,chatWrapEl=null,tabQ=null,tabL=null,secQ=null,secL=null,closeChatBtn=null,nameInputEl=null,emojiBtn=null,emojiPanel=null,recBar=null,headTitleEl=null;
var isOpen=false,tab='quick',ready=false,sending=false,polling=false,
    pollTimer=null,lastTypingPing=0,pushedState=false,errorUntil=0;
var msgs=[];try{msgs=JSON.parse(store(LS_M)||'[]')}catch(e){msgs=[]}
if(!Array.isArray(msgs)||!chatSession())msgs=[];

var ICON_Q='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.4 2.3c-.8.3-.9 1-.9 1.7"/><circle cx="12" cy="17" r=".5"/></svg>';
var ICON_L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8 11h8M8 15h5"/></svg>';
var ICON_X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
var ICON_MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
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
     '<div class="uvhd-head-t"><b class="uvhd-head-title">Diya · UV Studio Help Desk</b>'+
    '<span class="uvhd-status"><i></i><span class="uvhd-status-t">Online</span></span></div>'+
    '<button type="button" class="uvhd-closechat" style="display:none">Close Chat</button>'+
    '<button type="button" class="uvhd-x" aria-label="Close Help Desk">'+ICON_X+'</button></div>'+
   '<div class="uvhd-tabs" role="tablist">'+
    '<button type="button" class="uvhd-tab on" data-tab="quick" role="tab">'+ICON_Q+'Quick Answers</button>'+
    '<button type="button" class="uvhd-tab" data-tab="live" role="tab"><span class="uvhd-dot"></span>'+ICON_L+'Live Chat</button>'+
   '</div>'+
   '<div class="uvhd-body">'+
    '<section class="uvhd-sec show" data-sec="quick">'+
      '<div class="uvhd-search"><input type="search" placeholder="Search questions…" aria-label="Search questions"></div>'+
     '<div class="uvhd-topics"></div><div class="uvhd-swipe">Swipe for more topics ›</div>'+
     '<div class="uvhd-count"></div><div class="uvhd-qlist"></div>'+
    '</section>'+
    '<section class="uvhd-sec" data-sec="live">'+
     '<div class="uvhd-gate"><h3>Start Live Chat</h3>'+
      '<p>Chat with our Studio Team. Please enter your name to start.</p>'+
      '<input type="text" maxlength="60" placeholder="Your Name*" required aria-required="true" autocomplete="name" aria-label="Your Name">'+
      '<div class="uvhd-err"></div>'+
      '<button type="button" class="uvhd-start">Start Chat</button></div>'+
     '<div class="uvhd-chatwrap" style="display:none;flex:1;min-height:0;flex-direction:column">'+
      '<div class="uvhd-msgs" aria-live="polite"></div>'+
      '<div class="uvhd-typingline"></div>'+
       '<div class="uvhd-recbar"><span class="uvhd-recdot"></span><span class="uvhd-rectext">Recording voice note… tap the mic to send</span></div>'+
      '<div class="uvhd-emojipanel"></div>'+
      '<div class="uvhd-composer"><button type="button" class="uvhd-emoji-btn" aria-label="Emoji">☺</button><input class="uvhd-input" type="text" maxlength="1000" placeholder="Type your message…" aria-label="Type your message">'+
      '<button type="button" class="uvhd-send" aria-label="Send message">'+ICON_SEND+'</button></div>'+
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
 closeChatBtn=overlay.querySelector('.uvhd-closechat');
 secQ=overlay.querySelector('[data-sec="quick"]');secL=overlay.querySelector('[data-sec="live"]');
 headTitleEl=overlay.querySelector('.uvhd-head-title');
 emojiBtn=overlay.querySelector('.uvhd-emoji-btn');emojiPanel=overlay.querySelector('.uvhd-emojipanel');
 recBar=overlay.querySelector('.uvhd-recbar');
 var EMOJIS=['😀','😊','😍','🥰','😂','🙏','👍','👏','❤️','💐','🎉','🎂','📸','🎥','💍','👶','🌸','✨','🔥','💯','😎','🤔','😢','😮','👌','🙌','💖','🌹','🎁','⭐','✅','📍'];
 var emojiBuilt=false;
 emojiPanel.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('button'):null;if(!b)return;
  inputEl.value+=b.textContent;updateSendIcon();inputEl.focus();
 });
 emojiBtn.addEventListener('click',function(){
  if(!emojiBuilt){emojiBuilt=true;emojiPanel.innerHTML=EMOJIS.map(function(e){return '<button type="button">'+e+'</button>'}).join('')}
  emojiPanel.classList.toggle('show');if(emojiPanel.classList.contains('show'))inputEl.blur();
 });

 overlay.querySelector('.uvhd-x').addEventListener('click',close);
 closeChatBtn.addEventListener('click',closeChat);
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
 var qlistEl=overlay.querySelector('.uvhd-qlist');
 qlistEl.addEventListener('click',function(e){
  if(e.target.closest&&e.target.closest('a'))return;
  var b=e.target.closest?e.target.closest('.uvhd-q'):null;if(!b)return;
  var was=b.classList.contains('open');
  qlistEl.querySelectorAll('.uvhd-q.open').forEach(function(q){q.classList.remove('open')});
  if(!was)b.classList.add('open');
 });
 var searchInput=overlay.querySelector('.uvhd-search input'),searchTimer=null;
 searchInput.addEventListener('input',function(){
  if(searchTimer)clearTimeout(searchTimer);
  searchTimer=setTimeout(function(){
   var q=searchInput.value.trim().toLowerCase();
   if(!q){var on=topicsEl.querySelector('.uvhd-chip.on');renderQuestions(on?on.getAttribute('data-topic'):topics()[0]);return}
   renderQuestions(null,q);
  },150);
 });

 /* Name gate — mandatory */
 var nameInput=gateEl.querySelector('input'),errEl=gateEl.querySelector('.uvhd-err');
 nameInputEl=nameInput;
 nameInput.value=chatName()||store('uvHelpChatNameV1')||'';
 function startChat(){
  var name=nameInput.value.trim().slice(0,60);
  if(!name){nameInput.classList.add('err');errEl.textContent='Please enter your name.';nameInput.focus();return}
  nameInput.classList.remove('err');errEl.textContent='';
  if(!chatSession()){
   store(LS_W,JSON.stringify({sessionId:newSessionId(),name:name}));
   msgs=[];saveMsgs();
   sessionState=null;sessionKnown=false;blocked=false;closedRemote=false;
  }
  gateEl.style.display='none';chatWrapEl.style.display='flex';
  renderMsgs();updateCloseBtn();updateComposer();listen();
  setTimeout(function(){inputEl.focus()},80);
 }
 gateEl.querySelector('.uvhd-start').addEventListener('click',startChat);
 nameInput.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();startChat()}});
 if(chatSession()){gateEl.style.display='none';chatWrapEl.style.display='flex'}

 sendBtn.addEventListener('click',function(){if(recording){stopVoice(true)}else if(inputEl.value.trim()){send()}else{startVoice()}});
 updateSendIcon();
 inputEl.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send()}});
 inputEl.addEventListener('input',function(){
  updateSendIcon();
  var now=Date.now();
  if(now-lastTypingPing<5000||!sessionState||blocked||closedRemote)return;
  lastTypingPing=now;
  updateDocData(sessionDocId(sid()),{typingCustomerAt:now}).catch(function(){});
 });
}
var qRendered=false;
function renderQuestions(topic,query){
 qRendered=true;
 var list=overlay.querySelector('.uvhd-qlist'),count=overlay.querySelector('.uvhd-count');
 var rows=query?QA.filter(function(r){return (r.question+' '+r.answer+' '+r.category).toLowerCase().indexOf(query)>=0})
               :QA.filter(function(r){return r.category===topic});
 count.textContent=query?('Search \u00b7 '+rows.length+' questions'):(topic+' \u00b7 '+rows.length+' questions');
 list.innerHTML=rows.map(function(r){
  var waHref='https://wa.me/917010744548?text='+encodeURIComponent('Hi UV Studio! I have a question: '+r.question);
  return '<button type="button" class="uvhd-q"><b>'+esc(r.question)+'<span class="arr">\u203a</span></b>'+
   '<span class="a">'+linkify(r.answer)+
   '<span class="uvhd-acts"><a class="w" target="_blank" rel="noopener" href="'+waHref+'">Continue on WhatsApp</a>'+
   '<a class="c" href="tel:+917010744548">Call Us</a></span></span></button>';
 }).join('');
 list.scrollTop=0;
}
var lastStatusText='';
function setStatus(text,warn){
 if(!statusEl)return;
 if(text!==lastStatusText){lastStatusText=text;statusEl.querySelector('.uvhd-status-t').textContent=text}
 statusEl.classList.toggle('warn',!!warn);
}
function setTyping(t){if(typingEl&&typingEl.textContent!==t)typingEl.textContent=t}
function showTab(name){
 tab=name;
 if(tabQ)tabQ.classList.toggle('on',name==='quick');if(tabL)tabL.classList.toggle('on',name==='live');
 secQ.classList.toggle('show',name==='quick');secL.classList.toggle('show',name==='live');
 if(headTitleEl)headTitleEl.textContent=name==='quick'?'Quick Answers · UV Studio':'Diya · UV Studio Live Chat';
 updateCloseBtn();
 if(name==='quick'&&!qRendered)renderQuestions(topics()[0]);
 if(name==='live'){renderMsgs();if(chatSession()){listen();markRead();setTimeout(function(){if(!blocked&&!closedRemote)inputEl.focus()},80)}}
}
var sendIconState='';
function updateSendIcon(){
 if(!sendBtn||!inputEl)return;
 var has=!!inputEl.value.trim();
 var st=recording?'rec':(has?'send':'mic');
 if(st===sendIconState)return;
 sendIconState=st;
 sendBtn.innerHTML=(has||recording)?ICON_SEND:ICON_MIC;
 sendBtn.setAttribute('aria-label',recording?'Send voice note':(has?'Send message':'Voice note'));
}
/* Voice note: keyboard close / empty box-la mic, type panna send */
var recording=false,mediaRec=null,recChunks=[],recStream=null,recStarted=0,recTimer=null;
function startVoice(){
 var sess=chatSession();if(!sess||blocked||closedRemote)return;
 if(!navigator.mediaDevices||!window.MediaRecorder){setStatus('Voice note is not supported in this browser',true);return}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
  recStream=stream;recChunks=[];recording=true;recStarted=Date.now();
  mediaRec=new MediaRecorder(stream);
  mediaRec.ondataavailable=function(e){if(e.data&&e.data.size)recChunks.push(e.data)};
  mediaRec.onstop=function(){
   var secs=Math.max(1,Math.round((Date.now()-recStarted)/1000));
   var blob=new Blob(recChunks,{type:mediaRec.mimeType||'audio/webm'});
   if(recStream)recStream.getTracks().forEach(function(t){t.stop()});
   recording=false;if(recBar)recBar.classList.remove('show');updateSendIcon();
   if(blob.size>700000){setStatus('Voice note is too long — please keep it short',true);return}
   var rd=new FileReader();rd.onload=function(){sendVoice(String(rd.result||''),secs)};rd.readAsDataURL(blob);
  };
  mediaRec.start();if(recBar)recBar.classList.add('show');updateSendIcon();
  if(recTimer)clearTimeout(recTimer);recTimer=setTimeout(function(){if(recording)stopVoice(true)},60000);
 }).catch(function(){setStatus('Microphone permission is needed for voice notes',true)});
}
function stopVoice(sendIt){if(mediaRec&&recording){try{mediaRec.stop()}catch(e){recording=false;if(recBar)recBar.classList.remove('show');updateSendIcon()}}}
function sendVoice(dataUrl,secs){
 if(!dataUrl)return;
 inputEl.value='🎤 Voice note ('+secs+'s)';
 var keep=window.__uvhdVoice;window.__uvhdVoice=dataUrl;send();window.__uvhdVoice=keep;
}
function shake(){if(!popup)return;popup.classList.remove('shake');void popup.offsetWidth;popup.classList.add('shake')}

/* ---------- live chat (Moontalk Website Live Chat) ---------- */
function saveMsgs(){
 store(LS_M,JSON.stringify(msgs.filter(function(m){return m.id&&m.id.indexOf('tmp')!==0}).slice(-80)));
}
function updateCloseBtn(){
 if(closeChatBtn)closeChatBtn.style.display=(tab==='live'&&chatSession())?'block':'none';
}
function updateComposer(){
 if(!inputEl||!sendBtn)return;
 var off=blocked||closedRemote;
 inputEl.disabled=off;sendBtn.disabled=off||sending;
 if(blocked){
  setStatus('Chat unavailable',true);
  if(typingEl)setTyping('Sorry, this chat is currently unavailable. Please contact us on WhatsApp.');
 }else if(closedRemote){
  setStatus('Chat closed',true);
  if(typingEl)setTyping('This chat has been closed. Please tap Close Chat to start a new chat.');
 }else if(Date.now()>errorUntil){
  setStatus('Online');
 }
}
var renderedKeys=[],renderedFor=null;
function msgKey(m){return m.who+'|'+m.ts+'|'+m.text}
function msgLine(m){
 var line=document.createElement('div');line.className='uvhd-line';
 if(m.who==='admin'){
  line.innerHTML='<img class="uvhd-bdp" src="'+DP+'" alt=""><div class="uvhd-bub in">'+linkify(m.text)+
   (m.audio?'<br><audio class="uvhd-audio" controls src="'+m.audio+'"></audio>':'')+
   '<div class="uvhd-time">UV Studio \u00b7 '+timeStr(m.ts)+'</div></div>';
 }else{
  line.classList.add('out');line.setAttribute('data-ts',m.ts||0);
  line.innerHTML='<div class="uvhd-bub out">'+linkify(m.text)+
   (m.audio?'<br><audio class="uvhd-audio" controls src="'+m.audio+'"></audio>':'')+
   '<div class="uvhd-time">'+timeStr(m.ts)+' <span class="uvhd-tick">\u2713\u2713</span></div></div>';
 }
 return line;
}
function renderMsgs(){
 if(!msgsEl)return;
 var name=chatName();
 var readByAdmin=sessionState?tsNum(sessionState.readByAdminAt):0;
 var keys=msgs.map(msgKey);
 var prefix=renderedFor===name&&renderedKeys.length<=keys.length&&
  msgsEl.children.length===renderedKeys.length+2&&
  renderedKeys.every(function(k,i){return k===keys[i]});
 var nearBottom=msgsEl.scrollHeight-msgsEl.scrollTop-msgsEl.clientHeight<140;
 var appendedOwn=false;
 if(!prefix){
  msgsEl.innerHTML='';
  var sys=document.createElement('div');sys.className='uvhd-sys';
  sys.textContent='Connected to UV Studio \u00b7 Our Studio Team will reply here';
  msgsEl.appendChild(sys);
  var g=document.createElement('div');g.className='uvhd-line';
  g.innerHTML='<img class="uvhd-bdp" src="'+DP+'" alt=""><div class="uvhd-bub in">Hello'+(name?' '+esc(name):'')+'! I am Diya from UV Studio. How can I help you?<div class="uvhd-time">UV Studio</div></div>';
  msgsEl.appendChild(g);
  var frag=document.createDocumentFragment();
  msgs.forEach(function(m){frag.appendChild(msgLine(m))});
  msgsEl.appendChild(frag);
 }else if(keys.length>renderedKeys.length){
  var frag2=document.createDocumentFragment();
  for(var i=renderedKeys.length;i<msgs.length;i++){
   if(msgs[i].who!=='admin')appendedOwn=true;
   frag2.appendChild(msgLine(msgs[i]));
  }
  msgsEl.appendChild(frag2);
 }
 /* read tick: update in place only, no bubble rebuild */
 msgsEl.querySelectorAll('.uvhd-line.out').forEach(function(line){
  var ts=Number(line.getAttribute('data-ts'))||0;
  var read=!!(readByAdmin&&ts&&readByAdmin>=ts);
  if(line.getAttribute('data-read')===(read?'1':'0'))return;
  line.setAttribute('data-read',read?'1':'0');
  var tick=line.querySelector('.uvhd-tick');
  if(tick)tick.style.color=read?'#7dd3fc':'';
 });
 renderedKeys=keys;renderedFor=name;
 if(!prefix||appendedOwn||nearBottom)msgsEl.scrollTop=msgsEl.scrollHeight;
}
function merge(incoming){
 if(!Array.isArray(incoming))return false;
 var changed=false,gotAdmin=false,have={};
 msgs.forEach(function(x){if(x.id)have[x.id]=1});
 incoming.forEach(function(m){
  if(!m||m.type!=='website-msg'||!m.id||m.text==null)return;
  var who=m.from==='admin'?'admin':'customer';
  if(have[m.id])return;
  have[m.id]=1;
  if(who==='customer'){
   var ti=-1;
   msgs.forEach(function(x,i){if(x.id&&x.id.indexOf('tmp')===0&&x.text===String(m.text))ti=i});
   if(ti>=0)msgs.splice(ti,1);
  }
  msgs.push({id:m.id,who:who,text:String(m.text),audio:m.audio||'',ts:tsNum(m.ts)||Date.now()});
  changed=true;if(who==='admin')gotAdmin=true;
 });
 if(changed){
  msgs.sort(function(a,b){return (a.ts-b.ts)||String(a.id).localeCompare(String(b.id))});
  saveMsgs();renderMsgs();
  if(gotAdmin)markRead();
 }
 return changed;
}
function applySession(d){
 var prevRead=sessionState?tsNum(sessionState.readByAdminAt):0;
 sessionState=d||null;sessionKnown=true;
 blocked=!!(d&&d.blocked);closedRemote=!!(d&&d.closed);
 ready=true;updateComposer();
 if(typingClearTimer){clearTimeout(typingClearTimer);typingClearTimer=null}
 if(!blocked&&!closedRemote&&typingEl){
  var tAt=d?tsNum(d.typingAdminAt):0,age=Date.now()-tAt;
  if(tAt&&age>=0&&age<7000){
   setStatus('typing...');
   setTyping('Diya is typing...');
   typingClearTimer=setTimeout(function(){
    setTyping('');
    if(!blocked&&!closedRemote&&Date.now()>errorUntil)setStatus('Online');
   },7000-age+100);
  }else{
   setTyping('');
   if(Date.now()>errorUntil)setStatus('Online');
  }
 }
 if(sessionState&&tsNum(sessionState.readByAdminAt)!==prevRead)renderMsgs();
}
function stopListening(){
 if(unsubMsgs){try{unsubMsgs()}catch(e){}unsubMsgs=null}
 if(unsubSession){try{unsubSession()}catch(e){}unsubSession=null}
 listeningSid='';
}
function listen(){
 var s=sid();if(!s)return;
 if(listeningSid===s&&(unsubMsgs||unsubSession))return;
 stopListening();listeningSid=s;
 ensureFb().then(function(){
  if(listeningSid!==s)return;
  var q=fb.query(msgsCol,fb.where('sessionId','==',s));
  unsubMsgs=fb.onSnapshot(q,function(snap){
   var rows=[];
   snap.forEach(function(docSnap){var d=docSnap.data();d.id=docSnap.id;rows.push(d)});
   merge(rows);
  },function(){pollRest()});
  unsubSession=fb.onSnapshot(docRef(sessionDocId(s)),function(snap){
   applySession(snap.exists()?snap.data():null);
  },function(){pollRest()});
 }).catch(function(){pollRest()});
}
var lastPollRestAt=0;
function pollRest(){
 var s=sid();
 if(polling||!s)return;
 if(Date.now()-lastPollRestAt<4500)return;
 lastPollRestAt=Date.now();
 polling=true;
 Promise.all([
  restGetDoc(sessionDocId(s)).then(function(d){applySession(d)}).catch(function(){}),
  restQuery('sessionId',s).then(function(rows){merge(rows)}).catch(function(){}),
  awFetchWebsiteMsgs(s).then(function(rows){merge(rows)}).catch(function(){})
 ]).then(function(){polling=false});
}
function poll(){
 if(!chatSession())return;
 if(db&&(unsubMsgs||unsubSession)){if(!sessionKnown)pollRest();return}
 if(fbFailedAt&&Date.now()-fbFailedAt<60000){pollRest();return}
 listen();
}
function markRead(){
 if(!isOpen||tab!=='live'||document.visibilityState!=='visible')return;
 if(!sessionState||blocked||closedRemote)return;
 var latest=0;
 msgs.forEach(function(m){if(m.who==='admin'&&m.ts>latest)latest=m.ts});
 if(!latest||latest<=lastMarkedAdminTs)return;
 if(Date.now()-lastReadMarkAt<4000)return;
 lastReadMarkAt=Date.now();lastMarkedAdminTs=latest;
 updateDocData(sessionDocId(sid()),{readByCustomerAt:Date.now()}).catch(function(){
  lastMarkedAdminTs=0;
 });
}

/* Appwrite fallback: Firebase quota mudinja Website Chat msg Appwrite
   vazhiya Moontalk Admin Website Chats-ku pogum (Moontalk mtAwUpsert
   adhe schema), admin reply-um ingaye varum. Public project id mattum. */
var AW_ENDPOINT='https://sgp.cloud.appwrite.io/v1',AW_PROJECT='6b373239002a3ddf0ba5';
function awRowId(id){
 var r=String(id||'').replace(/[^A-Za-z0-9._-]/g,'-').replace(/^[^A-Za-z0-9]+/,'').slice(0,36);
 return r||('uv'+Date.now().toString(36));
}
function awUpsertWebsiteMsg(msg,msgId){
 var data={message_key:String(msgId),room_key:'website:'+msg.sessionId,
  sender_key:String(msg.from==='admin'?'admin':msg.sessionId).slice(0,128),
  sender_name:String(msg.name||'').slice(0,128),msg_type:'website-msg',
  text:String(msg.text||'').slice(0,8000),caption:'',media_file_id:'',media_data:'',
  ts:Number(msg.ts)||Date.now(),source:'web-fallback',payload:JSON.stringify(msg)};
 var base=AW_ENDPOINT+'/tablesdb/moontalk/tables/messages/rows';
 var hdr={'X-Appwrite-Project':AW_PROJECT,'Content-Type':'application/json'};
 var rid=awRowId(msgId);
 return fetch(base,{method:'POST',headers:hdr,body:JSON.stringify({rowId:rid,data:data})})
  .then(function(r){
   if(r&&r.status===409)return fetch(base+'/'+encodeURIComponent(rid),
    {method:'PATCH',headers:hdr,body:JSON.stringify({data:data})});
   return r;
  }).then(function(r){return !!(r&&r.ok)}).catch(function(){return false});
}
function awFetchWebsiteMsgs(s){
 var queries=[{method:'equal',attribute:'room_key',values:['website:'+s]},
  {method:'orderDesc',attribute:'ts'},{method:'limit',values:[50]}];
 var qs=queries.map(function(q){return 'queries[]='+encodeURIComponent(JSON.stringify(q))}).join('&');
 return fetch(AW_ENDPOINT+'/tablesdb/moontalk/tables/messages/rows?'+qs,
  {headers:{'X-Appwrite-Project':AW_PROJECT}})
  .then(function(r){return r&&r.ok?r.json():null})
  .then(function(j){
   return ((j&&j.rows)||[]).map(function(row){
    var m={};try{m=JSON.parse(row.payload||'{}')||{}}catch(e){}
    m.id=row.message_key||row.$id;
    if(!m.sessionId)m.sessionId=s;
    if(!m.ts)m.ts=Number(row.ts)||0;
    if(!m.text&&row.text)m.text=row.text;
    return m;
   });
  }).catch(function(){return []});
}
function awFetchAdminEndpoints(){
 var queries=[{method:'equal',attribute:'msg_type',values:['push-sub']},
  {method:'equal',attribute:'room_key',values:['push:admin']},
  {method:'limit',values:[20]}];
 var qs=queries.map(function(q){return 'queries[]='+encodeURIComponent(JSON.stringify(q))}).join('&');
 return fetch(AW_ENDPOINT+'/tablesdb/moontalk/tables/messages/rows?'+qs,
  {headers:{'X-Appwrite-Project':AW_PROJECT}})
  .then(function(r){return r&&r.ok?r.json():null})
  .then(function(j){
   var eps=[];
   ((j&&j.rows)||[]).forEach(function(row){
    var m={};try{m=JSON.parse(row.payload||'{}')||{}}catch(e){}
    if(m.endpoint&&eps.indexOf(m.endpoint)<0)eps.push(m.endpoint);
   });
   return eps;
  }).catch(function(){return []});
}

function triggerPush(name){
 /* Best effort: same Apps Script relay Moontalk uses. The relay sends a
    generic Moontalk notification to the admin endpoints; extra fields are
    included for the relay but the shown text stays generic. */
 function post(endpoints){
  if(!endpoints||!endpoints.length)return;
  try{
   fetch(PUSH_RELAY_URL,{method:'POST',mode:'no-cors',
    headers:{'Content-Type':'text/plain'},
    body:JSON.stringify({endpoints:endpoints,title:'Website Live Chat',
     body:name+' sent a message on Website Live Chat',name:name,source:'website-chat'})})
    .catch(function(){});
  }catch(e){}
 }
 if(pushEndpoints&&Date.now()-pushEndpointsAt<300000){post(pushEndpoints);return}
 var collect=function(rows){
  var eps=[];
  (rows||[]).forEach(function(d){
   if(d.kind==='push-sub'&&d.endpoint&&eps.indexOf(d.endpoint)<0)eps.push(d.endpoint);
  });
  if(eps.length){
   pushEndpoints=eps;pushEndpointsAt=Date.now();
   try{localStorage.setItem('uvAdminPushEndpoints',JSON.stringify(eps))}catch(e){}
   post(eps);return;
  }
  /* Firebase quota: Appwrite-la save panna admin endpoints, illana cache */
  awFetchAdminEndpoints().then(function(awEps){
   if(awEps.length){pushEndpoints=awEps;pushEndpointsAt=Date.now();post(awEps);return}
   try{
    var cached=JSON.parse(localStorage.getItem('uvAdminPushEndpoints')||'[]');
    if(cached&&cached.length)post(cached);
   }catch(e){}
  });
 };
 ensureFb().then(function(){
  return fb.getDocs(fb.query(msgsCol,fb.where('pushTo','==','admin')))
   .then(function(snap){
    var rows=[];snap.forEach(function(docSnap){rows.push(docSnap.data())});collect(rows);
   });
 }).catch(function(){
  restQuery('pushTo','admin').then(collect).catch(function(){collect([])});
 });
}
function send(){
 var text=inputEl.value.trim();
 var sess=chatSession();
 if(!text||sending)return;
 if(!sess){gateEl.style.display='block';chatWrapEl.style.display='none';return}
 if(blocked||closedRemote){updateComposer();return}
 if(text.length>1000){
  errorUntil=Date.now()+8000;
  setStatus('Message is too long — maximum 1000 characters',true);return;
 }
 var now=Date.now();
 sendTimes=sendTimes.filter(function(t){return now-t<60000});
 if(now-lastSendAt<2000){
  errorUntil=now+3000;setStatus('Please wait a moment before sending again',true);return;
 }
 if(sendTimes.length>=15){
  errorUntil=now+10000;setStatus('Too many messages — please wait a minute',true);return;
 }
 lastSendAt=now;sendTimes.push(now);
 sending=true;sendBtn.disabled=true;
 inputEl.value='';updateSendIcon();if(emojiPanel)emojiPanel.classList.remove('show');
 var ts=now,tmpId='tmp'+ts;
 msgs.push({id:tmpId,who:'customer',text:text,ts:ts});
 renderMsgs();
 errorUntil=0;setStatus('Sending...');
 var s=sess.sessionId,name=sess.name;
 var msgId='website-msg-'+s+'-'+ts+'-'+randPart();
 var msg={type:'website-msg',sessionId:s,from:'customer',name:name,text:text,ts:ts};
 if(window.__uvhdVoice){msg.audio=window.__uvhdVoice;msg.kind='audio'}
 var sessPromise=sessionKnown?Promise.resolve(sessionState)
  :getDocData(sessionDocId(s)).then(function(d){applySession(d);return d})
   .catch(function(){return null}); /* quota: session read fail aanalum send try pannum */
 sessPromise.then(function(existing){
  if(existing&&(existing.blocked||existing.closed)){
   msgs=msgs.filter(function(m){return m.id!==tmpId});
   renderMsgs();inputEl.value=text;applySession(existing);
   throw new Error('chat-unavailable');
  }
  /* Appwrite-layum eppavum oru copy: admin APK notification-ku.
     Website msg volume kammi, quota prachana illa. */
  try{awUpsertWebsiteMsg(msg,msgId).catch(function(){})}catch(e){}
  return writeDocData(msgId,msg,false).catch(function(fbErr){
   /* Firebase quota/outage: Appwrite fallback, msg swallow aagadhu */
   return awUpsertWebsiteMsg(msg,msgId).then(function(ok){
    if(!ok)throw fbErr;
    return 'appwrite';
   });
  }).then(function(via){
   if(via==='appwrite')return;
   if(existing){
    var upd={lastMsg:text,lastAt:ts,typingCustomerAt:0,
     unreadAdmin:(Number(existing.unreadAdmin)||0)+1};
    return updateDocData(sessionDocId(s),upd).catch(function(){});
   }
   return writeDocData(sessionDocId(s),{
    type:'website-chat',sessionId:s,name:name,blocked:false,closed:false,
    lastMsg:text,lastAt:ts,unreadAdmin:1,typingCustomerAt:0,typingAdminAt:0,
    readByAdminAt:0,readByCustomerAt:0,createdAt:ts,source:'website'},false).catch(function(){});
  });
 }).then(function(){
  msgs.forEach(function(m){if(m.id===tmpId)m.id=msgId});
  saveMsgs();renderMsgs();
  if(!sessionState){
   sessionState={type:'website-chat',sessionId:s,name:name,blocked:false,closed:false,
    lastMsg:text,lastAt:ts,unreadAdmin:1,createdAt:ts,source:'website'};
   sessionKnown=true;
  }
  setStatus('Online');
  listen();triggerPush(name);
  try{writeDocData('latest-website-chat',{kind:'latest-pointer',pushTo:'admin-apk',type:'website-pointer',name:name,sessionId:s,text:text,lastAt:ts,ts:ts},false).catch(function(){});}catch(e){}
 }).catch(function(err){
  if(err&&err.message==='chat-unavailable')return;
  errorUntil=Date.now()+30000;
  setStatus('Message could not be sent — please check your connection',true);
 }).then(function(){
  sending=false;updateComposer();
  if(!blocked&&!closedRemote)inputEl.focus();
 });
}
function closeChat(){
 var sess=chatSession();
 if(!sess)return;
 if(!window.confirm('Close this chat? Your chat history will be cleared from this device.'))return;
 var s=sess.sessionId;
 stopListening();
 var finish=function(){
  msgs=[];sessionState=null;sessionKnown=false;blocked=false;closedRemote=false;
  lastMarkedAdminTs=0;sendTimes=[];lastSendAt=0;
  try{
   localStorage.removeItem(LS_W);localStorage.removeItem(LS_M);
   localStorage.removeItem('uvHelpChatSessionV1');localStorage.removeItem('uvHelpChatNameV1');
   localStorage.removeItem('uvHelpChatMsgsV1');
  }catch(e){}
  if(inputEl)inputEl.value='';
  setTyping('');
  if(nameInputEl)nameInputEl.value='';
  gateEl.style.display='block';chatWrapEl.style.display='none';
  errorUntil=0;setStatus('Online');updateCloseBtn();renderMsgs();
 };
 var nm=sess.name||'Customer',cts=Date.now();
 var cmsg={type:'website-msg',sessionId:s,from:'customer',name:nm,text:'🔒 '+nm+' closed the chat',ts:cts,closedChat:true};
 var cid='website-msg-'+s+'-'+cts+'-closed';
 try{awUpsertWebsiteMsg(cmsg,cid).catch(function(){})}catch(e){}
 try{writeDocData(cid,cmsg,false).catch(function(){})}catch(e){}
 try{writeDocData('latest-website-chat',{kind:'latest-pointer',pushTo:'admin-apk',type:'website-pointer',name:nm,sessionId:s,text:'closed the chat',lastAt:cts,ts:cts},false).catch(function(){})}catch(e){}
 try{triggerPush(nm)}catch(e){}
 getDocData(sessionDocId(s)).then(function(existing){
  if(!existing)return null;
  return updateDocData(sessionDocId(s),{closed:true,lastMsg:'closed the chat',lastAt:cts});
 }).then(function(){finish();close()},function(){finish();close()});
}

/* ---------- open / close (manual force close only) ---------- */
var fitQueued=false,lastFitH=-1,lastFitT=-1;
function uvhdFitViewport(){
 if(!overlay||!isOpen||fitQueued)return;
 fitQueued=true;
 requestAnimationFrame(function(){
  fitQueued=false;
  if(!overlay||!isOpen)return;
  var vv=window.visualViewport,h,t;
  if(vv){h=Math.round(vv.height);t=Math.round(vv.offsetTop)}
  else{h=Math.round(window.innerHeight);t=0}
  if(h===lastFitH&&t===lastFitT)return;
  var near=msgsEl&&(msgsEl.scrollHeight-msgsEl.scrollTop-msgsEl.clientHeight<140);
  lastFitH=h;lastFitT=t;
  overlay.style.top=t+'px';overlay.style.height=h+'px';
  overlay.classList.toggle('kb',!!vv&&vv.height<window.innerHeight-120);
  if(near&&msgsEl)msgsEl.scrollTop=msgsEl.scrollHeight;
 });
}
if(window.visualViewport){
 window.visualViewport.addEventListener('resize',uvhdFitViewport);
 window.visualViewport.addEventListener('scroll',uvhdFitViewport);
}
window.addEventListener('resize',uvhdFitViewport);
function open(which){
 build();
 var tm=document.getElementById('topMenu');if(tm)tm.classList.remove('on');
 if(window.closeSheets)try{closeSheets()}catch(e){}
 overlay.classList.add('show');isOpen=true;uvhdFitViewport();
 document.documentElement.style.overflow='hidden';
 showTab(which==='live'?'live':'quick');
 if(!pushedState){try{history.pushState({uvhd:1},'');pushedState=true}catch(e){}}
 if(pollTimer)clearInterval(pollTimer);
 pollTimer=setInterval(function(){
  if(!isOpen||document.visibilityState!=='visible')return;
  if(tab==='live'&&chatSession()){poll();markRead()}
 },6000);
 updateCloseBtn();
 if(chatSession()){listen();markRead()}
}
function close(){
 if(!overlay)return;
 overlay.classList.remove('show');overlay.classList.remove('kb');
 overlay.style.top='';overlay.style.height='';isOpen=false;lastFitH=-1;lastFitT=-1;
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
 if(isOpen&&document.visibilityState==='visible'&&tab==='live'){poll();markRead()}
});

/* Help Desk trigger -> common popup (ore Help Desk dhaan) */
document.addEventListener('click',function(e){
 var t=e.target;
 if(!t||!t.closest)return;
 if(overlay&&overlay.contains(t))return;
 var trig=t.closest('[data-uvhd]');
 if(trig){e.preventDefault();e.stopPropagation();toggleSubmenu(trig)}
},true);

/* Website visitor ping: /uv-visitor-ping.js (ella page-layum load aagum). */
window.UVHelpDesk={open:function(){open('quick')},openQuick:function(){open('quick')},openLive:function(){open('live')},close:close};
/* Simple inline submenu: Help Desk tap -> rendu simple row adhe menu-kulla
   viriyum; row click dhaan full-view Quick/Live open aagum. */
function toggleSubmenu(trig){
 injectCss();
 var sub=trig._uvhdSub;
 if(!sub||!sub.parentNode){
  sub=document.createElement('div');sub.className='uvhd-sub';
  sub.innerHTML=
   '<button type="button" class="uvhd-subrow" data-sub="quick"><span><b>Quick Answers</b><small>Instant answers for prices, booking, delivery and more — no waiting.</small></span><span class="go">›</span></button>'+
   '<button type="button" class="uvhd-subrow" data-sub="live"><span><b>Live Chat</b><small>Chat live with our Studio Team — no need to share your mobile number.</small></span><span class="go">›</span></button>';
  trig.parentNode.insertBefore(sub,trig.nextSibling);
  trig._uvhdSub=sub;
  sub.addEventListener('click',function(e){
   var b=e.target.closest?e.target.closest('[data-sub]'):null;if(!b)return;
   e.preventDefault();e.stopPropagation();
   sub.classList.remove('show');trig.setAttribute('aria-expanded','false');
   open(b.getAttribute('data-sub'));
  });
 }
 var show=!sub.classList.contains('show');
 sub.classList.toggle('show',show);
 trig.setAttribute('aria-expanded',show?'true':'false');
}
/* Prebuild idle-la: click pannumbodhu build/render flicker varadhu */
try{
 var pre=function(){try{build()}catch(e){}};
 if(window.requestIdleCallback)requestIdleCallback(pre,{timeout:2500});
 else setTimeout(pre,900);
}catch(e){}
window.UVopenLiveChat=function(){open('live')};
})();
