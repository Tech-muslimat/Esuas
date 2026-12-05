import { AgeGroup, LocaleCode } from "@/types/dashboard";

export const TUTOR_SAMPLE_PROMPTS: Record<LocaleCode, Record<AgeGroup, string[]>> = {
  en: {
    child: [
      "What is a safe secret vs an unsafe secret?",
      "Who are the safe adults I can talk to?",
      "Can I say NO if a touch makes me uncomfortable?",
    ],
    teen: [
      "What does healthy consent mean?",
      "What should I do if someone pressures me for private photos?",
      "How can I safely support a friend experiencing abuse?",
    ],
    adult: [
      "What does Ethiopian law say about domestic violence and marriage age?",
      "What is economic abuse and how do I recognize it?",
      "How can I intervene safely as a bystander?",
    ],
  },
  am: {
    child: [
      "ደህንነቱ የተጠበቀ ምስጢር እና ደህንነቱ ያልተጠበቀ ምስጢር ምንድን ናቸው?",
      "ማናገር የምችላቸው ደህንነታቸው የተጠበቀ አዋቂዎች እነማን ናቸው?",
      "ንክኪ ምቾት ካልሰጠኝ አይ (NO) ማለት እችላለሁ?",
    ],
    teen: [
      "ጤናማ ፈቃድ (Consent) ማለት ምን ማለት ነው?",
      "አንድ ሰው የግል ፎቶ እንድልክ ጫና ቢያደርግብኝ ምን ማድረግ አለብኝ?",
      "ጥቃት እየደረሰበት ያለን ጓደኛ በደህና እንዴት መርዳት እችላለሁ?",
    ],
    adult: [
      "የኢትዮጵያ ሕግ ስለ የቤት ውስጥ ጥቃት እና የጋብቻ እድሜ ምን ይላል?",
      "ኢኮኖሚያዊ ጥቃት ምንድን ነው? እንዴትስ ይታወቃል?",
      "እንደ ታዛቢ በደህና እንዴት ጣልቃ መግባት ይቻላል?",
    ],
  },
  om: {
    child: [
      "Icitiin nagaa fi icitiin balaa qabu maal fa'i?",
      "Namoota guguddoo amanamoo eenyufaa dubbisuu danda'a?",
      "Yoo tuquun tokko na hin tolanne LAKKI jechuu nan danda'aa?",
    ],
    teen: [
      "Hayyamni fayya qabeessi (Consent) maal jechuu dha?",
      "Yoo namni tokko suuraa dhuunfaa akkan ergu na dhiibe maal gochuu qaba?",
      "Hiriyaa miidhaan irra ga'e akkamitti nagaan gargaaruu danda'a?",
    ],
    adult: [
      "Seerri Itoophiyaa waa'ee jeequmsa maatii fi umrii gaa'elaa maal jedha?",
      "Miidhaan diinagdee maal? Akkamittis beekama?",
      "Akka ilaalaatti nagaan akkamitti gidduu seenuu danda'a?",
    ],
  },
  so: {
    child: [
      "Waa maxay sir ammaan ah iyo sir aan ammaan ahayn?",
      "Waa kuwee dadka waaweyn ee aaminka ah ee aan la hadli karo?",
      "Haddii taabasho i dhibto MAHA (NO) ma dhihi karaa?",
    ],
    teen: [
      "Maxaa loola jeedaa ogolaansho caafimaad qaba (Consent)?",
      "Maxaan sameeyaa haddii qof igu cadaadiyo inaan u diro sawirro gaar ah?",
      "Sideen si ammaan ah ugu caawin karaa saaxiib la kulma xadgudub?",
    ],
    adult: [
      "Maxuu sharciga Itoobiya ka leeyahay rabshadaha qoyska iyo da'da guurka?",
      "Waa maxay xadgudubka dhaqaalaha sideese loo gartaa?",
      "Sideen si badbaado leh ugu soo faragelin karaa goobjooge ahaan?",
    ],
  },
};

