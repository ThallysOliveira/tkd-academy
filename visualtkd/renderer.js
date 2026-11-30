/* Renderizador adaptado do VisualTKD, revisão 56f5a3d. Uso autorizado conforme informado pela TKD Academy. */

(function(){
const LIB={"t": {"junbi": ["Junbi", "준비", "Ready", "/library/stances/#gibon-junbi"], "tongmil": ["Tongmilgi junbi", "통밀기 준비", "Pushing-hands ready", "/library/stances/#tongmilgi-junbi"], "cover": ["Bojumeok", "보주먹", "Covered fist", "/library/stances/#bojumeok"], "gyeopson": ["Gyeopson junbi", "겹손 준비", "Overlapped-hands ready", "/library/stances/#gyeopson-junbi"], "low": ["Arae makki", "아래막기", "Low block", "/library/blocks/#arae-makki"], "alow": ["Geodeureo arae makki", "거들어아래막기", "Augmented low block", "/library/blocks/#geodeureo-arae-makki"], "inside": ["Momtong an makki", "몸통안막기", "Inside middle block", "/library/blocks/#momtong-an-makki"], "outer": ["Momtong bakkat makki", "몸통바깥막기", "Outer middle block", "/library/blocks/#momtong-bakkat-makki"], "aouter": ["Geodeureo momtong bakkat makki", "거들어몸통바깥막기", "Augmented outer block", "/library/blocks/#geodeureo-momtong-bakkat-makki"], "high": ["Eolgul makki", "얼굴막기", "High block", "/library/blocks/#eolgul-makki"], "houter": ["Eolgul bakkat makki", "얼굴바깥막기", "High outer block", "/library/blocks/#eolgul-bakkat-makki"], "ahside": ["Eolgul geodeureo yeop makki", "얼굴거들어옆막기", "Augmented high side block", "/library/blocks/#eolgul-geodeureo-yeop-makki"], "wedge": ["Momtong hecho makki", "몸통헤쳐막기", "Middle wedge block", "/library/blocks/#momtong-hecho-makki"], "spread": ["Arae hecho makki", "아래헤쳐막기", "Low spread block", "/library/blocks/#arae-hecho-makki"], "xlow": ["Eotgeoreo arae makki", "엇걸어아래막기", "Low X block", "/library/blocks/#eotgeoreo-arae-makki"], "scissors": ["Gawi makki", "가위막기", "Scissors block", "/library/blocks/#gawi-makki"], "mountain": ["Oesanteul makki", "외산틀막기", "Single mountain block", "/library/blocks/#oesanteul-makki"], "santeul": ["Santeul makki", "산틀막기", "Mountain block", "/library/blocks/#santeul-makki"], "hsanteul": ["Hecho taesan makki", "헤쳐태산막기", "Opening mountain block", "/library/blocks/#hecho-taesan-makki"], "keumgang": ["Keumgang makki", "금강막기", "Diamond block", "/library/blocks/#keumgang-makki"], "kmomtong": ["Keumgang momtong makki", "금강몸통막기", "Diamond middle block", "/library/blocks/#keumgang-momtong-makki"], "ksout": ["Hansonnal bakkat makki", "한손날바깥막기", "Knife-hand outer block", "/library/blocks/#hansonnal-bakkat-makki"], "ksblock": ["Sonnal momtong makki", "손날몸통막기", "Double knife-hand block", "/library/blocks/#sonnal-momtong-makki"], "ksin": ["Hansonnal momtong an makki", "한손날몸통안막기", "Knife-hand inside block", "/library/blocks/#hansonnal-momtong-an-makki"], "kslow": ["Sonnal arae makki", "손날아래막기", "Low knife-hand block", "/library/blocks/#sonnal-arae-makki"], "kslowa": ["Sonnal geodeureo naeryeo makki", "손날거들어내려막기", "Augmented low knife-hand block", "/library/blocks/#sonnal-geodeureo-naeryeo-makki"], "ksside": ["Hansonnal yeop makki", "한손날옆막기", "Knife-hand side block", "/library/blocks/#hansonnal-yeop-makki"], "kspread": ["Sonnal arae hecho makki", "손날아래헤쳐막기", "Knife-hand low spread block", "/library/blocks/#sonnal-arae-hecho-makki"], "twist": ["Hansonnal eolgul bitureo makki", "한손날얼굴비틀어막기", "Twisted knife-hand high block", "/library/blocks/#hansonnal-eolgul-bitureo-makki"], "palm": ["Batangson momtong an makki", "바탕손몸통안막기", "Palm inside block", "/library/blocks/#batangson-momtong-an-makki"], "apalm": ["Geodeureo batangson momtong an makki", "거들어바탕손몸통안막기", "Augmented palm block", "/library/blocks/#geodeureo-batangson-momtong-an-makki"], "pressdown": ["Batangson nulleo makki", "바탕손눌러막기", "Palm pressing block", "/library/blocks/#batangson-nulleo-makki"], "khinge": ["Keun doljjeogwi", "큰돌쩌귀", "Large hinge", "/library/blocks/#keun-doljjeogwi"], "shinge": ["Jageun doljjeogwi", "작은돌쩌귀", "Small hinge", "/library/blocks/#jageun-doljjeogwi"], "punch": ["Momtong jireugi", "몸통지르기", "Middle punch", "/library/strikes/#momtong-jireugi"], "hpunch": ["Eolgul jireugi", "얼굴지르기", "High punch", "/library/strikes/#eolgul-jireugi"], "sidepunch": ["Yeop jireugi", "옆지르기", "Side punch", "/library/strikes/#yeop-jireugi"], "tpunch": ["Pyojeok jireugi", "표적지르기", "Target punch", "/library/strikes/#pyojeok-jireugi"], "uppercut": ["Dangkyeo teok jireugi", "당겨턱지르기", "Pulling uppercut", "/library/strikes/#dangkyeo-teok-jireugi"], "duppercut": ["Dujumeok jeocho jireugi", "두주먹젖혀지르기", "Double uppercut", "/library/strikes/#dujumeok-jeocho-jireugi"], "backfist": ["Deung jumeok ap chigi", "등주먹앞치기", "Back-fist strike", "/library/strikes/#deung-jumeok-ap-chigi"], "stompbf": ["Jitjjigi · danggyeo deung jumeok ap chigi", "짓찧기 · 당겨 등주먹앞치기", "Stamp with pulling back-fist strike", "/library/strikes/#jitjjigi-danggyeo-deung-jumeok-ap-chigi"], "abackfist": ["Geodeureo deung jumeok ap chigi", "거들어 등주먹앞치기", "Augmented back-fist strike", "/library/strikes/#geodeureo-deung-jumeok-ap-chigi"], "obackfist": ["Deung jumeok bakkat chigi", "등주먹바깥치기", "Outward back-fist", "/library/strikes/#deung-jumeok-bakkat-chigi"], "hammer": ["Mejumeok naeryeo chigi", "메주먹내려치기", "Hammer-fist strike", "/library/strikes/#mejumeok-naeryeo-chigi"], "hammerlow": ["Mejumeok arae pyojeok chigi", "메주먹아래표적치기", "Low hammer-fist target strike", "/library/strikes/#mejumeok-arae-pyojeok-chigi"], "neck": ["Sonnal mok chigi", "손날목치기", "Knife-hand neck strike", "/library/strikes/#sonnal-mok-chigi"], "jebi": ["Jebipoom mok chigi", "제비품목치기", "Swallow-form neck strike", "/library/strikes/#jebipoom-mok-chigi"], "ksstrike": ["Hansonnal bakkat chigi", "한손날바깥치기", "Knife-hand outer strike", "/library/strikes/#hansonnal-bakkat-chigi"], "spear": ["Pyeonsonkkeut sewo jjireugi", "편손끝세워찌르기", "Spear-hand thrust", "/library/strikes/#pyeonsonkkeut-sewo-jjireugi"], "lspear": ["Pyeonsonkkeut jeocho jjireugi", "편손끝젖혀찌르기", "Low spear hand, palm up", "/library/strikes/#pyeonsonkkeut-jeocho-jjireugi"], "palmjaw": ["Batangson teok chigi", "바탕손턱치기", "Palm-heel jaw strike", "/library/strikes/#batangson-teok-chigi"], "arc": ["Kaljaebi", "칼재비", "Arc-hand throat strike", "/library/strikes/#kaljaebi"], "elbow": ["Palkup dollyeo chigi", "팔굽돌려치기", "Elbow strike", "/library/strikes/#palkup-dollyeo-chigi"], "upelbow": ["Palkup ollyeo chigi", "팔굽올려치기", "Rising elbow strike", "/library/strikes/#palkup-ollyeo-chigi"], "eltarget": ["Palkup pyojeok chigi", "팔굽표적치기", "Elbow target strike", "/library/strikes/#palkup-pyojeok-chigi"], "sideelbow": ["Palkup yeop chigi", "팔굽옆치기", "Side elbow strike", "/library/strikes/#palkup-yeop-chigi"], "yoke": ["Meongye chigi", "멍에치기", "Yoke strike", "/library/strikes/#meongye-chigi"], "hwangso": ["Hwangso makki", "황소막기", "Bull block", "/library/blocks/#hwangso-makki"], "pouter": ["Sonbadak geodeureo momtong bakkat makki", "손바닥거들어몸통바깥막기", "Palm-augmented outer block", "/library/blocks/#sonbadak-geodeureo-momtong-bakkat-makki"], "wristturn": ["Palmok dollyeo", "팔목돌려", "Wrist turn", "/library/strikes/#palmok-dollyeo"], "hspear": ["Pyeonsonkkeut eopeo jjireugi", "편손끝엎어찌르기", "Flat spear-hand thrust", "/library/strikes/#pyeonsonkkeut-eopeo-jjireugi"], "pgrab": ["Pyojeok japgi", "표적잡기", "Target grab", "/library/strikes/#pyojeok-japgi"], "dsidepunch": ["Danggyeo yeop jireugi", "당겨옆지르기", "Pulling side punch", "/library/strikes/#danggyeo-yeop-jireugi"], "rockpush": ["Bawi milgi", "바위밀기", "Rock push", "/library/strikes/#bawi-milgi"], "rdwedge": ["Sonnal deung momtong hecho makki", "손날등몸통헤쳐막기", "Ridge-hand wedge block", "/library/blocks/#sonnal-deung-momtong-hecho-makki"], "lift": ["Geodeo olligi", "걷어올리기", "Scooping lift", "/library/blocks/#geodeo-olligi"], "chetdari": ["Chetdari jireugi", "쳇다리지르기", "Fork punch", "/library/strikes/#chetdari-jireugi"], "ksxlow": ["Sonnal eotgeoreo arae makki", "손날엇걸어아래막기", "Knife-hand low X block", "/library/blocks/#sonnal-eotgeoreo-arae-makki"], "rdblock": ["Sonnal deung momtong makki", "손날등몸통막기", "Ridge-hand block", "/library/blocks/#sonnal-deung-momtong-makki"], "anouter": ["An palmok momtong bakkat makki", "안팔목몸통바깥막기", "Inner-forearm outer block", "/library/blocks/#an-palmok-momtong-bakkat-makki"], "ksrise": ["Sonnal ollyeo makki", "손날올려막기", "Knife-hand rising block", "/library/blocks/#sonnal-ollyeo-makki"], "kpunch": ["Keumgang ap jireugi", "금강앞지르기", "Diamond punch", "/library/strikes/#keumgang-ap-jireugi"], "ainside": ["Geodeureo momtong an makki", "거들어몸통안막기", "Augmented inside block", "/library/blocks/#geodeureo-momtong-an-makki"], "lowside": ["Naeryeo yeop makki", "내려옆막기", "Low side block", "/library/blocks/#naeryeo-yeop-makki"], "hammertgt": ["Mejumeok pyojeok an chigi", "메주먹표적안치기", "Hammer-fist target strike", "/library/strikes/#mejumeok-pyojeok-an-chigi"], "nalgae": ["Nalgae pyeogi", "날개펴기", "Wing spreading", "/library/blocks/#nalgae-pyeogi"], "kshopen": ["Sonnal eolgul hecho makki", "손날얼굴헤쳐막기", "Knife-hand high opening block", "/library/blocks/#sonnal-eolgul-hecho-makki"], "bamupper": ["Bam jumeok ollyeo jireugi", "밤주먹올려지르기", "Double knuckle uppercut", "/library/strikes/#bam-jumeok-ollyeo-jireugi"], "kstwist": ["Sonnal biteureo makki", "손날비틀어막기", "Twisting knife-hand block", "/library/blocks/#sonnal-biteureo-makki"], "wristout": ["Bakkat teureo ppaegi", "바깥틀어빼기", "Outward wrist escape", "/library/strikes/#bakkat-teureo-ppaegi"], "aanouter": ["Geodeureo an palmok momtong bakkat makki", "거들어안팔목몸통바깥막기", "Augmented inner-forearm outer block", "/library/blocks/#geodeureo-an-palmok-momtong-bakkat-makki"], "hwidul": ["Hwidulleo makki", "휘둘러막기", "Swinging block", "/library/blocks/#hwidulleo-makki"], "swingpull": ["Hwidulleo jaba danggigi", "휘둘러잡아당기기", "Swing and pull", "/library/strikes/#hwidulleo-jaba-danggigi"], "twouter": ["An palmok biteureo bakkat makki", "안팔목비틀어바깥막기", "Twisting inner-forearm outer block", "/library/blocks/#an-palmok-biteureo-bakkat-makki"], "outpress": ["An palmok bakkat makki · batangson nulleo makki", "안팔목바깥막기 · 바탕손눌러막기", "Outer block with palm press", "/library/blocks/#an-palmok-bakkat-makki-batangson-nulleo-makki"], "kside": ["Keumgang yeop jireugi", "금강옆지르기", "Diamond side punch", "/library/strikes/#keumgang-yeop-jireugi"], "dtkick": ["Dolgae pyojeok an chagi", "돌개표적안차기", "Tornado target kick", "/library/kicks/#dolgae-pyojeok-an-chagi"], "pmountain": ["Pyeonson oesan makki", "편손외산막기", "Open-hand single mountain block", "/library/blocks/#pyeonson-oesan-makki"], "taesan": ["Taesan milgi", "태산밀기", "Mountain push", "/library/strikes/#taesan-milgi"], "dhammerin": ["Du mejumeok an chigi", "두메주먹안치기", "Double hammer-fist inward strike", "/library/strikes/#du-mejumeok-an-chigi"], "presarc": ["Nulleo makki · ageumson geodeureo ap chigi", "눌러막기 · 아금손거들어앞치기", "Pressing block with arc-hand strike", "/library/strikes/#nulleo-makki-ageumson-geodeureo-ap-chigi"], "lowtgt": ["An palmok pyojeok arae makki", "안팔목표적아래막기", "Inner-forearm low target block", "/library/blocks/#an-palmok-pyojeok-arae-makki"], "kskeumgang": ["Sonnal keumgang makki", "손날금강막기", "Knife-hand diamond block", "/library/blocks/#sonnal-keumgang-makki"], "stompbf2": ["Jitjjigi · deung jumeok ap chigi", "짓찧기 · 등주먹앞치기", "Stamp with back-fist strike", "/library/strikes/#jitjjigi-deung-jumeok-ap-chigi"], "presspear": ["Nulleo makki · pyeonsonkkeut sewo jjireugi", "눌러막기 · 편손끝세워찌르기", "Pressing block with spear-hand thrust", "/library/strikes/#nulleo-makki-pyeonsonkkeut-sewo-jjireugi"], "oesanskick": ["Oesan yeop chagi", "외산옆차기", "Side kick with single mountain block", "/library/kicks/#oesan-yeop-chagi"], "xhigh": ["Eotgeoreo eolgul makki", "엇걸어얼굴막기", "High X block", "/library/blocks/#eotgeoreo-eolgul-makki"], "twgrab": ["Du son pyeo biteureo jaba danggigi", "두손펴비틀어잡아당기기", "Two-hand twist and pull", "/library/strikes/#du-son-pyeo-biteureo-jaba-danggigi"], "hipready": ["Dujumeok heori junbi", "두주먹허리준비", "Fists-at-waist ready", "/library/blocks/#dujumeok-heori-junbi"], "jskick": ["Twimyeo yeop chagi", "뛰어옆차기", "Jumping side kick", "/library/kicks/#twimyeo-yeop-chagi"], "anpalmok": ["Anpalmok kaunde yop makgi", "안팔목 가운데 옆막기", "Inner forearm middle side block", "/library/blocks/#anpalmok-kaunde-yop-makgi"], "sangpalmok": ["Sang palmok makgi", "쌍팔목 막기", "Twin forearm block", "/library/blocks/#sang-palmok-makgi"], "kssidestrike": ["Sonkal kaunde yop taerigi", "손칼 가운데 옆때리기", "Knife-hand middle side strike", "/library/strikes/#sonkal-kaunde-yop-taerigi"], "moajunbia": ["Moa junbi sogi A", "모아 준비서기 A", "Close ready stance A", "/library/stances/#moa-junbi-sogi-a"], "guburyoa": ["Guburyo junbi sogi A", "구부려 준비서기 A", "Bending ready stance A", "/library/stances/#guburyo-junbi-sogi-a"], "lowkick": ["Najunde apcha busigi", "낮은데 앞차 부시기", "Low front snap kick", "/library/kicks/#najunde-apcha-busigi"], "circular": ["Anpalmok dollimyo makgi", "안팔목 돌리며 막기", "Inner forearm circular block", "/library/blocks/#anpalmok-dollimyo-makgi"], "fguard": ["Palmok kaunde daebi makgi", "팔목 가운데 대비막기", "Forearm middle guarding block", "/library/blocks/#palmok-kaunde-daebi-makgi"], "sitext": ["Annun sogi", "앉은서기", "Sitting stance, fist extended", "/library/strikes/#annun-sogi-joomuk"], "golcho": ["Sonbadak kaunde golcho makgi", "손바닥 가운데 걸쳐막기", "Palm middle hooking block", "/library/blocks/#sonbadak-kaunde-golcho-makgi"], "sangsonkal": ["Sang sonkal makgi", "쌍손칼 막기", "Twin knife-hand block", "/library/blocks/#sang-sonkal-makgi"], "doopalmok": ["Doo palmok nopunde makgi", "두팔목 높은데 막기", "Double forearm high block", "/library/blocks/#doo-palmok-nopunde-makgi"], "moajunbib": ["Moa junbi sogi B", "모아 준비서기 B", "Close ready stance B", "/library/stances/#moa-junbi-sogi-b"], "yobapcha": ["Najunde yobap cha busigi", "낮은데 옆앞차 부시기", "Low side front snap kick", "/library/kicks/#najunde-yobap-cha-busigi"], "ollyo": ["Sonbadak ollyo makgi", "손바닥 올려막기", "Palm upward block", "/library/blocks/#sonbadak-ollyo-makgi"], "twinvert": ["Sang joomuk nopunde sewo jirugi", "쌍주먹 높은데 세워지르기", "Twin fist high vertical punch", "/library/strikes/#sang-joomuk-nopunde-sewo-jirugi"], "jappyosul": ["Jappyosul tae", "잡혔을 때", "Release from a grab", "/library/strikes/#jappyosul-tae"], "giokja": ["Giokja jirugi", "기역자 지르기", "Angle punch", "/library/strikes/#giokja-jirugi"], "digutja": ["Digutja makgi", "디귿자 막기", "U-shape block", "/library/blocks/#digutja-makgi"], "anpalmokm": ["Anpalmok kaunde makgi", "안팔목 가운데 막기", "Inner forearm middle block", "/library/blocks/#anpalmok-kaunde-makgi"], "yopdwi": ["Dung joomuk yopdwi taerigi", "등주먹 옆뒤 때리기", "Back fist side back strike", "/library/strikes/#dung-joomuk-yopdwi-taerigi"], "twinelbow": ["Sang yop palkup tulgi", "쌍옆팔굽 뚫기", "Twin side elbow thrust", "/library/strikes/#sang-yop-palkup-tulgi"], "doolowpush": ["Doo palmok najunde miro makgi", "두팔목 낮은데 밀어막기", "Double forearm low pushing block", "/library/blocks/#doo-palmok-najunde-miro-makgi"], "grabhead": ["Japgi", "잡기", "Two-hand grab to the head", "/library/strikes/#japgi"], "yopdwilow": ["Dung joomuk yopdwi taerigi · palmok najunde makgi", "등주먹 옆뒤 때리기 · 팔목 낮은데 막기", "Back fist side back strike with low block", "/library/strikes/#dung-joomuk-yopdwi-taerigi-najunde-makgi"], "kslowguard": ["Sonkal najunde daebi makgi", "손칼 낮은데 대비막기", "Knife-hand low guarding block", "/library/blocks/#sonkal-najunde-daebi-makgi"], "moajunbic": ["Moa junbi sogi C", "모아 준비서기 C", "Close ready stance C", "/library/stances/#moa-junbi-sogi-c"], "yobapmiro": ["Sonbadak kaunde yobap miro makgi", "손바닥 가운데 옆앞 밀어막기", "Palm middle pushing block", "/library/blocks/#sonbadak-kaunde-yobap-miro-makgi"], "ollyojirugi": ["Ollyo jirugi", "올려지르기", "Upward punch", "/library/strikes/#ollyo-jirugi"], "ksdown": ["Sonkal naeryo taerigi", "손칼 내려때리기", "Knife-hand downward strike", "/library/strikes/#sonkal-naeryo-taerigi"], "sideprep": ["Yopcha jirugi junbi", "옆차지르기 준비", "Side kick preparation", "/library/kicks/#yopcha-jirugi-junbi"], "yopelbow": ["Yop palkup tulgi", "옆팔굽 뚫기", "Side elbow thrust", "/library/strikes/#yop-palkup-tulgi"], "anyobap": ["Anpalmok yobap makgi", "안팔목 옆앞 막기", "Inner forearm side front block", "/library/blocks/#anpalmok-yobap-makgi"], "rdfront": ["Sonkal dung nopunde ap taerigi", "손칼등 높은데 앞때리기", "Reverse knife-hand high front strike", "/library/strikes/#sonkal-dung-nopunde-ap-taerigi"], "flyskick": ["Twimyo yopcha jirugi", "뛰며 옆차지르기", "Flying side piercing kick", "/library/kicks/#twimyo-yopcha-jirugi"], "bkick": ["Dwitcha jirugi", "뒤차지르기", "Back piercing kick", "/library/kicks/#dwitcha-jirugi"], "apmakgi": ["Palmok kaunde ap makgi", "팔목 가운데 앞막기", "Forearm middle front block", "/library/blocks/#palmok-kaunde-ap-makgi"], "ksxcheck": ["Kyocha sonkal momchau makgi", "교차손칼 멈춰막기", "X-knife-hand checking block", "/library/blocks/#kyocha-sonkal-momchau-makgi"], "sangollyo": ["Sang sonbadak ollyo makgi", "쌍손바닥 올려막기", "Twin palm upward block", "/library/blocks/#sang-sonbadak-ollyo-makgi"], "haneulson": ["Narani sogi haneul son", "나란히서기 하늘손", "Parallel stance with a heaven hand", "/library/stances/#narani-sogi-haneul-son"], "upsetpunch": ["Dwijibo jirugi", "뒤집어 지르기", "Upset punch", "/library/strikes/#dwijibo-jirugi"], "golchohi": ["Sonbadak nopunde golcho makgi", "손바닥 높은데 걸쳐막기", "Palm high hooking block", "/library/blocks/#sonbadak-nopunde-golcho-makgi"], "kshguard": ["Sonkal nopunde daebi makgi", "손칼 높은데 대비막기", "Knife-hand high guarding block", "/library/blocks/#sonkal-nopunde-daebi-makgi"], "kslowfront": ["Sonkal najunde ap makgi", "손칼 낮은데 앞막기", "Knife-hand low front block", "/library/blocks/#sonkal-najunde-ap-makgi"], "pressingkick": ["Bakuro noollo chagi", "바깥으로 눌러차기", "Pressing kick", "/library/kicks/#bakuro-noollo-chagi"], "doopalmokm": ["Doo palmok kaunde makgi", "두팔목 가운데 막기", "Double forearm middle block", "/library/blocks/#doo-palmok-kaunde-makgi"], "waebaljunbi": ["Waebal sogi", "외발서기", "One-leg stance, fists lifted", "/library/stances/#waebal-sogi-junbi"], "presside": ["Ap joomuk noollo makgi wa anpalmok yobap makgi", "앞주먹 눌러막기와 안팔목 옆앞막기", "Forefist pressing block with inner forearm side front block", "/library/blocks/#ap-joomuk-noollo-makgi-wa-anpalmok-yobap-makgi"], "anwedge": ["Anpalmok kaunde hechyo makgi", "안팔목 가운데 헤쳐막기", "Inner forearm middle wedging block", "/library/blocks/#anpalmok-kaunde-hechyo-makgi"], "backelbow": ["Dwit palkup tulgi", "뒷팔굽 뚫기", "Back elbow thrust", "/library/strikes/#dwit-palkup-tulgi"], "soopyong": ["Soopyong jirugi", "수평 지르기", "Horizontal punch", "/library/strikes/#soopyong-jirugi"], "xslowfront": ["Bakat palmok najunde ap makgi", "바깥팔목 낮은데 앞막기", "Outer forearm low front block", "/library/blocks/#bakat-palmok-najunde-ap-makgi"], "ugrasp": ["Digutja japgi", "디귿자 잡기", "U-shape grasp", "/library/strikes/#digutja-japgi"], "twinelbowh": ["Sang palkup soopyong tulgi", "쌍팔굽 수평뚫기", "Twin elbow horizontal thrust", "/library/strikes/#sang-palkup-soopyong-tulgi"], "rdlowguard": ["Sonkal dung najunde daebi makgi", "손칼등 낮은데 대비막기", "Reverse knife-hand low guarding block", "/library/blocks/#sonkal-dung-najunde-daebi-makgi"], "twistkick": ["Najunde bituro chagi", "낮은데 비틀어차기", "Low twisting kick", "/library/kicks/#bituro-chagi"], "doobandal": ["Nopunde doo bandalson makgi", "높은데 두반달손 막기", "Double arc-hand high block", "/library/blocks/#nopunde-doo-bandalson-makgi"], "scoop": ["Sonbadak duro makgi", "손바닥 들어막기", "Palm scooping block", "/library/blocks/#sonbadak-duro-makgi"], "bffront": ["Dung joomuk ap taerigi", "등주먹 앞때리기", "Back fist front strike", "/library/strikes/#dung-joomuk-ap-taerigi"], "gutja": ["Gutja makgi", "9자 막기", "9-shape block", "/library/blocks/#gutja-makgi"], "joongji": ["Joongji joomuk kaunde jirugi", "중지주먹 가운데 지르기", "Middle knuckle fist middle punch", "/library/strikes/#joongji-joomuk-kaunde-jirugi"], "moajunbid": ["Moa junbi sogi D", "모아 준비서기 D", "Close ready stance D", "/library/stances/#moa-junbi-sogi-d"], "kslowin": ["Sonkal najunde anuro makgi", "손칼 낮은데 안으로 막기", "Knife-hand low inward block", "/library/blocks/#sonkal-najunde-anuro-makgi"], "xdown": ["Kyocha joomuk naeryo makgi", "교차주먹 내려막기", "X-fist downward block", "/library/blocks/#kyocha-joomuk-naeryo-makgi"], "ksrising": ["Sonkal chookyo makgi", "손칼 추켜막기", "Knife-hand rising block", "/library/blocks/#sonkal-chookyo-makgi"], "revturn": ["Bandae dollyo chagi", "반대 돌려차기", "Reverse turning kick", "/library/kicks/#bandae-dollyo-chagi"], "crescentpunch": ["Nopunde bandal jirugi", "높은데 반달 지르기", "High crescent punch", "/library/strikes/#nopunde-bandal-jirugi"], "turnpunch": ["Kaunde dollyo jirugi", "가운데 돌려지르기", "Middle turning punch", "/library/strikes/#kaunde-dollyo-jirugi"], "kswedge": ["Sonkal kaunde hechyo makgi", "손칼 가운데 헤쳐막기", "Knife-hand middle wedging block", "/library/blocks/#sonkal-kaunde-hechyo-makgi"], "rdcircular": ["Sonkal dung dollimyo makgi", "손칼등 돌리며 막기", "Reverse knife-hand circular block", "/library/blocks/#sonkal-dung-dollimyo-makgi"], "altpalm": ["Euhkallin sonbadak naeryo makgi", "엇갈린 손바닥 내려막기", "Alternate palm downward block", "/library/blocks/#euhkallin-sonbadak-naeryo-makgi"], "rdlowin": ["Sonkal dung najunde anuro makgi", "손칼등 낮은데 안으로 막기", "Reverse knife-hand low inward block", "/library/blocks/#sonkal-dung-najunde-anuro-makgi"], "doublefinger": ["Doo songarak nopunde tulgi", "두손가락 높은데 뚫기", "Double finger high thrust", "/library/strikes/#doo-songarak-nopunde-tulgi"], "groundkick": ["Nopunde dollyo chagi", "높은데 돌려차기", "High turning kick from the ground", "/library/kicks/#nopunde-dollyo-chagi-ground"], "groundpunch": ["Joomuk nopunde jirugi", "주먹 높은데 지르기", "High punch from the ground", "/library/strikes/#joomuk-nopunde-jirugi-ground"], "kneelowkick": ["Moorup najunde apcha busigi", "무릎 낮은데 앞차 부시기", "Low front kick with the knee", "/library/kicks/#moorup-najunde-apcha-busigi"], "twinpress": ["Sang sonbadak noollo makgi", "쌍손바닥 눌러막기", "Twin palm pressing block", "/library/blocks/#sang-sonbadak-noollo-makgi"], "houterfront": ["Bakat palmok nopunde ap makgi", "바깥팔목 높은데 앞막기", "Outer forearm high front block", "/library/blocks/#bakat-palmok-nopunde-ap-makgi"], "backhanddown": ["Sondung naeryo taerigi", "손등 내려때리기", "Back hand downward strike", "/library/strikes/#sondung-naeryo-taerigi"], "palmpunch": ["Kaunde baro jirugi", "가운데 바로 지르기", "Punch into the palm", "/library/strikes/#sonbadak-jirugi"], "bfsidefront": ["Dung joomuk nopunde yobap taerigi", "등주먹 높은데 옆앞때리기", "Back fist high side front strike", "/library/strikes/#dung-joomuk-nopunde-yobap-taerigi"], "twinkshoriz": ["Sang sonkal soopyong taerigi", "쌍손칼 수평때리기", "Twin knife-hand horizontal strike", "/library/strikes/#sang-sonkal-soopyong-taerigi"], "archigh": ["Bandal son nopunde taerigi", "반달손 높은데 때리기", "Arc-hand high strike", "/library/strikes/#bandal-son-nopunde-taerigi"], "twinknuckle": ["Sang inji joomuk nopunde bandal jirugi", "쌍인지주먹 높은데 반달지르기", "Twin fore-knuckle fist high crescent punch", "/library/strikes/#sang-inji-joomuk-nopunde-bandal-jirugi"], "openfist": ["Pyon joomuk nopunde jirugi", "편주먹 높은데 지르기", "Open fist high punch", "/library/strikes/#pyon-joomuk-nopunde-jirugi"], "twinelbowready": ["Narani sogi sang yop palkup", "나란히서기 쌍옆팔굽", "Parallel stance with twin side elbow", "/library/stances/#narani-sogi-sang-yop-palkup"], "anparallel": ["Anpalmok narani makgi", "안팔목 나란히막기", "Inner forearm parallel block", "/library/blocks/#anpalmok-narani-makgi"], "outparallel": ["Bakat palmok narani makgi", "바깥팔목 나란히막기", "Outer forearm parallel block", "/library/blocks/#bakat-palmok-narani-makgi"], "revhook": ["Nopunde bandae dollyo gorochagi", "높은데 반대 돌려 고로차기", "High reverse hooking kick", "/library/kicks/#bandae-dollyo-gorochagi"], "bfdown": ["Dung joomuk naeryo taerigi", "등주먹 내려때리기", "Back fist downward strike", "/library/strikes/#dung-joomuk-naeryo-taerigi"], "hookkick": ["Kaunde golcho chagi", "가운데 걸쳐차기", "Middle hooking kick", "/library/kicks/#kaunde-golcho-chagi"], "crosscut": ["Opun sonkut nopunde bakuro ghutgi", "엎은손끝 높은데 바깥으로 긋기", "Flat fingertip high outward cross-cut", "/library/strikes/#opun-sonkut-nopunde-bakuro-ghutgi"], "crosscutin": ["Opun sonkut nopunde anuro ghutgi", "엎은손끝 높은데 안으로 긋기", "Flat fingertip high inward cross-cut", "/library/strikes/#opun-sonkut-nopunde-anuro-ghutgi"], "highelbow": ["Nopun palkup taerigi", "높은 팔굽 때리기", "High elbow strike", "/library/strikes/#nopun-palkup-taerigi"], "rdlowfront": ["Sonkal dung najunde ap makgi", "손칼등 낮은데 앞막기", "Reverse knife-hand low front block", "/library/blocks/#sonkal-dung-najunde-ap-makgi"], "spinks": ["Sonkal twio dolmyo taerigi", "손칼 뛰어 돌며 때리기", "Mid-air spinning knife-hand strike", "/library/strikes/#sonkal-twio-dolmyo-taerigi"], "pickkick": ["Gokaeng-i chagi", "곡괭이 차기", "Pick-shape kick", "/library/kicks/#gokaeng-i-chagi"], "moaheaven": ["Moa sogi haneul son", "모아서기 하늘손", "Close stance with a heaven hand", "/library/stances/#moa-sogi-haneul-son"], "straightelbow": ["Sun palkup naeryo tulgi", "선팔굽 내려뚫기", "Straight elbow downward thrust", "/library/strikes/#sun-palkup-naeryo-tulgi"], "arccrescent": ["Bandal son nopunde bandal taerigi", "반달손 높은데 반달때리기", "Arc-hand high crescent strike", "/library/strikes/#bandal-son-nopunde-bandal-taerigi"], "twinneck": ["Sang sonkal nopunde anuro taerigi", "쌍손칼 높은데 안으로 때리기", "Twin knife-hand high inward strike", "/library/strikes/#sang-sonkal-nopunde-anuro-taerigi"], "downpunch": ["Naeryo jirugi", "내려지르기", "Downward punch", "/library/strikes/#naeryo-jirugi"], "outerdown": ["Bakat palmok naeryo makgi", "바깥팔목 내려막기", "Outer forearm downward block", "/library/blocks/#bakat-palmok-naeryo-makgi"], "dodgehook": ["Pihamyo bandae dollyo gorochagi", "피하며 반대 돌려 고로차기", "Dodging reverse hooking kick", "/library/kicks/#pihamyo-bandae-dollyo-gorochagi"], "twodirkick": ["Twimyo sangbang chagi", "뛰며 쌍방차기", "Flying two-direction kick", "/library/kicks/#twimyo-sangbang-chagi"], "twinpalmrising": ["Sang sonbadak chookyo makgi", "쌍손바닥 추켜막기", "Twin palm rising block", "/library/blocks/#sang-sonbadak-chookyo-makgi"], "guburyob": ["Guburyo junbi sogi B", "구부려 준비서기 B", "Bending ready stance B", "/library/stances/#guburyo-junbi-sogi-b"], "bfhoriz": ["Dung joomuk soopyong taerigi", "등주먹 수평때리기", "Back fist horizontal strike", "/library/strikes/#dung-joomuk-soopyong-taerigi"], "flypunch": ["Twimyo ap jirugi", "뛰며 앞지르기", "Flying front punch", "/library/strikes/#twimyo-ap-jirugi"], "ksfrontdown": ["Sonkal ap naeryo taerigi", "손칼 앞내려때리기", "Knife-hand front downward strike", "/library/strikes/#sonkal-ap-naeryo-taerigi"], "kshighside": ["Sonkal nopunde yop makgi", "손칼 높은데 옆막기", "Knife-hand high side block", "/library/blocks/#sonkal-nopunde-yop-makgi"], "twistkickm": ["Kaunde bituro chagi", "가운데 비틀어차기", "Middle twisting kick", "/library/kicks/#kaunde-bituro-chagi"], "rdwedgem": ["Sonkal dung kaunde hechyo makgi", "손칼등 가운데 헤쳐막기", "Reverse knife-hand middle wedging block", "/library/blocks/#sonkal-dung-kaunde-hechyo-makgi"], "houterlow": ["Bakat palmok nopunde bakuro makgi wa palmok najunde makgi", "바깥팔목 높은데 바깥으로막기와 팔목 낮은데 막기", "High outward block with low block", "/library/blocks/#bakat-palmok-nopunde-bakuro-makgi-wa-najunde-makgi"], "doublefistlow": ["Doo joomuk najunde jirugi", "두주먹 낮은데 지르기", "Double fist low punch", "/library/strikes/#doo-joomuk-najunde-jirugi"], "rdhguard": ["Sonkal dung nopunde daebi makgi", "손칼등 높은데 대비막기", "Reverse knife-hand high guarding block", "/library/blocks/#sonkal-dung-nopunde-daebi-makgi"], "sweepkick": ["Yop bal badak suroh chagi", "옆발바닥 쓸어차기", "Sweeping kick", "/library/kicks/#yop-bal-badak-suroh-chagi"], "warriorb": ["Gyesa junbi sogi B", "계사 준비서기 B", "Warrior ready stance B", "/library/stances/#gyesa-junbi-sogi-b"], "sitelbows": ["Annun sogi", "앉은서기", "Sitting stance, elbows out", "/library/stances/#annun-sogi-sang-palkup"], "ksxrising": ["Kyocha sonkal chookyo makgi", "교차손칼 추켜막기", "X-knife-hand rising block", "/library/blocks/#kyocha-sonkal-chookyo-makgi"], "rdhighside": ["Sonkal dung nopunde yop makgi", "손칼등 높은데 옆막기", "Reverse knife-hand high side block", "/library/blocks/#sonkal-dung-nopunde-yop-makgi"], "upunch": ["Digutja jirugi", "디귿자 지르기", "U-shape punch", "/library/strikes/#digutja-jirugi"], "wavekick": ["Doro chagi", "도로차기", "Waving kick", "/library/kicks/#doro-chagi"], "houterout": ["Bakat palmok nopunde bakuro makgi", "바깥팔목 높은데 바깥으로 막기", "Outer forearm high outward block", "/library/blocks/#bakat-palmok-nopunde-bakuro-makgi"], "backhandhoriz": ["Sondung soopyong taerigi", "손등 수평때리기", "Back hand horizontal strike", "/library/strikes/#sondung-soopyong-taerigi"], "crescentkick": ["Kaunde bandal chagi", "가운데 반달차기", "Middle crescent kick", "/library/kicks/#kaunde-bandal-chagi"], "changehands": ["Annun sogi", "앉은서기", "Sitting stance, changing hands", "/library/stances/#annun-sogi-son-bakkugi"], "joongjihigh": ["Joongji joomuk nopunde jirugi", "중지주먹 높은데 지르기", "Middle knuckle fist high punch", "/library/strikes/#joongji-joomuk-nopunde-jirugi"], "kssan": ["Sonkal san makgi", "손칼 산막기", "Knife-hand W-shape block", "/library/blocks/#sonkal-san-makgi"], "warriora": ["Gyesa junbi sogi A", "계사 준비서기 A", "Warrior ready stance A", "/library/stances/#gyesa-junbi-sogi-a"], "longfist": ["Ghin joomuk nopunde jirugi", "긴주먹 높은데 지르기", "Long fist high punch", "/library/strikes/#ghin-joomuk-nopunde-jirugi"], "xfistcheck": ["Kyocha joomuk momchau makgi", "교차주먹 멈춰막기", "X-fist checking block", "/library/blocks/#kyocha-joomuk-momchau-makgi"], "flyks": ["Twimyo sonkal kaunde bakuro taerigi", "뛰며 손칼 가운데 바깥으로 때리기", "Flying knife-hand middle outward strike", "/library/strikes/#twimyo-sonkal-kaunde-bakuro-taerigi"], "kslowout": ["Sonkal najunde bakuro makgi", "손칼 낮은데 바깥으로 막기", "Knife-hand low outward block", "/library/blocks/#sonkal-najunde-bakuro-makgi"], "rdsan": ["Sonkal dung san makgi", "손칼등 산막기", "Reverse knife-hand W-shape block", "/library/blocks/#sonkal-dung-san-makgi"], "twinforearmcheck": ["Sang sun palmok momchau makgi", "쌍선팔목 멈춰막기", "Twin straight forearm checking block", "/library/blocks/#sang-sun-palmok-momchau-makgi"], "waistblock": ["Anpalmok hori makgi", "안팔목 허리막기", "Inner forearm waist block", "/library/blocks/#anpalmok-hori-makgi"], "kshighout": ["Sonkal nopunde bakuro taerigi", "손칼 높은데 바깥으로 때리기", "Knife-hand high outward strike", "/library/strikes/#sonkal-nopunde-bakuro-taerigi"], "spinkick": ["Twio dolmyo chagi", "뛰어 돌며 차기", "Mid-air spinning kick", "/library/kicks/#twio-dolmyo-chagi"], "xbackhand": ["Narani sogi kyocha sondung", "나란히서기 교차손등", "Parallel stance with an X-back hand", "/library/stances/#narani-sogi-kyocha-sondung"], "twinsidefist": ["Sang yop joomuk soopyong taerigi", "쌍옆주먹 수평때리기", "Twin side fist horizontal strike", "/library/strikes/#sang-yop-joomuk-soopyong-taerigi"], "xstance": ["Kyocha sogi", "교차서기", "X-stance, face turned", "/library/stances/#kyocha-sogi-eolgul"], "walkready": ["Gunnun junbi sogi", "걷는 준비서기", "Walking ready stance", "/library/stances/#gunnun-junbi-sogi"], "flyhighkick": ["Twimyo nopi chagi", "뛰며 높이차기", "Flying high kick", "/library/kicks/#twimyo-nopi-chagi"], "ybkickwedge": ["Kaunde yobap cha busigi wa anpalmok kaunde hechyo makgi", "가운데 옆앞차 부시기와 안팔목 가운데 헤쳐막기", "Side front snap kick with wedging block", "/library/kicks/#yobap-cha-busigi-wa-hechyo-makgi"], "ksoutpush": ["Sonkal kaunde bakuro makgi wa sonbadak kaunde miro makgi", "손칼 가운데 바깥으로막기와 손바닥 가운데 밀어막기", "Knife-hand outward block with palm pushing block", "/library/blocks/#sonkal-bakuro-makgi-wa-sonbadak-miro-makgi"], "skickhigh": ["Nopunde yopcha jirugi", "높은데 옆차지르기", "High side piercing kick", "/library/kicks/#nopunde-yopcha-jirugi"], "flatmid": ["Opun sonkut kaunde tulgi", "엎은손끝 가운데 뚫기", "Flat fingertip middle thrust", "/library/strikes/#opun-sonkut-kaunde-tulgi"], "kshilo": ["Sonkal najunde yop makgi wa sonkal nopunde yop makgi", "손칼 낮은데 옆막기와 손칼 높은데 옆막기", "Knife-hand high and low side block", "/library/blocks/#sonkal-najunde-yop-makgi-wa-nopunde-yop-makgi"], "bkickhigh": ["Nopunde dwitcha jirugi", "높은데 뒤차지르기", "High back piercing kick", "/library/kicks/#nopunde-dwitcha-jirugi"], "palmdown": ["Sonbadak naeryo makgi", "손바닥 내려막기", "Palm downward block", "/library/blocks/#sonbadak-naeryo-makgi"], "yobapchamid": ["Kaunde yobap cha busigi", "가운데 옆앞차 부시기", "Middle side front snap kick", "/library/kicks/#kaunde-yobap-cha-busigi"], "sidefistside": ["Yop joomuk kaunde yop taerigi", "옆주먹 가운데 옆때리기", "Side fist middle side strike", "/library/strikes/#yop-joomuk-kaunde-yop-taerigi"], "kslowside": ["Sonkal najunde yop makgi", "손칼 낮은데 옆막기", "Knife-hand low side block", "/library/blocks/#sonkal-najunde-yop-makgi"], "pushkick": ["Kaunde yopcha milgi", "가운데 옆차밀기", "Middle side pushing kick", "/library/kicks/#kaunde-yopcha-milgi"], "twistkickh": ["Nopunde bituro chagi", "높은데 비틀어차기", "High twisting kick", "/library/kicks/#nopunde-bituro-chagi"], "checkkick": ["Yopcha momchugi", "옆차 멈추기", "Side checking kick", "/library/kicks/#yopcha-momchugi"], "skickthrust": ["Kaunde yopcha tulgi", "가운데 옆차뚫기", "Middle side thrusting kick", "/library/kicks/#kaunde-yopcha-tulgi"], "xlowpunch": ["Najunde jirugi", "낮은데 지르기", "Low punch", "/library/strikes/#najunde-jirugi-kyocha"], "arcrising": ["Bandal son chookyo makgi", "반달손 추켜막기", "Arc-hand rising block", "/library/blocks/#bandal-son-chookyo-makgi"], "vertpunch": ["Kaunde sewo jirugi", "가운데 세워지르기", "Middle vertical punch", "/library/strikes/#kaunde-sewo-jirugi"], "joongjiupset": ["Joongji joomuk dwijibo jirugi", "중지주먹 뒤집어 지르기", "Middle knuckle fist upset punch", "/library/strikes/#joongji-joomuk-dwijibo-jirugi"], "flykick": ["Twimyo apcha busigi", "뛰며 앞차 부시기", "Flying front snap kick", "/library/kicks/#twimyo-apcha-busigi"], "forearmhighfront": ["Palmok nopunde ap makgi", "팔목 높은데 앞막기", "Forearm high front block", "/library/blocks/#palmok-nopunde-ap-makgi"], "doobandalm": ["Kaunde doo bandalson makgi", "가운데 두반달손 막기", "Double arc-hand middle block", "/library/blocks/#kaunde-doo-bandalson-makgi"], "anoutkslow": ["Anpalmok kaunde bakuro makgi wa sonkal najunde makgi", "안팔목 가운데 바깥으로막기와 손칼 낮은데 막기", "Inner forearm outward block with knife-hand low block", "/library/blocks/#anpalmok-bakuro-makgi-wa-sonkal-najunde-makgi"], "fguardhigh": ["Palmok nopunde daebi makgi", "팔목 높은데 대비막기", "Forearm high guarding block", "/library/blocks/#palmok-nopunde-daebi-makgi"], "oneleghilo": ["Bakat palmok nopunde yop makgi wa palmok najunde yop makgi", "바깥팔목 높은데 옆막기와 팔목 낮은데 옆막기", "Outer forearm high and low side block", "/library/blocks/#bakat-palmok-nopunde-yop-makgi-wa-najunde-yop-makgi"], "backforearm": ["Dung palmok taerigi", "등팔목 때리기", "Back forearm strike", "/library/strikes/#dung-palmok-taerigi"], "overlapback": ["Narani sogi kyop sondung", "나란히서기 겹손등", "Parallel stance with an overlapped back hand", "/library/stances/#narani-sogi-kyop-sondung"], "twinpunch": ["Sang joomuk kaunde jirugi", "쌍주먹 가운데 지르기", "Twin fist middle punch", "/library/strikes/#sang-joomuk-kaunde-jirugi"], "outerin": ["Bakat palmok kaunde anuro makgi", "바깥팔목 가운데 안으로막기", "Outer forearm middle inward block", "/library/blocks/#bakat-palmok-kaunde-anuro-makgi"], "palmlowin": ["Sonbadak najunde anuro makgi", "손바닥 낮은데 안으로막기", "Palm low inward block", "/library/blocks/#sonbadak-najunde-anuro-makgi"], "backhandout": ["Sondung nopunde bakuro taerigi", "손등 높은데 바깥으로때리기", "Back hand high outward strike", "/library/strikes/#sondung-nopunde-bakuro-taerigi"], "invertkick": ["Balkal dung anuro sewo chagi", "발칼등 안으로 세워차기", "Inward vertical kick", "/library/kicks/#balkal-dung-anuro-sewo-chagi"], "twinpalmhoriz": ["Sang sonbadak soopyong makgi", "쌍손바닥 수평막기", "Twin palm horizontal block", "/library/blocks/#sang-sonbadak-soopyong-makgi"], "rdmidside": ["Sonkal dung kaunde yop makgi", "손칼등 가운데 옆막기", "Reverse knife-hand middle side block", "/library/blocks/#sonkal-dung-kaunde-yop-makgi"], "downkick": ["Naeryo chagi", "내려차기", "Downward kick", "/library/kicks/#naeryo-chagi"], "outvertkick": ["Bakuro sewo chagi", "바깥으로 세워차기", "Outward vertical kick", "/library/kicks/#bakuro-sewo-chagi"], "bowwrist": ["Sonmok dung ollyo makgi", "손목등 올려막기", "Bow wrist upward block", "/library/blocks/#sonmok-dung-ollyo-makgi"], "moakspalm": ["Moa sogi", "모아서기", "Close stance, knife-hand into the palm", "/library/stances/#moa-sogi-sonkal-sonbadak"], "anglefinger": ["Homi sonkut nopunde tulgi", "호미손끝 높은데 뚫기", "Angle fingertip high thrust", "/library/strikes/#homi-sonkut-nopunde-tulgi"], "ksoutlow": ["Sonkal kaunde bakuro makgi wa palmok najunde makgi", "손칼 가운데 바깥으로막기와 팔목 낮은데 막기", "Knife-hand outward block with forearm low block", "/library/blocks/#sonkal-bakuro-makgi-wa-palmok-najunde-makgi"], "underfist": ["Mit joomuk ap taerigi", "밑주먹 앞때리기", "Under fist front strike", "/library/strikes/#mit-joomuk-ap-taerigi"], "palmpush": ["Sonbadak kaunde miro makgi", "손바닥 가운데 밀어막기", "Palm middle pushing block", "/library/blocks/#sonbadak-kaunde-miro-makgi"], "kscircular": ["Sonkal dollimyo makgi", "손칼 돌리며 막기", "Knife-hand circular block", "/library/blocks/#sonkal-dollimyo-makgi"], "twinbackelbow": ["Sang yop dwit palkup tulgi", "쌍옆뒷팔굽 뚫기", "Twin side back elbow thrust", "/library/strikes/#sang-yop-dwit-palkup-tulgi"], "tgrab": ["Sonnal eopeo japgi", "손날엎어잡기", "Twisting knife-hand grab", "/library/strikes/#sonnal-eopeo-japgi"], "kneebreak": ["Mureup kkeokgi", "무릎꺾기", "Knee break", "/library/strikes/#mureup-kkeokgi"], "kick": ["Ap chagi", "앞차기", "Front kick", "/library/kicks/#ap-chagi"], "jkick": ["Twimyeo ap chagi", "뛰어앞차기", "Jumping front kick", "/library/kicks/#twimyeo-ap-chagi"], "dskick": ["Geodeup yeop chagi", "거듭옆차기", "Double side kick", "/library/kicks/#geodeup-yeop-chagi"], "skick": ["Yeop chagi", "옆차기", "Side kick", "/library/kicks/#yeop-chagi"], "bskick": ["Dwi dora yeop chagi", "뒤돌아옆차기", "Back-turning side kick", "/library/kicks/#dwi-dora-yeop-chagi"], "hskick": ["Yeop chagi · mejumeok bakkat chigi", "옆차기 · 메주먹바깥치기", "Side kick with hammer-fist strike", "/library/kicks/#yeop-chagi-mejumeok-bakkat-chigi"], "rkick": ["Dollyeo chagi", "돌려차기", "Roundhouse kick", "/library/kicks/#dollyeo-chagi"], "tkick": ["Pyojeok chagi", "표적차기", "Target kick", "/library/kicks/#pyojeok-chagi"], "knee": ["Mureup chigi", "무릎치기", "Knee strike", "/library/kicks/#mureup-chigi"]}, "s": {"ready": ["Naranhi seogi", "나란히서기", "Parallel stance", "/library/stances/#naranhi-seogi"], "close": ["Moa seogi", "모아서기", "Closed stance", "/library/stances/#moa-seogi"], "walk": ["Ap seogi", "앞서기", "Walking stance", "/library/stances/#ap-seogi"], "front": ["Ap kubi", "앞굽이", "Front stance", "/library/stances/#ap-kubi"], "back": ["Dwit kubi", "뒷굽이", "Back stance", "/library/stances/#dwit-kubi"], "tiger": ["Beom seogi", "범서기", "Tiger stance", "/library/stances/#beom-seogi"], "nieun": ["Nieunja seogi", "ㄴ자서기", "ㄴ-shaped stance", "/library/stances/#nieunja-seogi"], "gyeot": ["Gyeotdari seogi", "곁다리서기", "Assisting stance", "/library/stances/#gyeotdari-seogi"], "ogeum": ["Ogeum seogi", "오금서기", "Reverse crane stance", "/library/stances/#ogeum-seogi"], "fixed": ["Gojung sogi", "고정서기", "Fixed stance", "/library/stances/#gojung-sogi"], "vertical": ["Soojik sogi", "수직서기", "Vertical stance", "/library/stances/#soojik-sogi"], "oneleg": ["Waebal sogi", "외발서기", "One-leg stance", "/library/stances/#waebal-sogi"], "sasun": ["Sasun sogi", "사선서기", "Diagonal stance", "/library/stances/#sasun-sogi"], "lowst": ["Nachuo sogi", "낮춰서기", "Low stance", "/library/stances/#nachuo-sogi"], "horse": ["Juchum seogi", "주춤서기", "Horse stance", "/library/stances/#juchum-seogi"], "cross": ["Kkoa seogi", "꼬아서기", "Cross stance", "/library/stances/#kkoa-seogi"], "crane": ["Hakdari seogi", "학다리서기", "Crane stance", "/library/stances/#hakdari-seogi"], "kick": ["Ap chagi", "앞차기", "Kicking", "/library/kicks/#ap-chagi"], "skick": ["Yeop chagi", "옆차기", "Kicking", "/library/kicks/#yeop-chagi"], "rkick": ["Dollyeo chagi", "돌려차기", "Kicking", "/library/kicks/#dollyeo-chagi"], "knee": ["Mureup chigi", "무릎치기", "Knee strike", "/library/kicks/#mureup-chigi"]}};
/* Figure renderer, footprints and stance chips, shared by the form pages and the library.
   Inlined by tools/build_form.py and tools/build_site.py; needs LIB (names and links from data/techniques.json). */
const BELTS={white:"#f4f4f2",yellow:"#f2c230",green:"#2f8f4e",blue:"#2456c8",red:"#c8102e",black:"#17181c"};
let belt="black";

// labels from data/techniques.json: [romanised, Hangul, English]
const T=Object.fromEntries(Object.entries(LIB.t).map(([k,v])=>[k,v.slice(0,3)]));
const STANCE=Object.fromEntries(Object.entries(LIB.s).map(([k,v])=>[k,v.slice(0,3)]));
// library links: /library/<family>/#<slug>
const techHref=k=>LIB.t[k][3],stanceHref=k=>LIB.s[k][3];
const DIRN={na:"na",ga:"ga",na4:"na",na5:"na",ga4:"ga",ga5:"ga",gada2:"ga-da",nada2:"na-da",gara2:"ga-ra",nara2:"na-ra",da1:"da¹",da2:"da²",da3:"da³",ra1:"ra¹",ra2:"ra²",ra3:"ra³",gada:"ga-da",nada:"na-da",gara:"ga-ra",nara:"na-ra"};

let gid=0;
/* ---------- vector helpers ---------- */
const f=n=>(+n).toFixed(2);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,k)=>[a[0]*k,a[1]*k];
const norm=a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]};
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function ik(a,b,l1,l2,pref){
  let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);const mx=l1+l2-.6;
  if(d>mx){b=[a[0]+dx/d*mx,a[1]+dy/d*mx];dx=b[0]-a[0];dy=b[1]-a[1];d=mx}
  d=Math.max(d,1e-3);
  const ang=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),base=Math.atan2(dy,dx);
  const c1=[a[0]+Math.cos(base+ang)*l1,a[1]+Math.sin(base+ang)*l1],c2=[a[0]+Math.cos(base-ang)*l1,a[1]+Math.sin(base-ang)*l1];
  const mid=lerp(a,b,.5),s=p=>(p[0]-mid[0])*pref[0]+(p[1]-mid[1])*pref[1];
  return[s(c1)>=s(c2)?c1:c2,b];
}
const area=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0);
const orient=P=>area(P)<0?P.slice().reverse():P;
function spline(Q,tension=1){
  const P=orient(Q),n=P.length,k=6/tension;let d=`M${f(P[0][0])} ${f(P[0][1])}`;
  for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
    d+=`C${f(p1[0]+(p2[0]-p0[0])/k)} ${f(p1[1]+(p2[1]-p0[1])/k)} ${f(p2[0]-(p3[0]-p1[0])/k)} ${f(p2[1]-(p3[1]-p1[1])/k)} ${f(p2[0])} ${f(p2[1])}`}
  return d+"Z";
}
function openCurve(P){ // smooth open stroke
  let d=`M${f(P[0][0])} ${f(P[0][1])}`;const n=P.length;
  for(let i=0;i<n-1;i++){const p0=P[Math.max(i-1,0)],p1=P[i],p2=P[i+1],p3=P[Math.min(i+2,n-1)];
    d+=`C${f(p1[0]+(p2[0]-p0[0])/6)} ${f(p1[1]+(p2[1]-p0[1])/6)} ${f(p2[0]-(p3[0]-p1[0])/6)} ${f(p2[1]-(p3[1]-p1[1])/6)} ${f(p2[0])} ${f(p2[1])}`}
  return d;
}
function xf(P,o,ang=0,sx=1,sy=1){const c=Math.cos(ang),s=Math.sin(ang);return P.map(([x,y])=>[o[0]+x*sx*c-y*sy*s,o[1]+x*sx*s+y*sy*c])}
const ellPts=(c,rx,ry,ang=0)=>{const P=[];for(let i=0;i<14;i++){const t=i/14*Math.PI*2;P.push([Math.cos(t)*rx,Math.sin(t)*ry])}return xf(P,c,ang)};
const ln=(a,b)=>`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;

/* ---------- limb contour ----------
   One closed outline around shoulder→elbow→wrist (or hip→knee→ankle),
   offset by a width profile so cloth tapers and flares like a dobok. */
const TS=[0,.14,.28,.42,.5,.58,.72,.86,1];
function contour(ch,W,capTop){
  const[a,j,b]=ch,d1=norm(sub(j,a)),d2=norm(sub(b,j)),dm=norm(add(d1,d2));
  const Lp=[],Rp=[],mid=[];
  TS.forEach((t,i)=>{
    let p,d;
    if(t<.5){p=lerp(a,j,t/.5);d=d1}else if(t>.5){p=lerp(j,b,(t-.5)/.5);d=d2}else{p=j;d=dm}
    const n=[-d[1],d[0]],w=W[i];Lp.push(add(p,mul(n,w)));Rp.push(add(p,mul(n,-w)));mid.push({p,n,w,d});
  });
  const pts=[...Lp,...Rp.reverse()];
  if(capTop)pts.push(add(a,mul(d1,-W[0]*.75)));
  return{pts,mid,d1,d2};
}

/* ---------- skeleton ---------- */
const FOOT_SIDE=[[-3.4,-1.6],[1.6,-1.8],[5,.8],[9.4,3],[12.8,4.4],[14,5.9],[11,6.5],[6,6.1],[2.6,5.7],[-1.8,6.4],[-5,6],[-5.9,2.8]];
const FOOT_FRONT=[[-3.9,-1.4],[3.9,-1.4],[5.1,3.4],[5.6,6],[2,6.9],[-2,6.9],[-5.6,6],[-5.1,3.4]];
const FOOT_HEEL=[[-3.7,-1],[3.7,-1],[4.4,3.8],[3.2,6.5],[-3.2,6.5],[-4.4,3.8]];
const FIST=[[-.4,-3.8],[3,-4.6],[7.6,-4.5],[9.8,-2.8],[10.3,.4],[9.4,3.6],[6,4.8],[1.6,4.3],[-.4,3.6]];
const HAND_FLAT=[[-.4,-3],[3,-3.4],[9,-3.2],[13.2,-2],[14,0],[13.2,2],[9,3.1],[3,3.3],[-.4,2.8]];
// open-hand techniques draw a flat hand instead of a fist
const OPEN=new Set(["palmup","kstwinhigh","ksout","ksblock","ksguard","spear","press","neck","khigh","eltarget","twist","palm","grab","ksside","kslow",
  "tongmil","gyeopson","ksstrike","arc","kneebreak","hold","target","lspear","pressdown","elbowpush","palmlow","palmjaw","ksin","kspread","tgrab",
  "passist","rockhi","rocklo","rwedge","lift","kxlow","htarget",
  "ksdown","kswedge","heaven","kxcheck","wing","khopen","twistm","swingo","ohouter","pushlo","pushhi","grabtw"]);
// seen from the front, these come straight at the viewer: drawn foreshortened (fist face or hand edge), never across the face
const TOWARD={bfside:k=>[12,-7],hpunch:k=>[3,9],twinv:k=>[12,-2],upset:k=>[7,18],punch:k=>[1.5,20],neck:k=>[-3,5],arc:k=>[-1,5],palmjaw:k=>[-1,9],tgrab:k=>[-2,16],chet:k=>[7,20]};
const KNIFE_FACE=[[-6.8,-2.4],[6.8,-2.4],[7.6,0],[6.8,2.4],[-6.8,2.4],[-7.6,0]];
const FIST_FACE=[[-5.4,-4.3],[5.4,-4.3],[6.3,0],[5.6,4.5],[-5.6,4.5],[-6.3,0]];
const mk=far=>({far,legs:[],arms:[],feet:[],fists:[],torso:null,head:null,neck:null});

function skel(m,pr){
  if(m.stance==="ogeum")m={...m,stance:"crane",ogeum:true};
  if(m.stance==="oneleg")m={...m,stance:"crane"};   // ITF waebal sogi (one-leg stance): drawn as the crane stance
  if(m.stance==="sasun")m={...m,stance:"horse"};   // ITF sasun sogi (diagonal stance): drawn as the sitting stance   // ogeum seogi: drawn as crane stance, lifted foot behind the knee
  if(m.stance==="fixed")m={...m,stance:"back"};   // ITF gojung sogi (fixed stance): drawn with L-stance geometry
  if(m.stance==="vertical")m={...m,stance:"back"};   // ITF soojik sogi (vertical stance): a short, upright L shape
  if(m.stance==="lowst")m={...m,stance:"front"};  // ITF nachuo sogi (low stance): drawn as the walking stance
  const HANDS={};let side;   // where each hand ends up (for the same-stance motion arcs and count badges)
  const k=(pr.thigh+pr.shin)/65,tk=pr.torso/55,ak=(pr.upper+pr.fore)/47,sw=pr.shW/18.5,hw=pr.hipW/9;
  function addArm(L,sh,h,pref,pf,flat){
    if(pf){L.arms.push({ch:[sh,lerp(sh,h,.5),h],front:true});L.fists.push({c:h,front:true,flat});HANDS[side]=h;return}
    const[e,w]=ik(sh,h,pr.upper,pr.fore,pref);L.arms.push({ch:[sh,e,w]});L.fists.push({w,d:norm(sub(w,e)),flat});HANDS[side]=w;
  }
  if(m.view==="side"){
    const near=m.face==="R"?"R":"L",st=m.stance;
    const hipY={walk:0,front:14,kick:-2,back:8,skick:-4,rkick:-4,knee:-2,tiger:10,horse:12,cross:6,close:-1,ready:-1,crane:0,nieun:6,gyeot:8}[st]*k,lean={gyeot:2,walk:2,front:5,kick:-8,back:-3,nieun:-2,skick:-13,rkick:-12,knee:-4,tiger:-1,horse:0,cross:3,close:0,ready:0,crane:0}[st]*tk;
    const H=[0,hipY],S=[lean,hipY-pr.torso],u=norm(sub(S,H)),r=[-u[1],u[0]],Lt=pr.torso;
    const P=(x,y)=>add(add(H,mul(r,x)),mul(u,y));
    const Lay={farArm:mk(1),farLeg:mk(1),nearLeg:mk(0),head:mk(0),torso:mk(0),nearArm:mk(0)};
    Lay.farArm.part=Lay.nearArm.part="arm";Lay.farLeg.part=Lay.nearLeg.part="leg";
    const shN=P(0,Lt-5.5*tk),SH={near:shN,far:add(shN,[-3,-1.2])},hN=P(0,1),HP={near:hN,far:add(hN,[-3,0])};
    ["L","R"].forEach(s=>{side=s;
      const dp=s===near?"near":"far",lead=s===m.lead;
      let t,pref=[1,-.25];
      if(st==="walk")t=lead?[24,56]:[-22,56];
      else if(st==="front")t=lead?[38,56]:[-44,56];
      else if(st==="back")t=lead?[22,56]:[-17,56];                    // dwit kubi: weight on the bent rear leg
      else if(st==="skick"){t=lead?[60,-6]:[-6,56];if(lead)pref=[.3,-1];} // yeop chagi: leg level, body leaning away
      else if(st==="rkick"){t=lead?[54,-30]:[-6,56];if(lead)pref=[.6,-1];} // dollyeo chagi: kick at face height
      else if(st==="knee"){t=lead?[18,22]:[-4,56];if(lead)pref=[1,-1];}    // mureup chigi: knee driven up
      else if(st==="tiger")t=lead?[12,56]:[-14,56];                      // beom seogi: short, weight on the bent rear leg
      else if(st==="nieun")t=lead?[15,56]:[-11,56];                      // nieunja seogi: feet at right angles, about one foot apart
      else if(st==="horse"){t=dp==="near"?[19,56]:[11,56];pref=[1,-.1]}             // juchum seogi in profile: legs side by side, knees forward
      else if(st==="crane"){t=lead?[1,56]:m.ogeum?[-8,30]:[4,25];if(!lead)pref=m.ogeum?[-1,.4]:[1,-.35]}  // hakdari seogi: lifted foot against the standing knee (ogeum: behind it)
      else if(st==="cross")t=lead?[8,56]:[-6,56];                        // kkoa seogi: rear foot tucked behind
      else if(st==="gyeot")t=lead?[10,56]:[-4,56];                       // gyeotdari seogi: rear knee bent in behind the front knee
      else if(st==="close"||st==="ready")t=lead?[3,56]:[-1,56];
      else{t=lead?[58,-16]:[-5,56];if(lead)pref=[.4,-1];}
      t=mul(t,k);
      const hp=HP[dp],[kn,an]=ik(hp,t,pr.thigh,pr.shin,pref),Lg=dp==="near"?Lay.nearLeg:Lay.farLeg;
      Lg.legs.push({ch:[hp,kn,an]});
      const kicking=["kick","skick","rkick","knee"].includes(st),kick=kicking&&lead;
      const fs=lead||kicking?1:st==="back"||st==="nieun"?.6:st==="crane"?.9:.82;   // back-stance rear foot is turned out 90°, so it reads short
      Lg.feet.push({pts:xf(FOOT_SIDE,an,kick?({skick:-.15,rkick:-.4,knee:.9}[st]??-1.25):(st==="tiger"&&lead?-.35:st==="crane"&&!lead?1.15:0),fs*pr.foot,pr.foot)});
      const act=(m.arms&&m.arms[s])||"chamber",sh=SH[dp];let h,p=[0,1];
      if(act==="chamber"){h=[-4,hipY-11*tk];p=[-1,.1]}
      else if(act==="punch")h=add(sh,mul([46,6],ak));
      else if(act==="hpunch"||act==="twinv")h=add(sh,mul([45,-9],ak));
      else if(act==="upset")h=add(sh,mul([40,10],ak));                 // ITF upset punch: fist palm-up at solar-plexus height
      else if(act==="uhigh")h=add(sh,mul([34,-12],ak));                // ITF U-shape block, upper arm: forearm level at head height
      else if(act==="ulow")h=add(sh,mul([34,14],ak));                  // … lower arm at middle height
      else if(act==="palmup"){h=add(sh,mul([26,-4],ak));p=[1,.2]}      // ITF upward palm block: palm rising in front of the chest
      else if(act==="bfback"){h=add(sh,mul([-16,-14],ak));p=[-1,-.2]}  // ITF back fist side back strike: fist driven back past the shoulder at head height
      else if(act==="low")h=[26*ak,hipY-2];
      else if(act==="inside")h=add(sh,mul([22,-1],ak));
      else if(act==="high"||act==="khigh"){h=add(sh,mul([17,-30],ak));p=[1,-.15]}
      else if(act==="outer")h=add(sh,mul([19,-7],ak));
      else if(act==="sideblk")h=add(sh,mul([27,-2],ak));
      else if(act==="xshoulder")h=add(sh,mul([14,4],ak));   // fist drawn back in front of the other shoulder   // ITF side block: forearm upright out in front of the shoulder, clear of the face
      else if(act==="twinhigh"||act==="kstwinhigh"){h=add(sh,mul([5,-36],ak));p=[1,-.15]}   // ITF twin forearm (or knife-hand) block, rear arm: guarding above the forehead
      else if(act==="ksout")h=add(sh,mul([22,-5],ak));
      else if(act==="ksblock")h=add(sh,mul([25,-3],ak));
      else if(act==="ksguard")h=add(sh,mul([13,15],ak));
      else if(act==="spear")h=add(sh,mul([48,4],ak));
      else if(act==="press")h=add(sh,mul([24,20],ak));
      else if(act==="neck")h=add(sh,mul([40,-4],ak));
      else if(act==="backfist"||act==="bfside")h=add(sh,mul([36,-12],ak));
      else if(act==="hammer")h=add(sh,mul([38,10],ak));
      else if(act==="elbow"){h=add(sh,mul([10,2],ak));p=[1,.3]}
      else if(act==="eltarget")h=add(sh,mul([24,2],ak));
      else if(act==="houter"){h=add(sh,mul([14,-26],ak));p=[1,.5]}
      else if(act==="twist")h=add(sh,mul([24,-14],ak));
      else if(act==="spread")h=[8,hipY+10];
      else if(act==="palm")h=add(sh,mul([22,-1],ak));
      else if(act==="xlow")h=[24*ak,hipY+2];
      else if(act==="wedge")h=add(sh,mul([18,-8],ak));
      else if(act==="uppercut")h=add(sh,mul([26,-6],ak));
      else if(act==="grab")h=add(sh,mul([30,-4],ak));
      else if(act==="cover")h=add(sh,mul([16,14],ak));
      else if(act==="sidepunch")h=add(sh,mul([46,4],ak));
      else if(act==="ksside")h=add(sh,mul([24,-2],ak));
      else if(act==="kslow")h=[26*ak,hipY-2];
      else if(act==="assist")h=add(sh,mul([14,14],ak));
      else if(act==="tongmil")h=add(sh,mul([24,-8],ak));
      else if(act==="ksstrike")h=add(sh,mul([40,-6],ak));
      else if(act==="ksdown")h=add(sh,mul([38,8],ak));
      else if(act==="xcheck")h=add(sh,mul([30,2],ak));   // ITF X-fist checking block: fists crossed at the wrists in front of the chest
      else if(act==="kswedge")h=add(sh,mul([18,-8],ak));   // ITF knife-hand wedging block: the open-hand wedge block
      else if(act==="heaven"){h=add(sh,mul([16,-30],ak));p=[1,-.2]}   // ITF heaven hand: open hands raised to a triangle in front of the forehead
      else if(act==="kxcheck")h=add(sh,mul([30,2],ak));               // ITF X-knife-hand checking block: both hands crossed at the wrists in front of the chest                // ITF knife-hand downward strike: edge brought down to chest height in front
      else if(act==="arc")h=add(sh,mul([44,-8],ak));
      else if(act==="kneebreak")h=[30*ak,hipY+4];
      else if(act==="hold"){h=[5,hipY-17*tk];p=[-1,.2]}
      else if(act==="target")h=add(sh,mul([36,2],ak));
      else if(act==="crosspunch")h=add(sh,mul([44,4],ak));
      else if(act==="lspear")h=[36*ak,hipY-1];
      else if(act==="shoulder"){h=add(sh,mul([8,5],ak));p=[1,.7]}
      else if(act==="pressdown")h=add(sh,mul([24,26],ak));
      else if(act==="sideelbow"){h=add(sh,mul([2,10],ak));p=[-1,.2]}
      else if(act==="elbowpush")h=add(sh,mul([14,8],ak));
      else if(act==="hammerlow"||act==="palmlow")h=add(sh,mul([20,30],ak));
      else if(act==="palmjaw")h=add(sh,mul([42,-10],ak));
      else if(act==="ksin")h=add(sh,mul([22,-1],ak));
      else if(act==="hingepunch")h=add(sh,mul([26,4],ak));
      else if(act==="hingetop")h=add(sh,mul([10,16],ak));
      else if(act==="hammerout")h=add(sh,mul([44,-2],ak));
      else if(act==="kspread")h=[22*ak,hipY+2];
      else if(act==="tgrab")h=add(sh,mul([36,4],ak));
      else if(act==="gyeopson"){h=[7*ak,hipY-4];p=[1,.3]}                   // overlapped hands in front of the lower belly
      else if(act==="upelbow"){h=add(sh,mul([5,-9],ak));p=[1,-.15]}         // palkup ollyeo chigi: elbow driven up and forward, fist by the ear
      else if(act==="sidebf")h=add(sh,mul([36,-12],ak));
      else if(act==="crossbf")h=add(sh,mul([30,-10],ak));
      else if(act==="bull"){h=add(sh,mul([6,-30],ak));p=[1,.4]}             // hwangso makki: fists above the forehead
      else if(act==="passist"){h=add(sh,mul([16,0],ak));p=[1,.4]}           // open palm bracing the blocking wrist
      else if(act==="rockhi"){h=add(sh,mul([30,-24],ak));p=[1,.3]}          // bawi milgi: upper hand at head height
      else if(act==="rocklo"){h=add(sh,mul([32,-6],ak));p=[1,.3]}           // bawi milgi: lower hand in front of the face
      else if(act==="rwedge")h=add(sh,mul([18,-8],ak));
      else if(act==="lift"){h=add(sh,mul([26,0],ak));p=[1,.5]}             // geodeo olligi: forearm lifting in front, hand open
      else if(act==="chet")h=add(sh,mul([46,8],ak));                       // chetdari jireugi: both fists forward
      else if(act==="kxlow")h=[24*ak,hipY+2];
      else if(act==="htarget")h=add(sh,mul([34,-6],ak));                  // mejumeok pyojeok an chigi: open target hand at face height
      else if(act==="hammerin")h=add(sh,mul([38,-4],ak));                  // hammer fist swung in to the target
      else if(act==="lowside")h=[22*ak,hipY-4];
      else if(act==="wing")h=add(sh,mul([6,-2],ak));                       // nalgae pyeogi: palms pushed out to the sides
      else if(act==="khopen"){h=add(sh,mul([10,-26],ak));p=[1,.4]}         // sonnal eolgul hecho makki: open hands above the head
      else if(act==="twistm")h=add(sh,mul([26,-2],ak));                    // sonnal biteureo makki at chest height
      else if(act==="wesc"){h=add(sh,mul([14,10],ak));p=[1,.4]}           // bakkat teureo ppaegi: wrist twisted free, drawn back
      else if(act==="swing"||act==="swingo"){h=add(sh,mul([14,-26],ak));p=[1,.5]}   // hwidulleo makki: arm circling up and out
      else if(act==="ohouter"){h=add(sh,mul([14,-26],ak));p=[1,.5]}
      else if(act==="pushlo"){h=add(sh,mul([32,24],ak));p=[1,.3]}          // taesan milgi: lower hand at belt height
      else if(act==="pushhi"){h=add(sh,mul([34,-8],ak));p=[1,.3]}          // taesan milgi: upper hand at lip height
      else if(act==="bamup")h=add(sh,mul([26,-6],ak));
      else if(act==="hammerin2")h=add(sh,mul([30,4],ak));                 // du mejumeok an chigi: both hammer fists in at chest height
      else if(act==="xhigh"){h=add(sh,mul([20,-28],ak));p=[1,-.1]}       // eotgeoreo eolgul makki: wrists crossed above the forehead
      else if(act==="grabtw"){h=add(sh,mul([30,-2],ak));p=[1,.3]}         // hands turned over, taking hold in front of the chest
      else h=dp==="near"?add(sh,mul([24,14],ak)):add(sh,mul([17,7],ak));
      addArm(dp==="near"?Lay.nearArm:Lay.farArm,sh,h,p,false,OPEN.has(act));
    });
    const ang=Math.atan2(u[0],-u[1]),hs=pr.head,Hc=P(2.2,Lt+10.6*hs+3);
    Lay.head.head={c:Hc,s:hs,ang,view:"side"};
    Lay.head.neck={pts:[P(-3.2,Lt-3),P(5.2,Lt-3),add(Hc,xf([[5.2,7.5*hs]],[0,0],ang)[0]),add(Hc,xf([[-2.8,7.2*hs]],[0,0],ang)[0])]};
    const ww=pr.waist;
    Lay.torso.torso={
      pts:[P(-4.8,Lt+1.8),P(-10.2,Lt-5),P(-11*ww,Lt-23*tk),P(-9.6*ww,9),P(-13,-11),P(0,-13),P(12.8,-11),P(10*ww,11),P(12.6,Lt-20*tk),P(10.6,Lt-6),P(4.6,Lt+1.2)],
      collar:openCurve([P(3.8,Lt+.6),P(7.6,Lt-6),P(10.4,Lt-15*tk)]),
      lapel:"",
      under:openCurve([P(-13,-10.5),P(0,-12),P(12.8,-10.5)]),
      gather:"",
      band:[P(-10.4*ww,7),P(10.6*ww,7),P(10.6*ww,2.4),P(-10.4*ww,2.4)],
      tails:[[P(9.6*ww,4.6),P(13.6,-13)],[P(9.2*ww,4.6),P(8.2,-14.2)]],knot:null,
      shadeA:P(-12,Lt/2),shadeB:P(12,Lt/2)
    };
    return{k,hands:HANDS,mirror:m.face==="L",layers:["farArm","farLeg","nearLeg","head","torso","nearArm"].map(q=>Lay[q])};
  }
  const back=m.view==="back",sx=s=>(s==="L"?1:-1)*(back?-1:1),st=m.stance;
  const hipY=(st==="front"||st==="back"||st==="tiger"||st==="nieun")?6*k:st==="horse"?10*k:st==="cross"||st==="gyeot"?4*k:st==="crane"?-1*k:-3*k,T=hipY-pr.torso;
  const Lay={arms:mk(0),farLeg:mk(1),nearLeg:mk(0),head:mk(0),torso:mk(0),kick:mk(1)};
  Lay.arms.part="arm";Lay.farLeg.part=Lay.nearLeg.part=Lay.kick.part="leg";
  ["L","R"].forEach(s=>{side=s;
    const x=sx(s),hp=[x*pr.hipW*.95,hipY];let an,kn,nearer=true,sc=1;
    if(st==="ready"){an=[x*11*hw,58*k];kn=add(lerp(hp,an,.5),[x*.6,0])}
    else if(st==="close"){an=[x*4.5*hw,58*k];kn=add(lerp(hp,an,.5),[x*.3,0])}
    else if(st==="horse"){an=[x*24*hw,60*k];kn=add(lerp(hp,an,.5),[x*6,0])}  // juchum seogi: wide, knees pushed out
    else if(st==="tiger"){ // beom seogi: front foot light and close, rear knee bent
      const lead=s===m.lead;nearer=back?!lead:lead;
      if(lead){an=[x*6*hw,(back?55:60)*k];kn=add(lerp(hp,an,.5),[x*2,0]);sc=back?.9:1}
      else{an=[x*10*hw,(back?60:55)*k];kn=add(lerp(hp,an,.5),[x*4,0]);sc=back?1:.9}
    }else if(st==="cross"||st==="gyeot"){ // kkoa seogi after a jump (gyeotdari seogi drawn the same way): rear foot crossed behind the front one
      const lead=s===m.lead;nearer=back?!lead:lead;
      if(lead){an=[x*5*hw,(back?55:60)*k];kn=lerp(hp,an,.5);sc=back?.9:1}
      else{an=[x*-1*hw,(back?60:54)*k];kn=add(lerp(hp,an,.5),[x*2,0]);sc=back?1:.86}
    }
    else if(st==="crane"){ // hakdari seogi: lifted knee turned out, foot resting against the standing knee
      const lead=s===m.lead;nearer=back?lead:!lead;
      if(lead){an=[x*4*hw,58*k];kn=add(lerp(hp,an,.5),[x*.6,0])}
      else{kn=[x*17*hw,hipY+21];an=[x*-2.5*hw,hipY+31];sc=.9}
    }
    else if(st==="walk"){ // ap seogi seen from front/back: both legs straight, lead foot nearer the viewer from the front
      const lead=s===m.lead;nearer=back?!lead:lead;
      if(nearer){an=[x*10.5*hw,62*k];sc=1.06}else{an=[x*9.5*hw,54*k];sc=.9}
      kn=add(lerp(hp,an,.5),[x*.4,0]);
    }else if(st==="back"||st==="nieun"){ // dwit kubi (and the shorter nieunja seogi) from front/back: front leg light and near the centre line, rear knee bent outward
      const lead=s===m.lead;nearer=back?!lead:lead;
      if(lead){an=[x*7*hw,(back?54:61)*k];kn=add(lerp(hp,an,.5),[x*1,0]);sc=back?.9:1.04}
      else{an=[x*12*hw,(back?61:54)*k];kn=add(lerp(hp,an,.5),[x*5,0]);sc=back?1.04:.9}
    }else if(st==="kick"){ // front kick seen from behind: kicking leg raised away from the viewer, foot just clear of the body
      const kicker=s===m.lead;nearer=back?!kicker:kicker;
      if(kicker){kn=back?[x*9*hw,hipY-4]:[x*11*hw,hipY+12];an=back?[x*8*hw,hipY-24]:[x*10*hw,hipY+4];sc=back?.78:1.25}
      else{an=[x*10.5*hw,58*k];kn=add(lerp(hp,an,.5),[x*.4,0])}
    }
    else{
      const lead=s===m.lead;nearer=back?!lead:lead;
      if(nearer){an=[x*14*hw,63*k];kn=lead?[x*13.5*hw,hipY+pr.thigh*.7]:add(lerp(hp,an,.5),[x*.4,0]);sc=1.1}
      else{an=[x*12.5*hw,52*k];kn=lead?[x*12.5*hw,hipY+pr.thigh*.62]:add(lerp(hp,an,.5),[x*.4,0]);sc=.86}
    }
    // seen from behind, the kicking leg is raised in front of the body: draw it over the torso in the far-side tone
    const Lg=(st==="kick"&&back&&s===m.lead)?Lay.kick:(nearer?Lay.nearLeg:Lay.farLeg);
    Lg.legs.push({ch:[hp,kn,an],front:true});
    if(st==="crane"&&s!==m.lead)Lg.feet.push({pts:xf(FOOT_SIDE,an,Math.PI/2,.8*pr.foot,-.8*x*pr.foot)});
    else Lg.feet.push({pts:xf(back?FOOT_HEEL:FOOT_FRONT,add(an,[x*.8,0]),0,sc*x*pr.foot,sc*pr.foot)});
    const act=(m.arms&&m.arms[s])||"chamber",sh=[x*pr.shW,T+8*tk];
    if((act==="punch"||act==="spear")&&back)addArm(Lay.arms,sh,[x*-3,T+20*tk],[x,.2],false,OPEN.has(act));
    else if(act==="chet"&&back)addArm(Lay.arms,sh,[x*7,T+20*tk],[x,.2]);
    else if(act==="lspear"&&!back)addArm(Lay.arms,sh,[x*-2,hipY+1],null,true,true);
    else if(TOWARD[act]&&!back){   // strikes toward the viewer: fist face or knife-hand edge, foreshortened
      const q=TOWARD[act]();addArm(Lay.arms,sh,[x*q[0],T+q[1]*tk],null,true,OPEN.has(act));
    }else{
      let h,p=[x,.15];
      if(act==="chamber")h=[x*(pr.hipW+7),hipY-9*tk];
      else if(act==="low")h=[x*(pr.hipW+15),hipY+4*k];
      else if(act==="inside"){h=[x*-3,T+9*tk];p=[x*.5,1]}      // forearm upright, fist at the centre line
      else if(act==="high"){h=[x*-4,T-24*tk];p=[x,-.4]}        // forearm across, above the forehead
      else if(act==="khigh"){h=[x*-4,T-24*tk];p=[x,-.4]}
      else if(act==="outer"){h=[x*(pr.shW+4),T+6*tk];p=[x*.4,1]}
      else if(act==="sideblk"){h=[x*(pr.shW+4),T+6*tk];p=[x*.4,1]}
      else if(act==="uhigh"){h=[x*(pr.shW+6),T-10*tk];p=[x*.4,1]}
      else if(act==="ulow"){h=[x*(pr.shW+6),T+18*tk];p=[x*.4,1]}
      else if(act==="palmup"){h=[x*-2,T+12*tk];p=[x*.5,1]}
      else if(act==="bfback"){h=[x*(pr.shW+4),T-16*tk];p=[x,.2]}
      else if(act==="xshoulder"){h=[x*-15,T+8*tk];p=[x*.6,.6]}
      else if(act==="twinhigh"||act==="kstwinhigh"){h=[x*-4,T-24*tk];p=[x,-.4]}
      else if(act==="ksout"||act==="ksblock"){h=[x*(pr.shW+2),T+4*tk];p=[x*.4,1]}
      else if(act==="ksguard"){h=[x*-2,T+22*tk];p=[x,.3]}
      else if(act==="neck"){h=[x*-7,T-2*tk];p=[x,.6]}          // knife hand ends at neck height, palm up
      else if(act==="backfist"||act==="bfside"){h=[x*3,T-14*tk];p=[x,.2]}
      else if(act==="hammer")h=[x*(pr.shW+30),T+16*tk];
      else if(act==="elbow"){h=[x*-6,T+4*tk];p=[x,.2]}
      else if(act==="eltarget"||act==="grab"){h=[x*-8,T+6*tk];p=[x,.4]}
      else if(act==="houter"){h=[x*(pr.shW+4),T-14*tk];p=[x*.4,1]}
      else if(act==="twist"){h=[x*-2,T-4*tk];p=[x*.5,1]}
      else if(act==="spread"){h=[x*(pr.shW+12),hipY+12*k];p=[x,.2]}
      else if(act==="palm"){h=[x*-3,T+9*tk];p=[x*.5,1]}
      else if(act==="xlow"){h=[x*-3,hipY+4*k];p=[x,.4]}
      else if(act==="wedge"){h=[x*(pr.shW+6),T+2*tk];p=[x*.4,1]}
      else if(act==="uppercut"){h=[x*-2,T-2*tk];p=[x*.3,1]}
      else if(act==="cover"){h=[x*2,T+18*tk];p=[x,.3]}
      else if(act==="sidepunch")h=[x*(pr.shW+46),T+10*tk];
      else if(act==="ksside"){h=[x*(pr.shW+28),T+6*tk];p=[x*.3,1]}
      else if(act==="kslow"){h=[x*(pr.shW+12),hipY+6*k];p=[x,.2]}
      else if(act==="assist"){h=[x*-2,T+20*tk];p=[x,.3]}
      else if(act==="guard")h=[x*8,T+28*tk];
      else if(act==="tongmil"){h=[x*-1.5,T+15*tk];p=[x,.15]}   // hands meet below the chin, elbows out
      else if(act==="ksstrike"){h=[x*(pr.shW+30),T+2*tk];p=[x*.3,1]}
      else if(act==="ksdown"){h=[x*(pr.shW+6),T+14*tk];p=[x*.4,1]}
      else if(act==="xcheck"){h=[x*-4,T+10*tk];p=[x,.4]}
      else if(act==="kswedge"){h=[x*(pr.shW+6),T+2*tk];p=[x*.4,1]}
      else if(act==="heaven"){h=[x*-2,T-26*tk];p=[x,-.3]}
      else if(act==="kxcheck"){h=[x*-4,T+10*tk];p=[x,.4]}
      else if(act==="arc"||act==="palmjaw"){h=[x*-3,T+5*tk];p=[x,.3]}
      else if(act==="tgrab"){h=[x*-3,T+14*tk];p=[x,.3]}
      else if(act==="lspear"){h=[x*-3,hipY-1];p=[x,.2]}
      else if(act==="kneebreak"){h=[x*-2,hipY+12*k];p=[x,.2]}
      else if(act==="hold"){h=[x*(pr.hipW+8),hipY-16*tk];p=[x,.2]}
      else if(act==="target"){h=[x*(pr.shW+30),T+8*tk];p=[x*.2,1]}
      else if(act==="crosspunch"){h=[x*-(pr.shW+14),T+8*tk];p=[x*.2,1]}
      else if(act==="shoulder"){h=[x*-(pr.shW-5),T+5*tk];p=[x,.6]}
      else if(act==="pressdown"){h=[x*-2,T+30*tk];p=[x,.3]}
      else if(act==="sideelbow"){h=[x*(pr.shW+3),T+11*tk];p=[x,.05]}   // arm folded, elbow driven out to the side
      else if(act==="elbowpush"){h=[x*-(pr.shW+1),T+12*tk];p=[x,.3]}
      else if(act==="hammerlow"){h=[x*-1,hipY-5*k];p=[x,.2]}
      else if(act==="palmlow"){h=[x*-1,hipY-8*k];p=[x,.2]}
      else if(act==="ksin"){h=[x*-3,T+9*tk];p=[x*.5,1]}
      else if(act==="hingepunch"){h=[x*-(pr.shW+4),T+11*tk];p=[x*.3,1]}
      else if(act==="hingetop"){h=[x*-(pr.hipW+6),hipY-18*tk];p=[x,.3]}
      else if(act==="hammerout"){h=[x*(pr.shW+40),T+6*tk];p=[x*.2,1]}
      else if(act==="kspread"){h=[x*(pr.shW+12),hipY+12*k];p=[x,.2]}
      else if(act==="gyeopson"){h=[x*-1.5,hipY+3];p=[x,.2]}       // gyeopson junbi: open hands overlapped in front of the lower belly
      else if(act==="upelbow"){h=[x*-6,T+4*tk];p=[x,.2]}
      else if(act==="sidebf"){h=[x*(pr.shW+26),T-6*tk];p=[x,-.3]}   // back-fist out to the side at head height
      else if(act==="crossbf"){h=[x*-(pr.shW+6),T-6*tk];p=[x,.3]}   // back-fist across the body to the other side
      else if(act==="bull"){h=[x*11,T-19*tk];p=[x,.5]}                // hwangso makki: fists above the forehead, elbows out
      else if(act==="passist"){h=[x*-(pr.shW-2),T+8*tk];p=[x,.4]}   // open palm at the other arm's wrist
      else if(act==="rockhi"){h=[x*5,T-20*tk];p=[x,.2]}
      else if(act==="rocklo"){h=[x*-2,T+2*tk];p=[x,.4]}
      else if(act==="rwedge"){h=[x*(pr.shW+6),T+2*tk];p=[x*.4,1]}
      else if(act==="lift"){h=[x*-1,T+14*tk];p=[x,.6]}
      else if(act==="kxlow"){h=[x*-3,hipY+4*k];p=[x,.4]}
      else if(act==="htarget"){h=[x*(pr.shW+26),T+3*tk];p=[x*.2,1]}  // target hand out to the side, kept below the face
      else if(act==="hammerin"){h=[x*-(pr.shW+17),T+4*tk];p=[x*.2,1]}
      else if(act==="lowside"){h=[x*(pr.shW+24),hipY-2*k];p=[x,.1]}   // naeryeo yeop makki: forearm swept down and out to the side
      else if(act==="wing"){h=[x*(pr.shW+22),T+2*tk];p=[x*.2,1]}        // nalgae pyeogi: palms pushed out to the sides at shoulder height
      else if(act==="khopen"){h=[x*(pr.shW+9),T-15*tk];p=[x*.4,1]}      // knife hands spread above the shoulders
      else if(act==="twistm"){h=[x*-2,T+5*tk];p=[x*.5,1]}
      else if(act==="wesc"){h=[x*(pr.shW+4),T+16*tk];p=[x,.3]}
      else if(act==="swing"||act==="swingo"||act==="ohouter"){h=[x*(pr.shW+4),T-14*tk];p=[x*.4,1]}
      else if(act==="pushlo"){h=[x*-1,hipY-7*k];p=[x,.3]}
      else if(act==="pushhi"){h=[x*-3,T+7*tk];p=[x,.3]}            // drawn at the chest so it never crosses the face
      else if(act==="bamup"){h=[x*-3,T+7*tk];p=[x*.3,1]}           // double knuckle uppercut, kept below the face
      else if(act==="hammerin2"){h=[x*(pr.shW-3),T+11*tk];p=[x*.3,1]}  // fists level with the edges of the body
      else if(act==="xhigh"){h=[x*-3,T-23*tk];p=[x,-.3]}            // wrists crossed above the forehead
      else if(act==="grabtw"){h=[x*-2,T+8*tk];p=[x,.3]}
      else h=[x*6.5,hipY-12*tk];                                 // junbi
      addArm(Lay.arms,sh,h,p,false,OPEN.has(act));
    }
  });
  const hs=pr.head,Hc=[0,T-10.4*hs-2.6];
  Lay.head.head={c:Hc,s:hs,ang:0,view:back?"back":"front"};
  Lay.head.neck={pts:[[-4.3*hs,Hc[1]+6*hs],[4.3*hs,Hc[1]+6*hs],[5.4,T+2],[-5.4,T+2]]};
  const ww=pr.waist;
  Lay.torso.torso={
    pts:[[-5.6,T-.6],[-13*sw,T+1.6],[-19.6*sw,T+4.8],[-21*sw,T+9],[-18.6*sw,T+24*tk],[-14.6*hw*ww,hipY-8],[-16.8*hw,hipY+12],[0,hipY+13.4],[16.8*hw,hipY+12],[14.6*hw*ww,hipY-8],[18.6*sw,T+24*tk],[21*sw,T+9],[19.6*sw,T+4.8],[13*sw,T+1.6],[5.6,T-.6]],
    collar:back?openCurve([[-6.5,T+.4],[0,T+3.2],[6.5,T+.4]]):openCurve([[-6,T-.2],[-2,T+9*tk],[1.4,T+20*tk]])+openCurve([[6,T-.2],[2.4,T+8*tk],[-1.4,T+15*tk]]),
    lapel:back?openCurve([[0,T+5],[0,hipY-8]]):openCurve([[1.4,T+20*tk],[3.6,T+34*tk],[5.6*hw,hipY-8]]),
    under:back?"":ln([5.6*hw,hipY-1],[6.2*hw,hipY+12.8]),
    gather:openCurve([[-8*hw,hipY-.2],[-9*hw,hipY+5]])+openCurve([[8*hw,hipY-.2],[9*hw,hipY+5]]),
    band:[[-15*hw*ww,hipY-6.8],[15*hw*ww,hipY-6.8],[15.1*hw*ww,hipY-2],[-15.1*hw*ww,hipY-2]],
    tails:back?[]:[[[0,hipY-3],[-4.6,hipY+14]],[[0,hipY-3],[4.6,hipY+14]]],
    knot:back?null:[[-3.6,hipY-8.6],[3.6,hipY-8.6],[3.6,hipY+.2],[-3.6,hipY+.2]],
    shadeA:[-20,T+20],shadeB:[20,T+20]
  };
  return{k,hands:HANDS,mirror:false,layers:back?[Lay.arms,Lay.farLeg,Lay.nearLeg,Lay.head,Lay.torso,Lay.kick]:[Lay.farLeg,Lay.nearLeg,Lay.head,Lay.torso,Lay.arms,Lay.kick]};
}

/* ---------- head shapes (local units, x forward / y down) ---------- */
const HEAD_SIDE=[[-8.6,-1],[-7.6,-7.6],[-3,-11],[3,-10.8],[7.2,-7.4],[8.1,-3.4],[8.9,-1.2],[9.6,.4],[8.4,1.5],[8.6,3.4],[8.1,5.1],[7.4,7.3],[4.8,9.3],[.6,9],[-4.6,6.4],[-7.6,3.6]];
const HEAD_FRONT=[[0,-11],[5.8,-9.6],[8,-4.4],[7.9,1],[6.6,6],[3.6,9.2],[0,10.2],[-3.6,9.2],[-6.6,6],[-7.9,1],[-8,-4.4],[-5.8,-9.6]];
const HAIR={
  short:{side:[[6.6,-7.6],[2.5,-11.5],[-3.8,-11.4],[-8.8,-6],[-9.2,0],[-8,4.2],[-6.2,4.6],[-5.4,.2],[-3.4,-3.6],[.6,-5.8],[5,-6]],
         front:[[-8.3,-3],[-7,-9.2],[0,-11.8],[7,-9.2],[8.3,-3],[7.4,-3.6],[5.2,-7.2],[0,-7.8],[-5.2,-7.2],[-7.4,-3.6]]},
  part:{side:[[7.4,-6.6],[3,-11.8],[-3.8,-11.9],[-9,-6.2],[-9.4,.6],[-8,4.8],[-6,5],[-5.4,0],[-3,-3.8],[1.6,-5.2],[6.4,-4.4]],
         front:[[-8.5,-2.4],[-7.3,-9.5],[-1,-12.1],[7.2,-9.8],[8.5,-2.6],[7.4,-3.8],[4.6,-7],[-2.4,-7.4],[-4.6,-5.6],[-7.5,-3.4]]},
  crop:{side:[[6,-8.2],[2.4,-11.2],[-3.6,-11.1],[-8.4,-6],[-8.8,-.6],[-7.6,2.8],[-6.2,3],[-5.4,-.8],[-3,-4.4],[.6,-6.6],[4.6,-6.9]],
         front:[[-8.1,-4],[-6.8,-9.1],[0,-11.4],[6.8,-9.1],[8.1,-4],[7.2,-4.6],[5,-7.8],[0,-8.4],[-5,-7.8],[-7.2,-4.6]]},
  bun:{side:[[7,-7],[2.6,-11.7],[-4,-11.5],[-8.9,-6],[-9.3,0],[-8,4.4],[-6,4.6],[-5.3,0],[-3.2,-4],[1.4,-6],[6,-5.6]],
         front:[[-8.4,-2.4],[-7.1,-9.4],[0,-11.9],[7.1,-9.4],[8.4,-2.4],[7.5,-3.2],[6,-6.8],[0,-8.4],[-6,-6.8],[-7.5,-3.2]],
         bun:{side:[-8.6,-8.4,4.6],front:[0,-12.6,4.4],back:[0,-7.4,5]}}
};

/* ---------- renderer ---------- */
// opt.only: "arm" draws just the arms (ghost arms); "upper" leaves out the legs (arm-only thumbnails).
// opt.fadeLegs: legs drawn light (same stance as the previous count).
function draw(sk,D,opt={}){
  const bc=BELTS[belt],O=D.ink,pr=D.pr;
  let defs="";
  const grad=(A,B,c1,c2)=>{const id="g"+(++gid);defs+=`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f(A[0])}" y1="${f(A[1])}" x2="${f(B[0])}" y2="${f(B[1])}"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;return`url(#${id})`};
  const out=sk.layers.filter(L=>!opt.only||(opt.only==="arm"?L.part==="arm":L.part!=="leg")).map(L=>{
    const gi=L.far?D.giFar:D.gi,skin=L.far?D.skinFar:D.skin,hair=D.hair;
    const shapes=[];let det="";
    L.legs.forEach(l=>{
      const W=pr.legW.map((w,i)=>w*(l.front?1.08:1)+(i===TS.length-1?pr.flare:0));
      const c=contour(l.ch,W,true);shapes.push({d:spline(c.pts),c});
      const e=c.mid[TS.length-1],a=add(e.p,mul(e.d,-.6));det+=ln(add(a,mul(e.n,e.w*.96)),add(a,mul(e.n,-e.w*.96)));
      if(D.folds){const kk=c.mid[4];det+=openCurve([add(kk.p,mul(kk.n,-kk.w*.2)),add(add(kk.p,mul(kk.d,3)),mul(kk.n,-kk.w*.65))]);
        const sh=c.mid[6];det+=ln(add(sh.p,mul(sh.n,sh.w*.3)),add(c.mid[7].p,mul(c.mid[7].n,c.mid[7].w*.35)))}
    });
    L.arms.forEach(a=>{
      const W=pr.armW.map((w,i)=>w*(a.front?1.05:1)+(i===TS.length-1?pr.flare*.8:0));
      const c=contour(a.ch,W,true);shapes.push({d:spline(c.pts),c});
      if(!a.front){const e=c.mid[TS.length-1];det+=ln(add(e.p,mul(e.n,e.w*.96)),add(e.p,mul(e.n,-e.w*.96)))}
      if(D.folds&&!a.front){const el=c.mid[4];det+=openCurve([add(el.p,mul(el.n,el.w*.15)),add(add(el.p,mul(el.d,-3.2)),mul(el.n,el.w*.75))])+openCurve([add(c.mid[6].p,mul(c.mid[6].n,-c.mid[6].w*.7)),add(c.mid[7].p,mul(c.mid[7].n,-c.mid[7].w*.1))])}
    });
    if(L.torso){shapes.push({d:spline(L.torso.pts,1.1),torso:true});det+=L.torso.lapel+L.torso.under+(D.folds?L.torso.gather:"")}
    let g="";
    if(shapes.length){
      const all=shapes.map(s=>s.d).join("");
      g+=`<path d="${all}" fill="none" stroke="${O}" stroke-width="${D.ow*2}" stroke-linejoin="round"/>`;
      shapes.forEach(s=>{
        let fill=gi;
        if(D.shade){
          if(s.c){const m=s.c.mid[4];fill=grad(add(m.p,mul(m.n,m.w)),add(m.p,mul(m.n,-m.w)),gi,L.far?D.shadeFar:D.shadeCol)}
          else fill=grad(L.torso.shadeA,L.torso.shadeB,gi,D.shadeCol);
        }
        g+=`<path d="${s.d}" fill="${fill}"/>`;
      });
      if(det)g+=`<path d="${det}" fill="none" stroke="${O}" stroke-width="${D.dw}" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    const skinPath=d=>g+=`<path d="${d}" fill="${skin}" stroke="${O}" stroke-width="${D.sw}" stroke-linejoin="round"/>`;
    L.feet.forEach(ft=>skinPath(spline(ft.pts)));
    L.fists.forEach(q=>{
      if(q.front&&q.flat){skinPath(spline(xf(KNIFE_FACE,q.c,0,1.05,1.05)))}
      else if(q.front){skinPath(spline(xf(FIST_FACE,q.c,0,1.05,1.05)));g+=`<path d="${[-2.7,0,2.7].map(x=>ln([q.c[0]+x,q.c[1]-4],[q.c[0]+x,q.c[1]-.6])).join("")}" stroke="${O}" stroke-width="${D.dw}" stroke-linecap="round"/>`}
      else if(q.flat){const ang=Math.atan2(q.d[1],q.d[0]);skinPath(spline(xf(HAND_FLAT,q.w,ang,pr.fist,pr.fist)));g+=`<path d="${openCurve(xf([[4,1.4],[8.6,1.6],[12,1.1]],q.w,ang,pr.fist,pr.fist))}" fill="none" stroke="${O}" stroke-width="${D.dw}" stroke-linecap="round"/>`}
      else{const ang=Math.atan2(q.d[1],q.d[0]);skinPath(spline(xf(FIST,q.w,ang,pr.fist,pr.fist)));g+=`<path d="${openCurve(xf([[3.2,1.4],[6,1.9],[8.4,1.6]],q.w,ang,pr.fist,pr.fist))}" fill="none" stroke="${O}" stroke-width="${D.dw}" stroke-linecap="round"/>`}
    });
    if(L.neck)skinPath(spline(L.neck.pts,1.4));
    if(L.head){
      const h=L.head,Hd=HAIR[pr.hair],bun=Hd.bun;
      const loc=P=>xf(P,h.c,h.ang,h.s,h.s);
      const hairPath=d=>g+=`<path d="${d}" fill="${hair}" stroke="${O}" stroke-width="${D.sw}" stroke-linejoin="round"/>`;
      if(bun&&h.view!=="back"){const b=bun[h.view];hairPath(spline(ellPts(loc([[b[0],b[1]]])[0],b[2]*h.s,b[2]*h.s*.9)))}
      if(h.view==="side"){
        skinPath(spline(loc(HEAD_SIDE)));
        hairPath(spline(loc(Hd.side)));
        skinPath(spline(ellPts(loc([[-2.2,.6]])[0],1.9*h.s,2.9*h.s,h.ang)));
      }else if(h.view==="front"){
        [-1,1].forEach(s=>skinPath(spline(ellPts(loc([[s*7.8,.6]])[0],1.7*h.s,2.8*h.s))));
        skinPath(spline(loc(HEAD_FRONT)));
        hairPath(spline(loc(Hd.front)));
      }else{
        [-1,1].forEach(s=>skinPath(spline(ellPts(loc([[s*7.8,.6]])[0],1.7*h.s,2.8*h.s))));
        hairPath(spline(loc(HEAD_FRONT.map(([x,y])=>[x*1.02,y<6?y*1.02:y*.86]))));
        if(bun){const b=bun.back;hairPath(spline(ellPts(loc([[b[0],b[1]]])[0],b[2]*h.s,b[2]*h.s*.92)))}
      }
    }
    if(L.torso){
      const t=L.torso;
      g+=`<path d="${t.collar}" fill="none" stroke="${D.collarCol||O}" stroke-width="${D.collar}" stroke-linecap="round" stroke-linejoin="round"/>`;
      let b=spline(t.band,2);t.tails.forEach(([a,c])=>{const d=norm(sub(c,a)),n=[-d[1],d[0]];b+=spline([add(a,mul(n,1.5)),add(c,mul(n,1.4)),add(c,mul(n,-1.4)),add(a,mul(n,-1.5))],3)});
      if(t.knot)b+=spline(t.knot,2);
      g+=`<path d="${b}" fill="${bc}" stroke="${O}" stroke-width="${D.dw}" stroke-linejoin="round"/>`;
    }
    return opt.fadeLegs&&L.part==="leg"&&g?`<g opacity=".3">${g}</g>`:g;
  }).join("");
  return{defs,out};
}


/* ---------- figure: Textbook line A1 "Natural" ---------- */
const LEG=[9.8,9.5,8.7,7.7,7.4,7.3,7,7.2,7.9],ARM=[6.6,6.3,5.9,5.4,5.1,5,4.9,5.1,5.8];
const PR={thigh:33,shin:32,upper:24,fore:23,torso:55,head:.95,shW:18.5,hipW:9,waist:1,legW:LEG,armW:ARM,flare:.6,fist:.95,foot:1,hair:"short"};
const STY={ink:"#1b2030",gi:"#fdfdfb",giFar:"#dfe3ea",skin:"#ecd0b6",skinFar:"#cfb39b",hair:"#2a2f3a",ow:1.45,dw:1,sw:1.6,collar:3.2,pr:PR};
/* opt (same-stance treatments, issue #4):
     fade   legs drawn light: the stance is carried over from the previous count
     from   the previous move: a dashed arc from where each changed hand was to where it ends
     ghosts earlier counts on the same stance, drawn as light arms only
     badges [{m,label,on}]: count numbers at the hand that acts in each count
     crop   upper body only, cropped (arm-only thumbnail) */
const actHand=m=>m.hand&&m.hand.length===1?m.hand:(["R","L"].find(s=>m.arms&&m.arms[s]&&m.arms[s]!=="chamber")||"R");
function motionArc(p,q){
  const d=dist(p,q);if(d<4)return"";
  const mid=lerp(p,q,.5),n=norm([-(q[1]-p[1]),q[0]-p[0]]),c0=[0,-28];
  const c=add(mid,mul(n,(dist(add(mid,n),c0)>dist(sub(mid,n),c0)?1:-1)*Math.min(d*.35,14)));
  const t=norm(sub(q,c)),a=sub(q,mul(t,1.2)),w=[-t[1],t[0]];
  return`<path d="M${f(p[0])} ${f(p[1])}Q${f(c[0])} ${f(c[1])} ${f(a[0])} ${f(a[1])}" fill="none" stroke="var(--fire)" stroke-width="1.5" stroke-dasharray="3 2.2" stroke-linecap="round"/>`+
    `<path d="M${f(q[0]+t[0]*1.5)} ${f(q[1]+t[1]*1.5)}L${f(a[0]-t[0]*3+w[0]*3)} ${f(a[1]-t[1]*3+w[1]*3)}L${f(a[0]-t[0]*3-w[0]*3)} ${f(a[1]-t[1]*3-w[1]*3)}Z" fill="var(--fire)"/>`;
}
/* Per-move images (#7): when the page defines FIGIMG (build_form.py --images, from design/moves/<form>/),
   a count with an image is drawn from it instead of the vector figure, on the same ground line and scale
   (142 units = standing height; r = the image's share of it). Ghost arms and motion arcs need the vector
   skeleton, so they are left out on image figures. */
function figImage(m,opt){
  const I=FIGIMG[m.id],h=142*I.r,w=I.w/I.h*h;
  const img=`<image href="${I.src}" x="${f(-w/2)}" y="${f(65-h)}" width="${f(w)}" height="${f(h)}" preserveAspectRatio="none"${opt.fade?' opacity=".5"':""}/>`;
  return`<svg class="body${opt.crop?" crop":""}" viewBox="${opt.crop?"-62 -90 124 100":"-62 -90 124 160"}" role="img" aria-label="${T[m.tech][2]}">`+
    (opt.crop?"":`<ellipse class="glow" cx="0" cy="64.5" rx="50" ry="5.5" fill="none" stroke="var(--fire)" stroke-width="2"/>`+
    `<ellipse cx="0" cy="64" rx="40" ry="4" fill="var(--ink)" opacity=".09"/>`)+img+`</svg>`;
}
function figure(m,opt={}){
  if(typeof FIGIMG!=="undefined"&&FIGIMG[m.id])return figImage(m,opt);
  const sk=skel(m,PR),{out}=draw(sk,STY,{fadeLegs:opt.fade,only:opt.crop?"upper":null});
  let under="",over="",marks="";
  if(opt.from){const pk=skel(opt.from,PR);
    const s=actHand(m),a=(opt.from.arms||{})[s]||"chamber",b=(m.arms||{})[s]||"chamber";   // the acting hand only: two arcs read as noise
    if(a!==b&&pk.hands[s]&&sk.hands[s])over+=motionArc(pk.hands[s],sk.hands[s])}
  (opt.ghosts||[]).forEach(g=>{under+=`<g opacity=".32">${draw(skel(g,PR),STY,{only:"arm"}).out}</g>`});
  const placed=[];
  (opt.badges||[]).forEach(b=>{const h=skel(b.m,PR).hands[actHand(b.m)];if(!h)return;
    let x=sk.mirror?-h[0]:h[0],y=h[1]-9;const w=b.label.length*3.6+5;
    while(placed.some(([px,py])=>Math.abs(px-x)<w&&Math.abs(py-y)<10))y-=10.5;   // stack badges that would overlap
    placed.push([x,y]);
    marks+=`<g class="badge${b.on?" on":""}"><rect x="${f(x-w/2)}" y="${f(y-4.6)}" width="${f(w)}" height="9.2" rx="4.6" fill="${b.on?"var(--fire)":"var(--surface)"}" stroke="var(--fire)" stroke-width="1"/>`+
      `<text x="${f(x)}" y="${f(y+2.1)}" text-anchor="middle" font-size="6.2" font-family="IBM Plex Mono,monospace" fill="${b.on?"#fff":"var(--fire)"}">${b.label}</text></g>`});
  const inner=under+out+over;
  return`<svg class="body${opt.crop?" crop":""}" viewBox="${opt.crop?"-62 -90 124 100":"-62 -90 124 160"}" role="img" aria-label="${T[m.tech][2]}">`+
    (opt.crop?"":`<ellipse class="glow" cx="0" cy="64.5" rx="50" ry="5.5" fill="none" stroke="var(--fire)" stroke-width="2"/>`+
    `<ellipse cx="0" cy="64" rx="40" ry="4" fill="var(--ink)" opacity=".09"/>`)+
    (sk.mirror?`<g transform="scale(-1,1)">${inner}</g>`:inner)+marks+`</svg>`;
}

/* ---------- stance footprints (top view, na = up) ----------
   Ap seogi: one natural step, feet nearly in line.
   Ap kubi: about 1½ steps long and one fist wide, rear foot turned out. */
const FT=[[0,-7.4],[3,-5.6],[3.5,1.5],[2.4,6.3],[0,7.4],[-2.4,6.3],[-3.5,1.5],[-3,-5.6]];
function feet(m){
  if(m.stance==="ogeum"||m.stance==="oneleg")m={...m,stance:"crane"};
  if(m.stance==="sasun")m={...m,stance:"horse"};
  if(m.stance==="fixed"||m.stance==="vertical")m={...m,stance:"back"};
  if(m.stance==="lowst")m={...m,stance:"front"};
  const rot={na:0,ga:180,na4:0,na5:0,ga4:180,ga5:180,gada2:135,nada2:45,gara2:-135,nara2:-45,da1:90,da2:90,da3:90,ra1:-90,ra2:-90,ra3:-90,gada:135,nada:45,gara:-135,nara:-45}[m.dir]*Math.PI/180;
  const sgn=s=>s==="L"?-1:1,other=s=>s==="L"?"R":"L";
  const foot=(x,y,a,on)=>`<path d="${spline(xf(FT,[x,y],a))}" fill="${on?"var(--fire)":"var(--muted)"}"/>`;
  let s="";
  if(m.stance==="ready")s=foot(-6.5,1,0,0)+foot(6.5,1,0,0);
  else if(m.stance==="walk"){const l=sgn(m.lead),o=sgn(other(m.lead));
    s=foot(l*2.6,-6,0,1)+foot(o*2.6,6.5,o*.5,0)+`<path d="M-11 -6H11M-11 6.5H11" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/>`;}
  else if(m.stance==="front"){const l=sgn(m.lead),o=sgn(other(m.lead));
    s=`<path d="M${l*7} -12V12M${o*7} -12V12" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/>`+foot(l*7,-11,0,1)+foot(o*7,11,o*.5,0);}
  else if(m.stance==="tiger"){const l=sgn(m.lead),o=sgn(other(m.lead));  // beom seogi: short, front foot on the ball
    s=foot(l*1.5,-6,0,1)+foot(o*3,6,o*.6,0);}
  else if(m.stance==="horse")s=foot(-11,1,0,0)+foot(11,1,0,0)+`<path d="M-11 -9V11M11 -9V11" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/>`;
  else if(m.stance==="close")s=foot(-3.5,1,0,0)+foot(3.5,1,0,0);
  else if(m.stance==="crane"){const l=sgn(m.lead),o=sgn(other(m.lead));  // hakdari seogi: one foot down, the other lifted to the knee
    s=foot(l*3,1,0,1)+`<circle cx="${o*5}" cy="1" r="4.6" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="2 1.6"/>`;}
  else if(m.stance==="cross"){const l=sgn(m.lead),o=sgn(other(m.lead));
    s=foot(l*1.5,-3,0,1)+foot(o*-2,7,o*.4,0);}
  else if(m.stance==="gyeot"){const l=sgn(m.lead),o=sgn(other(m.lead));   // gyeotdari seogi: rear foot close behind and beside the front heel
    s=foot(l*2,-4,0,1)+foot(o*2.5,6,o*.35,0);}
  else if(m.stance==="back"){const l=sgn(m.lead),o=sgn(other(m.lead));   // dwit kubi: an L shape, rear foot turned 90° out
    s=`<path d="M0 -14V13" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 2"/>`+foot(0,-8,0,1)+foot(o*3,9,o*Math.PI/2,0);}
  else if(m.stance==="nieun"){const o=sgn(other(m.lead));   // nieunja seogi: a short L, heels about one foot apart
    s=foot(0,-4,0,1)+foot(o*3,6,o*Math.PI/2,0);}
  else{const l=sgn(m.lead),o=sgn(other(m.lead));
    s=foot(o*4,7,0,0)+`<path d="M${l*4} 9V-12M${l*4-3.8} -7.5L${l*4} -12.5L${l*4+3.8} -7.5" stroke="var(--fire)" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;}
  return`<svg class="fp" viewBox="-21 -21 42 42" aria-hidden="true"><circle r="20" fill="var(--surface)" stroke="var(--line)"/><g transform="rotate(${f(rot*180/Math.PI)})">${s}<path d="M0 -20 l-3.2 4.4 h6.4z" fill="var(--heaven)"/></g></svg>`;
}

const sideWord=s=>s==="L"?"Left":"Right";
/* chip names per stance. ITF forms (FORM.family "itf") swap in the ITF names, and name the L-stance
   (niunja sogi) by the rear foot as the ITF does: "R · Niunja sogi" = right foot back, left foot forward. */
const CHIPN={ready:"Naranhi",kick:"Ap chagi",skick:"Yeop chagi",rkick:"Dollyeo chagi",knee:"Mureup",tiger:"Beom seogi",
  horse:"Juchum seogi",cross:"Kkoa seogi",gyeot:"Gyeotdari seogi",close:"Moa seogi",crane:"Hakdari",ogeum:"Ogeum seogi",fixed:"Gojung sogi",lowst:"Nachuo sogi",vertical:"Soojik sogi",oneleg:"Waebal sogi",sasun:"Sasun sogi",
  back:"Dwit kubi",nieun:"Nieunja seogi",walk:"Ap seogi",front:"Ap kubi"};
const CHIPCLS={ready:"ready",close:"ready",kick:"kick",skick:"kick",rkick:"kick",knee:"kick",tiger:"tiger",horse:"horse",
  crane:"crane",ogeum:"crane",oneleg:"crane",sasun:"horse",back:"back",nieun:"back",fixed:"back",vertical:"back",lowst:"front",walk:"walk",front:"front"};
let ITFNAMES=false;
function itfNames(){ITFNAMES=true;Object.assign(CHIPN,{ready:"Narani",front:"Gunnun sogi",back:"Niunja sogi",horse:"Annun sogi",kick:"Apcha busigi",skick:"Yopcha jirugi",crane:"Guburyo sogi",close:"Moa sogi",cross:"Kyocha sogi",tiger:"Dwitbal sogi"})}
const flipLR=s=>s==="L"?"R":"L";
const chipSide=m=>ITFNAMES&&(m.stance==="back"||m.stance==="tiger"||m.stance==="vertical")?flipLR(m.lead):m.lead;
function chip(m){
  const cls=CHIPCLS[m.stance]||"",nm=CHIPN[m.stance];
  if(["ready","horse","close"].includes(m.stance))return`<span class="chip ${cls}">${nm}</span>`;
  return`<span class="chip ${cls}">${chipSide(m)} · ${nm}</span>`;
}
function stanceLabel(m){
  if(m.stance==="ready")return"parallel";
  if(["kick","skick","rkick","knee"].includes(m.stance))return sideWord(m.lead)+" kick";
  if(m.stance==="horse"||m.stance==="close")return m.stance;
  if(ITFNAMES&&m.stance==="front")return sideWord(m.lead)+" walking";
  if(ITFNAMES&&m.stance==="back")return sideWord(flipLR(m.lead))+" L";
  if(ITFNAMES&&m.stance==="crane")return sideWord(m.lead)+" bending";
  if(ITFNAMES&&m.stance==="tiger")return sideWord(flipLR(m.lead))+" rear foot";
  if(m.stance==="vertical")return sideWord(flipLR(m.lead))+" vertical";
  if(m.stance==="oneleg")return sideWord(m.lead)+" one-leg";
  if(m.stance==="sasun")return sideWord(m.lead)+" diagonal";
  return sideWord(m.lead)+({walk:" walking",front:" front",back:" back",tiger:" tiger",cross:" cross",crane:" crane",nieun:" ㄴ-shape",gyeot:" assisting",ogeum:" reverse crane",fixed:" fixed",lowst:" low"})[m.stance];
}


/* Floor simulator (issue #3): where both feet are after every count, worked out from the move data.

   World frame, seen from above with na at the top of the page: x toward da (right), y toward ga (down).
   Units are foot lengths. You start in naranhi seogi at the origin facing ga.

   For each count the stance (with its lead foot) is placed against one planted foot:
   - the instruction names the foot that moves ("step back with the right foot", "draw the left foot"),
     so the other foot is planted; otherwise the planted foot is the one that keeps the step shortest,
     preferring to move the lead foot;
   - kicks leave the standing foot planted and put the kicking foot in the air, ahead;
   - "feet in place", "without stepping" and carried stances move nothing; "pivot in place" turns both
     feet about the centre; "jump" and "travelling toward …" move both feet;
   - a move's optional `step` field overrides all of this: {"plant":"L"|"R"|"both"|"none", "move":[forward,right]
     (both feet shift by this, in foot lengths relative to the facing; implies plant "none"), "horse":"along"
     (horse stance straddling the line of travel instead of across it)}.
   Returns one entry per move: {feet:{L,R} (each {p:[x,y], a:angle, air}), prev, moved:[sides], how, pivot}.
   Usable in the browser (inlined) and in Node (module.exports) for the checks in tools/check/footwork.py. */
const FW=(()=>{
const DIRV={na:[0,-1],ga:[0,1],na4:[0,-1],na5:[0,-1],ga4:[0,1],ga5:[0,1],gada2:[Math.SQRT1_2,Math.SQRT1_2],nada2:[Math.SQRT1_2,-Math.SQRT1_2],gara2:[-Math.SQRT1_2,Math.SQRT1_2],nara2:[-Math.SQRT1_2,-Math.SQRT1_2],da1:[1,0],da2:[1,0],da3:[1,0],ra1:[-1,0],ra2:[-1,0],ra3:[-1,0],
  gada:[Math.SQRT1_2,Math.SQRT1_2],nada:[Math.SQRT1_2,-Math.SQRT1_2],gara:[-Math.SQRT1_2,Math.SQRT1_2],nara:[-Math.SQRT1_2,-Math.SQRT1_2]};   // diagonals (Hansu)
// stance shapes: lead foot relative to the other foot, in the body frame [forward, toward the lead foot's side]
const SHAPE={ready:[0,.8],close:[0,.42],walk:[1.6,.42],front:[2.7,.85],back:[2.1,0],nieun:[1.1,0],gyeot:[.6,.15],tiger:[1.1,.3],
  horse:[0,2.4],cross:[.6,-.2],crane:[0,.32]};
// how far the rear foot turns out (degrees) and which way: outward = away from the lead foot's side
const TURN={walk:15,front:30,back:90,nieun:90,tiger:30,cross:20,gyeot:20};
const KICK=new Set(["kick","skick","rkick","knee"]);
const other=s=>s==="L"?"R":"L";
const ang=v=>Math.atan2(v[1],v[0]);
const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,k)=>[a[0]*k,a[1]*k];
const len=a=>Math.hypot(a[0],a[1]);
// the person's right, for a facing vector in this frame (x right, y down): facing ga [0,1] -> right is ra [-1,0]
const rightOf=f=>[-f[1],f[0]];

function said(m){
  const d=(m.desc||"").toLowerCase();
  const mv=d.match(/\b(?:step|stepping|steps|slide|sliding|draw|drawing|bring|bringing|move|moving|cross|crossing|set|setting|pull|pulling|stamp|stamping|lift|lifting)\b[^.;:]*?\b(left|right) foot/);
  const pv=d.match(/pivot(?:ing)? on the (left|right) foot|on the (left|right) foot/);
  return{
    moving:mv?(mv[1]==="left"?"L":"R"):null,
    planted:pv?((pv[1]||pv[2])==="left"?"L":"R"):null,
    still:/feet in place|without stepping|^hold|holding the stance/.test(d),
    pivotInPlace:/pivot(?:ing)? in place/.test(d),
    jump:/\bjump/.test(d),
    landThen:/\bland(?:s|ing)?\b[^.]*?\bthen\b/.test(d),
    travel:(d.match(/travell?ing toward (na|ga|da|ra)/)||[])[1]
  };
}

// both feet for stance m with foot `plant` fixed at position P (its angle is recomputed)
function place(m,plant,P,face){
  const st=m.stance,lead=m.lead||"R",right=rightOf(face);
  const side=s=>s==="L"?mul(right,-1):right;           // unit vector toward that foot's side of the body
  const sh=SHAPE[st]||SHAPE.ready;
  let rel;   // position of the lead foot relative to the other foot
  const along=st==="horse"&&m.step&&m.step.horse==="along";   // horse stance straddling the line of travel
  if(along){const Pos={},A={},mv=other(plant);Pos[plant]=P;Pos[mv]=add(P,mul(face,sh[1]));
    A.L=A.R=ang(face)+Math.PI/2;return{L:{p:Pos.L,a:A.L},R:{p:Pos.R,a:A.R}}}
  if(st==="ready"||st==="close"||st==="horse")rel=mul(right,sh[1]);           // side by side: R is to the right
  else rel=add(mul(face,sh[0]),mul(side(lead),sh[1]));
  const sym=st==="ready"||st==="close"||st==="horse";
  const A={},Pos={};
  if(sym){Pos[plant]=P;Pos[other(plant)]=plant==="L"?add(P,rel):sub(P,rel)}
  else if(plant===lead){Pos[lead]=P;Pos[other(lead)]=sub(P,rel)}
  else{Pos[other(lead)]=P;Pos[lead]=add(P,rel)}
  const a0=ang(face);
  ["L","R"].forEach(s=>{
    let a=a0;
    if(!sym&&s!==lead&&TURN[st]){const out=s==="L"?-1:1;a=a0+out*TURN[st]*Math.PI/180}  // rear foot turned out
    A[s]=a;
  });
  return{L:{p:Pos.L,a:A.L},R:{p:Pos.R,a:A.R}};
}

function simulate(M){
  const out=[];let cur=null,air=null;
  M.forEach((m,i)=>{
    if(m.stance==="ogeum"||m.stance==="oneleg")m={...m,stance:"crane"};
    if(m.stance==="sasun")m={...m,stance:"horse"};   // ITF diagonal stance: a sitting stance with one foot a little forward   // ogeum seogi stands like crane stance
    if(m.stance==="fixed"||m.stance==="vertical")m={...m,stance:"back"};    // ITF gojung sogi (fixed stance): an L-stance with the weight even
    if(m.stance==="lowst")m={...m,stance:"front"};   // ITF nachuo sogi (low stance): a long walking stance
    const face=DIRV[m.dir],S=said(m),st=m.stance,step=m.step||{};
    let feet,moved=[],how="";
    if(i===0||!cur){
      feet=place({stance:st==="ready"||st==="close"?st:"ready",lead:"R"},"L",[.4,0],face);
      feet.L.p=[.4,0];feet.R.p=[-.4,0];     // facing ga: left foot toward da (+x)
      cur=feet;out.push({feet,prev:null,moved,how:"start"});return;
    }
    const prev={L:{...cur.L},R:{...cur.R}};
    const centre=mul(add(prev.L.p,prev.R.p),.5);
    if(KICK.has(st)){
      // standing foot stays (turning to the kick); the kicking foot is in the air, ahead
      const k=m.lead||"R",s=other(k),right=rightOf(face);
      feet={[s]:{p:prev[s].p,a:ang(face)+(st==="skick"||st==="rkick"?(s==="L"?-1:1)*Math.PI/2:0)},
            [k]:{p:add(add(prev[s].p,mul(face,1.7)),mul(right,k==="R"?.35:-.35)),a:ang(face),air:true}};
      moved=[k];how=S.jump?"jump kick":"kick";
      if(S.jump){moved=["L","R"]}
    }else if(st==="crane"){
      const s=m.lead||"R",k=other(s);
      // step.plant naming the lifted foot: the standing foot is brought to it ("bring the right foot to the left foot")
      const at=m.step&&m.step.plant===k?add(prev[k].p,mul(rightOf(face),k==="R"?-.32:.32)):prev[s].p;
      feet={[s]:{p:at,a:ang(face)},[k]:{p:add(at,mul(rightOf(face),k==="R"?.32:-.32)),a:ang(face),air:true}};
      moved=m.step&&m.step.plant===k?[s,k]:[k];how="lift";
    }else{
      // candidates: plant either foot where it is, or keep the centre (pivot / jump / travel)
      const cand=["L","R"].map(pl=>{const fe=place(m,pl,prev[pl].p,face),mv=other(pl);
        return{fe,plant:pl,cost:len(sub(fe[mv].p,prev[mv].p)),mv}});
      const inPlace=()=>{const fe=place(m,"L",[0,0],face),c=mul(add(fe.L.p,fe.R.p),.5),d=sub(centre,c);
        fe.L.p=add(fe.L.p,d);fe.R.p=add(fe.R.p,d);return fe};
      let pick=null;
      const sameStance=prev&&out[i-1]&&!out[i-1].feet.L.air&&!out[i-1].feet.R.air&&M[i-1].stance===st&&M[i-1].lead===m.lead&&M[i-1].dir===m.dir;
      if(step.plant==="both"||((S.still||(sameStance&&!S.moving))&&!S.jump&&!S.travel&&m.carry!==false)){feet=prev;how="hold"}
      // horse stance turned to a new facing without naming a foot: the body turns about its centre
      else if(step.plant==="none"||step.move||S.jump||S.travel||S.pivotInPlace||
              (st==="horse"&&M[i-1].stance==="horse"&&M[i-1].dir!==m.dir&&!S.moving&&!(m.step&&m.step.horse))){
        feet=inPlace();
        const shift=step.move?add(mul(face,step.move[0]),mul(rightOf(face),step.move[1]||0)):(S.travel?mul(DIRV[S.travel+(S.travel==="na"||S.travel==="ga"?"":"1")],2.2):S.jump?mul(face,1.4):null);
        if(shift){feet.L.p=add(feet.L.p,shift);feet.R.p=add(feet.R.p,shift)}
        moved=["L","R"].filter(s=>len(sub(feet[s].p,prev[s].p))>.15);
        how=S.jump?"jump":S.travel?"turn and travel":"pivot";
      }else{
        if(step.plant)pick=cand.find(c=>c.plant===step.plant);
        else if(S.moving)pick=cand.find(c=>c.mv===S.moving);
        else if(S.planted)pick=cand.find(c=>c.plant===S.planted);
        else{
          // after a kick the kicking foot lands: the standing foot is planted
          const wasAir=["L","R"].find(s=>prev[s].air);
          if(wasAir&&S.landThen){   // "land, then turn …": the kicking foot lands ahead and is the pivot
            prev[wasAir]={...prev[wasAir],air:false};
            const fe=place(m,wasAir,prev[wasAir].p,face),mv=other(wasAir);pick={fe,plant:wasAir,mv};
          }
          else if(wasAir)pick=cand.find(c=>c.mv===wasAir);
          else{cand.sort((a,b)=>Math.abs(a.cost-b.cost)>.3?a.cost-b.cost:(a.mv===m.lead?0:1)-(b.mv===m.lead?0:1));pick=cand[0]}  // near-ties: the lead foot steps
        }
        feet=pick.fe;moved=[pick.mv].filter(s=>len(sub(feet[s].p,prev[s].p))>.15||prev[s].air);
        how=moved.length?"step":"pivot";
      }
    }
    const pivot=["L","R"].filter(s=>!moved.includes(s)&&!feet[s].air&&Math.abs(norma(feet[s].a-prev[s].a))>.2);
    cur={L:{...feet.L},R:{...feet.R}};
    out.push({feet:cur,prev,moved,how,pivot});
  });
  return out;
}
function norma(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a}
return{simulate,DIRV};
})();
if(typeof module!=="undefined")module.exports=FW;

/* ---------- drawing (browser only: needs spline/xf/FT/f from figure.js) ----------
   Top view with na at the top of the page, like the floor plan. */
const FWDRAW=(()=>{
  // Z: scale set: u = svg units per foot length, k = footprint size, r = pivot ring, h = arrowhead
  const GLYPH={u:8.5,k:.78,r:7.5,h:3.6},PLAN={u:12,k:.4,r:3.6,h:2.6};
  let Z=GLYPH;
  const foot=(p,a,cls,k=Z.k)=>`<path class="${cls}" d="${spline(xf(FT,[p[0]*Z.u,p[1]*Z.u],a+Math.PI/2,k,k))}"/>`;
  function arrow(p,q,cls){
    const A=[p[0]*Z.u,p[1]*Z.u],B=[q[0]*Z.u,q[1]*Z.u],dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy),h=Z.h;
    if(d<h*1.5)return"";
    const ux=dx/d,uy=dy/d,e=[B[0]-ux*h*1.4,B[1]-uy*h*1.4],s=[A[0]+ux*h,A[1]+uy*h];
    return`<path class="${cls}" d="M${f(s[0])} ${f(s[1])}L${f(e[0])} ${f(e[1])}"/>`+
      `<path class="${cls} head" d="M${f(e[0]+ux*h)} ${f(e[1]+uy*h)}L${f(e[0]-uy*h*.7)} ${f(e[1]+ux*h*.7)}L${f(e[0]+uy*h*.7)} ${f(e[1]-ux*h*.7)}Z"/>`;
  }
  const ring=(p,cls)=>`<circle class="${cls}" cx="${f(p[0]*Z.u)}" cy="${f(p[1]*Z.u)}" r="${Z.r}"/>`;
  // one count: previous feet outlined, new feet filled (red = lead / standing foot), the step as an arrow
  function glyph(sim,i,M){
    Z=GLYPH;const S=Z.u;
    const r=sim[i],m=M[i],F=r.feet,P=r.prev||F;
    const c=[(F.L.p[0]+F.R.p[0]+P.L.p[0]+P.R.p[0])/4,(F.L.p[1]+F.R.p[1]+P.L.p[1]+P.R.p[1])/4];
    const lead=m.stance==="crane"?m.lead:(m.lead||null);
    let g="";
    r.moved.forEach(s=>{if(!P[s].air)g+=foot(P[s].p,P[s].a,"was")});
    r.moved.forEach(s=>{g+=arrow(P[s].p,F[s].p,"step")});
    (r.pivot||[]).forEach(s=>{g+=ring(F[s].p,"pivot")});
    ["L","R"].forEach(s=>{g+=F[s].air?foot(F[s].p,F[s].a,"air"):foot(F[s].p,F[s].a,s===lead?"lead":"other")});
    const still=i>0&&!r.moved.length&&!(r.pivot||[]).length;   // no step: say so, or the glyph looks like a missing arrow
    const fv=FW.DIRV[m.dir],t=[fv[0]*27,fv[1]*27];
    return`<svg class="fp fw" viewBox="-30 -30 60 60" aria-hidden="true"><circle r="29" class="rim"/>`+
      `<g transform="translate(${f(-c[0]*S)} ${f(-c[1]*S)})">${g}</g>`+
      (still?`<text class="still" x="0" y="22.5">SEM PASSO</text>`:"")+
      `<path class="tick" transform="translate(${f(t[0])} ${f(t[1])}) rotate(${f(Math.atan2(fv[1],fv[0])*180/Math.PI+90)})" d="M0 -3.5L-3.2 2.2H3.2Z"/></svg>`;
  }
  // the whole form: every footprint labelled with the counts that stand on it, steps dashed.
  // Counts with no step (a block then a punch, "feet in place") are added to the label of the feet they stand on.
  function plan(sim,M){
    Z=PLAN;const S=Z.u;
    let xs=[],ys=[];sim.forEach(r=>["L","R"].forEach(s=>{xs.push(r.feet[s].p[0]);ys.push(r.feet[s].p[1])}));
    const x0=Math.min(...xs)-1.2,x1=Math.max(...xs)+1.2,y0=Math.min(...ys)-1.4,y1=Math.max(...ys)+1.2;
    let steps="";const spots=[];   // spots: {p,a,ids:[]} one per placed footprint
    const last={L:null,R:null};
    sim.forEach((r,i)=>{
      const P=r.prev;
      if(i===0){["L","R"].forEach(s=>{last[s]={p:r.feet[s].p,a:r.feet[s].a,ids:[0],start:true};spots.push(last[s])});return}
      r.moved.forEach(s=>{
        const q=r.feet[s];
        if(P&&!P[s].air)steps+=`<g data-i="${i}">${arrow(P[s].p,q.p,"step")}</g>`;
        if(!q.air){last[s]={p:q.p,a:q.a,ids:[i]};spots.push(last[s])}
      });
      (r.pivot||[]).forEach(s=>{steps+=`<g data-i="${i}">${ring(r.feet[s].p,"pivot")}</g>`});
      // a count with no step (block then punch, "feet in place", a pivot on the spot) is added to the feet it stands on
      ["L","R"].forEach(s=>{if(!r.moved.length&&!r.feet[s].air&&last[s]&&!last[s].ids.includes(i))last[s].ids.push(i)});
    });
    let prints="",labels="";
    spots.forEach(sp=>{
      const is=sp.ids.join(" ");
      prints+=`<g data-is="${is}">${foot(sp.p,sp.a,sp.start?"start":"print")}</g>`;
      // label: the count that put the foot here, then any no-step counts made on it
      const names=sp.ids.map(i=>M[i].id==="J"?"준비":M[i].id);
      const txt=names.length>3?names[0]+"…"+names[names.length-1]:names.join(" ");
      labels+=`<text data-is="${is}" x="${f(sp.p[0]*S)}" y="${f(sp.p[1]*S-4.6)}">${txt}</text>`;
    });
    return`<svg class="fwplan" viewBox="${f(x0*S)} ${f(y0*S)} ${f((x1-x0)*S)} ${f((y1-y0)*S)}" role="img" aria-label="Mapa de pegadas numeradas do Poomsae">`+
      `<text class="nesw" x="${f((x0+x1)/2*S)}" y="${f(y0*S+4)}">NA · 나</text>`+
      `<g class="steps">${steps}</g><g class="prints">${prints}</g><g class="labels">${labels}</g>`+
      `<g class="cur"></g></svg>`;
  }
  // highlight count i: its step and the footprints it uses in red, the feet you stand on outlined
  function mark(svg,sim,i){
    if(!svg)return;Z=PLAN;
    svg.querySelectorAll("[data-i]").forEach(e=>e.classList.toggle("on",+e.dataset.i===i));
    svg.querySelectorAll("[data-is]").forEach(e=>{const ids=e.dataset.is.split(" ").map(Number);
      e.classList.toggle("on",ids[0]===i&&i>0);e.classList.toggle("stand",ids.includes(i)&&!(ids[0]===i&&i>0))});
    const F=sim[i].feet;
    svg.querySelector(".cur").innerHTML=["L","R"].filter(s=>!F[s].air).map(s=>foot(F[s].p,F[s].a,"now",.46)).join("");
  }
  // one line for the caption under the plan
  const SIDE={L:"left",R:"right"};
  function say(sim,i,M){
    const r=sim[i],m=M[i];
    if(i===0)return"Ready: feet parallel, one foot-width apart.";
    if(r.how==="kick"||r.how==="jump kick")return`${r.how==="jump kick"?"Jumping kick":"Kick"} with the ${SIDE[m.lead||"R"]} leg; the ${SIDE[(m.lead||"R")==="L"?"R":"L"]} foot stays planted.`;
    if(r.how==="lift")return`Stand on the ${SIDE[m.lead]} foot; the ${SIDE[m.lead==="L"?"R":"L"]} foot lifts to the knee.`;
    if(!r.moved.length)return r.pivot&&r.pivot.length?`No step: pivot on the spot to face ${m.dir.replace(/\d/,"")}.`:"No step: the feet stay where they are; only the arms move.";
    if(r.moved.length===2)return r.how==="jump"?"Jump: both feet leave the floor and land together.":r.how==="pivot"?"Both feet pivot to the new facing.":"Both feet move (turn and travel).";
    const mv=r.moved[0],pl=mv==="L"?"R":"L";
    return`The ${SIDE[mv]} foot ${r.prev[mv].air?"lands":"steps"}; the ${SIDE[pl]} foot stays planted${r.pivot&&r.pivot.includes(pl)?" and pivots":""}.`;
  }
  return{glyph,plan,mark,say};
})();

window.TKDFigures = { figure, feet, FW, FWDRAW, setBelt(color) { if (Object.hasOwn(BELTS, color)) belt = color; } };
})();
