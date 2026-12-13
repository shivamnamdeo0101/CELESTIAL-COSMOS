export function mountAstrologyEngine(options) {
      "use strict";
      const onSelectionChange=options?.onSelectionChange;
      const {THREE,Astronomy}=window;
      const rashi = ["Mesha","Vrishabha","Mithuna","Karka","Simha","Kanya","Tula","Vrischika","Dhanu","Makara","Kumbha","Meena"];
      const rashiHindi = ["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"];
      const rashiSymbols = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
      const nakshatras = ["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishtha","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
      const nakshatrasHindi = ["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"];
      const padaSyllables = [
        ["Chu","Che","Cho","La"],["Li","Lu","Le","Lo"],["A","I","U","Ea"],["O","Va","Vi","Vu"],["Ve","Vo","Ka","Ki"],
        ["Ku","Gha","Nga","Chha"],["Ke","Ko","Ha","Hi"],["Hu","He","Ho","Da"],["Di","Du","De","Do"],["Ma","Mi","Mu","Me"],
        ["Mo","Ta","Ti","Tu"],["Te","To","Pa","Pi"],["Pu","Sha","Na","Tha"],["Pe","Po","Ra","Ri"],["Ru","Re","Ro","Ta"],
        ["Ti","Tu","Te","To"],["Na","Ni","Nu","Ne"],["No","Ya","Yi","Yu"],["Ye","Yo","Bha","Bhi"],["Bhu","Dha","Pha","Dha"],
        ["Bhe","Bho","Ja","Ji"],["Ju","Je","Jo","Khi"],["Ga","Gi","Gu","Ge"],["Go","Sa","Si","Su"],["Se","So","Da","Di"],
        ["Du","Tha","Jha","Na"],["De","Do","Cha","Chi"]
      ];
      const tithis = ["Pratipada","Dvitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dvitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"];
      const tithisHindi = ["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पञ्चमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पञ्चमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"];
      const yogas = ["Vishkambha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyana","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"];
      const yogasHindi = ["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"];
      const karanaNames = ["Bava","Balava","Kaulava","Taitila","Garaja","Vanija","Vishti"];
      const karanaHindi = ["बव","बालव","कौलव","तैतिल","गर","वणिज","विष्टि"];
      const padaHindi = [
        ["चू","चे","चो","ला"],["ली","लू","ले","लो"],["अ","ई","उ","ए"],["ओ","वा","वि","वु"],["वे","वो","का","कि"],
        ["कु","घ","ङ","छ"],["के","को","हा","हि"],["हू","हे","हो","डा"],["डि","डु","डे","डो"],["मा","मि","मु","मे"],
        ["मो","टा","टि","टु"],["टे","टो","पा","पि"],["पू","ष","ण","ठ"],["पे","पो","रा","रि"],["रू","रे","रो","ता"],
        ["ति","तु","ते","तो"],["ना","नि","नु","ने"],["नो","या","यि","यु"],["ये","यो","भा","भि"],["भू","धा","फा","ढा"],
        ["भे","भो","जा","जि"],["जू","जे","जो","खि"],["गा","गि","गु","गे"],["गो","सा","सि","सु"],["से","सो","दा","दि"],
        ["दु","थ","झ","ञ"],["दे","दो","चा","चि"]
      ];
      const translations = {
        en: {
          liveSky:"LIVE GEOCENTRIC SKY · LAHIRI AYANAMSA", planetaryPositions:"Planetary positions", mapCaption:"Planet diameters are to scale · orbital lanes are schematic", astronomyEngine:"ASTRONOMY ENGINE", geocentric:"GEOCENTRIC", longitudeAngular:"LONGITUDE IS ANGULAR", schematicLanes:"RADIAL LANES SCHEMATIC", hoverPlanet:"HOVER A PLANET", panchang:"Panchang", tithi:"Tithi", paksha:"Paksha", lunarFortnight:"Lunar fortnight", nakshatra:"Nakshatra", yoga:"Yoga", halfTithi:"Half-tithi division", moonRashi:"Rashi · Moon", sunrise:"Sunrise", sunset:"Sunset", localHorizon:"Local horizon", computedAlmanac:"Computed almanac.", almanacNote:"Tithi, Yoga & Karana from geocentric sidereal longitudes. Regional festival dates and ritual timings may differ; verify locally.", livePositions:"Live positions", grahaSidereal:"9 GRAHAS · SIDEREAL", celestialFix:"CELESTIAL FIX", rashi:"RASHI", longitude:"LONGITUDE", pada:"PADA", skyAlmanac:"Sky almanac", footerMethod:"POSITIONS: ASTRONOMY ENGINE · SIDEREAL LONGITUDE: LAHIRI AYANAMSA", footerDisclaimer:"ASTRONOMICAL VISUALIZATION · NOT A SUBSTITUTE FOR A REGIONAL PANCHANG", brandSubtitle:"CELESTIAL OBSERVATORY", observingFrom:"OBSERVING FROM", localSky:"LOCAL SKY", skyControls:"Sky controls", observingLocation:"Observing location", timeZoneSelector:"Time zone selector", timeZone:"Time zone", date:"Date", localTime:"Local time", view:"VIEW", toggleTrails:"Toggle planetary trails", toggleLabels:"Toggle planet labels", resetView:"Reset view", canvasLabel:"Interactive three-dimensional geocentric sky", wheelLabel:"Rashi, Nakshatra, and Pada celestial rings", playTimeline:"Play timeline", moveTimeline:"Move through time around selected date", loopDay:"Loop one local day", playbackStep:"Playback step", localAlmanac:"LOCAL ALMANAC", localObservances:"LOCAL OBSERVANCES", selectedDate:"SELECTED DATE", liveEphemeris:"EPHEMERIS READY", approximateMode:"APPROX. MODE", engineOffline:"3D ENGINE OFFLINE", computedEvents:"Tithi-based observance indicator", lunar:"LUNAR", abhijit:"Abhijit Muhurta", abhijitSub:"Approx. midday window · confirm local convention", rahuKaal:"Rahu Kaal", rahuSub:"Approx. {day} segment · avoid auspicious starts", ekadashi:"Ekadashi observance", purnima:"Purnima", amavasya:"Amavasya", noObservance:"No major lunar observance", janmaAkshar:"Janma naam akshar", padaNaamRashi:"Pada · naam akshar · Rashi", retrograde:"Retrograde", inRashi:"in Rashi", allPadas:"all four Padas", showPosition:"Show {name} position", selectPlanet:"Select {name}", dayLoop:"DAY LOOP", local:"LOCAL", chakraReset:"Chakra reset", dateLimit:"Reached the supported date limit", stepSecond:"Advance 1 second", stepMinute:"Advance 1 minute", stepHour:"Advance 1 hour", stepDay:"Advance 1 day", stepMonth:"Advance 1 month", stepYear:"Advance 1 year", solarRise:"RISE", solarSet:"SET", bhavaTitle:"12 Houses · Whole-sign", bhavaNote:"Transit houses from the selected date, time, and location using whole-sign houses. Interpretations describe traditional themes, not guaranteed outcomes.", lagna:"Ascendant", house:"House", houseLord:"House lord", occupies:"Occupants", vacant:"No planets", lordPosition:"Lord placement", themes:"Traditional themes", planetRole:"Natural significations", ownsHouses:"Rules houses", houseIntro:"House", inHouse:"in House", transitChart:"Transit chart", traditionalCaution:"Traditional astrological interpretation only; not a certain or scientifically established prediction."
        },
        hi: {
          liveSky:"भू-केंद्रित आकाश · लाहिड़ी अयनांश", planetaryPositions:"ग्रहों की स्थिति", mapCaption:"ग्रहों के व्यास अनुपात में · कक्षीय पथ सांकेतिक", astronomyEngine:"खगोलीय गणना इंजन", geocentric:"भू-केंद्रित", longitudeAngular:"देशांतर कोणीय है", schematicLanes:"कक्षीय पथ सांकेतिक हैं", hoverPlanet:"ग्रह पर कर्सर ले जाएँ", panchang:"पंचांग", tithi:"तिथि", paksha:"पक्ष", lunarFortnight:"चंद्र पक्ष", nakshatra:"नक्षत्र", yoga:"योग", halfTithi:"अर्ध-तिथि विभाजन", moonRashi:"राशि · चंद्र", sunrise:"सूर्योदय", sunset:"सूर्यास्त", localHorizon:"स्थानीय क्षितिज", computedAlmanac:"गणना-आधारित पंचांग।", almanacNote:"तिथि, योग और करण भू-केंद्रित निरयन देशांतर से निकाले गए हैं। क्षेत्रीय पर्व और मुहूर्त अलग हो सकते हैं; स्थानीय पंचांग से पुष्टि करें।", livePositions:"ग्रहों की वर्तमान स्थिति", grahaSidereal:"नवग्रह · निरयन", celestialFix:"खगोलीय स्थिति", rashi:"राशि", longitude:"देशांतर", pada:"पाद", skyAlmanac:"आकाश पंचांग", footerMethod:"स्थिति: खगोलीय गणना इंजन · निरयन देशांतर: लाहिड़ी अयनांश", footerDisclaimer:"खगोलीय दृश्यांकन · क्षेत्रीय पंचांग का विकल्प नहीं", brandSubtitle:"खगोलीय वेधशाला", observingFrom:"अवलोकन स्थान", localSky:"स्थानीय आकाश", skyControls:"आकाश नियंत्रण", observingLocation:"अवलोकन स्थान चुनें", timeZoneSelector:"समय क्षेत्र चुनें", date:"तारीख", localTime:"स्थानीय समय", view:"दृश्य", toggleTrails:"ग्रहों की कक्षीय लकीरें दिखाएँ/छिपाएँ", toggleLabels:"ग्रहों के नाम दिखाएँ/छिपाएँ", resetView:"दृश्य रीसेट करें", canvasLabel:"इंटरैक्टिव त्रि-आयामी भू-केंद्रित आकाश", wheelLabel:"राशि, नक्षत्र और पाद के खगोलीय चक्र", playTimeline:"समयरेखा चलाएँ", moveTimeline:"चयनित तारीख के आसपास समय बदलें", loopDay:"स्थानीय दिन का चक्र", playbackStep:"समय बढ़ाने की इकाई", localAlmanac:"स्थानीय पंचांग", localObservances:"स्थानीय पर्व एवं मुहूर्त", selectedDate:"चयनित तारीख", liveEphemeris:"खगोलीय गणना तैयार", approximateMode:"अनुमानित मोड", engineOffline:"3D इंजन उपलब्ध नहीं", computedEvents:"तिथि आधारित पर्व संकेत", lunar:"चंद्र", abhijit:"अभिजित मुहूर्त", abhijitSub:"अनुमानित मध्याह्न समय · स्थानीय परंपरा से पुष्टि करें", rahuKaal:"राहु काल", rahuSub:"अनुमानित {day} वार का समय · शुभ कार्य आरंभ न करें", ekadashi:"एकादशी व्रत", purnima:"पूर्णिमा", amavasya:"अमावस्या", noObservance:"कोई प्रमुख चंद्र पर्व नहीं", janmaAkshar:"जन्म नामाक्षर", padaNaamRashi:"पाद · नामाक्षर · राशि", retrograde:"वक्री", inRashi:"राशि में", allPadas:"चारों पाद", showPosition:"{name} की स्थिति दिखाएँ", selectPlanet:"{name} चुनें", dayLoop:"दैनिक चक्र", local:"स्थानीय", chakraReset:"चक्र रीसेट हुआ", dateLimit:"समर्थित तारीख की सीमा तक पहुँच गए", stepSecond:"1 सेकंड आगे बढ़ाएँ", stepMinute:"1 मिनट आगे बढ़ाएँ", stepHour:"1 घंटा आगे बढ़ाएँ", stepDay:"1 दिन आगे बढ़ाएँ", stepMonth:"1 महीना आगे बढ़ाएँ", stepYear:"1 वर्ष आगे बढ़ाएँ", solarRise:"उदय", solarSet:"अस्त", bhavaTitle:"12 भाव · पूर्ण राशि पद्धति", bhavaNote:"चुनी तारीख, समय और स्थान के आधार पर गोचर भाव; पूर्ण राशि पद्धति। अर्थ पारंपरिक विषय बताते हैं, निश्चित फल नहीं।", lagna:"लग्न", house:"भाव", houseLord:"भावेश", occupies:"स्थित ग्रह", vacant:"कोई ग्रह नहीं", lordPosition:"भावेश की स्थिति", themes:"पारंपरिक विषय", planetRole:"ग्रह के सामान्य कारक", ownsHouses:"स्वामित्व वाले भाव", houseIntro:"भाव", inHouse:"भाव में", transitChart:"गोचर कुंडली", traditionalCaution:"यह पारंपरिक ज्योतिषीय व्याख्या है; इसे निश्चित या वैज्ञानिक रूप से प्रमाणित भविष्यवाणी न मानें।"
        }
      };
      let language = "hi";
      const t = (key, values={}) => {
        const extra={
          manglikTitle:{en:"Mangal Dosha check",hi:"मंगल दोष जाँच"},
          placeSearchLabel:{en:"Search for a place",hi:"स्थान खोजें"},
          placeSearchPlaceholder:{en:"Search city or place",hi:"शहर या स्थान खोजें"},
          placeSearchButton:{en:"Search places",hi:"स्थान खोजें"},
          placeSearchLoading:{en:"Searching places…",hi:"स्थान खोजे जा रहे हैं…"},
          placeSearchEmpty:{en:"No matching places found. Try another spelling.",hi:"स्थान नहीं मिला। कोई दूसरा नाम लिखकर खोजें।"},
          placeSearchError:{en:"Place search is unavailable. Check your connection and try again.",hi:"स्थान खोज API उपलब्ध नहीं है। इंटरनेट जाँचकर फिर कोशिश करें।"},
          placeSearchHint:{en:"Enter at least 2 letters to search.",hi:"खोजने के लिए कम से कम 2 अक्षर लिखें।"},
          placeSearchAttribution:{en:"Place search by Open-Meteo Geocoding API",hi:"स्थान खोज: Open-Meteo Geocoding API"},
          placeSelected:{en:"Selected {place} · press Apply to update",hi:"चुना गया स्थान: {place} · अपडेट के लिए लागू करें दबाएँ"},
          applyControls:{en:"Apply",hi:"लागू करें"},
          controlsApplied:{en:"Date, time, and place applied",hi:"तारीख, समय और स्थान लागू किए गए"},
          invalidSelection:{en:"Choose a valid date, time, and place before applying.",hi:"लागू करने से पहले सही तारीख, समय और स्थान चुनें।"},
          zoomControls:{en:"Chart zoom controls",hi:"चक्र ज़ूम नियंत्रण"},
          zoom:{en:"ZOOM",hi:"ज़ूम"},
          zoomIn:{en:"Zoom in",hi:"ज़ूम बढ़ाएँ"},
          zoomOut:{en:"Zoom out",hi:"ज़ूम घटाएँ"},
          zoomReset:{en:"Reset chart view",hi:"चक्र का दृश्य रीसेट करें"},
          selectPlace:{en:"Select {place}",hi:"{place} चुनें"},
          locationCoordinates:{en:"Coordinates {lat}, {lon} · {zone}",hi:"निर्देशांक {lat}, {lon} · {zone}"},
          selectedChart:{en:"SELECTED CHART",hi:"चयनित कुंडली"},
          fromAscendant:{en:"FROM ASCENDANT",hi:"लग्न से"},
          fromMoon:{en:"FROM MOON",hi:"चंद्र से"},
          fromVenus:{en:"FROM VENUS",hi:"शुक्र से"},
          manglikYes:{en:"Manglik by Lagna",hi:"लग्न से मांगलिक"},
          manglikNo:{en:"Not Manglik by Lagna",hi:"लग्न से मांगलिक नहीं"},
          manglikContext:{en:"Mars in House {house} · {sign} · {degree}",hi:"मंगल भाव {house} में · {sign} · {degree}"},
          manglikRefYes:{en:"Dosha indication",hi:"दोष संकेत"},
          manglikRefNo:{en:"No dosha indication",hi:"दोष संकेत नहीं"},
          rulePass:{en:"YES",hi:"हाँ"},
          ruleFail:{en:"NO",hi:"नहीं"},
          rulePending:{en:"NEEDS DATA",hi:"जानकारी चाहिए"},
          ownSignRelief:{en:"Mars in own sign (Aries or Scorpio)",hi:"मंगल स्वराशि मेष या वृश्चिक में"},
          exaltedRelief:{en:"Mars exalted in Capricorn",hi:"मंगल उच्च राशि मकर में"},
          jupiterAspectRelief:{en:"Jupiter aspects Mars",hi:"गुरु की मंगल पर दृष्टि"},
          jupiterConjunction:{en:"Jupiter conjunct Mars",hi:"मंगल-गुरु युति"},
          moonConjunction:{en:"Moon conjunct Mars",hi:"मंगल-चंद्र युति"},
          secondHouseException:{en:"Mars in 2nd house in Gemini or Virgo",hi:"दूसरे भाव में मिथुन या कन्या राशि का मंगल"},
          yogaKarakaCondition:{en:"Cancer or Leo Ascendant (Mars as Yoga Karaka)",hi:"कर्क या सिंह लग्न (मंगल योगकारक)"},
          friendlySignCondition:{en:"Mars in a friendly sign",hi:"मंगल मित्र ग्रह की राशि में"},
          partnerCondition:{en:"Both partners have Manglik indication",hi:"दोनों जीवनसाथियों की मांगलिक स्थिति"},
          ageCondition:{en:"Age above 28 (disputed modifier)",hi:"28 वर्ष से अधिक आयु (विवादित नियम)"},
          directAspectAt:{en:"Jupiter's 5th/7th/9th aspect reaches Mars' sign/house.",hi:"गुरु की पंचम/सप्तम/नवम दृष्टि मंगल की राशि/भाव तक पहुँचती है।"},
          ownSignDetail:{en:"Mars sign: {sign}.",hi:"मंगल की राशि: {sign}।"},
          exaltedDetail:{en:"Mars sign: {sign}.",hi:"मंगल की राशि: {sign}।"},
          conjunctionDetail:{en:"Mars: {mars}; Jupiter: {jupiter}.",hi:"मंगल: {mars}; गुरु: {jupiter}।"},
          moonConjunctionDetail:{en:"Mars: {mars}; Moon: {moon}.",hi:"मंगल: {mars}; चंद्र: {moon}।"},
          secondHouseDetail:{en:"From Lagna: House {house}, {sign}.",hi:"लग्न से: भाव {house}, {sign}।"},
          yogaKarakaDetail:{en:"Ascendant: {sign}.",hi:"लग्न राशि: {sign}।"},
          friendlySignDetail:{en:"Sign lord: {lord}; Mars' traditional friendship relation is used.",hi:"राशि स्वामी: {lord}; मंगल का पारंपरिक नैसर्गिक मैत्री-संबंध लिया गया है।"},
          partnerDetail:{en:"Enter a second birth chart to compare both charts.",hi:"दोनों कुंडलियों की तुलना के लिए दूसरे व्यक्ति की जन्म-कुंडली चाहिए।"},
          ageDetail:{en:"Selected date is treated as birth date; calculated age: {age}.",hi:"चुनी तारीख को जन्मतिथि मानकर आयु: {age} वर्ष।"},
          ageUnavailable:{en:"Selected date is in the future; age cannot be evaluated.",hi:"चुनी तारीख भविष्य की है; आयु की गणना नहीं हो सकती।"},
          ruleNotCancellation:{en:"Favorable factor; not treated as an automatic cancellation.",hi:"अनुकूल कारक; इसे अपने-आप पूर्ण दोष-भंग नहीं मानते।"},
          ruleCancellation:{en:"Traditional cancellation indication; schools differ.",hi:"पारंपरिक दोष-परिहार संकेत; मत/परंपराएँ भिन्न हैं।"},
          ruleNoCancellation:{en:"This listed condition is not present.",hi:"यह शर्त इस कुंडली में नहीं दिखती।"},
          ruleNeedsPartner:{en:"Comparison pending",hi:"तुलना बाकी"},
          doshaNotPresentConclusion:{en:"The Lagna-based Manglik indication is not present. Other traditional cancellation conditions are shown below for context.",hi:"लग्न से मंगल दोष का मूल संकेत नहीं है। संदर्भ के लिए अन्य पारंपरिक परिहार-शर्तें नीचे दी हैं।"},
          doshaReliefConclusion:{en:"The Lagna-based indication is present, with {count} traditional cancellation indication(s). Some traditions treat these as partial relief or cancellation; this is not a universal verdict.",hi:"लग्न से मंगल दोष का संकेत है; साथ में {count} पारंपरिक दोष-परिहार संकेत हैं। कुछ परंपराएँ इन्हें आंशिक परिहार या दोष-भंग मानती हैं; यह सर्वमान्य निष्कर्ष नहीं है।"},
          doshaNoReliefConclusion:{en:"The Lagna-based indication is present. No listed direct cancellation condition is shown; the second-chart and age factors are reported separately.",hi:"लग्न से मंगल दोष का संकेत है। सूचीबद्ध प्रत्यक्ष दोष-भंग शर्त नहीं मिली; दूसरी कुंडली और आयु के नियम अलग से दिखाए गए हैं।"},
          manglikBasis:{en:"Calculated for {date} · {time} · {place}",hi:"गणना: {date} · {time} · {place}"},
          manglikMethod:{en:"Lagna rule: Mars in houses 1, 2, 4, 7, 8, or 12. The listed sign, aspect, conjunction, house, Yoga Karaka, and age conditions are checked below; traditions differ on whether they cancel or only reduce the dosha. Moon/Venus are additional references. Partner comparison needs a second chart. This is traditional astrology, not a scientific prediction.",hi:"लग्न से नियम: मंगल भाव 1, 2, 4, 7, 8 या 12 में हो। नीचे राशि, दृष्टि, युति, भाव, योगकारक और आयु की दी गई शर्तें जाँची गई हैं; दोष-भंग या कमी को लेकर परंपराओं में मतभेद हैं। चंद्र/शुक्र अतिरिक्त संदर्भ हैं। जीवनसाथी की तुलना के लिए दूसरी कुंडली चाहिए। यह पारंपरिक ज्योतिष है, वैज्ञानिक भविष्यवाणी नहीं।"},
          placeInputHint:{en:"Choose a place above; the chart and Mangal check use its coordinates and time zone.",hi:"ऊपर स्थान चुनें; कुंडली और मंगल जाँच उसी के निर्देशांक व समय-क्षेत्र का उपयोग करते हैं।"},
          languageLabel:{en:"Language",hi:"भाषा"},
          nakLord:{en:"Nakshatra lord",hi:"नक्षत्र स्वामी"},
          dispositor:{en:"Dispositor",hi:"राशि स्वामी"},
          planetAspects:{en:"Aspects houses",hi:"दृष्टि वाले भाव"},
          aspecting:{en:"Aspected by",hi:"दृष्टि डालने वाले ग्रह"},
          yuti:{en:"Same-sign planets",hi:"इसी राशि के ग्रह"},
          noOtherPlanet:{en:"None",hi:"कोई नहीं"},
          tooltipHint:{en:"Hover for details · use the buttons below to zoom; regular scroll moves the page.",hi:"विवरण हेतु कर्सर रखें · नीचे के बटनों से ज़ूम करें; सामान्य स्क्रॉल से पेज चलेगा।"},
          guideCenter:{en:"← CENTER · INNER",hi:"← केंद्र · भीतरी"},
          guideOuter:{en:"OUTER · LORDS →",hi:"बाहरी · स्वामी →"},
          chartGuideTitle:{en:"READ FROM CENTER TO OUTER RING",hi:"केंद्र से बाहरी रिंग की ओर पढ़ें"},
          guidePlanetsTitle:{en:"Planets & orbits",hi:"ग्रह और कक्षाएँ"},
          guidePlanetsCopy:{en:"Planet markers show sidereal longitude; dotted lanes are schematic. The slim gold track marks local daylight. Select a planet for details.",hi:"ग्रह-चिह्न निरयन देशांतर दिखाते हैं; बिंदीदार कक्षाएँ संकेतात्मक हैं। पतली सुनहरी रिंग स्थानीय दिन का समय दिखाती है। विवरण के लिए ग्रह चुनें।"},
          guideRashiTitle:{en:"Rashi + Bhava",hi:"राशि + भाव"},
          guideRashiCopy:{en:"Each sector pairs a zodiac sign with a house number counted from Lagna.",hi:"हर खंड में राशि और लग्न से गिना गया भाव नंबर साथ दिखता है।"},
          guideHouseLordTitle:{en:"Bhava lord",hi:"भाव स्वामी"},
          guideHouseLordCopy:{en:"The adjacent H# · planet band names the ruler of that house's sign.",hi:"साथ वाली H# · ग्रह पट्टी उस भाव की राशि के स्वामी को दिखाती है।"},
          guideNakshatraTitle:{en:"Nakshatra + Pada",hi:"नक्षत्र + पाद"},
          guideNakshatraCopy:{en:"The highlighted Nakshatra belongs to the Moon. The next ring shows each Pada's traditional name sound.",hi:"उभरा हुआ नक्षत्र चंद्रमा का है। अगली रिंग हर पाद की पारंपरिक नाम-ध्वनि दिखाती है।"},
          guideNakLordTitle:{en:"Nakshatra lord",hi:"नक्षत्र स्वामी"},
          guideNakLordCopy:{en:"The outermost colored band shows the ruling planet for each Nakshatra.",hi:"सबसे बाहरी रंगीन पट्टी हर नक्षत्र का स्वामी ग्रह दिखाती है।"},
          guideNameExampleTitle:{en:"Name-syllable example:",hi:"नाम-अक्षर का उदाहरण:"},
          guideNameExample:{en:"Moon in {nakshatra}, Pada {pada} → use “{sound}” as a traditional first sound. Example: Mrigashira Pada 4 → “Ki” → Kiran. Customs vary.",hi:"चंद्रमा {nakshatra}, पाद {pada} में → पारंपरिक नाम-ध्वनि “{sound}” देखें। उदाहरण: मृगशिरा पाद 4 → “कि” → किरण। परंपराएँ अलग हो सकती हैं।"},
          wholeSignTransit:{en:"whole-sign transit",hi:"पूर्ण-राशि गोचर"},
          occupiedHouse:{en:"Occupied house",hi:"स्थित भाव"},
          houseInterpretation:{en:"House + planet interpretation",hi:"भाव और ग्रह का संयुक्त संकेत"},
          house12Effect:{en:"Planet in the 12th house",hi:"12वें भाव में ग्रह"},
          ownedHouseEffect:{en:"Effect of owned houses",hi:"स्वामित्व वाले भावों का संबंध"},
          noOwnedHouses:{en:"No houses owned in this chart.",hi:"इस गोचर कुंडली में इस ग्रह का कोई भाव-स्वामित्व नहीं।"},
          houseEffect:{en:"House theme",hi:"भाव का विषय"},
          ownedHouse:{en:"Owned houses",hi:"स्वामित्व वाले भाव"},
          aspectHouse:{en:"Aspected houses",hi:"दृष्टि वाले भाव"},
          incomingAspects:{en:"Incoming aspects",hi:"इस भाव पर दृष्टि"},
          dignity:{en:"Sign dignity",hi:"राशि में स्थिति"},
          combustion:{en:"Combustion",hi:"अस्त स्थिति"},
          directMotion:{en:"Direct",hi:"मार्गी"},
          combust:{en:"Combust",hi:"अस्त"},
          notCombust:{en:"Not combust",hi:"अस्त नहीं"},
          exalted:{en:"Exalted",hi:"उच्च"},
          debilitated:{en:"Debilitated",hi:"नीच"},
          ownSign:{en:"Own sign",hi:"स्वराशि"},
          friendlySign:{en:"Friendly sign",hi:"मित्र राशि"},
          neutralSign:{en:"Neutral sign",hi:"सम राशि"},
          enemySign:{en:"Enemy sign",hi:"शत्रु राशि"},
          houseVacant:{en:"Empty house",hi:"खाली भाव"},
          occupants:{en:"Occupying planets",hi:"स्थित ग्रह"},
          auspiciousness:{en:"Traditional auspicious / challenging indications",hi:"पारंपरिक शुभ / चुनौतीपूर्ण संकेत"},
          dispositorRelation:{en:"The sign lord disposes this planet and links its expression to the lord's placement.",hi:"राशि स्वामी इस ग्रह का डिस्पोज़िटर है; ग्रह के फल की पारंपरिक व्याख्या में स्वामी की स्थिति भी देखी जाती है।"},
          traditionalLabel:{en:"Traditional interpretation · not a scientifically established prediction.",hi:"पारंपरिक ज्योतिषीय व्याख्या · वैज्ञानिक रूप से प्रमाणित भविष्यवाणी नहीं।"},
          noIncoming:{en:"No incoming planetary aspect in this simplified aspect model.",hi:"इस सरल दृष्टि-पद्धति में कोई ग्रह इस भाव को दृष्टि नहीं दे रहा।"},
          conjunctions:{en:"Conjunctions",hi:"युति"},
          lifeAreas:{en:"Traditional life themes",hi:"पारंपरिक जीवन-विषय"},
          transitCaveat:{en:"Transit chart only; Vimshottari dasha needs birth date, exact birth time, and birthplace.",hi:"यह गोचर कुंडली है; विंशोत्तरी दशा के लिए जन्म-तिथि, सटीक जन्म-समय और जन्म-स्थान चाहिए।"},
          planetHouseDetails:{en:"PLANET · HOUSE DETAILS",hi:"ग्रह · भाव विवरण"},
          hoverToRead:{en:"Hover over or select a planet to keep its house relationships here.",hi:"ग्रह पर hover करें या उसे चुनें; भाव-संबंध यहाँ पढ़ने के लिए बने रहेंगे।"},
          moreInPanel:{en:"Full house relationships are shown in the details panel.",hi:"भावों के पूरे संबंध विवरण पैनल में दिखते हैं।"},
          motionHeadline:{en:"Apparent planetary motion",hi:"पृथ्वी से दिखाई देने वाली चाल"},
          motionCurrentDirect:{en:"Currently direct",hi:"अभी मार्गी"},
          motionCurrentRetrograde:{en:"Currently retrograde",hi:"अभी वक्री"},
          motionDirectDirection:{en:"Eastward · direct",hi:"पूर्वगामी · मार्गी"},
          motionRetrogradeDirection:{en:"Westward · retrograde",hi:"पश्चिमगामी · वक्री"},
          motionUpcoming:{en:"Next direction change",hi:"अगला चाल-परिवर्तन"},
          motionPrevious:{en:"Previous direction change",hi:"पिछला चाल-परिवर्तन"},
          motionRetrogradeToDirect:{en:"Retrograde to direct",hi:"वक्री से मार्गी"},
          motionDirectToRetrograde:{en:"Direct to retrograde",hi:"मार्गी से वक्री"},
          motionRetrogradeDuration:{en:"Retrograde interval: {days} days",hi:"वक्री अवधि: {days} दिन"},
          motionNoEngine:{en:"Station time unavailable without the astronomy engine.",hi:"खगोलीय गणना इंजन के बिना चाल-परिवर्तन का समय उपलब्ध नहीं है।"},
          motionMethod:{en:"Calculated from geocentric apparent longitude; retrograde is an apparent effect of relative orbital motion.",hi:"भू-केंद्रित प्रत्यक्ष देशांतर से गणना; वक्री गति कक्षीय सापेक्ष गति का दृश्य प्रभाव है।"},
          stepWeek:{en:"Advance 1 week",hi:"1 सप्ताह आगे बढ़ाएँ"}
        };
        return Object.entries(values).reduce((text,[name,value])=>text.replace(`{${name}}`,value),translations[language][key]||translations.en[key]||extra[key]?.[language]||key);
      };
      const localized = (english,hindi) => language==="hi"?hindi:english;
      const rashiName = index => localized(rashi[index],rashiHindi[index]);
      const nakName = index => localized(nakshatras[index],nakshatrasHindi[index]);
      const tithiName = index => localized(tithis[index],tithisHindi[index]);
      const yogaName = index => localized(yogas[index],yogasHindi[index]);
      const karanaNameAt = index => localized(karanaNames[index],karanaHindi[index]);
      const padaName = (nakIndex,padaIndex) => localized(padaSyllables[nakIndex][padaIndex],padaHindi[nakIndex][padaIndex]);
      const rashiLords = ["Mars","Venus","Mercury","Moon","Sun","Mercury","Venus","Mars","Jupiter","Saturn","Saturn","Jupiter"];
      const nakshatraLords = ["Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury"];
      const aspectOffsets = {Mars:[4,7,8],Jupiter:[5,7,9],Saturn:[3,7,10]};
      const houseNames = [
        ["Lagna (Tanu)","लग्न (तनु)"],["Dhana","धन"],["Parakrama","पराक्रम"],
        ["Sukha","सुख"],["Putra","पुत्र"],["Rina–Shatru","ऋण एवं शत्रु"],
        ["Vivaha","विवाह"],["Ayu–Rahasya","आयु एवं रहस्य"],["Bhagya","भाग्य"],
        ["Karma","कर्म"],["Labha","लाभ"],["Vyaya–Moksha","व्यय एवं मोक्ष"]
      ];
      const houseThemes = [
        ["Body, health, appearance, personality, temperament, confidence, life direction","शरीर, स्वास्थ्य, रूप-रंग, व्यक्तित्व, स्वभाव, आत्मविश्वास, जीवन-दिशा"],
        ["Wealth, savings, family, speech, food, ornaments, family assets","धन, बचत, परिवार, वाणी, भोजन, आभूषण, पारिवारिक संपत्ति"],
        ["Courage, younger siblings, communication, writing, skills, short journeys, effort","साहस, छोटे भाई-बहन, संचार, लेखन, कौशल, छोटी यात्राएँ, प्रयास"],
        ["Mother, home, land, vehicles, peace of mind, domestic happiness, early education","माता, मकान, जमीन, वाहन, मानसिक शांति, घरेलू सुख, प्रारंभिक शिक्षा"],
        ["Children, intellect, love, creativity, higher study, past merit, speculation","संतान, बुद्धि, प्रेम, रचनात्मकता, उच्च अध्ययन, पूर्व-पुण्य, सट्टा"],
        ["Debt, illness, enemies, competition, service, disputes, litigation, daily work","कर्ज, रोग, शत्रु, प्रतियोगिता, नौकरी, विवाद, मुकदमे, दैनिक कार्य"],
        ["Marriage, spouse, business, partnerships, agreements, public relations","विवाह, जीवनसाथी, व्यवसाय, साझेदारी, समझौते, सार्वजनिक संबंध"],
        ["Longevity, sudden change, inheritance, hidden wealth, secrets, research, occult study","आयु, अचानक परिवर्तन, विरासत, गुप्त धन, रहस्य, अनुसंधान, गूढ़ विद्या"],
        ["Fortune, dharma, teachers, father, spirituality, higher education, long journeys","भाग्य, धर्म, गुरु, पिता, आध्यात्मिकता, उच्च शिक्षा, लंबी यात्राएँ"],
        ["Career, business, position, reputation, authority, leadership, public identity","करियर, व्यवसाय, पद, प्रतिष्ठा, अधिकार, नेतृत्व, सामाजिक पहचान"],
        ["Income, gains, fulfilled wishes, elder siblings, friends, networks, achievements","आय, लाभ, इच्छापूर्ति, बड़े भाई-बहन, मित्र, नेटवर्क, उपलब्धियाँ"],
        ["Expenses, foreign places, sleep, solitude, charity, letting go, spiritual liberation","खर्च, विदेश, निद्रा, एकांत, दान, त्याग, आध्यात्मिक मुक्ति"]
      ];
      const planetThemes = {
        Sun:["Soul, leadership, honor, government, authority, confidence","आत्मा, नेतृत्व, सम्मान, सरकार, अधिकार, आत्मविश्वास"],
        Moon:["Mind, emotions, peace, imagination, motherhood, water","मन, भावनाएँ, मानसिक शांति, कल्पना, मातृत्व, जल"],
        Mars:["Courage, energy, anger, land, property, technology, initiative","साहस, ऊर्जा, क्रोध, भूमि, संपत्ति, तकनीक, पराक्रम"],
        Mercury:["Intellect, trade, mathematics, logic, communication, writing, technical skill","बुद्धि, व्यापार, गणित, तर्क, संचार, लेखन, तकनीकी कौशल"],
        Jupiter:["Knowledge, dharma, fortune, education, prosperity, justice","ज्ञान, धर्म, भाग्य, शिक्षा, समृद्धि, न्याय"],
        Venus:["Love, marriage happiness, beauty, art, music, vehicles, luxury","प्रेम, विवाह-सुख, सौंदर्य, कला, संगीत, वाहन, विलासिता"],
        Saturn:["Karma, discipline, struggle, delay, labor, responsibility, longevity","कर्म, अनुशासन, संघर्ष, देरी, मेहनत, जिम्मेदारी, दीर्घायु"],
        Rahu:["Ambition, illusion, modern technology, foreign places, fame, unusual desires","महत्वाकांक्षा, भ्रम, आधुनिक तकनीक, विदेश, प्रसिद्धि, असामान्य इच्छाएँ"],
        Ketu:["Moksha, renunciation, meditation, mystery, spirituality, research","मोक्ष, वैराग्य, ध्यान, रहस्य, आध्यात्मिकता, अनुसंधान"]
      };
      const planetKarakatva = {
        Sun:{
          people:["Father, ruler, authority figure","पिता, राजा, अधिकारी"],
          body:["Heart, eyes, bones","हृदय, आँखें, हड्डियाँ"],
          positive:["Leadership, recognition, confidence","नेतृत्व, प्रतिष्ठा, आत्मविश्वास"],
          challenging:["Pride, excessive control, misuse of authority","अहंकार, अधिक नियंत्रण, अधिकार का दुरुपयोग"]
        },
        Moon:{
          people:["Mother, maternal family","माता, मातृ पक्ष"],
          body:["Brain, chest, bodily fluids","मस्तिष्क, छाती, शरीर के तरल पदार्थ"],
          positive:["Peace, care, compassion","शांति, देखभाल, करुणा"],
          challenging:["Emotional fluctuation, oversensitivity","भावनात्मक अस्थिरता, अति-संवेदनशीलता"]
        },
        Mars:{
          people:["Younger siblings, soldiers","छोटे भाई-बहन, सैनिक"],
          body:["Blood, muscles","रक्त, मांसपेशियाँ"],
          positive:["Courage, strength, initiative","साहस, शक्ति, पहल"],
          challenging:["Anger, haste, aggression","क्रोध, जल्दबाजी, आक्रामकता"]
        },
        Mercury:{
          people:["Maternal uncle, friends","मामा, मित्र"],
          body:["Skin, nervous system","त्वचा, तंत्रिका तंत्र"],
          positive:["Intelligence, reasoning, communication","बुद्धिमत्ता, तर्क, संवाद"],
          challenging:["Cunning, indecision, confusion","चालाकी, असमंजस, भ्रम"]
        },
        Jupiter:{
          people:["Teacher, guide, children; husband in traditional readings for women","गुरु, शिक्षक, संतान; पारंपरिक स्त्री-कुंडली में पति"],
          body:["Liver, body fat","यकृत, शरीर की वसा"],
          positive:["Wisdom, generosity, guidance","ज्ञान, उदारता, मार्गदर्शन"],
          challenging:["Overconfidence, excess","अति-आत्मविश्वास, अतिरेक"]
        },
        Venus:{
          people:["Spouse in traditional readings for men, beloved","पारंपरिक पुरुष-कुंडली में पत्नी, प्रियजन"],
          body:["Reproductive organs","प्रजनन अंग"],
          positive:["Love, creativity, refinement","प्रेम, रचनात्मकता, सौंदर्य-बोध"],
          challenging:["Overindulgence, excessive attachment to comfort","अत्यधिक भोग-विलास, सुख-सुविधा से आसक्ति"]
        },
        Saturn:{
          people:["Elderly people, workers, servants","वृद्ध व्यक्ति, श्रमिक, सेवक"],
          body:["Joints, legs, teeth","जोड़, पैर, दाँत"],
          positive:["Discipline, patience, endurance","अनुशासन, धैर्य, सहनशीलता"],
          challenging:["Delay, rigidity, harshness","देरी, कठोरता, रूखापन"]
        },
        Rahu:{
          people:["Foreigners, outsiders, unfamiliar communities","विदेशी व्यक्ति, बाहरी समुदाय"],
          body:["Traditionally linked with poison and uncertain disorders","परंपरागत रूप से विष एवं अनिश्चित विकारों से संबंध"],
          positive:["Innovation, ambition, unconventional reach","नवाचार, महत्वाकांक्षा, नए क्षेत्रों तक पहुँच"],
          challenging:["Greed, obsession, illusion","लालच, आसक्ति, भ्रम"]
        },
        Ketu:{
          people:["Ascetics, renunciants","साधु, तपस्वी"],
          body:["Traditionally linked with subtle or unclear disorders","परंपरागत रूप से सूक्ष्म एवं अस्पष्ट विकारों से संबंध"],
          positive:["Spiritual insight, research, detachment","आध्यात्मिक अंतर्दृष्टि, अनुसंधान, वैराग्य"],
          challenging:["Isolation, indifference, disconnection","अलगाव, उदासीनता, कटाव"]
        }
      };
      const twelfthHouseEffects = {
        Sun:["Foreign work, private leadership, or a need for solitude; themes of authority and father may feel less visible.","विदेश में कार्य, पर्दे के पीछे नेतृत्व या एकांत की चाह; अधिकार और पिता से जुड़े विषय कम प्रत्यक्ष रह सकते हैं।"],
        Moon:["Emotional sensitivity, vivid imagination, and a stronger need for rest or privacy; sleep may need attention.","भावनात्मक संवेदनशीलता, कल्पनाशीलता और विश्राम/निजता की चाह बढ़ सकती है; नींद पर ध्यान देना उपयोगी हो सकता है।"],
        Mars:["High expenditure or restless effort; energy may go into foreign work, travel, or behind-the-scenes tasks.","खर्च या बेचैनी बढ़ सकती है; ऊर्जा विदेश, यात्रा या पर्दे के पीछे के कामों में लग सकती है।"],
        Mercury:["Research, writing, analysis, or trade done privately or across borders; watch scattered expenses.","एकांत या विदेशी संपर्कों से जुड़े शोध, लेखन, विश्लेषण या व्यापार के अवसर; बिखरे खर्च पर ध्यान रखें।"],
        Jupiter:["Spending on learning, charity, or spiritual pursuits; possible links with distant places or education.","शिक्षा, दान या आध्यात्मिक कार्यों पर खर्च; दूरस्थ स्थानों या विदेश में अध्ययन से संबंध बन सकता है।"],
        Venus:["Spending on comfort, art, relationships, or travel; private affection and luxury are emphasized.","सुख-सुविधा, कला, संबंध या यात्रा पर खर्च; निजी प्रेम और विलासिता के विषय उभर सकते हैं।"],
        Saturn:["Duty in isolation or distant settings; slow, sustained work, restraint, and long-term foreign ties.","एकांत या दूरस्थ स्थानों में जिम्मेदारी; धीमा, लगातार काम, संयम और लंबे विदेशी संबंध।"],
        Rahu:["Strong pull toward foreign or unusual settings and ambitious spending; keep choices deliberate.","विदेशी या असामान्य वातावरण और महत्वाकांक्षी खर्च की ओर आकर्षण; निर्णय सोच-समझकर लें।"],
        Ketu:["Detachment from material comforts, retreat, meditation, and inward searching; avoid neglecting practical needs.","भौतिक सुखों से दूरी, एकांत, ध्यान और आत्मचिंतन; व्यावहारिक जरूरतों की उपेक्षा न करें।"]
      };
      // Physical radii use the Sun as the 0.2-unit reference; lunar nodes are symbolic points.
      const bodies = [
        {id:"Sun",name:"Surya",hi:"सूर्य",en:"Sun",glyph:"☉",color:0xffc85a,radius:.2,body:"Sun"},
        {id:"Moon",name:"Chandra",hi:"चंद्र",en:"Moon",glyph:"☽",color:0xc9ced6,radius:.2*1737.4/696340,body:"Moon"},
        {id:"Mars",name:"Mangala",hi:"मंगल",en:"Mars",glyph:"♂",color:0xd66a50,radius:.2*3389.5/696340,body:"Mars"},
        {id:"Mercury",name:"Budha",hi:"बुध",en:"Mercury",glyph:"☿",color:0xa7a39a,radius:.2*2439.7/696340,body:"Mercury"},
        {id:"Jupiter",name:"Guru",hi:"गुरु",en:"Jupiter",glyph:"♃",color:0xd5ad7b,radius:.2*69911/696340,body:"Jupiter"},
        {id:"Venus",name:"Shukra",hi:"शुक्र",en:"Venus",glyph:"♀",color:0xe8d8b2,radius:.2*6051.8/696340,body:"Venus"},
        {id:"Saturn",name:"Shani",hi:"शनि",en:"Saturn",glyph:"♄",color:0xc2b08b,radius:.2*58232/696340,body:"Saturn"},
        {id:"Rahu",name:"Rahu",hi:"राहु",en:"North Node",glyph:"☊",color:0x77718f,radius:.001,body:null},
        {id:"Ketu",name:"Ketu",hi:"केतु",en:"South Node",glyph:"☋",color:0x81909d,radius:.001,body:null}
      ];
      // Compress physical diameter ratios for visibility while preserving their size order.
      const planetDisplayRatio=ratio=>.68+.32*Math.pow(ratio,.28);
      const planetDisplayRadius=body=>.055*planetDisplayRatio(body.radius/.2);
      const dom = id => document.getElementById(id);
      const displayPlanet = planet => language==="hi"?planet.hi:planet.en;
      const formattedDate = date => new Intl.DateTimeFormat(language==="hi"?"hi-IN":"en-IN",{day:"2-digit",month:"short",year:"numeric",timeZone:"UTC"}).format(date);
      function applyLanguage() {
        document.documentElement.lang=language;
        document.title=language==="hi"?"Celestial Cosmos — ज्योतिष वेधशाला":"Celestial Cosmos — Jyotish Observatory";
        document.querySelectorAll("[data-i18n]").forEach(node=>{node.textContent=t(node.dataset.i18n);});
        document.querySelectorAll("[data-i18n-aria]").forEach(node=>{node.setAttribute("aria-label",t(node.dataset.i18nAria));});
        document.querySelectorAll("[data-i18n-title]").forEach(node=>{node.title=t(node.dataset.i18nTitle);});
        document.querySelectorAll("[data-i18n-placeholder]").forEach(node=>{node.placeholder=t(node.dataset.i18nPlaceholder);});
        dom("brandSubtitle").textContent=localized("VEDIC CELESTIAL OBSERVATORY","वैदिक खगोलीय वेधशाला");
        const zoneLabels={"UTC":"UTC · Universal","Asia/Kolkata":"IST · India","Asia/Kathmandu":"NPT · Kathmandu","Asia/Dubai":"GST · Dubai","Asia/Singapore":"SGT · Singapore","Asia/Tokyo":"JST · Tokyo","Europe/London":"UK · London","Europe/Berlin":"CET · Berlin","America/New_York":"ET · New York","America/Chicago":"CT · Chicago","America/Los_Angeles":"PT · Los Angeles","Australia/Sydney":"AET · Sydney"};
        document.querySelectorAll("#location option, #timezone option").forEach(option=>{
          option.textContent=option.dataset[language]||(language==="hi"&&option.dataset.hi?option.dataset.hi:(zoneLabels[option.value]||option.value.split(",").slice(-2).join(", ")));
        });
        const unitLabels={second:"stepSecond",minute:"stepMinute",hour:"stepHour",day:"stepDay",week:"stepWeek",month:"stepMonth",year:"stepYear"};
        document.querySelectorAll(".step-btn").forEach(button=>button.setAttribute("aria-label",t(unitLabels[button.dataset.unit])));
        const selectedLocation=dom("location").selectedOptions[0];
        if(selectedLocation)observer.name=selectedLocation.textContent;
        dom("headerLocation").textContent=observer.name;
        dom("liveState").textContent=window.Astronomy?t("liveEphemeris"):t("approximateMode");
        renderPlaceSearchResults();
        if(activeChartSelection)onSelectionChange?.(null);
        else {
          dom("planetTooltip").classList.remove("visible","pinned");
          pinnedTooltip=false;
          hoveredPlanetId=null;
          hoveredHouseIndex=null;
        }
        if(currentPositions.length)update();
      }
      const clamp360 = n => ((n % 360) + 360) % 360;
      const pad2 = n => String(n).padStart(2, "0");
      const bodyColor = new Map(bodies.map(b => [b.id, "#" + b.color.toString(16).padStart(6,"0")]));
      let selectedId = null;
      let stepUnit = "day";
      let playback = null;
      let playbackLastTick = 0;
      let playbackClockRemainder = 0;
      let orbitVisible = true;
      let labelsVisible = true;
      let currentPositions = [];
      let visualPositions = [];
      let planetMotionFrame = null;
      let currentHouses = null;
      let currentDaylight = null;
      let hoveredPlanetId = null;
      let hoveredHouseIndex = null;
      let pinnedTooltip = false;
      let activeChartSelection = null;
      let observer = {lat:28.6139, lon:77.2090, zone:"Asia/Kolkata", name:"New Delhi, India"};
      let placeSearchResults=[];
      let placeSearchController=null;
      let placeSearchTimer=null;
      const dateInput = dom("dateInput"), timeInput = dom("timeInput");
      const timezoneInput = dom("timezone");

      function renderPlaceSearchResults(message=null) {
        const container=dom("placeResults");
        container.replaceChildren();
        if(message) {
          const note=document.createElement("div");
          note.className="place-result-meta";
          note.textContent=message;
          note.style.padding="10px 11px";
          container.append(note);
          return;
        }
        placeSearchResults.forEach((place,index)=>{
          const button=document.createElement("button");
          button.type="button";
          button.className="place-result";
          button.setAttribute("role","option");
          button.setAttribute("aria-label",t("selectPlace",{place:place.name}));
          button.dataset.placeIndex=String(index);
          const name=document.createElement("div");
          name.className="place-result-name";
          name.textContent=place.name;
          const meta=document.createElement("div");
          meta.className="place-result-meta";
          meta.textContent=[place.admin1,place.country,place.timezone].filter(Boolean).join(" · ");
          button.append(name,meta);
          container.append(button);
        });
      }
      function ensureTimezoneOption(zone) {
        try {new Intl.DateTimeFormat("en",{timeZone:zone});}
        catch(error) {throw new Error(`Invalid time zone returned for place: ${zone}`,{cause:error});}
        let option=Array.from(timezoneInput.options).find(item=>item.value===zone);
        if(!option) {
          option=document.createElement("option");
          option.value=zone;
          option.dataset.hi=`${zone} · स्थानीय समय`;
          option.dataset.en=`${zone} · local time`;
          timezoneInput.append(option);
        }
        timezoneInput.value=zone;
      }
      function markControlsDirty() {
        dom("applyControls").disabled=false;
      }
      function applySelectedControls() {
        const selected=dom("location").selectedOptions[0];
        const parts=dom("location").value.split(",");
        const place={
          lat:Number(parts[0]),
          lon:Number(parts[1]),
          zone:timezoneInput.value,
          name:selected?.textContent||parts.slice(3).join(",")
        };
        if(!Number.isFinite(place.lat)||place.lat < -90||place.lat > 90||!Number.isFinite(place.lon)||place.lon < -180||place.lon > 180) {
          toast(t("invalidSelection"));
          return;
        }
        let instant;
        try {
          new Intl.DateTimeFormat("en",{timeZone:place.zone});
          instant=currentInputDate(place.zone);
        } catch(error) {
          console.warn("Unable to apply the selected time zone.",error);
          toast(t("invalidSelection"));
          return;
        }
        if(Number.isNaN(instant.getTime())) {
          toast(t("invalidSelection"));
          return;
        }
        observer={lat:place.lat,lon:place.lon,zone:place.zone,name:place.name};
        dom("headerLocation").textContent=observer.name;
        dom("applyControls").disabled=true;
        update();
        toast(t("controlsApplied"));
      }
      function setObserverLocation(place) {
        if(!Number.isFinite(place.lat)||place.lat < -90||place.lat > 90||!Number.isFinite(place.lon)||place.lon < -180||place.lon > 180) {
          toast(t("placeSearchError"));
          throw new Error("Place coordinates are invalid.");
        }
        ensureTimezoneOption(place.zone);
        const locationSelect=dom("location");
        let option=locationSelect.querySelector("option[data-custom-location]");
        if(option)option.remove();
        option=document.createElement("option");
        option.dataset.customLocation="true";
        option.dataset.hi=place.name;
        option.dataset.en=place.name;
        option.value=`${place.lat},${place.lon},${place.zone},${place.name}`;
        option.textContent=place.name;
        locationSelect.append(option);
        locationSelect.value=option.value;
        markControlsDirty();
      }
      async function searchPlaces() {
        const query=dom("placeSearch").value.trim();
        if(query.length<2) {
          placeSearchResults=[];
          renderPlaceSearchResults(t("placeSearchHint"));
          return;
        }
        placeSearchController?.abort();
        const controller=new AbortController();
        placeSearchController=controller;
        dom("placeSearchButton").disabled=true;
        renderPlaceSearchResults(t("placeSearchLoading"));
        try {
          const params=new URLSearchParams({name:query,count:"8",language:language==="hi"?"hi":"en",format:"json"});
          const response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`,{signal:controller.signal});
          if(!response.ok)throw new Error(`Place search request failed (${response.status}).`);
          const data=await response.json();
          placeSearchResults=(data.results||[]).filter(result=>
            Number.isFinite(result.latitude)&&Number.isFinite(result.longitude)&&typeof result.timezone==="string"&&result.timezone
          ).map(result=>({
            lat:result.latitude,
            lon:result.longitude,
            timezone:result.timezone,
            name:[result.name,result.admin1,result.country].filter((part,index,array)=>part&&array.indexOf(part)===index).join(", "),
            admin1:result.admin1||"",
            country:result.country||""
          }));
          if(!placeSearchResults.length)renderPlaceSearchResults(t("placeSearchEmpty"));
          else renderPlaceSearchResults();
        } catch(error) {
          if(error.name==="AbortError")return;
          console.warn("Unable to search for a place.",error);
          placeSearchResults=[];
          renderPlaceSearchResults(t("placeSearchError"));
        } finally {
          if(placeSearchController===controller) {
            placeSearchController=null;
            dom("placeSearchButton").disabled=false;
          }
        }
      }
      function selectSearchedPlace(place) {
        if(!place)return;
        try {
          setObserverLocation({lat:place.lat,lon:place.lon,zone:place.timezone,name:place.name});
          placeSearchResults=[];
          renderPlaceSearchResults();
          dom("placeSearch").value="";
          toast(t("placeSelected",{place:place.name}));
        } catch(error) {
          console.warn("Unable to apply the selected place.",error);
        }
      }

      function localParts(date, zone=observer.zone) {
        return Object.fromEntries(new Intl.DateTimeFormat("en-US", {
          timeZone:zone, year:"numeric", month:"2-digit", day:"2-digit",
          hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
        }).formatToParts(date).filter(part=>part.type!=="literal").map(part=>[part.type,part.value]));
      }
      function zoneOffset(date, zone=observer.zone) {
        const p=localParts(date,zone);
        const wall=Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day),Number(p.hour),Number(p.minute),Number(p.second));
        return (wall-Math.floor(date.getTime()/1000)*1000)/3600000;
      }
      function localDate(date, zone=observer.zone) {
        const p=localParts(date,zone);
        return new Date(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day),Number(p.hour),Number(p.minute),Number(p.second)));
      }
      function localDayNumber(date) {
        const p=localParts(date);
        return Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day))/86400000;
      }
      function startOfLocalDay(date) {
        const p=localParts(date);
        return fromLocalWallTime(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day)));
      }
      function secondsOfLocalDay(date) {
        const p=localParts(date);
        return Number(p.hour)*3600+Number(p.minute)*60+Number(p.second);
      }
      function fromLocalWallTime(wallTime, zone=observer.zone) {
        let result=new Date(wallTime);
        for(let i=0;i<2;i++)result=new Date(wallTime-zoneOffset(result,zone)*3600000);
        return result;
      }
      function currentInputDate(zone=observer.zone) {
        const [y,m,d] = dateInput.value.split("-").map(Number);
        const [hh,mm,ss] = timeInput.value.split(":").map(Number);
        return fromLocalWallTime(Date.UTC(y,m-1,d,hh,mm||0,ss||0),zone);
      }
      function writeInputs(date) {
        const shifted = localDate(date);
        dateInput.value = `${shifted.getUTCFullYear()}-${pad2(shifted.getUTCMonth()+1)}-${pad2(shifted.getUTCDate())}`;
        timeInput.value = `${pad2(shifted.getUTCHours())}:${pad2(shifted.getUTCMinutes())}:${pad2(shifted.getUTCSeconds())}`;
        dom("applyControls").disabled=true;
      }
      function lahiriAyanamsa(date) {
        const year = date.getUTCFullYear() + (date.getUTCMonth() + (date.getUTCDate()-1)/30.4375)/12;
        const t = (year - 2000) / 100;
        return 23.85675 + 1.396042 * t + 0.000308 * t * t;
      }
      function siderealAscendant(date) {
        const jd=date.getTime()/86400000+2440587.5;
        const century=(jd-2451545)/36525;
        const gmst=280.46061837+360.98564736629*(jd-2451545)+.000387933*century*century-century*century*century/38710000;
        const theta=clamp360(gmst+observer.lon)*Math.PI/180;
        const latitude=observer.lat*Math.PI/180;
        const obliquity=(23.439291-.0130042*century)*Math.PI/180;
        const tropical=clamp360(Math.atan2(Math.cos(theta),-Math.sin(theta)*Math.cos(obliquity)-Math.tan(latitude)*Math.sin(obliquity))*180/Math.PI);
        return clamp360(tropical-lahiriAyanamsa(date));
      }
      function calculateHouses(date,positions) {
        const ascendant=siderealAscendant(date);
        const ascendantSign=signDetails(ascendant).signIndex;
        const houses=Array.from({length:12},(_,index)=>{
          const signIndex=(ascendantSign+index)%12;
          const lordId=rashiLords[signIndex];
          const lord=positions.find(planet=>planet.id===lordId);
          const occupants=positions.filter(planet=>planet.details.signIndex===signIndex);
          return {number:index+1,signIndex,lordId,lord,occupants,theme:houseThemes[index],aspectedBy:[]};
        });
        const planetHouses=new Map(positions.map(planet=>[planet.id,((planet.details.signIndex-ascendantSign+12)%12)+1]));
        houses.forEach(house=>{
          house.aspectedBy=positions.filter(planet=>{
            const from=planetHouses.get(planet.id);
            const offsets=aspectOffsets[planet.id]||[7];
            return offsets.some(offset=>((from+offset-2)%12)+1===house.number);
          });
        });
        return {ascendant,ascendantSign,houses,planetHouses};
      }
      function roughNode(date) {
        const jd = date.getTime() / 86400000 + 2440587.5;
        const T = (jd - 2451545) / 36525;
        return clamp360(125.04452 - 1934.136261*T + 0.0020708*T*T + T*T*T/450000);
      }
      function tropicalLongitude(body, date) {
        if(body==="Sun")return Astronomy.SunPosition(date).elon;
        return Astronomy.Ecliptic(Astronomy.GeoVector(body,date,true)).elon;
      }
      const stationCache=new Map();
      const longitudeDelta=(to,from)=>((to-from+540)%360)-180;
      function geocentricLongitudeRate(body,date) {
        const halfStep=6*60*60*1000;
        const before=tropicalLongitude(body,new Date(date.getTime()-halfStep));
        const after=tropicalLongitude(body,new Date(date.getTime()+halfStep));
        return longitudeDelta(after,before);
      }
      function planetaryStations(planet,date) {
        if(!window.Astronomy||!planet.body||planet.id==="Sun")return null;
        const key=`${planet.id}:${date.getUTCFullYear()}`;
        if(stationCache.has(key))return stationCache.get(key);
        const yearStart=Date.UTC(date.getUTCFullYear(),0,1);
        const start=yearStart-450*86400000,end=yearStart+365*86400000+450*86400000,step=3*86400000;
        const stations=[];
        let left=start,leftRate=geocentricLongitudeRate(planet.body,new Date(left));
        for(let right=Math.min(left+step,end);left<end;right=Math.min(left+step,end)) {
          const rightRate=geocentricLongitudeRate(planet.body,new Date(right));
          if(leftRate*rightRate<0) {
            let low=left,high=right,lowRate=leftRate;
            while(high-low>60000) {
              const middle=(low+high)/2,middleRate=geocentricLongitudeRate(planet.body,new Date(middle));
              if(lowRate*middleRate<=0)high=middle;
              else {low=middle;lowRate=middleRate;}
            }
            const instant=new Date((low+high)/2);
            if(!stations.length||instant-stations[stations.length-1].date>86400000) {
              const longitude=clamp360(tropicalLongitude(planet.body,instant)-lahiriAyanamsa(instant));
              const velocityAfter=geocentricLongitudeRate(planet.body,new Date(instant.getTime()+3600000));
              stations.push({date:instant,direction:velocityAfter>0?"direct":"retrograde",details:signDetails(longitude)});
            }
          }
          left=right;leftRate=rightRate;
        }
        stationCache.set(key,stations);
        return stations;
      }
      function roundInstantToNearestMinute(date) {return new Date(Math.round(date.getTime()/60000)*60000);}
      function formatStationDate(date) {
        return new Intl.DateTimeFormat(language==="hi"?"hi-IN":"en-IN",{
          timeZone:observer.zone,day:"numeric",month:"short",year:"numeric",
          hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZoneName:"short"
        }).format(date);
      }
      function motionStationMarkup(planet) {
        if(!planet.body||planet.id==="Sun")return "";
        const stations=planetaryStations(planet,currentInputDate());
        if(!stations)return `<div class="motion-event"><div class="motion-event-heading">${t("motionHeadline")}</div><div class="motion-event-note">${t("motionNoEngine")}</div></div>`;
        const selectedTime=currentInputDate().getTime();
        const previous=stations.filter(station=>station.date.getTime()<=selectedTime).at(-1);
        const upcoming=stations.find(station=>station.date.getTime()>selectedTime);
        const isRetrograde=planet.retrograde;
        const current=t(isRetrograde?"motionCurrentRetrograde":"motionCurrentDirect");
        const direction=t(isRetrograde?"motionRetrogradeDirection":"motionDirectDirection");
        const renderStation=(station,label)=>{
          if(!station)return "";
          const previousRetrograde=station.direction==="direct"
            ?stations.filter(item=>item.direction==="retrograde"&&item.date<station.date).at(-1)
            :null;
          const duration=previousRetrograde?Math.round((station.date-previousRetrograde.date)/86400000):null;
          const eventType=station.direction==="direct"?"motionRetrogradeToDirect":"motionDirectToRetrograde";
          const details=station.details,nakLord=currentPositions.find(item=>item.id===nakshatraLords[details.nakIndex%9]);
          return `<div class="motion-event-row"><span>${label}</span><strong>${formatStationDate(station.date)}</strong></div>
            <div class="motion-event-detail">${t(eventType)} · ${rashiName(details.signIndex)} ${formatDegree(details.signDeg)} · ${nakName(details.nakIndex)} ${t("pada")} ${details.pada} · ${t("nakLord")}: ${nakLord?displayPlanet(nakLord):"—"}${duration?` · ${t("motionRetrogradeDuration",{days:duration})}`:""}</div>`;
        };
        return `<div class="motion-event"><div class="motion-event-heading">${t("motionHeadline")}</div>
          <div class="motion-event-status"><span class="motion-direction-icon" aria-hidden="true">${isRetrograde?"↶":"↷"}</span>${current}<small>${direction} · ${rashiName(planet.details.signIndex)} · ${formatDegree(planet.details.signDeg)}</small></div>
          ${renderStation(upcoming,t("motionUpcoming"))}${renderStation(previous,t("motionPrevious"))}
          <div class="motion-event-note">${t("motionMethod")}</div></div>`;
      }
      function signDetails(lon) {
        const signIndex = Math.floor(clamp360(lon) / 30);
        const signDeg = clamp360(lon) % 30;
        const nakIndex = Math.floor(clamp360(lon) / (360/27));
        const nakProgress = (clamp360(lon) % (360/27)) / (360/27);
        return {signIndex, signDeg, nakIndex, pada:Math.min(4, Math.floor(nakProgress*4)+1)};
      }
      function zodiacText(longitude, withDegree=true) {
        const d = signDetails(longitude);
        return withDegree ? `${rashiName(d.signIndex)} ${Math.floor(d.signDeg)}°${pad2(Math.floor((d.signDeg%1)*60))}′` : rashiName(d.signIndex);
      }
      function calculatePositions(date) {
        if (!window.Astronomy) return fallbackPositions(date);
        const ayan = lahiriAyanamsa(date);
        const eph = bodies.filter(b => b.body).map(body => {
          const longitude = tropicalLongitude(body.body, date);
          const priorDate = new Date(date.getTime() - 86400000);
          const prior = tropicalLongitude(body.body, priorDate);
          let motion = ((longitude-prior+540)%360)-180;
          const retrograde = geocentricLongitudeRate(body.body,date)<0;
          const sidereal = clamp360(longitude - ayan);
          return {...body, tropical:longitude, longitude:sidereal, retrograde, speed:motion, details:signDetails(sidereal)};
        });
        const node = clamp360(roughNode(date) - ayan);
        for (const body of bodies.filter(b => !b.body)) {
          const longitude = body.id === "Rahu" ? node : clamp360(node + 180);
          eph.push({...body, longitude, tropical:clamp360(longitude + ayan), retrograde:true, speed:-.05, details:signDetails(longitude)});
        }
        return eph;
      }
      function fallbackPositions(date) {
        const base = {Sun:280,Moon:110,Mercury:290,Venus:320,Mars:130,Jupiter:75,Saturn:340};
        const days = (date.getTime()-Date.UTC(2026,0,1))/86400000;
        const speeds = {Sun:.9856,Moon:13.176,Mercury:1.2,Venus:1.18,Mars:.524,Jupiter:.083,Saturn:.033};
        const ayan = lahiriAyanamsa(date);
        const out = bodies.filter(b=>b.body).map(b=> {
          const tropical=clamp360(base[b.id]+days*speeds[b.id]);
          const longitude=clamp360(tropical-ayan);
          return {...b,tropical,longitude,retrograde:b.id==="Mercury"&&Math.floor(days/110)%2===0,speed:speeds[b.id],details:signDetails(longitude)};
        });
        const node=clamp360(roughNode(date)-ayan);
        bodies.filter(b=>!b.body).forEach(b=>{const longitude=b.id==="Rahu"?node:clamp360(node+180);out.push({...b,longitude,tropical:clamp360(longitude+ayan),retrograde:true,speed:-.05,details:signDetails(longitude)});});
        return out;
      }
      function panchangData(positions) {
        const sun = positions.find(p=>p.id==="Sun").longitude;
        const moon = positions.find(p=>p.id==="Moon").longitude;
        const elongation = clamp360(moon-sun);
        const tithiIndex = Math.floor(elongation/12);
        const yogaIndex = Math.floor(clamp360(sun+moon)/(360/27));
        const karanaIndex = Math.floor(elongation/6);
        const paksha = elongation < 180 ? "Shukla Paksha" : "Krishna Paksha";
        const moonPos = positions.find(p=>p.id==="Moon");
        return {elongation,tithiIndex,yogaIndex,karanaIndex,paksha,moonPos};
      }
      function planetOrbitRadius(id) {
        return 40 + bodies.findIndex(body=>body.id===id)*10.5;
      }
      function calculatePlanetVisualScales(positions, pointForPlanet) {
        const sunRadius=bodies.find(body=>body.id==="Sun").radius;
        const visualRadii=new Map(positions.map(planet=>[
          planet.id,
          planet.body ? 7*planetDisplayRatio(planet.radius/sunRadius) : .5
        ]));
        const points=positions.map(planet=>{
          const [x,y]=pointForPlanet(planet);
          return {id:planet.id,x,y,r:visualRadii.get(planet.id)};
        });
        let commonScale=1;
        for(let i=0;i<points.length;i++) {
          const left=points[i];
          for(let j=i+1;j<points.length;j++) {
            const right=points[j];
            const separation=Math.hypot(left.x-right.x,left.y-right.y);
            commonScale=Math.min(commonScale,.82*separation/(left.r+right.r));
          }
        }
        commonScale=Math.max(0,commonScale);
        return new Map(positions.map(planet=>{
          const baseRadius=planet.id==="Sun"?7:6;
          return [planet.id,commonScale*(visualRadii.get(planet.id)??.5)/baseRadius];
        }));
      }
      function drawWheel(positions, panchang, daylight) {
        const svg=dom("zodiacWheel"), cx=250, cy=250;
        const moonLongitude=panchang.moonPos.longitude;
        const activePadaIndex=Math.floor(clamp360(moonLongitude)/(360/108));
        const p=(angle,r)=>{const a=(angle-90)*Math.PI/180;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];};
        const line=(a,r1,r2,cls)=>{const [x1,y1]=p(a,r1),[x2,y2]=p(a,r2);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;};
        const text=(x,y,t,cls,rot=0)=>`<text x="${x}" y="${y}" class="${cls}" transform="rotate(${rot} ${x} ${y})">${t}</text>`;
        const annularSector=(start,end,outer,inner)=>{
          const [sx,sy]=p(start,outer),[ex,ey]=p(end,outer),[ix,iy]=p(end,inner),[jx,jy]=p(start,inner);
          return `M ${sx} ${sy} A ${outer} ${outer} 0 0 1 ${ex} ${ey} L ${ix} ${iy} A ${inner} ${inner} 0 0 0 ${jx} ${jy} Z`;
        };
        const planetPalettes={Sun:["#fff1c2","#e9ad43","#7f351a"],Moon:["#f0f0eb","#aeb4bc","#4b515d"],Mars:["#efaa82","#bd543b","#572b28"],Mercury:["#ded8c9","#8e8d88","#3e4144"],Jupiter:["#f2ddb5","#c99a69","#70483a"],Venus:["#fff2d0","#ddcba4","#78634b"],Saturn:["#e9d8b5","#b9a17a","#5b4b37"],Rahu:["#c0bacd","#706b82","#282733"],Ketu:["#c4ccd1","#82909a","#303943"]};
        const planetGradients=bodies.map(body=>{
          const [light,mid,dark]=planetPalettes[body.id];
          return `<radialGradient id="planetGradient${body.id}" cx="30%" cy="28%" r="75%"><stop offset="0" stop-color="${light}"/><stop offset=".48" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></radialGradient>`;
        }).join("");
        const planetClips=bodies.map(body=>`<clipPath id="planetClip${body.id}"><circle r="${body.id==="Sun"?7:6}"/></clipPath>`).join("");
        let markup=`<defs>${planetGradients}${planetClips}
          <radialGradient id="planetHighlight" cx="30%" cy="26%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <linearGradient id="daylightGradient"><stop offset="0" stop-color="#9f5d4c"/><stop offset=".13" stop-color="#aa8054"/><stop offset=".5" stop-color="#c1a06b"/><stop offset=".87" stop-color="#aa8054"/><stop offset="1" stop-color="#9f5d4c"/></linearGradient>
          <filter id="twilightBlur" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="3"/></filter>
        </defs>
        <circle cx="250" cy="250" r="153" class="day-night-track"/>
        <circle cx="250" cy="250" r="208" class="house-lord-orbit"/>
        <circle cx="250" cy="250" r="232" class="house-lord-orbit"/>
        <circle cx="250" cy="250" r="236" class="nak-name-ring"/>
        <circle cx="250" cy="250" r="276" class="nak-name-ring"/>
        <circle cx="250" cy="250" r="278" class="nak-name-ring"/>
        <circle cx="250" cy="250" r="298" class="nak-name-ring"/>
        <circle cx="250" cy="250" r="300" class="nak-lord-orbit"/>
        <circle cx="250" cy="250" r="322" class="nak-lord-orbit"/>
        <text x="250" y="-61" class="nak-lord-title">${localized("NAKSHATRA LORDS","नक्षत्र स्वामी")}</text>
        <text x="250" y="31" class="nak-lord-title">${localized("HOUSE LORDS","भावेश")}</text>
        <circle cx="250" cy="250" r="238" class="wheel-circle outer"/>
        <circle cx="250" cy="250" r="207" class="wheel-circle"/>
        <circle cx="250" cy="250" r="185" class="wheel-circle inner"/>
        <circle cx="250" cy="250" r="166" class="wheel-circle"/>`;
        const hoveredPlanet=positions.find(planet=>planet.id===hoveredPlanetId);
        const focusHouse=hoveredHouseIndex===null?null:currentHouses?.houses[hoveredHouseIndex];
        const relatedPlanetIds=new Set();
        if(hoveredPlanet) {
          relatedPlanetIds.add(hoveredPlanet.id);
          currentHouses?.houses.filter(house=>house.lordId===hoveredPlanet.id).forEach(house=>relatedPlanetIds.add(house.lordId));
          currentHouses?.houses[currentHouses.planetHouses.get(hoveredPlanet.id)-1].occupants.forEach(planet=>relatedPlanetIds.add(planet.id));
          relatedPlanetIds.add(rashiLords[hoveredPlanet.details.signIndex]);
          relatedPlanetIds.add(nakshatraLords[hoveredPlanet.details.nakIndex%9]);
        } else if(focusHouse) {
          relatedPlanetIds.add(focusHouse.lordId);
          focusHouse.aspectedBy.forEach(planet=>relatedPlanetIds.add(planet.id));
          focusHouse.occupants.forEach(planet=>relatedPlanetIds.add(planet.id));
        }
        if(hoveredPlanet) {
          const padaWidth=360/108;
          const padaStart=Math.floor(clamp360(hoveredPlanet.longitude)/padaWidth)*padaWidth;
          const [rayStartX,rayStartY]=p(hoveredPlanet.longitude,planetOrbitRadius(hoveredPlanet.id));
          const [startX,startY]=p(padaStart,300),[endX,endY]=p(padaStart+padaWidth,300);
          markup+=`<path class="planet-pada-beam" data-planet="${hoveredPlanet.id}" data-pada="${hoveredPlanet.details.pada}" d="M ${rayStartX} ${rayStartY} L ${startX} ${startY} A 300 300 0 0 1 ${endX} ${endY} Z"/>`;
        }
        if(currentHouses) {
          currentHouses.houses.forEach(house=>{
            const start=house.signIndex*30, center=start+15;
            const active=focusHouse?.number===house.number;
            markup+=`<path class="house-hit${active?" active":""}" d="${annularSector(start,start+30,207,166)}" data-house-index="${house.number-1}" tabindex="0" role="button" aria-label="${t("house")} ${house.number}, ${rashiName(house.signIndex)}, ${t("houseLord")} ${displayPlanet(house.lord)}"/>`;
            const [numberX,numberY]=p(center,198);
            markup+=`<text x="${numberX}" y="${numberY}" class="house-number">${house.number}</text>`;
          });
        }
        const relationLabelBoxes=[];
        const relationLabelFractions=[-.4,-.25,-.1,...Array.from({length:19},(_,index)=>(index+1)/20),1.1,1.25,1.4];
        const relationPlanetPoints=positions.map(planet=>{
          const [x,y]=p(planet.longitude,planetOrbitRadius(planet.id));
          return {x,y,r:planet.id==="Sun"?11:9};
        });
        const addRelationLine=(x1,y1,x2,y2,kind,label)=>{
          const dx=x2-x1,dy=y2-y1;
          const width=Math.min(190,Math.max(34,label.length*3.6+8)),height=11;
          let angle=Math.atan2(dy,dx)*180/Math.PI;
          if(angle>90)angle-=180;
          else if(angle< -90)angle+=180;
          const radians=angle*Math.PI/180,cos=Math.abs(Math.cos(radians)),sin=Math.abs(Math.sin(radians));
          const boxWidth=width*cos+height*sin,boxHeight=width*sin+height*cos;
          let chosen=null,bestScore=Infinity;
          for(const fraction of relationLabelFractions) {
            const x=x1+dx*fraction,y=y1+dy*fraction;
            const box={left:x-boxWidth/2,right:x+boxWidth/2,top:y-boxHeight/2,bottom:y+boxHeight/2};
            const outside=box.left<8||box.right>492||box.top<8||box.bottom>492;
            const overlapsBox=relationLabelBoxes.some(other=>box.left<other.right+5&&box.right>other.left-5&&box.top<other.bottom+5&&box.bottom>other.top-5);
            const overlapsPlanet=relationPlanetPoints.some(point=>x+boxWidth/2>point.x-point.r&&x-boxWidth/2<point.x+point.r&&y+boxHeight/2>point.y-point.r&&y-boxHeight/2<point.y+point.r);
            const score=(outside?1000:0)+(overlapsBox?400:0)+(overlapsPlanet?300:0)+Math.abs(fraction-.5);
            if(score<bestScore){bestScore=score;chosen={x,y,box,fraction};}
            if(!outside&&!overlapsBox&&!overlapsPlanet){bestScore=0;chosen={x,y,box,fraction};break;}
          }
          if(!chosen||bestScore>=400)return;
          relationLabelBoxes.push(chosen.box);
          const lineStart=Math.min(0,chosen.fraction);
          const relationOffset=kind==="lord"?-2.5:kind==="rashi-lord"?2.5:0;
          const lineLength=Math.hypot(dx,dy)||1;
          const normalX=dy/lineLength,normalY=-dx/lineLength;
          const offsetX=normalX*relationOffset,offsetY=normalY*relationOffset;
          markup+=`<line class="relation-line ${kind}" x1="${x1+dx*lineStart+offsetX}" y1="${y1+dy*lineStart+offsetY}" x2="${x2+offsetX}" y2="${y2+offsetY}"/>
            <g class="relation-label" aria-label="${label}" transform="translate(${chosen.x} ${chosen.y}) rotate(${angle})"><title>${label}</title><text class="relation-label-text">${label}</text></g>`;
        };
        if(hoveredPlanet&&currentHouses) {
          const sourceHouse=currentHouses.planetHouses.get(hoveredPlanet.id);
          const sourcePoint=p(hoveredPlanet.longitude,planetOrbitRadius(hoveredPlanet.id));
          const housePoint=(number)=>p((currentHouses.houses[number-1].signIndex*30)+15,188);
          const houseDescription=number=>{
            const house=currentHouses.houses[number-1];
            return localized(`H${number} ${rashiName(house.signIndex)}`,`भाव ${number} ${rashiName(house.signIndex)}`);
          };
          const lineToHouse=(number,kind,label)=>{
            const [x,y]=housePoint(number);
            addRelationLine(sourcePoint[0],sourcePoint[1],x,y,kind,label);
          };
          lineToHouse(sourceHouse,"occupant",localized(`Occupies · ${houseDescription(sourceHouse)}`,`स्थित · ${houseDescription(sourceHouse)}`));
          const own=currentHouses.houses.filter(house=>house.lordId===hoveredPlanet.id);
          own.forEach(house=>lineToHouse(house.number,"lord",localized(`Owns · ${houseDescription(house.number)}`,`स्वामी · ${houseDescription(house.number)}`)));
          planetAspectHouses(hoveredPlanet.id,sourceHouse).forEach(number=>lineToHouse(number,"aspect",localized(`Aspect → ${houseDescription(number)}`,`दृष्टि → ${houseDescription(number)}`)));
          const lordRelations=[
            {id:rashiLords[hoveredPlanet.details.signIndex],kind:"rashi-lord",label:localized("Rashi","राशि")},
            {id:nakshatraLords[hoveredPlanet.details.nakIndex%9],kind:"nakshatra-lord",label:localized("Nakshatra","नक्षत्र")}
          ].filter(item=>item.id!==hoveredPlanet.id);
          const mergedLord=lordRelations.length===2&&lordRelations[0].id===lordRelations[1].id;
          (mergedLord?[{...lordRelations[0],label:localized("Rashi + Nakshatra lord","राशि + नक्षत्र स्वामी")}]:lordRelations).forEach(relation=>{
            const id=relation.id;
            const related=positions.find(planet=>planet.id===id);
            if(!related)return;
            const [x,y]=p(related.longitude,planetOrbitRadius(related.id));
            addRelationLine(sourcePoint[0],sourcePoint[1],x,y,relation.kind,localized(`${relation.label}: ${displayPlanet(related)}`,`${relation.label} ${displayPlanet(related)}`));
          });
          currentHouses.houses[sourceHouse-1].occupants.filter(planet=>planet.id!==hoveredPlanet.id).forEach(planet=>{
            const [x,y]=p(planet.longitude,planetOrbitRadius(planet.id));
            addRelationLine(sourcePoint[0],sourcePoint[1],x,y,"conjunction",localized(`Same house: ${displayPlanet(planet)}`,`समान भाव: ${displayPlanet(planet)}`));
          });
        } else if(focusHouse) {
          const target=p(focusHouse.signIndex*30+15,188);
          const addHouseRelation=(x1,y1,planet,kind,label)=>{
            const [x2,y2]=p(planet.longitude,planetOrbitRadius(planet.id));
            const text=`${label}: ${displayPlanet(planet)}`;
            addRelationLine(x1,y1,x2,y2,kind,text);
          };
          if(focusHouse.lord) {
            addHouseRelation(target[0],target[1],focusHouse.lord,"lord",localized("House lord","भावेश"));
          }
          focusHouse.aspectedBy.forEach(planet=>addHouseRelation(target[0],target[1],planet,"aspect",localized("Aspect from","दृष्टि")));
          focusHouse.occupants.forEach(planet=>addHouseRelation(target[0],target[1],planet,"occupant",localized("Occupant","स्थित ग्रह")));
        }
        bodies.forEach(body=>{
          const radius=planetOrbitRadius(body.id);
          markup+=`<circle cx="250" cy="250" r="${radius}" class="planet-orbit${body.id===selectedId||body.id===hoveredPlanetId?" selected":""}"/>`;
        });
        if(daylight?.sunrise&&daylight?.sunset) {
          const sunriseSeconds=secondsOfLocalDay(daylight.sunrise);
          const sunsetSeconds=secondsOfLocalDay(daylight.sunset);
          const sunriseAngle=sunriseSeconds/86400*360;
          const sunsetAngle=sunsetSeconds/86400*360;
          const currentAngle=secondsOfLocalDay(daylight.date)/86400*360;
          const [sx,sy]=p(sunriseAngle,153), [ex,ey]=p(sunsetAngle,153), [cxTime,cyTime]=p(currentAngle,153);
          const arcDelta=((sunsetAngle-sunriseAngle)+360)%360;
          const largeArc=arcDelta>180?1:0;
          markup+=`<path d="M ${sx} ${sy} A 153 153 0 ${largeArc} 1 ${ex} ${ey}" class="daylight-arc"/>`;
          markup+=`<circle cx="${sx}" cy="${sy}" r="8" class="twilight-glow"/><circle cx="${ex}" cy="${ey}" r="8" class="twilight-glow"/>`;
          markup+=`<circle cx="${cxTime}" cy="${cyTime}" r="3.3" class="current-time-marker"/>`;
          const [sunriseLabelX,sunriseLabelY]=p(sunriseAngle,160), [sunsetLabelX,sunsetLabelY]=p(sunsetAngle,160);
          markup+=text(sunriseLabelX,sunriseLabelY,`${t("solarRise")} ${solarTime(daylight.sunrise)}`,"solar-time-label");
          markup+=text(sunsetLabelX,sunsetLabelY,`${t("solarSet")} ${solarTime(daylight.sunset)}`,"solar-time-label");
        }
        for(let i=0;i<108;i++) {
          const a=i*(360/108), cls=`ring-tick${i%4===0?" major":""}${Math.floor(i/4)===panchang.moonPos.details.nakIndex?" nak-active":""}${i===activePadaIndex?" active":""}`;
          const padaNakIndex=Math.floor(i/4), padaNumber=i%4+1;
          const spotlit=hoveredPlanet&&padaNakIndex*4+padaNumber-1===Math.floor(clamp360(hoveredPlanet.longitude)/(360/108));
          if(spotlit)markup+=`<path class="pada-spotlight" d="${annularSector(i*(360/108),(i+1)*(360/108),300,276)}"/>`;
          markup+=line(a, i%4===0?278:283, 298, cls);
          const padaCenter=i*(360/108)+(360/108)/2, [padaX,padaY]=p(padaCenter,288);
          markup+=`<line x1="${p(a,279)[0]}" y1="${p(a,279)[1]}" x2="${p(a,299)[0]}" y2="${p(a,299)[1]}" class="ring-hit" data-pada-index="${i}" tabindex="0" role="button" aria-label="${nakName(padaNakIndex)}, ${t("pada")} ${padaNumber}"/>`;
          markup+=`<text x="${padaX}" y="${padaY}" class="nak-pada-label${spotlit?" spotlit":""}">${padaName(padaNakIndex,padaNumber-1)}</text>`;
        }
        for(let i=0;i<27;i++) {
          const start=i*(360/27),end=(i+1)*(360/27),a=(i+.5)*(360/27);
          const [x,y]=p(a,256), [lordX,lordY]=p(a,311);
          const lordId=nakshatraLords[i%9],lord=positions.find(planet=>planet.id===lordId);
          const lordLabel=displayPlanet(lord);
          const nakLabel=`${nakName(i)} · ${t("nakLord")}: ${lordLabel}`;
          const isActive=i===panchang.moonPos.details.nakIndex;
          const [sectorStartX,sectorStartY]=p(start,322),[sectorEndX,sectorEndY]=p(end,322);
          const [innerEndX,innerEndY]=p(end,300),[innerStartX,innerStartY]=p(start,300);
          markup+=`<path class="nak-lord-sector${isActive?" active":""}" data-lord-id="${lordId}" d="M ${sectorStartX} ${sectorStartY} A 322 322 0 0 1 ${sectorEndX} ${sectorEndY} L ${innerEndX} ${innerEndY} A 300 300 0 0 0 ${innerStartX} ${innerStartY} Z" fill="${bodyColor.get(lordId)}" fill-opacity="${isActive?".3":".13"}"/>`;
          const labelAngle=a>90&&a<270?a-180:a;
          markup+=`<text x="${lordX}" y="${lordY}" class="nak-lord-label${isActive?" active":""}" data-lord-id="${lordId}" fill="${bodyColor.get(lordId)}" transform="rotate(${labelAngle} ${lordX} ${lordY})" aria-label="${nakLabel}" aria-hidden="true">${lordLabel}</text>`;
          const [dividerInnerX,dividerInnerY]=p(start,236),[dividerOuterX,dividerOuterY]=p(start,276);
          markup+=`<line x1="${dividerInnerX}" y1="${dividerInnerY}" x2="${dividerOuterX}" y2="${dividerOuterY}" class="nak-name-divider"/>`;
          markup+=`<text x="${x}" y="${y}" class="nak-name-label${isActive?" active":""}" data-nak-index="${i}" tabindex="0" role="button" aria-label="${nakLabel}, ${t("allPadas")}" transform="rotate(${labelAngle} ${x} ${y})"><title>${nakLabel}</title>${nakName(i)}</text>`;
        }
        if(currentHouses) {
          for(let signIndex=0;signIndex<12;signIndex++) {
            const house=currentHouses.houses.find(item=>item.signIndex===signIndex);
            if(!house)continue;
            const start=signIndex*30,end=(signIndex+1)*30,center=(start+end)/2;
            const [outerStartX,outerStartY]=p(start,232),[outerEndX,outerEndY]=p(end,232);
            const [innerEndX,innerEndY]=p(end,208),[innerStartX,innerStartY]=p(start,208);
            const isActive=focusHouse?.number===house.number;
            const label=localized(`House ${house.number} · ${rashiName(signIndex)} · Lord ${displayPlanet(house.lord)}`,`भाव ${house.number} · ${rashiName(signIndex)} · स्वामी ${displayPlanet(house.lord)}`);
            markup+=`<path class="house-lord-sector${isActive?" active":""}" d="M ${outerStartX} ${outerStartY} A 232 232 0 0 1 ${outerEndX} ${outerEndY} L ${innerEndX} ${innerEndY} A 208 208 0 0 0 ${innerStartX} ${innerStartY} Z" fill="#e9bd73" fill-opacity="${isActive?".18":".045"}" data-house-index="${house.number-1}" tabindex="0" role="button" aria-label="${label}"><title>${label}</title></path>`;
            const [labelX,labelY]=p(center,220);
            const tangentAngle=center>90&&center<270?center+90:center-90;
            markup+=`<text x="${labelX}" y="${labelY}" class="house-lord-label${isActive?" active":""}" transform="rotate(${tangentAngle} ${labelX} ${labelY})" aria-hidden="true">H${house.number} · ${displayPlanet(house.lord)}</text>`;
          }
        }
        for(let i=0;i<12;i++) {
          const a=(i+.5)*30, [x,y]=p(a,178), isActive=i===panchang.moonPos.details.signIndex;
          markup+=line(i*30,166,207,`rashi-divider${isActive?" active":""}`);
          markup+=text(x,y,`${rashiSymbols[i]} ${rashiName(i)}`,`rashi-label${isActive?" active":""}`);
          const [dx,dy]=p(a,142); markup+=text(dx,dy,`${i*30}°–${(i+1)*30}°`,"degree-label");
        }
        const planetVisualScales=calculatePlanetVisualScales(positions,planet=>p(planet.longitude,planetOrbitRadius(planet.id)));
        positions.forEach(planet=>{
          const angle=planet.longitude, [x,y]=p(angle,planetOrbitRadius(planet.id));
          const radius=planet.id==="Sun"?7:6;
          const surfaceDetails={
            Sun:`<g class="planet-surface-detail" clip-path="url(#planetClipSun)"><path class="planet-cloud-band" d="M-8 -3 Q0 -5 8 -2 V0 Q0 -2 -8 0Z"/><path class="planet-cloud-band" d="M-8 2 Q0 0 8 3 V4 Q0 2 -8 4Z"/><circle cx="-2" cy="1" r=".7" fill="#fff3ba" fill-opacity=".72"/></g>`,
            Moon:`<g class="planet-surface-detail" clip-path="url(#planetClipMoon)"><circle class="planet-crater" cx="-1.7" cy="-.7" r="1.25"/><circle class="planet-crater" cx="2" cy="1.4" r=".85"/><circle class="planet-crater" cx=".9" cy="-2.4" r=".55"/><circle cx="-2" cy="-1" r=".35" fill="#fff" fill-opacity=".28"/></g>`,
            Mars:`<g class="planet-surface-detail" clip-path="url(#planetClipMars)"><path d="M-5 1 Q-2 -1 0 0 T5 -1 L5 2 Q2 1 0 2 T-5 3Z" fill="#57252a" fill-opacity=".48"/><circle class="planet-crater" cx="1.7" cy="-1.6" r=".8"/></g>`,
            Mercury:`<g class="planet-surface-detail" clip-path="url(#planetClipMercury)"><circle class="planet-crater" cx="-1.5" cy="-.8" r="1.1"/><circle class="planet-crater" cx="1.9" cy="1.4" r=".9"/><circle class="planet-crater" cx="1" cy="-2.7" r=".5"/></g>`,
            Jupiter:`<g class="planet-surface-detail" clip-path="url(#planetClipJupiter)"><path class="planet-cloud-band" d="M-6 -3 Q0 -4 6 -2 V-1 Q0 -2 -6 -1Z"/><path d="M-6 0 Q0 -1 6 0 V1 Q0 .5 -6 2Z" fill="#784336" fill-opacity=".55"/><path class="planet-cloud-band" d="M-6 2 Q0 1 6 3 V4 Q0 3 -6 4Z"/><ellipse cx="1.9" cy=".7" rx="1.35" ry=".72" fill="#a34935" fill-opacity=".78"/></g>`,
            Venus:`<g class="planet-surface-detail" clip-path="url(#planetClipVenus)"><path class="planet-cloud-band" d="M-6 -2 Q-1 -4 6 -1 L6 0 Q0 -2 -6 0Z"/><path d="M-6 2 Q0 0 6 2" fill="none" stroke="#fff0cf" stroke-opacity=".28" stroke-width=".8"/></g>`,
            Saturn:`<g class="planet-surface-detail" clip-path="url(#planetClipSaturn)"><path class="planet-cloud-band" d="M-6 -3 Q0 -4 6 -2 V-1 Q0 -2 -6 -1Z"/><path d="M-6 .5 Q0 -.5 6 .5 V1.5 Q0 1 -6 2Z" fill="#745e47" fill-opacity=".5"/><path class="planet-cloud-band" d="M-6 2 Q0 1 6 3 V4 Q0 3 -6 4Z"/></g>`,
            Rahu:`<g class="planet-surface-detail" clip-path="url(#planetClipRahu)"><path d="M-5 2 Q-1 -2 1 0 T5 -2" fill="none" stroke="#aaa4e2" stroke-opacity=".28" stroke-width="1"/></g>`,
            Ketu:`<g class="planet-surface-detail" clip-path="url(#planetClipKetu)"><path d="M-5 -1 Q-1 2 1 0 T5 2" fill="none" stroke="#d4e5f4" stroke-opacity=".32" stroke-width=".8"/></g>`
          }[planet.id];
          markup+=`<path class="planet-motion-trail" data-motion-trail="${planet.id}" style="color:${bodyColor.get(planet.id)};stroke:${bodyColor.get(planet.id)}"/>`;
          const planetVisualScale=planetVisualScales.get(planet.id)??1;
          markup+=`<g class="planet-marker" data-planet-motion="${planet.id}" transform="translate(${x} ${y})">`;
          markup+=`<circle class="planet-hover-target${relatedPlanetIds.has(planet.id)?" active":""}" cx="0" cy="0" r="10" data-planet-hover="${planet.id}" tabindex="0" role="button" aria-label="${t("showPosition",{name:displayPlanet(planet)})}"/>`;
          markup+=`<g class="planet-visual" transform="scale(${planetVisualScale})">`;
          if(planet.id==="Saturn")markup+=`<ellipse cx="0" cy="0" rx="${radius+3.1}" ry="2.1" transform="rotate(-24)" class="planet-body saturn-ring" style="--planet-glow:${bodyColor.get(planet.id)}"/>`;
          markup+=`<circle cx="0" cy="0" r="${radius}" class="planet-body" style="fill:url(#planetGradient${planet.id});--planet-glow:${bodyColor.get(planet.id)}"/>`;
          markup+=surfaceDetails;
          markup+=`<circle cx="0" cy="0" r="${radius}" class="planet-highlight"/>`;
          markup+="</g>";
          if(labelsVisible) {
            const labelOffset=radius*planetVisualScale*(planet.id==="Saturn"?2.3:1)+6;
            markup+=`<text x="0" y="${labelOffset}" class="planet-marker-label">${displayPlanet(planet)}</text>`;
          }
          markup+="</g>";
        });
        svg.innerHTML=markup;
        const moonPada=panchang.moonPos.details.pada;
        dom("chartGuideExample").textContent=t("guideNameExample",{
          nakshatra:nakName(panchang.moonPos.details.nakIndex),
          pada:moonPada,
          sound:padaName(panchang.moonPos.details.nakIndex,moonPada-1)
        });
      }
      function drawCurrentWheel() {
        drawWheel(visualPositions.length?visualPositions:currentPositions,panchangData(currentPositions),currentDaylight);
      }
      function animatePlanetPositions(targets,panchang,daylight) {
        if(planetMotionFrame!==null)cancelAnimationFrame(planetMotionFrame);
        const previous=new Map(visualPositions.map(planet=>[planet.id,planet.longitude]));
        const starts=new Map(),deltas=new Map();
        targets.forEach(planet=>{
          const start=previous.get(planet.id)??planet.longitude;
          starts.set(planet.id,start);
          deltas.set(planet.id,((planet.longitude-start+540)%360)-180);
        });
        visualPositions=targets.map(planet=>({...planet,longitude:starts.get(planet.id)}));
        drawWheel(visualPositions,panchang,daylight);
        const needsMotion=targets.some(planet=>Math.abs(deltas.get(planet.id))>.00001);
        const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if(!needsMotion||reducedMotion) {
          visualPositions=targets.map(planet=>({...planet}));
          if(needsMotion)drawWheel(visualPositions,panchang,daylight);
          updateScene();
          return;
        }
        const startedAt=performance.now(),duration=playback?460:1100;
        const step=now=>{
          const progress=Math.min(1,(now-startedAt)/duration),eased=progress*progress*(3-2*progress);
          visualPositions=targets.map(planet=>({...planet,longitude:clamp360(starts.get(planet.id)+deltas.get(planet.id)*eased)}));
          const markerGroups=new Map(Array.from(dom("zodiacWheel").querySelectorAll("[data-planet-motion]"),element=>[element.dataset.planetMotion,element]));
          const trails=new Map(Array.from(dom("zodiacWheel").querySelectorAll("[data-motion-trail]"),element=>[element.dataset.motionTrail,element]));
          const visualGroups=new Map(Array.from(dom("zodiacWheel").querySelectorAll(".planet-visual"),element=>[element.parentElement.dataset.planetMotion,element]));
          const visualScales=calculatePlanetVisualScales(visualPositions,planet=>{
            const angle=(planet.longitude-90)*Math.PI/180,radius=planetOrbitRadius(planet.id);
            return [250+Math.cos(angle)*radius,250+Math.sin(angle)*radius];
          });
          visualPositions.forEach(planet=>{
            const startAngle=(starts.get(planet.id)-90)*Math.PI/180,angle=(planet.longitude-90)*Math.PI/180,radius=planetOrbitRadius(planet.id);
            const marker=markerGroups.get(planet.id);
            if(marker) {
              marker.setAttribute("transform",`translate(${250+Math.cos(angle)*radius} ${250+Math.sin(angle)*radius})`);
            }
            const visual=visualGroups.get(planet.id);
            if(visual)visual.setAttribute("transform",`scale(${visualScales.get(planet.id)??1})`);
            const trail=trails.get(planet.id),delta=deltas.get(planet.id);
            if(trail&&Math.abs(delta)>.00001) {
              trail.classList.add("is-visible");
              const sx=250+Math.cos(startAngle)*radius,sy=250+Math.sin(startAngle)*radius;
              const ex=250+Math.cos(angle)*radius,ey=250+Math.sin(angle)*radius;
              const traveled=delta*eased;
              trail.setAttribute("d",`M ${sx} ${sy} A ${radius} ${radius} 0 ${Math.abs(traveled)>180?1:0} ${traveled>=0?1:0} ${ex} ${ey}`);
            }
          });
          updateScene();
          if(progress<1)planetMotionFrame=requestAnimationFrame(step);
          else {
            visualPositions=targets.map(planet=>({...planet}));
            planetMotionFrame=null;
          }
        };
        planetMotionFrame=requestAnimationFrame(step);
      }
      function formatDegree(deg) {
        const d=Math.floor(deg), m=Math.floor((deg-d)*60), s=Math.floor((((deg-d)*60)-m)*60);
        return `${pad2(d)}° ${pad2(m)}′ ${pad2(s)}″`;
      }
      function formatLongitude(deg) { return `${clamp360(deg).toFixed(2)}°`; }
      function formatLongitudeBoundary(deg) { return deg>=360-1e-8?"360.00°":formatLongitude(deg); }
      function renderList(positions) {
        const legend=dom("planetLegend");
        legend.innerHTML=positions.map(p=>{
          const size=p.body?16*planetDisplayRatio(p.radius/bodies.find(body=>body.id==="Sun").radius):2;
          return `<div class="legend-item"><span class="planet-glyph" data-id="${p.id}" style="--planet-glow:${bodyColor.get(p.id)};--planet-size:${size}px" aria-hidden="true"></span>${p.glyph}</div>`;
        }).join("");
      }
      const localizePair=pair=>language==="hi"?pair[1]:pair[0];
      const houseLabel=number=>`${t("house")} ${number}`;
      const houseName=number=>localizePair(houseNames[number-1]);
      const planetPlace=planet=>`${houseLabel(currentHouses.planetHouses.get(planet.id))} · ${rashiName(planet.details.signIndex)}`;
      const dignities={
        Sun:{exalt:0,debil:6,own:[4]},Moon:{exalt:1,debil:7,own:[3]},Mars:{exalt:9,debil:3,own:[0,7]},
        Mercury:{exalt:5,debil:11,own:[2,5]},Jupiter:{exalt:3,debil:9,own:[8,11]},Venus:{exalt:11,debil:5,own:[1,6]},
        Saturn:{exalt:6,debil:0,own:[9,10]}
      };
      const naturalRelations={
        Sun:{friends:["Moon","Mars","Jupiter"],enemies:["Venus","Saturn"]},
        Moon:{friends:["Sun","Mercury"],enemies:[]},
        Mars:{friends:["Sun","Moon","Jupiter"],enemies:["Mercury"]},
        Mercury:{friends:["Sun","Venus"],enemies:["Moon"]},
        Jupiter:{friends:["Sun","Moon","Mars"],enemies:["Mercury","Venus"]},
        Venus:{friends:["Mercury","Saturn"],enemies:["Sun","Moon"]},
        Saturn:{friends:["Mercury","Venus"],enemies:["Sun","Moon","Mars"]},
        Rahu:{friends:["Venus","Saturn","Mercury"],enemies:["Sun","Moon","Mars"]},
        Ketu:{friends:["Mars","Jupiter","Sun"],enemies:["Moon","Venus"]}
      };
      const combustionLimits={Moon:12,Mars:17,Mercury:14,Jupiter:11,Venus:10,Saturn:15};
      function isPlanetCombust(planet) {
        const sun=currentPositions.find(item=>item.id==="Sun");
        if(!sun||planet.id==="Sun"||planet.id==="Rahu"||planet.id==="Ketu")return false;
        const distance=Math.abs(clamp360(planet.longitude-sun.longitude+180)-180);
        return distance<=(combustionLimits[planet.id]||0);
      }
      function planetCondition(planet) {
        const sign=planet.details.signIndex, rule=dignities[planet.id];
        if(rule?.exalt===sign)return t("exalted");
        if(rule?.debil===sign)return t("debilitated");
        if(rule?.own.includes(sign))return t("ownSign");
        const signLord=rashiLords[sign], relations=naturalRelations[planet.id];
        const signStatus=relations?.friends.includes(signLord)?t("friendlySign"):relations?.enemies.includes(signLord)?t("enemySign"):t("neutralSign");
        return signStatus;
      }
      function sectionsMarkup(sections) {
        return sections.map(([title,copy])=>`<div class="tooltip-section"><div class="tooltip-section-title">${title}</div><div class="tooltip-copy">${copy}</div></div>`).join("");
      }
      function tooltipLayout(chart,sections) {
        return `<div class="tooltip-layout">${chart}<div class="tooltip-content">${sectionsMarkup(sections)}</div></div>`;
      }
      function chartLineDescriptionSection(planet=null) {
        const svg=dom("zodiacWheel");
        const lineMeanings={
          aspect:localized("Planetary aspect — this planet casts an influence toward the connected house.","ग्रह दृष्टि — यह ग्रह जुड़े हुए भाव पर दृष्टि डालता है।"),
          lord:localized("House lordship — this planet rules the connected house.","भाव स्वामित्व — यह ग्रह जुड़े हुए भाव का स्वामी है।"),
          "rashi-lord":localized("Sign ruler — this planet rules the selected planet's zodiac sign.","राशि स्वामी — यह ग्रह चुने हुए ग्रह की राशि का स्वामी है।"),
          "nakshatra-lord":localized("Nakshatra ruler — this planet rules the selected planet's Nakshatra.","नक्षत्र स्वामी — यह ग्रह चुने हुए ग्रह के नक्षत्र का स्वामी है।"),
          conjunction:localized("Conjunction — both planets occupy the same house.","युति — दोनों ग्रह एक ही भाव में स्थित हैं।"),
          occupant:localized("House placement — this planet is placed in the connected house.","भाव स्थिति — यह ग्रह जुड़े हुए भाव में स्थित है।")
        };
        const items=[];
        if(planet) {
          const orbit=svg.querySelector(".planet-orbit.selected");
          const orbitColor=orbit?getComputedStyle(orbit).stroke:bodyColor.get(planet.id);
          items.push({
            color:orbitColor,
            meaning:localized("Selected planet's schematic orbit","चुने हुए ग्रह की सांकेतिक कक्षा"),
            label:`${displayPlanet(planet)} · ${localized("longitude","देशांतर")} ${formatLongitude(planet.longitude)}`
          });
        }
        svg.querySelectorAll(".relation-label").forEach(label=>{
          const line=label.previousElementSibling;
          const text=label.querySelector(".relation-label-text")?.textContent.trim();
          if(!line?.classList.contains("relation-line")||!text)return;
          const kind=Array.from(line.classList).find(name=>name!=="relation-line");
          items.push({
            color:getComputedStyle(line).stroke,
            meaning:lineMeanings[kind]||localized("Planetary relationship shown by this connector.","यह रेखा ग्रहों के बीच का संबंध दिखाती है।"),
            label:text
          });
        });
        if(!items.length)return "";
        const groupedItems=new Map();
        items.forEach(item=>{
          const key=`${item.color.toLowerCase()}|${item.meaning}`;
          const existing=groupedItems.get(key);
          if(existing) {
            if(!existing.labels.includes(item.label))existing.labels.push(item.label);
          } else groupedItems.set(key,{...item,labels:[item.label]});
        });
        return `<div class="tooltip-section chart-line-descriptions"><div class="tooltip-section-title">${localized("Dashed line legend","डैश्ड रेखाओं का अर्थ")}</div><div class="tooltip-copy chart-line-description-list">${Array.from(groupedItems.values()).map(item=>`<div class="chart-line-description-item"><span class="chart-line-swatch" style="--line-color:${item.color}"></span><span><strong>${item.meaning}</strong><br>${item.labels.join(" · ")}</span></div>`).join("")}</div></div>`;
      }
      function calculationLogicMarkup({planet=null,house=null}) {
        const ascendantSign=currentHouses.ascendantSign;
        const ascendantLabel=`${rashiName(ascendantSign)} (${ascendantSign+1})`;
        let rows,chain,summary;
        if(planet) {
          const signIndex=planet.details.signIndex,houseNumber=currentHouses.planetHouses.get(planet.id);
          const nakWidth=360/27,padaWidth=360/108,longitude=clamp360(planet.longitude);
          const nakIndex=Math.floor(longitude/nakWidth),nakRemainder=longitude%nakWidth;
          rows=[
            localized(
              `House = ((sign index − ascendant index + 12) mod 12) + 1 = ((${signIndex} − ${ascendantSign} + 12) mod 12) + 1 = ${houseNumber}.`,
              `भाव = ((राशि index − लग्न index + 12) mod 12) + 1 = ((${signIndex} − ${ascendantSign} + 12) mod 12) + 1 = ${houseNumber}।`
            ),
            localized(
              `Nakshatra = floor(${longitude.toFixed(2)}° ÷ ${nakWidth.toFixed(3)}°) + 1 = ${nakIndex+1} (${nakName(nakIndex)}).`,
              `नक्षत्र = floor(${longitude.toFixed(2)}° ÷ ${nakWidth.toFixed(3)}°) + 1 = ${nakIndex+1} (${nakName(nakIndex)})।`
            ),
            localized(
              `Pada = floor(${nakRemainder.toFixed(2)}° ÷ ${padaWidth.toFixed(3)}°) + 1 = ${planet.details.pada}.`,
              `पाद = floor(${nakRemainder.toFixed(2)}° ÷ ${padaWidth.toFixed(3)}°) + 1 = ${planet.details.pada}।`
            )
          ];
          const dispositor=currentPositions.find(item=>item.id===rashiLords[signIndex]);
          const nakLord=currentPositions.find(item=>item.id===nakshatraLords[nakIndex%9]);
          summary=localized(
            `Calculation: House ${houseNumber} · Nakshatra ${nakName(nakIndex)} · Pada ${planet.details.pada}`,
            `गणना: भाव ${houseNumber} · ${nakName(nakIndex)} · पाद ${planet.details.pada}`
          );
          chain=[`${houseLabel(houseNumber)} · ${rashiName(signIndex)}`,`${displayPlanet(dispositor)} · ${planetPlace(dispositor)}`,`${nakName(nakIndex)} → ${displayPlanet(nakLord)}`,`${t("pada")} ${planet.details.pada}`];
        } else {
          const houseSignIndex=(ascendantSign+house.number-1)%12;
          rows=[
            localized(
              `House sign index = (ascendant index + house number − 1) mod 12 = (${ascendantSign} + ${house.number} − 1) mod 12 = ${houseSignIndex} → ${rashiName(houseSignIndex)}.`,
              `भाव राशि index = (लग्न index + भाव संख्या − 1) mod 12 = (${ascendantSign} + ${house.number} − 1) mod 12 = ${houseSignIndex} → ${rashiName(houseSignIndex)}।`
            ),
            localized(
              `House lord = sign lords[${houseSignIndex}] = ${displayPlanet(house.lord)}; placement = ${planetPlace(house.lord)}.`,
              `भावेश = राशि स्वामी[${houseSignIndex}] = ${displayPlanet(house.lord)}; स्थिति = ${planetPlace(house.lord)}।`
            ),
            localized(
              `House mapping = ((planet sign index − ascendant index + 12) mod 12) + 1. Sign indices are zero-based internally; display numbers are 1–12.`,
              `भाव निर्धारण = ((ग्रह राशि index − लग्न index + 12) mod 12) + 1। ऐप में राशि index 0–11 हैं; दिखाए गए क्रमांक 1–12 हैं।`
            )
          ];
          const occupants=house.occupants.length?house.occupants.map(displayPlanet).join(" · "):t("houseVacant");
          const aspects=house.aspectedBy.length?house.aspectedBy.map(displayPlanet).join(" · "):t("noIncoming");
          summary=localized(
            `Calculation: House ${house.number} · ${rashiName(houseSignIndex)} · Lord ${displayPlanet(house.lord)}`,
            `गणना: भाव ${house.number} · ${rashiName(houseSignIndex)} · भावेश ${displayPlanet(house.lord)}`
          );
          chain=[`${houseLabel(house.number)} · ${rashiName(house.signIndex)}`,`${displayPlanet(house.lord)} · ${planetPlace(house.lord)}`,`${localized("Occupants","स्थित ग्रह")}: ${occupants}`,`${localized("Aspects","दृष्टि")}: ${aspects}`];
        }
        return `<details class="tooltip-logic"><summary>${summary} · ${localized("logic & chain","तर्क व संबंध क्रम")} · ${ascendantLabel} ${localized("Ascendant","लग्न")}</summary><div class="tooltip-logic-content">
          <div class="relationship-chain">${chain.map((item,index)=>`${index?'<b aria-hidden="true">→</b>':""}<span>${item}</span>`).join("")}</div>
          ${rows.map(row=>`<div class="tooltip-logic-row"><code>${row}</code></div>`).join("")}
          <div class="tooltip-logic-row">${localized("Rashi indices in formulas are zero-based (0–11); displayed Rashi numbers are 1–12. Sidereal Lahiri whole-sign transit chart; Dasha is not modeled.","सूत्रों में राशि index 0–11 (zero-based) हैं; प्रदर्शित राशि क्रमांक 1–12 हैं। यह लाहिड़ी निरयन पूर्ण-राशि गोचर कुंडली है; दशा शामिल नहीं है।")}</div>
        </div></details>`;
      }
      function kundliChartMarkup({focusHouse=null,focusPlanet=null}) {
        const cells=[
          {number:1,points:"150,0 75,75 150,150 225,75",label:[150,68]},
          {number:2,points:"0,0 150,0 75,75",label:[73,24]},
          {number:3,points:"0,0 75,75 0,150",label:[24,75]},
          {number:4,points:"0,150 75,75 150,150 75,225",label:[69,150]},
          {number:5,points:"0,150 75,225 0,300",label:[24,225]},
          {number:6,points:"0,300 75,225 150,300",label:[73,276]},
          {number:7,points:"150,300 75,225 150,150 225,225",label:[150,233]},
          {number:8,points:"150,300 225,225 300,300",label:[227,276]},
          {number:9,points:"300,300 225,225 300,150",label:[276,225]},
          {number:10,points:"300,150 225,225 150,150 225,75",label:[231,150]},
          {number:11,points:"300,150 225,75 300,0",label:[276,75]},
          {number:12,points:"300,0 225,75 150,0",label:[227,24]}
        ];
        const aspectingHouseNumbers=focusHouse?focusHouse.aspectedBy.map(planet=>currentHouses.planetHouses.get(planet.id)):[];
        const relatedHouses=new Set();
        if(focusPlanet) {
          relatedHouses.add(currentHouses.planetHouses.get(focusPlanet.id));
          currentHouses.houses.filter(house=>house.lordId===focusPlanet.id).forEach(house=>relatedHouses.add(house.number));
          planetAspectHouses(focusPlanet.id,currentHouses.planetHouses.get(focusPlanet.id)).forEach(number=>relatedHouses.add(number));
          [rashiLords[focusPlanet.details.signIndex],nakshatraLords[focusPlanet.details.nakIndex%9]].forEach(id=>{
            const houseNumber=currentHouses.planetHouses.get(id);
            if(houseNumber)relatedHouses.add(houseNumber);
          });
        }
        if(focusHouse) {
          relatedHouses.add(focusHouse.number);
          relatedHouses.add(currentHouses.planetHouses.get(focusHouse.lordId));
          focusHouse.occupants.forEach(planet=>relatedHouses.add(currentHouses.planetHouses.get(planet.id)));
        }
        aspectingHouseNumbers.forEach(number=>relatedHouses.add(number));
        const cellMarkup=cells.map(cell=>{
          const house=currentHouses.houses[cell.number-1], occupants=house.occupants;
          const isAspecting=aspectingHouseNumbers.includes(cell.number);
          const isFocus=focusHouse?.number===cell.number;
          const isRelated=relatedHouses.has(cell.number);
          const className=`kundli-cell${isFocus?" related":isAspecting?" aspected":isRelated?" related":occupants.length?" occupied":""}`;
          const [x,y]=cell.label;
          const signText=`${rashiSymbols[house.signIndex]} ${rashiName(house.signIndex)}`;
          const shortNames={Sun:"सू",Moon:"चं",Mars:"मं",Mercury:"बु",Jupiter:"गु",Venus:"शु",Saturn:"श",Rahu:"रा",Ketu:"के"};
          const planetText=occupants.map(planet=>`${planet.glyph} ${language==="hi"?shortNames[planet.id]:planet.id.slice(0,2)}`).join(" · ");
          const description=`${houseLabel(cell.number)} · ${signText} · ${occupants.length?occupants.map(displayPlanet).join(", "):t("houseVacant")}`;
          return `<g aria-label="${description}"><polygon class="${className}" points="${cell.points}"/><text class="kundli-house-number" x="${x}" y="${y-15}">${cell.number}</text><text class="kundli-sign-name" x="${x}" y="${y-5}">${signText}</text><text class="kundli-planets" x="${x}" y="${y+9}">${planetText}</text></g>`;
        }).join("");
        return `<div class="tooltip-chart-wrap"><div class="tooltip-chart-title">${t("transitChart")} · ${t("lagna")} ${rashiName(currentHouses.ascendantSign)}</div>
          <svg class="kundli-mini" viewBox="0 0 300 300" role="img" aria-label="${t("transitChart")}">
            ${cellMarkup}
            <path class="kundli-grid" d="M0 0 L300 300 M300 0 L0 300 M150 0 L0 150 L150 300 L300 150 Z"/>
          </svg>
          <div class="kundli-mini-legend"><span>✦ ${t("occupiedHouse")}</span><span>◇ ${t("aspectHouse")}</span><span>● ${t("houseLord")}</span><span>${localized("Planet abbreviations: Su Sun · Mo Moon · Ma Mars · Me Mercury · Ju Jupiter · Ve Venus · Sa Saturn · Ra Rahu · Ke Ketu","ग्रह संक्षेप: सू सूर्य · चं चंद्र · मं मंगल · बु बुध · गु गुरु · शु शुक्र · श शनि · रा राहु · के केतु")}</span></div></div>`;
      }
      function planetSynthesis(planet,house) {
        const owned=currentHouses.houses.filter(item=>item.lordId===planet.id);
        const ownedLinks=owned.map(item=>`${item.number} ${houseName(item.number)} (${localizePair(item.theme).split(",").slice(0,3).join(", ")})`).join(" · ");
        const ownedCopy=ownedLinks
          ?localized(`It also owns ${ownedLinks}.`,`यह ${ownedLinks} भावों का स्वामी भी है।`)
          :t("noOwnedHouses");
        const dispositor=currentPositions.find(item=>item.id===rashiLords[planet.details.signIndex]);
        const nakLord=currentPositions.find(item=>item.id===nakshatraLords[planet.details.nakIndex%9]);
        const nakshatraTheme=localizePair(planetThemes[nakLord.id]).split(",").slice(0,2).join(", ");
        return localized(
          `${displayPlanet(planet)} signifies ${localizePair(planetThemes[planet.id]).split(",").slice(0,3).join(", ")}; in ${houseLabel(house.number)} (${houseName(house.number)}) these connect with ${localizePair(house.theme).split(",").slice(0,3).join(", ")}. ${ownedCopy} Its ${planetCondition(planet)} dignity, dispositor ${displayPlanet(dispositor)} (${planetPlace(dispositor)}), and Nakshatra lord ${displayPlanet(nakLord)} (${planetPlace(nakLord)}; ${nakshatraTheme}) qualify the reading.`,
          `${displayPlanet(planet)} ${localizePair(planetThemes[planet.id]).split(",").slice(0,3).join(", ")} का कारक है; ${houseLabel(house.number)} (${houseName(house.number)}) में ये ${localizePair(house.theme).split(",").slice(0,3).join(", ")} से जुड़ते हैं। ${ownedCopy} इसकी ${planetCondition(planet)} स्थिति, राशि स्वामी ${displayPlanet(dispositor)} (${planetPlace(dispositor)}) और नक्षत्र स्वामी ${displayPlanet(nakLord)} (${planetPlace(nakLord)}; ${nakshatraTheme}) इस संकेत को संदर्भ देते हैं।`
        );
      }
      function planetTooltipMarkup(planet) {
        const houseNumber=currentHouses.planetHouses.get(planet.id), house=currentHouses.houses[houseNumber-1];
        const dispositor=currentPositions.find(item=>item.id===rashiLords[planet.details.signIndex]);
        const nakLord=currentPositions.find(item=>item.id===nakshatraLords[planet.details.nakIndex%9]);
        const owned=currentHouses.houses.filter(item=>item.lordId===planet.id);
        const aspects=planetAspectHouses(planet.id,houseNumber).map(number=>`${number} ${houseName(number)} · ${localizePair(currentHouses.houses[number-1].theme).split(",").slice(0,2).join(", ")}`);
        const conjunctions=house.occupants.filter(item=>item.id!==planet.id).map(displayPlanet);
        const interpretation=houseNumber===12?`${t("house12Effect")}: ${localizePair(twelfthHouseEffects[planet.id])}`:localized(
          `${displayPlanet(planet)} links ${localizePair(planetThemes[planet.id]).split(",").slice(0,3).join(", ")} with ${localizePair(house.theme).split(",").slice(0,3).join(", ")}.`,
          `${displayPlanet(planet)} के ${localizePair(planetThemes[planet.id]).split(",").slice(0,3).join(", ")} कारकत्व ${localizePair(house.theme).split(",").slice(0,3).join(", ")} से जुड़ते हैं।`
        );
        const nature=["Jupiter","Venus"].includes(planet.id)||planet.id==="Moon"&&panchangData(currentPositions).elongation<180
          ?localized("Traditionally considered a natural benefic; results are interpreted with house ownership, dignity, aspects, and context.","परंपरा में सामान्यतः नैसर्गिक शुभ ग्रह माना जाता है; फल भाव-स्वामित्व, स्थिति, दृष्टि और संदर्भ से मिलाकर देखे जाते हैं।")
          :localized("Traditionally treated as a natural malefic or node; this is a symbolic convention, not a certain outcome.","परंपरा में नैसर्गिक पापग्रह/छाया-ग्रह माना जाता है; यह प्रतीकात्मक परंपरा है, निश्चित फल नहीं।");
        const ownedLabel=owned.length?owned.map(item=>`${item.number} ${houseName(item.number)} · ${localizePair(item.theme).split(",").slice(0,3).join(", ")}`).join(" · "):t("noOwnedHouses");
        const karakatva=planetKarakatva[planet.id];
        const sections=[
          [localized("Natural significations · people","नैसर्गिक कारकत्व · व्यक्ति"),`${localizePair(karakatva.people)} · ${localizePair(planetThemes[planet.id])}`],
          [localized("Body symbolism · qualities","शरीर-संबंध · गुण"),`${localized("Body","शरीर")}: ${localizePair(karakatva.body)} · ${localized("Strengths","शुभ गुण")}: ${localizePair(karakatva.positive)} · ${localized("Challenges","चुनौती")}: ${localizePair(karakatva.challenging)}`],
          [localized("Occupied house · life themes","स्थित भाव · जीवन-विषय"),`${houseLabel(houseNumber)} · ${houseName(houseNumber)} · ${rashiSymbols[house.signIndex]} ${rashiName(house.signIndex)}: ${localizePair(house.theme)}. ${interpretation}`],
          [localized("Lordship · aspects · status","स्वामित्व · दृष्टि · स्थिति"),`${localized("House lord","भावेश")}: ${displayPlanet(house.lord)} ${planetPlace(house.lord)} · ${localized("Owned","स्वामित्व")}: ${ownedLabel} · ${localized("Aspects","दृष्टि")}: ${aspects.join(" · ")||t("noOtherPlanet")} · ${localized("Nakshatra lord","नक्षत्र स्वामी")}: ${nakName(planet.details.nakIndex)}-${planet.details.pada} → ${displayPlanet(nakLord)} ${planetPlace(nakLord)} · ${planetCondition(planet)} · ${planet.retrograde?t("retrograde"):t("directMotion")} · ${isPlanetCombust(planet)?t("combust"):t("notCombust")} · ${localized("Conjunction","युति")}: ${conjunctions.join(", ")||t("noOtherPlanet")}`],
          [localized("Combined reading","संयुक्त संकेत"),`${nature} ${planetSynthesis(planet,house)}`]
        ];
        return `<div class="tooltip-title" style="color:${bodyColor.get(planet.id)}">${planet.glyph} ${displayPlanet(planet)} · ${language==="hi"?planet.en:planet.name}</div>
          <div class="tooltip-sign">${rashiSymbols[planet.details.signIndex]} ${rashiName(planet.details.signIndex)} · ${formatLongitude(planet.longitude)} · ${formatDegree(planet.details.signDeg)}</div>
          <div class="tooltip-detail">${nakName(planet.details.nakIndex)} · ${t("pada")} ${planet.details.pada} · ${t("janmaAkshar")}: ${padaName(planet.details.nakIndex,planet.details.pada-1)}</div>
          ${motionStationMarkup(planet)}
          ${chartLineDescriptionSection(planet)}
          ${tooltipLayout(kundliChartMarkup({focusPlanet:planet}),sections)}${calculationLogicMarkup({planet})}<div class="tooltip-caution">${t("traditionalLabel")} · ${localized("Body associations are symbolic, not medical guidance.","शरीर-संबंध प्रतीकात्मक हैं, चिकित्सकीय सलाह नहीं।")}</div>`;
      }
      function houseTooltipMarkup(house) {
        const lord=house.lord;
        const incoming=house.aspectedBy.map(planet=>`${displayPlanet(planet)} · ${localizePair(planetThemes[planet.id]).split(",").slice(0,3).join(", ")}`).join(" · ");
        const occupants=house.occupants.length?house.occupants.map(displayPlanet).join(", "):t("houseVacant");
        const lordNakshatraLord=currentPositions.find(item=>item.id===nakshatraLords[lord.details.nakIndex%9]);
        const lordOwned=currentHouses.houses.filter(item=>item.lordId===lord.id).map(item=>`${item.number} ${houseName(item.number)} · ${localizePair(item.theme).split(",").slice(0,3).join(", ")}`).join(" · ");
        const lordSignLord=currentPositions.find(item=>item.id===rashiLords[lord.details.signIndex]);
        const occupantReading=house.occupants.map(planet=>`${displayPlanet(planet)} (${localizePair(planetThemes[planet.id]).split(",").slice(0,3).join(", ")})`).join(" · ");
        const aspectReading=house.aspectedBy.map(planet=>`${displayPlanet(planet)} (${localizePair(planetThemes[planet.id]).split(",").slice(0,3).join(", ")})`).join(" · ");
        const houseSynthesis=localized(
          `${houseLabel(house.number)} (${houseName(house.number)}: ${localizePair(house.theme)}) is expressed through ${rashiName(house.signIndex)}. Its lord ${displayPlanet(lord)} in ${planetPlace(lord)} (${planetCondition(lord)}) signifies ${localizePair(planetThemes[lord.id]).split(",").slice(0,3).join(", ")} and also owns ${lordOwned||t("noOwnedHouses")}. Dispositor ${displayPlanet(lordSignLord)} · Nakshatra lord ${displayPlanet(lordNakshatraLord)} in ${planetPlace(lordNakshatraLord)}. ${occupantReading?`Occupants: ${occupantReading}.`:"Vacant: interpret through its lord and incoming aspects."} ${aspectReading?`Incoming influences: ${aspectReading}.`:"No modeled incoming aspect."}`,
          `${houseLabel(house.number)} (${houseName(house.number)}: ${localizePair(house.theme)}) की अभिव्यक्ति ${rashiName(house.signIndex)} से रंग लेती है। भावेश ${displayPlanet(lord)} ${planetPlace(lord)} में (${planetCondition(lord)}); इसके कारकत्व ${localizePair(planetThemes[lord.id]).split(",").slice(0,3).join(", ")} हैं और यह ${lordOwned||t("noOwnedHouses")} का स्वामी भी है। राशि स्वामी ${displayPlanet(lordSignLord)} · नक्षत्र स्वामी ${displayPlanet(lordNakshatraLord)} ${planetPlace(lordNakshatraLord)} में। ${occupantReading?`स्थित ग्रह: ${occupantReading}।`:"भाव खाली है; भावेश और आने वाली दृष्टि से संकेत पढ़ें।"} ${aspectReading?`आने वाले प्रभाव: ${aspectReading}।`:"इस सरल मॉडल में कोई आने वाली दृष्टि नहीं।"}`
        );
        return `<div class="tooltip-title">${houseLabel(house.number)} · ${rashiSymbols[house.signIndex]} ${rashiName(house.signIndex)}${house.number===1?` · ${t("lagna")}`:""}${house.occupants.length?"":` · ${t("houseVacant")}`}</div>
          ${chartLineDescriptionSection()}${tooltipLayout(kundliChartMarkup({focusHouse:house}),[
            [localized("Bhava name · life areas","भाव नाम · जीवन-विषय"),`${houseName(house.number)} · ${localizePair(house.theme)} · ${rashiName(house.signIndex)}`],
            [localized("House lord · its significations","भावेश · उसके कारकत्व"),`${displayPlanet(lord)} ${planetPlace(lord)} · ${formatDegree(lord.details.signDeg)} · ${localizePair(planetThemes[lord.id])} · ${localized("Owns","स्वामी")}: ${lordOwned||t("noOwnedHouses")} · ${localized("Dispositor","राशि स्वामी")}: ${displayPlanet(lordSignLord)} · ${localized("Nakshatra lord","नक्षत्र स्वामी")}: ${displayPlanet(lordNakshatraLord)} ${planetPlace(lordNakshatraLord)}`],
            [localized("Occupying planets · their themes","स्थित ग्रह · उनके कारकत्व"),occupantReading||occupants],
            [localized("Incoming aspects · their themes","आने वाली दृष्टि · उनके कारकत्व"),incoming||t("noIncoming")],
            [localized("Combined reading","संयुक्त संकेत"),houseSynthesis]
          ])}${calculationLogicMarkup({house})}<div class="tooltip-caution">${t("traditionalLabel")}</div>`;
      }
      function planetAspectHouses(planetId,fromHouse) {
        return (aspectOffsets[planetId]||[7]).map(offset=>((fromHouse+offset-2)%12)+1).sort((a,b)=>a-b);
      }
      function selectPlanet(planet) {
        if(!planet)return;
        selectedId=planet.id;
        renderList(currentPositions);
        drawCurrentWheel();
      }
      function getRiseSet(date, direction) {
        if(!window.Astronomy)return null;
        try {
          const obs=new Astronomy.Observer(observer.lat,observer.lon,0);
          const parts=localParts(date);
          const midnight=Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day));
          const start=fromLocalWallTime(midnight);
          const result=Astronomy.SearchRiseSet("Sun",obs,direction,start,2);
          return result ? result.date : null;
        } catch (error) {
          console.warn("Unable to calculate local sunrise or sunset.", error);
          return null;
        }
      }
      function localTime(date) {return date?new Intl.DateTimeFormat(language==="hi"?"hi-IN":"en-GB",{timeZone:observer.zone,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(date):"—";}
      function solarTime(date) {return date?localTime(roundInstantToNearestMinute(date)):"—";}
      function showAlmanac(date, positions, panchang, daylight) {
        const tithi=panchang.tithiIndex;
        const karana=panchang.karanaIndex;
        let karanaName;
        if(karana===0)karanaName=localized("Kimstughna","किंस्तुघ्न");
        else if(karana>=57)karanaName=localized(["Shakuni","Chatushpada","Naga"][karana-57],["शकुनि","चतुष्पद","नाग"][karana-57]);
        else karanaName=karanaNameAt((karana-1)%7);
        dom("tithiValue").textContent=tithiName(tithi);
        dom("tithiMeta").textContent=language==="hi"?`${Math.floor(panchang.elongation%12)}° बीती · ${tithi+1}/30`:`${Math.floor(panchang.elongation%12)}° elapsed · ${tithi+1}/30`;
        dom("pakshaValue").textContent=language==="hi"?(panchang.paksha==="Shukla Paksha"?"शुक्ल पक्ष":"कृष्ण पक्ष"):panchang.paksha;
        dom("nakValue").textContent=nakName(panchang.moonPos.details.nakIndex);
        dom("nakMeta").textContent=`${t("pada")} ${panchang.moonPos.details.pada} · ${panchang.moonPos.details.nakIndex+1}/27`;
        dom("yogaValue").textContent=yogaName(panchang.yogaIndex);
        dom("yogaMeta").textContent=`${panchang.yogaIndex+1}/27 ${t("yoga").toLowerCase()}`;
        dom("karanaValue").textContent=karanaName;
        dom("moonRashi").textContent=rashiName(panchang.moonPos.details.signIndex);
        dom("moonPada").textContent=`${formatDegree(panchang.moonPos.details.signDeg)} · ${t("pada")} ${panchang.moonPos.details.pada}`;
        dom("panchangDate").textContent=formattedDate(localDate(date)).toUpperCase();
        const sunrise=daylight.sunrise, sunset=daylight.sunset;
        dom("sunriseValue").textContent=solarTime(sunrise);
        dom("sunsetValue").textContent=solarTime(sunset);
        const day=localDate(date).getUTCDay();
        const weekday=localized(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][day],["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"][day]);
        const sunriseMs=sunrise?.getTime(), sunsetMs=sunset?.getTime();
        const muhurta=sunriseMs&&sunsetMs?new Date(sunriseMs+(sunsetMs-sunriseMs)/2-24*60000):null;
        const rahuSegment=[7,1,6,4,5,3,2][day];
        const rahuStart=sunriseMs&&sunsetMs?new Date(sunriseMs+(sunsetMs-sunriseMs)*rahuSegment/8):null;
        const rahuEnd=rahuStart?new Date(rahuStart.getTime()+(sunsetMs-sunriseMs)/8):null;
        const observance=tithi===10||tithi===25?t("ekadashi"):tithi===14?t("purnima"):tithi===29?t("amavasya"):t("noObservance");
        const events=[
          {time:muhurta?localTime(muhurta):"—",name:t("abhijit"),sub:t("abhijitSub")},
          {time:rahuStart?`${localTime(rahuStart)}–${localTime(rahuEnd)}`:"—",name:t("rahuKaal"),sub:t("rahuSub",{day:weekday})},
          {time:t("lunar").toUpperCase(),name:observance,sub:t("computedEvents")}
        ];
        dom("eventsList").innerHTML=events.map(e=>`<div class="event"><div class="event-time">${e.time}</div><div><div class="event-name">${e.name}</div><div class="event-sub">${e.sub}</div></div></div>`).join("");
      }
      function showRingTooltip(target,event) {
        if(pinnedTooltip)return;
        if(hoveredPlanetId!==null||hoveredHouseIndex!==null) {
          hoveredPlanetId=null;
          hoveredHouseIndex=null;
          drawCurrentWheel();
        }
        const padaIndex=target.dataset.padaIndex;
        const nakIndex=padaIndex!==undefined?Math.floor(Number(padaIndex)/4):Number(target.dataset.nakIndex);
        const pada=padaIndex!==undefined?Number(padaIndex)%4+1:null;
        const nakStart=nakIndex*(360/27);
        const padaWidth=(360/27)/4;
        const tooltip=dom("planetTooltip");
        const padaRow=index=>{
          const padaStart=nakStart+index*padaWidth;
          const padaSign=signDetails(padaStart+padaWidth/2);
          return `<div class="tooltip-detail"><strong>${t("pada")} ${index+1} · ${padaName(nakIndex,index)}</strong> · ${rashiSymbols[padaSign.signIndex]} ${rashiName(padaSign.signIndex)} · ${formatLongitudeBoundary(padaStart)}–${formatLongitudeBoundary(padaStart+padaWidth)}</div>`;
        };
        const padaRows=pada?padaRow(pada-1):Array.from({length:4},(_,i)=>padaRow(i)).join("");
        tooltip.innerHTML=`<div class="tooltip-title" style="color:var(--gold)">${String(nakIndex+1).padStart(2,"0")} · ${nakName(nakIndex)}</div>
          ${pada?`<div class="tooltip-sign">${t("janmaAkshar")} · ${padaName(nakIndex,pada-1)}</div>`:`<div class="tooltip-sign">${t("padaNaamRashi")}</div>`}
          ${padaRows}`;
        const bounds=dom("universeStage").getBoundingClientRect();
        const targetBounds=target.getBoundingClientRect();
        const pointerX=Number.isFinite(event.clientX)&&event.clientX>0?event.clientX:targetBounds.left+targetBounds.width/2;
        const pointerY=Number.isFinite(event.clientY)&&event.clientY>0?event.clientY:targetBounds.top+targetBounds.height/2;
        const left=Math.max(8,Math.min(pointerX-bounds.left+12,bounds.width-220));
        const top=Math.max(8,Math.min(pointerY-bounds.top+12,bounds.height-116));
        tooltip.style.left=`${left}px`;tooltip.style.top=`${top}px`;
        ensureTooltipDismissButton();
        tooltip.classList.add("visible");
        if(pinnedTooltip)tooltip.classList.add("pinned");
      }
      function updateSkyLighting(date, daylight) {
        const universe=dom("universeStage");
        universe.classList.remove("sky-day","sky-twilight","sky-night");
        if(!daylight.sunrise||!daylight.sunset){universe.classList.add("sky-night");return;}
        const now=date.getTime(), sunrise=daylight.sunrise.getTime(), sunset=daylight.sunset.getTime();
        const twilightMs=35*60*1000;
        if(now>=sunrise&&now<=sunset) {
          universe.classList.add(now-sunrise<twilightMs||sunset-now<twilightMs?"sky-twilight":"sky-day");
        } else if(now<sunrise&&sunrise-now<twilightMs||now>sunset&&now-sunset<twilightMs) {
          universe.classList.add("sky-twilight");
        } else universe.classList.add("sky-night");
      }
      function update() {
        const date=currentInputDate();
        if(Number.isNaN(date.getTime()))return;
        currentPositions=calculatePositions(date);
        currentHouses=calculateHouses(date,currentPositions);
        updateManglikAssessment(date,currentPositions,currentHouses);
        const panchang=panchangData(currentPositions);
        currentDaylight={date,sunrise:getRiseSet(date,1),sunset:getRiseSet(date,-1)};
        animatePlanetPositions(currentPositions,panchang,currentDaylight);
        const tooltip=dom("planetTooltip");
        if(hoveredPlanetId) {
          const planet=currentPositions.find(item=>item.id===hoveredPlanetId);
          if(planet)tooltip.innerHTML=planetTooltipMarkup(planet);
        } else if(hoveredHouseIndex!==null) {
          const house=currentHouses.houses[hoveredHouseIndex];
          if(house)tooltip.innerHTML=houseTooltipMarkup(house);
        }
        updateSkyLighting(date,currentDaylight);
        renderList(currentPositions);
        showAlmanac(date,currentPositions,panchang,currentDaylight);
        const local=localDate(date);
        dom("eventsDate").textContent=`${formattedDate(local).toUpperCase()} · ${t("local").toUpperCase()}`;
        dom("headerClock").textContent=new Intl.DateTimeFormat(language==="hi"?"hi-IN":"en-US",{timeZone:observer.zone,hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23",timeZoneName:"short"}).format(date);
        dom("stageCaption").textContent=language==="hi"?`${observer.name} · ${formattedDate(local)} · ${pad2(local.getUTCHours())}:${pad2(local.getUTCMinutes())} स्थानीय समय · ${t("lagna")}: ${rashiName(currentHouses.ascendantSign)} · कक्षीय पथ सांकेतिक`:`${observer.name} · ${formattedDate(local)} · ${pad2(local.getUTCHours())}:${pad2(local.getUTCMinutes())} local · ${t("lagna")}: ${rashiName(currentHouses.ascendantSign)} · radial lanes schematic`;
      }
      function updateManglikAssessment(date,positions,houses) {
        const mars=positions.find(planet=>planet.id==="Mars");
        const moon=positions.find(planet=>planet.id==="Moon");
        const venus=positions.find(planet=>planet.id==="Venus");
        if(!mars||!moon||!venus||!houses)return;
        const doshaHouses=new Set([1,2,4,7,8,12]);
        const lagnaHouse=houses.planetHouses.get("Mars");
        const fromSign=reference=>((mars.details.signIndex-reference.details.signIndex+12)%12)+1;
        const moonHouse=fromSign(moon);
        const venusHouse=fromSign(venus);
        const lagnaDosha=doshaHouses.has(lagnaHouse);
        const moonDosha=doshaHouses.has(moonHouse);
        const venusDosha=doshaHouses.has(venusHouse);
        const jupiter=positions.find(planet=>planet.id==="Jupiter");
        const jupiterAspectsMars=houses.houses[lagnaHouse-1].aspectedBy.some(planet=>planet.id==="Jupiter");
        const marsJupiterConjunction=jupiter.details.signIndex===mars.details.signIndex;
        const marsMoonConjunction=moon.details.signIndex===mars.details.signIndex;
        const secondHouseException=lagnaHouse===2&&[2,5].includes(mars.details.signIndex);
        const yogaKarakaAscendant=[3,4].includes(houses.ascendantSign);
        const marsSignLord=rashiLords[mars.details.signIndex];
        const friendlySign=naturalRelations.Mars.friends.includes(marsSignLord);
        const birthDate=localDate(date),today=localDate(new Date());
        let ageYears=today.getUTCFullYear()-birthDate.getUTCFullYear();
        if(today.getUTCMonth()<birthDate.getUTCMonth()||
          today.getUTCMonth()===birthDate.getUTCMonth()&&today.getUTCDate()<birthDate.getUTCDate())ageYears--;
        const ageAvailable=birthDate<=today;
        const ageOver28=ageAvailable&&ageYears>28;
        const status=dom("manglikStatus"),icon=dom("manglikStatusIcon");
        status.textContent=t(lagnaDosha?"manglikYes":"manglikNo");
        status.classList.toggle("active",lagnaDosha);
        icon.classList.toggle("active",lagnaDosha);
        icon.textContent=lagnaDosha?"!":"✓";
        const marsContext=t("manglikContext",{house:lagnaHouse,sign:rashiName(mars.details.signIndex),degree:formatDegree(mars.details.signDeg)});
        dom("manglikSummary").textContent=`${marsContext} · ${t("manglikBasis",{date:formattedDate(localDate(date)),time:localTime(date),place:observer.name})} · ${t("locationCoordinates",{lat:observer.lat.toFixed(4),lon:observer.lon.toFixed(4),zone:observer.zone})}`;
        [
          ["manglikLagna",lagnaHouse,mars.details.signIndex,lagnaDosha],
          ["manglikMoon",moonHouse,moon.details.signIndex,moonDosha],
          ["manglikVenus",venusHouse,venus.details.signIndex,venusDosha]
        ].forEach(([id,house,signIndex,hasDosha])=>{
          const value=dom(id);
          value.textContent=`${t("house")} ${house} · ${rashiName(signIndex)} · ${t(hasDosha?"manglikRefYes":"manglikRefNo")}`;
          value.classList.toggle("active",hasDosha);
        });
        const ruleRow=({name,detail,active=null,pending=false,favorable=false,resultOverride=null})=>{
          const state=pending?"pending":active?"pass":favorable?"caution":"fail";
          const iconText=pending?"…":active?"✓":favorable?"◇":"×";
          const result=resultOverride||(pending?t("ruleNeedsPartner"):favorable?t("ruleNotCancellation"):active?t("ruleCancellation"):t("ruleNoCancellation"));
          return `<div class="manglik-rule"><span class="manglik-rule-icon ${state}" aria-hidden="true">${iconText}</span><div><div class="manglik-rule-name">${name}</div><div class="manglik-rule-detail">${detail}</div></div><div class="manglik-rule-result ${state}">${result}</div></div>`;
        };
        const reliefRules=[
          {name:t("ownSignRelief"),detail:t("ownSignDetail",{sign:rashiName(mars.details.signIndex)}),active:[0,7].includes(mars.details.signIndex)},
          {name:t("exaltedRelief"),detail:t("exaltedDetail",{sign:rashiName(mars.details.signIndex)}),active:mars.details.signIndex===9},
          {name:t("jupiterAspectRelief"),detail:jupiterAspectsMars?t("directAspectAt"):t("ruleNoCancellation"),active:jupiterAspectsMars},
          {name:t("jupiterConjunction"),detail:t("conjunctionDetail",{mars:planetPlace(mars),jupiter:planetPlace(jupiter)}),active:marsJupiterConjunction},
          {name:t("moonConjunction"),detail:t("moonConjunctionDetail",{mars:planetPlace(mars),moon:planetPlace(moon)}),active:marsMoonConjunction},
          {name:t("secondHouseException"),detail:t("secondHouseDetail",{house:lagnaHouse,sign:rashiName(mars.details.signIndex)}),active:secondHouseException},
          {name:t("yogaKarakaCondition"),detail:t("yogaKarakaDetail",{sign:rashiName(houses.ascendantSign)}),active:yogaKarakaAscendant,favorable:yogaKarakaAscendant},
          {name:t("friendlySignCondition"),detail:t("friendlySignDetail",{lord:displayPlanet(positions.find(planet=>planet.id===marsSignLord))}),active:friendlySign,favorable:friendlySign},
          {name:t("partnerCondition"),detail:t("partnerDetail"),pending:true},
          {name:t("ageCondition"),detail:ageAvailable?t("ageDetail",{age:ageYears}):t("ageUnavailable"),active:ageOver28,favorable:ageOver28,resultOverride:ageOver28?t("ruleAgeModifier"):null}
        ];
        const cancellations=reliefRules.filter(rule=>rule.active&&!rule.favorable).length;
        const conclusionKey=!lagnaDosha?"doshaNotPresentConclusion":cancellations?"doshaReliefConclusion":"doshaNoReliefConclusion";
        dom("manglikConclusion").textContent=t(conclusionKey,{count:cancellations});
        dom("manglikRules").innerHTML=reliefRules.map(ruleRow).join("");
        dom("manglikNote").textContent=t("manglikMethod");
      }

      // Three.js geocentric scene: Earth at the origin, with planets placed by sidereal longitude.
      const canvas=dom("universe");
      let scene,camera,renderer,earth,stars,spaceScene,spaceCamera,spaceField,spaceAspect=1,starLayers=[],planetMeshes=[],planetTrails=[],raycaster,mouse,dragging=false,downX=0,downY=0,lastX=0,lastY=0,rotation=0,zoom=1;
      const sceneScale=100;
      function makeGlowTexture() {
        const c=document.createElement("canvas");c.width=c.height=128;
        const ctx=c.getContext("2d");const g=ctx.createRadialGradient(64,64,3,64,64,62);
        g.addColorStop(0,"rgba(255,255,255,.9)");g.addColorStop(.15,"rgba(255,255,255,.38)");g.addColorStop(1,"rgba(255,255,255,0)");
        ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);
      }
      function makeEarthTexture() {
        const c=document.createElement("canvas");c.width=512;c.height=256;
        const ctx=c.getContext("2d");
        const ocean=ctx.createLinearGradient(0,0,0,c.height);
        ocean.addColorStop(0,"#4f9ccc");ocean.addColorStop(.48,"#17618e");ocean.addColorStop(1,"#092b50");
        ctx.fillStyle=ocean;ctx.fillRect(0,0,c.width,c.height);
        const land=[[[42,74],[64,53],[97,59],[111,78],[101,95],[84,101],[80,124],[65,135],[54,112],[42,102]],
          [[105,140],[126,147],[130,174],[119,211],[106,194],[101,169]],
          [[206,72],[227,62],[244,70],[257,88],[249,106],[233,106],[222,126],[209,111],[201,91]],
          [[227,112],[254,112],[270,134],[266,171],[252,202],[237,183],[229,151]],
          [[250,69],[284,57],[327,66],[353,81],[347,102],[318,104],[307,120],[282,111],[263,96]],
          [[336,142],[364,137],[382,150],[376,171],[351,176],[338,163]],
          [[394,173],[421,166],[438,181],[428,197],[403,195]]];
        land.forEach((shape,index)=>{
          const gradient=ctx.createLinearGradient(0,52,0,212);
          gradient.addColorStop(0,index%2?"#a8b77c":"#799b66");
          gradient.addColorStop(1,index%2?"#557c58":"#426b53");
          ctx.beginPath();ctx.moveTo(shape[0][0],shape[0][1]);
          shape.slice(1).forEach(([x,y])=>ctx.lineTo(x,y));
          ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
        });
        ctx.strokeStyle="rgba(226,245,255,.2)";ctx.lineWidth=2;
        for(let i=0;i<7;i++) {
          ctx.beginPath();ctx.ellipse(255,128,130+i*19,28+i*8,-.08,0,Math.PI*2);ctx.stroke();
        }
        const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;return texture;
      }
      function buildUniverse() {
        spaceScene=new THREE.Scene();
        spaceAspect=canvas.clientWidth/Math.max(canvas.clientHeight,1);
        spaceCamera=new THREE.PerspectiveCamera(58,spaceAspect,.1,1400);
        spaceCamera.updateProjectionMatrix();
        spaceCamera.position.set(0,0,0);
        spaceField=new THREE.Group();
        spaceScene.add(spaceField);
        let seed=8128;
        const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
        const randomNormal=()=>{
          const a=Math.max(random(),.000001),b=random();
          return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*b);
        };
        const starPalette=[0xb6c9e6,0x9dbbe0,0xc3b9a2,0x91c3c6,0x819dc9,0xa9bad3];
        const makeStarLayer=(count,size,opacity)=>{
          const positions=[],colors=[];
          for(let i=0;i<count;i++) {
            const depth=65+Math.pow(random(),.72)*820;
            const halfHeight=depth*Math.tan(THREE.MathUtils.degToRad(spaceCamera.fov/2));
            positions.push((random()-.5)*halfHeight*spaceCamera.aspect*2.2,(random()-.5)*halfHeight*2.2,-depth);
            const color=new THREE.Color(starPalette[Math.floor(random()*starPalette.length)]);
            colors.push(color.r,color.g,color.b);
          }
          const geometry=new THREE.BufferGeometry();
          geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
          geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
          const material=new THREE.PointsMaterial({size,vertexColors:true,transparent:true,opacity,sizeAttenuation:true,depthWrite:false,blending:THREE.AdditiveBlending});
          const layer=new THREE.Points(geometry,material);
          spaceField.add(layer);starLayers.push(layer);
          return layer;
        };
        stars=makeStarLayer(4200,.52,.48);
        makeStarLayer(520,.82,.58);
        makeStarLayer(90,1.2,.72);
        const starfield=dom("cosmicArt");
        const starColors=["#c5d8ff","#a9d8ff","#f1dfbf","#d4c3ff","#a9e3e1"];
        for(let i=0;i<64;i++) {
          const star=document.createElement("i");
          const color=starColors[Math.floor(random()*starColors.length)];
          star.className=`glow-star${i%9===0?" bright":""}`;
          star.style.setProperty("--star-x",`${random()*100}%`);
          star.style.setProperty("--star-y",`${random()*100}%`);
          star.style.setProperty("--star-size",`${i%9===0?2.5+random()*1.5:1+random()*1.2}px`);
          star.style.setProperty("--star-color",color);
          star.style.setProperty("--star-halo",color);
          star.style.setProperty("--star-opacity",`${i%9===0?.85:.35+random()*.35}`);
          star.style.setProperty("--twinkle-speed",`${3+random()*5}s`);
          star.style.setProperty("--twinkle-delay",`${-random()*8}s`);
          starfield.appendChild(star);
        }
        const dustPositions=[],dustColors=[];
        const dustPalette=[0x52617e,0x544d6a,0x465f6a,0x62536e,0x4c5d78];
        for(let i=0;i<4200;i++) {
          const depth=130+random()*700;
          const halfHeight=depth*Math.tan(THREE.MathUtils.degToRad(spaceCamera.fov/2));
          const x=(random()-.5)*halfHeight*spaceCamera.aspect*2.2;
          const y=x*.17+randomNormal()*depth*.075;
          dustPositions.push(x,y,-depth);
          const color=new THREE.Color(dustPalette[Math.floor(random()*dustPalette.length)]);
          dustColors.push(color.r,color.g,color.b);
        }
        const dustGeometry=new THREE.BufferGeometry();
        dustGeometry.setAttribute("position",new THREE.Float32BufferAttribute(dustPositions,3));
        dustGeometry.setAttribute("color",new THREE.Float32BufferAttribute(dustColors,3));
        const dust=new THREE.Points(dustGeometry,new THREE.PointsMaterial({size:.65,vertexColors:true,transparent:true,opacity:.07,sizeAttenuation:true,depthWrite:false,blending:THREE.AdditiveBlending}));
        spaceField.add(dust);
      }
      function makePlanetTexture(id) {
        const c=document.createElement("canvas");c.width=512;c.height=256;
        const ctx=c.getContext("2d");
        const palettes={
          Sun:["#fff3c2","#e9ad43","#8e3b18"],Moon:["#f1f1ec","#aeb4bc","#4b515d"],
          Mars:["#e69a72","#b94c38","#512426"],Mercury:["#d5d0c4","#858783","#363a3e"],
          Jupiter:["#f0d7b1","#c48d60","#70453a"],Venus:["#fff0c8","#dfcba2","#78634b"],
          Saturn:["#e4d3b1","#b8a078","#5d4c37"],Rahu:["#777482","#373542","#14151c"],
          Ketu:["#b6c4d2","#64768a","#202a39"]
        };
        const [light,mid,dark]=palettes[id];
        const base=ctx.createLinearGradient(0,0,0,c.height);base.addColorStop(0,light);base.addColorStop(.52,mid);base.addColorStop(1,dark);
        ctx.fillStyle=base;ctx.fillRect(0,0,c.width,c.height);
        const banded=["Jupiter","Saturn","Venus"].includes(id);
        if(banded) {
          const bands=id==="Sun"?18:id==="Jupiter"?24:id==="Saturn"?30:12;
          for(let i=0;i<bands;i++) {
            const y=i*c.height/bands,alpha=.08+(i%4)*.035;
            ctx.fillStyle=i%2?`rgba(255,236,190,${alpha})`:`rgba(42,27,36,${alpha+.04})`;
            ctx.fillRect(0,y,c.width,c.height/bands*.66);
            ctx.beginPath();ctx.moveTo(0,y+c.height/bands*.66);ctx.quadraticCurveTo(c.width*.5,y+c.height/bands*.38,c.width,y+c.height/bands*.7);
            ctx.strokeStyle=`rgba(255,242,207,${alpha})`;ctx.lineWidth=3+i%3;ctx.stroke();
          }
        }
        const crater=(x,y,r,shade)=>{
          const g=ctx.createRadialGradient(x-r*.35,y-r*.38,r*.08,x,y,r);
          g.addColorStop(0,"rgba(255,255,255,.25)");g.addColorStop(.48,shade);g.addColorStop(.78,"rgba(10,14,24,.34)");g.addColorStop(1,"rgba(255,255,255,.1)");
          ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,r,r*.75,0,0,Math.PI*2);ctx.fill();
        };
        if(["Moon","Mars","Mercury","Ketu"].includes(id)) {
          const count=id==="Moon"?85:48;
          for(let i=0;i<count;i++) {
            const x=(i*83.17+19)%c.width,y=(i*47.73+11)%c.height,r=3+(i*19)%17;
            crater(x,y,r,i%2?"rgba(31,39,54,.24)":"rgba(245,231,207,.12)");
          }
        }
        if(id==="Jupiter") {
          const g=ctx.createRadialGradient(354,156,3,354,156,37);
          g.addColorStop(0,"#a64c38");g.addColorStop(.62,"#cf8560");g.addColorStop(1,"rgba(160,77,57,0)");
          ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(354,156,38,19,-.12,0,Math.PI*2);ctx.fill();
        }
        if(id==="Sun") {
          for(let i=0;i<110;i++) {
            const x=(i*127.3)%c.width,y=(i*73.9)%c.height,r=2+(i*7)%13;
            ctx.fillStyle=`rgba(255,239,166,${.04+(i%5)*.025})`;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
          }
        }
        const shade=ctx.createLinearGradient(0,0,c.width,0);
        shade.addColorStop(0,"rgba(5,8,18,.75)");shade.addColorStop(.25,"rgba(5,8,18,.12)");
        shade.addColorStop(.72,"rgba(5,8,18,.08)");shade.addColorStop(1,"rgba(5,8,18,.6)");
        ctx.fillStyle=shade;ctx.fillRect(0,0,c.width,c.height);
        const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;return texture;
      }
      function initScene() {
        if(!window.THREE){dom("liveState").textContent=t("engineOffline");return;}
        scene=new THREE.Scene();
        camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,100);camera.position.set(0,0,20);
        renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
        renderer.setClearColor(0x000000,0);
        renderer.autoClear=false;
        dom("universeStage").classList.add("three-dimensional");
        buildUniverse();
        raycaster=new THREE.Raycaster();mouse=new THREE.Vector2();
        const ambient=new THREE.AmbientLight(0x9aa9d3,.82);scene.add(ambient);
        const keyLight=new THREE.DirectionalLight(0xffe6c1,1.15);keyLight.position.set(-5,7,10);scene.add(keyLight);
        const rimLight=new THREE.PointLight(0x6daeff,1.3,18);rimLight.position.set(3,-2,4);scene.add(rimLight);
        const glow=makeGlowTexture();
        const earthGroup=new THREE.Group();
        const earthMat=new THREE.MeshPhongMaterial({map:makeEarthTexture(),emissive:0x061525,specular:0x7ab8ee,shininess:28});
        const earthRadius=planetDisplayRadius({radius:.2*6371/696340});
        earth=new THREE.Mesh(new THREE.SphereGeometry(earthRadius,48,40),earthMat);
        earthGroup.add(earth);
        const earthGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0x4caeff,transparent:true,opacity:.42,depthWrite:false,blending:THREE.AdditiveBlending}));
        earthGlow.scale.set(earthRadius*3.2,earthRadius*3.2,1);earthGroup.add(earthGlow);
        const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(earthRadius*1.11,40,32),new THREE.MeshBasicMaterial({color:0x5dbaff,transparent:true,opacity:.19,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));
        earthGroup.add(atmosphere);scene.add(earthGroup);
        bodies.forEach(body=>{
          const bodyRadius=planetDisplayRadius(body);
          const geom=new THREE.SphereGeometry(bodyRadius,40,32);
          const texture=makePlanetTexture(body.id);
          const mat=body.id==="Sun"
            ?new THREE.MeshPhongMaterial({map:texture,color:0xffffff,emissive:0x8c3210,emissiveIntensity:.24,specular:0xffd77e,shininess:12})
            :new THREE.MeshPhongMaterial({map:texture,color:0xffffff,specular:0x45495a,shininess:body.id==="Moon"?8:18});
          const mesh=new THREE.Mesh(geom,mat);mesh.userData={id:body.id};scene.add(mesh);
          const hitMesh=new THREE.Mesh(new THREE.SphereGeometry(.08,12,8),new THREE.MeshBasicMaterial({transparent:true,opacity:0,colorWrite:false,depthWrite:false}));
          hitMesh.userData={id:body.id};scene.add(hitMesh);
          const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:body.color,transparent:true,opacity:body.id==="Sun"?.38:.2,depthWrite:false,blending:THREE.AdditiveBlending}));
          sprite.scale.set(bodyRadius*3.2,bodyRadius*3.2,1);mesh.add(sprite);
          const ringLayers=[];
          if(body.id==="Saturn") {
            const ringGroup=new THREE.Group();
            ringGroup.rotation.set(1.12,0,-.16);
            mesh.add(ringGroup);
            [
              [1.23,1.48,0xb0a183,.58],
              [1.53,1.91,0xc0b398,.72],
              [1.96,2.12,0x897d68,.48],
              [2.16,2.3,0xb1a488,.56]
            ].forEach(([inner,outer,color,opacity])=>{
              const band=new THREE.Mesh(
                new THREE.RingGeometry(bodyRadius*inner,bodyRadius*outer,128),
                new THREE.MeshPhongMaterial({color,transparent:true,opacity,side:THREE.DoubleSide,shininess:8,depthWrite:false})
              );
              band.position.z=bodyRadius*.24;
              ringGroup.add(band);
            });
            [
              {inner:1.24,outer:1.5,count:300,color:0xdbcda9,speed:.58,size:1.35},
              {inner:1.54,outer:1.91,count:650,color:0xe1d5b9,speed:.43,size:1.2},
              {inner:1.96,outer:2.12,count:260,color:0xaaa18d,speed:.36,size:1},
              {inner:2.16,outer:2.3,count:300,color:0xd0c2a3,speed:.31,size:.9}
            ].forEach(({inner,outer,count,color,speed,size})=>{
              const positions=[];
              for(let i=0;i<count;i++) {
                const angle=Math.random()*Math.PI*2;
                const radius=bodyRadius*(inner+Math.random()*(outer-inner));
                positions.push(Math.cos(angle)*radius,Math.sin(angle)*radius,(Math.random()-.5)*bodyRadius*.24);
              }
              const geometry=new THREE.BufferGeometry();
              geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
              const particles=new THREE.Points(geometry,new THREE.PointsMaterial({color,size:bodyRadius*size,transparent:true,opacity:.62,depthWrite:false,sizeAttenuation:true}));
              ringGroup.add(particles);
              ringLayers.push({particles,speed});
            });
          }
          planetMeshes.push({body,mesh,hitMesh,sprite,ringLayers});
          const points=Array.from({length:25},()=>new THREE.Vector3());
          const trail=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:body.color,transparent:true,opacity:.34,depthWrite:false}));
          trail.visible=false;scene.add(trail);planetTrails.push({body,line:trail});
        });
        resizeScene();
        window.addEventListener("resize",resizeScene);
        canvas.addEventListener("pointerdown",e=>{dragging=true;downX=lastX=e.clientX;downY=lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
        canvas.addEventListener("pointermove",e=>{
          if(dragging){rotation+=(e.clientX-lastX)*.22;lastX=e.clientX;lastY=e.clientY;applyWheelTransform();updateScene();}
          else {
            const planet=planetAt(e);
            if(planet)showPlanetTooltip(planet,e);
          }
        });
        canvas.addEventListener("pointerleave",event=>{
          const wheel=dom("zodiacWheel");
          if(!pinnedTooltip&&!dragging&&event.relatedTarget!==planetTooltip&&!planetTooltip.contains(event.relatedTarget)&&event.relatedTarget!==wheel&&!wheel.contains(event.relatedTarget))showPlanetTooltip(null,event);
        });
        canvas.addEventListener("pointerup",e=>{if(dragging&&Math.hypot(e.clientX-downX,e.clientY-downY)<6)selectPlanetAt(e);dragging=false;});
        canvas.addEventListener("pointercancel",()=>dragging=false);
        animate();
      }
      function resizeScene() {
        if(!renderer||!camera)return;
        const w=canvas.clientWidth,h=canvas.clientHeight;
        renderer.setSize(w,h,false);
        applyWheelTransform();
        spaceCamera.aspect=w/Math.max(h,1);
        spaceField.scale.x=spaceCamera.aspect/spaceAspect;
        spaceCamera.updateProjectionMatrix();
        camera.left=-w/(2*sceneScale);camera.right=w/(2*sceneScale);
        camera.top=h/(2*sceneScale);camera.bottom=-h/(2*sceneScale);
        camera.updateProjectionMatrix();updateScene();
      }
      function applyWheelTransform() {
        dom("zodiacWheel").style.transform=`translate(-50%, -50%) rotate(${rotation}deg) scale(${zoom})`;
        const earthLabel=dom("earthLabel");
        const labelOffset=Math.max(11,Math.min(18,window.innerWidth*.028));
        earthLabel.style.setProperty("--earth-label-offset",`${labelOffset*zoom}px`);
        earthLabel.style.setProperty("--earth-label-scale",zoom);
      }
      function updateZoomControls() {
        dom("zoomLevel").textContent=`${Math.round(zoom*100)}%`;
        dom("zoomOut").disabled=zoom<=.72;
        dom("zoomIn").disabled=zoom>=1.55;
      }
      function setChartZoom(nextZoom) {
        zoom=Math.max(.72,Math.min(1.55,nextZoom));
        applyWheelTransform();
        updateZoomControls();
        updateScene();
      }
      function updateScene() {
        if(!scene)return;
        const svg=dom("zodiacWheel"), canvasRect=canvas.getBoundingClientRect(), matrix=svg.getScreenCTM();
        if(!matrix)return;
        const project=(longitude,radius)=>{
          const angle=(longitude-90)*Math.PI/180;
          const point=svg.createSVGPoint();
          point.x=250+Math.cos(angle)*radius;point.y=250+Math.sin(angle)*radius;
          const screen=point.matrixTransform(matrix);
          return new THREE.Vector3((screen.x-canvasRect.left-canvasRect.width/2)/sceneScale,(canvasRect.height/2-(screen.y-canvasRect.top))/sceneScale,.25);
        };
        const center=svg.createSVGPoint();center.x=250;center.y=250;
        const earthScreen=center.matrixTransform(matrix);
        earth.parent.position.set((earthScreen.x-canvasRect.left-canvasRect.width/2)/sceneScale,(canvasRect.height/2-(earthScreen.y-canvasRect.top))/sceneScale,0);
        earth.position.set(0,0,.3);
        const visualScale=Math.min(1,Math.max(.74,canvasRect.width/620));
        const planetPositions=planetMeshes.map(({body})=>{
          const position=(visualPositions.length?visualPositions:currentPositions).find(pos=>pos.id===body.id);
          return position?{body,point:project(position.longitude,planetOrbitRadius(body.id))}:null;
        }).filter(Boolean);
        let planetScale=1;
        for(let i=0;i<planetPositions.length;i++) {
          const left=planetPositions[i];
          const leftRadius=planetDisplayRadius(left.body)*(left.body.id==="Saturn"?2.3:1.1);
          for(let j=i+1;j<planetPositions.length;j++) {
            const right=planetPositions[j];
            const rightRadius=planetDisplayRadius(right.body)*(right.body.id==="Saturn"?2.3:1.1);
            const separation=left.point.distanceTo(right.point);
            planetScale=Math.min(planetScale,.82*separation/((leftRadius+rightRadius)*zoom*visualScale*1.1));
          }
          const earthRadius=earth.geometry.parameters.radius*1.6;
          const earthSeparation=left.point.distanceTo(earth.parent.position);
          planetScale=Math.min(planetScale,.82*earthSeparation/((leftRadius+earthRadius)*zoom*visualScale*1.1));
        }
        planetScale=Math.max(0,Math.min(1,planetScale));
        earth.parent.scale.setScalar(zoom*visualScale*planetScale*1.1);
        planetPositions.forEach(({body,point})=>{
          const planetMesh=planetMeshes.find(item=>item.body.id===body.id);
          if(!planetMesh)return;
          const {mesh,hitMesh}=planetMesh;
          mesh.position.copy(point);
          hitMesh.position.copy(point);
          mesh.scale.setScalar(zoom*visualScale*planetScale*1.1);
        });
        planetTrails.forEach(({body,line})=>{
          const p=(visualPositions.length?visualPositions:currentPositions).find(pos=>pos.id===body.id);
          if(!p)return;
          const points=line.geometry.attributes.position;
          for(let i=0;i<points.count;i++){
            const days=i/(points.count-1)*10;
            points.setXYZ(i,...project(clamp360(p.longitude-p.speed*days),planetOrbitRadius(body.id)).toArray());
          }
          points.needsUpdate=true;line.geometry.computeBoundingSphere();line.visible=orbitVisible;
        });
      }
      function planetAt(event) {
        if(!camera||!raycaster)return null;
        const rect=canvas.getBoundingClientRect();
        mouse.x=((event.clientX-rect.left)/rect.width)*2-1;
        mouse.y=-((event.clientY-rect.top)/rect.height)*2+1;
        raycaster.setFromCamera(mouse,camera);
        const hit=raycaster.intersectObjects(planetMeshes.map(p=>p.hitMesh))[0];
        return hit?currentPositions.find(p=>p.id===hit.object.userData.id)||null:null;
      }
      function showPlanetTooltip(planet,event) {
        const tooltip=dom("planetTooltip");
        if(planet&&pinnedTooltip)return;
        if(!planet){
          if(pinnedTooltip)return;
          tooltip.classList.remove("visible");canvas.style.cursor=dragging?"grabbing":"grab";
          if(hoveredPlanetId!==null||hoveredHouseIndex!==null){
            hoveredPlanetId=null;hoveredHouseIndex=null;
            drawCurrentWheel();
          }
          return;
        }
        if(hoveredPlanetId!==planet.id) {
          hoveredPlanetId=planet.id;
          hoveredHouseIndex=null;
          drawCurrentWheel();
        }
        tooltip.innerHTML=planetTooltipMarkup(planet);
        positionTooltip(tooltip,event);
        canvas.style.cursor="pointer";
      }
      function showHouseTooltip(house,event) {
        if(pinnedTooltip)return;
        const tooltip=dom("planetTooltip");
        if(hoveredHouseIndex!==house.number-1||hoveredPlanetId!==null) {
          hoveredHouseIndex=house.number-1;
          hoveredPlanetId=null;
          drawCurrentWheel();
        }
        tooltip.innerHTML=houseTooltipMarkup(house);
        positionTooltip(tooltip,event);
      }
      function ensureTooltipDismissButton() {
        let button=planetTooltip.querySelector(".tooltip-dismiss");
        if(!button) {
          button=document.createElement("button");
          button.type="button";
          button.className="tooltip-dismiss";
          button.textContent="×";
          button.addEventListener("click",()=>onSelectionChange?.(null));
          planetTooltip.prepend(button);
        }
        button.setAttribute("aria-label",localized("Close details","विवरण बंद करें"));
        return button;
      }
      function pinTooltip() {
        pinnedTooltip=true;
        ensureTooltipDismissButton();
        planetTooltip.classList.add("pinned","visible");
      }
      function beginTooltipSelection() {
        pinnedTooltip=false;
        planetTooltip.classList.remove("pinned");
        selectedId=null;
        hoveredPlanetId=null;
        hoveredHouseIndex=null;
        if(currentPositions.length)drawCurrentWheel();
      }
      function dismissTooltip() {
        pinnedTooltip=false;
        planetTooltip.classList.remove("pinned","visible");
        selectedId=null;
        hoveredPlanetId=null;
        hoveredHouseIndex=null;
        if(currentPositions.length)drawCurrentWheel();
      }
      function positionTooltip(tooltip,event) {
        ensureTooltipDismissButton();
        if(tooltip.parentElement===tooltipDock) {
          ["width","max-height","left","top"].forEach(property=>tooltip.style.removeProperty(property));
          tooltip.classList.add("visible");
          return;
        }
        const bounds=dom("universeStage").getBoundingClientRect();
        tooltip.style.width=`${Math.max(260,Math.min(390,bounds.width-24))}px`;
        tooltip.style.maxHeight=`${Math.max(220,bounds.height-16)}px`;
        tooltip.classList.add("visible");
        const targetRect=event?.target?.getBoundingClientRect?.();
        const pointerX=Number.isFinite(event?.clientX)&&event.clientX>0?event.clientX-bounds.left:(targetRect?targetRect.left-bounds.left+targetRect.width/2:bounds.width/2);
        const pointerY=Number.isFinite(event?.clientY)&&event.clientY>0?event.clientY-bounds.top:(targetRect?targetRect.top-bounds.top+targetRect.height/2:bounds.height/2);
        const width=Math.min(tooltip.offsetWidth||420,bounds.width-16),height=Math.min(tooltip.offsetHeight||300,bounds.height-16);
        const left=pointerX>bounds.width/2?8:Math.max(8,bounds.width-width-8);
        const top=pointerY>bounds.height/2?Math.max(8,bounds.height-height-8):8;
        tooltip.style.left=`${left}px`;tooltip.style.top=`${top}px`;canvas.style.cursor=dragging?"grabbing":"pointer";
        if(pinnedTooltip)tooltip.classList.add("pinned");
      }
      function applyChartSelection(selection) {
        activeChartSelection=selection;
        if(!selection) {
          dismissTooltip();
          return;
        }
        const selector=selection.type==="planet"
          ?`[data-planet-hover="${selection.index}"]`
          :selection.type==="house"
            ?`[data-house-index="${selection.index}"]`
            :selection.type==="pada"
              ?`[data-pada-index="${selection.index}"]`
              :`[data-nak-index="${selection.index}"]`;
        const target=zodiacWheel.querySelector(selector);
        const targetRect=target?.getBoundingClientRect();
        const event={
          target:targetRect?{getBoundingClientRect:()=>targetRect}:null,
          clientX:0,
          clientY:0
        };
        beginTooltipSelection();
        if(selection.type==="planet") {
          const planet=currentPositions.find(item=>item.id===selection.index);
          if(!planet)return;
          selectPlanet(planet);
          showPlanetTooltip(planet,event);
        } else if(selection.type==="house") {
          const house=currentHouses?.houses[Number(selection.index)];
          if(!house)return;
          showHouseTooltip(house,event);
        } else if(selection.type==="pada"||selection.type==="nak") {
          if(!target)return;
          showRingTooltip(target,event);
        } else {
          return;
        }
        pinTooltip();
      }
      function animate() {
        requestAnimationFrame(animate);
        if(!renderer)return;
        const elapsed=performance.now()*.001;
        spaceField.rotation.y=Math.sin(elapsed*.035)*.025+rotation*Math.PI/180*.035;
        spaceField.rotation.x=Math.sin(elapsed*.021)*.012;
        starLayers.forEach((layer,i)=>{layer.material.opacity=(i===0?.55:i===1?.66:.78)+Math.sin(elapsed*(i+1)*.7+i)*.035;});
        earth.rotation.y=elapsed*.35;
        planetMeshes.forEach(({mesh,sprite,ringLayers},i)=>{
          mesh.rotation.y=elapsed*(i%2?-.9:.9);
          sprite.material.opacity=.46+Math.sin(elapsed*2.2+i)*.16;
          ringLayers.forEach(({particles,speed})=>{particles.rotation.z=elapsed*speed;});
        });
        spaceCamera.position.x=Math.sin(elapsed*.08)*1.4;
        spaceCamera.position.y=Math.cos(elapsed*.06)*.8;
        spaceCamera.lookAt(0,0,-100);
        renderer.clear(true,true,true);
        renderer.render(spaceScene,spaceCamera);
        renderer.clearDepth();
        renderer.render(scene,camera);
      }
      function selectPlanetAt(event) {
        const planet=planetAt(event);
        if(!planet) {
          onSelectionChange?.(null);
          return;
        }
        onSelectionChange?.({type:"planet",index:planet.id});
      }

      function toast(message){const el=dom("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
      function setStep(button) {
        document.querySelectorAll(".step-btn").forEach(b=>b.classList.toggle("selected",b===button));
        stepUnit=button.dataset.unit;
      }
      function addCalendarStep(date, months) {
        const p=localParts(date);
        const year=Number(p.year), month=Number(p.month)-1, day=Number(p.day);
        const targetMonth=month+months;
        const targetYear=year+Math.floor(targetMonth/12);
        const normalizedMonth=((targetMonth%12)+12)%12;
        const targetDay=Math.min(day,new Date(Date.UTC(targetYear,normalizedMonth+1,0)).getUTCDate());
        return fromLocalWallTime(Date.UTC(targetYear,normalizedMonth,targetDay,Number(p.hour),Number(p.minute),Number(p.second)));
      }
      function addCalendarDayStep(date, days) {
        const p=localParts(date);
        return fromLocalWallTime(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day)+days,Number(p.hour),Number(p.minute),Number(p.second)));
      }
      function advancePlayback() {
        const current=currentInputDate();
        const now=Date.now();
        playbackClockRemainder+=now-playbackLastTick;
        playbackLastTick=now;
        const elapsedClockMs=Math.floor(playbackClockRemainder/1000)*1000;
        playbackClockRemainder%=1000;
        const fixedSteps={second:1000,minute:60000,hour:3600000};
        let next;
        if(stepUnit==="month")next=addCalendarStep(current,1);
        else if(stepUnit==="year")next=addCalendarStep(current,12);
        else if(stepUnit==="day")next=addCalendarDayStep(current,1);
        else if(stepUnit==="week")next=addCalendarDayStep(current,7);
        else next=new Date(current.getTime()+fixedSteps[stepUnit]);
        next=new Date(next.getTime()+elapsedClockMs);
        if(Number.isNaN(next.getTime())) {
          if(playback){clearInterval(playback);playback=null;dom("playTimeline").textContent="▶";}
          toast(t("dateLimit"));
          return;
        }
        writeInputs(next);update();
      }
      function initialize() {
        const now=new Date();
        const locationParts=dom("location").value.split(",");
        timezoneInput.value=locationParts[2];
        observer={lat:Number(locationParts[0]),lon:Number(locationParts[1]),zone:timezoneInput.value,name:dom("location").selectedOptions[0].textContent};
        writeInputs(now);
        dom("headerLocation").textContent=observer.name;
        dom("liveState").textContent=window.Astronomy?t("liveEphemeris"):t("approximateMode");
        initScene();update();
      }
      dateInput.addEventListener("change",markControlsDirty);
      timeInput.addEventListener("change",markControlsDirty);
      dom("location").addEventListener("change",()=>{
        const parts=dom("location").value.split(",");
        timezoneInput.value=parts[2];
        markControlsDirty();
      });
      dom("applyControls").addEventListener("click",applySelectedControls);
      dom("placeSearchButton").addEventListener("click",searchPlaces);
      dom("placeSearch").addEventListener("input",()=>{
        clearTimeout(placeSearchTimer);
        placeSearchController?.abort();
        placeSearchController=null;
        dom("placeSearchButton").disabled=false;
        const query=dom("placeSearch").value.trim();
        if(query.length<2) {
          placeSearchResults=[];
          renderPlaceSearchResults(query?t("placeSearchHint"):null);
          return;
        }
        placeSearchTimer=setTimeout(searchPlaces,350);
      });
      dom("placeSearch").addEventListener("keydown",event=>{
        if(event.key==="Enter") {
          event.preventDefault();
          clearTimeout(placeSearchTimer);
          searchPlaces();
        } else if(event.key==="Escape") {
          placeSearchResults=[];
          renderPlaceSearchResults();
        }
      });
      dom("placeResults").addEventListener("click",event=>{
        const button=event.target.closest("[data-place-index]");
        if(!button)return;
        selectSearchedPlace(placeSearchResults[Number(button.dataset.placeIndex)]);
      });
      timezoneInput.addEventListener("change",markControlsDirty);
      const zodiacWheel=dom("zodiacWheel");
      const planetTooltip=dom("planetTooltip");
      const tooltipDock=dom("tooltipDock");
      let wheelClickTarget=null;
      let wheelDragged=false;
      let touchSelectionHandled=false;
      function syncTooltipPlacement() {
        const destination=window.matchMedia("(max-width: 700px)").matches?tooltipDock:dom("universeStage");
        if(planetTooltip.parentElement!==destination) {
          destination.appendChild(planetTooltip);
          if(activeChartSelection)applyChartSelection(activeChartSelection);
        }
      }
      syncTooltipPlacement();
      window.addEventListener("resize",syncTooltipPlacement);
      window.addEventListener("celestial-chart-selection",event=>applyChartSelection(event.detail));
      zodiacWheel.addEventListener("pointerdown",event=>{
        wheelClickTarget=null;
        wheelDragged=false;
        const target=event.target.closest("[data-planet-hover], [data-house-index], [data-pada-index], [data-nak-index]");
        if(!target)return;
        if(target.dataset.planetHover!==undefined)wheelClickTarget={type:"planet",index:target.dataset.planetHover};
        else if(target.dataset.houseIndex!==undefined)wheelClickTarget={type:"house",index:target.dataset.houseIndex};
        else if(target.dataset.padaIndex!==undefined)wheelClickTarget={type:"pada",index:target.dataset.padaIndex};
        else wheelClickTarget={type:"nak",index:target.dataset.nakIndex};
        downX=event.clientX;downY=event.clientY;
        if(target.dataset.padaIndex===undefined&&target.dataset.nakIndex===undefined)return;
        dragging=true;downX=lastX=event.clientX;downY=lastY=event.clientY;
        zodiacWheel.setPointerCapture(event.pointerId);
      });
      zodiacWheel.addEventListener("pointermove",event=>{
        if(dragging) {
          if(Math.hypot(event.clientX-downX,event.clientY-downY)>6)wheelDragged=true;
          if(!wheelDragged)return;
          rotation+=(event.clientX-lastX)*.22;lastX=event.clientX;lastY=event.clientY;
          applyWheelTransform();updateScene();
          return;
        }
        if(pinnedTooltip)return;
        const planetTarget=event.target.closest("[data-planet-hover]");
        if(planetTarget) {
          const planet=currentPositions.find(item=>item.id===planetTarget.dataset.planetHover);
          if(planet)showPlanetTooltip(planet,event);
          return;
        }
        const houseTarget=event.target.closest("[data-house-index]");
        if(houseTarget) {
          const house=currentHouses?.houses[Number(houseTarget.dataset.houseIndex)];
          if(house)showHouseTooltip(house,event);
          return;
        }
        const target=event.target.closest("[data-pada-index], [data-nak-index]");
        if(target) {
          if(hoveredPlanetId!==null){hoveredPlanetId=null;drawCurrentWheel();}
          showRingTooltip(target,event);
        }
      });
      zodiacWheel.addEventListener("click",event=>{
        if(touchSelectionHandled) {
          touchSelectionHandled=false;
          event.preventDefault();
          return;
        }
        if(wheelDragged) {
          wheelClickTarget=null;
          wheelDragged=false;
          return;
        }
        const capturedSelectors={
          planet:`[data-planet-hover="${wheelClickTarget?.index}"]`,
          house:`[data-house-index="${wheelClickTarget?.index}"]`,
          pada:`[data-pada-index="${wheelClickTarget?.index}"]`,
          nak:`[data-nak-index="${wheelClickTarget?.index}"]`
        };
        const capturedTarget=wheelClickTarget?zodiacWheel.querySelector(capturedSelectors[wheelClickTarget.type]):null;
        wheelClickTarget=null;
        const clickTarget=event.target.closest("[data-planet-hover], [data-house-index], [data-pada-index], [data-nak-index]")||capturedTarget;
        const target=clickTarget?.closest("[data-planet-hover]");
        if(target) {
          onSelectionChange?.({type:"planet",index:target.dataset.planetHover});
          return;
        }
        const houseTarget=clickTarget?.closest("[data-house-index]");
        if(houseTarget) {
          onSelectionChange?.({type:"house",index:houseTarget.dataset.houseIndex});
          return;
        }
        const ringTarget=clickTarget?.closest("[data-pada-index], [data-nak-index]");
        if(ringTarget) {
          const padaIndex=ringTarget.dataset.padaIndex;
          onSelectionChange?.(padaIndex===undefined
            ?{type:"nak",index:ringTarget.dataset.nakIndex}
            :{type:"pada",index:padaIndex});
          return;
        }
        onSelectionChange?.(null);
      });
      document.addEventListener("click",event=>{
        const path=event.composedPath();
        if(!path.includes(dom("universeStage"))&&!path.includes(planetTooltip))onSelectionChange?.(null);
      });
      zodiacWheel.addEventListener("focusin",event=>{
        const planetTarget=event.target.closest("[data-planet-hover]");
        if(planetTarget) {
          const planet=currentPositions.find(item=>item.id===planetTarget.dataset.planetHover);
          if(planet)showPlanetTooltip(planet,event);
          return;
        }
        const houseTarget=event.target.closest("[data-house-index]");
        if(houseTarget) {
          const house=currentHouses?.houses[Number(houseTarget.dataset.houseIndex)];
          if(house)showHouseTooltip(house,event);
          return;
        }
        const target=event.target.closest("[data-pada-index], [data-nak-index]");
        if(target)showRingTooltip(target,event);
      });
      zodiacWheel.addEventListener("pointerup",event=>{
        dragging=false;
        if(event.pointerType!=="touch"||wheelDragged||!wheelClickTarget)return;
        if(Math.hypot(event.clientX-downX,event.clientY-downY)>=6)return;
        const selection=wheelClickTarget;
        wheelClickTarget=null;
        touchSelectionHandled=true;
        setTimeout(()=>{touchSelectionHandled=false;},0);
        onSelectionChange?.(selection);
      });
      zodiacWheel.addEventListener("pointercancel",()=>{dragging=false;wheelClickTarget=null;wheelDragged=false;});
      zodiacWheel.addEventListener("pointerleave",event=>{
        if(pinnedTooltip)return;
        if(event.relatedTarget===planetTooltip||planetTooltip.contains(event.relatedTarget))return;
        if(event.relatedTarget===canvas)return;
        showPlanetTooltip(null,event);
      });
      planetTooltip.addEventListener("pointerleave",event=>{
        if(pinnedTooltip)return;
        if(event.relatedTarget===zodiacWheel||zodiacWheel.contains(event.relatedTarget))return;
        showPlanetTooltip(null,event);
      });
      zodiacWheel.addEventListener("focusout",event=>{
        if(!pinnedTooltip&&!zodiacWheel.contains(event.relatedTarget)&&event.relatedTarget!==planetTooltip&&!planetTooltip.contains(event.relatedTarget))showPlanetTooltip(null,event);
      });
      document.querySelectorAll(".step-btn").forEach(b=>b.addEventListener("click",()=>setStep(b)));
      dom("playTimeline").addEventListener("click",()=>{
        if(playback){clearInterval(playback);playback=null;playbackLastTick=0;playbackClockRemainder=0;dom("playTimeline").textContent="▶";return;}
        dom("playTimeline").textContent="Ⅱ";
        playbackLastTick=Date.now();
        playbackClockRemainder=0;
        playback=setInterval(advancePlayback,500);
      });
      dom("toggleOrbits").addEventListener("click",e=>{orbitVisible=!orbitVisible;e.currentTarget.classList.toggle("active",orbitVisible);planetTrails.forEach(t=>t.line.visible=orbitVisible);});
      dom("toggleLabels").addEventListener("click",e=>{labelsVisible=!labelsVisible;e.currentTarget.classList.toggle("active",labelsVisible);if(currentPositions.length)update();});
      dom("zoomOut").addEventListener("click",()=>setChartZoom(zoom-.1));
      dom("zoomIn").addEventListener("click",()=>setChartZoom(zoom+.1));
      dom("resetView").addEventListener("click",()=>{rotation=0;setChartZoom(1);toast(t("chakraReset"));});
      dom("languageSelect").addEventListener("change",event=>{language=event.target.value;applyLanguage();});
      setInterval(()=>{if(dom("applyControls").disabled){const date=currentInputDate();if(Math.abs(date.getTime()-Date.now())<60000){writeInputs(new Date());update();}}},1000);
      applyLanguage();
      updateZoomControls();
      initialize();
    }