export const LOCALIZED_TOPIC_KEYWORDS: Record<string, string[]> = {
  "child-body-autonomy": [
    "body", "touch", "say no", "boundary", "autonomy",
    "ሰውነት", "ንክኪ", "አይ", "ድንበር",
    "qaama", "tuquu", "lakki",
    "jidh", "taabasho", "maha",
  ],
  "child-safe-secrets": [
    "secret", "surprise", "tell", "trusted", "adult", "parent",
    "ምስጢር", "ንገር", "አዋቂ", "ወላጅ",
    "icitii", "himi", "maatii", "amanamaa",
    "sir", "sheeg", "waalid", "aamin",
  ],
  "teen-consent": [
    "consent", "permission", "pressure", "relationship",
    "ፈቃድ", "ጫና", "ግንኙነት",
    "hayyama", "dhiibbaa", "hariiroo",
    "ogolaansho", "cadaadis", "xiriir",
  ],
  "teen-digital-safety": [
    "photo", "phone", "online", "blackmail", "share", "privacy", "digital",
    "ፎቶ", "ስልክ", "መስመር", "ማስፈራራት",
    "suuraa", "bilbila", "dijitaalaa",
    "sawir", "telefoon", "internet", "qarsoodi",
  ],
  "teen-bystander": [
    "friend", "bystander", "intervene", "support", "help",
    "ጓደኛ", "መርዳት", "ታዛቢ",
    "hiriyaa", "gargaaruu", "ilaalaa",
    "saaxiib", "caawin", "goobjooge",
  ],
  "ethiopian-rights-laws": [
    "law", "constitution", "marriage", "18", "35", "36", "564", "213", "criminal", "family code",
    "ሕግ", "ሕገ-መንግስት", "ጋብቻ", "መብት",
    "seera", "heera", "gaa'ela", "mirga",
    "sharci", "dastuur", "guur", "xaq",
  ],
  "adult-economic-abuse": [
    "economic", "money", "job", "work", "wages", "financial", "abuse",
    "ኢኮኖሚ", "ገንዘብ", "ሥራ", "ጥቃት",
    "diinagdee", "maallaqa", "hojii", "miidhaa",
    "dhaqaale", "lacag", "shaqo", "xadgudub",
  ],
};

export const LOCALIZED_SUMMARIES: Record<
  string,
  Partial<Record<LocaleCode, string>>
> = {
  "child-body-autonomy": {
    am: "ሰውነትዎ የእርስዎ ነው። ማንም ሰው ምቾት በማይሰጥዎት መንገድ ሊነካዎት አይገባም። አይ (NO) ማለት፣ ርቀው መሄድ እና ለሚያምኑት አዋቂ (ወላጅ፣ አያት ወይም መምህር) መናገር ሁልጊዜ ትክክል ነው።",
    om: "Qaamni kee kan keeti. Eenyuyyuu haala sitti hin tolleen si tuquu hin qabu. LAKKI jechuun, achii deemuun fi nama guddaa amantu (maatii, akaakayyuu ykn barsiisaa)tti himuun yeroo hunda sirrii dha.",
    so: "Jidhkaagu waa kaaga. Qofna xaq uma laha inuu kuu taabto si aan ku raalli gelinayn. Had iyo jeer waa sax inaad tiraahdo MAYA, aad ka fogaato, oo aad u sheegto qof weyn oo aad aaminsan tahay.",
  },
  "child-safe-secrets": {
    am: "ደህንነቱ የተጠበቀ ምስጢር እንደ የልደት ቀን ስጦታ ያለ አስደሳች ነገር ሲሆን ኋላ ላይ ይነገራል። አዋቂ ሰው “ለማንም እንዳትናገር” ብሎ የሚያስፈራራዎት ወይም የሚያሳዝንዎት ምስጢር ግን ደህንነቱ ያልተጠበቀ ነው — ወዲያውኑ ለሚያምኑት አዋቂ ይናገሩ።",
    om: "Icitiin nagaa wanta gammachiisaa akka kennaa dhalootaa yeroo booda himamu dha. Icitiin nama sodaachisu ykn gaddisiisu kan 'eenyuttiyyuu hin himin' jedhamu garuu icitiin balaa qabu dha — dafii nama guddaa amantutti himi.",
    so: "Sirta ammaanka ahi waa wax farxad leh sida hadiyad dhalasho oo hadhow la sheego. Sirta kaa nixisa ama qof ku yiraahdo 'cidna ha u sheegin' waa sir aan ammaan ahayn — isla markiiba u sheeg qof weyn oo aad aaminsan tahay.",
  },
  "teen-consent": {
    am: "ፈቃድ (Consent) ማለት ያለ ምንም ጫና፣ ፍርሃት ወይም ማስፈራራት በነጻነት የሚሰጥ ግልጽ “አዎ” ማለት ነው። ዝምታ ወይም ማመንታት “አዎ” ማለት አይደለም፣ ማንም ሰው በማንኛውም ጊዜ ሀሳቡን መቀየር ይችላል።",
    om: "Hayyama (Consent) jechuun dhiibbaa, sodaa ykn doorsisa malee bilisummaan 'eeyyee' ifa ta'e kennuu dha. Callisuun ykn mamuun 'eeyyee' miti; eenyuyyuu yeroo barbaadetti yaada isaa jijjiiruu ni danda'a.",
    so: "Ogolaansho (Consent) waxay ka dhigan tahay 'haa' cad oo xor ah oo aan lahayn cadaadis ama cabsi. Aamusnaan ama labalabeyn ma aha 'haa', qof kastana wuxuu beddeli karaa go'aankiisa wakhti kasta.",
  },
  "teen-digital-safety": {
    am: "ማንም ሰው የግል ፎቶዎችን እንዲልኩ ጫና ካደረገብዎት ወይም በፎቶ ካስፈራራዎት፣ ጥፋቱ የእርስዎ አይደለም። መልእክቱን Screenshot ያድርጉ፣ ሰውን ያግዱ (Block)፣ ሌላ ፎቶ አይላኩ እና ከሚያምኑት አዋቂ ወይም የድጋፍ ማዕከል እርዳታ ይጠይቁ።",
    om: "Yoo namni tokko suuraa dhuunfaa akka ergitu si dhiibe ykn suuraan si doorsise, balleessaan kan keetii miti. Ragaalee screenshot godhi, nama sana cufi (block), suuraa biraa hin ergin, nama guddaa amantu irraa gargaarsa argadhu.",
    so: "Haddii qof kugu cadaadiyo sawirro gaar ah ama kugu handado, khaladkaagu ma aha. Qaado screenshot, xir (block) qofkaas, ha dirin sawirro kale, oo caawimo ka raadso qof weyn oo aad aaminsan tahay.",
  },
  "teen-bystander": {
    am: "ጓደኛዎ ጥቃት እየደረሰበት ከሆነ በእርጋታ ያዳምጡት፣ አይወቅሱት (“ያንተ ጥፋት አይደለም”)፣ እና የራስዎን ደህንነት ሳያጋልጡ ከሚያምኑት አዋቂ፣ መምህር ወይም የአንድ-ማዕከል ድጋፍ ጋር እንዲገናኝ ያግዙት።",
    om: "Yoo hiriyaan kee miidhaa keessa jiraate tasgabbiin dhaggeeffadhu, hin komatin ('balleessaa kee miti'), akkasumas nageenya kee osoo balaa hin buusin nama guddaa amanamaa ykn tajaajila deeggarsaa waliin wal qunnamsiisi.",
    so: "Haddii saaxiibkaa la kulmo xadgudub, si deggan u dhegeyso, ha eedayn ('khaladkaagu ma aha'), oo ka caawi inuu la xiriiro qof weyn oo la aamini karo ama xarunta taageerada adigoon naftaada khatar gelin.",
  },
  "ethiopian-rights-laws": {
    am: "የኢትዮጵያ ሕገ-መንግስት (አንቀጽ 35 እና 36)፣ የተሻሻለው የቤተሰብ ሕግ (አንቀጽ 7 — ዝቅተኛው የጋብቻ እድሜ 18) እና የወንጀል ሕጉ (አንቀጽ 564) ሴቶችንና ሕጻናትን ከጥቃትና ያለ እድሜ ጋብቻ ይጠብቃሉ። ለዝርዝር የሕግ ምክር የሕግ ባለሙያን ያማክሩ።",
    om: "Heerri Mootummaa Itoophiyaa (Keewwata 35 fi 36), Seerri Maatii Fooyya'e (Keewwata 7 — umriin gaa'elaa xiqqaannaan 18) fi Seerri Yakkaa (Keewwata 564) dubartootaa fi daa'imman miidhaa fi gaa'ela umrii malee irraa eegu. Gorsa seeraa bal'aaf ogeessa seeraa mari'achiisaa.",
    so: "Dastuurka Itoobiya (Qodobka 35 & 36), Xeerka Qoyska ee la cusboonaysiiyay (Qodobka 7 — da'da ugu yar ee guurka waa 18) iyo Xeerka Ciqaabta (Qodobka 564) waxay ka ilaaliyaan haweenka iyo carruurta rabshadaha iyo guurka degdegga ah.",
  },
  "adult-economic-abuse": {
    am: "የባልደረባን ደመወዝ መያዝ፣ ሥራ እንዳይሠሩ መከልከል ወይም የቤተሰብ ገንዘብን መቆጣጠር የኢኮኖሚያዊ ጥቃት (GBV) መልክ ነው። ኢኮኖሚያዊ ነጻነት እና የድጋፍ አገልግሎቶች መኖራቸውን ማወቅ ጠቃሚ ነው።",
    om: "Mindaa hiriyaa gaa'elaa qabachuu, hojii akka hin hojjenne dhowwuu ykn maallaqa to'achuun gosa miidhaa diinagdee (GBV) keessaa tokko dha. Mirga hojii fi deeggarsa jiru beekuun barbaachisaa dha.",
    so: "Haynta mushaharka lammaanaha, ka hor istaagista shaqada, ama xakamaynta lacagta waa nooc ka mid ah xadgudubka dhaqaalaha (GBV). Waxaa muhiim ah inaad ogaato xuquuqdaada iyo meelaha laga helo caawimo.",
  },
};

export function getReviewNotice(locale: LocaleCode): string {
  switch (locale) {
    case "am":
      return "ማሳሰቢያ፡ ይህ ማጠቃለያ ከተረጋገጠው የSafeSteps እውቀት መሰረት የተወሰደ ሲሆን የአማርኛ ትርጉሙ በአፍ መፍቻ ቋንቋ ተናጋሪ ግምገማ ላይ ነው።";
    case "om":
      return "Hubachiisa: Cuunfaan kun kuusaa beekumsaa SafeSteps mirkanaa'e irraa dhufe; hiikni Afaan Oromoo gamaaggama ogeessaa barbaada.";
    case "so":
      return "Ogeysiis: Soo koobiddani waxay ka timid kaydka aqoonta ee SafeSteps; tarjumaadda Af-Soomaaliga waxay u baahan tahay dib-u-eegis af-hooyo.";
    default:
      return "";
  }
}
