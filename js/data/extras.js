// Generováno skriptem tools/build_content.py z obsah-faze2.md, obsah-vyslovnost.md, obsah-dialogy.md, obsah-gramatika.md, obsah-predlozky.md, obsah-predlozky-casu.md, obsah-gramatika-pritomne.md, obsah-gramatika-minule.md, obsah-predlozky-pohybu.md, obsah-modalni-slovesa.md, obsah-cleny.md, obsah-do-does-did.md, obsah-byt-there-is.md a obsah-some-any.md – needituj ručně.
window.EXTRAS = {
  "mistakes": [
    {
      "id": "m1",
      "right": "I have an umbrella.",
      "wrong": "I have a umbrella.",
      "explanation": "Před samohláskovým zvukem se používá an (an umbrella, an apple)."
    },
    {
      "id": "m2",
      "right": "She is a teacher.",
      "wrong": "She is teacher.",
      "explanation": "Česky členy nemáme, ale u povolání se v angličtině říká a/an."
    },
    {
      "id": "m3",
      "right": "How much water do you want?",
      "wrong": "How many water do you want?",
      "explanation": "Much je u nepočitatelných věcí (water, milk), many u počitatelných (apples)."
    },
    {
      "id": "m4",
      "right": "How many apples do you want?",
      "wrong": "How much apples do you want?",
      "explanation": "Apples se dají spočítat, proto many."
    },
    {
      "id": "m5",
      "right": "I like coffee very much.",
      "wrong": "I like very much coffee.",
      "explanation": "V angličtině nestojí mezi slovesem a předmětem nic navíc: sloveso + předmět + zbytek."
    },
    {
      "id": "m6",
      "right": "I am twenty years old.",
      "wrong": "I have twenty years.",
      "explanation": "Věk se v angličtině říká pomocí být (am/is/are), ne mít."
    },
    {
      "id": "m7",
      "right": "I am hungry.",
      "wrong": "I have hunger.",
      "explanation": "Hlad, žízeň, strach: v angličtině se používá být + přídavné jméno."
    },
    {
      "id": "m8",
      "right": "I don't know anything.",
      "wrong": "I don't know nothing.",
      "explanation": "V angličtině je jen jedno záporné slovo ve větě (v češtině dvě: „nevím nic“)."
    },
    {
      "id": "m9",
      "right": "Do you speak English?",
      "wrong": "Speak you English?",
      "explanation": "Otázka se tvoří pomocnými slovesy do/does, ne přehozením slov."
    },
    {
      "id": "m10",
      "right": "He goes to school.",
      "wrong": "He go to school.",
      "explanation": "U he/she/it se v přítomném čase přidává -s."
    },
    {
      "id": "m11",
      "right": "The people are happy.",
      "wrong": "The people is happy.",
      "explanation": "People je v angličtině množné číslo („lidé“), proto jde se slovesem are."
    },
    {
      "id": "m12",
      "right": "I go to school by bus.",
      "wrong": "I go to school with bus.",
      "explanation": "Dopravní prostředek se říká s by: by bus, by train, by car."
    },
    {
      "id": "m13",
      "right": "I live in Prague.",
      "wrong": "I live at Prague.",
      "explanation": "Před městem a zemí se říká in (in Prague, in Spain)."
    },
    {
      "id": "m14",
      "right": "I am from the Czech Republic.",
      "wrong": "I am from Czech Republic.",
      "explanation": "Česká republika má v angličtině před sebou the."
    },
    {
      "id": "m15",
      "right": "I have two brothers.",
      "wrong": "I have two brother.",
      "explanation": "Od dvou výš je podstatné jméno v množném čísle (-s)."
    },
    {
      "id": "m16",
      "right": "There are three chairs.",
      "wrong": "There is three chairs.",
      "explanation": "There is jen pro jednu věc, pro víc věcí je there are."
    },
    {
      "id": "m17",
      "right": "I can swim.",
      "wrong": "I can to swim.",
      "explanation": "Po can následuje sloveso bez to."
    },
    {
      "id": "m18",
      "right": "It is cold today.",
      "wrong": "Is cold today.",
      "explanation": "V angličtině musí mít věta podmět (it), i když česky říkáme jen „je zima“."
    },
    {
      "id": "m19",
      "right": "I am interested in music.",
      "wrong": "I am interested of music.",
      "explanation": "Zájem o něco se říká interested in."
    }
  ],
  "falseFriends": [
    {
      "id": "ff-actual",
      "en": "actual",
      "means": "skutečný",
      "notMeans": "aktuální",
      "sentenceEn": "The actual price is ten pounds.",
      "sentenceCs": "Skutečná cena je deset liber."
    },
    {
      "id": "ff-sympathetic",
      "en": "sympathetic",
      "means": "soucitný",
      "notMeans": "sympatický",
      "sentenceEn": "She is very sympathetic.",
      "sentenceCs": "Je velmi soucitná."
    },
    {
      "id": "ff-eventually",
      "en": "eventually",
      "means": "nakonec",
      "notMeans": "eventuálně",
      "sentenceEn": "Eventually, he found the bus.",
      "sentenceCs": "Nakonec našel autobus."
    },
    {
      "id": "ff-chef",
      "en": "chef",
      "means": "šéfkuchař",
      "notMeans": "šéf",
      "sentenceEn": "The chef cooks dinner.",
      "sentenceCs": "Šéfkuchař vaří večeři."
    },
    {
      "id": "ff-sensible",
      "en": "sensible",
      "means": "rozumný",
      "notMeans": "citlivý",
      "sentenceEn": "It is a sensible idea.",
      "sentenceCs": "Je to rozumný nápad."
    },
    {
      "id": "ff-gift",
      "en": "gift",
      "means": "dárek",
      "notMeans": "jed",
      "sentenceEn": "This is a gift for you.",
      "sentenceCs": "Tohle je dárek pro tebe."
    },
    {
      "id": "ff-physician",
      "en": "physician",
      "means": "lékař",
      "notMeans": "fyzik",
      "sentenceEn": "The physician is kind.",
      "sentenceCs": "Lékař je laskavý."
    },
    {
      "id": "ff-preservative",
      "en": "preservative",
      "means": "konzervant",
      "notMeans": "prezervativ",
      "sentenceEn": "This food has no preservatives.",
      "sentenceCs": "Tohle jídlo nemá žádné konzervanty."
    },
    {
      "id": "ff-pension",
      "en": "pension",
      "means": "důchod",
      "notMeans": "penzion",
      "sentenceEn": "He gets a small pension.",
      "sentenceCs": "Dostává malý důchod."
    },
    {
      "id": "ff-receipt",
      "en": "receipt",
      "means": "účtenka",
      "notMeans": "recept",
      "sentenceEn": "Keep the receipt, please.",
      "sentenceCs": "Nechte si účtenku, prosím."
    },
    {
      "id": "ff-gymnasium",
      "en": "gymnasium",
      "means": "tělocvična",
      "notMeans": "gymnázium",
      "sentenceEn": "The gymnasium is big.",
      "sentenceCs": "Tělocvična je velká."
    },
    {
      "id": "ff-novel",
      "en": "novel",
      "means": "román",
      "notMeans": "novela",
      "sentenceEn": "I am reading a novel.",
      "sentenceCs": "Čtu román."
    },
    {
      "id": "ff-lecture",
      "en": "lecture",
      "means": "přednáška",
      "notMeans": "lekce",
      "sentenceEn": "The lecture starts at nine.",
      "sentenceCs": "Přednáška začíná v devět."
    },
    {
      "id": "ff-biscuit",
      "en": "biscuit",
      "means": "sušenka",
      "notMeans": "biskvit",
      "sentenceEn": "I want a biscuit with my tea.",
      "sentenceCs": "Chci sušenku k čaji."
    }
  ],
  "pairs": [
    {
      "id": "mp-ship-sheep",
      "a": {
        "id": "mp-ship",
        "en": "ship",
        "cs": "loď"
      },
      "b": {
        "id": "mp-sheep",
        "en": "sheep",
        "cs": "ovce"
      },
      "note": "krátké i / dlouhé ií"
    },
    {
      "id": "mp-bit-beat",
      "a": {
        "id": "mp-bit",
        "en": "bit",
        "cs": "kousek"
      },
      "b": {
        "id": "mp-beat",
        "en": "beat",
        "cs": "porazit, rytmus"
      },
      "note": "krátké i / dlouhé ií"
    },
    {
      "id": "mp-full-fool",
      "a": {
        "id": "mp-full",
        "en": "full",
        "cs": "plný"
      },
      "b": {
        "id": "mp-fool",
        "en": "fool",
        "cs": "hlupák"
      },
      "note": "krátké u / dlouhé ú"
    },
    {
      "id": "mp-live-leave",
      "a": {
        "id": "mp-live",
        "en": "live",
        "cs": "žít"
      },
      "b": {
        "id": "mp-leave",
        "en": "leave",
        "cs": "odejít"
      },
      "note": "krátké i / dlouhé ií"
    },
    {
      "id": "mp-sit-seat",
      "a": {
        "id": "mp-sit",
        "en": "sit",
        "cs": "sedět"
      },
      "b": {
        "id": "mp-seat",
        "en": "seat",
        "cs": "sedadlo"
      },
      "note": "krátké i / dlouhé ií"
    },
    {
      "id": "mp-three-tree",
      "a": {
        "id": "mp-three",
        "en": "three",
        "cs": "tři"
      },
      "b": {
        "id": "mp-tree",
        "en": "tree",
        "cs": "strom"
      },
      "note": "th / t"
    },
    {
      "id": "mp-think-sink",
      "a": {
        "id": "mp-think",
        "en": "think",
        "cs": "myslet"
      },
      "b": {
        "id": "mp-sink",
        "en": "sink",
        "cs": "dřez"
      },
      "note": "th / s"
    },
    {
      "id": "mp-west-vest",
      "a": {
        "id": "mp-west",
        "en": "west",
        "cs": "západ"
      },
      "b": {
        "id": "mp-vest",
        "en": "vest",
        "cs": "vesta"
      },
      "note": "w / v"
    },
    {
      "id": "mp-wine-vine",
      "a": {
        "id": "mp-wine",
        "en": "wine",
        "cs": "víno"
      },
      "b": {
        "id": "mp-vine",
        "en": "vine",
        "cs": "réva"
      },
      "note": "w / v"
    },
    {
      "id": "mp-bad-bed",
      "a": {
        "id": "mp-bad",
        "en": "bad",
        "cs": "špatný"
      },
      "b": {
        "id": "mp-bed",
        "en": "bed",
        "cs": "postel"
      },
      "note": "a / e"
    },
    {
      "id": "mp-thank-tank",
      "a": {
        "id": "mp-thank",
        "en": "thank",
        "cs": "děkovat"
      },
      "b": {
        "id": "mp-tank",
        "en": "tank",
        "cs": "nádrž"
      },
      "note": "th / t"
    },
    {
      "id": "mp-thin-tin",
      "a": {
        "id": "mp-thin",
        "en": "thin",
        "cs": "tenký"
      },
      "b": {
        "id": "mp-tin",
        "en": "tin",
        "cs": "plechovka"
      },
      "note": "th / t"
    },
    {
      "id": "mp-thick-sick",
      "a": {
        "id": "mp-thick",
        "en": "thick",
        "cs": "tlustý, hustý"
      },
      "b": {
        "id": "mp-sick",
        "en": "sick",
        "cs": "nemocný"
      },
      "note": "th / s"
    },
    {
      "id": "mp-mouth-mouse",
      "a": {
        "id": "mp-mouth",
        "en": "mouth",
        "cs": "ústa"
      },
      "b": {
        "id": "mp-mouse",
        "en": "mouse",
        "cs": "myš"
      },
      "note": "th / s na konci slova"
    },
    {
      "id": "mp-wet-vet",
      "a": {
        "id": "mp-wet",
        "en": "wet",
        "cs": "mokrý"
      },
      "b": {
        "id": "mp-vet",
        "en": "vet",
        "cs": "veterinář"
      },
      "note": "w / v"
    },
    {
      "id": "mp-went-vent",
      "a": {
        "id": "mp-went",
        "en": "went",
        "cs": "šel"
      },
      "b": {
        "id": "mp-vent",
        "en": "vent",
        "cs": "větrací otvor"
      },
      "note": "w / v"
    },
    {
      "id": "mp-worse-verse",
      "a": {
        "id": "mp-worse",
        "en": "worse",
        "cs": "horší"
      },
      "b": {
        "id": "mp-verse",
        "en": "verse",
        "cs": "verš"
      },
      "note": "w / v"
    },
    {
      "id": "mp-pull-pool",
      "a": {
        "id": "mp-pull",
        "en": "pull",
        "cs": "táhnout"
      },
      "b": {
        "id": "mp-pool",
        "en": "pool",
        "cs": "bazén"
      },
      "note": "krátké u / dlouhé ú"
    },
    {
      "id": "mp-cat-cut",
      "a": {
        "id": "mp-cat",
        "en": "cat",
        "cs": "kočka"
      },
      "b": {
        "id": "mp-cut",
        "en": "cut",
        "cs": "řezat"
      },
      "note": "a / u"
    },
    {
      "id": "mp-man-men",
      "a": {
        "id": "mp-man",
        "en": "man",
        "cs": "muž"
      },
      "b": {
        "id": "mp-men",
        "en": "men",
        "cs": "muži"
      },
      "note": "a / e"
    },
    {
      "id": "mp-thing-sing",
      "a": {
        "id": "mp-thing",
        "en": "thing",
        "cs": "věc"
      },
      "b": {
        "id": "mp-sing",
        "en": "sing",
        "cs": "zpívat"
      },
      "note": "th / s"
    },
    {
      "id": "mp-thought-taught",
      "a": {
        "id": "mp-thought",
        "en": "thought",
        "cs": "myslel"
      },
      "b": {
        "id": "mp-taught",
        "en": "taught",
        "cs": "učil"
      },
      "note": "th / t"
    },
    {
      "id": "mp-path-pass",
      "a": {
        "id": "mp-path",
        "en": "path",
        "cs": "stezka"
      },
      "b": {
        "id": "mp-pass",
        "en": "pass",
        "cs": "projít"
      },
      "note": "th / s"
    },
    {
      "id": "mp-then-den",
      "a": {
        "id": "mp-then",
        "en": "then",
        "cs": "pak"
      },
      "b": {
        "id": "mp-den",
        "en": "den",
        "cs": "doupě"
      },
      "note": "znělé th / d"
    },
    {
      "id": "mp-whale-veil",
      "a": {
        "id": "mp-whale",
        "en": "whale",
        "cs": "velryba"
      },
      "b": {
        "id": "mp-veil",
        "en": "veil",
        "cs": "závoj"
      },
      "note": "w / v"
    },
    {
      "id": "mp-wow-vow",
      "a": {
        "id": "mp-wow",
        "en": "wow",
        "cs": "páni"
      },
      "b": {
        "id": "mp-vow",
        "en": "vow",
        "cs": "slib"
      },
      "note": "w / v"
    }
  ],
  "sounds": {
    "guide": [
      {
        "title": "th neznělé",
        "examples": "think, thanks, Thursday",
        "text": "Špičku jazyka lehce vystrč mezi zuby a foukej vzduch. Zní to jako tichý šum, žádné „t“ ani „s“. Nezavírej zuby na jazyk."
      },
      {
        "title": "th znělé",
        "examples": "the, this, that, they",
        "text": "Stejná poloha jazyka jako u neznělého th, ale k tomu zapni hlas (jako u „z“). Jazyk jemně vibruje."
      },
      {
        "title": "w",
        "examples": "we, why, water, window",
        "text": "Zakulať rty jako na „u“ a hned je rozevři do následující samohlásky. Zuby se rtu nedotýkají. Slovo we zní skoro jako „uí“."
      },
      {
        "title": "v",
        "examples": "very, never, voice",
        "text": "Spodní ret se lehce dotkne horních zubů, jako v češtině. Pozor: v češtině je „v“ i „w“ totéž, v angličtině je to rozdíl významu (west × vest)."
      }
    ],
    "words": [
      {
        "id": "the",
        "en": "the",
        "cs": "ten, ta, to",
        "sentenceEn": "The book is on the table.",
        "sentenceCs": "Kniha je na stole.",
        "pron": "dhe",
        "note": "znělé th",
        "noteType": "pronunciation"
      },
      {
        "id": "this",
        "en": "this",
        "cs": "tento",
        "sentenceEn": "This is my friend.",
        "sentenceCs": "Tohle je můj kamarád.",
        "pron": "dhis",
        "note": "znělé th",
        "noteType": "pronunciation"
      },
      {
        "id": "that",
        "en": "that",
        "cs": "tamten",
        "sentenceEn": "That is my car.",
        "sentenceCs": "Tamto je moje auto.",
        "pron": "dhat",
        "note": "znělé th",
        "noteType": "pronunciation"
      },
      {
        "id": "they",
        "en": "they",
        "cs": "oni",
        "sentenceEn": "They are at home.",
        "sentenceCs": "Jsou doma.",
        "pron": "dhej",
        "note": "znělé th",
        "noteType": "pronunciation"
      },
      {
        "id": "with",
        "en": "with",
        "cs": "s",
        "sentenceEn": "Come with me.",
        "sentenceCs": "Pojď se mnou.",
        "pron": "widh",
        "note": "začíná w, končí znělé th",
        "noteType": "pronunciation"
      },
      {
        "id": "think",
        "en": "think",
        "cs": "myslet",
        "sentenceEn": "I think it is good.",
        "sentenceCs": "Myslím, že je to dobré.",
        "pron": "think",
        "note": "neznělé th, ne „sink“",
        "noteType": "pronunciation"
      },
      {
        "id": "thanks",
        "en": "thanks",
        "cs": "díky",
        "sentenceEn": "Thanks for your help.",
        "sentenceCs": "Díky za pomoc.",
        "pron": "thenks",
        "note": "neznělé th",
        "noteType": "pronunciation"
      },
      {
        "id": "thursday",
        "en": "Thursday",
        "cs": "čtvrtek",
        "sentenceEn": "I work on Thursday.",
        "sentenceCs": "Ve čtvrtek pracuji.",
        "pron": "THÉZdej",
        "note": "neznělé th, dlouhé „é“",
        "noteType": "pronunciation"
      },
      {
        "id": "thirty",
        "en": "thirty",
        "cs": "třicet",
        "sentenceEn": "He is thirty years old.",
        "sentenceCs": "Je mu třicet let.",
        "pron": "THÉti",
        "note": "neznělé th, dlouhé „é“",
        "noteType": "pronunciation"
      },
      {
        "id": "we",
        "en": "we",
        "cs": "my",
        "sentenceEn": "We are friends.",
        "sentenceCs": "Jsme kamarádi.",
        "pron": "wí",
        "note": "w, ne „v“",
        "noteType": "pronunciation"
      },
      {
        "id": "why",
        "en": "why",
        "cs": "proč",
        "sentenceEn": "Why are you late?",
        "sentenceCs": "Proč jdeš pozdě?",
        "pron": "waj",
        "note": "w, ne „v“",
        "noteType": "pronunciation"
      },
      {
        "id": "very",
        "en": "very",
        "cs": "velmi",
        "sentenceEn": "It is very good.",
        "sentenceCs": "Je to velmi dobré.",
        "pron": "VEri",
        "note": "v, ne „w“",
        "noteType": "pronunciation"
      },
      {
        "id": "never",
        "en": "never",
        "cs": "nikdy",
        "sentenceEn": "I never eat meat.",
        "sentenceCs": "Nikdy nejím maso.",
        "pron": "NEve",
        "note": "v; v češtině dvě záporná slova, v angličtině never stačí samo",
        "noteType": "pronunciation"
      },
      {
        "id": "voice",
        "en": "voice",
        "cs": "hlas",
        "sentenceEn": "I like your voice.",
        "sentenceCs": "Líbí se mi tvůj hlas.",
        "pron": "vojs",
        "note": "v, ne „w“",
        "noteType": "pronunciation"
      }
    ],
    "twisters": [
      {
        "id": "tw1",
        "en": "Three thin thieves think thoughts.",
        "sentenceEn": "Three thin thieves think thoughts.",
        "cs": "Tři hubení zloději přemýšlejí.",
        "sentenceCs": "Tři hubení zloději přemýšlejí.",
        "goal": "neznělé th"
      },
      {
        "id": "tw2",
        "en": "This and that, these and those.",
        "sentenceEn": "This and that, these and those.",
        "cs": "Tohle a tamto, tyhle a tamty.",
        "sentenceCs": "Tohle a tamto, tyhle a tamty.",
        "goal": "znělé th"
      },
      {
        "id": "tw3",
        "en": "We went west on Wednesday.",
        "sentenceEn": "We went west on Wednesday.",
        "cs": "Šli jsme na západ ve středu.",
        "sentenceCs": "Šli jsme na západ ve středu.",
        "goal": "w"
      },
      {
        "id": "tw4",
        "en": "Very few voices were heard.",
        "sentenceEn": "Very few voices were heard.",
        "cs": "Bylo slyšet jen velmi málo hlasů.",
        "sentenceCs": "Bylo slyšet jen velmi málo hlasů.",
        "goal": "v × w"
      }
    ]
  },
  "dialogs": [
    {
      "id": "d1",
      "title": "V restauraci",
      "lines": [
        {
          "who": "Číšník",
          "en": "Good evening. A table for two?",
          "cs": "Dobrý večer. Stůl pro dva?",
          "ty": false,
          "pron": "gud ÍVning e TEJbl fo tú"
        },
        {
          "who": "Ty",
          "en": "Yes, please.",
          "cs": "Ano, prosím.",
          "ty": true,
          "pron": "jes plíz",
          "wrong": [
            "No, thank you. I am not hungry.",
            "Yes, the bill, please."
          ]
        },
        {
          "who": "Číšník",
          "en": "Here is the menu. What would you like to drink?",
          "cs": "Tady je jídelní lístek. Co si dáte k pití?",
          "ty": false,
          "pron": "hie iz dhe MEnjú wot wud jú lajk tu drink"
        },
        {
          "who": "Ty",
          "en": "Water, please.",
          "cs": "Vodu, prosím.",
          "ty": true,
          "pron": "WÓte plíz",
          "wrong": [
            "The soup is very good.",
            "Yes, I like the menu."
          ]
        },
        {
          "who": "Číšník",
          "en": "And to eat?",
          "cs": "A k jídlu?",
          "ty": false,
          "pron": "end tu ít"
        },
        {
          "who": "Ty",
          "en": "I would like the soup, please.",
          "cs": "Dal bych si polévku, prosím.",
          "ty": true,
          "pron": "aj wud lajk dhe súp plíz",
          "wrong": [
            "Water, please.",
            "Yes, I am thirsty."
          ]
        },
        {
          "who": "Číšník",
          "en": "Would you like a dessert?",
          "cs": "Dáte si dezert?",
          "ty": false,
          "pron": "wud jú lajk e dizÉRT"
        },
        {
          "who": "Ty",
          "en": "No, thank you. The bill, please.",
          "cs": "Ne, děkuji. Účet, prosím.",
          "ty": true,
          "pron": "nou thenk jú dhe bil plíz",
          "wrong": [
            "Yes, a table for two, please.",
            "Water, please."
          ]
        }
      ]
    },
    {
      "id": "d2",
      "title": "Na letišti",
      "lines": [
        {
          "who": "Úřednice",
          "en": "Good morning. Passport, please.",
          "cs": "Dobré ráno. Pas, prosím.",
          "ty": false,
          "pron": "gud MÓning PÁSpót plíz"
        },
        {
          "who": "Ty",
          "en": "Here you are.",
          "cs": "Tady je.",
          "ty": true,
          "pron": "hie jú e",
          "wrong": [
            "Yes, I am a student.",
            "Thank you, I have a ticket."
          ]
        },
        {
          "who": "Úřednice",
          "en": "Where are you going?",
          "cs": "Kam letíte?",
          "ty": false,
          "pron": "weə e jú GOUing"
        },
        {
          "who": "Ty",
          "en": "I am going to London.",
          "cs": "Letím do Londýna.",
          "ty": true,
          "pron": "aj em GOUing tu LAndn",
          "wrong": [
            "I am from London.",
            "I have two bags."
          ]
        },
        {
          "who": "Úřednice",
          "en": "Do you have any luggage?",
          "cs": "Máte nějaké zavazadlo?",
          "ty": false,
          "pron": "dú jú hev Eni LAgidž"
        },
        {
          "who": "Ty",
          "en": "Yes, one small bag.",
          "cs": "Ano, jedno malé zavazadlo.",
          "ty": true,
          "pron": "jes wan smól beg",
          "wrong": [
            "No, I am going to London.",
            "Yes, here is my passport."
          ]
        },
        {
          "who": "Úřednice",
          "en": "Here is your ticket. Gate five.",
          "cs": "Tady je vaše letenka. Východ pět.",
          "ty": false,
          "pron": "hie iz jó TIkit gejt fajv"
        },
        {
          "who": "Ty",
          "en": "Thank you very much.",
          "cs": "Moc děkuji.",
          "ty": true,
          "pron": "thenk jú VEri mač",
          "wrong": [
            "Sorry, I am late.",
            "Yes, I have a small bag."
          ]
        }
      ]
    },
    {
      "id": "d3",
      "title": "V obchodě s oblečením",
      "lines": [
        {
          "who": "Prodavačka",
          "en": "Hello. Can I help you?",
          "cs": "Dobrý den. Mohu vám pomoci?",
          "ty": false,
          "pron": "heLOU ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Yes, I want a blue shirt.",
          "cs": "Ano, chci modrou košili.",
          "ty": true,
          "pron": "jes aj wont e blú šért",
          "wrong": [
            "No, I want a table for two.",
            "Yes, it is twenty pounds."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "What size?",
          "cs": "Jakou velikost?",
          "ty": false,
          "pron": "wot sajz"
        },
        {
          "who": "Ty",
          "en": "Medium, please.",
          "cs": "Střední, prosím.",
          "ty": true,
          "pron": "MÍdiem plíz",
          "wrong": [
            "Blue, please.",
            "Yes, it is nice."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "Here you are. Do you like it?",
          "cs": "Tady je. Líbí se vám?",
          "ty": false,
          "pron": "hie jú e dú jú lajk it"
        },
        {
          "who": "Ty",
          "en": "Yes, it is nice. How much is it?",
          "cs": "Ano, je hezká. Kolik stojí?",
          "ty": true,
          "pron": "jes it iz najs hau mač iz it",
          "wrong": [
            "Yes, I am a medium.",
            "No, thank you. I am from Spain."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "It is twenty pounds.",
          "cs": "Stojí dvacet liber.",
          "ty": false,
          "pron": "it iz TWENti paundz"
        },
        {
          "who": "Ty",
          "en": "OK, I will take it.",
          "cs": "Dobře, vezmu si ji.",
          "ty": true,
          "pron": "ouKEJ aj wil tejk it",
          "wrong": [
            "OK, I am twenty.",
            "Sorry, I do not like blue."
          ]
        }
      ]
    },
    {
      "id": "d4",
      "title": "V hotelu",
      "lines": [
        {
          "who": "Recepční",
          "en": "Good evening. Can I help you?",
          "cs": "Dobrý večer. Mohu vám pomoci?",
          "ty": false,
          "pron": "gud ÍVning ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "I have a reservation. My name is Tom Black.",
          "cs": "Mám rezervaci. Jmenuji se Tom Black.",
          "ty": true,
          "pron": "aj hev e rezeVEJšn maj nejm iz tom blek",
          "wrong": [
            "Yes, I am hungry.",
            "I want a pizza, please."
          ]
        },
        {
          "who": "Recepční",
          "en": "Yes, a room for two nights. Here is your key.",
          "cs": "Ano, pokoj na dvě noci. Tady je váš klíč.",
          "ty": false,
          "pron": "jes e rúm fo tú najts hie iz jó kí"
        },
        {
          "who": "Ty",
          "en": "What time is breakfast?",
          "cs": "V kolik je snídaně?",
          "ty": true,
          "pron": "wot tajm iz BREKfest",
          "wrong": [
            "What time is it in London?",
            "Where is my passport?"
          ]
        },
        {
          "who": "Recepční",
          "en": "Breakfast is from seven to ten.",
          "cs": "Snídaně je od sedmi do deseti.",
          "ty": false,
          "pron": "BREKfest iz from SEvn tu ten"
        },
        {
          "who": "Ty",
          "en": "Thank you. Good night.",
          "cs": "Děkuji. Dobrou noc.",
          "ty": true,
          "pron": "thenk jú gud najt",
          "wrong": [
            "Good morning.",
            "Sorry, I am late."
          ]
        }
      ]
    },
    {
      "id": "d5",
      "title": "Cesta městem",
      "lines": [
        {
          "who": "Kolemjdoucí",
          "en": "Hello. Are you lost?",
          "cs": "Dobrý den. Nezabloudil jste?",
          "ty": false,
          "pron": "heLOU e jú lost"
        },
        {
          "who": "Ty",
          "en": "Yes. Where is the station, please?",
          "cs": "Ano. Kde je nádraží, prosím?",
          "ty": true,
          "pron": "jes weə iz dhe STEJšn plíz",
          "wrong": [
            "No, I am from Prague.",
            "Yes, I like the station."
          ]
        },
        {
          "who": "Kolemjdoucí",
          "en": "Go straight, then turn left.",
          "cs": "Jděte rovně a pak odbočte doleva.",
          "ty": false,
          "pron": "gou strejt dhen tén left"
        },
        {
          "who": "Ty",
          "en": "Is it far?",
          "cs": "Je to daleko?",
          "ty": true,
          "pron": "iz it fá",
          "wrong": [
            "Where is the station?",
            "Is it cold today?"
          ]
        },
        {
          "who": "Kolemjdoucí",
          "en": "No, five minutes on foot.",
          "cs": "Ne, pět minut pěšky.",
          "ty": false,
          "pron": "nou fajv MInits on fut"
        },
        {
          "who": "Ty",
          "en": "Thank you for your help.",
          "cs": "Děkuji za pomoc.",
          "ty": true,
          "pron": "thenk jú fo jó help",
          "wrong": [
            "Sorry, I am lost.",
            "Yes, I go by bus."
          ]
        },
        {
          "who": "Kolemjdoucí",
          "en": "You are welcome. Have a nice day!",
          "cs": "Rádo se stalo. Hezký den!",
          "ty": false,
          "pron": "jú e WELkem hev e najs dej"
        }
      ]
    },
    {
      "id": "d6",
      "title": "Seznámení",
      "lines": [
        {
          "who": "Anna",
          "en": "Hi, I am Anna. What is your name?",
          "cs": "Ahoj, já jsem Anna. Jak se jmenuješ?",
          "ty": false,
          "pron": "haj aj em ENe wot iz jó nejm"
        },
        {
          "who": "Ty",
          "en": "My name is Tom. Nice to meet you.",
          "cs": "Jmenuji se Tom. Těší mě.",
          "ty": true,
          "pron": "maj nejm iz tom najs tu mít jú",
          "wrong": [
            "I am fine, thank you.",
            "Goodbye, see you tomorrow."
          ]
        },
        {
          "who": "Anna",
          "en": "Where are you from?",
          "cs": "Odkud jsi?",
          "ty": false,
          "pron": "weə e jú from"
        },
        {
          "who": "Ty",
          "en": "I am from the Czech Republic.",
          "cs": "Jsem z České republiky.",
          "ty": true,
          "pron": "aj em from dhe ček riPAblik",
          "wrong": [
            "I live in a small flat.",
            "I am a teacher."
          ]
        },
        {
          "who": "Anna",
          "en": "Do you speak English?",
          "cs": "Mluvíš anglicky?",
          "ty": false,
          "pron": "dú jú spík INglish"
        },
        {
          "who": "Ty",
          "en": "Yes, a little.",
          "cs": "Ano, trochu.",
          "ty": true,
          "pron": "jes e LItl",
          "wrong": [
            "No, I am from Spain.",
            "Yes, I like English tea."
          ]
        },
        {
          "who": "Anna",
          "en": "Great! Do you like tea?",
          "cs": "Skvělé! Máš rád čaj?",
          "ty": false,
          "pron": "grejt dú jú lajk tí"
        },
        {
          "who": "Ty",
          "en": "Yes, I like tea very much.",
          "cs": "Ano, čaj mám moc rád.",
          "ty": true,
          "pron": "jes aj lajk tí VEri mač",
          "wrong": [
            "Yes, I speak a little.",
            "No, my name is Tom."
          ]
        }
      ]
    },
    {
      "id": "d7",
      "title": "V kavárně",
      "lines": [
        {
          "who": "Obsluha",
          "en": "Hi! What can I get you?",
          "cs": "Ahoj! Co to bude?",
          "ty": false,
          "pron": "haj wot ken aj get jú"
        },
        {
          "who": "Ty",
          "en": "A coffee with milk, please.",
          "cs": "Kávu s mlékem, prosím.",
          "ty": true,
          "pron": "e KOfi widh milk plíz",
          "wrong": [
            "A table for two, please.",
            "Yes, I like coffee."
          ]
        },
        {
          "who": "Obsluha",
          "en": "Small, medium or large?",
          "cs": "Malou, střední, nebo velkou?",
          "ty": false,
          "pron": "smól MÍdiem ó láž"
        },
        {
          "who": "Ty",
          "en": "Medium, please.",
          "cs": "Střední, prosím.",
          "ty": true,
          "pron": "MÍdiem plíz",
          "wrong": [
            "Yes, with milk.",
            "A coffee, please."
          ]
        },
        {
          "who": "Obsluha",
          "en": "Here or to go?",
          "cs": "Na místě, nebo s sebou?",
          "ty": false,
          "pron": "hie ó tu gou"
        },
        {
          "who": "Ty",
          "en": "To go, please.",
          "cs": "S sebou, prosím.",
          "ty": true,
          "pron": "tu gou plíz",
          "wrong": [
            "Yes, it is hot.",
            "Medium, please."
          ]
        },
        {
          "who": "Obsluha",
          "en": "That is three pounds fifty.",
          "cs": "To je tři libry padesát.",
          "ty": false,
          "pron": "dhat iz thrí paundz FIfti"
        },
        {
          "who": "Ty",
          "en": "Here you are. Thank you.",
          "cs": "Tady to je. Děkuji.",
          "ty": true,
          "pron": "hie jú e thenk jú",
          "wrong": [
            "How much is the room?",
            "It is very good."
          ]
        }
      ]
    },
    {
      "id": "d8",
      "title": "V obchodě s potravinami",
      "lines": [
        {
          "who": "Prodavač",
          "en": "Next, please. What would you like?",
          "cs": "Další, prosím. Co si dáte?",
          "ty": false,
          "pron": "nekst plíz wot wud jú lajk"
        },
        {
          "who": "Ty",
          "en": "Two apples and some bread, please.",
          "cs": "Dvě jablka a trochu chleba, prosím.",
          "ty": true,
          "pron": "tú EPlz end sam bred plíz",
          "wrong": [
            "A blue shirt, please.",
            "Yes, I am hungry."
          ]
        },
        {
          "who": "Prodavač",
          "en": "Anything else?",
          "cs": "Ještě něco?",
          "ty": false,
          "pron": "ENithing els"
        },
        {
          "who": "Ty",
          "en": "Yes, a bottle of milk, please.",
          "cs": "Ano, láhev mléka, prosím.",
          "ty": true,
          "pron": "jes e BOtl ov milk plíz",
          "wrong": [
            "No, I am from Prague.",
            "Two apples, please."
          ]
        },
        {
          "who": "Prodavač",
          "en": "Here you are. That is six pounds.",
          "cs": "Tady je to. To je šest liber.",
          "ty": false,
          "pron": "hie jú e dhat iz siks paundz"
        },
        {
          "who": "Ty",
          "en": "Can I pay by card?",
          "cs": "Mohu platit kartou?",
          "ty": true,
          "pron": "ken aj pej baj kád",
          "wrong": [
            "Can I have the menu?",
            "Is it far?"
          ]
        },
        {
          "who": "Prodavač",
          "en": "Yes, of course.",
          "cs": "Ano, samozřejmě.",
          "ty": false,
          "pron": "jes ov kós"
        },
        {
          "who": "Ty",
          "en": "Thank you. Goodbye.",
          "cs": "Děkuji. Na shledanou.",
          "ty": true,
          "pron": "thenk jú gudBAJ",
          "wrong": [
            "Good morning.",
            "Here is my passport."
          ]
        }
      ]
    },
    {
      "id": "d9",
      "title": "Jízdenka na vlak",
      "lines": [
        {
          "who": "Pokladní",
          "en": "Good morning. How can I help you?",
          "cs": "Dobré ráno. Jak vám mohu pomoci?",
          "ty": false,
          "pron": "gud MÓning hau ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "A return ticket to Oxford, please.",
          "cs": "Zpáteční jízdenku do Oxfordu, prosím.",
          "ty": true,
          "pron": "e riTÉN TIkit tu OKSfed plíz",
          "wrong": [
            "A table for two, please.",
            "I live in Oxford."
          ]
        },
        {
          "who": "Pokladní",
          "en": "That is twenty pounds.",
          "cs": "To je dvacet liber.",
          "ty": false,
          "pron": "dhat iz TWENti paundz"
        },
        {
          "who": "Ty",
          "en": "What time is the next train?",
          "cs": "V kolik jede další vlak?",
          "ty": true,
          "pron": "wot tajm iz dhe nekst trejn",
          "wrong": [
            "What time is breakfast?",
            "How much is the ticket?"
          ]
        },
        {
          "who": "Pokladní",
          "en": "At ten past nine. Platform two.",
          "cs": "V devět deset. Nástupiště dvě.",
          "ty": false,
          "pron": "et ten pást najn PLETfóm tú"
        },
        {
          "who": "Ty",
          "en": "Thank you. Which platform?",
          "cs": "Děkuji. Které nástupiště?",
          "ty": true,
          "pron": "thenk jú wič PLETfóm",
          "wrong": [
            "Thank you. Goodbye.",
            "Thank you. Where is the gate?"
          ]
        },
        {
          "who": "Pokladní",
          "en": "Platform two. Have a good trip!",
          "cs": "Nástupiště dvě. Šťastnou cestu!",
          "ty": false,
          "pron": "PLETfóm tú hev e gud trip"
        }
      ]
    },
    {
      "id": "d10",
      "title": "U lékaře",
      "lines": [
        {
          "who": "Lékař",
          "en": "Hello. What is the problem?",
          "cs": "Dobrý den. Jaký je problém?",
          "ty": false,
          "pron": "heLOU wot iz dhe PROblem"
        },
        {
          "who": "Ty",
          "en": "I have a headache.",
          "cs": "Bolí mě hlava.",
          "ty": true,
          "pron": "aj hev e HEDejk",
          "wrong": [
            "I have an appointment.",
            "I am hungry."
          ]
        },
        {
          "who": "Lékař",
          "en": "Since when?",
          "cs": "Od kdy?",
          "ty": false,
          "pron": "sins wen"
        },
        {
          "who": "Ty",
          "en": "Since yesterday.",
          "cs": "Od včerejška.",
          "ty": true,
          "pron": "sins JEstedej",
          "wrong": [
            "Yes, since Prague.",
            "At nine o'clock."
          ]
        },
        {
          "who": "Lékař",
          "en": "Do you have a cold?",
          "cs": "Máte rýmu?",
          "ty": false,
          "pron": "dú jú hev e kould"
        },
        {
          "who": "Ty",
          "en": "No, I am only very tired.",
          "cs": "Ne, jsem jen velmi unavený.",
          "ty": true,
          "pron": "nou aj em OUNli VEri TAjed",
          "wrong": [
            "Yes, it is cold today.",
            "No, I have a headache."
          ]
        },
        {
          "who": "Lékař",
          "en": "Take this medicine and rest.",
          "cs": "Vezměte si tento lék a odpočívejte.",
          "ty": false,
          "pron": "tejk dhis MEdsn end rest"
        },
        {
          "who": "Ty",
          "en": "Thank you, doctor.",
          "cs": "Děkuji, pane doktore.",
          "ty": true,
          "pron": "thenk jú DOKte",
          "wrong": [
            "Sorry, I am late.",
            "OK, I will take the bus."
          ]
        }
      ]
    },
    {
      "id": "d11",
      "title": "V lékárně",
      "lines": [
        {
          "who": "Lékárnice",
          "en": "Hello. Can I help you?",
          "cs": "Dobrý den. Mohu vám pomoci?",
          "ty": false,
          "pron": "heLOU ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Yes, I need medicine for a headache.",
          "cs": "Ano, potřebuji lék na bolest hlavy.",
          "ty": true,
          "pron": "jes aj nÍd MEdsn fo e HEDejk",
          "wrong": [
            "Yes, I have an appointment.",
            "I need a doctor, please."
          ]
        },
        {
          "who": "Lékárnice",
          "en": "Do you have a prescription?",
          "cs": "Máte recept?",
          "ty": false,
          "pron": "dú jú hev e priSKRIPšn"
        },
        {
          "who": "Ty",
          "en": "No, I do not.",
          "cs": "Ne, nemám.",
          "ty": true,
          "pron": "nou aj dú not",
          "wrong": [
            "Yes, I have a headache.",
            "No, I am fine, thanks."
          ]
        },
        {
          "who": "Lékárnice",
          "en": "OK. Take one tablet in the morning and one in the evening.",
          "cs": "Dobře. Berte jednu tabletku ráno a jednu večer.",
          "ty": false,
          "pron": "ouKEJ tejk wan TEBlet in dhe MÓning end wan in dhe ÍVning"
        },
        {
          "who": "Ty",
          "en": "Is it OK for children?",
          "cs": "Je to v pořádku pro děti?",
          "ty": true,
          "pron": "iz it ouKEJ fo ČILdren",
          "wrong": [
            "Is it far?",
            "How much is the ticket?"
          ]
        },
        {
          "who": "Lékárnice",
          "en": "No, only for adults.",
          "cs": "Ne, jen pro dospělé.",
          "ty": false,
          "pron": "nou OUNli fo eDALTS"
        },
        {
          "who": "Ty",
          "en": "OK, thank you. How much is it?",
          "cs": "Dobře, děkuji. Kolik to stojí?",
          "ty": true,
          "pron": "ouKEJ thenk jú hau mač iz it",
          "wrong": [
            "OK, I am an adult.",
            "OK, I will take the bus."
          ]
        }
      ]
    },
    {
      "id": "d12",
      "title": "Na poště",
      "lines": [
        {
          "who": "Úřednice",
          "en": "Next, please.",
          "cs": "Další, prosím.",
          "ty": false,
          "pron": "nekst plíz"
        },
        {
          "who": "Ty",
          "en": "I want to send this parcel to Prague.",
          "cs": "Chci poslat tento balík do Prahy.",
          "ty": true,
          "pron": "aj wont tu send dhis PÁsl tu prág",
          "wrong": [
            "I want to send a message.",
            "I live in Prague."
          ]
        },
        {
          "who": "Úřednice",
          "en": "OK. It is two kilos. That is eight pounds.",
          "cs": "Dobře. Má dvě kila. To je osm liber.",
          "ty": false,
          "pron": "ouKEJ it iz tú KÍlouz dhat iz ejt paundz"
        },
        {
          "who": "Ty",
          "en": "How long does it take?",
          "cs": "Jak dlouho to potrvá?",
          "ty": true,
          "pron": "hau lon daz it tejk",
          "wrong": [
            "How much is it?",
            "How old is the parcel?"
          ]
        },
        {
          "who": "Úřednice",
          "en": "About four days.",
          "cs": "Asi čtyři dny.",
          "ty": false,
          "pron": "eBAUT fó dejz"
        },
        {
          "who": "Ty",
          "en": "Good. And one stamp, please.",
          "cs": "Dobře. A jednu známku, prosím.",
          "ty": true,
          "pron": "gud end wan stemp plíz",
          "wrong": [
            "Good. And one coffee, please.",
            "Good. And one ticket, please."
          ]
        },
        {
          "who": "Úřednice",
          "en": "That is one pound.",
          "cs": "To je jedna libra.",
          "ty": false,
          "pron": "dhat iz wan paund"
        },
        {
          "who": "Ty",
          "en": "Here you are.",
          "cs": "Tady je.",
          "ty": true,
          "pron": "hie jú e",
          "wrong": [
            "Thank you, I am late.",
            "Yes, four days."
          ]
        }
      ]
    },
    {
      "id": "d13",
      "title": "V taxíku",
      "lines": [
        {
          "who": "Řidič",
          "en": "Good evening. Where to?",
          "cs": "Dobrý večer. Kam to bude?",
          "ty": false,
          "pron": "gud ÍVning weə tu"
        },
        {
          "who": "Ty",
          "en": "To the airport, please.",
          "cs": "Na letiště, prosím.",
          "ty": true,
          "pron": "tu dhe EApót plíz",
          "wrong": [
            "To the station, in five minutes.",
            "I am going home by bus."
          ]
        },
        {
          "who": "Řidič",
          "en": "OK. Do you have a lot of luggage?",
          "cs": "Dobře. Máte hodně zavazadel?",
          "ty": false,
          "pron": "ouKEJ dú jú hev e lot ov LAgidž"
        },
        {
          "who": "Ty",
          "en": "Just one bag.",
          "cs": "Jen jedno zavazadlo.",
          "ty": true,
          "pron": "džast wan beg",
          "wrong": [
            "Yes, a table for two.",
            "No, I am a student."
          ]
        },
        {
          "who": "Řidič",
          "en": "It takes about twenty minutes.",
          "cs": "Trvá to asi dvacet minut.",
          "ty": false,
          "pron": "it tejks eBAUT TWENti MInits"
        },
        {
          "who": "Ty",
          "en": "Can you stop here, please?",
          "cs": "Můžete tady zastavit, prosím?",
          "ty": true,
          "pron": "ken jú stop hie plíz",
          "wrong": [
            "Can you open the window?",
            "Where is the airport?"
          ]
        },
        {
          "who": "Řidič",
          "en": "Of course. That is fifteen pounds.",
          "cs": "Samozřejmě. To je patnáct liber.",
          "ty": false,
          "pron": "ov kós dhat iz fifTÍN paundz"
        },
        {
          "who": "Ty",
          "en": "Here is twenty. Keep the change.",
          "cs": "Tady je dvacet. Drobné si nechte.",
          "ty": true,
          "pron": "hie iz TWENti kíp dhe čejndž",
          "wrong": [
            "Here is my passport.",
            "Here is a stamp."
          ]
        }
      ]
    },
    {
      "id": "d14",
      "title": "Telefonát kamarádovi",
      "lines": [
        {
          "who": "Ben",
          "en": "Hello?",
          "cs": "Haló?",
          "ty": false,
          "pron": "heLOU"
        },
        {
          "who": "Ty",
          "en": "Hi Ben, it is Tom.",
          "cs": "Ahoj Bene, tady Tom.",
          "ty": true,
          "pron": "haj ben it iz tom",
          "wrong": [
            "Hello, my name is Ben.",
            "Goodbye, Ben."
          ]
        },
        {
          "who": "Ben",
          "en": "Hi Tom! How are you?",
          "cs": "Ahoj Tome! Jak se máš?",
          "ty": false,
          "pron": "haj tom hau e jú"
        },
        {
          "who": "Ty",
          "en": "I am fine, thanks. Are you free on Saturday?",
          "cs": "Dobře, díky. Máš v sobotu čas?",
          "ty": true,
          "pron": "aj em fajn thenks e jú frí on SEtedej",
          "wrong": [
            "I am a teacher, thanks.",
            "Yes, I am free, thanks."
          ]
        },
        {
          "who": "Ben",
          "en": "Yes, I am free. What do you want to do?",
          "cs": "Ano, mám čas. Co chceš dělat?",
          "ty": false,
          "pron": "jes aj em frí wot dú jú wont tu dú"
        },
        {
          "who": "Ty",
          "en": "Let us go to the cinema.",
          "cs": "Pojďme do kina.",
          "ty": true,
          "pron": "let as gou tu dhe SINime",
          "wrong": [
            "I go to school by bus.",
            "Let us go to bed."
          ]
        },
        {
          "who": "Ben",
          "en": "Good idea! At what time?",
          "cs": "Dobrý nápad! V kolik?",
          "ty": false,
          "pron": "gud ajDIe et wot tajm"
        },
        {
          "who": "Ty",
          "en": "At seven o'clock.",
          "cs": "V sedm hodin.",
          "ty": true,
          "pron": "et SEvn eKLOK",
          "wrong": [
            "At the cinema.",
            "On Saturday."
          ]
        }
      ]
    },
    {
      "id": "d15",
      "title": "V autobuse",
      "lines": [
        {
          "who": "Ty",
          "en": "Excuse me, does this bus go to the centre?",
          "cs": "Promiňte, jede tento autobus do centra?",
          "ty": true,
          "pron": "ikSKJÚZ mí daz dhis bas gou tu dhe SENte",
          "wrong": [
            "Excuse me, I am a student.",
            "Excuse me, where is my hotel?"
          ]
        },
        {
          "who": "Řidič",
          "en": "Yes, it does.",
          "cs": "Ano, jede.",
          "ty": false,
          "pron": "jes it daz"
        },
        {
          "who": "Ty",
          "en": "A ticket, please.",
          "cs": "Jízdenku, prosím.",
          "ty": true,
          "pron": "e TIkit plíz",
          "wrong": [
            "A table, please.",
            "A bus, please."
          ]
        },
        {
          "who": "Řidič",
          "en": "Two pounds, please.",
          "cs": "Dvě libry, prosím.",
          "ty": false,
          "pron": "tú paundz plíz"
        },
        {
          "who": "Ty",
          "en": "Here you are. Can you tell me when to get off?",
          "cs": "Tady je. Můžete mi říct, kdy mám vystoupit?",
          "ty": true,
          "pron": "hie jú e ken jú tel mí wen tu get of",
          "wrong": [
            "Here you are. Can you tell me your name?",
            "Here you are. I am from Prague."
          ]
        },
        {
          "who": "Řidič",
          "en": "Yes, of course. It is the fifth stop.",
          "cs": "Ano, samozřejmě. Je to pátá zastávka.",
          "ty": false,
          "pron": "jes ov kós it iz dhe fifth stop"
        },
        {
          "who": "Ty",
          "en": "Thank you very much.",
          "cs": "Moc děkuji.",
          "ty": true,
          "pron": "thenk jú VEri mač",
          "wrong": [
            "The fifth bus, please.",
            "Yes, I like the bus."
          ]
        }
      ]
    },
    {
      "id": "d16",
      "title": "Ztracená věc",
      "lines": [
        {
          "who": "Úředník",
          "en": "Good afternoon. Can I help you?",
          "cs": "Dobré odpoledne. Mohu vám pomoci?",
          "ty": false,
          "pron": "gud áfteNÚN ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Yes, I have lost my bag.",
          "cs": "Ano, ztratil jsem tašku.",
          "ty": true,
          "pron": "jes aj hev lost maj beg",
          "wrong": [
            "Yes, I have a new bag.",
            "No, I am lost."
          ]
        },
        {
          "who": "Úředník",
          "en": "What colour is it?",
          "cs": "Jaké je barvy?",
          "ty": false,
          "pron": "wot KAle iz it"
        },
        {
          "who": "Ty",
          "en": "It is black and small.",
          "cs": "Je černá a malá.",
          "ty": true,
          "pron": "it iz blek end smól",
          "wrong": [
            "It is Thursday.",
            "It is in the station."
          ]
        },
        {
          "who": "Úředník",
          "en": "Where did you lose it?",
          "cs": "Kde jste ji ztratil?",
          "ty": false,
          "pron": "weə did jú lúz it"
        },
        {
          "who": "Ty",
          "en": "I think on the train.",
          "cs": "Myslím, že ve vlaku.",
          "ty": true,
          "pron": "aj think on dhe trejn",
          "wrong": [
            "I think it is twenty pounds.",
            "I think I am tired."
          ]
        },
        {
          "who": "Úředník",
          "en": "What is your phone number?",
          "cs": "Jaké je vaše telefonní číslo?",
          "ty": false,
          "pron": "wot iz jó foun NAmbe"
        },
        {
          "who": "Ty",
          "en": "It is zero seven seven, one two three.",
          "cs": "Je to nula sedm sedm, jedna dva tři.",
          "ty": true,
          "pron": "it iz ZIErou SEvn SEvn wan tú thrí",
          "wrong": [
            "It is Tom Black.",
            "It is a black bag."
          ]
        }
      ]
    },
    {
      "id": "d17",
      "title": "V kině",
      "lines": [
        {
          "who": "Pokladní",
          "en": "Hello. Which film would you like to see?",
          "cs": "Dobrý den. Na který film chcete jít?",
          "ty": false,
          "pron": "heLOU wič film wud jú lajk tu sí"
        },
        {
          "who": "Ty",
          "en": "Two tickets for the nine o'clock film, please.",
          "cs": "Dvě vstupenky na film v devět, prosím.",
          "ty": true,
          "pron": "tú TIkits fo dhe najn eKLOK film plíz",
          "wrong": [
            "Two coffees for the nine o'clock bus, please.",
            "A return ticket to Oxford, please."
          ]
        },
        {
          "who": "Pokladní",
          "en": "That is eighteen pounds.",
          "cs": "To je osmnáct liber.",
          "ty": false,
          "pron": "dhat iz ejTÍN paundz"
        },
        {
          "who": "Ty",
          "en": "Can I pay by card?",
          "cs": "Mohu platit kartou?",
          "ty": true,
          "pron": "ken aj pej baj kád",
          "wrong": [
            "Can I have the menu?",
            "Can I have the key?"
          ]
        },
        {
          "who": "Pokladní",
          "en": "Yes. Here are your tickets. Screen four.",
          "cs": "Ano. Tady jsou vaše vstupenky. Sál čtyři.",
          "ty": false,
          "pron": "jes hie e jó TIkits skrín fó"
        },
        {
          "who": "Ty",
          "en": "Where is screen four?",
          "cs": "Kde je sál čtyři?",
          "ty": true,
          "pron": "weə iz skrín fó",
          "wrong": [
            "Where is the station?",
            "What time is it?"
          ]
        },
        {
          "who": "Pokladní",
          "en": "Go straight and turn right.",
          "cs": "Jděte rovně a odbočte doprava.",
          "ty": false,
          "pron": "gou strejt end tén rajt"
        },
        {
          "who": "Ty",
          "en": "Thank you. Enjoy the film!",
          "cs": "Děkuji. Užijte si film!",
          "ty": true,
          "pron": "thenk jú inDŽOJ dhe film",
          "wrong": [
            "Thank you. Goodbye, doctor.",
            "Sorry, I am late."
          ]
        }
      ]
    },
    {
      "id": "d18",
      "title": "Na trhu",
      "lines": [
        {
          "who": "Prodejce",
          "en": "Good morning! Fresh apples and oranges!",
          "cs": "Dobré ráno! Čerstvá jablka a pomeranče!",
          "ty": false,
          "pron": "gud MÓning freš EPlz end Oridžiz"
        },
        {
          "who": "Ty",
          "en": "How much are the apples?",
          "cs": "Kolik stojí jablka?",
          "ty": true,
          "pron": "hau mač e dhe EPlz",
          "wrong": [
            "How old are the apples?",
            "Where are the apples from?"
          ]
        },
        {
          "who": "Prodejce",
          "en": "Two pounds a kilo.",
          "cs": "Dvě libry za kilo.",
          "ty": false,
          "pron": "tú paundz e KÍlou"
        },
        {
          "who": "Ty",
          "en": "I will take two kilos, please.",
          "cs": "Vezmu si dvě kila, prosím.",
          "ty": true,
          "pron": "aj wil tejk tú KÍlouz plíz",
          "wrong": [
            "I will take two pounds, please.",
            "Yes, I like apples."
          ]
        },
        {
          "who": "Prodejce",
          "en": "Anything else?",
          "cs": "Ještě něco?",
          "ty": false,
          "pron": "ENithing els"
        },
        {
          "who": "Ty",
          "en": "Yes, some oranges.",
          "cs": "Ano, nějaké pomeranče.",
          "ty": true,
          "pron": "jes sam Oridžiz",
          "wrong": [
            "Yes, it is two pounds.",
            "No, I am from Spain."
          ]
        },
        {
          "who": "Prodejce",
          "en": "That is seven pounds in total.",
          "cs": "To je celkem sedm liber.",
          "ty": false,
          "pron": "dhat iz SEvn paundz in TOUtl"
        },
        {
          "who": "Ty",
          "en": "Here you are. Have a nice day!",
          "cs": "Tady je. Hezký den!",
          "ty": true,
          "pron": "hie jú e hev e najs dej",
          "wrong": [
            "Here you are. Goodbye, doctor.",
            "Here you are. Good night!"
          ]
        }
      ]
    },
    {
      "id": "d19",
      "title": "Výměna peněz",
      "lines": [
        {
          "who": "Úředník",
          "en": "Good morning. How can I help you?",
          "cs": "Dobré ráno. Jak vám mohu pomoci?",
          "ty": false,
          "pron": "gud MÓning hau ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "I want to change money, please.",
          "cs": "Chci vyměnit peníze, prosím.",
          "ty": true,
          "pron": "aj wont tu čejndž MAni plíz",
          "wrong": [
            "I want to send money to Prague.",
            "I want to change my room."
          ]
        },
        {
          "who": "Úředník",
          "en": "OK. How much?",
          "cs": "Dobře. Kolik?",
          "ty": false,
          "pron": "ouKEJ hau mač"
        },
        {
          "who": "Ty",
          "en": "Two hundred euros.",
          "cs": "Dvě stě eur.",
          "ty": true,
          "pron": "tú HANdred JUrouz",
          "wrong": [
            "Two hundred years.",
            "Two hundred pounds, please."
          ]
        },
        {
          "who": "Úředník",
          "en": "Do you have your passport?",
          "cs": "Máte u sebe pas?",
          "ty": false,
          "pron": "dú jú hev jó PÁSpót"
        },
        {
          "who": "Ty",
          "en": "Yes, here it is.",
          "cs": "Ano, tady je.",
          "ty": true,
          "pron": "jes hie it iz",
          "wrong": [
            "Yes, I have a new bag.",
            "No, I am from Prague."
          ]
        },
        {
          "who": "Úředník",
          "en": "OK. That is one hundred and seventy pounds.",
          "cs": "Dobře. To je sto sedmdesát liber.",
          "ty": false,
          "pron": "ouKEJ dhat iz wan HANdred end SEvnti paundz"
        },
        {
          "who": "Ty",
          "en": "Thank you very much.",
          "cs": "Moc děkuji.",
          "ty": true,
          "pron": "thenk jú VEri mač",
          "wrong": [
            "Sorry, it is a lot.",
            "Yes, it is a good bank."
          ]
        }
      ]
    },
    {
      "id": "d20",
      "title": "Pozvání na návštěvu",
      "lines": [
        {
          "who": "Anna",
          "en": "Tom, would you like to come to dinner on Friday?",
          "cs": "Tome, nechtěl bys přijít na večeři v pátek?",
          "ty": false,
          "pron": "tom wud jú lajk tu kam tu DINe on FRAJdej"
        },
        {
          "who": "Ty",
          "en": "Yes, I would love to. Thank you for the invitation.",
          "cs": "Ano, moc rád. Děkuji za pozvání.",
          "ty": true,
          "pron": "jes aj wud lav tu thenk jú fo dhe inviTEJšn",
          "wrong": [
            "Yes, I like dinner on Friday.",
            "No, thank you. I am a doctor."
          ]
        },
        {
          "who": "Anna",
          "en": "Great. Do you eat meat?",
          "cs": "Skvělé. Jíš maso?",
          "ty": false,
          "pron": "grejt dú jú ít mít"
        },
        {
          "who": "Ty",
          "en": "Yes, I do. But I do not like fish.",
          "cs": "Ano, jím. Ale nemám rád ryby.",
          "ty": true,
          "pron": "jes aj dú bat aj dú not lajk fiš",
          "wrong": [
            "Yes, I have a dog.",
            "No, I am a student."
          ]
        },
        {
          "who": "Anna",
          "en": "OK. Come at seven.",
          "cs": "Dobře. Přijď v sedm.",
          "ty": false,
          "pron": "ouKEJ kam et SEvn"
        },
        {
          "who": "Ty",
          "en": "Can I bring something?",
          "cs": "Můžu něco přinést?",
          "ty": true,
          "pron": "ken aj bring SAMthing",
          "wrong": [
            "Can I have the menu?",
            "Can I pay by card?"
          ]
        },
        {
          "who": "Anna",
          "en": "Just some juice, please.",
          "cs": "Jen nějaký džus, prosím.",
          "ty": false,
          "pron": "džast sam džús plíz"
        },
        {
          "who": "Ty",
          "en": "OK, see you on Friday!",
          "cs": "Dobře, uvidíme se v pátek!",
          "ty": true,
          "pron": "ouKEJ sí jú on FRAJdej",
          "wrong": [
            "OK, goodbye, Anna.",
            "OK, see you at the airport!"
          ]
        }
      ]
    },
    {
      "id": "d21",
      "title": "Plány na víkend",
      "lines": [
        {
          "who": "Ben",
          "en": "What are you doing at the weekend?",
          "cs": "Co děláš o víkendu?",
          "ty": false,
          "pron": "wot e jú DÚing et dhe wíkEND"
        },
        {
          "who": "Ty",
          "en": "I am going to the park with my family.",
          "cs": "Jdu s rodinou do parku.",
          "ty": true,
          "pron": "aj em GOUing tu dhe pák widh maj FEmli",
          "wrong": [
            "I am going to work on Saturday.",
            "I live in a park."
          ]
        },
        {
          "who": "Ben",
          "en": "Nice! What is the weather like?",
          "cs": "Hezké! Jaké je počasí?",
          "ty": false,
          "pron": "najs wot iz dhe WEdhe lajk"
        },
        {
          "who": "Ty",
          "en": "It is sunny and warm.",
          "cs": "Je slunečno a teplo.",
          "ty": true,
          "pron": "it iz SAni end wóm",
          "wrong": [
            "It is Saturday.",
            "It is a nice park."
          ]
        },
        {
          "who": "Ben",
          "en": "Can I come too?",
          "cs": "Můžu jít taky?",
          "ty": false,
          "pron": "ken aj kam tú"
        },
        {
          "who": "Ty",
          "en": "Yes, of course. We meet at ten.",
          "cs": "Ano, samozřejmě. Sejdeme se v deset.",
          "ty": true,
          "pron": "jes ov kós wí mít et ten",
          "wrong": [
            "Yes, it is warm.",
            "No, I am from Prague."
          ]
        },
        {
          "who": "Ben",
          "en": "Great. Where?",
          "cs": "Skvělé. Kde?",
          "ty": false,
          "pron": "grejt weə"
        },
        {
          "who": "Ty",
          "en": "At the main gate of the park.",
          "cs": "U hlavní brány parku.",
          "ty": true,
          "pron": "et dhe mejn gejt ov dhe pák",
          "wrong": [
            "At ten o'clock.",
            "In the cinema."
          ]
        }
      ]
    },
    {
      "id": "d22",
      "title": "Moje rodina",
      "lines": [
        {
          "who": "Anna",
          "en": "Do you have a big family?",
          "cs": "Máš velkou rodinu?",
          "ty": false,
          "pron": "dú jú hev e big FEmli"
        },
        {
          "who": "Ty",
          "en": "Yes. I have two brothers and a sister.",
          "cs": "Ano. Mám dva bratry a sestru.",
          "ty": true,
          "pron": "jes aj hev tú BRAdhez end e SISte",
          "wrong": [
            "Yes. I have two years.",
            "No, I am a student."
          ]
        },
        {
          "who": "Anna",
          "en": "How old is your sister?",
          "cs": "Kolik je tvé sestře let?",
          "ty": false,
          "pron": "hau ould iz jó SISte"
        },
        {
          "who": "Ty",
          "en": "She is ten years old.",
          "cs": "Je jí deset let.",
          "ty": true,
          "pron": "ší iz ten jiez ould",
          "wrong": [
            "She is a teacher.",
            "She has ten brothers."
          ]
        },
        {
          "who": "Anna",
          "en": "And what do your parents do?",
          "cs": "A co dělají tví rodiče?",
          "ty": false,
          "pron": "end wot dú jó PEerents dú"
        },
        {
          "who": "Ty",
          "en": "My mother is a teacher and my father is a doctor.",
          "cs": "Moje máma je učitelka a táta lékař.",
          "ty": true,
          "pron": "maj MAdhe iz e TÍče end maj FÁdhe iz e DOKte",
          "wrong": [
            "My mother is Czech and I live in Prague.",
            "My mother is ten years old."
          ]
        },
        {
          "who": "Anna",
          "en": "That is interesting!",
          "cs": "To je zajímavé!",
          "ty": false,
          "pron": "dhat iz INtresting"
        },
        {
          "who": "Ty",
          "en": "And you? Do you have a sister?",
          "cs": "A ty? Máš sestru?",
          "ty": true,
          "pron": "end jú dú jú hev e SISte",
          "wrong": [
            "And you? How old are you?",
            "And you? Have a nice day!"
          ]
        }
      ]
    },
    {
      "id": "d23",
      "title": "První den v práci",
      "lines": [
        {
          "who": "Šéf",
          "en": "Good morning. You must be Tom.",
          "cs": "Dobré ráno. Vy musíte být Tom.",
          "ty": false,
          "pron": "gud MÓning jú mast bí tom"
        },
        {
          "who": "Ty",
          "en": "Yes, I am. Nice to meet you.",
          "cs": "Ano, jsem. Těší mě.",
          "ty": true,
          "pron": "jes aj em najs tu mít jú",
          "wrong": [
            "Yes, I am. Goodbye.",
            "No, I am from Spain."
          ]
        },
        {
          "who": "Šéf",
          "en": "Welcome! Let me show you the office.",
          "cs": "Vítejte! Ukážu vám kancelář.",
          "ty": false,
          "pron": "WELkem let mí šou jú dhe Ofis"
        },
        {
          "who": "Ty",
          "en": "Thank you. Where can I put my coat?",
          "cs": "Děkuji. Kam si můžu dát kabát?",
          "ty": true,
          "pron": "thenk jú weə ken aj put maj kout",
          "wrong": [
            "Thank you. Where is the airport?",
            "Thank you. I am a teacher."
          ]
        },
        {
          "who": "Šéf",
          "en": "Here. And this is your desk.",
          "cs": "Tady. A tohle je váš stůl.",
          "ty": false,
          "pron": "hie end dhis iz jó desk"
        },
        {
          "who": "Ty",
          "en": "Great. What time is lunch?",
          "cs": "Skvělé. V kolik je oběd?",
          "ty": true,
          "pron": "grejt wot tajm iz lanč",
          "wrong": [
            "Great. What time is breakfast?",
            "Great. How much is it?"
          ]
        },
        {
          "who": "Šéf",
          "en": "At half past twelve.",
          "cs": "V půl jedné.",
          "ty": false,
          "pron": "et háf pást twelv"
        },
        {
          "who": "Ty",
          "en": "Thank you. I am happy to be here.",
          "cs": "Děkuji. Jsem rád, že tu jsem.",
          "ty": true,
          "pron": "thenk jú aj em HEpi tu bí hie",
          "wrong": [
            "Thank you. I am happy to be late.",
            "Thank you. I live here."
          ]
        }
      ]
    },
    {
      "id": "d24",
      "title": "Problém v hotelovém pokoji",
      "lines": [
        {
          "who": "Recepční",
          "en": "Reception. How can I help you?",
          "cs": "Recepce. Jak vám mohu pomoci?",
          "ty": false,
          "pron": "riSEPšn hau ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Hello. There is no hot water in my room.",
          "cs": "Dobrý den. V pokoji není teplá voda.",
          "ty": true,
          "pron": "heLOU dheə iz nou hot WÓte in maj rúm",
          "wrong": [
            "Hello. I have a reservation.",
            "Hello. The water is very good."
          ]
        },
        {
          "who": "Recepční",
          "en": "I am sorry. What is your room number?",
          "cs": "Omlouvám se. Jaké je číslo vašeho pokoje?",
          "ty": false,
          "pron": "aj em SOri wot iz jó rúm NAmbe"
        },
        {
          "who": "Ty",
          "en": "It is room twelve.",
          "cs": "Je to pokoj dvanáct.",
          "ty": true,
          "pron": "it iz rúm twelv",
          "wrong": [
            "It is twelve pounds.",
            "It is on Friday."
          ]
        },
        {
          "who": "Recepční",
          "en": "We will send someone in ten minutes.",
          "cs": "Za deset minut někoho pošleme.",
          "ty": false,
          "pron": "wí wil send SAMwan in ten MInits"
        },
        {
          "who": "Ty",
          "en": "OK. Can I also have two towels?",
          "cs": "Dobře. A mohu dostat dva ručníky?",
          "ty": true,
          "pron": "ouKEJ ken aj ÓLsou hev tú TAUelz",
          "wrong": [
            "OK. Can I also have two tickets?",
            "OK. Can I also have the bill?"
          ]
        },
        {
          "who": "Recepční",
          "en": "Yes, of course.",
          "cs": "Ano, samozřejmě.",
          "ty": false,
          "pron": "jes ov kós"
        },
        {
          "who": "Ty",
          "en": "Thank you very much.",
          "cs": "Moc děkuji.",
          "ty": true,
          "pron": "thenk jú VEri mač",
          "wrong": [
            "I am sorry, I am late.",
            "Yes, of course."
          ]
        }
      ]
    },
    {
      "id": "d25",
      "title": "Objednávka pizzy telefonem",
      "lines": [
        {
          "who": "Pizzerie",
          "en": "Hello, Pizza House.",
          "cs": "Dobrý den, Pizza House.",
          "ty": false,
          "pron": "heLOU PÍtse haus"
        },
        {
          "who": "Ty",
          "en": "Hello. I would like a pizza, please.",
          "cs": "Dobrý den. Chtěl bych pizzu, prosím.",
          "ty": true,
          "pron": "heLOU aj wud lajk e PÍtse plíz",
          "wrong": [
            "Hello. I would like a table, please.",
            "Hello. I am a pizza."
          ]
        },
        {
          "who": "Pizzerie",
          "en": "Which one?",
          "cs": "Kterou?",
          "ty": false,
          "pron": "wič wan"
        },
        {
          "who": "Ty",
          "en": "A big cheese pizza.",
          "cs": "Velkou sýrovou pizzu.",
          "ty": true,
          "pron": "e big číz PÍtse",
          "wrong": [
            "Yes, a big one.",
            "A big table for two."
          ]
        },
        {
          "who": "Pizzerie",
          "en": "Anything to drink?",
          "cs": "Něco k pití?",
          "ty": false,
          "pron": "ENithing tu drink"
        },
        {
          "who": "Ty",
          "en": "Yes, a bottle of water.",
          "cs": "Ano, láhev vody.",
          "ty": true,
          "pron": "jes e BOtl ov WÓte",
          "wrong": [
            "Yes, a big pizza.",
            "No, I live in Prague."
          ]
        },
        {
          "who": "Pizzerie",
          "en": "What is your address?",
          "cs": "Jaká je vaše adresa?",
          "ty": false,
          "pron": "wot iz jó eDRES"
        },
        {
          "who": "Ty",
          "en": "Ten Green Street.",
          "cs": "Green Street deset.",
          "ty": true,
          "pron": "ten grín strít",
          "wrong": [
            "Ten pounds.",
            "Ten o'clock."
          ]
        }
      ]
    },
    {
      "id": "d26",
      "title": "Sport",
      "lines": [
        {
          "who": "Ben",
          "en": "Do you play football?",
          "cs": "Hraješ fotbal?",
          "ty": false,
          "pron": "dú jú plej FUTból"
        },
        {
          "who": "Ty",
          "en": "Yes, I play every Sunday.",
          "cs": "Ano, hraji každou neděli.",
          "ty": true,
          "pron": "jes aj plej EVri SANdej",
          "wrong": [
            "Yes, I watch the film on Sunday.",
            "No, I am from Spain."
          ]
        },
        {
          "who": "Ben",
          "en": "Great! Which team do you play for?",
          "cs": "Skvělé! Za který tým hraješ?",
          "ty": false,
          "pron": "grejt wič tím dú jú plej fo"
        },
        {
          "who": "Ty",
          "en": "I play for a small team in my town.",
          "cs": "Hraji za malý tým ve svém městě.",
          "ty": true,
          "pron": "aj plej fo e smól tím in maj taun",
          "wrong": [
            "I play at nine o'clock.",
            "I play every Sunday."
          ]
        },
        {
          "who": "Ben",
          "en": "Can I play with you next week?",
          "cs": "Můžu příští týden hrát s vámi?",
          "ty": false,
          "pron": "ken aj plej widh jú nekst wík"
        },
        {
          "who": "Ty",
          "en": "Yes, of course. We start at ten.",
          "cs": "Ano, samozřejmě. Začínáme v deset.",
          "ty": true,
          "pron": "jes ov kós wí stát et ten",
          "wrong": [
            "Yes, of course. We are from Prague.",
            "Yes, of course. It is ten pounds."
          ]
        },
        {
          "who": "Ben",
          "en": "Where is the pitch?",
          "cs": "Kde je hřiště?",
          "ty": false,
          "pron": "weə iz dhe pič"
        },
        {
          "who": "Ty",
          "en": "Behind the school.",
          "cs": "Za školou.",
          "ty": true,
          "pron": "biHAJND dhe skúl",
          "wrong": [
            "At ten o'clock.",
            "Next week."
          ]
        }
      ]
    },
    {
      "id": "d27",
      "title": "Narozeninová oslava",
      "lines": [
        {
          "who": "Anna",
          "en": "Hi Tom! Come in!",
          "cs": "Ahoj Tome! Pojď dál!",
          "ty": false,
          "pron": "haj tom kam in"
        },
        {
          "who": "Ty",
          "en": "Happy birthday, Anna! This is for you.",
          "cs": "Všechno nejlepší, Anno! Tohle je pro tebe.",
          "ty": true,
          "pron": "HEpi BÉTHdej ENe dhis iz fo jú",
          "wrong": [
            "Happy Christmas, Anna! I am from Prague.",
            "Good night, Anna! This is for you."
          ]
        },
        {
          "who": "Anna",
          "en": "Thank you! That is a lovely present.",
          "cs": "Děkuji! To je krásný dárek.",
          "ty": false,
          "pron": "thenk jú dhat iz e LAvli PREznt"
        },
        {
          "who": "Ty",
          "en": "I hope you like it.",
          "cs": "Doufám, že se ti líbí.",
          "ty": true,
          "pron": "aj houp jú lajk it",
          "wrong": [
            "I hope it is a lovely day.",
            "I hope you are twenty."
          ]
        },
        {
          "who": "Anna",
          "en": "Would you like some cake?",
          "cs": "Dáš si dort?",
          "ty": false,
          "pron": "wud jú lajk sam kejk"
        },
        {
          "who": "Ty",
          "en": "Yes, please. It looks delicious.",
          "cs": "Ano, prosím. Vypadá výborně.",
          "ty": true,
          "pron": "jes plíz it luks diLIšes",
          "wrong": [
            "Yes, please. It is ten o'clock.",
            "No, thank you. It is my birthday."
          ]
        },
        {
          "who": "Anna",
          "en": "Do you want something to drink?",
          "cs": "Chceš něco k pití?",
          "ty": false,
          "pron": "dú jú wont SAMthing tu drink"
        },
        {
          "who": "Ty",
          "en": "Orange juice, please.",
          "cs": "Pomerančový džus, prosím.",
          "ty": true,
          "pron": "Oridž džús plíz",
          "wrong": [
            "Yes, the cake, please.",
            "Happy birthday!"
          ]
        }
      ]
    },
    {
      "id": "d28",
      "title": "V jazykovém kurzu",
      "lines": [
        {
          "who": "Učitelka",
          "en": "Good morning, everyone. Please sit down.",
          "cs": "Dobré ráno všem. Posaďte se, prosím.",
          "ty": false,
          "pron": "gud MÓning EVriwan plíz sit daun"
        },
        {
          "who": "Ty",
          "en": "Good morning, teacher.",
          "cs": "Dobré ráno, paní učitelko.",
          "ty": true,
          "pron": "gud MÓning TÍče",
          "wrong": [
            "Good night, teacher.",
            "Goodbye, teacher."
          ]
        },
        {
          "who": "Učitelka",
          "en": "Tom, can you read this word?",
          "cs": "Tome, umíš přečíst toto slovo?",
          "ty": false,
          "pron": "tom ken jú rít dhis wéd"
        },
        {
          "who": "Ty",
          "en": "Sorry, I do not understand.",
          "cs": "Promiňte, nerozumím.",
          "ty": true,
          "pron": "SOri aj dú not andeSTEND",
          "wrong": [
            "Sorry, I am a student.",
            "Yes, it is a word."
          ]
        },
        {
          "who": "Učitelka",
          "en": "Of course. Can you repeat after me?",
          "cs": "Samozřejmě. Můžeš to opakovat po mně?",
          "ty": false,
          "pron": "ov kós ken jú riPÍT ÁFte mí"
        },
        {
          "who": "Ty",
          "en": "Yes. Can you speak slowly, please?",
          "cs": "Ano. Můžete mluvit pomalu, prosím?",
          "ty": true,
          "pron": "jes ken jú spík SLOUli plíz",
          "wrong": [
            "Yes. Can you speak Czech, please?",
            "Yes. Can I have the bill?"
          ]
        },
        {
          "who": "Učitelka",
          "en": "Of course. Very good!",
          "cs": "Samozřejmě. Velmi dobře!",
          "ty": false,
          "pron": "ov kós VEri gud"
        },
        {
          "who": "Ty",
          "en": "Thank you. English is difficult.",
          "cs": "Děkuji. Angličtina je těžká.",
          "ty": true,
          "pron": "thenk jú INglish iz DIfikalt",
          "wrong": [
            "Thank you. I am difficult.",
            "Sorry, I do not like school."
          ]
        }
      ]
    },
    {
      "id": "d29",
      "title": "Domluvit si schůzku",
      "lines": [
        {
          "who": "Recepční",
          "en": "Dr Smith's office. How can I help you?",
          "cs": "Ordinace doktora Smithe. Jak vám mohu pomoci?",
          "ty": false,
          "pron": "DOKte smiths Ofis hau ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Hello. I would like to make an appointment.",
          "cs": "Dobrý den. Chtěl bych se objednat.",
          "ty": true,
          "pron": "heLOU aj wud lajk tu mejk en ePOJNTment",
          "wrong": [
            "Hello. I would like a table for two.",
            "Hello. I have a headache, goodbye."
          ]
        },
        {
          "who": "Recepční",
          "en": "When would you like to come?",
          "cs": "Kdy byste chtěl přijít?",
          "ty": false,
          "pron": "wen wud jú lajk tu kam"
        },
        {
          "who": "Ty",
          "en": "Is Tuesday morning possible?",
          "cs": "Je možné úterý ráno?",
          "ty": true,
          "pron": "iz TJÚZdej MÓning POsebl",
          "wrong": [
            "Yes, I have a headache.",
            "Tuesday is a nice day."
          ]
        },
        {
          "who": "Recepční",
          "en": "Yes. At nine o'clock?",
          "cs": "Ano. V devět hodin?",
          "ty": false,
          "pron": "jes et najn eKLOK"
        },
        {
          "who": "Ty",
          "en": "Yes, that is fine.",
          "cs": "Ano, to je v pořádku.",
          "ty": true,
          "pron": "jes dhat iz fajn",
          "wrong": [
            "Yes, it is Tuesday.",
            "No, I am a doctor."
          ]
        },
        {
          "who": "Recepční",
          "en": "What is your name, please?",
          "cs": "Jak se jmenujete, prosím?",
          "ty": false,
          "pron": "wot iz jó nejm plíz"
        },
        {
          "who": "Ty",
          "en": "Tom Black.",
          "cs": "Tom Black.",
          "ty": true,
          "pron": "tom blek",
          "wrong": [
            "Nine o'clock.",
            "I have a headache."
          ]
        }
      ]
    },
    {
      "id": "d30",
      "title": "Odjezd z hotelu",
      "lines": [
        {
          "who": "Recepční",
          "en": "Good morning. Are you leaving today?",
          "cs": "Dobré ráno. Dnes odjíždíte?",
          "ty": false,
          "pron": "gud MÓning e jú LÍving teDEJ"
        },
        {
          "who": "Ty",
          "en": "Yes. I would like to pay the bill, please.",
          "cs": "Ano. Chtěl bych zaplatit účet, prosím.",
          "ty": true,
          "pron": "jes aj wud lajk tu pej dhe bil plíz",
          "wrong": [
            "Yes. I would like a reservation, please.",
            "Yes. I would like breakfast, please."
          ]
        },
        {
          "who": "Recepční",
          "en": "Of course. Room twelve?",
          "cs": "Samozřejmě. Pokoj dvanáct?",
          "ty": false,
          "pron": "ov kós rúm twelv"
        },
        {
          "who": "Ty",
          "en": "Yes, that is right.",
          "cs": "Ano, to je správně.",
          "ty": true,
          "pron": "jes dhat iz rajt",
          "wrong": [
            "Yes, it is twelve pounds.",
            "No, I am lost."
          ]
        },
        {
          "who": "Recepční",
          "en": "That is two hundred pounds.",
          "cs": "To je dvě stě liber.",
          "ty": false,
          "pron": "dhat iz tú HANdred paundz"
        },
        {
          "who": "Ty",
          "en": "Can I pay by card?",
          "cs": "Mohu platit kartou?",
          "ty": true,
          "pron": "ken aj pej baj kád",
          "wrong": [
            "Can I pay by train?",
            "Can I pay the key?"
          ]
        },
        {
          "who": "Recepční",
          "en": "Yes, of course. Did you enjoy your stay?",
          "cs": "Ano, samozřejmě. Líbil se vám pobyt?",
          "ty": false,
          "pron": "jes ov kós did jú inDŽOJ jó stej"
        },
        {
          "who": "Ty",
          "en": "Yes, it was great. Thank you. Goodbye!",
          "cs": "Ano, bylo to skvělé. Děkuji. Na shledanou!",
          "ty": true,
          "pron": "jes it woz grejt thenk jú gudBAJ",
          "wrong": [
            "Yes, I was lost. Good morning!",
            "No, it was cold. See you tomorrow!"
          ]
        }
      ]
    },
    {
      "id": "d31",
      "title": "V pekárně",
      "lines": [
        {
          "who": "Prodavačka",
          "en": "Good morning. What would you like?",
          "cs": "Dobré ráno. Co si dáte?",
          "ty": false,
          "pron": "gud MÓning wot wud jú lajk"
        },
        {
          "who": "Ty",
          "en": "A loaf of bread, please.",
          "cs": "Bochník chleba, prosím.",
          "ty": true,
          "pron": "e louf ov bred plíz",
          "wrong": [
            "Good morning. I am fine.",
            "Yes, it is a nice shop."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "White or brown?",
          "cs": "Bílý, nebo tmavý?",
          "ty": false,
          "pron": "wajt ó braun"
        },
        {
          "who": "Ty",
          "en": "Brown, please.",
          "cs": "Tmavý, prosím.",
          "ty": true,
          "pron": "braun plíz",
          "wrong": [
            "Yes, I like bread.",
            "It is very good."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "Anything else?",
          "cs": "Ještě něco?",
          "ty": false,
          "pron": "ENithing els"
        },
        {
          "who": "Ty",
          "en": "Yes, two rolls, please.",
          "cs": "Ano, dvě housky, prosím.",
          "ty": true,
          "pron": "jes tú roulz plíz",
          "wrong": [
            "Brown, please.",
            "Yes, I have a bag."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "That is four pounds. Do you want a bag?",
          "cs": "To jsou čtyři libry. Chcete tašku?",
          "ty": false,
          "pron": "dhat iz fó paundz dú jú wont e beg"
        },
        {
          "who": "Ty",
          "en": "No, thank you. I have a bag.",
          "cs": "Ne, děkuji. Tašku mám.",
          "ty": true,
          "pron": "nou thenk jú aj hev e beg",
          "wrong": [
            "Yes, a loaf of bread.",
            "No, it is four o'clock."
          ]
        }
      ]
    },
    {
      "id": "d32",
      "title": "Nový soused",
      "lines": [
        {
          "who": "Soused",
          "en": "Hello! Are you my new neighbour?",
          "cs": "Dobrý den! Jste můj nový soused?",
          "ty": false,
          "pron": "heLOU e jú maj njú NEJbe"
        },
        {
          "who": "Ty",
          "en": "Yes, I live in number five.",
          "cs": "Ano, bydlím v čísle pět.",
          "ty": true,
          "pron": "jes aj liv in NAmbe fajv",
          "wrong": [
            "Yes, I am a teacher.",
            "Yes, he is my brother."
          ]
        },
        {
          "who": "Soused",
          "en": "Welcome! My name is John.",
          "cs": "Vítejte! Jmenuji se John.",
          "ty": false,
          "pron": "WELkem maj nejm iz džon"
        },
        {
          "who": "Ty",
          "en": "Nice to meet you, John. I am Tom.",
          "cs": "Těší mě, Johne. Já jsem Tom.",
          "ty": true,
          "pron": "najs tu mít jú džon aj em tom",
          "wrong": [
            "Nice to meet you. I am from Prague.",
            "Yes, welcome to my house."
          ]
        },
        {
          "who": "Soused",
          "en": "Do you live alone?",
          "cs": "Bydlíte sám?",
          "ty": false,
          "pron": "dú jú liv eLOUN"
        },
        {
          "who": "Ty",
          "en": "No, I live with my wife.",
          "cs": "Ne, bydlím s manželkou.",
          "ty": true,
          "pron": "nou aj liv widh maj wajf",
          "wrong": [
            "I work in a shop.",
            "It is a nice street."
          ]
        },
        {
          "who": "Soused",
          "en": "Come for tea on Sunday.",
          "cs": "Přijďte v neděli na čaj.",
          "ty": false,
          "pron": "kam fo tí on SANdej"
        },
        {
          "who": "Ty",
          "en": "Yes, please. Thank you!",
          "cs": "Ano, rád. Děkuji!",
          "ty": true,
          "pron": "jes plíz thenk jú",
          "wrong": [
            "Goodbye, see you tomorrow.",
            "I live in number five."
          ]
        }
      ]
    },
    {
      "id": "d33",
      "title": "U pokladny v supermarketu",
      "lines": [
        {
          "who": "Pokladní",
          "en": "Hello. Is that all?",
          "cs": "Dobrý den. To je vše?",
          "ty": false,
          "pron": "heLOU iz dhat ól"
        },
        {
          "who": "Ty",
          "en": "Yes, that is all.",
          "cs": "Ano, to je vše.",
          "ty": true,
          "pron": "jes dhat iz ól",
          "wrong": [
            "Yes, it is twelve pounds.",
            "No, I do not have a bag."
          ]
        },
        {
          "who": "Pokladní",
          "en": "That is twelve pounds fifty.",
          "cs": "To je dvanáct liber padesát.",
          "ty": false,
          "pron": "dhat iz twelv paundz FIfti"
        },
        {
          "who": "Ty",
          "en": "Here is twenty pounds.",
          "cs": "Tady je dvacet liber.",
          "ty": true,
          "pron": "hie iz TWENti paundz",
          "wrong": [
            "Thank you, it is twelve.",
            "Yes, I like this shop."
          ]
        },
        {
          "who": "Pokladní",
          "en": "Here is your change. Do you want the receipt?",
          "cs": "Tady je vaše drobné. Chcete účtenku?",
          "ty": false,
          "pron": "hie iz jó čejndž dú jú wont dhe riSÍT"
        },
        {
          "who": "Ty",
          "en": "No, thank you.",
          "cs": "Ne, děkuji.",
          "ty": true,
          "pron": "nou thenk jú",
          "wrong": [
            "Yes, I want a bag.",
            "Yes, it is twelve pounds."
          ]
        },
        {
          "who": "Pokladní",
          "en": "Have a nice day.",
          "cs": "Hezký den.",
          "ty": false,
          "pron": "hev e najs dej"
        },
        {
          "who": "Ty",
          "en": "Thank you, you too.",
          "cs": "Děkuji, vám také.",
          "ty": true,
          "pron": "thenk jú jú tú",
          "wrong": [
            "Yes, I have a nice bag.",
            "No, I am not hungry."
          ]
        }
      ]
    },
    {
      "id": "d34",
      "title": "Ve třídě",
      "lines": [
        {
          "who": "Učitel",
          "en": "Open your books at page ten, please.",
          "cs": "Otevřete knihy na straně deset, prosím.",
          "ty": false,
          "pron": "OUpn jó buks et pejdž ten plíz"
        },
        {
          "who": "Ty",
          "en": "Sorry, which page?",
          "cs": "Promiňte, na které straně?",
          "ty": true,
          "pron": "SOri wič pejdž",
          "wrong": [
            "Sorry, I am late.",
            "Yes, I have a book."
          ]
        },
        {
          "who": "Učitel",
          "en": "Page ten. Now write your name.",
          "cs": "Strana deset. Teď napište své jméno.",
          "ty": false,
          "pron": "pejdž ten nau rajt jó nejm"
        },
        {
          "who": "Ty",
          "en": "Sorry, I do not have a pen.",
          "cs": "Promiňte, nemám pero.",
          "ty": true,
          "pron": "SOri aj dú not hev e pen",
          "wrong": [
            "Yes, my name is Tom.",
            "Sorry, which page?"
          ]
        },
        {
          "who": "Učitel",
          "en": "Here is a pen. Is it OK now?",
          "cs": "Tady je pero. Je to teď v pořádku?",
          "ty": false,
          "pron": "hie iz e pen iz it ouKEJ nau"
        },
        {
          "who": "Ty",
          "en": "Yes, thank you.",
          "cs": "Ano, děkuji.",
          "ty": true,
          "pron": "jes thenk jú",
          "wrong": [
            "No, I do not know the page.",
            "Page ten, please."
          ]
        },
        {
          "who": "Učitel",
          "en": "Good. Your homework is on page eleven.",
          "cs": "Dobře. Váš domácí úkol je na straně jedenáct.",
          "ty": false,
          "pron": "gud jó HOUMwék iz on pejdž iLEvn"
        },
        {
          "who": "Ty",
          "en": "OK. See you tomorrow, teacher.",
          "cs": "Dobře. Uvidíme se zítra, pane učiteli.",
          "ty": true,
          "pron": "ouKEJ sí jú teMOrou TÍče",
          "wrong": [
            "OK. Good morning, teacher.",
            "Yes, page ten."
          ]
        }
      ]
    },
    {
      "id": "d35",
      "title": "Nákup dárku",
      "lines": [
        {
          "who": "Prodavač",
          "en": "Hello. Are you looking for something?",
          "cs": "Dobrý den. Hledáte něco?",
          "ty": false,
          "pron": "heLOU e jú LUking fo SAMthing"
        },
        {
          "who": "Ty",
          "en": "Yes, I need a present for my mother.",
          "cs": "Ano, potřebuji dárek pro maminku.",
          "ty": true,
          "pron": "jes aj nÍd e PREznt fo maj MAdhe",
          "wrong": [
            "Yes, I like presents.",
            "No, my mother is in London."
          ]
        },
        {
          "who": "Prodavač",
          "en": "What does she like?",
          "cs": "Co má ráda?",
          "ty": false,
          "pron": "wot daz ší lajk"
        },
        {
          "who": "Ty",
          "en": "She likes flowers and books.",
          "cs": "Má ráda květiny a knihy.",
          "ty": true,
          "pron": "ší lajks FLAUez end buks",
          "wrong": [
            "She is fifty years old.",
            "She lives in Prague."
          ]
        },
        {
          "who": "Prodavač",
          "en": "How about this scarf? It is fifteen pounds.",
          "cs": "Co takhle tenhle šátek? Stojí patnáct liber.",
          "ty": false,
          "pron": "hau eBAUT dhis skáf it iz fifTÍN paundz"
        },
        {
          "who": "Ty",
          "en": "It is lovely, but it is too expensive.",
          "cs": "Je krásný, ale je moc drahý.",
          "ty": true,
          "pron": "it iz LAvli bat it iz tú ikSPENsiv",
          "wrong": [
            "Yes, it is fifteen pounds.",
            "No, she is my mother."
          ]
        },
        {
          "who": "Prodavač",
          "en": "This book is only ten pounds.",
          "cs": "Tahle kniha stojí jen deset liber.",
          "ty": false,
          "pron": "dhis buk iz OUNli ten paundz"
        },
        {
          "who": "Ty",
          "en": "Perfect. Can you wrap it, please?",
          "cs": "Výborně. Můžete ji zabalit, prosím?",
          "ty": true,
          "pron": "PÉfikt ken jú rep it plíz",
          "wrong": [
            "Perfect. Can you help my mother?",
            "Perfect. It is a lovely scarf."
          ]
        }
      ]
    },
    {
      "id": "d36",
      "title": "Rodinná večeře doma",
      "lines": [
        {
          "who": "Máma",
          "en": "Dinner is ready! Come to the table.",
          "cs": "Večeře je hotová! Pojď ke stolu.",
          "ty": false,
          "pron": "DINe iz REdi kam tu dhe TEJbl"
        },
        {
          "who": "Ty",
          "en": "I am coming. What is for dinner?",
          "cs": "Už jdu. Co je k večeři?",
          "ty": true,
          "pron": "aj em KAming wot iz fo DINe",
          "wrong": [
            "Dinner is ready.",
            "Sorry, I am late, Mum."
          ]
        },
        {
          "who": "Máma",
          "en": "Chicken and potatoes. Is that OK?",
          "cs": "Kuře a brambory. Je to v pořádku?",
          "ty": false,
          "pron": "ČIkin end peTEJtouz iz dhat ouKEJ"
        },
        {
          "who": "Ty",
          "en": "Yes, I love chicken.",
          "cs": "Ano, mám kuře moc rád.",
          "ty": true,
          "pron": "jes aj lav ČIkin",
          "wrong": [
            "Yes, I am coming.",
            "Yes, it is at seven."
          ]
        },
        {
          "who": "Máma",
          "en": "Do you want more potatoes?",
          "cs": "Chceš ještě brambory?",
          "ty": false,
          "pron": "dú jú wont mó peTEJtouz"
        },
        {
          "who": "Ty",
          "en": "Yes, please. They are delicious.",
          "cs": "Ano, prosím. Jsou výborné.",
          "ty": true,
          "pron": "jes plíz dhej e diLIšes",
          "wrong": [
            "Yes, please. I am coming.",
            "No, I am coming."
          ]
        },
        {
          "who": "Máma",
          "en": "Can you wash the dishes later?",
          "cs": "Umyješ potom nádobí?",
          "ty": false,
          "pron": "ken jú woš dhe DIšiz LEJte"
        },
        {
          "who": "Ty",
          "en": "Of course, Mum.",
          "cs": "Samozřejmě, mami.",
          "ty": true,
          "pron": "ov kós mam",
          "wrong": [
            "Of course. I am hungry.",
            "Yes, it is delicious."
          ]
        }
      ]
    },
    {
      "id": "d37",
      "title": "Vyprávění o mém dni",
      "lines": [
        {
          "who": "Ben",
          "en": "Hi! How was your day?",
          "cs": "Ahoj! Jaký byl tvůj den?",
          "ty": false,
          "pron": "haj hau woz jó dej"
        },
        {
          "who": "Ty",
          "en": "It was good, thank you.",
          "cs": "Byl dobrý, děkuji.",
          "ty": true,
          "pron": "it woz gud thenk jú",
          "wrong": [
            "It is nine o'clock.",
            "It is Monday."
          ]
        },
        {
          "who": "Ben",
          "en": "What did you do this morning?",
          "cs": "Co jsi dělal dnes ráno?",
          "ty": false,
          "pron": "wot did jú dú dhis MÓning"
        },
        {
          "who": "Ty",
          "en": "I got up at seven and had breakfast.",
          "cs": "Vstal jsem v sedm a nasnídal jsem se.",
          "ty": true,
          "pron": "aj got ap et SEvn end hed BREKfest",
          "wrong": [
            "It was very cold this morning.",
            "I will go to work tomorrow."
          ]
        },
        {
          "who": "Ben",
          "en": "And in the afternoon?",
          "cs": "A odpoledne?",
          "ty": false,
          "pron": "end in dhe áfteNÚN"
        },
        {
          "who": "Ty",
          "en": "I was at work until five.",
          "cs": "Byl jsem v práci do pěti.",
          "ty": true,
          "pron": "aj woz et wérk anTIL fajv",
          "wrong": [
            "I was at the shop in the morning.",
            "Yes, I have lunch at one."
          ]
        },
        {
          "who": "Ben",
          "en": "Are you tired now?",
          "cs": "Jsi teď unavený?",
          "ty": false,
          "pron": "e jú TAjed nau"
        },
        {
          "who": "Ty",
          "en": "Yes, a little. I want to go to bed.",
          "cs": "Ano, trochu. Chci jít spát.",
          "ty": true,
          "pron": "jes e LItl aj wont tu gou tu bed",
          "wrong": [
            "Yes, I was at work.",
            "No, I am a student."
          ]
        }
      ]
    },
    {
      "id": "d38",
      "title": "Telefonát babičce",
      "lines": [
        {
          "who": "Babička",
          "en": "Hello?",
          "cs": "Haló?",
          "ty": false,
          "pron": "heLOU"
        },
        {
          "who": "Ty",
          "en": "Hello, Grandma. It is me, Tom.",
          "cs": "Ahoj, babi. Tady Tom.",
          "ty": true,
          "pron": "heLOU GRENme it iz mí tom",
          "wrong": [
            "Hello, I am Grandma.",
            "Hello, Grandma. I am in London."
          ]
        },
        {
          "who": "Babička",
          "en": "Tom! How are you, my dear?",
          "cs": "Tome! Jak se máš, miláčku?",
          "ty": false,
          "pron": "tom hau e jú maj die"
        },
        {
          "who": "Ty",
          "en": "I am fine, thank you. And you?",
          "cs": "Mám se dobře, děkuji. A ty?",
          "ty": true,
          "pron": "aj em fajn thenk jú end jú",
          "wrong": [
            "I am from Prague, Grandma.",
            "I am twenty, Grandma."
          ]
        },
        {
          "who": "Babička",
          "en": "I am well. Are you coming on Sunday?",
          "cs": "Mám se dobře. Přijedeš v neděli?",
          "ty": false,
          "pron": "aj em wel e jú KAming on SANdej"
        },
        {
          "who": "Ty",
          "en": "Yes, I am coming at two o'clock.",
          "cs": "Ano, přijedu ve dvě hodiny.",
          "ty": true,
          "pron": "jes aj em KAming et tú eKLOK",
          "wrong": [
            "Yes, I am well.",
            "Yes, it is Sunday."
          ]
        },
        {
          "who": "Babička",
          "en": "Lovely! What would you like to eat?",
          "cs": "Báječné! Co bys chtěl jíst?",
          "ty": false,
          "pron": "LAvli wot wud jú lajk tu ít"
        },
        {
          "who": "Ty",
          "en": "Soup, please. I love your soup.",
          "cs": "Polévku, prosím. Mám rád tvoji polévku.",
          "ty": true,
          "pron": "súp plíz aj lav jó súp",
          "wrong": [
            "At two o'clock, Grandma.",
            "Yes, I am coming."
          ]
        }
      ]
    },
    {
      "id": "d39",
      "title": "Na pláži",
      "lines": [
        {
          "who": "Anna",
          "en": "What a beautiful day! Is the water cold?",
          "cs": "Jaký krásný den! Je voda studená?",
          "ty": false,
          "pron": "wot e BJÚtifl dej iz dhe WÓte kould"
        },
        {
          "who": "Ty",
          "en": "Yes, but it is nice.",
          "cs": "Ano, ale je příjemná.",
          "ty": true,
          "pron": "jes bat it iz najs",
          "wrong": [
            "Yes, I live in London.",
            "No, I am hungry."
          ]
        },
        {
          "who": "Anna",
          "en": "Do you want to swim?",
          "cs": "Chceš plavat?",
          "ty": false,
          "pron": "dú jú wont tu swim"
        },
        {
          "who": "Ty",
          "en": "Yes, but first I need sun cream.",
          "cs": "Ano, ale nejdřív potřebuji opalovací krém.",
          "ty": true,
          "pron": "jes bat fést aj nÍd san krím",
          "wrong": [
            "No, I do not have a car.",
            "Yes, the beach is big."
          ]
        },
        {
          "who": "Anna",
          "en": "Here you are. Look, there are lots of shells!",
          "cs": "Tady. Podívej, je tu spousta mušlí!",
          "ty": false,
          "pron": "hie jú e luk dheə e lots ov šelz"
        },
        {
          "who": "Ty",
          "en": "Thank you! Wow, they are lovely.",
          "cs": "Děkuji! Páni, jsou krásné.",
          "ty": true,
          "pron": "thenk jú wau dhej e LAvli",
          "wrong": [
            "Thank you! I am hungry.",
            "No, I do not like ice cream."
          ]
        },
        {
          "who": "Anna",
          "en": "Do you want an ice cream later?",
          "cs": "Dáš si později zmrzlinu?",
          "ty": false,
          "pron": "dú jú wont en ajs krím LEJte"
        },
        {
          "who": "Ty",
          "en": "Yes, please. Vanilla for me.",
          "cs": "Ano, prosím. Pro mě vanilkovou.",
          "ty": true,
          "pron": "jes plíz veNIle fo mí",
          "wrong": [
            "Yes, I have a towel.",
            "No, the water is cold."
          ]
        }
      ]
    },
    {
      "id": "d40",
      "title": "V zoo",
      "lines": [
        {
          "who": "Pokladní",
          "en": "Hello. How many tickets?",
          "cs": "Dobrý den. Kolik lístků?",
          "ty": false,
          "pron": "heLOU hau MEni TIkits"
        },
        {
          "who": "Ty",
          "en": "Two adults and one child, please.",
          "cs": "Dva dospělí a jedno dítě, prosím.",
          "ty": true,
          "pron": "tú eDALTS end wan čajld plíz",
          "wrong": [
            "Two coffees, please.",
            "A big bag, please."
          ]
        },
        {
          "who": "Pokladní",
          "en": "That is thirty pounds. Here is a map.",
          "cs": "To je třicet liber. Tady je mapa.",
          "ty": false,
          "pron": "dhat iz THÉti paundz hie iz e mep"
        },
        {
          "who": "Ty",
          "en": "Here you are. Where are the elephants?",
          "cs": "Tady to je. Kde jsou sloni?",
          "ty": true,
          "pron": "hie jú e weə e dhe ELifents",
          "wrong": [
            "Here you are. I have a ticket.",
            "Here you are. I like monkeys."
          ]
        },
        {
          "who": "Pokladní",
          "en": "Go straight, then turn left.",
          "cs": "Jděte rovně a pak doleva.",
          "ty": false,
          "pron": "gou strejt dhen tén left"
        },
        {
          "who": "Ty",
          "en": "Great. What time do the penguins eat?",
          "cs": "Skvělé. V kolik žerou tučňáci?",
          "ty": true,
          "pron": "grejt wot tajm dú dhe PENgwinz ít",
          "wrong": [
            "Great. They are very big.",
            "Great. Two adults, please."
          ]
        },
        {
          "who": "Pokladní",
          "en": "At three o'clock. Enjoy your day!",
          "cs": "V tři hodiny. Užijte si den!",
          "ty": false,
          "pron": "et thrí eKLOK inDŽOJ jó dej"
        },
        {
          "who": "Ty",
          "en": "Thank you. You too!",
          "cs": "Děkuji. Vám také!",
          "ty": true,
          "pron": "thenk jú jú tú",
          "wrong": [
            "Thank you. It is three o'clock.",
            "Thank you. Here is the map."
          ]
        }
      ]
    },
    {
      "id": "d41",
      "title": "Rezervace letenky",
      "lines": [
        {
          "who": "Agent",
          "en": "Good morning. How can I help you?",
          "cs": "Dobré ráno. Jak vám mohu pomoci?",
          "ty": false,
          "pron": "gud MÓning hau ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "I would like to book a flight to Edinburgh, please.",
          "cs": "Chtěl bych si rezervovat let do Edinburghu, prosím.",
          "ty": true,
          "pron": "aj wud lajk tu buk e flajt tu EDinbre plíz",
          "wrong": [
            "I booked a hotel in Edinburgh yesterday.",
            "Yes, I can help you with the flight."
          ]
        },
        {
          "who": "Agent",
          "en": "When would you like to travel?",
          "cs": "Kdy byste chtěl cestovat?",
          "ty": false,
          "pron": "wen wud jú lajk tu TREvl"
        },
        {
          "who": "Ty",
          "en": "On Friday morning, please.",
          "cs": "V pátek ráno, prosím.",
          "ty": true,
          "pron": "on FRAJdej MÓning plíz",
          "wrong": [
            "I travelled by train last Friday.",
            "Edinburgh is a lovely city."
          ]
        },
        {
          "who": "Agent",
          "en": "Would you like a single or a return ticket?",
          "cs": "Chcete jednosměrnou, nebo zpáteční letenku?",
          "ty": false,
          "pron": "wud jú lajk e SINgl ó e riTÉN TIkit"
        },
        {
          "who": "Ty",
          "en": "A return ticket, please. I am coming back on Sunday.",
          "cs": "Zpáteční, prosím. Vracím se v neděli.",
          "ty": true,
          "pron": "e riTÉN TIkit plíz aj em KAming bek on SANdej",
          "wrong": [
            "Two bags, please.",
            "I would like a flight in the morning."
          ]
        },
        {
          "who": "Agent",
          "en": "It is ninety pounds. Would you like to pay by card?",
          "cs": "Stojí to devadesát liber. Chcete platit kartou?",
          "ty": false,
          "pron": "it iz NAJNti paundz wud jú lajk tu pej baj kád"
        },
        {
          "who": "Ty",
          "en": "Yes, by card, please. Can I choose my seat?",
          "cs": "Ano, kartou, prosím. Mohu si vybrat sedadlo?",
          "ty": true,
          "pron": "jes baj kád plíz ken aj čúz maj sít",
          "wrong": [
            "No, I booked it last week.",
            "Yes, I would like a single ticket."
          ]
        },
        {
          "who": "Agent",
          "en": "Of course. Window or aisle?",
          "cs": "Samozřejmě. U okna, nebo u uličky?",
          "ty": false,
          "pron": "ov kós WINdou ó ajl"
        },
        {
          "who": "Ty",
          "en": "Window, please.",
          "cs": "U okna, prosím.",
          "ty": true,
          "pron": "WINdou plíz",
          "wrong": [
            "Yes, by card.",
            "Friday morning, please."
          ]
        }
      ]
    },
    {
      "id": "d42",
      "title": "Ztracené zavazadlo na letišti",
      "lines": [
        {
          "who": "Úředník",
          "en": "Good afternoon. Can I help you?",
          "cs": "Dobré odpoledne. Mohu vám pomoci?",
          "ty": false,
          "pron": "gud áfteNÚN ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Yes, my suitcase did not arrive.",
          "cs": "Ano, můj kufr nedorazil.",
          "ty": true,
          "pron": "jes maj SÚTkejs did not eRAJV",
          "wrong": [
            "Yes, I arrived on time yesterday.",
            "Yes, I have a small suitcase at home."
          ]
        },
        {
          "who": "Úředník",
          "en": "I am sorry to hear that. What flight were you on?",
          "cs": "To mě mrzí. Kterým letem jste letěl?",
          "ty": false,
          "pron": "aj em SOri tu hie dhat wot flajt wé jú on"
        },
        {
          "who": "Ty",
          "en": "I was on the flight from Prague.",
          "cs": "Letěl jsem z Prahy.",
          "ty": true,
          "pron": "aj woz on dhe flajt from prág",
          "wrong": [
            "It is a big black suitcase.",
            "I would like a taxi, please."
          ]
        },
        {
          "who": "Úředník",
          "en": "Can you describe your suitcase?",
          "cs": "Můžete svůj kufr popsat?",
          "ty": false,
          "pron": "ken jú disKRAJB jó SÚTkejs"
        },
        {
          "who": "Ty",
          "en": "It is big and black, with a red label.",
          "cs": "Je velký a černý, s červeným štítkem.",
          "ty": true,
          "pron": "it iz big end blek widh e red LEJbl",
          "wrong": [
            "I was on the flight from Prague.",
            "My flight was very long."
          ]
        },
        {
          "who": "Úředník",
          "en": "Where can we send it when we find it?",
          "cs": "Kam vám ho můžeme poslat, až ho najdeme?",
          "ty": false,
          "pron": "weə ken wí send it wen wí fajnd it"
        },
        {
          "who": "Ty",
          "en": "Please send it to my hotel.",
          "cs": "Pošlete ho prosím do mého hotelu.",
          "ty": true,
          "pron": "plíz send it tu maj houTEL",
          "wrong": [
            "I was on the flight from Prague.",
            "It is a black suitcase."
          ]
        },
        {
          "who": "Úředník",
          "en": "Do you have a phone number we can call?",
          "cs": "Máte telefonní číslo, na které můžeme zavolat?",
          "ty": false,
          "pron": "dú jú hev e foun NAmbe wí ken kól"
        },
        {
          "who": "Ty",
          "en": "Yes, it is on the form.",
          "cs": "Ano, je ve formuláři.",
          "ty": true,
          "pron": "jes it iz on dhe fóm",
          "wrong": [
            "Yes, I called you yesterday.",
            "Yes, it is a black suitcase."
          ]
        }
      ]
    },
    {
      "id": "d43",
      "title": "Půjčení auta",
      "lines": [
        {
          "who": "Pracovník",
          "en": "Hello. Can I help you?",
          "cs": "Dobrý den. Mohu vám pomoci?",
          "ty": false,
          "pron": "heLOU ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Yes, I would like to hire a car for three days.",
          "cs": "Ano, chtěl bych si půjčit auto na tři dny.",
          "ty": true,
          "pron": "jes aj wud lajk tu HAJe e ká fo thrí dejz",
          "wrong": [
            "Yes, I hired a car last year.",
            "Yes, I have a small car at home."
          ]
        },
        {
          "who": "Pracovník",
          "en": "What kind of car do you want?",
          "cs": "Jaké auto chcete?",
          "ty": false,
          "pron": "wot kajnd ov ká dú jú wont"
        },
        {
          "who": "Ty",
          "en": "A small one, please. An automatic, if possible.",
          "cs": "Malé, prosím. Pokud možno s automatickou převodovkou.",
          "ty": true,
          "pron": "e smól wan plíz en ótoMEtik if POsebl",
          "wrong": [
            "For three days, please.",
            "Yes, I have a driving licence."
          ]
        },
        {
          "who": "Pracovník",
          "en": "Do you have a driving licence?",
          "cs": "Máte řidičský průkaz?",
          "ty": false,
          "pron": "dú jú hev e DRAJving LAJsens"
        },
        {
          "who": "Ty",
          "en": "Yes, here it is.",
          "cs": "Ano, tady je.",
          "ty": true,
          "pron": "jes hie it iz",
          "wrong": [
            "Yes, it is a small car.",
            "Yes, I need it for three days."
          ]
        },
        {
          "who": "Pracovník",
          "en": "It is forty pounds a day. Is that OK?",
          "cs": "Je to čtyřicet liber na den. Je to v pořádku?",
          "ty": false,
          "pron": "it iz FÓti paundz e dej iz dhat ouKEJ"
        },
        {
          "who": "Ty",
          "en": "Yes, that is fine. Is petrol included?",
          "cs": "Ano, to je v pořádku. Je v tom benzín?",
          "ty": true,
          "pron": "jes dhat iz fajn iz PEtrl inKLÚdid",
          "wrong": [
            "Yes, I need it on Friday.",
            "Yes, I would like an automatic car."
          ]
        },
        {
          "who": "Pracovník",
          "en": "No, please return the car with a full tank. Can you bring it back by five on Monday?",
          "cs": "Ne, vraťte prosím auto s plnou nádrží. Můžete ho přivézt zpátky v pondělí do pěti?",
          "ty": false,
          "pron": "nou plíz riTÉN dhe ká widh e ful tenk ken jú bring it bek baj fajv on MANdej"
        },
        {
          "who": "Ty",
          "en": "Yes, no problem. I will be here at four.",
          "cs": "Ano, žádný problém. Budu tady ve čtyři.",
          "ty": true,
          "pron": "jes nou PROblem aj wil bí hie et fó",
          "wrong": [
            "Yes, it is forty pounds a day.",
            "Yes, I can drive an automatic car."
          ]
        }
      ]
    },
    {
      "id": "d44",
      "title": "U kadeřníka",
      "lines": [
        {
          "who": "Kadeřnice",
          "en": "Hello. Do you have an appointment?",
          "cs": "Dobrý den. Máte objednání?",
          "ty": false,
          "pron": "heLOU dú jú hev en ePOJNTment"
        },
        {
          "who": "Ty",
          "en": "Yes, at half past ten.",
          "cs": "Ano, v půl jedenácté.",
          "ty": true,
          "pron": "jes et háf pást ten",
          "wrong": [
            "Yes, I washed it this morning.",
            "Yes, my hair is very long."
          ]
        },
        {
          "who": "Kadeřnice",
          "en": "Please sit down. What would you like today?",
          "cs": "Posaďte se, prosím. Co to bude dnes?",
          "ty": false,
          "pron": "plíz sit daun wot wud jú lajk teDEJ"
        },
        {
          "who": "Ty",
          "en": "Just a trim, please. Not too short.",
          "cs": "Jen zastřihnout, prosím. Ne moc krátké.",
          "ty": true,
          "pron": "džast e trim plíz not tú šót",
          "wrong": [
            "I have an appointment at ten.",
            "Yes, please sit down."
          ]
        },
        {
          "who": "Kadeřnice",
          "en": "Shall I wash your hair first?",
          "cs": "Mám vám nejdřív umýt vlasy?",
          "ty": false,
          "pron": "šel aj woš jó heə fést"
        },
        {
          "who": "Ty",
          "en": "Yes, please. Then you can cut it.",
          "cs": "Ano, prosím. Potom je můžete ostříhat.",
          "ty": true,
          "pron": "jes plíz dhen jú ken kat it",
          "wrong": [
            "Yes, my hair is not too short.",
            "No, I have an appointment at ten."
          ]
        },
        {
          "who": "Kadeřnice",
          "en": "All done. Do you like it?",
          "cs": "Hotovo. Líbí se vám to?",
          "ty": false,
          "pron": "ól dan dú jú lajk it"
        },
        {
          "who": "Ty",
          "en": "Yes, it looks great, thank you!",
          "cs": "Ano, vypadá to skvěle, děkuji!",
          "ty": true,
          "pron": "jes it luks grejt thenk jú",
          "wrong": [
            "Yes, just a trim, please.",
            "No, I have an appointment at ten."
          ]
        },
        {
          "who": "Kadeřnice",
          "en": "That is twenty pounds. Cash or card?",
          "cs": "To je dvacet liber. Hotově, nebo kartou?",
          "ty": false,
          "pron": "dhat iz TWENti paundz keš ó kád"
        },
        {
          "who": "Ty",
          "en": "Card, please. Thank you very much.",
          "cs": "Kartou, prosím. Moc děkuji.",
          "ty": true,
          "pron": "kád plíz thenk jú VEri mač",
          "wrong": [
            "Yes, it looks great.",
            "Just a trim, please."
          ]
        }
      ]
    },
    {
      "id": "d45",
      "title": "Reklamace v obchodě",
      "lines": [
        {
          "who": "Prodavačka",
          "en": "Good afternoon. Can I help you?",
          "cs": "Dobré odpoledne. Mohu vám pomoci?",
          "ty": false,
          "pron": "gud áfteNÚN ken aj help jú"
        },
        {
          "who": "Ty",
          "en": "Yes, I bought this kettle last week, but it does not work.",
          "cs": "Ano, koupil jsem tuhle konvici minulý týden, ale nefunguje.",
          "ty": true,
          "pron": "jes aj bót dhis KEtel lást wík bat it daz not wérk",
          "wrong": [
            "Yes, the kettle is very nice.",
            "Yes, it works very well, thank you."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "I am sorry about that. Do you have the receipt?",
          "cs": "To mě mrzí. Máte účtenku?",
          "ty": false,
          "pron": "aj em SOri eBAUT dhat dú jú hev dhe riSÍT"
        },
        {
          "who": "Ty",
          "en": "Yes, here you are.",
          "cs": "Ano, tady je.",
          "ty": true,
          "pron": "jes hie jú e",
          "wrong": [
            "Yes, it does not work.",
            "Yes, it is a new kettle."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "Thank you. What is the problem exactly?",
          "cs": "Děkuji. V čem přesně je problém?",
          "ty": false,
          "pron": "thenk jú wot iz dhe PROblem igZEKTli"
        },
        {
          "who": "Ty",
          "en": "It does not heat the water, and it makes a strange noise.",
          "cs": "Nehřeje vodu a vydává divný zvuk.",
          "ty": true,
          "pron": "it daz not hít dhe WÓte end it mejks e strejndž nojz",
          "wrong": [
            "It is a green kettle.",
            "Here is the receipt, thank you."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "Would you like a refund or a replacement?",
          "cs": "Chcete vrátit peníze, nebo výměnu?",
          "ty": false,
          "pron": "wud jú lajk e RÍfand ó e riPLEJSment"
        },
        {
          "who": "Ty",
          "en": "A refund, please.",
          "cs": "Vrácení peněz, prosím.",
          "ty": true,
          "pron": "e RÍfand plíz",
          "wrong": [
            "I have the receipt in my bag.",
            "It makes a strange noise."
          ]
        },
        {
          "who": "Prodavačka",
          "en": "No problem. The money will be on your card in three days. Is that all right?",
          "cs": "Žádný problém. Peníze budou na vaší kartě za tři dny. Je to v pořádku?",
          "ty": false,
          "pron": "nou PROblem dhe MAni wil bí on jó kád in thrí dejz iz dhat ól rajt"
        },
        {
          "who": "Ty",
          "en": "Yes, that is fine. Thank you for your help.",
          "cs": "Ano, to je v pořádku. Děkuji za pomoc.",
          "ty": true,
          "pron": "jes dhat iz fajn thenk jú fo jó help",
          "wrong": [
            "Yes, I bought it last week.",
            "No, it does not heat the water."
          ]
        }
      ]
    },
    {
      "id": "d46",
      "title": "Prohlídka bytu k pronájmu",
      "lines": [
        {
          "who": "Makléř",
          "en": "Hello. Are you here for the viewing?",
          "cs": "Dobrý den. Jste tu na prohlídku?",
          "ty": false,
          "pron": "heLOU e jú hie fo dhe VJÚing"
        },
        {
          "who": "Ty",
          "en": "Yes, I am. Thank you for showing me the flat.",
          "cs": "Ano. Děkuji, že mi byt ukážete.",
          "ty": true,
          "pron": "jes aj em thenk jú fo ŠOUing mí dhe flet",
          "wrong": [
            "Yes, I would like to rent a car.",
            "Yes, I live in a flat in Prague."
          ]
        },
        {
          "who": "Makléř",
          "en": "This is the living room. Do you like it?",
          "cs": "Tohle je obývací pokoj. Líbí se vám?",
          "ty": false,
          "pron": "dhis iz dhe LIving rúm dú jú lajk it"
        },
        {
          "who": "Ty",
          "en": "Yes, it is bright and quite big.",
          "cs": "Ano, je světlý a docela velký.",
          "ty": true,
          "pron": "jes it iz brajt end kwajt big",
          "wrong": [
            "Yes, I am here for the viewing.",
            "The bedroom is on the left."
          ]
        },
        {
          "who": "Makléř",
          "en": "There are two bedrooms and a small kitchen. Do you have any questions?",
          "cs": "Jsou tu dvě ložnice a malá kuchyně. Máte nějaké otázky?",
          "ty": false,
          "pron": "dheə e tú BEDrúmz end e smól KIčin dú jú hev Eni KWEščenz"
        },
        {
          "who": "Ty",
          "en": "Yes. How much is the rent per month?",
          "cs": "Ano. Kolik je nájem za měsíc?",
          "ty": true,
          "pron": "jes hau mač iz dhe rent pe manth",
          "wrong": [
            "Yes, I like the living room.",
            "The kitchen is small."
          ]
        },
        {
          "who": "Makléř",
          "en": "It is nine hundred pounds a month. Do you want to see the bedrooms?",
          "cs": "Je to devět set liber měsíčně. Chcete vidět ložnice?",
          "ty": false,
          "pron": "it iz najn HANdred paundz e manth dú jú wont tu sí dhe BEDrúmz"
        },
        {
          "who": "Ty",
          "en": "Yes, please. Is there a lift in the building?",
          "cs": "Ano, prosím. Je v domě výtah?",
          "ty": true,
          "pron": "jes plíz iz dheə e lift in dhe BILding",
          "wrong": [
            "No, I do not have any questions.",
            "Yes, it is a nice living room."
          ]
        },
        {
          "who": "Makléř",
          "en": "No, there is no lift, but it is only on the second floor. When would you like to move in?",
          "cs": "Ne, výtah tu není, ale je to jen ve druhém patře. Kdy byste se chtěl nastěhovat?",
          "ty": false,
          "pron": "nou dheə iz nou lift bat it iz OUNli on dhe SEkend fló wen wud jú lajk tu múv in"
        },
        {
          "who": "Ty",
          "en": "At the beginning of next month, if possible.",
          "cs": "Na začátku příštího měsíce, pokud to půjde.",
          "ty": true,
          "pron": "et dhe biGIning ov nekst manth if POsebl",
          "wrong": [
            "It is nine hundred pounds a month.",
            "No, there is no washing machine."
          ]
        }
      ]
    },
    {
      "id": "d47",
      "title": "Stížnost v restauraci",
      "lines": [
        {
          "who": "Číšník",
          "en": "Is everything all right with your meal?",
          "cs": "Je všechno v pořádku s vaším jídlem?",
          "ty": false,
          "pron": "iz EVrithing ól rajt widh jó míl"
        },
        {
          "who": "Ty",
          "en": "Not really. The soup is cold.",
          "cs": "Ne tak docela. Polévka je studená.",
          "ty": true,
          "pron": "not RIeli dhe súp iz kould",
          "wrong": [
            "Yes, the restaurant is near my hotel.",
            "Yes, thank you. I am staying at a hotel nearby."
          ]
        },
        {
          "who": "Číšník",
          "en": "I am so sorry. Would you like me to bring you a hot one?",
          "cs": "Moc se omlouvám. Mám vám přinést horkou?",
          "ty": false,
          "pron": "aj em sou SOri wud jú lajk mí tu bring jú e hot wan"
        },
        {
          "who": "Ty",
          "en": "Yes, please. That would be great.",
          "cs": "Ano, prosím. To by bylo skvělé.",
          "ty": true,
          "pron": "jes plíz dhat wud bí grejt",
          "wrong": [
            "Yes, I ordered the soup.",
            "Thank you, the bill is wrong."
          ]
        },
        {
          "who": "Číšník",
          "en": "Here is your new soup. Is it better now?",
          "cs": "Tady je vaše nová polévka. Je to teď lepší?",
          "ty": false,
          "pron": "hie iz jó njú súp iz it BEte nau"
        },
        {
          "who": "Ty",
          "en": "Yes, it is much better, thank you.",
          "cs": "Ano, je mnohem lepší, děkuji.",
          "ty": true,
          "pron": "jes it iz mač BEte thenk jú",
          "wrong": [
            "Yes, I always eat soup on Sundays.",
            "No, thank you, I do not drink tea."
          ]
        },
        {
          "who": "Číšník",
          "en": "We would like to give you a free dessert. Would you like to see the menu?",
          "cs": "Rádi bychom vám dali dezert zdarma. Chcete se podívat na jídelní lístek?",
          "ty": false,
          "pron": "wí wud lajk tu giv jú e frí dizÉRT wud jú lajk tu sí dhe MEnjú"
        },
        {
          "who": "Ty",
          "en": "Yes, that is very kind of you.",
          "cs": "Ano, to je od vás moc milé.",
          "ty": true,
          "pron": "jes dhat iz VEri kajnd ov jú",
          "wrong": [
            "Yes, I ordered the fish.",
            "Yes, it was a free dessert."
          ]
        }
      ]
    },
    {
      "id": "d48",
      "title": "Nákup mobilního telefonu",
      "lines": [
        {
          "who": "Prodavač",
          "en": "Hello. Are you looking for a new phone?",
          "cs": "Dobrý den. Hledáte nový telefon?",
          "ty": false,
          "pron": "heLOU e jú LUking fo e njú foun"
        },
        {
          "who": "Ty",
          "en": "Yes, my old one is broken.",
          "cs": "Ano, ten starý je rozbitý.",
          "ty": true,
          "pron": "jes maj ould wan iz BROUken",
          "wrong": [
            "Yes, I called you yesterday.",
            "Yes, it is a nice shop with a big window."
          ]
        },
        {
          "who": "Prodavač",
          "en": "What do you need it for?",
          "cs": "K čemu ho potřebujete?",
          "ty": false,
          "pron": "wot dú jú nÍd it fo"
        },
        {
          "who": "Ty",
          "en": "Mostly for photos and calls.",
          "cs": "Hlavně na focení a telefonování.",
          "ty": true,
          "pron": "MOUstli fo FOUtouz end kólz",
          "wrong": [
            "It is forty pounds a month.",
            "I bought it two years ago."
          ]
        },
        {
          "who": "Prodavač",
          "en": "This one has a very good camera. Do you want to try it?",
          "cs": "Tenhle má velmi dobrý foťák. Chcete si ho vyzkoušet?",
          "ty": false,
          "pron": "dhis wan hez e VEri gud KEmre dú jú wont tu traj it"
        },
        {
          "who": "Ty",
          "en": "Yes, please. How much is it?",
          "cs": "Ano, prosím. Kolik stojí?",
          "ty": true,
          "pron": "jes plíz hau mač iz it",
          "wrong": [
            "Yes, I bought it two years ago.",
            "It is mostly for photos."
          ]
        },
        {
          "who": "Prodavač",
          "en": "It is four hundred pounds. Would you like to pay monthly?",
          "cs": "Stojí čtyři sta liber. Chcete platit měsíčně?",
          "ty": false,
          "pron": "it iz fó HANdred paundz wud jú lajk tu pej MANthli"
        },
        {
          "who": "Ty",
          "en": "Yes, monthly is better for me.",
          "cs": "Ano, měsíčně je to pro mě lepší.",
          "ty": true,
          "pron": "jes MANthli iz BEte fo mí",
          "wrong": [
            "Yes, it has a very good camera.",
            "No, I paid yesterday."
          ]
        },
        {
          "who": "Prodavač",
          "en": "OK. Do you need a case or a charger?",
          "cs": "Dobře. Potřebujete obal, nebo nabíječku?",
          "ty": false,
          "pron": "ouKEJ dú jú nÍd e kejs ó e ČÁdže"
        },
        {
          "who": "Ty",
          "en": "A case, please. I already have a charger.",
          "cs": "Obal, prosím. Nabíječku už mám.",
          "ty": true,
          "pron": "e kejs plíz aj ólREdi hev e ČÁdže",
          "wrong": [
            "Yes, I pay every month.",
            "No, I have a good camera."
          ]
        }
      ]
    },
    {
      "id": "d49",
      "title": "U zubaře",
      "lines": [
        {
          "who": "Zubař",
          "en": "Hello. Please sit down. What seems to be the problem?",
          "cs": "Dobrý den. Posaďte se, prosím. V čem je problém?",
          "ty": false,
          "pron": "heLOU plíz sit daun wot símz tu bí dhe PROblem"
        },
        {
          "who": "Ty",
          "en": "I have a pain in this tooth.",
          "cs": "Bolí mě tenhle zub.",
          "ty": true,
          "pron": "aj hev e pejn in dhis túth",
          "wrong": [
            "I have an appointment at nine.",
            "My teeth are white and clean."
          ]
        },
        {
          "who": "Zubař",
          "en": "How long have you had the pain?",
          "cs": "Jak dlouho vás to bolí?",
          "ty": false,
          "pron": "hau lon hev jú hed dhe pejn"
        },
        {
          "who": "Ty",
          "en": "Since last Tuesday. It hurts when I drink something cold.",
          "cs": "Od minulého úterý. Bolí to, když piju něco studeného.",
          "ty": true,
          "pron": "sins lást TJÚZdej it hétz wen aj drink SAMthing kould",
          "wrong": [
            "Yes, it hurts a lot.",
            "At nine o'clock this morning."
          ]
        },
        {
          "who": "Zubař",
          "en": "Please open your mouth. Does it hurt when I touch this tooth?",
          "cs": "Otevřete prosím ústa. Bolí to, když se dotknu tohoto zubu?",
          "ty": false,
          "pron": "plíz OUpn jó mauth daz it hért wen aj tač dhis túth"
        },
        {
          "who": "Ty",
          "en": "Yes, a little. Ouch!",
          "cs": "Ano, trochu. Au!",
          "ty": true,
          "pron": "jes e LItl auč",
          "wrong": [
            "Since last Tuesday.",
            "I drink a lot of cold water."
          ]
        },
        {
          "who": "Zubař",
          "en": "You have a small hole in this tooth. I need to fill it. Is that OK?",
          "cs": "Máte v tomhle zubu malou dírku. Musím ji zaplombovat. Je to v pořádku?",
          "ty": false,
          "pron": "jú hev e smól houl in dhis túth aj nÍd tu fil it iz dhat ouKEJ"
        },
        {
          "who": "Ty",
          "en": "Yes, please. Will it hurt?",
          "cs": "Ano, prosím. Bude to bolet?",
          "ty": true,
          "pron": "jes plíz wil it hért",
          "wrong": [
            "No, I did not break my tooth.",
            "Yes, I have a pain."
          ]
        },
        {
          "who": "Zubař",
          "en": "No, you will not feel much. I will give you an injection first. Do you have any allergies?",
          "cs": "Ne, moc nic nepocítíte. Nejdřív vám dám injekci. Máte nějaké alergie?",
          "ty": false,
          "pron": "nou jú wil not fíl mač aj wil giv jú en inDŽEKšn fést dú jú hev Eni ELedžiz"
        },
        {
          "who": "Ty",
          "en": "No, I am not allergic to anything.",
          "cs": "Ne, na nic nejsem alergický.",
          "ty": true,
          "pron": "nou aj em not eLÉdžik tu ENithing",
          "wrong": [
            "Yes, I will give you an injection.",
            "Yes, I feel a little pain."
          ]
        }
      ]
    },
    {
      "id": "d50",
      "title": "Zpoždění vlaku",
      "lines": [
        {
          "who": "Pracovnice",
          "en": "Hello. Are you waiting for the London train?",
          "cs": "Dobrý den. Čekáte na vlak do Londýna?",
          "ty": false,
          "pron": "heLOU e jú WEJting fo dhe LAndn trejn"
        },
        {
          "who": "Ty",
          "en": "Yes. Is it late?",
          "cs": "Ano. Má zpoždění?",
          "ty": true,
          "pron": "jes iz it lejt",
          "wrong": [
            "Yes, I was late for work yesterday.",
            "Yes, the train left at ten o'clock yesterday."
          ]
        },
        {
          "who": "Pracovnice",
          "en": "Yes, I am afraid it is thirty minutes late. Do you have to change trains?",
          "cs": "Ano, bohužel má třicet minut zpoždění. Musíte přestupovat?",
          "ty": false,
          "pron": "jes aj em eFREJD it iz THÉti MInits lejt dú jú hev tu čejndž trejnz"
        },
        {
          "who": "Ty",
          "en": "Yes, in Birmingham. Will I miss my connection?",
          "cs": "Ano, v Birminghamu. Nestihnu přípoj?",
          "ty": true,
          "pron": "jes in BÉmingem wil aj mis maj keNEKšn",
          "wrong": [
            "Yes, it is thirty minutes late.",
            "No, I travelled by train yesterday."
          ]
        },
        {
          "who": "Pracovnice",
          "en": "You will probably be fine. What time is your next train?",
          "cs": "Pravděpodobně to bude v pořádku. V kolik jede váš další vlak?",
          "ty": false,
          "pron": "jú wil PRObebli bí fajn wot tajm iz jó nekst trejn"
        },
        {
          "who": "Ty",
          "en": "At quarter past twelve.",
          "cs": "Ve čtvrt na jednu.",
          "ty": true,
          "pron": "et KWÓte pást twelv",
          "wrong": [
            "Yes, please check for me.",
            "It is thirty minutes late."
          ]
        },
        {
          "who": "Pracovnice",
          "en": "You have enough time. Would you like a voucher for a hot drink? We are sorry for the delay.",
          "cs": "Máte dost času. Chcete poukaz na horký nápoj? Omlouváme se za zpoždění.",
          "ty": false,
          "pron": "jú hev iNAF tajm wud jú lajk e VAUče fo e hot drink wí e SOri fo dhe diLEJ"
        },
        {
          "who": "Ty",
          "en": "Yes, please. That is very kind.",
          "cs": "Ano, prosím. To je velmi milé.",
          "ty": true,
          "pron": "jes plíz dhat iz VEri kajnd",
          "wrong": [
            "Yes, the train arrives at platform four.",
            "I changed trains in Birmingham last week."
          ]
        },
        {
          "who": "Pracovnice",
          "en": "Here you are. Is there anything else I can help you with?",
          "cs": "Tady je. Mohu vám s něčím dalším pomoci?",
          "ty": false,
          "pron": "hie jú e iz dheə ENithing els aj ken help jú widh"
        },
        {
          "who": "Ty",
          "en": "No, that is all. Thank you very much.",
          "cs": "Ne, to je vše. Moc děkuji.",
          "ty": true,
          "pron": "nou dhat iz ól thenk jú VEri mač",
          "wrong": [
            "Yes, I changed trains in Birmingham.",
            "No, I was late for work yesterday."
          ]
        }
      ]
    },
    {
      "id": "d51",
      "title": "Pracovní pohovor",
      "lines": [
        {
          "who": "Tazatelka",
          "en": "Good morning, and thank you for coming. Could you tell me a little about yourself?",
          "cs": "Dobré ráno a děkuji, že jste přišel. Mohl byste mi o sobě něco říct?",
          "ty": false,
          "pron": "gud MÓning end thenk jú fo KAming kud jú tel mí e LItl eBAUT jóSELF"
        },
        {
          "who": "Ty",
          "en": "Of course. I have worked in marketing for five years, and now I am looking for a new challenge.",
          "cs": "Samozřejmě. Pět let pracuji v marketingu a teď hledám novou výzvu.",
          "ty": true,
          "pron": "ov kós aj hev wékt in MÁkiting fo fajv jiez end nau aj em LUking fo e njú ČElindž",
          "wrong": [
            "I would like some water, please, if that is possible.",
            "I would rather not say anything about myself."
          ]
        },
        {
          "who": "Tazatelka",
          "en": "Why did you decide to apply for this position?",
          "cs": "Proč jste se rozhodl přihlásit na tuto pozici?",
          "ty": false,
          "pron": "waj did jú diSAJD tu ePLAJ fo dhis peZIšn"
        },
        {
          "who": "Ty",
          "en": "I like your company, and I think I could learn a lot here.",
          "cs": "Líbí se mi vaše firma a myslím, že bych se tu mohl hodně naučit.",
          "ty": true,
          "pron": "aj lajk jó KAMpeni end aj think aj kud lén e lot hie",
          "wrong": [
            "I applied last week, so I am still waiting for an answer.",
            "I have never heard of your company before today."
          ]
        },
        {
          "who": "Tazatelka",
          "en": "What would you say is your greatest strength?",
          "cs": "Co byste řekl, že je vaše největší přednost?",
          "ty": false,
          "pron": "wot wud jú sej iz jó GREJtist strenth"
        },
        {
          "who": "Ty",
          "en": "I am very organised, and I always meet my deadlines.",
          "cs": "Jsem velmi organizovaný a vždy dodržím termíny.",
          "ty": true,
          "pron": "aj em VEri ÓGenajzd end aj ÓLwejz mít maj DEDlajnz",
          "wrong": [
            "I am afraid I am always late for everything.",
            "My greatest weakness is that I work too slowly."
          ]
        },
        {
          "who": "Tazatelka",
          "en": "Can you describe a time when you had to deal with a difficult situation at work?",
          "cs": "Dokážete popsat situaci, kdy jste v práci musel řešit něco obtížného?",
          "ty": false,
          "pron": "ken jú disKRAJB e tajm wen jú hed tu díl widh e DIfikalt sičuEJšn et wérk"
        },
        {
          "who": "Ty",
          "en": "Yes. Last year a customer was very angry, so I listened carefully and found a solution.",
          "cs": "Ano. Loni byl jeden zákazník velmi naštvaný, tak jsem ho pozorně vyslechl a našel řešení.",
          "ty": true,
          "pron": "jes lást jie e KASteme woz VEri ENgri sou aj LIsnd KEəfeli end faund e seLÚšn",
          "wrong": [
            "No, I have never had a job before.",
            "I will deal with it if I get the job."
          ]
        },
        {
          "who": "Tazatelka",
          "en": "That sounds good. Do you have any questions for us?",
          "cs": "To zní dobře. Máte na nás nějaké otázky?",
          "ty": false,
          "pron": "dhat saundz gud dú jú hev Eni KWEščenz fo as"
        },
        {
          "who": "Ty",
          "en": "Yes. What would my working hours be, and is there a chance to work from home?",
          "cs": "Ano. Jaká by byla moje pracovní doba a je možnost pracovat z domova?",
          "ty": true,
          "pron": "jes wot wud maj WÉking AUez bí end iz dheə e čáns tu wérk from houm",
          "wrong": [
            "I worked from home last year, and I enjoyed it.",
            "Yes, I have a lot of experience, thank you."
          ]
        }
      ]
    },
    {
      "id": "d52",
      "title": "Žádost o zvýšení platu",
      "lines": [
        {
          "who": "Šéf",
          "en": "Come in, please. Is this about the new project?",
          "cs": "Pojďte dál, prosím. Jde o ten nový projekt?",
          "ty": false,
          "pron": "kam in plíz iz dhis eBAUT dhe njú PROdžekt"
        },
        {
          "who": "Ty",
          "en": "Not exactly. I would like to ask for a pay rise. I have taken on a lot more responsibility this year.",
          "cs": "Ne tak docela. Chtěl bych požádat o zvýšení platu. Letos jsem převzal mnohem víc odpovědnosti.",
          "ty": true,
          "pron": "not igZEKTli aj wud lajk tu ásk fo e pej rajz aj hev TEJken on e lot mó rispoNsebILeti dhis jie",
          "wrong": [
            "I have already sent you the report, thank you.",
            "Thank you, but I have already had lunch."
          ]
        },
        {
          "who": "Šéf",
          "en": "I see. Can you explain why you think you deserve one?",
          "cs": "Chápu. Můžete vysvětlit, proč si myslíte, že si ho zasloužíte?",
          "ty": false,
          "pron": "aj sí ken jú ikSPLEJN waj jú think jú diZÉV wan"
        },
        {
          "who": "Ty",
          "en": "Well, I have trained two new colleagues, and I have finished every project on time.",
          "cs": "No, zaškolil jsem dva nové kolegy a dokončil jsem každý projekt včas.",
          "ty": true,
          "pron": "wel aj hev trejnd tú njú KOlígz end aj hev FIništ EVri PROdžekt on tajm",
          "wrong": [
            "I have worked here for only a week.",
            "I think our new office is much nicer than the old one."
          ]
        },
        {
          "who": "Šéf",
          "en": "That is true, and I am pleased with your work. How much more were you thinking of?",
          "cs": "To je pravda a jsem s vaší prací spokojený. Kolik navíc jste si představoval?",
          "ty": false,
          "pron": "dhat iz trú end aj em plízd widh jó wérk hau mač mó wé jú THINking ov"
        },
        {
          "who": "Ty",
          "en": "I was hoping for about ten percent, which is what other companies pay for this job.",
          "cs": "Doufal jsem asi v deset procent, což platí jiné firmy za tuto práci.",
          "ty": true,
          "pron": "aj woz HOUping fo eBAUT ten peSENT wič iz wot Adhe KAmpeniz pej fo dhis džob",
          "wrong": [
            "I have worked here for ten years, so I know the company well.",
            "I was hoping to work from home on Fridays."
          ]
        },
        {
          "who": "Šéf",
          "en": "I cannot promise anything today. Would you accept a smaller rise now and a review in six months?",
          "cs": "Dnes nemohu nic slíbit. Přijal byste menší zvýšení hned a přehodnocení za půl roku?",
          "ty": false,
          "pron": "aj KEnot PROmis ENithing teDEJ wud jú ekSEPT e SMÓle rajz nau end e riVJÚ in siks manths"
        },
        {
          "who": "Ty",
          "en": "Yes, that sounds fair. Could we agree on a date for the review?",
          "cs": "Ano, to zní férově. Mohli bychom se domluvit na termínu přehodnocení?",
          "ty": true,
          "pron": "jes dhat saundz feə kud wí eGRÍ on e dejt fo dhe riVJÚ",
          "wrong": [
            "Yes, I accepted the smaller rise six months ago.",
            "Yes, I started in the marketing team two years ago."
          ]
        },
        {
          "who": "Šéf",
          "en": "Good. I will speak to HR this week. Is there any training you would like to do this year?",
          "cs": "Dobře. Tento týden si promluvím s personálním oddělením. Chtěl byste letos absolvovat nějaké školení?",
          "ty": false,
          "pron": "gud aj wil spík tu ejčÁ dhis wík iz dheə Eni TREJning jú wud lajk tu dú dhis jie"
        },
        {
          "who": "Ty",
          "en": "Yes, I would love to take a course in project management. Could the company help pay for it?",
          "cs": "Ano, rád bych absolvoval kurz projektového řízení. Mohla by na něj firma přispět?",
          "ty": true,
          "pron": "jes aj wud lav tu tejk e kós in PROdžekt MEnidžment kud dhe KAMpeni help pej fo it",
          "wrong": [
            "I would love to take a week off in August, if that is possible.",
            "The training room is on the second floor, next to the lift."
          ]
        }
      ]
    },
    {
      "id": "d53",
      "title": "Pojistná událost po nehodě",
      "lines": [
        {
          "who": "Pracovnice pojišťovny",
          "en": "Good afternoon, Safe Drive Insurance. How can I help you today?",
          "cs": "Dobré odpoledne, pojišťovna Safe Drive. Jak vám dnes mohu pomoci?",
          "ty": false,
          "pron": "gud áfteNÚN sejf drajv inŠÓrens hau ken aj help jú teDEJ"
        },
        {
          "who": "Ty",
          "en": "Hello. I had a car accident yesterday, and I would like to make a claim.",
          "cs": "Dobrý den. Včera jsem měl autonehodu a chtěl bych nahlásit pojistnou událost.",
          "ty": true,
          "pron": "heLOU aj hed e ká EKsident JEstedej end aj wud lajk tu mejk e klejm",
          "wrong": [
            "Hello. I would like to buy a new car, please.",
            "Hello. My car is red, and it is very old."
          ]
        },
        {
          "who": "Pracovnice pojišťovny",
          "en": "I am sorry to hear that. Was anyone injured?",
          "cs": "To mě mrzí. Byl někdo zraněn?",
          "ty": false,
          "pron": "aj em SOri tu hie dhat woz ENiwan INdžed"
        },
        {
          "who": "Ty",
          "en": "No, luckily nobody was hurt, but both vehicles were badly damaged.",
          "cs": "Ne, naštěstí nikdo nebyl zraněn, ale obě vozidla byla vážně poškozená.",
          "ty": true,
          "pron": "nou LAkili NOUbedi woz hért bat bouth VÍiklz wé BEDli DEmidžd",
          "wrong": [
            "The accident happened on Tuesday at the traffic lights.",
            "I have not had an accident for years."
          ]
        },
        {
          "who": "Pracovnice pojišťovny",
          "en": "That is good news. Could you tell me what happened?",
          "cs": "To je dobrá zpráva. Můžete mi říct, co se stalo?",
          "ty": false,
          "pron": "dhat iz gud njúz kud jú tel mí wot HEpend"
        },
        {
          "who": "Ty",
          "en": "I was waiting at the traffic lights when a van drove into the back of my car.",
          "cs": "Čekal jsem na semaforu, když do zadní části mého auta narazila dodávka.",
          "ty": true,
          "pron": "aj woz WEJting et dhe TREfik lajts wen e ven drouv INtu dhe bek ov maj ká",
          "wrong": [
            "I have been driving for twenty years, and I have never had a problem.",
            "I will go to the garage tomorrow to ask about the price."
          ]
        },
        {
          "who": "Pracovnice pojišťovny",
          "en": "I see. Did you exchange details with the other driver?",
          "cs": "Rozumím. Vyměnili jste si údaje s druhým řidičem?",
          "ty": false,
          "pron": "aj sí did jú iksČEJNDŽ DÍtejlz widh dhe Adhe DRAJve"
        },
        {
          "who": "Ty",
          "en": "Yes, we exchanged names, phone numbers and insurance details, and I took some photographs.",
          "cs": "Ano, vyměnili jsme si jména, telefonní čísla a údaje o pojištění a pořídil jsem nějaké fotografie.",
          "ty": true,
          "pron": "jes wí iksČEJndžd nejmz foun NAmbez end inŠÓrens DÍtejlz end aj tuk sam FOUtegráfs",
          "wrong": [
            "I was not injured, and the ambulance did not come.",
            "I have not decided yet, but I will probably buy a new car."
          ]
        },
        {
          "who": "Pracovnice pojišťovny",
          "en": "Perfect. We will send an assessor to look at the damage. Would Thursday morning suit you?",
          "cs": "Skvělé. Pošleme znalce, aby se podíval na škodu. Hodil by se vám čtvrtek ráno?",
          "ty": false,
          "pron": "PÉfikt wí wil send en eSEse tu luk et dhe DEmidž wud THÉZdej MÓning sjút jú"
        },
        {
          "who": "Ty",
          "en": "Thursday morning is fine. How long will it take to get the money?",
          "cs": "Čtvrtek ráno je v pořádku. Jak dlouho bude trvat, než dostanu peníze?",
          "ty": true,
          "pron": "THÉZdej MÓning iz fajn hau lon wil it tejk tu get dhe MAni",
          "wrong": [
            "It was a very long time ago, on Thursday morning.",
            "I do not want to pay for the damage myself."
          ]
        }
      ]
    },
    {
      "id": "d54",
      "title": "Plánování společné dovolené",
      "lines": [
        {
          "who": "Kamarádka",
          "en": "Right, we really need to decide about the holiday. Where would you like to go?",
          "cs": "Tak jo, o dovolené se opravdu musíme rozhodnout. Kam by ses chtěla podívat?",
          "ty": false,
          "pron": "rajt wí RIeli nÍd tu diSAJD eBAUT dhe HOlidej weə wud jú lajk tu gou"
        },
        {
          "who": "Ty",
          "en": "I would love to go somewhere warm. How about Portugal?",
          "cs": "Moc ráda bych jela někam do tepla. Co třeba Portugalsko?",
          "ty": true,
          "pron": "aj wud lav tu gou SAMweə wóm hau eBAUT PÓčugl",
          "wrong": [
            "I have just come back from work, and I am very tired.",
            "The flight was cheap, but it left very late."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "Portugal sounds lovely. Would you rather stay in a hotel or rent a flat?",
          "cs": "Portugalsko zní krásně. Bydlela bys raději v hotelu, nebo bys pronajala byt?",
          "ty": false,
          "pron": "PÓčugl saundz LAvli wud jú RÁdhe stej in e houTEL ó rent e flet"
        },
        {
          "who": "Ty",
          "en": "I would rather rent a flat. It is cheaper, and we could cook for ourselves.",
          "cs": "Raději bych si pronajala byt. Je levnější a mohly bychom si vařit samy.",
          "ty": true,
          "pron": "aj wud RÁdhe rent e flet it iz ČÍpe end wí kud kuk fo auSELvz",
          "wrong": [
            "I would rather go in July, when the weather is hot.",
            "I would rather not eat in a restaurant tonight, thank you."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "Good idea. And how much do you think we should spend on the whole trip?",
          "cs": "Dobrý nápad. A kolik myslíš, že bychom měly za celý výlet utratit?",
          "ty": false,
          "pron": "gud ajDIe end hau mač dú jú think wí šud spend on dhe houl trip"
        },
        {
          "who": "Ty",
          "en": "I think about six hundred pounds each would be enough, including the flights.",
          "cs": "Myslím, že asi šest set liber na osobu by stačilo, včetně letenek.",
          "ty": true,
          "pron": "aj think eBAUT siks HANdred paundz ích wud bí iNAF inKLÚding dhe flajts",
          "wrong": [
            "I think we should leave on Friday morning and come back on Sunday.",
            "I have spent a lot of money on my new flat this year."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "That works for me. When are you free to go? I need to ask my boss about the dates.",
          "cs": "To mi vyhovuje. Kdy můžeš odjet? Musím se zeptat šéfa na termíny.",
          "ty": false,
          "pron": "dhat wéks fo mí wen e jú frí tu gou aj nÍd tu ásk maj bos eBAUT dhe dejts"
        },
        {
          "who": "Ty",
          "en": "I can take time off in the second half of September, if that suits you.",
          "cs": "Mohu si vzít volno v druhé polovině září, jestli ti to vyhovuje.",
          "ty": true,
          "pron": "aj ken tejk tajm of in dhe SEkend háf ov sepTEMbe if dhat sjúts jú",
          "wrong": [
            "I took a week off in August, and I stayed at home.",
            "I think Portugal is a better choice than Spain."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "September is perfect. Shall I look for flights tonight, or would you like to do it?",
          "cs": "Září je ideální. Mám dnes večer hledat letenky, nebo to uděláš ty?",
          "ty": false,
          "pron": "sepTEMbe iz PÉfikt šel aj luk fo flajts teNAJT ó wud jú lajk tu dú it"
        },
        {
          "who": "Ty",
          "en": "You can look for flights, and I will find a flat near the beach.",
          "cs": "Ty můžeš hledat letenky a já najdu byt blízko pláže.",
          "ty": true,
          "pron": "jú ken luk fo flajts end aj wil fajnd e flet nie dhe bíč",
          "wrong": [
            "I never fly, because I am afraid of heights.",
            "I would like to look for a hotel in the mountains."
          ]
        }
      ]
    },
    {
      "id": "d55",
      "title": "Hluk od sousedů",
      "lines": [
        {
          "who": "Soused",
          "en": "Hello. Is something wrong?",
          "cs": "Dobrý den. Děje se něco?",
          "ty": false,
          "pron": "heLOU iz SAMthing ron"
        },
        {
          "who": "Ty",
          "en": "Yes, I am afraid so. I am sorry to bother you, but the music last night was very loud.",
          "cs": "Ano, bohužel. Omlouvám se, že vás ruším, ale hudba včera v noci byla velmi hlasitá.",
          "ty": true,
          "pron": "jes aj em eFREJD sou aj em SOri tu BOdhe jú bat dhe MJÚzik lást najt woz VEri laud",
          "wrong": [
            "No, thank you. I already have one.",
            "Yes, I would love a cup of tea, thank you."
          ]
        },
        {
          "who": "Soused",
          "en": "Oh no, I am so sorry. What time did you hear it?",
          "cs": "Ale ne, moc se omlouvám. V kolik jste ji slyšel?",
          "ty": false,
          "pron": "ou nou aj em sou SOri wot tajm did jú hie it"
        },
        {
          "who": "Ty",
          "en": "From about midnight until two in the morning, and I have to get up early for work.",
          "cs": "Zhruba od půlnoci do dvou ráno a já musím brzy vstávat do práce.",
          "ty": true,
          "pron": "from eBAUT MIDnajt anTIL tú in dhe MÓning end aj hev tu get ap ÉLi fo wérk",
          "wrong": [
            "I will hear it again tonight, I think.",
            "I heard nothing, because I was not at home."
          ]
        },
        {
          "who": "Soused",
          "en": "I did not realise it was so late. We had friends over for my brother's birthday. What would you like me to do?",
          "cs": "Nevšiml jsem si, že je tak pozdě. Měli jsme návštěvu kvůli bratrovým narozeninám. Co byste chtěl, abych udělal?",
          "ty": false,
          "pron": "aj did not RIelajz it woz sou lejt wí hed frendz OUve fo maj BRAdhez BÉTHdej wot wud jú lajk mí tu dú"
        },
        {
          "who": "Ty",
          "en": "Could you keep the noise down after eleven o'clock, please? I would really appreciate it.",
          "cs": "Mohl byste být po jedenácté hodině potichu, prosím? Opravdu bych to ocenil.",
          "ty": true,
          "pron": "kud jú kíp dhe nojz daun ÁFte iLEvn eKLOK plíz aj wud RIeli ePRÍšiejt it",
          "wrong": [
            "Could you come to my birthday party tomorrow, please?",
            "Could you tell me where you bought your speakers, please?"
          ]
        },
        {
          "who": "Soused",
          "en": "Of course. If you ever have a problem, please tell me straight away. Would it help if I gave you my phone number?",
          "cs": "Samozřejmě. Kdybyste někdy měl problém, řekněte mi to hned. Pomohlo by, kdybych vám dal své telefonní číslo?",
          "ty": false,
          "pron": "ov kós if jú EVe hev e PROblem plíz tel mí strejt eWEJ wud it help if aj gejv jú maj foun NAmbe"
        },
        {
          "who": "Ty",
          "en": "Yes, that would be great. Then I can send you a message instead of knocking on your door.",
          "cs": "Ano, to by bylo skvělé. Pak vám mohu napsat zprávu místo klepání na dveře.",
          "ty": true,
          "pron": "jes dhat wud bí grejt dhen aj ken send jú e MEsidž inSTED ov NOKing on jó dó",
          "wrong": [
            "No, I live on the first floor, near the shop.",
            "I have already told you about the music last night."
          ]
        },
        {
          "who": "Soused",
          "en": "Thank you for being so understanding. By the way, would you like to come round for a coffee one afternoon?",
          "cs": "Děkuji, že jste tak chápavý. Mimochodem, nechtěl byste někdy odpoledne přijít na kávu?",
          "ty": false,
          "pron": "thenk jú fo BÍing sou andeSTENding baj dhe wej wud jú lajk tu kam raund fo e KOfi wan áfteNÚN"
        },
        {
          "who": "Ty",
          "en": "That would be lovely. How about Saturday at three?",
          "cs": "To by bylo milé. Co třeba v sobotu ve tři?",
          "ty": true,
          "pron": "dhat wud bí LAvli hau eBAUT SEtedej et thrí",
          "wrong": [
            "I was at the coffee shop on Saturday afternoon.",
            "Sorry, the music was too loud last night."
          ]
        }
      ]
    },
    {
      "id": "d56",
      "title": "Rozhovor s kariérním poradcem",
      "lines": [
        {
          "who": "Poradkyně",
          "en": "Welcome. Let us start with the basics. What are you doing at the moment?",
          "cs": "Vítejte. Začněme základy. Čím se právě teď zabýváte?",
          "ty": false,
          "pron": "WELkem let as stát widh dhe BEJsiks wot e jú DÚing et dhe MOUment"
        },
        {
          "who": "Ty",
          "en": "I work in an office, but I have been feeling bored for a long time. I would like a change.",
          "cs": "Pracuji v kanceláři, ale už dlouho se nudím. Chtěl bych změnu.",
          "ty": true,
          "pron": "aj wérk in en Ofis bat aj hev bín FÍling bód fo e lon tajm aj wud lajk e čejndž",
          "wrong": [
            "I would like a cup of coffee, please.",
            "Next year I will work in an office."
          ]
        },
        {
          "who": "Poradkyně",
          "en": "I see. What do you enjoy most about your current job?",
          "cs": "Chápu. Co vás na současné práci baví nejvíc?",
          "ty": false,
          "pron": "aj sí wot dú jú inDŽOJ moust eBAUT jó KArent džob"
        },
        {
          "who": "Ty",
          "en": "I enjoy working with people, and I like solving problems.",
          "cs": "Baví mě práce s lidmi a rád řeším problémy.",
          "ty": true,
          "pron": "aj inDŽOJ WÉking widh PÍpl end aj lajk SOLving PROblemz",
          "wrong": [
            "I get up at seven, and I travel to work by tram.",
            "I would like to enjoy a different job in a different city."
          ]
        },
        {
          "who": "Poradkyně",
          "en": "That is useful to know. If you could do any job in the world, what would it be?",
          "cs": "To je užitečné vědět. Kdybyste mohl dělat jakoukoli práci na světě, jaká by to byla?",
          "ty": false,
          "pron": "dhat iz JÚsful tu nou if jú kud dú Eni džob in dhe wéld wot wud it bí"
        },
        {
          "who": "Ty",
          "en": "If I could choose, I would teach adults, because I enjoy explaining things.",
          "cs": "Kdybych si mohl vybrat, učil bych dospělé, protože rád vysvětluji.",
          "ty": true,
          "pron": "if aj kud čúz aj wud tích eDALTS biKOZ aj inDŽOJ ikSPLEJning thingz",
          "wrong": [
            "If I were rich, I would buy a house by the sea.",
            "I taught at a school in Prague for three years."
          ]
        },
        {
          "who": "Poradkyně",
          "en": "Teaching is a good option. Do you have any qualifications that would help?",
          "cs": "Učení je dobrá možnost. Máte nějakou kvalifikaci, která by vám pomohla?",
          "ty": false,
          "pron": "TÍčing iz e gud OPšn dú jú hev Eni kwolifiKEJšnz dhat wud help"
        },
        {
          "who": "Ty",
          "en": "I have a degree in English, and I am thinking of doing a teaching course.",
          "cs": "Mám vysokoškolský titul z angličtiny a uvažuji o učitelském kurzu.",
          "ty": true,
          "pron": "aj hev e diGRÍ in INglish end aj em THINking ov DÚing e TÍčing kós",
          "wrong": [
            "I have a lot of free time on Saturdays.",
            "I have never wanted to teach anyone anything."
          ]
        },
        {
          "who": "Poradkyně",
          "en": "Excellent. How soon would you be ready to make a change?",
          "cs": "Výborně. Jak brzy byste byl připraven na změnu?",
          "ty": false,
          "pron": "EKsilent hau sún wud jú bí REdi tu mejk e čejndž"
        },
        {
          "who": "Ty",
          "en": "I could start a course in September, but I would need to save some money first.",
          "cs": "Mohl bych začít kurz v září, ale nejdřív bych si musel našetřit nějaké peníze.",
          "ty": true,
          "pron": "aj kud stát e kós in sepTEMbe bat aj wud nÍd tu sejv sam MAni fést",
          "wrong": [
            "I have worked in this office since I left university.",
            "I made a change last September, and it was a good decision."
          ]
        }
      ]
    },
    {
      "id": "d57",
      "title": "Debata o sociálních sítích",
      "lines": [
        {
          "who": "Kamarád",
          "en": "Do you think social media is good or bad for young people?",
          "cs": "Myslíš, že jsou sociální sítě pro mladé lidi dobré, nebo špatné?",
          "ty": false,
          "pron": "dú jú think SOUšl MÍdie iz gud ó bed fo jang PÍpl"
        },
        {
          "who": "Ty",
          "en": "I think it has both advantages and disadvantages. It helps people stay in touch, but it can also waste a lot of time.",
          "cs": "Myslím, že má výhody i nevýhody. Pomáhá lidem zůstat v kontaktu, ale může také zabrat hodně času.",
          "ty": true,
          "pron": "aj think it hez bouth edVÁNtidžiz end disedVÁNtidžiz it helps PÍpl stej in tač bat it ken ÓLsou wejst e lot ov tajm",
          "wrong": [
            "I think young people should buy more books.",
            "It was on television last night, and I watched it."
          ]
        },
        {
          "who": "Kamarád",
          "en": "That is true. Do you spend much time on it yourself?",
          "cs": "To je pravda. Trávíš na nich hodně času ty sám?",
          "ty": false,
          "pron": "dhat iz trú dú jú spend mač tajm on it jóSELF"
        },
        {
          "who": "Ty",
          "en": "Too much, to be honest. I check my phone about fifty times a day, and I would like to cut down.",
          "cs": "Upřímně, moc. Koukám do telefonu asi padesátkrát denně a rád bych to omezil.",
          "ty": true,
          "pron": "tú mač tu bí ONist aj ček maj foun eBAUT FIfti tajmz e dej end aj wud lajk tu kat daun",
          "wrong": [
            "I would rather not go out, because it is raining.",
            "I do not own a phone, but I check my emails every hour."
          ]
        },
        {
          "who": "Kamarád",
          "en": "Fifty times! Why do you think people find it so hard to stop?",
          "cs": "Padesátkrát! Proč podle tebe lidem tak těžko přestat?",
          "ty": false,
          "pron": "FIfti tajmz waj dú jú think PÍpl fajnd it sou hád tu stop"
        },
        {
          "who": "Ty",
          "en": "I suppose we are afraid of missing something, and every notification gives us a little reward.",
          "cs": "Asi se bojíme, že o něco přijdeme, a každé upozornění nám dává malou odměnu.",
          "ty": true,
          "pron": "aj sePOUZ wí e eFREJD ov MIsing SAMthing end EVri noutifiKEJšn givz as e LItl riWÓD",
          "wrong": [
            "I suppose I stopped because I was afraid of the dark.",
            "I stopped last year, and it was very easy."
          ]
        },
        {
          "who": "Kamarád",
          "en": "Interesting. Some people say it should be banned for children under sixteen. What is your opinion?",
          "cs": "Zajímavé. Někteří lidé říkají, že by měly být pro děti do šestnácti let zakázané. Jaký je tvůj názor?",
          "ty": false,
          "pron": "INtresting sam PÍpl sej it šud bí bend fo ČILdren ANde sikSTÍN wot iz jó ePINjen"
        },
        {
          "who": "Ty",
          "en": "I would not ban it completely, but I think there should be stricter rules and more education.",
          "cs": "Úplně bych je nezakazoval, ale myslím, že by měla být přísnější pravidla a víc vzdělávání.",
          "ty": true,
          "pron": "aj wud not ben it kemPLÍTli bat aj think dheə šud bí STRIKte rúlz end mó edžuKEJšn",
          "wrong": [
            "I think children under sixteen are usually at school until three.",
            "I have a nephew who is sixteen, and he lives in Leeds."
          ]
        },
        {
          "who": "Kamarád",
          "en": "That sounds reasonable. Would you ever consider deleting your accounts for a month?",
          "cs": "To zní rozumně. Uvažoval bys někdy o tom, že své účty na měsíc smažeš?",
          "ty": false,
          "pron": "dhat saundz RÍZnebl wud jú EVe kenSIde diLÍTing jó eKAUnts fo e manth"
        },
        {
          "who": "Ty",
          "en": "Maybe. If I did, I would probably read more and sleep better.",
          "cs": "Možná. Kdybych to udělal, asi bych víc četl a lépe spal.",
          "ty": true,
          "pron": "MEJbi if aj did aj wud PRObebli rít mó end slíp BEte",
          "wrong": [
            "I read a good book about the history of the internet last week.",
            "I have not got any accounts, but I always use my phone."
          ]
        }
      ]
    },
    {
      "id": "d58",
      "title": "Dobrovolnický den",
      "lines": [
        {
          "who": "Organizátor",
          "en": "Good morning, everyone, and thank you for volunteering today. Have you worked with us before?",
          "cs": "Dobré ráno všem a děkuji, že dnes pomáháte jako dobrovolníci. Pracovali jste s námi už někdy?",
          "ty": false,
          "pron": "gud MÓning EVriwan end thenk jú fo volenTIEing teDEJ hev jú wékt widh as biFÓ"
        },
        {
          "who": "Ty",
          "en": "No, this is my first time, but I have always wanted to help in the community.",
          "cs": "Ne, je to poprvé, ale vždycky jsem chtěla pomáhat v komunitě.",
          "ty": true,
          "pron": "nou dhis iz maj fést tajm bat aj hev ÓLwejz WONtid tu help in dhe keMJÚneti",
          "wrong": [
            "I would like to have a sandwich and a cup of tea, please.",
            "I volunteer every day, so I will go home now."
          ]
        },
        {
          "who": "Organizátor",
          "en": "Welcome! Today we are cleaning the riverside and planting trees. Which would you prefer to do?",
          "cs": "Vítejte! Dnes budeme uklízet břeh řeky a sázet stromy. Co byste raději dělala?",
          "ty": false,
          "pron": "WELkem teDEJ wí e KLÍning dhe RIvesajd end PLÁNting tríz wič wud jú priFÉ tu dú"
        },
        {
          "who": "Ty",
          "en": "I would rather plant trees, if that is all right. I am not very good at picking up rubbish.",
          "cs": "Raději bych sázela stromy, jestli je to v pořádku. Moc mi nejde sbírat odpadky.",
          "ty": true,
          "pron": "aj wud RÁdhe plánt tríz if dhat iz ól rajt aj em not VEri gud et PIking ap RAbiš",
          "wrong": [
            "I have cleaned the river, and now I would like to go home.",
            "I did not have breakfast, so I would prefer to have lunch first."
          ]
        },
        {
          "who": "Organizátor",
          "en": "No problem. Have you got any gloves, or do you need to borrow a pair?",
          "cs": "Žádný problém. Máte nějaké rukavice, nebo si potřebujete jedny půjčit?",
          "ty": false,
          "pron": "nou PROblem hev jú got Eni glavz ó dú jú nÍd tu BOrou e peə"
        },
        {
          "who": "Ty",
          "en": "I have not got any, so I would be grateful if I could borrow some.",
          "cs": "Žádné nemám, takže bych byla vděčná, kdybych si nějaké mohla půjčit.",
          "ty": true,
          "pron": "aj hev not got Eni sou aj wud bí GREJTful if aj kud BOrou sam",
          "wrong": [
            "Yes, I borrowed a book from the library last week.",
            "Yes, I have got a big bag, but I have not got any boots."
          ]
        },
        {
          "who": "Organizátor",
          "en": "Here you are. Now, how long can you stay today? We usually finish at four.",
          "cs": "Tady jsou. A jak dlouho dnes můžete zůstat? Obvykle končíme ve čtyři.",
          "ty": false,
          "pron": "hie jú e nau hau lon ken jú stej teDEJ wí JÚžueli FIniš et fó"
        },
        {
          "who": "Ty",
          "en": "I can stay until about three, because I have to pick up my grandson from school.",
          "cs": "Mohu zůstat zhruba do tří, protože musím vyzvednout vnuka ze školy.",
          "ty": true,
          "pron": "aj ken stej anTIL eBAUT thrí biKOZ aj hev tu pik ap maj GRENsan from skúl",
          "wrong": [
            "I started at nine, and I stayed until the end last time.",
            "My grandson picked me up from school yesterday."
          ]
        },
        {
          "who": "Organizátor",
          "en": "That is fine. What made you decide to volunteer?",
          "cs": "To je v pořádku. Proč jste se rozhodla stát se dobrovolnicí?",
          "ty": false,
          "pron": "dhat iz fajn wot mejd jú diSAJD tu volenTÍe"
        },
        {
          "who": "Ty",
          "en": "I have just retired, so I finally have some free time, and I want to do something useful.",
          "cs": "Právě jsem odešla do důchodu, takže mám konečně volný čas a chci dělat něco užitečného.",
          "ty": true,
          "pron": "aj hev džast riTAJed sou aj FAJneli hev sam frí tajm end aj wont tu dú SAMthing JÚsful",
          "wrong": [
            "I decided to bring some lunch for everyone.",
            "I will decide next week, when I have time."
          ]
        }
      ]
    },
    {
      "id": "d59",
      "title": "Nedorozumění v práci",
      "lines": [
        {
          "who": "Kolega",
          "en": "There you are! We waited for you in the client meeting. What happened?",
          "cs": "Tady jsi! Čekali jsme na tebe na schůzce s klientem. Co se stalo?",
          "ty": false,
          "pron": "dheə jú e wí WEJtid fo jú in dhe KLAJent MÍting wot HEpend"
        },
        {
          "who": "Ty",
          "en": "I am so sorry. I thought it was tomorrow. I must have misread your email.",
          "cs": "Moc se omlouvám. Myslel jsem, že je to zítra. Určitě jsem špatně přečetl tvůj e-mail.",
          "ty": true,
          "pron": "aj em sou SOri aj thót it woz teMOrou aj mast hev misRÍD jó Ímejl",
          "wrong": [
            "I am so sorry. I was at the meeting yesterday, and it went very well.",
            "It happened yesterday, and the client was very pleased."
          ]
        },
        {
          "who": "Kolega",
          "en": "Never mind. But the client was not happy to wait. Could you call them and explain?",
          "cs": "To nevadí. Ale klient nebyl rád, že musel čekat. Mohl bys mu zavolat a vysvětlit to?",
          "ty": false,
          "pron": "NEve majnd bat dhe KLAJent woz not HEpi tu wejt kud jú kól dhem end ikSPLEJN"
        },
        {
          "who": "Ty",
          "en": "Of course. I will call them now and apologise.",
          "cs": "Samozřejmě. Hned jim zavolám a omluvím se.",
          "ty": true,
          "pron": "ov kós aj wil kól dhem nau end ePOledžajz",
          "wrong": [
            "Of course. I called them yesterday, and they were pleased.",
            "Of course. I will wait for them in the meeting room."
          ]
        },
        {
          "who": "Kolega",
          "en": "Thanks. To be honest, I thought I had made the date clear. Which date did you understand?",
          "cs": "Díky. Upřímně, myslel jsem, že jsem datum uvedl jasně. Jaké datum jsi pochopil ty?",
          "ty": false,
          "pron": "thenks tu bí ONist aj thót aj hed mejd dhe dejt klie wič dejt did jú andeSTEND"
        },
        {
          "who": "Ty",
          "en": "The subject line said Thursday, but the email itself said Wednesday, so I got confused.",
          "cs": "V předmětu bylo uvedeno čtvrtek, ale v samotném e-mailu středa, tak jsem se zmátl.",
          "ty": true,
          "pron": "dhe SABdžikt lajn sed THÉZdej bat dhe Ímejl itSELF sed WENZdej sou aj got kenFJÚZD",
          "wrong": [
            "I understood that you wanted me to write the report.",
            "I understood it very well, so there was no misunderstanding."
          ]
        },
        {
          "who": "Kolega",
          "en": "Ah, that explains it. I changed the date and forgot to change the subject. How can we avoid this in the future?",
          "cs": "Aha, to to vysvětluje. Změnil jsem datum a zapomněl změnit předmět. Jak tomu můžeme příště předejít?",
          "ty": false,
          "pron": "á dhat ikSPLEJnz it aj čejndžd dhe dejt end feGOT tu čejndž dhe SABdžikt hau ken wí eVOJD dhis in dhe FJÚče"
        },
        {
          "who": "Ty",
          "en": "Maybe we could confirm important dates by phone or in the team calendar.",
          "cs": "Možná bychom mohli důležitá data potvrzovat telefonem nebo v týmovém kalendáři.",
          "ty": true,
          "pron": "MEJbi wí kud kenFÉM imPÓtnt dejts baj foun ó in dhe tím KElinde",
          "wrong": [
            "Maybe the client could come on Thursday, and I would wait for them.",
            "In the future, I will not read emails at all."
          ]
        },
        {
          "who": "Kolega",
          "en": "Good idea. I will send a calendar invitation for the new meeting. Would next Tuesday at ten work for you?",
          "cs": "Dobrý nápad. Pošlu pozvánku do kalendáře na novou schůzku. Vyhovovalo by ti příští úterý v deset?",
          "ty": false,
          "pron": "gud ajDIe aj wil send e KElinde inviTEJšn fo dhe njú MÍting wud nekst TJÚZdej et ten wérk fo jú"
        },
        {
          "who": "Ty",
          "en": "Yes, Tuesday at ten is fine. I will make sure I am on time.",
          "cs": "Ano, úterý v deset je v pořádku. Postarám se, abych byl včas.",
          "ty": true,
          "pron": "jes TJÚZdej et ten iz fajn aj wil mejk šó aj em on tajm",
          "wrong": [
            "Yes, I was on time at ten on Tuesday.",
            "Sorry, I will not be there, because I do not want to see the client."
          ]
        }
      ]
    },
    {
      "id": "d60",
      "title": "Kulturní šok v zahraničí",
      "lines": [
        {
          "who": "Kamarádka",
          "en": "So, you have been living in the UK for three months now. How are you finding it?",
          "cs": "Takže už jsi ve Spojeném království tři měsíce. Jak se ti tam líbí?",
          "ty": false,
          "pron": "sou jú hev bín LIving in dhe júKEJ fo thrí manths nau hau e jú FAJnding it"
        },
        {
          "who": "Ty",
          "en": "It is great, but there are things I still find strange. For example, everyone says sorry all the time.",
          "cs": "Je to skvělé, ale pár věcí mi stále přijde zvláštních. Třeba že se všichni pořád omlouvají.",
          "ty": true,
          "pron": "it iz grejt bat dheə e thingz aj stil fajnd strejndž fo igZÁMpl EVriwan sez SOri ól dhe tajm",
          "wrong": [
            "I have been living in the Czech Republic for thirty years.",
            "I will find it great when I live here for three months."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "Ha, that is very British! What else has surprised you?",
          "cs": "Ha, to je hodně britské! Co dalšího tě překvapilo?",
          "ty": false,
          "pron": "há dhat iz VEri BRItish wot els hez sePRAJZD jú"
        },
        {
          "who": "Ty",
          "en": "The weather changes so quickly, and nobody seems to mind queuing for ages.",
          "cs": "Počasí se tak rychle mění a nikomu nevadí stát celou věčnost ve frontě.",
          "ty": true,
          "pron": "dhe WEdhe ČEJndžiz sou KWIkli end NOUbedi símz tu majnd KJÚing fo EJdžiz",
          "wrong": [
            "I surprised my friend with a cake on her birthday.",
            "Nothing has surprised me, because I have never been abroad."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "Yes, the British do love a queue. What about the food? Have you tried anything unusual?",
          "cs": "Ano, Britové fronty milují. A co jídlo? Zkusila jsi něco neobvyklého?",
          "ty": false,
          "pron": "jes dhe BRItish dú lav e kjú wot eBAUT dhe fúd hev jú trajd ENithing anJÚžuel"
        },
        {
          "who": "Ty",
          "en": "Yes, I tried black pudding last week. It was better than I expected, but I would not eat it every day.",
          "cs": "Ano, minulý týden jsem ochutnala krvavé jelito. Bylo to lepší, než jsem čekala, ale nejedla bych to každý den.",
          "ty": true,
          "pron": "jes aj trajd blek PUding lást wík it woz BEte dhen aj ikSPEKtid bat aj wud not ít it EVri dej",
          "wrong": [
            "Yes, I went to a restaurant last week, but it was closed.",
            "I prefer eating at home, because restaurants here are quiet."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "Brave! And has it been hard to make friends there?",
          "cs": "Odvážné! A bylo těžké tam najít přátele?",
          "ty": false,
          "pron": "brejv end hez it bín hád tu mejk frendz dheə"
        },
        {
          "who": "Ty",
          "en": "A bit. People are polite, but it takes time to get to know them. I have joined a walking club, which helps.",
          "cs": "Trochu. Lidé jsou zdvořilí, ale chvíli trvá, než je člověk pozná. Přidala jsem se do turistického klubu, což pomáhá.",
          "ty": true,
          "pron": "e bit PÍpl e peLAJT bat it tejks tajm tu get tu nou dhem aj hev džojnd e WÓking klab wič helps",
          "wrong": [
            "It was not hard to find a flat, because my company helped me.",
            "It has been very hard to learn the language, but I do my best."
          ]
        },
        {
          "who": "Kamarádka",
          "en": "That sounds like a good idea. Do you ever miss home?",
          "cs": "To zní jako dobrý nápad. Stýská se ti někdy po domově?",
          "ty": false,
          "pron": "dhat saundz lajk e gud ajDIe dú jú EVe mis houm"
        },
        {
          "who": "Ty",
          "en": "Of course, especially my family and the food. But I think living abroad has made me more independent.",
          "cs": "Samozřejmě, hlavně po rodině a jídle. Ale myslím, že život v zahraničí ze mě udělal samostatnějšího člověka.",
          "ty": true,
          "pron": "ov kós iSPEšeli maj FEmli end dhe fúd bat aj think LIving eBRÓD hez mejd mí mó indiPENdent",
          "wrong": [
            "Yes, I miss the bus every morning, so I walk.",
            "Yes, my home has four rooms and a small garden."
          ]
        }
      ]
    }
  ],
  "grammar": {
    "scenes": [
      {
        "id": "g1",
        "title": "Čeština × angličtina",
        "text": "Čeština má jednu minulost, ale angličtina se ptá: skončil ten děj, nebo se týká i přítomnosti? Podle odpovědi použije Past Simple nebo Present Perfect.",
        "events": [
          {
            "id": "cz",
            "from": 5,
            "to": 55,
            "type": "rámec",
            "label": "česky: jedna minulost"
          },
          {
            "id": "ps",
            "from": 20,
            "to": 20,
            "type": "bod",
            "label": "skončilo to"
          },
          {
            "id": "pp",
            "from": 20,
            "to": 60,
            "type": "výsledek",
            "label": "týká se to i teď"
          }
        ],
        "steps": [
          {
            "show": [
              "cz"
            ],
            "text": "Česky stačí jedna minulost: „viděl jsem ten film“. Je jedno, jestli s tím něco souvisí i dnes."
          },
          {
            "show": [
              "cz",
              "ps"
            ],
            "text": "Angličtina se nejdřív ptá: je to uzavřená událost v minulosti (třeba loni)? Pak použije Past Simple."
          },
          {
            "show": [
              "cz",
              "ps",
              "pp"
            ],
            "text": "Nebo má děj následek či význam teď (třeba zkušenost)? Pak použije Present Perfect."
          }
        ],
        "sentences": [
          {
            "id": "g1-1",
            "en": "I saw that film last year.",
            "cs": "Ten film jsem viděl loni.",
            "pron": "aj só dhat film last jie"
          },
          {
            "id": "g1-2",
            "en": "I have seen that film.",
            "cs": "Ten film jsem už viděl.",
            "pron": "aj hev sín dhat film"
          }
        ]
      },
      {
        "id": "g2",
        "title": "Past Simple: uzavřený bod",
        "text": "Past Simple říká, že se něco stalo v určitém okamžiku v minulosti. Ten okamžik je odříznutý od přítomnosti a obvykle ho řekneme: yesterday, last week, two days ago.",
        "events": [
          {
            "id": "l",
            "from": 25,
            "to": 25,
            "type": "bod",
            "label": "ztratil jsem klíče"
          },
          {
            "id": "y",
            "from": 15,
            "to": 35,
            "type": "rámec",
            "label": "včera"
          }
        ],
        "steps": [
          {
            "show": [
              "l"
            ],
            "text": "Past Simple: děj se stal v jednom bodě v minulosti a skončil."
          },
          {
            "show": [
              "l",
              "y"
            ],
            "text": "Většinou řekneme kdy: yesterday, last year, in May, two days ago. Od TEĎ je to oddělené."
          }
        ],
        "sentences": [
          {
            "id": "g2-1",
            "en": "I lost my keys yesterday.",
            "cs": "Včera jsem ztratil klíče.",
            "pron": "aj lost maj kíz JEStedej"
          },
          {
            "id": "g2-2",
            "en": "She called me two days ago.",
            "cs": "Volala mi před dvěma dny.",
            "pron": "ší kóld mí tu dejz eGOU"
          },
          {
            "id": "g2-3",
            "en": "We went to London last year.",
            "cs": "Loni jsme jeli do Londýna.",
            "pron": "wí went tu LAndn last jie"
          }
        ]
      },
      {
        "id": "g3",
        "title": "Present Perfect: výsledek trvá teď",
        "text": "Present Perfect spojuje minulost s přítomností. Něco se stalo dřív, ale důležitý je výsledek teď. Tvoří se have nebo has a třetí tvar slovesa (lost, seen, been).",
        "events": [
          {
            "id": "l",
            "from": 30,
            "to": 30,
            "type": "bod",
            "label": "ztratil jsem klíče"
          },
          {
            "id": "r",
            "from": 30,
            "to": 60,
            "type": "výsledek",
            "label": "nemám je teď"
          }
        ],
        "steps": [
          {
            "show": [
              "l"
            ],
            "text": "Něco se stalo v minulosti, ale nezajímá nás kdy."
          },
          {
            "show": [
              "l",
              "r"
            ],
            "text": "Zajímá nás následek, který trvá do TEĎ: klíče jsou pořád pryč. Proto have + lost."
          }
        ],
        "sentences": [
          {
            "id": "g3-1",
            "en": "I have lost my keys.",
            "cs": "Ztratil jsem klíče (a nemám je).",
            "pron": "aj hev lost maj kíz"
          },
          {
            "id": "g3-2",
            "en": "She has broken her phone.",
            "cs": "Rozbila si telefon (a je rozbitý).",
            "pron": "ší hez BROUken he FOUN"
          },
          {
            "id": "g3-3",
            "en": "They have missed the bus.",
            "cs": "Ujel jim autobus (a teď čekají).",
            "pron": "dhej hev mist dhe bas"
          }
        ]
      },
      {
        "id": "g4",
        "title": "Zkušenost",
        "text": "Present Perfect říká i „někdy v životě“. Celé dosavadní období až do TEĎ je jedno velké období a nezáleží na tom, kdy přesně to bylo. Ptáme se Have you ever…? a odpovídáme I have / I have never…",
        "events": [
          {
            "id": "zivot",
            "from": 0,
            "to": 60,
            "type": "rámec",
            "label": "celý život až do teď"
          },
          {
            "id": "a",
            "from": 15,
            "to": 15,
            "type": "bod",
            "label": "jednou"
          },
          {
            "id": "b",
            "from": 40,
            "to": 40,
            "type": "bod",
            "label": "podruhé"
          }
        ],
        "steps": [
          {
            "show": [
              "zivot"
            ],
            "text": "Celý dosavadní život je jedno období až do TEĎ."
          },
          {
            "show": [
              "zivot",
              "a",
              "b"
            ],
            "text": "Zkušenost se mohla stát kdykoli. Nezáleží kdy, záleží, že ji máš: ever = někdy, never = nikdy dosud."
          }
        ],
        "sentences": [
          {
            "id": "g4-1",
            "en": "Have you ever been to London?",
            "cs": "Byl jsi někdy v Londýně?",
            "pron": "hev jú EVe bín tu LAndn"
          },
          {
            "id": "g4-2",
            "en": "I have never eaten sushi.",
            "cs": "Nikdy jsem nejedl sushi.",
            "pron": "aj hev NEve ítn SÚši"
          },
          {
            "id": "g4-3",
            "en": "She has visited Paris twice.",
            "cs": "Dvakrát navštívila Paříž.",
            "pron": "ší hez VIzitid PAris twajs"
          }
        ]
      },
      {
        "id": "g5",
        "title": "for a since",
        "text": "Když děj začal v minulosti a trvá dodnes, česky použijeme přítomný čas („bydlím tu pět let“). Angličtina použije Present Perfect: I have lived here for five years.",
        "events": [
          {
            "id": "s",
            "from": 20,
            "to": 20,
            "type": "bod",
            "label": "začátek"
          },
          {
            "id": "d",
            "from": 20,
            "to": 60,
            "type": "úsek",
            "label": "trvá dodnes"
          }
        ],
        "steps": [
          {
            "show": [
              "s"
            ],
            "text": "Děj začal v minulosti."
          },
          {
            "show": [
              "s",
              "d"
            ],
            "text": "A trvá až do TEĎ. Česky řekneš „bydlím tu pět let“ (přítomný čas), anglicky „I have lived here…“"
          },
          {
            "show": [
              "s",
              "d"
            ],
            "text": "for = jak dlouho (for five years), since = od kdy (since Monday)."
          }
        ],
        "sentences": [
          {
            "id": "g5-1",
            "en": "I have lived here for five years.",
            "cs": "Bydlím tu pět let.",
            "pron": "aj hev livd hie fó fajv jiez"
          },
          {
            "id": "g5-2",
            "en": "He has worked here since Monday.",
            "cs": "Pracuje tu od pondělí.",
            "pron": "hí hez wékt hie sins MAndej"
          },
          {
            "id": "g5-3",
            "en": "How long have you lived here?",
            "cs": "Jak dlouho tu bydlíš?",
            "pron": "hau long hev jú livd hie"
          }
        ]
      },
      {
        "id": "g6",
        "title": "just, already, yet",
        "text": "Tři malá slovíčka s Present Perfectem: just (právě teď), already (už) a yet (zatím; v otázce a záporu).",
        "events": [
          {
            "id": "j",
            "from": 55,
            "to": 55,
            "type": "bod",
            "label": "just: právě teď"
          },
          {
            "id": "al",
            "from": 40,
            "to": 40,
            "type": "bod",
            "label": "already: už"
          },
          {
            "id": "ye",
            "from": 75,
            "to": 75,
            "type": "bod",
            "label": "yet: zatím ne"
          }
        ],
        "steps": [
          {
            "show": [
              "j"
            ],
            "text": "just = právě teď, těsně před TEĎ: I have just finished."
          },
          {
            "show": [
              "j",
              "al"
            ],
            "text": "already = už (dřív, než se čekalo): She has already left."
          },
          {
            "show": [
              "j",
              "al",
              "ye"
            ],
            "text": "yet = zatím (ne): I haven't eaten yet. Tečka za TEĎ ukazuje, že to ještě přijde."
          }
        ],
        "sentences": [
          {
            "id": "g6-1",
            "en": "I have just finished.",
            "cs": "Právě jsem skončil.",
            "pron": "aj hev džast FIništ"
          },
          {
            "id": "g6-2",
            "en": "She has already left.",
            "cs": "Už odešla.",
            "pron": "ší hez ólREdi left"
          },
          {
            "id": "g6-3",
            "en": "I haven't eaten yet.",
            "cs": "Ještě jsem nejedl.",
            "pron": "aj HEvnt ítn jet"
          }
        ]
      }
    ],
    "quiz": [
      {
        "id": "gq1",
        "en": "I lost my keys yesterday.",
        "cs": "Včera jsem ztratil klíče.",
        "answer": "PS",
        "why": "Je tam yesterday, tedy konkrétní čas v minulosti.",
        "pron": "aj lost maj kíz JEStedej"
      },
      {
        "id": "gq2",
        "en": "She visited Paris last year.",
        "cs": "Loni navštívila Paříž.",
        "answer": "PS",
        "why": "Last year je uzavřené období, které skončilo.",
        "pron": "ší VIzitid PAris last jie"
      },
      {
        "id": "gq3",
        "en": "We saw that film two days ago.",
        "cs": "Ten film jsme viděli před dvěma dny.",
        "answer": "PS",
        "why": "Ago říká, kdy přesně se to stalo.",
        "pron": "wí só dhat film tu dejz eGOU"
      },
      {
        "id": "gq4",
        "en": "He didn't call me on Monday.",
        "cs": "V pondělí mi nezavolal.",
        "answer": "PS",
        "why": "On Monday je konkrétní den v minulosti.",
        "pron": "hí DIdnt kól mí on MAndej"
      },
      {
        "id": "gq5",
        "en": "I bought this bag last month.",
        "cs": "Tu tašku jsem koupil minulý měsíc.",
        "answer": "PS",
        "why": "Last month je uzavřený čas v minulosti.",
        "pron": "aj bót dhis beg last manth"
      },
      {
        "id": "gq6",
        "en": "They arrived at six o'clock.",
        "cs": "Přijeli v šest hodin.",
        "answer": "PS",
        "why": "Přesná hodina znamená Past Simple.",
        "pron": "dhej eRAJvd et siks eKLOK"
      },
      {
        "id": "gq7",
        "en": "When did you finish school?",
        "cs": "Kdy jsi dokončil školu?",
        "answer": "PS",
        "why": "Otázka s When ptá na konkrétní čas, proto Past Simple.",
        "pron": "wen did jú FInIš skúl"
      },
      {
        "id": "gq8",
        "en": "I have lost my keys.",
        "cs": "Ztratil jsem klíče (a nemám je).",
        "answer": "PP",
        "why": "Čas neříkáme, důležitý je následek: klíče jsou pryč teď.",
        "pron": "aj hev lost maj kíz"
      },
      {
        "id": "gq9",
        "en": "Have you ever been to Prague?",
        "cs": "Byl jsi někdy v Praze?",
        "answer": "PP",
        "why": "Ever znamená někdy v životě, to je zkušenost.",
        "pron": "hev jú EVe bín tu prág"
      },
      {
        "id": "gq10",
        "en": "I have never eaten sushi.",
        "cs": "Nikdy jsem nejedl sushi.",
        "answer": "PP",
        "why": "Never znamená nikdy dosud, tedy až do teď.",
        "pron": "aj hev NEve ítn SÚši"
      },
      {
        "id": "gq11",
        "en": "She has already left.",
        "cs": "Už odešla.",
        "answer": "PP",
        "why": "Already a následek teď: už tu není.",
        "pron": "ší hez ólREdi left"
      },
      {
        "id": "gq12",
        "en": "We have lived here for ten years.",
        "cs": "Bydlíme tu deset let.",
        "answer": "PP",
        "why": "For ukazuje, že to trvá až do teď.",
        "pron": "wí hev livd hie fó ten jiez"
      },
      {
        "id": "gq13",
        "en": "He has just finished work.",
        "cs": "Právě skončil práci.",
        "answer": "PP",
        "why": "Just znamená právě teď, výsledek platí teď.",
        "pron": "hí hez džast FIništ wék"
      },
      {
        "id": "gq14",
        "en": "I haven't seen him since Monday.",
        "cs": "Neviděl jsem ho od pondělí.",
        "answer": "PP",
        "why": "Since znamená od kdy a trvá až do teď.",
        "pron": "aj HEvnt sín him sins MAndej"
      }
    ]
  },
  "prepositions": {
    "scenes": [
      {
        "id": "p1",
        "title": "Čeština × angličtina",
        "text": "Česky řekneme skoro vždy „v“ nebo „na“. Angličtina se ptá jinak: je to místo jako bod, plocha, nebo prostor? Podle odpovědi použije at, on, nebo in.",
        "elements": [
          {
            "id": "dv",
            "type": "bod",
            "label": "dveře",
            "relation": null
          },
          {
            "id": "st",
            "type": "plocha",
            "label": "stůl",
            "relation": null
          },
          {
            "id": "mi",
            "type": "prostor",
            "label": "místnost",
            "relation": null
          },
          {
            "id": "p1",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "at",
              "target": "dv"
            }
          },
          {
            "id": "p2",
            "type": "postava",
            "label": "šálek",
            "relation": {
              "kind": "on",
              "target": "st"
            }
          },
          {
            "id": "p3",
            "type": "postava",
            "label": "pes",
            "relation": {
              "kind": "in",
              "target": "mi"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "dv",
              "p1"
            ],
            "text": "Bod: místo vnímáme jako značku na mapě, třeba dveře. Říkáme at."
          },
          {
            "show": [
              "dv",
              "p1",
              "st",
              "p2"
            ],
            "text": "Plocha: něco leží nebo visí na povrchu, třeba na stole. Říkáme on."
          },
          {
            "show": [
              "dv",
              "p1",
              "st",
              "p2",
              "mi",
              "p3"
            ],
            "text": "Prostor: něco je uvnitř, obklopené stěnami nebo hranicemi, třeba v místnosti. Říkáme in."
          }
        ],
        "sentences": [
          {
            "id": "p1-1",
            "en": "I am at the door.",
            "cs": "Jsem u dveří.",
            "pron": "aj em et dhe dó"
          },
          {
            "id": "p1-2",
            "en": "The cup is on the table.",
            "cs": "Šálek je na stole.",
            "pron": "dhe kap iz on dhe TEjbl"
          },
          {
            "id": "p1-3",
            "en": "The dog is in the room.",
            "cs": "Pes je v místnosti.",
            "pron": "dhe dog iz in dhe rúm"
          }
        ]
      },
      {
        "id": "p2",
        "title": "at = bod",
        "text": "At použijeme, když místo bereme jako jeden bod, kde se něco děje nebo kde se potkáme. Je to třeba dveře, škola, zastávka, nádraží nebo práce.",
        "elements": [
          {
            "id": "dv",
            "type": "bod",
            "label": "dveře",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "at",
              "target": "dv"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "dv"
            ],
            "text": "Dveře jsou jeden bod, místo, kde se dá stát nebo na někoho počkat."
          },
          {
            "show": [
              "dv",
              "ja"
            ],
            "text": "Stojím u toho bodu, tedy at the door. Stejně: at school, at the bus stop, at the station, at work."
          }
        ],
        "sentences": [
          {
            "id": "p2-1",
            "en": "I am at the door.",
            "cs": "Jsem u dveří.",
            "pron": "aj em et dhe dó"
          },
          {
            "id": "p2-2",
            "en": "She is at school.",
            "cs": "Je ve škole.",
            "pron": "ší iz et skúl"
          },
          {
            "id": "p2-3",
            "en": "He is at the bus stop.",
            "cs": "Je na zastávce.",
            "pron": "hí iz et dhe bas stop"
          }
        ]
      },
      {
        "id": "p3",
        "title": "on = plocha / linka",
        "text": "On použijeme, když je něco na povrchu: na zdi, na stole, na podlaží budovy. Je to plocha nebo linka, na které něco leží, visí nebo se nachází.",
        "elements": [
          {
            "id": "st",
            "type": "plocha",
            "label": "stůl",
            "relation": null
          },
          {
            "id": "kn",
            "type": "postava",
            "label": "kniha",
            "relation": {
              "kind": "on",
              "target": "st"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "st"
            ],
            "text": "Stůl je plocha. Něco na ní může ležet."
          },
          {
            "show": [
              "st",
              "kn"
            ],
            "text": "Kniha leží na ploše, tedy on the table. Stejně: on the wall, on the first floor."
          }
        ],
        "sentences": [
          {
            "id": "p3-1",
            "en": "The picture is on the wall.",
            "cs": "Obraz visí na zdi.",
            "pron": "dhe PIkče iz on dhe wól"
          },
          {
            "id": "p3-2",
            "en": "The book is on the table.",
            "cs": "Kniha je na stole.",
            "pron": "dhe buk iz on dhe TEjbl"
          },
          {
            "id": "p3-3",
            "en": "My room is on the first floor.",
            "cs": "Můj pokoj je v prvním patře.",
            "pron": "maj rúm iz on dhe fést fló"
          }
        ]
      },
      {
        "id": "p4",
        "title": "in = prostor",
        "text": "In použijeme, když je něco uvnitř prostoru, který něco obklopuje: místnost, zahrada, město nebo země. Je to prostor s hranicemi.",
        "elements": [
          {
            "id": "mi",
            "type": "prostor",
            "label": "místnost",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "in",
              "target": "mi"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "mi"
            ],
            "text": "Místnost je prostor. Má stěny, podlahu a strop, takže se v ní dá být uvnitř."
          },
          {
            "show": [
              "mi",
              "ja"
            ],
            "text": "Jsem uvnitř toho prostoru, tedy in the room. Stejně: in the garden, in London."
          }
        ],
        "sentences": [
          {
            "id": "p4-1",
            "en": "I am in the room.",
            "cs": "Jsem v místnosti.",
            "pron": "aj em in dhe rúm"
          },
          {
            "id": "p4-2",
            "en": "The dog is in the garden.",
            "cs": "Pes je na zahradě.",
            "pron": "dhe dog iz in dhe GÁdn"
          },
          {
            "id": "p4-3",
            "en": "They live in London.",
            "cs": "Bydlí v Londýně.",
            "pron": "dhej liv in LAndn"
          }
        ]
      },
      {
        "id": "p5",
        "title": "Doprava",
        "text": "Po autobuse, vlaku nebo letadle se dá chodit, proto jsou to plochy a říkáme on. Auto a taxi jsou malé a uzavřené, proto jsou to prostory a říkáme in.",
        "elements": [
          {
            "id": "autobus",
            "type": "plocha",
            "label": "autobus",
            "relation": null
          },
          {
            "id": "auto",
            "type": "prostor",
            "label": "auto",
            "relation": null
          },
          {
            "id": "p1",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "on",
              "target": "autobus"
            }
          },
          {
            "id": "p2",
            "type": "postava",
            "label": "ona",
            "relation": {
              "kind": "in",
              "target": "auto"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "autobus",
              "p1"
            ],
            "text": "Po velkém vozidle se dá chodit: on the bus, on the train, on the plane. Je to plocha."
          },
          {
            "show": [
              "autobus",
              "p1",
              "auto",
              "p2"
            ],
            "text": "Malé uzavřené vozidlo je prostor: in the car, in a taxi."
          },
          {
            "show": [
              "autobus",
              "p1",
              "auto",
              "p2"
            ],
            "text": "Pozor, výjimky: na kole a na koni se sedí nahoře, proto on a bike, on a horse."
          }
        ],
        "sentences": [
          {
            "id": "p5-1",
            "en": "I am on the bus.",
            "cs": "Jsem v autobuse.",
            "pron": "aj em on dhe bas"
          },
          {
            "id": "p5-2",
            "en": "She is in the car.",
            "cs": "Sedí v autě.",
            "pron": "ší iz in dhe ká"
          },
          {
            "id": "p5-3",
            "en": "We are in a taxi.",
            "cs": "Jedeme v taxíku.",
            "pron": "wí á in e TAKsi"
          }
        ]
      },
      {
        "id": "p6",
        "title": "Shrnutí",
        "text": "Tři otázky: je to bod (at), plocha (on), nebo prostor (in)? Stejné slovo „v“ nebo „na“ z češtiny tak dostane správnou anglickou předložku.",
        "elements": [
          {
            "id": "dv",
            "type": "bod",
            "label": "dveře",
            "relation": null
          },
          {
            "id": "st",
            "type": "plocha",
            "label": "stůl",
            "relation": null
          },
          {
            "id": "mi",
            "type": "prostor",
            "label": "místnost",
            "relation": null
          },
          {
            "id": "p1",
            "type": "postava",
            "label": "kočka",
            "relation": {
              "kind": "at",
              "target": "dv"
            }
          },
          {
            "id": "p2",
            "type": "postava",
            "label": "šálek",
            "relation": {
              "kind": "on",
              "target": "st"
            }
          },
          {
            "id": "p3",
            "type": "postava",
            "label": "pes",
            "relation": {
              "kind": "in",
              "target": "mi"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "dv",
              "p1"
            ],
            "text": "Jeden bod: at the door."
          },
          {
            "show": [
              "dv",
              "p1",
              "st",
              "p2"
            ],
            "text": "Jedna plocha: on the table."
          },
          {
            "show": [
              "dv",
              "p1",
              "st",
              "p2",
              "mi",
              "p3"
            ],
            "text": "Jeden prostor: in the room. Před každou předložkou si řekni: bod, plocha, prostor?"
          }
        ],
        "sentences": [
          {
            "id": "p6-1",
            "en": "The cat is at the door.",
            "cs": "Kočka je u dveří.",
            "pron": "dhe ket iz et dhe dó"
          },
          {
            "id": "p6-2",
            "en": "The cup is on the table.",
            "cs": "Šálek je na stole.",
            "pron": "dhe kap iz on dhe TEjbl"
          },
          {
            "id": "p6-3",
            "en": "The dog is in the room.",
            "cs": "Pes je v místnosti.",
            "pron": "dhe dog iz in dhe rúm"
          }
        ]
      }
    ],
    "quiz": [
      {
        "id": "pq1",
        "en": "She is ___ the door.",
        "cs": "Je u dveří.",
        "answer": "at",
        "why": "Dveře jsou bod, místo, u kterého stojíme.",
        "pron": "ší iz et dhe dó",
        "full": "She is at the door."
      },
      {
        "id": "pq2",
        "en": "The picture is ___ the wall.",
        "cs": "Obraz visí na zdi.",
        "answer": "on",
        "why": "Zeď je plocha, na které něco visí.",
        "pron": "dhe PIkče iz on dhe wól",
        "full": "The picture is on the wall."
      },
      {
        "id": "pq3",
        "en": "The chair is ___ the room.",
        "cs": "Židle je v místnosti.",
        "answer": "in",
        "why": "Místnost je prostor, jsme v ní uvnitř.",
        "pron": "dhe čeə iz in dhe rúm",
        "full": "The chair is in the room."
      },
      {
        "id": "pq4",
        "en": "I am ___ school.",
        "cs": "Jsem ve škole.",
        "answer": "at",
        "why": "Škola je místo chápané jako bod.",
        "pron": "aj em et skúl",
        "full": "I am at school."
      },
      {
        "id": "pq5",
        "en": "The cup is ___ the table.",
        "cs": "Šálek je na stole.",
        "answer": "on",
        "why": "Stůl je plocha, na které něco leží.",
        "pron": "dhe kap iz on dhe TEjbl",
        "full": "The cup is on the table."
      },
      {
        "id": "pq6",
        "en": "The children are ___ the garden.",
        "cs": "Děti jsou na zahradě.",
        "answer": "in",
        "why": "Zahrada je prostor s hranicemi, jsme v ní uvnitř.",
        "pron": "dhe ČILdren á in dhe GÁdn",
        "full": "The children are in the garden."
      },
      {
        "id": "pq7",
        "en": "We are ___ the bus stop.",
        "cs": "Jsme na zastávce.",
        "answer": "at",
        "why": "Zastávka je bod, místo setkání.",
        "pron": "wí á et dhe bas stop",
        "full": "We are at the bus stop."
      },
      {
        "id": "pq8",
        "en": "My flat is ___ the first floor.",
        "cs": "Můj byt je v prvním patře.",
        "answer": "on",
        "why": "Patro je úroveň, tedy plocha budovy.",
        "pron": "maj flet iz on dhe fést fló",
        "full": "My flat is on the first floor."
      },
      {
        "id": "pq9",
        "en": "My aunt lives ___ London.",
        "cs": "Moje teta bydlí v Londýně.",
        "answer": "in",
        "why": "Město je prostor, ve kterém se bydlí.",
        "pron": "maj ánt livz in LAndn",
        "full": "My aunt lives in London."
      },
      {
        "id": "pq10",
        "en": "He is ___ the station.",
        "cs": "Je na nádraží.",
        "answer": "at",
        "why": "Nádraží je místo chápané jako bod.",
        "pron": "hí iz et dhe STejšn",
        "full": "He is at the station."
      },
      {
        "id": "pq11",
        "en": "I am ___ the bus.",
        "cs": "Jsem v autobuse.",
        "answer": "on",
        "why": "Po autobuse se dá chodit, je to plocha.",
        "pron": "aj em on dhe bas",
        "full": "I am on the bus."
      },
      {
        "id": "pq12",
        "en": "He is ___ the car.",
        "cs": "Sedí v autě.",
        "answer": "in",
        "why": "Auto je malé uzavřené vozidlo, tedy prostor.",
        "pron": "hí iz in dhe ká",
        "full": "He is in the car."
      },
      {
        "id": "pq13",
        "en": "They are ___ work.",
        "cs": "Jsou v práci.",
        "answer": "at",
        "why": "Práce je místo chápané jako bod.",
        "pron": "dhej á et wék",
        "full": "They are at work."
      },
      {
        "id": "pq14",
        "en": "We are ___ the plane.",
        "cs": "Jsme v letadle.",
        "answer": "on",
        "why": "Po letadle se dá chodit, je to plocha.",
        "pron": "wí á on dhe plejn",
        "full": "We are on the plane."
      },
      {
        "id": "pq15",
        "en": "She is ___ a taxi.",
        "cs": "Jede v taxíku.",
        "answer": "in",
        "why": "Taxi je malé uzavřené vozidlo, tedy prostor.",
        "pron": "ší iz in e TAKsi",
        "full": "She is in a taxi."
      }
    ]
  },
  "timePrepositions": {
    "scenes": [
      {
        "id": "t1",
        "title": "Čeština × angličtina",
        "text": "Česky řekneme „v pět“, „v pondělí“, „v květnu“ a ani nás nenapadne, že jde o tři různé věci. Angličtina se ptá: je to okamžik, den, nebo delší úsek? Podle odpovědi použije at, on, nebo in.",
        "elements": [
          {
            "id": "ho",
            "type": "hodiny",
            "label": "pět hodin",
            "relation": null
          },
          {
            "id": "dn",
            "type": "den",
            "label": "pondělí",
            "relation": null
          },
          {
            "id": "ob",
            "type": "obdobi",
            "label": "květen",
            "relation": null
          },
          {
            "id": "p1",
            "type": "postava",
            "label": "schůzka",
            "relation": {
              "kind": "at",
              "target": "ho"
            }
          },
          {
            "id": "p2",
            "type": "postava",
            "label": "film",
            "relation": {
              "kind": "on",
              "target": "dn"
            }
          },
          {
            "id": "p3",
            "type": "postava",
            "label": "dovolená",
            "relation": {
              "kind": "in",
              "target": "ob"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "ho",
              "p1"
            ],
            "text": "Okamžik: přesný čas na hodinách, třeba pět hodin. Říkáme at."
          },
          {
            "show": [
              "ho",
              "p1",
              "dn",
              "p2"
            ],
            "text": "Den: celý den v týdnu nebo v kalendáři, třeba pondělí. Říkáme on."
          },
          {
            "show": [
              "ho",
              "p1",
              "dn",
              "p2",
              "ob",
              "p3"
            ],
            "text": "Úsek: delší doba, třeba měsíc, roční období nebo rok. Říkáme in."
          }
        ],
        "sentences": [
          {
            "id": "t1-1",
            "en": "The meeting is at five o'clock.",
            "cs": "Schůzka je v pět hodin.",
            "pron": "dhe MÍting iz et fajv eKLOK"
          },
          {
            "id": "t1-2",
            "en": "The film is on Monday.",
            "cs": "Film je v pondělí.",
            "pron": "dhe film iz on MANdej"
          },
          {
            "id": "t1-3",
            "en": "We have a holiday in May.",
            "cs": "Máme dovolenou v květnu.",
            "pron": "wí hev e HOlidej in mej"
          }
        ]
      },
      {
        "id": "t2",
        "title": "at = okamžik",
        "text": "At použijeme, když čas bereme jako jeden okamžik na hodinách. Je to přesná hodina, poledne, půlnoc, noc nebo víkend (v britské angličtině at the weekend).",
        "elements": [
          {
            "id": "ho",
            "type": "hodiny",
            "label": "pět hodin",
            "relation": null
          },
          {
            "id": "sc",
            "type": "postava",
            "label": "schůzka",
            "relation": {
              "kind": "at",
              "target": "ho"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "ho"
            ],
            "text": "Hodiny ukazují jeden okamžik: pět hodin."
          },
          {
            "show": [
              "ho",
              "sc"
            ],
            "text": "Schůzka začíná v tom okamžiku, tedy at five o'clock. Stejně: at noon, at midnight, at night, at the weekend."
          }
        ],
        "sentences": [
          {
            "id": "t2-1",
            "en": "The meeting is at five o'clock.",
            "cs": "Schůzka je v pět hodin.",
            "pron": "dhe MÍting iz et fajv eKLOK"
          },
          {
            "id": "t2-2",
            "en": "The train leaves at noon.",
            "cs": "Vlak odjíždí v poledne.",
            "pron": "dhe trejn lívz et nún"
          },
          {
            "id": "t2-3",
            "en": "I sleep at night.",
            "cs": "Spím v noci.",
            "pron": "aj slíp et najt"
          }
        ]
      },
      {
        "id": "t3",
        "title": "on = den",
        "text": "On použijeme, když mluvíme o dni: o dni v týdnu, o datu nebo o zvláštním dni, třeba narozeninách. Den je plocha v kalendáři, na kterou se událost zapíše.",
        "elements": [
          {
            "id": "dn",
            "type": "den",
            "label": "pondělí",
            "relation": null
          },
          {
            "id": "fi",
            "type": "postava",
            "label": "film",
            "relation": {
              "kind": "on",
              "target": "dn"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "dn"
            ],
            "text": "List kalendáře je jeden den: pondělí."
          },
          {
            "show": [
              "dn",
              "fi"
            ],
            "text": "Film je zapsaný na ten den, tedy on Monday. Stejně: on Friday, on my birthday, on the fifth of May. Když přidáš část dne, den má přednost: on Monday morning."
          }
        ],
        "sentences": [
          {
            "id": "t3-1",
            "en": "The film is on Monday.",
            "cs": "Film je v pondělí.",
            "pron": "dhe film iz on MANdej"
          },
          {
            "id": "t3-2",
            "en": "My birthday is on the fifth of May.",
            "cs": "Moje narozeniny jsou pátého května.",
            "pron": "maj BÉTHdej iz on dhe fifth ev mej"
          },
          {
            "id": "t3-3",
            "en": "We have a party on Saturday.",
            "cs": "Máme party v sobotu.",
            "pron": "wí hev e PÁti on SAtedej"
          }
        ]
      },
      {
        "id": "t4",
        "title": "in = úsek",
        "text": "In použijeme, když je čas delší úsek, ve kterém se něco děje: měsíc, roční období, rok nebo část dne (in the morning, in the afternoon, in the evening). Je to rámec, uvnitř kterého něco je.",
        "elements": [
          {
            "id": "ob",
            "type": "obdobi",
            "label": "květen",
            "relation": null
          },
          {
            "id": "dd",
            "type": "postava",
            "label": "dovolená",
            "relation": {
              "kind": "in",
              "target": "ob"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "ob"
            ],
            "text": "Květen je delší úsek, má začátek a konec."
          },
          {
            "show": [
              "ob",
              "dd"
            ],
            "text": "Dovolená se odehrává uvnitř toho úseku, tedy in May. Stejně: in summer, in winter, in twenty twenty-six, in the morning."
          }
        ],
        "sentences": [
          {
            "id": "t4-1",
            "en": "We have a holiday in May.",
            "cs": "Máme dovolenou v květnu.",
            "pron": "wí hev e HOlidej in mej"
          },
          {
            "id": "t4-2",
            "en": "It is cold in winter.",
            "cs": "V zimě je zima.",
            "pron": "it iz kould in WINte"
          },
          {
            "id": "t4-3",
            "en": "I work in the morning.",
            "cs": "Pracuji dopoledne.",
            "pron": "aj wék in dhe MÓning"
          }
        ]
      },
      {
        "id": "t5",
        "title": "Výjimky a časté chyby",
        "text": "Pár výrazů se nedá odvodit, je dobré si je zapamatovat. Říká se at night, ale in the morning. Když k dni přidáš část dne, drží se on: on Monday morning. Britové říkají at the weekend. A před tomorrow, today, yesterday, next week a this year se předložka vůbec neříká.",
        "elements": [
          {
            "id": "no",
            "type": "hodiny",
            "label": "noc",
            "relation": null,
            "hour": 12
          },
          {
            "id": "ra",
            "type": "obdobi",
            "label": "ráno",
            "relation": null
          },
          {
            "id": "po",
            "type": "den",
            "label": "pondělí",
            "relation": null
          },
          {
            "id": "p1",
            "type": "postava",
            "label": "spánek",
            "relation": {
              "kind": "at",
              "target": "no"
            }
          },
          {
            "id": "p2",
            "type": "postava",
            "label": "snídaně",
            "relation": {
              "kind": "in",
              "target": "ra"
            }
          },
          {
            "id": "p3",
            "type": "postava",
            "label": "schůzka",
            "relation": {
              "kind": "on",
              "target": "po"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "no",
              "p1"
            ],
            "text": "Noc se bere jako okamžik: at night."
          },
          {
            "show": [
              "no",
              "p1",
              "ra",
              "p2"
            ],
            "text": "Ale ráno, odpoledne a večer jsou úseky: in the morning, in the afternoon, in the evening."
          },
          {
            "show": [
              "no",
              "p1",
              "ra",
              "p2",
              "po",
              "p3"
            ],
            "text": "Ráno v pondělí patří ke konkrétnímu dni, proto on Monday morning. Dále: at the weekend. Žádnou předložku nepotřebuješ u tomorrow, today, yesterday, next week a this year."
          }
        ],
        "sentences": [
          {
            "id": "t5-1",
            "en": "I sleep at night.",
            "cs": "Spím v noci.",
            "pron": "aj slíp et najt"
          },
          {
            "id": "t5-2",
            "en": "We have breakfast in the morning.",
            "cs": "Snídáme ráno.",
            "pron": "wí hev BREKfest in dhe MÓning"
          },
          {
            "id": "t5-3",
            "en": "The meeting is on Monday morning.",
            "cs": "Schůzka je v pondělí ráno.",
            "pron": "dhe MÍting iz on MANdej MÓning"
          },
          {
            "id": "t5-4",
            "en": "I am at home at the weekend.",
            "cs": "O víkendu jsem doma.",
            "pron": "aj em et houm et dhe wíkEND"
          }
        ]
      },
      {
        "id": "t6",
        "title": "Shrnutí",
        "text": "Tři otázky: je to okamžik (at), den (on), nebo úsek (in)? Stejné české „v“ nebo „o“ tak dostane správnou anglickou předložku.",
        "elements": [
          {
            "id": "ho",
            "type": "hodiny",
            "label": "pět hodin",
            "relation": null
          },
          {
            "id": "dn",
            "type": "den",
            "label": "pondělí",
            "relation": null
          },
          {
            "id": "ob",
            "type": "obdobi",
            "label": "léto",
            "relation": null
          },
          {
            "id": "p1",
            "type": "postava",
            "label": "večeře",
            "relation": {
              "kind": "at",
              "target": "ho"
            }
          },
          {
            "id": "p2",
            "type": "postava",
            "label": "koncert",
            "relation": {
              "kind": "on",
              "target": "dn"
            }
          },
          {
            "id": "p3",
            "type": "postava",
            "label": "prázdniny",
            "relation": {
              "kind": "in",
              "target": "ob"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "ho",
              "p1"
            ],
            "text": "Jeden okamžik: at five o'clock."
          },
          {
            "show": [
              "ho",
              "p1",
              "dn",
              "p2"
            ],
            "text": "Jeden den: on Monday."
          },
          {
            "show": [
              "ho",
              "p1",
              "dn",
              "p2",
              "ob",
              "p3"
            ],
            "text": "Jeden úsek: in summer. Před každou předložkou si řekni: okamžik, den, úsek?"
          }
        ],
        "sentences": [
          {
            "id": "t6-1",
            "en": "We have dinner at five o'clock.",
            "cs": "Večeříme v pět hodin.",
            "pron": "wí hev DINe et fajv eKLOK"
          },
          {
            "id": "t6-2",
            "en": "The concert is on Monday.",
            "cs": "Koncert je v pondělí.",
            "pron": "dhe KONsət iz on MANdej"
          },
          {
            "id": "t6-3",
            "en": "We have holidays in summer.",
            "cs": "Máme prázdniny v létě.",
            "pron": "wí hev HOlidejz in SAme"
          }
        ]
      }
    ],
    "quiz": [
      {
        "id": "tq1",
        "en": "The meeting is ___ five o'clock.",
        "cs": "Schůzka je v pět hodin.",
        "answer": "at",
        "why": "Přesná hodina je okamžik.",
        "pron": "dhe MÍting iz et fajv eKLOK",
        "full": "The meeting is at five o'clock."
      },
      {
        "id": "tq2",
        "en": "The film is ___ Monday.",
        "cs": "Film je v pondělí.",
        "answer": "on",
        "why": "Den v týdnu je den, tedy on.",
        "pron": "dhe film iz on MANdej",
        "full": "The film is on Monday."
      },
      {
        "id": "tq3",
        "en": "We have a holiday ___ May.",
        "cs": "Máme dovolenou v květnu.",
        "answer": "in",
        "why": "Měsíc je delší úsek.",
        "pron": "wí hev e HOlidej in mej",
        "full": "We have a holiday in May."
      },
      {
        "id": "tq4",
        "en": "The train leaves ___ noon.",
        "cs": "Vlak odjíždí v poledne.",
        "answer": "at",
        "why": "Poledne je okamžik.",
        "pron": "dhe trejn lívz et nún",
        "full": "The train leaves at noon."
      },
      {
        "id": "tq5",
        "en": "My birthday is ___ the fifth of May.",
        "cs": "Moje narozeniny jsou pátého května.",
        "answer": "on",
        "why": "Datum je den.",
        "pron": "maj BÉTHdej iz on dhe fifth ev mej",
        "full": "My birthday is on the fifth of May."
      },
      {
        "id": "tq6",
        "en": "It is cold ___ winter.",
        "cs": "V zimě je zima.",
        "answer": "in",
        "why": "Roční období je delší úsek.",
        "pron": "it iz kould in WINte",
        "full": "It is cold in winter."
      },
      {
        "id": "tq7",
        "en": "I sleep ___ night.",
        "cs": "Spím v noci.",
        "answer": "at",
        "why": "Noc se v angličtině bere jako okamžik.",
        "pron": "aj slíp et najt",
        "full": "I sleep at night."
      },
      {
        "id": "tq8",
        "en": "We have a party ___ Saturday.",
        "cs": "Máme party v sobotu.",
        "answer": "on",
        "why": "Den v týdnu je den, tedy on.",
        "pron": "wí hev e PÁti on SAtedej",
        "full": "We have a party on Saturday."
      },
      {
        "id": "tq9",
        "en": "I work ___ the morning.",
        "cs": "Pracuji dopoledne.",
        "answer": "in",
        "why": "Část dne (ráno, odpoledne, večer) je úsek.",
        "pron": "aj wék in dhe MÓning",
        "full": "I work in the morning."
      },
      {
        "id": "tq10",
        "en": "We have lunch ___ one o'clock.",
        "cs": "Obědváme v jednu hodinu.",
        "answer": "at",
        "why": "Přesná hodina je okamžik.",
        "pron": "wí hev lanč et wan eKLOK",
        "full": "We have lunch at one o'clock."
      },
      {
        "id": "tq11",
        "en": "The concert is ___ Monday.",
        "cs": "Koncert je v pondělí.",
        "answer": "on",
        "why": "Den v týdnu je den, tedy on.",
        "pron": "dhe KONsət iz on MANdej",
        "full": "The concert is on Monday."
      },
      {
        "id": "tq12",
        "en": "We have holidays ___ summer.",
        "cs": "Máme prázdniny v létě.",
        "answer": "in",
        "why": "Roční období je delší úsek.",
        "pron": "wí hev HOlidejz in SAme",
        "full": "We have holidays in summer."
      },
      {
        "id": "tq13",
        "en": "I am at home ___ the weekend.",
        "cs": "O víkendu jsem doma.",
        "answer": "at",
        "why": "Britové říkají at the weekend, víkend je jako okamžik.",
        "pron": "aj em et houm et dhe wíkEND",
        "full": "I am at home at the weekend."
      },
      {
        "id": "tq14",
        "en": "The meeting is ___ Monday morning.",
        "cs": "Schůzka je v pondělí ráno.",
        "answer": "on",
        "why": "Když je u dne část dne, drží se on.",
        "pron": "dhe MÍting iz on MANdej MÓning",
        "full": "The meeting is on Monday morning."
      },
      {
        "id": "tq15",
        "en": "We have breakfast ___ the morning.",
        "cs": "Snídáme ráno.",
        "answer": "in",
        "why": "Ráno je úsek.",
        "pron": "wí hev BREKfest in dhe MÓning",
        "full": "We have breakfast in the morning."
      },
      {
        "id": "tq16",
        "en": "The party is ___ Friday.",
        "cs": "Party je v pátek.",
        "answer": "on",
        "why": "Den v týdnu je den, tedy on.",
        "pron": "dhe PÁti iz on FRAJdej",
        "full": "The party is on Friday."
      },
      {
        "id": "tq17",
        "en": "She was born ___ nineteen ninety.",
        "cs": "Narodila se v roce devatenáct set devadesát.",
        "answer": "in",
        "why": "Rok je delší úsek.",
        "pron": "ší woz bón in NAJNTÍN NAJNti",
        "full": "She was born in nineteen ninety."
      },
      {
        "id": "tq18",
        "en": "The shop opens ___ half past nine.",
        "cs": "Obchod se otevírá v půl desáté.",
        "answer": "at",
        "why": "Přesný čas je okamžik.",
        "pron": "dhe šop OUpnz et háf pást najn",
        "full": "The shop opens at half past nine."
      }
    ]
  },
  "presentTenses": {
    "scenes": [
      {
        "id": "h1",
        "title": "Čeština × angličtina",
        "text": "Česky stačí jedna přítomnost: „pijeme čaj“ říkáme o zvyku i o tom, co děláme právě teď. Angličtina se ptá: děje se to pravidelně a obecně, nebo právě teď? Podle odpovědi použije Present Simple nebo Present Continuous.",
        "events": [
          {
            "id": "cz",
            "from": 5,
            "to": 95,
            "type": "rámec",
            "label": "česky: jeden čas"
          },
          {
            "id": "ps",
            "from": 10,
            "to": 90,
            "type": "opakování",
            "label": "pravidelně, obecně"
          },
          {
            "id": "pc",
            "from": 50,
            "to": 70,
            "type": "úsek",
            "label": "právě teď"
          }
        ],
        "steps": [
          {
            "show": [
              "cz"
            ],
            "text": "Česky stačí jedna přítomnost: „pijeme čaj“. Je jedno, jestli je to zvyk, nebo se to děje právě teď."
          },
          {
            "show": [
              "cz",
              "ps"
            ],
            "text": "Angličtina se nejdřív ptá: děje se to pravidelně, nebo je to obecná pravda? Pak použije Present Simple."
          },
          {
            "show": [
              "cz",
              "ps",
              "pc"
            ],
            "text": "Nebo to probíhá právě teď, kolem TEĎ? Pak použije Present Continuous."
          }
        ],
        "sentences": [
          {
            "id": "h1-1",
            "en": "I drink tea every morning.",
            "cs": "Každé ráno piju čaj.",
            "pron": "aj drink tí EVri MÓning"
          },
          {
            "id": "h1-2",
            "en": "I am drinking tea now.",
            "cs": "Teď piju čaj.",
            "pron": "aj em DRINking tí nau"
          }
        ]
      },
      {
        "id": "h2",
        "title": "Present Simple: pravidelně a obecně",
        "text": "Present Simple říká, co děláme pravidelně, a platí i pro obecné pravdy. U he, she a it přidáváme -s: she works. Tvar je prostý, bez am, is, are.",
        "events": [
          {
            "id": "pr",
            "from": 10,
            "to": 90,
            "type": "opakování",
            "label": "každý týden"
          },
          {
            "id": "ob",
            "from": 0,
            "to": 100,
            "type": "rámec",
            "label": "obecná pravda"
          }
        ],
        "steps": [
          {
            "show": [
              "pr"
            ],
            "text": "Pravidelný děj se opakuje znovu a znovu. TEĎ je jen jedno z opakování."
          },
          {
            "show": [
              "pr",
              "ob"
            ],
            "text": "Obecná pravda platí pořád, v minulosti i v budoucnosti. U he, she, it přidáme -s: she works, it boils."
          }
        ],
        "sentences": [
          {
            "id": "h2-1",
            "en": "She works in a bank.",
            "cs": "Pracuje v bance.",
            "pron": "ší wéks in e benk"
          },
          {
            "id": "h2-2",
            "en": "We play football on Sundays.",
            "cs": "V neděli hrajeme fotbal.",
            "pron": "wí plej FUTból on SAndejz"
          },
          {
            "id": "h2-3",
            "en": "My brother eats a lot of fruit.",
            "cs": "Můj bratr jí hodně ovoce.",
            "pron": "maj BRAdhe íts e lot ov frút"
          },
          {
            "id": "h2-4",
            "en": "Water boils at one hundred degrees.",
            "cs": "Voda vře při sto stupních.",
            "pron": "WÓte bojlz et wan HAndred diGRÍZ"
          }
        ]
      },
      {
        "id": "h3",
        "title": "Present Continuous: právě teď",
        "text": "Present Continuous říká, co se děje právě teď, v tuto chvíli. Tvoří se am, is nebo are a sloveso s -ing: I am cooking. Děj už začal a ještě neskončil.",
        "events": [
          {
            "id": "zac",
            "from": 50,
            "to": 50,
            "type": "bod",
            "label": "začalo to před chvílí"
          },
          {
            "id": "ted",
            "from": 50,
            "to": 70,
            "type": "úsek",
            "label": "právě teď"
          },
          {
            "id": "kon",
            "from": 70,
            "to": 70,
            "type": "bod",
            "label": "ještě neskončilo"
          }
        ],
        "steps": [
          {
            "show": [
              "zac"
            ],
            "text": "Děj začal těsně před TEĎ."
          },
          {
            "show": [
              "zac",
              "ted"
            ],
            "text": "Právě teď probíhá. Slovo „právě“ je to pravé: I am cooking."
          },
          {
            "show": [
              "zac",
              "ted",
              "kon"
            ],
            "text": "Ještě neskončil. Je to úsek kolem TEĎ, ne zvyk. Tvar: am, is nebo are + sloveso s -ing."
          }
        ],
        "sentences": [
          {
            "id": "h3-1",
            "en": "I am cooking dinner now.",
            "cs": "Teď vařím večeři.",
            "pron": "aj em KUking DINe nau"
          },
          {
            "id": "h3-2",
            "en": "Look! It is raining.",
            "cs": "Podívej! Prší.",
            "pron": "luk it iz REjning"
          },
          {
            "id": "h3-3",
            "en": "She is talking on the phone.",
            "cs": "Telefonuje.",
            "pron": "ší iz TÓking on dhe foun"
          },
          {
            "id": "h3-4",
            "en": "We are waiting for the bus.",
            "cs": "Čekáme na autobus.",
            "pron": "wí á WEjting fó dhe bas"
          }
        ]
      },
      {
        "id": "h4",
        "title": "Signální slova",
        "text": "Některá slovíčka obvykle prozradí správný čas. Always, usually, often a every day většinou patří k Present Simple. Now, at the moment a Look! k Present Continuous; today bývá spíš dočasné.",
        "events": [
          {
            "id": "s",
            "from": 10,
            "to": 90,
            "type": "opakování",
            "label": "always, usually"
          },
          {
            "id": "c",
            "from": 50,
            "to": 70,
            "type": "úsek",
            "label": "now, at the moment"
          }
        ],
        "steps": [
          {
            "show": [
              "s"
            ],
            "text": "Always (vždycky), usually (obvykle), often (často), every day (každý den) většinou ukazují na opakování, tedy Present Simple."
          },
          {
            "show": [
              "s",
              "c"
            ],
            "text": "Now (teď), at the moment (v tuto chvíli), today (dnes), Look! (podívej!) většinou ukazují na děj, který probíhá, tedy Present Continuous."
          }
        ],
        "sentences": [
          {
            "id": "h4-1",
            "en": "He usually walks to work.",
            "cs": "Obvykle chodí do práce pěšky.",
            "pron": "hí JÚžueli wóks tu wék"
          },
          {
            "id": "h4-2",
            "en": "They are playing outside at the moment.",
            "cs": "V tuto chvíli si hrají venku.",
            "pron": "dhej á PLEjing autSAJD et dhe MOUment"
          },
          {
            "id": "h4-3",
            "en": "We often go to the cinema.",
            "cs": "Často chodíme do kina.",
            "pron": "wí OFn gou tu dhe SIneme"
          },
          {
            "id": "h4-4",
            "en": "Today I am wearing a blue jacket.",
            "cs": "Dnes mám na sobě modrou bundu.",
            "pron": "teDEJ aj em WEring e blú DŽEkit"
          }
        ]
      },
      {
        "id": "h5",
        "title": "Slovesa bez průběhového tvaru",
        "text": "Slovesa, která popisují stav, názor nebo cit (know, like, love, want, need, understand, believe), obvykle nedáváme do Present Continuous, ani když je to teď. Říkáme I know, ne I am knowing. Stav není děj, který by probíhal a skončil. Pozor na have: ve smyslu „mít“ je stavové (I have a car), ale ve smyslu „jíst, dávat si“ je to děj (I am having lunch).",
        "events": [
          {
            "id": "st",
            "from": 5,
            "to": 95,
            "type": "rámec",
            "label": "stav: I know, I like"
          },
          {
            "id": "ne",
            "from": 50,
            "to": 70,
            "type": "úsek",
            "label": "NE: I am knowing"
          }
        ],
        "steps": [
          {
            "show": [
              "st"
            ],
            "text": "Know, like, love, want, need, understand, believe popisují stav, který trvá. Proto Present Simple: I know, I like, I want."
          },
          {
            "show": [
              "st",
              "ne"
            ],
            "text": "Tvary jako I am knowing nebo I am wanting se v běžné angličtině neříkají. Říkáme I know i I want, i když je to „teď“. (Výjimky existují, ale zatím se jim vyhni.)"
          }
        ],
        "sentences": [
          {
            "id": "h5-1",
            "en": "I know your sister.",
            "cs": "Znám tvou sestru.",
            "pron": "aj nou jó SISte"
          },
          {
            "id": "h5-2",
            "en": "She likes this song.",
            "cs": "Ta písnička se jí líbí.",
            "pron": "ší lajks dhis song"
          },
          {
            "id": "h5-3",
            "en": "I want a glass of water.",
            "cs": "Chci sklenici vody.",
            "pron": "aj wont e glás ov WÓte"
          },
          {
            "id": "h5-4",
            "en": "We need some help.",
            "cs": "Potřebujeme pomoc.",
            "pron": "wí nid sam help"
          }
        ]
      },
      {
        "id": "h6",
        "title": "Trvalé × dočasné",
        "text": "Present Simple se hodí pro to, co je trvalé a obvyklé: I live in Prague. Present Continuous se hodí pro to, co je jen dočasné, třeba na tento měsíc: I am living with friends this month.",
        "events": [
          {
            "id": "tr",
            "from": 5,
            "to": 95,
            "type": "rámec",
            "label": "trvale: I live"
          },
          {
            "id": "tm",
            "from": 45,
            "to": 80,
            "type": "úsek",
            "label": "dočasně: I am living"
          }
        ],
        "steps": [
          {
            "show": [
              "tr"
            ],
            "text": "Bydlím v Praze dlouho a nic nenasvědčuje změně. To je trvalé, tedy Present Simple."
          },
          {
            "show": [
              "tr",
              "tm"
            ],
            "text": "Tento měsíc bydlím u kamarádů, pak se to změní. To je dočasné, tedy Present Continuous."
          }
        ],
        "sentences": [
          {
            "id": "h6-1",
            "en": "I live in Prague.",
            "cs": "Bydlím v Praze.",
            "pron": "aj liv in prág"
          },
          {
            "id": "h6-2",
            "en": "I am living with friends this month.",
            "cs": "Tento měsíc bydlím u kamarádů.",
            "pron": "aj em LIving widh frendz dhis manth"
          },
          {
            "id": "h6-3",
            "en": "My parents live in a small village.",
            "cs": "Moji rodiče bydlí v malé vesnici.",
            "pron": "maj PEerents liv in e smól VIlidž"
          },
          {
            "id": "h6-4",
            "en": "She is learning to drive this summer.",
            "cs": "Letos v létě se učí řídit.",
            "pron": "ší iz LÉning tu drajv dhis SAme"
          }
        ]
      }
    ],
    "quiz": [
      {
        "id": "hq1",
        "en": "I get up at six every day.",
        "cs": "Každý den vstávám v šest.",
        "answer": "PS",
        "why": "Every day je zvyk, který se opakuje.",
        "pron": "aj get ap et siks EVri dej"
      },
      {
        "id": "hq2",
        "en": "Look! The baby is sleeping.",
        "cs": "Podívej! Miminko spí.",
        "answer": "PC",
        "why": "Look! ukazuje na děj právě teď.",
        "pron": "luk dhe BEjbi iz SLÍping"
      },
      {
        "id": "hq3",
        "en": "We are having lunch at the moment.",
        "cs": "V tuto chvíli obědváme.",
        "answer": "PC",
        "why": "At the moment znamená právě teď. Have lunch je děj (jíst), proto -ing.",
        "pron": "wí á HEving lanč et dhe MOUment"
      },
      {
        "id": "hq4",
        "en": "I know the answer.",
        "cs": "Znám odpověď.",
        "answer": "PS",
        "why": "Know je stavové sloveso, obvykle se nedává do -ing.",
        "pron": "aj nou dhi ÁNse"
      },
      {
        "id": "hq5",
        "en": "My sister plays the piano on Saturdays.",
        "cs": "Moje sestra hraje v sobotu na klavír.",
        "answer": "PS",
        "why": "On Saturdays je pravidelnost.",
        "pron": "maj SISte plejz dhe piEnou on SEtedejz"
      },
      {
        "id": "hq6",
        "en": "The children are playing in the garden now.",
        "cs": "Děti si teď hrají na zahradě.",
        "answer": "PC",
        "why": "Now znamená právě teď.",
        "pron": "dhe ČILdren á PLEjing in dhe GÁdn nau"
      },
      {
        "id": "hq7",
        "en": "Be quiet! I am studying.",
        "cs": "Buď zticha! Učím se.",
        "answer": "PC",
        "why": "Děj právě probíhá, proto am + -ing.",
        "pron": "bí KWAjet aj em STAding"
      },
      {
        "id": "hq8",
        "en": "He likes strong coffee.",
        "cs": "Má rád silnou kávu.",
        "answer": "PS",
        "why": "Like je stavové sloveso, obvykle se nedává do -ing.",
        "pron": "hí lajks strong KOfi"
      },
      {
        "id": "hq9",
        "en": "Birds fly south in winter.",
        "cs": "Ptáci v zimě létají na jih.",
        "answer": "PS",
        "why": "Obecná pravda se říká v Present Simple.",
        "pron": "bédz flaj sauth in WINte"
      },
      {
        "id": "hq10",
        "en": "I do not understand this word.",
        "cs": "Nerozumím tomuto slovu.",
        "answer": "PS",
        "why": "Understand je stavové sloveso, obvykle se nedává do -ing.",
        "pron": "aj dú not andeSTEND dhis wéd"
      },
      {
        "id": "hq11",
        "en": "Shh! My brother is doing his homework.",
        "cs": "Pst! Můj bratr dělá úkol.",
        "answer": "PC",
        "why": "Pst! ukazuje na děj právě teď.",
        "pron": "šš maj BRAdhe iz DÚing hiz HOUMwék"
      },
      {
        "id": "hq12",
        "en": "Listen! Somebody is singing in the kitchen.",
        "cs": "Poslouchej! Někdo zpívá v kuchyni.",
        "answer": "PC",
        "why": "Listen! upozorňuje na děj právě teď.",
        "pron": "LISn SAMbedi iz SINging in dhe KIčin"
      },
      {
        "id": "hq13",
        "en": "Hurry up! The bus is coming.",
        "cs": "Pospěš si! Autobus už jede.",
        "answer": "PC",
        "why": "Děj právě probíhá a autobus se blíží.",
        "pron": "HAri ap dhe bas iz KAming"
      },
      {
        "id": "hq14",
        "en": "My father usually drives to work.",
        "cs": "Můj otec obvykle jezdí do práce autem.",
        "answer": "PS",
        "why": "Usually znamená obvykle, tedy zvyk.",
        "pron": "maj FÁdhe JÚžueli drajvz tu wék"
      },
      {
        "id": "hq15",
        "en": "I need a new phone.",
        "cs": "Potřebuji nový telefon.",
        "answer": "PS",
        "why": "Need je stavové sloveso, proto Present Simple.",
        "pron": "aj nid e njú foun"
      },
      {
        "id": "hq16",
        "en": "It is getting dark now.",
        "cs": "Teď se stmívá.",
        "answer": "PC",
        "why": "Now ukazuje na změnu, která probíhá právě teď (stmívá se postupně).",
        "pron": "it iz GETing dák nau"
      }
    ]
  },
  "pastTenses": {
    "scenes": [
      {
        "id": "pt1",
        "title": "Čeština × angličtina",
        "text": "Česky rozlišujeme vid: „uvařil jsem“ (hotovo) a „vařil jsem“ (probíhalo). Angličtina rozlišuje podobně, ale ne 1:1: dokončený děj je obvykle Past Simple (I cooked), děj, který probíhal v určitém okamžiku, je Past Continuous (I was cooking). Česky „vařil jsem“ se ale někdy přeloží i Past Simple (Last year I cooked every day).",
        "events": [
          {
            "id": "cz",
            "from": 5,
            "to": 55,
            "type": "rámec",
            "label": "česky: dva vidy"
          },
          {
            "id": "ps",
            "from": 20,
            "to": 20,
            "type": "bod",
            "label": "hotovo: I cooked"
          },
          {
            "id": "pc",
            "from": 32,
            "to": 52,
            "type": "úsek",
            "label": "běželo: was cooking"
          }
        ],
        "steps": [
          {
            "show": [
              "cz"
            ],
            "text": "Česky říkáme „uvařil jsem“ i „vařil jsem“. Rozdíl je ve tvaru slovesa (vid)."
          },
          {
            "show": [
              "cz",
              "ps"
            ],
            "text": "Dokončený děj, který je celý za námi („uvařil jsem“), je obvykle Past Simple: I cooked."
          },
          {
            "show": [
              "cz",
              "ps",
              "pc"
            ],
            "text": "Děj, který v určitém okamžiku probíhal („vařil jsem“), je obvykle Past Continuous: I was cooking."
          }
        ],
        "sentences": [
          {
            "id": "pt1-1",
            "en": "I cooked dinner for my family.",
            "cs": "Uvařil jsem večeři pro rodinu.",
            "pron": "aj kukt DINe fó maj FEmli"
          },
          {
            "id": "pt1-2",
            "en": "I was cooking dinner for my family.",
            "cs": "Vařil jsem večeři pro rodinu.",
            "pron": "aj woz KUking DINe fó maj FEmli"
          }
        ]
      },
      {
        "id": "pt2",
        "title": "Past Simple: dokončený děj",
        "text": "Past Simple říká, co se stalo a skončilo v minulosti. Tvoří se tvarem minulého času: pravidelná slovesa mají -ed (visited), nepravidelná se učíme zvlášť (went, met). Hodí se i pro děje, které následují po sobě.",
        "events": [
          {
            "id": "a",
            "from": 15,
            "to": 15,
            "type": "bod",
            "label": "jednou: I met"
          },
          {
            "id": "b",
            "from": 28,
            "to": 40,
            "type": "úsek",
            "label": "trval, ale skončil"
          },
          {
            "id": "c",
            "from": 5,
            "to": 55,
            "type": "rámec",
            "label": "minulost, skončeno"
          }
        ],
        "steps": [
          {
            "show": [
              "a"
            ],
            "text": "Děj se stal v určitém okamžiku v minulosti a skončil."
          },
          {
            "show": [
              "a",
              "b"
            ],
            "text": "Může trvat i delší dobu, ale je celý za námi a není spojený s přítomností."
          },
          {
            "show": [
              "a",
              "b",
              "c"
            ],
            "text": "Je to minulost, která už skončila. Tvar je jednoduchý: sloveso v minulém čase (-ed, nebo nepravidelný tvar)."
          }
        ],
        "sentences": [
          {
            "id": "pt2-1",
            "en": "We visited my aunt on Sunday.",
            "cs": "V neděli jsme navštívili moji tetu.",
            "pron": "wí VIzitid maj ánt on SAndej"
          },
          {
            "id": "pt2-2",
            "en": "He cleaned his room and went out.",
            "cs": "Uklidil si pokoj a šel ven.",
            "pron": "hí klínd hiz rúm end went aut"
          },
          {
            "id": "pt2-3",
            "en": "The film started at seven.",
            "cs": "Film začal v sedm.",
            "pron": "dhe film STÁtid et SEvn"
          },
          {
            "id": "pt2-4",
            "en": "I met Tom in the park.",
            "cs": "Potkal jsem Toma v parku.",
            "pron": "aj met tom in dhe pák"
          }
        ]
      },
      {
        "id": "pt3",
        "title": "Past Continuous: děj, který probíhal",
        "text": "Past Continuous říká, co probíhalo v nějakém okamžiku v minulosti. Tvoří se was nebo were a sloveso s -ing: I was doing, we were waiting. Začátek ani konec nás nezajímá, důležité je, že děj právě probíhal.",
        "events": [
          {
            "id": "u",
            "from": 25,
            "to": 47,
            "type": "úsek",
            "label": "děj probíhal"
          },
          {
            "id": "m",
            "from": 36,
            "to": 36,
            "type": "bod",
            "label": "v osm hodin"
          }
        ],
        "steps": [
          {
            "show": [
              "m"
            ],
            "text": "Zvolíme okamžik v minulosti, například „v osm hodin“."
          },
          {
            "show": [
              "m",
              "u"
            ],
            "text": "V tom okamžiku děj právě probíhal. Začal před ním a skončil až po něm: At eight I was doing my homework."
          }
        ],
        "sentences": [
          {
            "id": "pt3-1",
            "en": "At eight in the evening I was doing my homework.",
            "cs": "V osm večer jsem dělal úkol.",
            "pron": "et ejt in dhi ÍVning aj woz DÚing maj HOUMwék"
          },
          {
            "id": "pt3-2",
            "en": "The children were sleeping at nine.",
            "cs": "V devět děti spaly.",
            "pron": "dhe ČILdren wé SLÍping et najn"
          },
          {
            "id": "pt3-3",
            "en": "It was snowing outside.",
            "cs": "Venku sněžilo.",
            "pron": "it woz SNOUing autSAJD"
          },
          {
            "id": "pt3-4",
            "en": "We were waiting for the train at noon.",
            "cs": "V poledne jsme čekali na vlak.",
            "pron": "wí wé WEJting fó dhe trejn et nún"
          }
        ]
      },
      {
        "id": "pt4",
        "title": "Přerušení: when",
        "text": "Delší děj (Past Continuous) běží a kratší děj (Past Simple) ho přeruší. Spojuje je často when: I was cooking when the phone rang. Delší děj byl v běhu, kratší se stal uprostřed něj. Pozor: When I got home, I cooked jsou dva děje po sobě, oba Past Simple.",
        "events": [
          {
            "id": "dl",
            "from": 20,
            "to": 50,
            "type": "úsek",
            "label": "delší: was cooking"
          },
          {
            "id": "kr",
            "from": 38,
            "to": 38,
            "type": "bod",
            "label": "kratší: phone rang"
          }
        ],
        "steps": [
          {
            "show": [
              "dl"
            ],
            "text": "Delší děj probíhal: I was cooking. Je to Past Continuous."
          },
          {
            "show": [
              "dl",
              "kr"
            ],
            "text": "Uprostřed něj se stalo něco krátkého: the phone rang. To je Past Simple. Spojíme je slovem when."
          }
        ],
        "sentences": [
          {
            "id": "pt4-1",
            "en": "I was cooking when the phone rang.",
            "cs": "Vařil jsem, když zazvonil telefon.",
            "pron": "aj woz KUking wen dhe foun reng"
          },
          {
            "id": "pt4-2",
            "en": "She was walking home when it started to rain.",
            "cs": "Šla domů, když začalo pršet.",
            "pron": "ší woz WÓking houm wen it STÁtid tu rejn"
          },
          {
            "id": "pt4-3",
            "en": "We were watching television when the lights went out.",
            "cs": "Dívali jsme se na televizi, když zhasla světla.",
            "pron": "wí wé WOČing TELivižn wen dhe lajts went aut"
          },
          {
            "id": "pt4-4",
            "en": "Tom was running for the bus when he fell.",
            "cs": "Tom běžel na autobus, když upadl.",
            "pron": "tom woz RAning fó dhe bas wen hí fel"
          }
        ]
      },
      {
        "id": "pt5",
        "title": "Dva děje najednou: while",
        "text": "Když dva děje probíhaly současně, oba obvykle dáme do Past Continuous. Spojuje je často while (zatímco): I was cooking while my sister was reading a magazine. Žádný z nich nepřerušuje druhý.",
        "events": [
          {
            "id": "a",
            "from": 18,
            "to": 50,
            "type": "úsek",
            "label": "I was cooking"
          },
          {
            "id": "b",
            "from": 12,
            "to": 58,
            "type": "rámec",
            "label": "sister: was reading"
          }
        ],
        "steps": [
          {
            "show": [
              "a"
            ],
            "text": "Jeden děj probíhal: I was cooking."
          },
          {
            "show": [
              "a",
              "b"
            ],
            "text": "Zároveň probíhal druhý (my sister was reading) a oba běžely vedle sebe. Spojíme je slovem while."
          }
        ],
        "sentences": [
          {
            "id": "pt5-1",
            "en": "I was cooking while my sister was reading a magazine.",
            "cs": "Vařil jsem, zatímco moje sestra četla časopis.",
            "pron": "aj woz KUking wajl maj SISte woz RÍding e MEgezín"
          },
          {
            "id": "pt5-2",
            "en": "While Tom was reading, I was listening to music.",
            "cs": "Zatímco Tom četl, já jsem poslouchal hudbu.",
            "pron": "wajl tom woz RÍding aj woz LISning tu MJÚzik"
          },
          {
            "id": "pt5-3",
            "en": "The baby was sleeping while we were having lunch.",
            "cs": "Miminko spalo, zatímco jsme obědvali.",
            "pron": "dhe BEjbi woz SLÍping wajl wí wé HEving lanč"
          }
        ]
      },
      {
        "id": "pt6",
        "title": "Signální slova a stavová slovesa",
        "text": "Některá slova obvykle prozradí čas. While a at eight yesterday evening většinou patří k Past Continuous, when s krátkým dějem k Past Simple. Slovesa popisující stav (know, like, want) se obvykle nedávají do Past Continuous: říkáme I knew, ne I was knowing. Pozor na have: „mít“ je stav (I had a car), ale have lunch (obědvat) je děj (I was having lunch).",
        "events": [
          {
            "id": "sg",
            "from": 8,
            "to": 32,
            "type": "úsek",
            "label": "while, all day"
          },
          {
            "id": "st",
            "from": 5,
            "to": 55,
            "type": "rámec",
            "label": "stav: I knew, I liked"
          },
          {
            "id": "ne",
            "from": 38,
            "to": 52,
            "type": "úsek",
            "label": "NE: I was knowing"
          }
        ],
        "steps": [
          {
            "show": [
              "sg"
            ],
            "text": "While (zatímco), at eight yesterday evening (včera v osm večer), all day (celý den) obvykle ukazují na děj, který probíhal, tedy Past Continuous. Ne vždy, ale často."
          },
          {
            "show": [
              "sg",
              "st"
            ],
            "text": "Know, like, want, need a podobná slovesa popisují stav, který trval. Obvykle proto Past Simple: I knew, I liked, I wanted."
          },
          {
            "show": [
              "sg",
              "st",
              "ne"
            ],
            "text": "Tvary jako I was knowing se v běžné angličtině neříkají. Have jako „mít“ je stav (I had a car), ale have lunch (obědvat) je děj (I was having lunch)."
          }
        ],
        "sentences": [
          {
            "id": "pt6-1",
            "en": "I knew the answer.",
            "cs": "Znal jsem odpověď.",
            "pron": "aj njú dhi ÁNse"
          },
          {
            "id": "pt6-2",
            "en": "She liked the film.",
            "cs": "Film se jí líbil.",
            "pron": "ší lajkt dhe film"
          },
          {
            "id": "pt6-3",
            "en": "We were having lunch at one.",
            "cs": "V jednu jsme obědvali.",
            "pron": "wí wé HEving lanč et wan"
          },
          {
            "id": "pt6-4",
            "en": "It was raining all day, so we stayed at home.",
            "cs": "Celý den pršelo, a tak jsme zůstali doma.",
            "pron": "it woz REjning ól dej sou wí stejd et houm"
          }
        ]
      }
    ],
    "quiz": [
      {
        "id": "ptq1",
        "en": "We watched the whole film last night.",
        "cs": "Včera večer jsme zhlédli celý film.",
        "answer": "PS",
        "why": "Whole film a last night ukazují na dokončený děj.",
        "pron": "wí wočt dhe houl film last najt"
      },
      {
        "id": "ptq2",
        "en": "At eight yesterday evening we were having dinner.",
        "cs": "Včera večer v osm jsme večeřeli.",
        "answer": "PC",
        "why": "Ve zvoleném okamžiku v minulosti děj probíhal. Have dinner je děj (večeřet), proto -ing.",
        "pron": "et ejt JEstedej ÍVning wí wé HEving DINe"
      },
      {
        "id": "ptq3",
        "en": "I knew the teacher very well.",
        "cs": "Učitele jsem znal velmi dobře.",
        "answer": "PS",
        "why": "Know je stavové sloveso, obvykle se nedává do -ing.",
        "pron": "aj njú dhe TÍče VEri wel"
      },
      {
        "id": "ptq4",
        "en": "At six she was reading a book on the platform.",
        "cs": "V šest četla knihu na nástupišti.",
        "answer": "PC",
        "why": "At six označuje okamžik, kdy děj probíhal.",
        "pron": "et siks ší woz RÍding e buk on dhe PLETfóm"
      },
      {
        "id": "ptq5",
        "en": "This time yesterday I was flying to London.",
        "cs": "Včera touhle dobou jsem letěl do Londýna.",
        "answer": "PC",
        "why": "This time yesterday označuje okamžik, kdy děj probíhal.",
        "pron": "dhis tajm JEstedej aj woz FLAjing tu LANdn"
      },
      {
        "id": "ptq6",
        "en": "I bought a new jacket last week.",
        "cs": "Minulý týden jsem si koupil novou bundu.",
        "answer": "PS",
        "why": "Last week je dokončená minulost.",
        "pron": "aj bót e njú DŽEkit lást wík"
      },
      {
        "id": "ptq7",
        "en": "After the long walk she wanted a cup of tea.",
        "cs": "Po dlouhé procházce chtěla šálek čaje.",
        "answer": "PS",
        "why": "Want je stavové sloveso, obvykle se nedává do -ing.",
        "pron": "ÁFte dhe long wók ší WONtid e kap ov tí"
      },
      {
        "id": "ptq8",
        "en": "Dad was washing the car at ten on Sunday morning.",
        "cs": "V neděli v deset ráno táta myl auto.",
        "answer": "PC",
        "why": "At ten ukazuje na okamžik, kdy děj probíhal.",
        "pron": "ded woz WOšing dhe ká et ten on SAndej MÓning"
      },
      {
        "id": "ptq9",
        "en": "I broke my arm last summer.",
        "cs": "Loni v létě jsem si zlomil ruku.",
        "answer": "PS",
        "why": "Last summer je dokončená minulost.",
        "pron": "aj brouk maj ám lást SAme"
      },
      {
        "id": "ptq10",
        "en": "At half past five he was walking home with his headphones on.",
        "cs": "V půl šesté šel domů se sluchátky na uších.",
        "answer": "PC",
        "why": "At half past five označuje okamžik, kdy děj probíhal.",
        "pron": "et háf pást fajv hí woz WÓking houm widh hiz HEDfounz on"
      },
      {
        "id": "ptq11",
        "en": "The students were still writing their essays at the end of the lesson.",
        "cs": "Na konci hodiny studenti pořád psali eseje.",
        "answer": "PC",
        "why": "Still ukazuje, že děj stále probíhal.",
        "pron": "dhe STJÚdnts wé stil RAjting dhe ESejz et dhi end ov dhe LESn"
      },
      {
        "id": "ptq12",
        "en": "My grandfather worked in a factory for forty years.",
        "cs": "Můj dědeček pracoval v továrně čtyřicet let.",
        "answer": "PS",
        "why": "Celá doba je uzavřená a skončená, proto Past Simple.",
        "pron": "maj GRENfádhe wékt in e FEktri fó FÓti jiez"
      },
      {
        "id": "ptq13",
        "en": "My parents were watching the news at nine last night.",
        "cs": "Včera v devět večer se moji rodiče dívali na zprávy.",
        "answer": "PC",
        "why": "At nine označuje okamžik, kdy děj probíhal.",
        "pron": "maj PEerents wé WOČing dhe njúz et najn lást najt"
      },
      {
        "id": "ptq14",
        "en": "We really liked the hotel in Brighton.",
        "cs": "Hotel v Brightonu se nám moc líbil.",
        "answer": "PS",
        "why": "Like je stavové sloveso, obvykle se nedává do -ing.",
        "pron": "wí RIeli lajkt dhe houTEL in BRAjtn"
      },
      {
        "id": "ptq15",
        "en": "He opened the window and looked outside.",
        "cs": "Otevřel okno a podíval se ven.",
        "answer": "PS",
        "why": "Dva dokončené děje po sobě, proto Past Simple.",
        "pron": "hí OUpend dhe WINdou end lukt autSAJD"
      },
      {
        "id": "ptq16",
        "en": "At that moment the birds were singing in the trees.",
        "cs": "V tu chvíli ptáci zpívali na stromech.",
        "answer": "PC",
        "why": "At that moment ukazuje na děj, který právě probíhal.",
        "pron": "et dhet MOUment dhe bédz wé SINging in dhe tríz"
      }
    ]
  },
  "movePrepositions": {
    "scenes": [
      {
        "id": "pm1",
        "title": "Čeština × angličtina",
        "text": "Česky řekneme „do“, „z“, „na“, „k“ a „přes“. Angličtina se ptá, kam pohyb míří: k místu jako k bodu (to), dovnitř (into), ven (out of), na povrch (onto), skrz něco (through), nebo přes pás z jedné strany na druhou (across). České „přes“ proto může být through i across.",
        "elements": [
          {
            "id": "dv",
            "type": "bod",
            "label": "dveře",
            "relation": null
          },
          {
            "id": "mi",
            "type": "prostor",
            "label": "místnost",
            "relation": null
          },
          {
            "id": "st",
            "type": "plocha",
            "label": "stůl",
            "relation": null
          },
          {
            "id": "p1",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "to",
              "target": "dv"
            }
          },
          {
            "id": "p2",
            "type": "postava",
            "label": "pes",
            "relation": {
              "kind": "into",
              "target": "mi"
            }
          },
          {
            "id": "p3",
            "type": "postava",
            "label": "kočka",
            "relation": {
              "kind": "onto",
              "target": "st"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "dv",
              "p1"
            ],
            "text": "Pohyb k místu, které bereme jako bod: jdu ke dveřím, do školy, na nádraží. Říkáme to."
          },
          {
            "show": [
              "dv",
              "p1",
              "mi",
              "p2"
            ],
            "text": "Pohyb dovnitř do prostoru: pes běží do místnosti. Říkáme into. Opačný pohyb, ven z prostoru, je out of."
          },
          {
            "show": [
              "dv",
              "p1",
              "mi",
              "p2",
              "st",
              "p3"
            ],
            "text": "Pohyb na povrch: kočka skáče na stůl. Říkáme onto. České „přes“ bývá through (skrz tunel, les) nebo across (přes řeku, silnici)."
          }
        ],
        "sentences": [
          {
            "id": "pm1-1",
            "en": "I walk to the door.",
            "cs": "Jdu ke dveřím.",
            "pron": "aj wók te dhe dó"
          },
          {
            "id": "pm1-2",
            "en": "The dog runs into the room.",
            "cs": "Pes vběhne do místnosti.",
            "pron": "dhe dog ranz INte dhe rúm"
          },
          {
            "id": "pm1-3",
            "en": "The cat jumps onto the table.",
            "cs": "Kočka vyskočí na stůl.",
            "pron": "dhe ket džamps ONte dhe TEjbl"
          }
        ]
      },
      {
        "id": "pm2",
        "title": "to = bod",
        "text": "To použijeme, když pohyb míří k místu, které bereme jako cíl, třeba ke dveřím, do školy, na nádraží nebo do práce. Neříkáme tím nic o tom, že vstoupíme dovnitř.",
        "elements": [
          {
            "id": "dv",
            "type": "bod",
            "label": "dveře",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "to",
              "target": "dv"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "dv"
            ],
            "text": "Dveře jsou cíl cesty, jeden bod, ke kterému můžeme jít."
          },
          {
            "show": [
              "dv",
              "ja"
            ],
            "text": "Jdu k tomu bodu, tedy to the door. Stejně: to school, to the station, to the park, to work."
          }
        ],
        "sentences": [
          {
            "id": "pm2-1",
            "en": "She goes to the station.",
            "cs": "Jde na nádraží.",
            "pron": "ší gouz te dhe STEjšn"
          },
          {
            "id": "pm2-2",
            "en": "We are running to the bus stop.",
            "cs": "Běžíme na zastávku.",
            "pron": "wí á RAning te dhe BAS stop"
          },
          {
            "id": "pm2-3",
            "en": "The boy walks to the park.",
            "cs": "Chlapec jde do parku.",
            "pron": "dhe boj wóks te dhe pák"
          },
          {
            "id": "pm2-4",
            "en": "I am walking to school.",
            "cs": "Jdu do školy.",
            "pron": "aj em WÓking te skúl"
          }
        ]
      },
      {
        "id": "pm3",
        "title": "into = dovnitř",
        "text": "Into použijeme, když něco míří dovnitř do prostoru, třeba do místnosti, domu, auta nebo tašky. Důležité je, že se dostaneme zvenku dovnitř. V běžné řeči se často řekne i prostě in; into zdůrazňuje pohyb dovnitř.",
        "elements": [
          {
            "id": "mi",
            "type": "prostor",
            "label": "místnost",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "into",
              "target": "mi"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "mi"
            ],
            "text": "Místnost je prostor se stěnami, uvnitř něco může být."
          },
          {
            "show": [
              "mi",
              "ja"
            ],
            "text": "Pohyb míří zvenku dovnitř, tedy into the room. Stejně: into the house, into the car, into a bag."
          }
        ],
        "sentences": [
          {
            "id": "pm3-1",
            "en": "The woman walks into the shop.",
            "cs": "Žena vchází do obchodu.",
            "pron": "dhe WUmen wóks INte dhe šop"
          },
          {
            "id": "pm3-2",
            "en": "The dog runs into the kitchen.",
            "cs": "Pes vbíhá do kuchyně.",
            "pron": "dhe dog ranz INte dhe KIčin"
          },
          {
            "id": "pm3-3",
            "en": "She puts a book into her bag.",
            "cs": "Dává knihu do tašky.",
            "pron": "ší puts e buk INte hé beg"
          },
          {
            "id": "pm3-4",
            "en": "The man gets into the lift.",
            "cs": "Muž nastupuje do výtahu.",
            "pron": "dhe men gets INte dhe lift"
          }
        ]
      },
      {
        "id": "pm4",
        "title": "out of = ven",
        "text": "Out of je opak into: něco se pohybuje z vnitřku prostoru ven, třeba z místnosti, krabice, tašky nebo auta. Na rozdíl od češtiny jsou to dvě slova, out of.",
        "elements": [
          {
            "id": "mi",
            "type": "prostor",
            "label": "místnost",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "outof",
              "target": "mi"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "mi"
            ],
            "text": "Místnost je prostor, do kterého se dá vejít a ze kterého se dá vyjít."
          },
          {
            "show": [
              "mi",
              "ja"
            ],
            "text": "Pohyb míří zevnitř ven, tedy out of the room. Stejně: out of the box, out of a bag, out of the car."
          }
        ],
        "sentences": [
          {
            "id": "pm4-1",
            "en": "I walk out of the room.",
            "cs": "Vycházím z místnosti.",
            "pron": "aj wók aut ov dhe rúm"
          },
          {
            "id": "pm4-2",
            "en": "The cat comes out of the box.",
            "cs": "Kočka vylézá z krabice.",
            "pron": "dhe ket kamz aut ov dhe boks"
          },
          {
            "id": "pm4-3",
            "en": "She takes a pen out of her bag.",
            "cs": "Vytahuje z tašky pero.",
            "pron": "ší tejks e pen aut ov hé beg"
          },
          {
            "id": "pm4-4",
            "en": "The children run out of the school.",
            "cs": "Děti vybíhají ze školy.",
            "pron": "dhe ČILdren ran aut ov dhe skúl"
          }
        ]
      },
      {
        "id": "pm5",
        "title": "onto = na povrch",
        "text": "Onto použijeme, když se něco dostane na povrch, třeba na stůl, židli, střechu nebo pódium. Pohyb směřuje nahoru na plochu, kde pak věc nebo člověk zůstane. V běžné řeči se často řekne i prostě on; onto zdůrazňuje pohyb na povrch.",
        "elements": [
          {
            "id": "st",
            "type": "plocha",
            "label": "stůl",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "kočka",
            "relation": {
              "kind": "onto",
              "target": "st"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "st"
            ],
            "text": "Stůl je plocha, na kterou se dá něco položit nebo na ni vylézt."
          },
          {
            "show": [
              "st",
              "ja"
            ],
            "text": "Kočka se dostane na ten povrch, tedy onto the table. Stejně: onto the chair, onto the roof, onto the stage."
          }
        ],
        "sentences": [
          {
            "id": "pm5-1",
            "en": "The boy climbs onto the chair.",
            "cs": "Chlapec leze na židli.",
            "pron": "dhe boj klajmz ONte dhe čeə"
          },
          {
            "id": "pm5-2",
            "en": "She lifts a box onto the desk.",
            "cs": "Zvedá krabici na psací stůl.",
            "pron": "ší lifts e boks ONte dhe desk"
          },
          {
            "id": "pm5-3",
            "en": "The bird flies onto the roof.",
            "cs": "Pták vzlétne na střechu.",
            "pron": "dhe béd flajz ONte dhe rúf"
          },
          {
            "id": "pm5-4",
            "en": "The cat jumps onto the shelf.",
            "cs": "Kočka skočí na polici.",
            "pron": "dhe ket džamps ONte dhe šelf"
          }
        ]
      },
      {
        "id": "pm6",
        "title": "through = skrz",
        "text": "Through použijeme, když se pohybujeme z jednoho konce na druhý uvnitř něčeho, co nás obklopuje, třeba tunelem, lesem nebo trubkou. V češtině je to často „přes“ nebo „skrz“.",
        "elements": [
          {
            "id": "tu",
            "type": "tunel",
            "label": "tunel",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "through",
              "target": "tu"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "tu"
            ],
            "text": "Tunel má dva otevřené konce, mezi nimi je prostor kolem nás."
          },
          {
            "show": [
              "tu",
              "ja"
            ],
            "text": "Pohybujeme se z jednoho konce na druhý, tedy through the tunnel. Stejně: through a forest, through a pipe."
          }
        ],
        "sentences": [
          {
            "id": "pm6-1",
            "en": "I walk through the tunnel.",
            "cs": "Procházím tunelem.",
            "pron": "aj wók thrú dhe TAnl"
          },
          {
            "id": "pm6-2",
            "en": "The train goes through the tunnel.",
            "cs": "Vlak jede tunelem.",
            "pron": "dhe trejn gouz thrú dhe TAnl"
          },
          {
            "id": "pm6-3",
            "en": "A car drives through the tunnel.",
            "cs": "Auto projíždí tunelem.",
            "pron": "e ká drajvz thrú dhe TAnl"
          },
          {
            "id": "pm6-4",
            "en": "The cyclist rides through the park.",
            "cs": "Cyklista jede parkem.",
            "pron": "dhe SAjklist rajdz thrú dhe pák"
          }
        ]
      },
      {
        "id": "pm7",
        "title": "across = přes",
        "text": "Across použijeme, když něco přecházíme nebo přeplouváme z jedné strany na druhou, třeba řeku, silnici nebo jezero. Pohyb vede po povrchu, ne uvnitř něčeho. Česky je to „přes“.",
        "elements": [
          {
            "id": "re",
            "type": "reka",
            "label": "řeka",
            "relation": null
          },
          {
            "id": "ja",
            "type": "postava",
            "label": "já",
            "relation": {
              "kind": "across",
              "target": "re"
            }
          }
        ],
        "steps": [
          {
            "show": [
              "re"
            ],
            "text": "Řeka je pás, který odděluje jeden břeh od druhého."
          },
          {
            "show": [
              "re",
              "ja"
            ],
            "text": "Přejdeme z jednoho břehu na druhý, tedy across the river. Stejně: across the road, across the lake."
          }
        ],
        "sentences": [
          {
            "id": "pm7-1",
            "en": "The dog swims across the river.",
            "cs": "Pes přeplave řeku.",
            "pron": "dhe dog swimz eKROS dhe RIve"
          },
          {
            "id": "pm7-2",
            "en": "We go across the river by boat.",
            "cs": "Přejíždíme řeku lodí.",
            "pron": "wí gou eKROS dhe RIve baj bout"
          },
          {
            "id": "pm7-3",
            "en": "The ducks swim across the river.",
            "cs": "Kachny plavou přes řeku.",
            "pron": "dhe daks swim eKROS dhe RIve"
          }
        ]
      }
    ],
    "quiz": [
      {
        "id": "pmq1",
        "en": "The children go ___ school by bus.",
        "cs": "Děti jezdí do školy autobusem.",
        "answer": "to",
        "why": "Škola je tu cíl cesty chápaný jako bod, nejde o vstup dovnitř.",
        "pron": "dhe ČILdren gou te skúl baj bas",
        "full": "The children go to school by bus."
      },
      {
        "id": "pmq2",
        "en": "She put her keys ___ her bag.",
        "cs": "Dala si klíče do tašky.",
        "answer": "into",
        "why": "Klíče míří zvenku dovnitř do prostoru tašky.",
        "pron": "ší put hé kíz INte hé beg",
        "full": "She put her keys into her bag."
      },
      {
        "id": "pmq3",
        "en": "She took her phone ___ her pocket.",
        "cs": "Vytáhla telefon z kapsy.",
        "answer": "out of",
        "why": "Telefon se pohybuje zevnitř kapsy ven.",
        "pron": "ší tuk hé foun aut ov hé POkit",
        "full": "She took her phone out of her pocket."
      },
      {
        "id": "pmq4",
        "en": "The dog jumped ___ the sofa and went to sleep.",
        "cs": "Pes vyskočil na pohovku a usnul.",
        "answer": "onto",
        "why": "Pohovka je plocha, na kterou se pes dostal a zůstal na ní.",
        "pron": "dhe dog džampt ONte dhe SOUfe end went te slíp",
        "full": "The dog jumped onto the sofa and went to sleep."
      },
      {
        "id": "pmq5",
        "en": "The sunlight came ___ the window and filled the room.",
        "cs": "Sluneční světlo prošlo oknem a zaplnilo pokoj.",
        "answer": "through",
        "why": "Světlo se dostalo skrz okno z jedné strany na druhou.",
        "pron": "dhe SANlajt kejm thrú dhe WINdou end fild dhe rúm",
        "full": "The sunlight came through the window and filled the room."
      },
      {
        "id": "pmq6",
        "en": "We walked ___ the river on a small bridge.",
        "cs": "Přešli jsme řeku po malém mostě.",
        "answer": "across",
        "why": "Řeku přecházíme z jednoho břehu na druhý.",
        "pron": "wí wókt eKROS dhe RIve on e smól bridž",
        "full": "We walked across the river on a small bridge."
      },
      {
        "id": "pmq7",
        "en": "Tomorrow we are going ___ the cinema.",
        "cs": "Zítra jdeme do kina.",
        "answer": "to",
        "why": "Kino je cíl cesty, předložka to říká jen, kam míříme.",
        "pron": "teMOrou wí á GOUing te dhe SIneme",
        "full": "Tomorrow we are going to the cinema."
      },
      {
        "id": "pmq8",
        "en": "The boy fell ___ the pond and got wet.",
        "cs": "Chlapec spadl do rybníka a zmokl.",
        "answer": "into",
        "why": "Chlapec se dostal zvenku dovnitř do vody rybníka.",
        "pron": "dhe boj fel INte dhe pond end got wet",
        "full": "The boy fell into the pond and got wet."
      },
      {
        "id": "pmq9",
        "en": "When we arrived, we got ___ the taxi.",
        "cs": "Když jsme dorazili, vystoupili jsme z taxíku.",
        "answer": "out of",
        "why": "Po příjezdu se vystupuje ven z uzavřeného prostoru taxíku.",
        "pron": "wen wí eRAJvd wí got aut ov dhe TAKsi",
        "full": "When we arrived, we got out of the taxi."
      },
      {
        "id": "pmq10",
        "en": "The singer climbed ___ the stage.",
        "cs": "Zpěvačka vylezla na pódium.",
        "answer": "onto",
        "why": "Pódium je plocha, na kterou zpěvačka vystoupila.",
        "pron": "dhe SINge klajmd ONte dhe stejdž",
        "full": "The singer climbed onto the stage."
      },
      {
        "id": "pmq11",
        "en": "The mouse ran ___ the pipe from one end to the other.",
        "cs": "Myš proběhla trubkou z jednoho konce na druhý.",
        "answer": "through",
        "why": "Myš běžela uvnitř trubky od jednoho konce k druhému.",
        "pron": "dhe maus ran thrú dhe pajp from wan end te dhi Adhe",
        "full": "The mouse ran through the pipe from one end to the other."
      },
      {
        "id": "pmq12",
        "en": "The boy swam ___ the lake from one bank to the other.",
        "cs": "Chlapec přeplaval jezero z jednoho břehu na druhý.",
        "answer": "across",
        "why": "Jezero přeplaveme z jednoho břehu na druhý.",
        "pron": "dhe boj swem eKROS dhe lejk from wan benk te dhi Adhe",
        "full": "The boy swam across the lake from one bank to the other."
      },
      {
        "id": "pmq13",
        "en": "He is walking ___ the post office, but it is still far away.",
        "cs": "Jde na poštu, ale je ještě daleko.",
        "answer": "to",
        "why": "Pošta je pořád daleko, míříme k ní jako k cíli, ještě jsme nevešli dovnitř.",
        "pron": "hí iz WÓking te dhe POUST ofis bat it iz stil fá eWEJ",
        "full": "He is walking to the post office, but it is still far away."
      },
      {
        "id": "pmq14",
        "en": "Please pour the soup ___ the bowls.",
        "cs": "Prosím, nalij polévku do misek.",
        "answer": "into",
        "why": "Polévka teče zvenku dovnitř do prostoru misek.",
        "pron": "plíz pó dhe súp INte dhe boulz",
        "full": "Please pour the soup into the bowls."
      },
      {
        "id": "pmq15",
        "en": "The magician pulled a rabbit ___ his hat.",
        "cs": "Kouzelník vytáhl králíka z klobouku.",
        "answer": "out of",
        "why": "Králík se dostal zevnitř klobouku ven.",
        "pron": "dhe MAdžišn puld e RAbit aut ov hiz hat",
        "full": "The magician pulled a rabbit out of his hat."
      },
      {
        "id": "pmq16",
        "en": "The boy climbed ___ the wall and waved to us.",
        "cs": "Chlapec vylezl na zeď a zamával nám.",
        "answer": "onto",
        "why": "Zeď je tu povrch, na který chlapec vylezl a zůstal na něm.",
        "pron": "dhe boj klajmd ONte dhe wól end wejvd tu as",
        "full": "The boy climbed onto the wall and waved to us."
      },
      {
        "id": "pmq17",
        "en": "The bus drove ___ a long tunnel, and on the other side we saw the sea.",
        "cs": "Autobus projel dlouhým tunelem a na druhé straně jsme uviděli moře.",
        "answer": "through",
        "why": "Autobus jel tunelem z jednoho konce na druhý.",
        "pron": "dhe bas drouv thrú e long TAnl end on dhi Adhe sajd wí só dhe sí",
        "full": "The bus drove through a long tunnel, and on the other side we saw the sea."
      },
      {
        "id": "pmq18",
        "en": "The old man slowly walked ___ the road and reached the shop on the other side.",
        "cs": "Starý pán pomalu přešel silnici a došel k obchodu na druhé straně.",
        "answer": "across",
        "why": "Silnici přecházíme z jedné strany na druhou.",
        "pron": "dhi ould men SLOUli wókt eKROS dhe roud end rítšt dhe šop on dhi Adhe sajd",
        "full": "The old man slowly walked across the road and reached the shop on the other side."
      }
    ]
  },
  "modalVerbs": {
    "scenes": [
      {
        "id": "md1",
        "title": "Čeština × angličtina",
        "text": "Česky říkáme „musím, nesmím, nemusím, měl bych, můžu“. Angličtina to řeší hlavně modálními slovesy a každé má své místo na stupnici od zákazu po povinnost. Modální slovesa (can, must, should) nemají -s (she can, he must) a následuje za nimi sloveso bez to. Don't have to je výjimka: he doesn't have to.",
        "events": [
          {
            "id": "mn",
            "from": 0,
            "to": 15,
            "type": "úsek",
            "label": "mustn't: zákaz"
          },
          {
            "id": "sn",
            "from": 25,
            "to": 25,
            "type": "bod",
            "label": "shouldn't: nedělej"
          },
          {
            "id": "ca",
            "from": 50,
            "to": 50,
            "type": "bod",
            "label": "can: smím"
          },
          {
            "id": "sh",
            "from": 75,
            "to": 75,
            "type": "bod",
            "label": "should: rada"
          },
          {
            "id": "mu",
            "from": 88,
            "to": 100,
            "type": "úsek",
            "label": "must: povinnost"
          },
          {
            "id": "dh",
            "from": 15,
            "to": 85,
            "type": "rámec",
            "label": "don't have to: volba"
          }
        ],
        "scale": {
          "left": "zákaz",
          "right": "povinnost"
        },
        "steps": [
          {
            "show": [
              "mn",
              "mu"
            ],
            "text": "Na krajích stupnice jsou ostré případy: vlevo mustn't = nesmíš (zákaz), vpravo must = musíš (povinnost)."
          },
          {
            "show": [
              "mn",
              "mu",
              "dh"
            ],
            "text": "Mezi nimi je volná zóna: don't have to = nemusíš. Můžeš, ale nemusíš. Česky „nemusíš“ rozhodně neznamená „nesmíš“."
          },
          {
            "show": [
              "mn",
              "mu",
              "dh",
              "ca"
            ],
            "text": "Uprostřed je can = můžeš, smíš, umíš."
          },
          {
            "show": [
              "mn",
              "mu",
              "dh",
              "ca",
              "sh",
              "sn"
            ],
            "text": "Rady jsou mírnější než pravidla: should = měl bys, shouldn't = neměl bys."
          },
          {
            "show": [
              "mn",
              "sn",
              "ca",
              "sh",
              "mu",
              "dh"
            ],
            "text": "Tak vypadá celá stupnice. Šest sloves, šest různých významů."
          }
        ],
        "sentences": [
          {
            "id": "md1-1",
            "en": "I must go home now.",
            "cs": "Teď musím jít domů.",
            "pron": "aj mast gou houm nau"
          },
          {
            "id": "md1-2",
            "en": "You don't have to wait for me.",
            "cs": "Nemusíš na mě čekat.",
            "pron": "jú dount hev te wejt fó mí"
          },
          {
            "id": "md1-3",
            "en": "You mustn't be late.",
            "cs": "Nesmíš přijít pozdě.",
            "pron": "jú MAsnt bí lejt"
          }
        ]
      },
      {
        "id": "md2",
        "title": "can",
        "text": "Can říká, že něco můžeš nebo umíš: je to dovolené, možné, nebo to zvládneš. Leží uprostřed stupnice. Tvar je pro všechny osoby stejný (I can, she can) a otázka se tvoří přehozením: Can I sit here?",
        "events": [
          {
            "id": "ca",
            "from": 25,
            "to": 75,
            "type": "úsek",
            "label": "can: smím"
          }
        ],
        "scale": {
          "left": "zákaz",
          "right": "povinnost"
        },
        "steps": [
          {
            "show": [
              "ca"
            ],
            "text": "Can leží uprostřed stupnice: není to zákaz ani povinnost."
          },
          {
            "show": [
              "ca"
            ],
            "text": "Znamená: umím (I can swim), smím (You can sit here), je možné (We can meet at six). Za can je sloveso bez to."
          }
        ],
        "sentences": [
          {
            "id": "md2-1",
            "en": "I can swim very well.",
            "cs": "Umím velmi dobře plavat.",
            "pron": "aj ken swim VERi wel"
          },
          {
            "id": "md2-2",
            "en": "You can sit on this chair.",
            "cs": "Můžeš se posadit na tuhle židli.",
            "pron": "jú ken sit on dhis čeə"
          },
          {
            "id": "md2-3",
            "en": "Can I use your phone?",
            "cs": "Můžu si půjčit tvůj telefon?",
            "pron": "ken aj júz jó foun"
          },
          {
            "id": "md2-4",
            "en": "She can speak three languages.",
            "cs": "Umí mluvit třemi jazyky.",
            "pron": "ší ken spík thrí LENgwidžiz"
          }
        ]
      },
      {
        "id": "md3",
        "title": "must",
        "text": "Must je silná povinnost: pravidlo, zákon, nutnost. Na stupnici je úplně vpravo. V běžné řeči Britové častěji říkají have to (We have to get up early). Must zní silněji a formálněji: pravidla, nápisy, zákony. V záporu se ale liší: mustn't = nesmíš, don't have to = nemusíš. Must se v minulosti nepoužívá, říká se had to: I had to call the doctor yesterday.",
        "events": [
          {
            "id": "mu",
            "from": 88,
            "to": 100,
            "type": "úsek",
            "label": "must: povinnost"
          }
        ],
        "scale": {
          "left": "zákaz",
          "right": "povinnost"
        },
        "steps": [
          {
            "show": [
              "mu"
            ],
            "text": "Must je na pravém kraji stupnice: musíš, nemáš na vybranou."
          },
          {
            "show": [
              "mu"
            ],
            "text": "Používá se pro pravidla, zákony a nápisy (You must stop at a red light). V běžné řeči často uslyšíš have to: We have to get up early."
          },
          {
            "show": [
              "mu"
            ],
            "text": "Must se v minulosti nepoužívá, říká se had to: I had to call the doctor yesterday."
          }
        ],
        "sentences": [
          {
            "id": "md3-1",
            "en": "You must stop at a red light.",
            "cs": "Na červenou musíš zastavit.",
            "pron": "jú mast stop et e red lajt"
          },
          {
            "id": "md3-2",
            "en": "Drivers must have a licence.",
            "cs": "Řidiči musí mít řidičský průkaz.",
            "pron": "DRAJvez mast hev e LAJsens"
          },
          {
            "id": "md3-3",
            "en": "We have to get up early on Monday.",
            "cs": "V pondělí musíme vstávat brzy.",
            "pron": "wí hev te get ap ÉLi on MANdej"
          },
          {
            "id": "md3-4",
            "en": "I had to call the doctor yesterday.",
            "cs": "Včera jsem musel zavolat doktorovi.",
            "pron": "aj hed te kól dhe DOKte JESTedej"
          }
        ]
      },
      {
        "id": "md4",
        "title": "mustn't",
        "text": "Mustn't (must not) znamená zákaz: nesmíš. Je to levý okraj stupnice. Pozor, česky „nesmíš“ není „nemusíš“! Hodně často se zákaz říká i tvarem can't: You can't park here.",
        "events": [
          {
            "id": "mn",
            "from": 0,
            "to": 15,
            "type": "úsek",
            "label": "mustn't: zákaz"
          }
        ],
        "scale": {
          "left": "zákaz",
          "right": "povinnost"
        },
        "steps": [
          {
            "show": [
              "mn"
            ],
            "text": "Mustn't je na levém kraji stupnice: je to zakázané, nesmíš."
          },
          {
            "show": [
              "mn"
            ],
            "text": "Pravidlo, značka nebo nebezpečí. V běžné řeči se zákaz často říká i can't: You can't park here (tady nesmíš parkovat). Pozor: can't může znamenat i neumím (I can't swim). Zákaz poznáš podle situace: pravidlo, značka."
          }
        ],
        "sentences": [
          {
            "id": "md4-1",
            "en": "You mustn't smoke in the hospital.",
            "cs": "V nemocnici nesmíš kouřit.",
            "pron": "jú MAsnt smouk in dhe HOspitl"
          },
          {
            "id": "md4-2",
            "en": "Students mustn't use phones in the exam.",
            "cs": "Studenti nesmějí při zkoušce používat telefony.",
            "pron": "STJÚdnts MAsnt júz founz in dhi igZEM"
          },
          {
            "id": "md4-3",
            "en": "You can't park here.",
            "cs": "Tady nesmíš parkovat.",
            "pron": "jú kánt pák hie"
          },
          {
            "id": "md4-4",
            "en": "We mustn't wake the baby.",
            "cs": "Nesmíme vzbudit miminko.",
            "pron": "wí MAsnt wejk dhe BEJbi"
          }
        ]
      },
      {
        "id": "md5",
        "title": "don't have to",
        "text": "Don't have to znamená, že to není nutné: můžeš, ale nemusíš. Je to volba a leží uprostřed stupnice, daleko od zákazu. Klasická past: česky „nemusíš“ ≠ „nesmíš“. You don't have to come znamená, že přijít můžeš, ale nemusíš. Zákaz je mustn't.",
        "events": [
          {
            "id": "dh",
            "from": 15,
            "to": 85,
            "type": "rámec",
            "label": "don't have to: volba"
          }
        ],
        "scale": {
          "left": "zákaz",
          "right": "povinnost"
        },
        "steps": [
          {
            "show": [
              "dh"
            ],
            "text": "Don't have to zabírá celou volnou zónu mezi zákazem a povinností: nic tě nenutí a nic ti nebrání."
          },
          {
            "show": [
              "dh"
            ],
            "text": "Nemusíš, ale můžeš. Nezaměňuj s mustn't: „nemusíš“ není „nesmíš“."
          }
        ],
        "sentences": [
          {
            "id": "md5-1",
            "en": "You don't have to come with me.",
            "cs": "Nemusíš jít se mnou.",
            "pron": "jú dount hev te kam widh mí"
          },
          {
            "id": "md5-2",
            "en": "It is Sunday, so I don't have to get up early.",
            "cs": "Je neděle, takže nemusím vstávat brzy.",
            "pron": "it iz SANdej sou aj dount hev te get ap ÉLi"
          },
          {
            "id": "md5-3",
            "en": "You don't have to pay. It is free.",
            "cs": "Nemusíš platit. Je to zdarma.",
            "pron": "jú dount hev te pej it iz frí"
          },
          {
            "id": "md5-4",
            "en": "She doesn't have to work on Sunday.",
            "cs": "V neděli nemusí pracovat.",
            "pron": "ší DAznt hev te wék on SANdej"
          }
        ]
      },
      {
        "id": "md6",
        "title": "should",
        "text": "Should je rada: měl bys, bylo by dobré. Není to příkaz a nikdo tě nenutí, proto stojí na stupnici blíž k povinnosti, ale ještě před ní. Často se používá s I think (I think you should rest).",
        "events": [
          {
            "id": "sh",
            "from": 75,
            "to": 75,
            "type": "bod",
            "label": "should: rada"
          }
        ],
        "scale": {
          "left": "zákaz",
          "right": "povinnost"
        },
        "steps": [
          {
            "show": [
              "sh"
            ],
            "text": "Should je rada: leží blíž k povinnosti, ale není to příkaz."
          },
          {
            "show": [
              "sh"
            ],
            "text": "Říkáš, co je dobrý nápad: měl bys, měli bychom. Za should je sloveso bez to."
          }
        ],
        "sentences": [
          {
            "id": "md6-1",
            "en": "You should drink more water.",
            "cs": "Měl bys pít víc vody.",
            "pron": "jú šud drink mó WÓte"
          },
          {
            "id": "md6-2",
            "en": "You should see a doctor.",
            "cs": "Měl bys jít k lékaři.",
            "pron": "jú šud sí e DOKte"
          },
          {
            "id": "md6-3",
            "en": "I think she should call her mother.",
            "cs": "Myslím, že by měla zavolat matce.",
            "pron": "aj think ší šud kól hé MAdhe"
          },
          {
            "id": "md6-4",
            "en": "It is late. We should go home.",
            "cs": "Je pozdě. Měli bychom jít domů.",
            "pron": "it iz lejt wí šud gou houm"
          }
        ]
      },
      {
        "id": "md7",
        "title": "shouldn't",
        "text": "Shouldn't (should not) je rada nedělat: neměl bys, není to dobrý nápad. Není to zákaz, nikdo ti to nezakazuje, proto stojí na stupnici blíž k zákazu, ale ještě před ním.",
        "events": [
          {
            "id": "sn",
            "from": 25,
            "to": 25,
            "type": "bod",
            "label": "shouldn't: nedělej"
          }
        ],
        "scale": {
          "left": "zákaz",
          "right": "povinnost"
        },
        "steps": [
          {
            "show": [
              "sn"
            ],
            "text": "Shouldn't je rada nedělat: leží blíž k zákazu, ale není to zákaz."
          },
          {
            "show": [
              "sn"
            ],
            "text": "Říkáš, že něco není dobrý nápad: neměl bys. Za shouldn't je sloveso bez to."
          }
        ],
        "sentences": [
          {
            "id": "md7-1",
            "en": "You shouldn't eat so much sugar.",
            "cs": "Neměl bys jíst tolik cukru.",
            "pron": "jú ŠUdnt ít sou mač ŠUge"
          },
          {
            "id": "md7-2",
            "en": "He shouldn't drive when he is tired.",
            "cs": "Neměl by řídit, když je unavený.",
            "pron": "hí ŠUdnt drajv wen hí iz TAjed"
          },
          {
            "id": "md7-3",
            "en": "You shouldn't stay up so late.",
            "cs": "Neměl bys zůstávat vzhůru tak dlouho.",
            "pron": "jú ŠUdnt stej ap sou lejt"
          }
        ]
      }
    ],
    "quiz": [
      {
        "id": "mdq1",
        "en": "My brother is a musician: he ___ play the guitar and the piano.",
        "cs": "Můj bratr je hudebník: umí hrát na kytaru i na klavír.",
        "answer": "can",
        "why": "Mluvíme o schopnosti, a ta se vyjadřuje slovesem can.",
        "pron": "maj BRAdhe iz e mjuZIšn hí ken plej dhe giTÁ end dhe piEnou",
        "full": "My brother is a musician: he can play the guitar and the piano."
      },
      {
        "id": "mdq2",
        "en": "It is allowed to take photos in the museum, so you ___ take photos.",
        "cs": "V muzeu je focení dovoleno, takže fotit smíš.",
        "answer": "can",
        "why": "„Je dovoleno“ znamená dovolení, tedy can.",
        "pron": "it iz eLAUD te tejk FOUtouz in dhe mjuZÍem sou jú ken tejk FOUtouz",
        "full": "It is allowed to take photos in the museum, so you can take photos."
      },
      {
        "id": "mdq3",
        "en": "Birds ___ fly, but cows are too heavy.",
        "cs": "Ptáci umějí létat, ale krávy jsou příliš těžké.",
        "answer": "can",
        "why": "Je to schopnost (umět létat), tedy can.",
        "pron": "bédz ken flaj bat kauz á tú HEvi",
        "full": "Birds can fly, but cows are too heavy."
      },
      {
        "id": "mdq4",
        "en": "It is the law: you ___ stop at a red light.",
        "cs": "Je to zákon: na červenou musíš zastavit.",
        "answer": "must",
        "why": "Zákon je silná povinnost, tedy must.",
        "pron": "it iz dhe ló jú mast stop et e red lajt",
        "full": "It is the law: you must stop at a red light."
      },
      {
        "id": "mdq5",
        "en": "Passengers ___ show their passports at the border. It is the rule.",
        "cs": "Cestující musí na hranici ukázat pasy. Je to pravidlo.",
        "answer": "must",
        "why": "Pravidlo, které nejde obejít, je must.",
        "pron": "PEsindžez mast šou dheə PÁSpóts et dhe BÓde it iz dhe rúl",
        "full": "Passengers must show their passports at the border. It is the rule."
      },
      {
        "id": "mdq6",
        "en": "The sign says that all visitors ___ wear a helmet on the building site.",
        "cs": "Na tabuli stojí, že všichni návštěvníci musí na stavbě nosit helmu.",
        "answer": "must",
        "why": "Pravidlo na tabuli je povinnost, tedy must.",
        "pron": "dhe sajn sez dhet ól VIzitez mast weə e HELmit on dhe BILding sajt",
        "full": "The sign says that all visitors must wear a helmet on the building site."
      },
      {
        "id": "mdq7",
        "en": "Danger! It is not allowed to touch the electric fence. You ___ touch it.",
        "cs": "Pozor, nebezpečí! Sahat na elektrický plot není dovoleno. Nesmíš na něj sahat.",
        "answer": "mustn't",
        "why": "Není to dovoleno, je to zákaz, tedy mustn't.",
        "pron": "DEJNdže it iz not eLAUD te tač dhi iLEKtrik fens jú MAsnt tač it",
        "full": "Danger! It is not allowed to touch the electric fence. You mustn't touch it."
      },
      {
        "id": "mdq8",
        "en": "The sign says: You ___ park here. It is a no-parking zone.",
        "cs": "Na značce stojí: Tady nesmíš parkovat. Je to zákaz stání.",
        "answer": "mustn't",
        "why": "Značka zakazuje parkování, tedy mustn't.",
        "pron": "dhe sajn sez jú MAsnt pák hie it iz e nou-PÁking zoun",
        "full": "The sign says: You mustn't park here. It is a no-parking zone."
      },
      {
        "id": "mdq9",
        "en": "In the exam, students ___ talk to each other. It is against the rules.",
        "cs": "U zkoušky spolu studenti nesmějí mluvit. Je to proti pravidlům.",
        "answer": "mustn't",
        "why": "„Proti pravidlům“ je zákaz, tedy mustn't.",
        "pron": "in dhi igZEM STJÚdnts MAsnt tók tu ích adhe it iz eGENST dhe rúlz",
        "full": "In the exam, students mustn't talk to each other. It is against the rules."
      },
      {
        "id": "mdq10",
        "en": "Tomorrow is a holiday, so we ___ go to school. We can stay at home.",
        "cs": "Zítra je svátek, takže nemusíme do školy. Můžeme zůstat doma.",
        "answer": "don't have to",
        "why": "Můžeme zůstat doma, nic nás nenutí, tedy don't have to.",
        "pron": "teMOrou iz e HOlidej sou wí dount hev te gou te skúl wí ken stej et houm",
        "full": "Tomorrow is a holiday, so we don't have to go to school. We can stay at home."
      },
      {
        "id": "mdq11",
        "en": "You ___ pay for the tickets. They are free for students.",
        "cs": "Za lístky nemusíš platit. Pro studenty jsou zdarma.",
        "answer": "don't have to",
        "why": "Je to zdarma, platit není nutné, tedy don't have to.",
        "pron": "jú dount hev te pej fó dhe TIkits dhej á frí fó STJÚdnts",
        "full": "You don't have to pay for the tickets. They are free for students."
      },
      {
        "id": "mdq12",
        "en": "It is an optional test. You ___ do it, but you can.",
        "cs": "Je to nepovinný test. Nemusíš ho dělat, ale můžeš.",
        "answer": "don't have to",
        "why": "Nepovinné znamená volba, tedy don't have to.",
        "pron": "it iz en OPšnl test jú dount hev te dú it bat jú ken",
        "full": "It is an optional test. You don't have to do it, but you can."
      },
      {
        "id": "mdq13",
        "en": "You look very tired. I think you ___ go to bed early tonight.",
        "cs": "Vypadáš moc unaveně. Myslím, že bys dnes měl jít brzy spát.",
        "answer": "should",
        "why": "Je to dobrá rada („I think“), tedy should.",
        "pron": "jú luk VERi TAjed aj think jú šud gou te bed ÉLi teNAJT",
        "full": "You look very tired. I think you should go to bed early tonight."
      },
      {
        "id": "mdq14",
        "en": "My friend has a headache. I think she ___ go home and rest.",
        "cs": "Kamarádka má bolest hlavy. Myslím, že by měla jít domů a odpočinout si.",
        "answer": "should",
        "why": "Doporučení, ne příkaz, tedy should.",
        "pron": "maj frend hez e HEDejk aj think ší šud gou houm end rest",
        "full": "My friend has a headache. I think she should go home and rest."
      },
      {
        "id": "mdq15",
        "en": "It is going to rain, so it is a good idea to take an umbrella. You ___ take one.",
        "cs": "Bude pršet, takže je dobrý nápad vzít si deštník. Měl bys ho vzít.",
        "answer": "should",
        "why": "Je to dobrý nápad, tedy rada: should.",
        "pron": "it iz GOuing te rejn sou it iz e gud ajDIe jú šud tejk wan",
        "full": "It is going to rain, so it is a good idea to take an umbrella. You should take one."
      },
      {
        "id": "mdq16",
        "en": "Chocolate is nice, but I think you ___ eat the whole box.",
        "cs": "Čokoláda je dobrá, ale myslím, že bys neměl sníst celou krabici.",
        "answer": "shouldn't",
        "why": "Je to špatný nápad, ne pravidlo, tedy shouldn't.",
        "pron": "ČOKlet iz najs bat aj think jú ŠUdnt ít dhe houl boks",
        "full": "Chocolate is nice, but I think you shouldn't eat the whole box."
      },
      {
        "id": "mdq17",
        "en": "It is a bad idea to drink coffee at night. You ___ drink coffee before bed.",
        "cs": "Pít kávu v noci je špatný nápad. Před spaním bys kávu pít neměl.",
        "answer": "shouldn't",
        "why": "Špatný nápad je rada nedělat, tedy shouldn't.",
        "pron": "it iz e bed ajDIe te drink KOfi et najt jú ŠUdnt drink KOfi bifó bed",
        "full": "It is a bad idea to drink coffee at night. You shouldn't drink coffee before bed."
      },
      {
        "id": "mdq18",
        "en": "I think it is a bad idea to buy that old car. You ___ buy it.",
        "cs": "Myslím, že koupit to staré auto je špatný nápad. Neměl bys ho kupovat.",
        "answer": "shouldn't",
        "why": "Špatný nápad, ale nikdo ti to nezakazuje: shouldn't.",
        "pron": "aj think it iz e bed ajDIe te baj dhet ould ká jú ŠUdnt baj it",
        "full": "I think it is a bad idea to buy that old car. You shouldn't buy it."
      }
    ]
  },
  "articles": {
    "scenes": [
      {
        "id": "ar1",
        "title": "Čeština × angličtina",
        "text": "Čeština členy nemá, angličtina ano. Před podstatné jméno často patří malé slovo a, an nebo the, někdy nic. Vybereš ho jedinou otázkou: ví posluchač, který přesně předmět myslím? Ví-li, říkáš the. Neví-li, říkáš a nebo an. Mluvíš-li obecně, nepíšeš nic.",
        "elements": [
          {
            "id": "v1",
            "type": "vec",
            "label": "pes",
            "relation": null
          },
          {
            "id": "m1",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "the",
              "target": "v1"
            }
          },
          {
            "id": "l1",
            "type": "posluchac",
            "label": "ty",
            "relation": null
          }
        ],
        "steps": [
          {
            "show": [
              "v1"
            ],
            "text": "Česky řekneš jen „pes“ a je hotovo. Angličtina chce před slovem dog malé slovo navíc."
          },
          {
            "show": [
              "v1",
              "m1",
              "l1"
            ],
            "text": "Oba se díváme na stejného psa a oba víme který. Proto the dog. Kdyby posluchač nevěděl který, řekl bych a dog."
          }
        ],
        "sentences": [
          {
            "id": "ar1-1",
            "en": "I have a dog.",
            "cs": "Mám psa.",
            "pron": "aj hev e dog"
          },
          {
            "id": "ar1-2",
            "en": "The dog is in the garden.",
            "cs": "Pes je na zahradě.",
            "pron": "dhe dog iz in dhe GÁdn"
          },
          {
            "id": "ar1-3",
            "en": "I like dogs.",
            "cs": "Mám rád psy.",
            "pron": "aj lajk dogz"
          }
        ],
        "renderer": "articles"
      },
      {
        "id": "ar2",
        "title": "a = jeden z mnoha",
        "text": "A použijeme, když mluvíme o jednom předmětu z několika podobných a posluchač neví který. Většinou je to první zmínka. U povolání říkáme vždy a nebo an: She is a doctor. Říkáš: jedna kočka, ale nevadí která. Před slovem se souhláskovým zvukem je a (a cat, a pen).",
        "elements": [
          {
            "id": "v1",
            "type": "vice",
            "label": "kočky",
            "relation": null
          },
          {
            "id": "m1",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "a",
              "target": "v1"
            }
          },
          {
            "id": "l1",
            "type": "posluchac",
            "label": "ty",
            "relation": null
          }
        ],
        "steps": [
          {
            "show": [
              "v1"
            ],
            "text": "Je tu víc koček a všechny jsou podobné."
          },
          {
            "show": [
              "v1",
              "m1",
              "l1"
            ],
            "text": "Říkám I have a cat. Ukazuji na jednu z mnoha. Posluchač neví kterou, proto otazník. Jeden z mnoha je a."
          }
        ],
        "sentences": [
          {
            "id": "ar2-1",
            "en": "I have a cat.",
            "cs": "Mám kočku.",
            "pron": "aj hev e ket"
          },
          {
            "id": "ar2-2",
            "en": "She is a doctor.",
            "cs": "Je lékařka.",
            "pron": "ší iz e DOKte"
          },
          {
            "id": "ar2-3",
            "en": "He wants a pen.",
            "cs": "Chce pero.",
            "pron": "hí wonts e pen"
          }
        ],
        "renderer": "articles"
      },
      {
        "id": "ar3",
        "title": "an = před samohláskovým zvukem",
        "text": "An použijeme místo a před slovem, které začíná samohláskovým ZVUKEM: an apple, an orange. Rozhoduje zvuk, ne písmeno. Slovo hour začíná písmenem h, ale to se nečte, slyšíme au, proto an hour. Slovo university začíná písmenem u, ale slyšíme j (jú), proto a university.",
        "elements": [
          {
            "id": "v1",
            "type": "vec",
            "label": "an apple",
            "relation": null
          },
          {
            "id": "v2",
            "type": "vec",
            "label": "an hour",
            "relation": null
          },
          {
            "id": "v3",
            "type": "vec",
            "label": "an umbrella",
            "relation": null
          }
        ],
        "steps": [
          {
            "show": [
              "v1",
              "v3"
            ],
            "text": "Apple a umbrella začínají samohláskovým zvukem (e, a). Proto an apple, an umbrella."
          },
          {
            "show": [
              "v1",
              "v2",
              "v3"
            ],
            "text": "Pozor na hour: h se nečte, slyšíme au. Je to samohláskový zvuk, proto an hour. Rozhoduje zvuk, ne písmeno."
          }
        ],
        "sentences": [
          {
            "id": "ar3-1",
            "en": "This is an orange.",
            "cs": "Tohle je pomeranč.",
            "pron": "dhis iz en Oridž"
          },
          {
            "id": "ar3-2",
            "en": "The lesson takes an hour.",
            "cs": "Hodina trvá hodinu.",
            "pron": "dhe LEsn tejks en AUe"
          },
          {
            "id": "ar3-3",
            "en": "He works at a university.",
            "cs": "Pracuje na univerzitě.",
            "pron": "hí wéks et e júniVÉsiti"
          }
        ],
        "renderer": "articles"
      },
      {
        "id": "ar4",
        "title": "the = oba víme který",
        "text": "The použijeme, když posluchač ví, který předmět myslíme. Buď o něm už byla řeč (druhá zmínka), nebo je v místnosti jen jeden, nebo je jedinečný na světě (the sun, the moon). Stačí, že oba víme který. Funguje to i po první zmínce: I saw a cat. The cat was white.",
        "elements": [
          {
            "id": "v1",
            "type": "vec",
            "label": "dveře",
            "relation": null
          },
          {
            "id": "m1",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "the",
              "target": "v1"
            }
          },
          {
            "id": "l1",
            "type": "posluchac",
            "label": "ty",
            "relation": null
          }
        ],
        "steps": [
          {
            "show": [
              "v1"
            ],
            "text": "V místnosti jsou jedny dveře. Každý ví které."
          },
          {
            "show": [
              "v1",
              "m1",
              "l1"
            ],
            "text": "Říkám open the door. Oba se díváme na stejné dveře a oba víme které (společný rámeček). Ví-li posluchač který, je to the."
          }
        ],
        "sentences": [
          {
            "id": "ar4-1",
            "en": "Open the door, please.",
            "cs": "Otevři dveře, prosím.",
            "pron": "OUpn dhe dó plíz"
          },
          {
            "id": "ar4-2",
            "en": "The sun is in the sky.",
            "cs": "Slunce je na obloze.",
            "pron": "dhe san iz in dhe skaj"
          },
          {
            "id": "ar4-3",
            "en": "I saw a cat. The cat was white.",
            "cs": "Viděl jsem kočku. Ta kočka byla bílá.",
            "pron": "aj só e ket dhe ket woz wajt"
          }
        ],
        "renderer": "articles"
      },
      {
        "id": "ar5",
        "title": "bez členu = obecně",
        "text": "Mluvíme-li o něčem obecně, o všech psech nebo o hudbě jako takové, člen nepíšeme vůbec. Platí to pro množné číslo (dogs, cats) a pro nepočitatelná slova (music, water, tea). Posluchači není třeba říkat který: myslím to obecně.",
        "elements": [
          {
            "id": "l1",
            "type": "latka",
            "label": "hudba",
            "relation": null
          },
          {
            "id": "m1",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "zero",
              "target": "l1"
            }
          },
          {
            "id": "p1",
            "type": "posluchac",
            "label": "ty",
            "relation": null
          }
        ],
        "steps": [
          {
            "show": [
              "l1"
            ],
            "text": "Hudba, voda, čaj: hromada, kterou nespočítáš na kusy. Takové slovo nikdy nemá a ani an."
          },
          {
            "show": [
              "l1",
              "m1",
              "p1"
            ],
            "text": "Říkám obecně o všech věcech toho druhu. Nikoho nevybírám, nic neukazuji, proto žádný člen. Totéž platí pro množné číslo: I like dogs."
          }
        ],
        "sentences": [
          {
            "id": "ar5-1",
            "en": "I like tea.",
            "cs": "Mám rád čaj.",
            "pron": "aj lajk tí"
          },
          {
            "id": "ar5-2",
            "en": "Dogs are friendly.",
            "cs": "Psi jsou přátelští.",
            "pron": "dogz á FRENDli"
          },
          {
            "id": "ar5-3",
            "en": "Milk is good for you.",
            "cs": "Mléko je pro tebe zdravé.",
            "pron": "milk iz gud fó jú"
          }
        ],
        "renderer": "articles"
      },
      {
        "id": "ar6",
        "title": "První × druhá zmínka",
        "text": "Když o něčem mluvíme poprvé, posluchač neví který. Říkáme a (nebo an). Když o tom mluvíme podruhé, už to oba známe. Říkáme the. Proto I have a dog. The dog is big.",
        "elements": [
          {
            "id": "v1",
            "type": "vice",
            "label": "psi",
            "relation": null
          },
          {
            "id": "m1",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "a",
              "target": "v1"
            }
          },
          {
            "id": "v2",
            "type": "vec",
            "label": "ten pes",
            "relation": null
          },
          {
            "id": "m2",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "the",
              "target": "v2"
            }
          },
          {
            "id": "l1",
            "type": "posluchac",
            "label": "ty",
            "relation": null
          }
        ],
        "steps": [
          {
            "show": [
              "v1",
              "m1",
              "l1"
            ],
            "text": "Poprvé: I have a dog. Posluchač neví který pes, vybral jsem jednoho z mnoha (otazník)."
          },
          {
            "show": [
              "v2",
              "m2",
              "l1"
            ],
            "text": "Podruhé: The dog is big. Teď už oba víme který pes (společný rámeček). Z a se stalo the."
          }
        ],
        "sentences": [
          {
            "id": "ar6-1",
            "en": "We have a car. The car is new.",
            "cs": "Máme auto. To auto je nové.",
            "pron": "wí hev e ká dhe ká iz njú"
          },
          {
            "id": "ar6-2",
            "en": "I have a book. The book is good.",
            "cs": "Mám knihu. Ta kniha je dobrá.",
            "pron": "aj hev e buk dhe buk iz gud"
          },
          {
            "id": "ar6-3",
            "en": "He bought an apple. The apple was sweet.",
            "cs": "Koupil si jablko. To jablko bylo sladké.",
            "pron": "hí bót en EPl dhi EPl woz swít"
          }
        ],
        "renderer": "articles"
      },
      {
        "id": "ar7",
        "title": "Častá chyba: the všude",
        "text": "Častá chyba je dát the před obecné slovo jako life nebo music. Věta the life is hard je chyba. Mluvíš-li o životě obecně, říkáš life is hard, bez členu. The použiješ jen tehdy, když myslíš něco určitého: the life of my grandfather.",
        "elements": [
          {
            "id": "v1",
            "type": "vec",
            "label": "život dědy",
            "relation": null
          },
          {
            "id": "m2",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "the",
              "target": "v1"
            }
          },
          {
            "id": "l1",
            "type": "latka",
            "label": "život",
            "relation": null
          },
          {
            "id": "m1",
            "type": "mluvci",
            "label": "já",
            "relation": {
              "kind": "zero",
              "target": "l1"
            }
          },
          {
            "id": "p1",
            "type": "posluchac",
            "label": "ty",
            "relation": null
          }
        ],
        "steps": [
          {
            "show": [
              "l1",
              "m1",
              "p1"
            ],
            "text": "Život obecně. Říkáš Life is hard. Ne the life is hard: tohle je nejčastější chyba. Obecné slovo nemá člen."
          },
          {
            "show": [
              "v1",
              "m2",
              "p1"
            ],
            "text": "Život určitého člověka, třeba dědy. Posluchač ví o koho jde, proto the: The life of my grandfather was hard."
          }
        ],
        "sentences": [
          {
            "id": "ar7-1",
            "en": "Life is hard.",
            "cs": "Život je těžký.",
            "pron": "lajf iz hád"
          },
          {
            "id": "ar7-2",
            "en": "Time is important.",
            "cs": "Čas je důležitý.",
            "pron": "tajm iz imPÓtnt"
          },
          {
            "id": "ar7-3",
            "en": "The life of my grandfather was hard.",
            "cs": "Život mého dědy byl těžký.",
            "pron": "dhe lajf ov maj GRENfádhe woz hád"
          }
        ],
        "renderer": "articles"
      }
    ],
    "quiz": [
      {
        "id": "arq1",
        "en": "I have ___ dog and a cat.",
        "cs": "Mám psa a kočku.",
        "answer": "a",
        "why": "Neví který pes; dog začíná souhláskou, proto a.",
        "pron": "aj hev e dog end e ket",
        "full": "I have a dog and a cat."
      },
      {
        "id": "arq2",
        "en": "My brother works as ___ engineer.",
        "cs": "Můj bratr pracuje jako inženýr.",
        "answer": "an",
        "why": "Při „works as“ jmenujeme povolání, ne konkrétní osobu. Engineer začíná samohláskovým zvukem: an.",
        "pron": "maj BRAdhe wéks ez en endžiNIE",
        "full": "My brother works as an engineer."
      },
      {
        "id": "arq3",
        "en": "Most children love ___ music.",
        "cs": "Většina dětí miluje hudbu.",
        "answer": "none",
        "why": "„Most children“ znamená obecně, hudba je nepočitatelné slovo, bez členu.",
        "pron": "moust ČILdren lav MJÚzik",
        "full": "Most children love music."
      },
      {
        "id": "arq4",
        "en": "I saw a dog in the park. ___ dog was big.",
        "cs": "Viděl jsem v parku psa. Ten pes byl velký.",
        "answer": "the",
        "why": "O psovi už byla řeč, oba víme který, proto the.",
        "pron": "aj só e dog in dhe pák dhe dog woz big",
        "full": "I saw a dog in the park. The dog was big."
      },
      {
        "id": "arq5",
        "en": "She wants to be ___ teacher.",
        "cs": "Chce být učitelkou.",
        "answer": "a",
        "why": "Po „to be“ jmenujeme povolání jedné z mnoha učitelek, teacher začíná souhláskou: a.",
        "pron": "ší wonts te bí e TÍče",
        "full": "She wants to be a teacher."
      },
      {
        "id": "arq6",
        "en": "I drink ___ water every day.",
        "cs": "Piji vodu každý den.",
        "answer": "none",
        "why": "Voda obecně je nepočitatelné slovo, bez členu.",
        "pron": "aj drink WÓte EVri dej",
        "full": "I drink water every day."
      },
      {
        "id": "arq7",
        "en": "She eats ___ apple every day.",
        "cs": "Každý den sní jablko.",
        "answer": "an",
        "why": "Kterékoli jablko; apple začíná samohláskovým zvukem, proto an.",
        "pron": "ší íts en EPl EVri dej",
        "full": "She eats an apple every day."
      },
      {
        "id": "arq8",
        "en": "___ sun is very hot today.",
        "cs": "Slunce je dnes velmi horké.",
        "answer": "the",
        "why": "Slunce je jedno na světě, každý ví které: the sun.",
        "pron": "dhe san iz VERi hot teDEJ",
        "full": "The sun is very hot today."
      },
      {
        "id": "arq9",
        "en": "I need ___ pen. Do you have one?",
        "cs": "Potřebuji pero. Máš nějaké?",
        "answer": "a",
        "why": "„One“ ukazuje na kterékoli pero, ne určité. Pen začíná souhláskou: a.",
        "pron": "aj níd e pen dú jú hev wan",
        "full": "I need a pen. Do you have one?"
      },
      {
        "id": "arq10",
        "en": "Most people love ___ cats.",
        "cs": "Většina lidí miluje kočky.",
        "answer": "none",
        "why": "Obecně o kočkách, množné číslo bez členu.",
        "pron": "moust PÍpl lav kets",
        "full": "Most people love cats."
      },
      {
        "id": "arq11",
        "en": "I do not have ___ umbrella, but my friend has one.",
        "cs": "Nemám deštník, ale kamarád ho má.",
        "answer": "an",
        "why": "„Has one“ znamená kterýkoli deštník, umbrella začíná samohláskou: an.",
        "pron": "aj dú not hev en amBRELe bat maj frend hez wan",
        "full": "I do not have an umbrella, but my friend has one."
      },
      {
        "id": "arq12",
        "en": "We have a cat and a dog. ___ cat is white.",
        "cs": "Máme kočku a psa. Ta kočka je bílá.",
        "answer": "the",
        "why": "O kočce už byla řeč, oba víme která, proto the.",
        "pron": "wí hev e ket end e dog dhe ket iz wajt",
        "full": "We have a cat and a dog. The cat is white."
      },
      {
        "id": "arq13",
        "en": "This is ___ useful book.",
        "cs": "Tohle je užitečná kniha.",
        "answer": "a",
        "why": "Useful začíná zvukem j (jú), souhláskou, proto a, ne an.",
        "pron": "dhis iz e JÚSfl buk",
        "full": "This is a useful book."
      },
      {
        "id": "arq14",
        "en": "We waited at the station for ___ hour.",
        "cs": "Čekali jsme na nádraží hodinu.",
        "answer": "an",
        "why": "Hour se čte s tichým h (au), samohláskový zvuk, proto an.",
        "pron": "wí WEJtid et dhe STEJšn fó en AUe",
        "full": "We waited at the station for an hour."
      },
      {
        "id": "arq15",
        "en": "___ life is not always easy.",
        "cs": "Život není vždycky snadný.",
        "answer": "none",
        "why": "Život obecně, bez členu. The life je chyba.",
        "pron": "lajf iz not ÓLwejz Ízi",
        "full": "Life is not always easy."
      },
      {
        "id": "arq16",
        "en": "Look at ___ moon! It is big tonight.",
        "cs": "Podívej se na měsíc! Dnes je velký.",
        "answer": "the",
        "why": "Měsíc je jeden jediný, každý ví který: the moon.",
        "pron": "luk et dhe mún it iz big teNAJT",
        "full": "Look at the moon! It is big tonight."
      },
      {
        "id": "arq17",
        "en": "He has ___ old car and wants a new one.",
        "cs": "Má staré auto a chce nové.",
        "answer": "an",
        "why": "Kterékoli auto, old začíná samohláskovým zvukem: an.",
        "pron": "hí hez en ould ká end wonts e njú wan",
        "full": "He has an old car and wants a new one."
      },
      {
        "id": "arq18",
        "en": "My uncle has a house and a garden. ___ garden is very big.",
        "cs": "Můj strýc má dům a zahradu. Ta zahrada je velmi velká.",
        "answer": "the",
        "why": "O zahradě už byla řeč, oba víme která, proto the.",
        "pron": "maj ANkl hez e haus end e GÁdn dhe GÁdn iz VERi big",
        "full": "My uncle has a house and a garden. The garden is very big."
      }
    ]
  },
  "sentenceBuild": {
    "scenes": [
      {
        "id": "dd1",
        "title": "Čeština × angličtina",
        "text": "Česky uděláš otázku jen hlasem (Máš rád čaj?) a zápor předponou ne- (Nemám rád čaj). Angličtina to takhle neumí, potřebuje malého pomocníka do. V otázce stojí do na začátku před podmětem, v záporu stojí don't před slovesem. Plné sloveso like se přitom nemění.",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "you"
          },
          {
            "id": "v1",
            "type": "sloveso",
            "text": "like"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "tea"
          },
          {
            "id": "a1",
            "type": "pomocne",
            "text": "do"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "I"
          },
          {
            "id": "n1",
            "type": "pomocne",
            "text": "don't"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "v1",
              "z1"
            ],
            "text": "Oznamovací věta: you like tea = máš rád čaj. Pořadí je podmět, sloveso, zbytek."
          },
          {
            "show": [
              "a1",
              "s1",
              "v1",
              "z1"
            ],
            "text": "Otázka: česky stačí zvednout hlas. Anglicky dáš na začátek pomocné sloveso do: do you like tea?"
          },
          {
            "show": [
              "s2",
              "n1",
              "v1",
              "z1"
            ],
            "text": "Zápor: česky řekneš „nemám“. Anglicky vložíš před sloveso don't (= do not): I don't like tea."
          }
        ],
        "sentences": [
          {
            "id": "dd1-1",
            "en": "You like tea.",
            "cs": "Máš rád čaj.",
            "pron": "jú lajk tí"
          },
          {
            "id": "dd1-2",
            "en": "Do you like tea?",
            "cs": "Máš rád čaj?",
            "pron": "dú jú lajk tí"
          },
          {
            "id": "dd1-3",
            "en": "I don't like tea.",
            "cs": "Nemám rád čaj.",
            "pron": "aj dount lajk tí"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "dd2",
        "title": "Otázka ano/ne v Present Simple",
        "text": "Otázku v přítomném čase prostém začneš slovem do nebo does. Do patří k I, you, we, they. Does patří k he, she, it a ke jménům (Tom, Anna). Does si vezme koncovku -s, takže plné sloveso ji ztratí: she likes → does she like. Zbytek věty zůstává stejný.",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "they"
          },
          {
            "id": "v1",
            "type": "sloveso",
            "text": "play"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "football"
          },
          {
            "id": "a1",
            "type": "pomocne",
            "text": "do"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "she"
          },
          {
            "id": "v2",
            "type": "sloveso",
            "text": "likes"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "coffee"
          },
          {
            "id": "a2",
            "type": "pomocne",
            "text": "does"
          },
          {
            "id": "v3",
            "type": "sloveso",
            "text": "like"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "v1",
              "z1"
            ],
            "text": "They play football = hrají fotbal."
          },
          {
            "show": [
              "a1",
              "s1",
              "v1",
              "z1"
            ],
            "text": "Otázka: na začátek přidáš do, zbytek se nemění: do they play football? = hrají fotbal?"
          },
          {
            "show": [
              "s2",
              "v2",
              "z2"
            ],
            "text": "She likes coffee = má ráda kávu. Ve 3. osobě (he, she, it) má sloveso koncovku -s."
          },
          {
            "show": [
              "a2",
              "s2",
              "v3",
              "z2"
            ],
            "text": "Otázka: na začátek přidáš does. Koncovku -s teď nese does, proto je sloveso zase bez -s: does she like coffee?"
          }
        ],
        "sentences": [
          {
            "id": "dd2-1",
            "en": "Do they play football?",
            "cs": "Hrají fotbal?",
            "pron": "dú dhej plej FUTból"
          },
          {
            "id": "dd2-2",
            "en": "Does she like coffee?",
            "cs": "Má ráda kávu?",
            "pron": "daz ší lajk KOfi"
          },
          {
            "id": "dd2-3",
            "en": "Do you speak English?",
            "cs": "Mluvíš anglicky?",
            "pron": "dú jú spík INgliš"
          },
          {
            "id": "dd2-4",
            "en": "Does your brother live here?",
            "cs": "Bydlí tady tvůj bratr?",
            "pron": "daz jó BRAdhe liv hie"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "dd3",
        "title": "Zápor v Present Simple",
        "text": "Zápor v přítomném čase prostém tvoříš slovem don't (= do not) nebo doesn't (= does not). Stojí před plným slovesem. Doesn't patří k he, she, it a ke jménům a stejně jako v otázce si vezme koncovku -s. Plné sloveso je pak bez -s: he likes → he doesn't like. Nikdy neříkej he doesn't likes.",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "I"
          },
          {
            "id": "v1",
            "type": "sloveso",
            "text": "eat"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "meat"
          },
          {
            "id": "n1",
            "type": "pomocne",
            "text": "don't"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "he"
          },
          {
            "id": "v2",
            "type": "sloveso",
            "text": "likes"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "fish"
          },
          {
            "id": "n2",
            "type": "pomocne",
            "text": "doesn't"
          },
          {
            "id": "v3",
            "type": "sloveso",
            "text": "like"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "v1",
              "z1"
            ],
            "text": "I eat meat = jím maso."
          },
          {
            "show": [
              "s1",
              "n1",
              "v1",
              "z1"
            ],
            "text": "Zápor: před sloveso vložíš don't. I don't eat meat = nejím maso."
          },
          {
            "show": [
              "s2",
              "v2",
              "z2"
            ],
            "text": "He likes fish = má rád ryby. Ve 3. osobě má sloveso koncovku -s."
          },
          {
            "show": [
              "s2",
              "n2",
              "v3",
              "z2"
            ],
            "text": "Zápor: před sloveso vložíš doesn't. Koncovka -s přejde ze slovesa na doesn't: likes → like. He doesn't like fish."
          }
        ],
        "sentences": [
          {
            "id": "dd3-1",
            "en": "I don't eat meat.",
            "cs": "Nejím maso.",
            "pron": "aj dount ít mít"
          },
          {
            "id": "dd3-2",
            "en": "He doesn't like fish.",
            "cs": "Nemá rád ryby.",
            "pron": "hí DAznt lajk fiš"
          },
          {
            "id": "dd3-3",
            "en": "We don't watch TV.",
            "cs": "Nedíváme se na televizi.",
            "pron": "wí dount woč tíví"
          },
          {
            "id": "dd3-4",
            "en": "My sister doesn't drink coffee.",
            "cs": "Moje sestra nepije kávu.",
            "pron": "maj SISte DAznt drink KOfi"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "dd4",
        "title": "Past Simple: did / didn't",
        "text": "V minulém čase je pomocné sloveso did pro všechny osoby (I, you, she, they). V otázce stojí did na začátku, v záporu stojí didn't (= did not) před slovesem. Minulost už nese did, proto je plné sloveso v základním tvaru: koncovka -ed zmizí (called → call) a nepravidelné sloveso se vrátí do základu (went → go, saw → see, had → have).",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "you"
          },
          {
            "id": "v1",
            "type": "sloveso",
            "text": "called"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "Tom"
          },
          {
            "id": "a1",
            "type": "pomocne",
            "text": "did"
          },
          {
            "id": "v2",
            "type": "sloveso",
            "text": "call"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "she"
          },
          {
            "id": "v3",
            "type": "sloveso",
            "text": "went"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "home"
          },
          {
            "id": "n1",
            "type": "pomocne",
            "text": "didn't"
          },
          {
            "id": "v4",
            "type": "sloveso",
            "text": "go"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "v1",
              "z1"
            ],
            "text": "You called Tom = volal jsi Tomovi. Pravidelné sloveso má v minulém čase koncovku -ed."
          },
          {
            "show": [
              "a1",
              "s1",
              "v2",
              "z1"
            ],
            "text": "Otázka: na začátek přidáš did. Minulost teď nese did, proto -ed zmizí: did you call Tom?"
          },
          {
            "show": [
              "s2",
              "v3",
              "z2"
            ],
            "text": "She went home = šla domů. Went je nepravidelný minulý tvar slovesa go."
          },
          {
            "show": [
              "s2",
              "n1",
              "v4",
              "z2"
            ],
            "text": "Zápor: před sloveso vložíš didn't. Sloveso se vrátí do základního tvaru, went → go: she didn't go home."
          }
        ],
        "sentences": [
          {
            "id": "dd4-1",
            "en": "Did you call Tom yesterday?",
            "cs": "Volal jsi včera Tomovi?",
            "pron": "did jú kól tom JEStedej"
          },
          {
            "id": "dd4-2",
            "en": "She didn't go home last night.",
            "cs": "Včera večer nešla domů.",
            "pron": "ší DIdnt gou houm last najt"
          },
          {
            "id": "dd4-3",
            "en": "Did they see the film?",
            "cs": "Viděli ten film?",
            "pron": "did dhej sí dhe film"
          },
          {
            "id": "dd4-4",
            "en": "I didn't have breakfast this morning.",
            "cs": "Dnes ráno jsem nesnídal.",
            "pron": "aj DIdnt hev BREKfest dhis MÓning"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "dd5",
        "title": "Otázka s tázacím slovem",
        "text": "Tázací slovo (where = kde, what = co, when = kdy) stojí úplně na začátku. Za ním následuje stejné pořadí jako v otázce ano/ne: pomocné sloveso, podmět, plné sloveso. Where do you live? = Kde bydlíš? Pomocné sloveso se vybírá stejně: do, does, nebo did.",
        "blocks": [
          {
            "id": "a1",
            "type": "pomocne",
            "text": "do"
          },
          {
            "id": "s1",
            "type": "podmet",
            "text": "you"
          },
          {
            "id": "v1",
            "type": "sloveso",
            "text": "live"
          },
          {
            "id": "w1",
            "type": "tazaci",
            "text": "where"
          },
          {
            "id": "a2",
            "type": "pomocne",
            "text": "does"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "she"
          },
          {
            "id": "v2",
            "type": "sloveso",
            "text": "work"
          },
          {
            "id": "w2",
            "type": "tazaci",
            "text": "what"
          },
          {
            "id": "a3",
            "type": "pomocne",
            "text": "did"
          },
          {
            "id": "v3",
            "type": "sloveso",
            "text": "eat"
          }
        ],
        "steps": [
          {
            "show": [
              "a1",
              "s1",
              "v1"
            ],
            "text": "Otázka ano/ne: do you live …? = bydlíš …?"
          },
          {
            "show": [
              "w1",
              "a1",
              "s1",
              "v1"
            ],
            "text": "Tázací slovo dáš úplně dopředu, zbytek se nemění: where do you live? = kde bydlíš?"
          },
          {
            "show": [
              "w1",
              "a2",
              "s2",
              "v2"
            ],
            "text": "U he, she, it je does: where does she work? = kde pracuje?"
          },
          {
            "show": [
              "w2",
              "a3",
              "s1",
              "v3"
            ],
            "text": "V minulém čase je did: what did you eat? = co jsi jedl?"
          }
        ],
        "sentences": [
          {
            "id": "dd5-1",
            "en": "Where do you live?",
            "cs": "Kde bydlíš?",
            "pron": "weə dú jú liv"
          },
          {
            "id": "dd5-2",
            "en": "Where does she work?",
            "cs": "Kde pracuje?",
            "pron": "weə daz ší wék"
          },
          {
            "id": "dd5-3",
            "en": "What did you eat yesterday?",
            "cs": "Co jsi včera jedl?",
            "pron": "wot did jú ít JEStedej"
          },
          {
            "id": "dd5-4",
            "en": "When do you get up?",
            "cs": "Kdy vstáváš?",
            "pron": "wen dú jú get ap"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "dd6",
        "title": "Krátké odpovědi",
        "text": "Na otázku ano/ne Angličan málokdy odpoví jen yes nebo no. Přidá podmět a stejné pomocné sloveso, jaké bylo v otázce: Do you…? – Yes, I do. Does she…? – No, she doesn't. Did they…? – Yes, they did. Plné sloveso se neopakuje. Česky je to podobné: Máš rád čaj? – Ano, mám.",
        "blocks": [
          {
            "id": "y1",
            "type": "zbytek",
            "text": "yes"
          },
          {
            "id": "s1",
            "type": "podmet",
            "text": "I"
          },
          {
            "id": "a1",
            "type": "pomocne",
            "text": "do"
          },
          {
            "id": "n1",
            "type": "zbytek",
            "text": "no"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "she"
          },
          {
            "id": "a2",
            "type": "pomocne",
            "text": "doesn't"
          },
          {
            "id": "s3",
            "type": "podmet",
            "text": "they"
          },
          {
            "id": "a3",
            "type": "pomocne",
            "text": "did"
          }
        ],
        "steps": [
          {
            "show": [
              "y1",
              "s1",
              "a1"
            ],
            "text": "Do you like tea? – Yes, I do. Zopakuješ jen podmět a pomocné sloveso do."
          },
          {
            "show": [
              "n1",
              "s2",
              "a2"
            ],
            "text": "Does she eat meat? – No, she doesn't. V záporné odpovědi je doesn't."
          },
          {
            "show": [
              "y1",
              "s3",
              "a3"
            ],
            "text": "Did they call you? – Yes, they did. V minulém čase odpovídáš s did."
          }
        ],
        "sentences": [
          {
            "id": "dd6-1",
            "en": "Do you like tea? Yes, I do.",
            "cs": "Máš rád čaj? Ano, mám.",
            "pron": "dú jú lajk tí jes aj dú"
          },
          {
            "id": "dd6-2",
            "en": "Does she eat meat? No, she doesn't.",
            "cs": "Jí maso? Ne, nejí.",
            "pron": "daz ší ít mít nou ší DAznt"
          },
          {
            "id": "dd6-3",
            "en": "Did they call you? Yes, they did.",
            "cs": "Volali ti? Ano, volali.",
            "pron": "did dhej kól jú jes dhej did"
          },
          {
            "id": "dd6-4",
            "en": "Did you sleep well? No, I didn't.",
            "cs": "Spal jsi dobře? Ne, nespal.",
            "pron": "did jú slíp wel nou aj DIdnt"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "dd7",
        "title": "Nejčastější chyby Čechů",
        "text": "Čeština pomocné sloveso nemá, proto ho Češi často vynechají nebo nechají čas dvakrát. Tři nejčastější chyby: Where you live? (chybí do), He not likes (místo doesn't jen not a -s zůstalo na slovese) a Did she called? (minulost je dvakrát, v did i v -ed). Platí: pomocné sloveso nese čas a osobu, plné sloveso je v základním tvaru.",
        "blocks": [
          {
            "id": "w1",
            "type": "tazaci",
            "text": "where"
          },
          {
            "id": "s1",
            "type": "podmet",
            "text": "you"
          },
          {
            "id": "v1",
            "type": "sloveso",
            "text": "live"
          },
          {
            "id": "a1",
            "type": "pomocne",
            "text": "do"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "he"
          },
          {
            "id": "x1",
            "type": "zbytek",
            "text": "not"
          },
          {
            "id": "v2",
            "type": "sloveso",
            "text": "likes"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "cheese"
          },
          {
            "id": "n1",
            "type": "pomocne",
            "text": "doesn't"
          },
          {
            "id": "v3",
            "type": "sloveso",
            "text": "like"
          },
          {
            "id": "a2",
            "type": "pomocne",
            "text": "did"
          },
          {
            "id": "s3",
            "type": "podmet",
            "text": "she"
          },
          {
            "id": "v4",
            "type": "sloveso",
            "text": "called"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "you"
          },
          {
            "id": "v5",
            "type": "sloveso",
            "text": "call"
          }
        ],
        "steps": [
          {
            "show": [
              "w1",
              "s1",
              "v1"
            ],
            "text": "Chyba: where you live? Chybí pomocné sloveso."
          },
          {
            "show": [
              "w1",
              "a1",
              "s1",
              "v1"
            ],
            "text": "Správně: where do you live? Za tázací slovo patří do."
          },
          {
            "show": [
              "s2",
              "x1",
              "v2",
              "z1"
            ],
            "text": "Chyba: he not likes cheese. Samotné not zápor v angličtině neudělá."
          },
          {
            "show": [
              "s2",
              "n1",
              "v3",
              "z1"
            ],
            "text": "Správně: he doesn't like cheese. Doesn't nese zápor i koncovku -s, sloveso je bez -s."
          },
          {
            "show": [
              "a2",
              "s3",
              "v4",
              "z2"
            ],
            "text": "Chyba: did she called you? Minulost je tu dvakrát, v did i v -ed."
          },
          {
            "show": [
              "a2",
              "s3",
              "v5",
              "z2"
            ],
            "text": "Správně: did she call you? Minulost nese jen did, sloveso je v základním tvaru."
          }
        ],
        "sentences": [
          {
            "id": "dd7-1",
            "en": "Where do your parents live?",
            "cs": "Kde bydlí tvoji rodiče?",
            "pron": "weə dú jó PEerents liv"
          },
          {
            "id": "dd7-2",
            "en": "He doesn't like cheese.",
            "cs": "Nemá rád sýr.",
            "pron": "hí DAznt lajk číz"
          },
          {
            "id": "dd7-3",
            "en": "Did she call you yesterday?",
            "cs": "Volala ti včera?",
            "pron": "did ší kól jú JEStedej"
          }
        ],
        "renderer": "sentence"
      }
    ],
    "quiz": [
      {
        "id": "ddq1",
        "en": "___ you walk to school every day nowadays?",
        "cs": "Chodíš dnes každý den do školy pěšky?",
        "answer": "do",
        "why": "Otázka v přítomném čase (every day, nowadays = v dnešní době) s podmětem you, proto do.",
        "pron": "dú jú wók te skúl EVri dej NAUedejz",
        "full": "Do you walk to school every day nowadays?"
      },
      {
        "id": "ddq2",
        "en": "___ they eat lunch at school every day these days?",
        "cs": "Obědvají dnes každý den ve škole?",
        "answer": "do",
        "why": "Otázka v přítomném čase (every day, these days = v dnešní době) s podmětem they, proto do.",
        "pron": "dú dhej ít lanč et skúl EVri dej dhíz dejz",
        "full": "Do they eat lunch at school every day these days?"
      },
      {
        "id": "ddq3",
        "en": "___ you drink tea or coffee every morning nowadays?",
        "cs": "Piješ dnes každé ráno čaj, nebo kávu?",
        "answer": "do",
        "why": "Otázka v přítomném čase (every morning, nowadays = v dnešní době) s podmětem you, proto do.",
        "pron": "dú jú drink tí ó KOfi EVri MÓning NAUedejz",
        "full": "Do you drink tea or coffee every morning nowadays?"
      },
      {
        "id": "ddq4",
        "en": "___ Tom play football every day these days?",
        "cs": "Hraje Tom dnes každý den fotbal?",
        "answer": "does",
        "why": "Otázka v přítomném čase (every day, these days = v dnešní době) a podmět je jméno (= he), proto does. Sloveso play je bez -s.",
        "pron": "daz tom plej FUTból EVri dej dhíz dejz",
        "full": "Does Tom play football every day these days?"
      },
      {
        "id": "ddq5",
        "en": "___ she get up early every morning nowadays?",
        "cs": "Vstává dnes každé ráno brzy?",
        "answer": "does",
        "why": "Otázka v přítomném čase (every morning, nowadays = v dnešní době) s podmětem she, proto does.",
        "pron": "daz ší get ap ÉLi EVri MÓning NAUedejz",
        "full": "Does she get up early every morning nowadays?"
      },
      {
        "id": "ddq6",
        "en": "___ he go to the cinema often these days?",
        "cs": "Chodí dnes často do kina?",
        "answer": "does",
        "why": "Otázka v přítomném čase (often, these days = v dnešní době) s podmětem he, proto does. Sloveso go je bez -es.",
        "pron": "daz hí gou te dhe SIneme OFn dhíz dejz",
        "full": "Does he go to the cinema often these days?"
      },
      {
        "id": "ddq7",
        "en": "___ you watch the match yesterday?",
        "cs": "Díval ses včera na zápas?",
        "answer": "did",
        "why": "Yesterday = včera, otázka v minulém čase, proto did. Sloveso watch je v základním tvaru.",
        "pron": "did jú woč dhe meč JEStedej",
        "full": "Did you watch the match yesterday?"
      },
      {
        "id": "ddq8",
        "en": "___ Anna call you last night?",
        "cs": "Volala ti Anna včera večer?",
        "answer": "did",
        "why": "Last night = včera večer, otázka v minulém čase, proto did. Sloveso call je bez -ed.",
        "pron": "did ENe kól jú last najt",
        "full": "Did Anna call you last night?"
      },
      {
        "id": "ddq9",
        "en": "___ they visit their grandmother two days ago?",
        "cs": "Navštívili předevčírem babičku?",
        "answer": "did",
        "why": "Two days ago = před dvěma dny, otázka v minulém čase, proto did.",
        "pron": "did dhej VIzit dheə GRENmadhe tu dejz eGOU",
        "full": "Did they visit their grandmother two days ago?"
      },
      {
        "id": "ddq10",
        "en": "I ___ like milk, so I always drink black coffee.",
        "cs": "Nemám rád mléko, takže vždycky piju černou kávu.",
        "answer": "don't",
        "why": "Zápor v přítomném čase (always) s podmětem I, proto don't. Černou kávu piju právě proto, že mléko nemám rád.",
        "pron": "aj dount lajk milk sou aj ÓLwejz drink blek KOfi",
        "full": "I don't like milk, so I always drink black coffee."
      },
      {
        "id": "ddq11",
        "en": "They ___ like fish, so they never eat it.",
        "cs": "Nemají rádi ryby, takže je nikdy nejedí.",
        "answer": "don't",
        "why": "Zápor v přítomném čase (never) s podmětem they, proto don't. Kdo ryby nikdy nejí, nemá je rád.",
        "pron": "dhej dount lajk fiš sou dhej NEve ít it",
        "full": "They don't like fish, so they never eat it."
      },
      {
        "id": "ddq12",
        "en": "We ___ have a TV, so we often read in the evening.",
        "cs": "Nemáme televizi, takže večer často čteme.",
        "answer": "don't",
        "why": "Zápor v přítomném čase (often) s podmětem we, proto don't. Čteme, protože televizi nemáme.",
        "pron": "wí dount hev e tíví sou wí OFn rít in dhi ÍVning",
        "full": "We don't have a TV, so we often read in the evening."
      },
      {
        "id": "ddq13",
        "en": "She ___ drive, so she always goes to work by bus.",
        "cs": "Neřídí auto, takže do práce vždycky jezdí autobusem.",
        "answer": "doesn't",
        "why": "Zápor v přítomném čase (always) s podmětem she, proto doesn't. Sloveso drive je bez -s.",
        "pron": "ší DAznt drajv sou ší ÓLwejz gouz te wék baj bas",
        "full": "She doesn't drive, so she always goes to work by bus."
      },
      {
        "id": "ddq14",
        "en": "He ___ speak French, so he often needs help in Paris.",
        "cs": "Nemluví francouzsky, takže v Paříži často potřebuje pomoc.",
        "answer": "doesn't",
        "why": "Zápor v přítomném čase (often) s podmětem he, proto doesn't. Pomoc potřebuje, protože francouzsky neumí.",
        "pron": "hí DAznt spík frenč sou hí OFn nídz help in PEris",
        "full": "He doesn't speak French, so he often needs help in Paris."
      },
      {
        "id": "ddq15",
        "en": "Anna ___ eat meat, so she never buys sausages.",
        "cs": "Anna nejí maso, takže nikdy nekupuje klobásy.",
        "answer": "doesn't",
        "why": "Zápor v přítomném čase (never) a podmět je jméno (= she), proto doesn't. Sloveso eat je bez -s.",
        "pron": "ENe DAznt ít mít sou ší NEve bajz SOsidžiz",
        "full": "Anna doesn't eat meat, so she never buys sausages."
      },
      {
        "id": "ddq16",
        "en": "I ___ sleep well last night, so I am very tired.",
        "cs": "V noci jsem špatně spal, takže jsem hodně unavený.",
        "answer": "didn't",
        "why": "Last night = včera v noci, zápor v minulém čase, proto didn't. Unavený jsem, protože jsem se nevyspal.",
        "pron": "aj DIdnt slíp wel last najt sou aj em VEri TAjed",
        "full": "I didn't sleep well last night, so I am very tired."
      },
      {
        "id": "ddq17",
        "en": "We ___ go out last week, because the weather was terrible.",
        "cs": "Minulý týden jsme nikam nešli, protože bylo hrozné počasí.",
        "answer": "didn't",
        "why": "Last week = minulý týden, zápor v minulém čase, proto didn't. Sloveso go je v základním tvaru (ne went).",
        "pron": "wí DIdnt gou aut last wík biKOZ dhe WEdhe woz TEribl",
        "full": "We didn't go out last week, because the weather was terrible."
      },
      {
        "id": "ddq18",
        "en": "He ___ come to school two days ago, because he was ill.",
        "cs": "Předevčírem nepřišel do školy, protože byl nemocný.",
        "answer": "didn't",
        "why": "Two days ago = před dvěma dny, zápor v minulém čase, proto didn't. Sloveso come je v základním tvaru (ne came).",
        "pron": "hí DIdnt kam te skúl tu dejz eGOU biKOZ hí woz il",
        "full": "He didn't come to school two days ago, because he was ill."
      }
    ]
  },
  "beThere": {
    "scenes": [
      {
        "id": "bt1",
        "title": "Čeština × angličtina",
        "text": "Česky často vynecháš podmět (jsem student, je horko) a v hovoru někdy i sloveso (Tom doma?). Angličtina nevynechá ani jedno: každá věta potřebuje podmět (kdo nebo co) a sloveso. Proto říkáš I am a student, nikdy jen I student, a It is hot, nikdy jen Is hot.",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "I"
          },
          {
            "id": "b1",
            "type": "byt",
            "text": "am"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "a student"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "it"
          },
          {
            "id": "b2",
            "type": "byt",
            "text": "is"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "hot"
          },
          {
            "id": "s3",
            "type": "podmet",
            "text": "Tom"
          },
          {
            "id": "z3",
            "type": "zbytek",
            "text": "at home"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "b1",
              "z1"
            ],
            "text": "Jsem student = I am a student. Česky stačí jedno slovo jsem, anglicky musíš říct kdo (I) i sloveso být (am)."
          },
          {
            "show": [
              "s2",
              "b2",
              "z2"
            ],
            "text": "Je horko = it is hot. Česky tu žádný podmět není, anglicky ho zastoupí it. Bez it a is věta nejde."
          },
          {
            "show": [
              "s3",
              "b2",
              "z3"
            ],
            "text": "Tom je doma = Tom is at home. Česky v hovoru řekneš i jen „Tom doma“, anglicky tam is musí být vždycky."
          }
        ],
        "sentences": [
          {
            "id": "bt1-1",
            "en": "I am a student.",
            "cs": "Jsem student.",
            "pron": "aj em e STJÚdnt"
          },
          {
            "id": "bt1-2",
            "en": "It is hot today.",
            "cs": "Dnes je horko.",
            "pron": "it iz hot teDEJ"
          },
          {
            "id": "bt1-3",
            "en": "Tom is at home.",
            "cs": "Tom je doma.",
            "pron": "tom iz et houm"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "bt2",
        "title": "am / is / are podle podmětu",
        "text": "Sloveso být má v přítomném čase tři tvary a vybíráš podle podmětu. I am (já jsem). He, she, it is (on, ona, ono je). We, you, they are (my jsme, ty jsi / vy jste, oni jsou). Jméno jednoho člověka nebo jedna věc (Tom, my mother, the book) je jako he, she nebo it, tedy is. Víc lidí nebo věcí (the children, my friends) je jako they, tedy are.",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "I"
          },
          {
            "id": "b1",
            "type": "byt",
            "text": "am"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "from Prague"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "he"
          },
          {
            "id": "b2",
            "type": "byt",
            "text": "is"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "tired"
          },
          {
            "id": "s3",
            "type": "podmet",
            "text": "they"
          },
          {
            "id": "b3",
            "type": "byt",
            "text": "are"
          },
          {
            "id": "z3",
            "type": "zbytek",
            "text": "happy"
          },
          {
            "id": "s4",
            "type": "podmet",
            "text": "Tom"
          },
          {
            "id": "s5",
            "type": "podmet",
            "text": "the children"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "b1",
              "z1"
            ],
            "text": "I am from Prague = jsem z Prahy. K I patří vždycky am."
          },
          {
            "show": [
              "s2",
              "b2",
              "z2"
            ],
            "text": "He is tired = je unavený. K he, she, it patří is."
          },
          {
            "show": [
              "s3",
              "b3",
              "z3"
            ],
            "text": "They are happy = jsou šťastní. K we, you, they patří are."
          },
          {
            "show": [
              "s4",
              "b2",
              "z2"
            ],
            "text": "Tom is tired. Jméno jednoho člověka je jako he nebo she, proto is."
          },
          {
            "show": [
              "s5",
              "b3",
              "z3"
            ],
            "text": "The children are happy. Víc lidí (the children = děti) je jako they, proto are."
          }
        ],
        "sentences": [
          {
            "id": "bt2-1",
            "en": "I am from Prague.",
            "cs": "Jsem z Prahy.",
            "pron": "aj em from prág"
          },
          {
            "id": "bt2-2",
            "en": "He is tired.",
            "cs": "Je unavený.",
            "pron": "hí iz TAjed"
          },
          {
            "id": "bt2-3",
            "en": "They are happy.",
            "cs": "Jsou šťastní.",
            "pron": "dhej á HEpi"
          },
          {
            "id": "bt2-4",
            "en": "Tom is my brother.",
            "cs": "Tom je můj bratr.",
            "pron": "tom iz maj BRAdhe"
          },
          {
            "id": "bt2-5",
            "en": "The children are in the garden.",
            "cs": "Děti jsou na zahradě.",
            "pron": "dhe ČILdren á in dhe GÁdn"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "bt3",
        "title": "Otázka přehozením",
        "text": "Otázku se slovesem být uděláš tak, že prohodíš podmět a sloveso: you are → are you, she is → is she. Žádné do nepotřebuješ, být si otázku udělá samo. Tázací slovo (where = kde, how = jak) dáš úplně dopředu: where is she?",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "you"
          },
          {
            "id": "b1",
            "type": "byt",
            "text": "are"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "tired"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "she"
          },
          {
            "id": "b2",
            "type": "byt",
            "text": "is"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "at home"
          },
          {
            "id": "w1",
            "type": "tazaci",
            "text": "where"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "b1",
              "z1"
            ],
            "text": "You are tired = jsi unavený."
          },
          {
            "show": [
              "b1",
              "s1",
              "z1"
            ],
            "text": "Otázka: sloveso are a podmět you si prohodí místa: are you tired? = jsi unavený? Žádné do."
          },
          {
            "show": [
              "s2",
              "b2",
              "z2"
            ],
            "text": "She is at home = je doma."
          },
          {
            "show": [
              "b2",
              "s2",
              "z2"
            ],
            "text": "Otázka: is she at home? = je doma? Is jde dopředu, před podmět."
          },
          {
            "show": [
              "w1",
              "b2",
              "s2"
            ],
            "text": "Tázací slovo dáš úplně na začátek: where is she? = kde je?"
          }
        ],
        "sentences": [
          {
            "id": "bt3-1",
            "en": "Are you tired?",
            "cs": "Jsi unavený?",
            "pron": "á jú TAjed"
          },
          {
            "id": "bt3-2",
            "en": "Is she at home?",
            "cs": "Je doma?",
            "pron": "iz ší et houm"
          },
          {
            "id": "bt3-3",
            "en": "Where is the station?",
            "cs": "Kde je nádraží?",
            "pron": "weə iz dhe STEJšn"
          },
          {
            "id": "bt3-4",
            "en": "Are they from London?",
            "cs": "Jsou z Londýna?",
            "pron": "á dhej from LAndn"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "bt4",
        "title": "Zápor: isn't, aren't, I am not",
        "text": "Zápor uděláš tak, že za sloveso být dáš not: is not, are not, am not. V mluvené řeči se zkracuje: is not = isn't, are not = aren't. U I zkrácený tvar amn't neexistuje, říkáš I am not (zkráceně I'm not). Žádné do: I don't am ani she doesn't is se neříká.",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "she"
          },
          {
            "id": "b1",
            "type": "byt",
            "text": "is"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "at home"
          },
          {
            "id": "b2",
            "type": "byt",
            "text": "isn't"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "they"
          },
          {
            "id": "b3",
            "type": "byt",
            "text": "are"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "here"
          },
          {
            "id": "b4",
            "type": "byt",
            "text": "aren't"
          },
          {
            "id": "s3",
            "type": "podmet",
            "text": "I"
          },
          {
            "id": "b5",
            "type": "byt",
            "text": "am"
          },
          {
            "id": "z3",
            "type": "zbytek",
            "text": "hungry"
          },
          {
            "id": "b6",
            "type": "byt",
            "text": "am not"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "b1",
              "z1"
            ],
            "text": "She is at home = je doma."
          },
          {
            "show": [
              "s1",
              "b2",
              "z1"
            ],
            "text": "Zápor: místo is řekneš isn't (= is not): she isn't at home = není doma."
          },
          {
            "show": [
              "s2",
              "b3",
              "z2"
            ],
            "text": "They are here = jsou tady."
          },
          {
            "show": [
              "s2",
              "b4",
              "z2"
            ],
            "text": "Zápor: místo are řekneš aren't (= are not): they aren't here = nejsou tady."
          },
          {
            "show": [
              "s3",
              "b5",
              "z3"
            ],
            "text": "I am hungry = mám hlad. Hlad se anglicky říká se slovesem být."
          },
          {
            "show": [
              "s3",
              "b6",
              "z3"
            ],
            "text": "Zápor u I: I am not hungry = nemám hlad. Tvar amn't neexistuje a I don't am je chyba."
          }
        ],
        "sentences": [
          {
            "id": "bt4-1",
            "en": "She isn't at home.",
            "cs": "Není doma.",
            "pron": "ší IZnt et houm"
          },
          {
            "id": "bt4-2",
            "en": "They aren't here today.",
            "cs": "Dnes tu nejsou.",
            "pron": "dhej ánt hie teDEJ"
          },
          {
            "id": "bt4-3",
            "en": "I am not hungry.",
            "cs": "Nemám hlad.",
            "pron": "aj em not HANgri"
          },
          {
            "id": "bt4-4",
            "en": "My brother isn't a doctor.",
            "cs": "Můj bratr není lékař.",
            "pron": "maj BRAdhe IZnt e DOKte"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "bt5",
        "title": "There is / there are",
        "text": "Když říkáš, že něco někde je nebo existuje, začneš větou there is nebo there are. Česky začínáš místem (Na stole je kniha), anglicky začneš there: There is a book on the table. Rozhoduje, co následuje: jedna věc → there is, víc věcí → there are. Když už víš, o kterou věc jde, řekneš normálně the book is on the table (ta kniha je na stole).",
        "blocks": [
          {
            "id": "t1",
            "type": "podmet",
            "text": "there"
          },
          {
            "id": "b1",
            "type": "byt",
            "text": "is"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "a book on the table"
          },
          {
            "id": "b2",
            "type": "byt",
            "text": "are"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "two books on the table"
          },
          {
            "id": "s1",
            "type": "podmet",
            "text": "the book"
          },
          {
            "id": "z3",
            "type": "zbytek",
            "text": "on the table"
          }
        ],
        "steps": [
          {
            "show": [
              "t1",
              "b1",
              "z1"
            ],
            "text": "There is a book on the table = na stole je kniha. Jedna věc (a book), proto there is."
          },
          {
            "show": [
              "t1",
              "b2",
              "z2"
            ],
            "text": "There are two books on the table = na stole jsou dvě knihy. Víc věcí, proto there are."
          },
          {
            "show": [
              "s1",
              "b1",
              "z3"
            ],
            "text": "The book is on the table = ta kniha je na stole. O knize už víme, proto bez there."
          }
        ],
        "sentences": [
          {
            "id": "bt5-1",
            "en": "There is a book on the table.",
            "cs": "Na stole je kniha.",
            "pron": "dheə iz e buk on dhe TEjbl"
          },
          {
            "id": "bt5-2",
            "en": "There are two chairs in the kitchen.",
            "cs": "V kuchyni jsou dvě židle.",
            "pron": "dheə á tu čeəz in dhe KIčin"
          },
          {
            "id": "bt5-3",
            "en": "The book is on the table.",
            "cs": "Ta kniha je na stole.",
            "pron": "dhe buk iz on dhe TEjbl"
          },
          {
            "id": "bt5-4",
            "en": "There are some apples in the fridge.",
            "cs": "V lednici jsou nějaká jablka.",
            "pron": "dheə á sam EPlz in dhe fridž"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "bt6",
        "title": "There is / are: otázka a zápor",
        "text": "Otázka a zápor fungují stejně jako u ostatních vět se slovesem být. Otázka: sloveso is a slovo there si prohodí místa, is there a bank near here? (je tady blízko banka?). Zápor: there isn't (= není tu), there aren't (= nejsou tu). V otázce a záporu s množným číslem se obvykle přidává any: are there any shops? There aren't any shops (nejsou tu žádné obchody).",
        "blocks": [
          {
            "id": "t1",
            "type": "podmet",
            "text": "there"
          },
          {
            "id": "b1",
            "type": "byt",
            "text": "is"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "a bank near here"
          },
          {
            "id": "b2",
            "type": "byt",
            "text": "isn't"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "a bank"
          },
          {
            "id": "b3",
            "type": "byt",
            "text": "are"
          },
          {
            "id": "z3",
            "type": "zbytek",
            "text": "any shops"
          },
          {
            "id": "b4",
            "type": "byt",
            "text": "aren't"
          }
        ],
        "steps": [
          {
            "show": [
              "t1",
              "b1",
              "z1"
            ],
            "text": "There is a bank near here = je tady blízko banka."
          },
          {
            "show": [
              "b1",
              "t1",
              "z1"
            ],
            "text": "Otázka: sloveso is a slovo there si prohodí místa: is there a bank near here?"
          },
          {
            "show": [
              "t1",
              "b2",
              "z2"
            ],
            "text": "Zápor: there isn't a bank = žádná banka tu není."
          },
          {
            "show": [
              "b3",
              "t1",
              "z3"
            ],
            "text": "Otázka v množném čísle: are there any shops? = jsou tu nějaké obchody?"
          },
          {
            "show": [
              "t1",
              "b4",
              "z3"
            ],
            "text": "Zápor v množném čísle: there aren't any shops = nejsou tu žádné obchody."
          }
        ],
        "sentences": [
          {
            "id": "bt6-1",
            "en": "Is there a bank near here?",
            "cs": "Je tady blízko banka?",
            "pron": "iz dheə e benk nie hie"
          },
          {
            "id": "bt6-2",
            "en": "There isn't a bank in this village.",
            "cs": "V této vesnici není banka.",
            "pron": "dheə IZnt e benk in dhis VIlidž"
          },
          {
            "id": "bt6-3",
            "en": "Are there any shops in this street?",
            "cs": "Jsou v této ulici nějaké obchody?",
            "pron": "á dheə Eni šops in dhis strít"
          },
          {
            "id": "bt6-4",
            "en": "There aren't any chairs in the room.",
            "cs": "V místnosti nejsou žádné židle.",
            "pron": "dheə ánt Eni čeəz in dhe rúm"
          }
        ],
        "renderer": "sentence"
      },
      {
        "id": "bt7",
        "title": "Nejčastější chyby Čechů",
        "text": "Čtyři chyby, které Češi dělají nejčastěji: I student (chybí am), Do you tired? (do se sloveso být nepoužívá), Is hot (chybí podmět it) a There is two chairs (za there is je víc věcí, správně there are). Platí: podmět i sloveso být jsou ve větě vždycky a být si otázku i zápor dělá samo.",
        "blocks": [
          {
            "id": "s1",
            "type": "podmet",
            "text": "I"
          },
          {
            "id": "z1",
            "type": "zbytek",
            "text": "student"
          },
          {
            "id": "b1",
            "type": "byt",
            "text": "am"
          },
          {
            "id": "z2",
            "type": "zbytek",
            "text": "a student"
          },
          {
            "id": "x1",
            "type": "pomocne",
            "text": "do"
          },
          {
            "id": "s2",
            "type": "podmet",
            "text": "you"
          },
          {
            "id": "z3",
            "type": "zbytek",
            "text": "tired"
          },
          {
            "id": "b2",
            "type": "byt",
            "text": "are"
          },
          {
            "id": "b3",
            "type": "byt",
            "text": "is"
          },
          {
            "id": "z4",
            "type": "zbytek",
            "text": "hot"
          },
          {
            "id": "s3",
            "type": "podmet",
            "text": "it"
          },
          {
            "id": "t1",
            "type": "podmet",
            "text": "there"
          },
          {
            "id": "z5",
            "type": "zbytek",
            "text": "two chairs"
          }
        ],
        "steps": [
          {
            "show": [
              "s1",
              "z1"
            ],
            "text": "Chyba: I student. Chybí sloveso být."
          },
          {
            "show": [
              "s1",
              "b1",
              "z2"
            ],
            "text": "Správně: I am a student. Am se nevynechává a před povolání patří a."
          },
          {
            "show": [
              "x1",
              "s2",
              "z3"
            ],
            "text": "Chyba: do you tired? Do se slovesem být nepoužíváš."
          },
          {
            "show": [
              "b2",
              "s2",
              "z3"
            ],
            "text": "Správně: are you tired? Otázku uděláš přehozením, are jde dopředu."
          },
          {
            "show": [
              "b3",
              "z4"
            ],
            "text": "Chyba: is hot. Chybí podmět."
          },
          {
            "show": [
              "s3",
              "b3",
              "z4"
            ],
            "text": "Správně: it is hot. Podmět it musí být i tam, kde česky žádný není."
          },
          {
            "show": [
              "t1",
              "b3",
              "z5"
            ],
            "text": "Chyba: there is two chairs. Židle jsou dvě, to je množné číslo."
          },
          {
            "show": [
              "t1",
              "b2",
              "z5"
            ],
            "text": "Správně: there are two chairs. Víc věcí, proto are."
          }
        ],
        "sentences": [
          {
            "id": "bt7-1",
            "en": "I am a teacher.",
            "cs": "Jsem učitel.",
            "pron": "aj em e TÍče"
          },
          {
            "id": "bt7-2",
            "en": "Are you cold?",
            "cs": "Je ti zima?",
            "pron": "á jú kould"
          },
          {
            "id": "bt7-3",
            "en": "It is late.",
            "cs": "Je pozdě.",
            "pron": "it iz lejt"
          },
          {
            "id": "bt7-4",
            "en": "There are two cats in the garden.",
            "cs": "Na zahradě jsou dvě kočky.",
            "pron": "dheə á tu kets in dhe GÁdn"
          }
        ],
        "renderer": "sentence"
      }
    ],
    "quiz": [
      {
        "id": "btq1",
        "en": "I ___ hungry, so I want a sandwich.",
        "cs": "Mám hlad, takže chci sendvič.",
        "answer": "am",
        "why": "Podmět je I, proto am. Hlad se anglicky říká se slovesem být: I am hungry, ne I have hunger.",
        "pron": "aj em HANgri sou aj wont e SENwidž",
        "full": "I am hungry, so I want a sandwich."
      },
      {
        "id": "btq2",
        "en": "I ___ twelve years old today, so we have a party.",
        "cs": "Dnes je mi dvanáct let, takže máme oslavu.",
        "answer": "am",
        "why": "Podmět je I, proto am. Věk se anglicky říká se slovesem být: I am twelve, ne I have twelve years.",
        "pron": "aj em twelv jiez ould teDEJ sou wí hev e PÁti",
        "full": "I am twelve years old today, so we have a party."
      },
      {
        "id": "btq3",
        "en": "I ___ from the Czech Republic, so I speak Czech.",
        "cs": "Jsem z České republiky, takže mluvím česky.",
        "answer": "am",
        "why": "Podmět je I a k I patří vždycky am.",
        "pron": "aj em from dhe ček riPAblik sou aj spík ček",
        "full": "I am from the Czech Republic, so I speak Czech."
      },
      {
        "id": "btq4",
        "en": "My mother ___ a teacher, so she works at a school.",
        "cs": "Moje máma je učitelka, takže pracuje ve škole.",
        "answer": "is",
        "why": "My mother = she, jedna osoba, proto is. Pracuje ve škole, takže učitelka opravdu je.",
        "pron": "maj MAdhe iz e TÍče sou ší wéks et e skúl",
        "full": "My mother is a teacher, so she works at a school."
      },
      {
        "id": "btq5",
        "en": "It ___ very cold today, so I need a warm coat.",
        "cs": "Dnes je velká zima, takže potřebuju teplý kabát.",
        "answer": "is",
        "why": "Podmět je it, proto is. Teplý kabát potřebuju, protože zima opravdu je.",
        "pron": "it iz VEri kould teDEJ sou aj níd e wóm kout",
        "full": "It is very cold today, so I need a warm coat."
      },
      {
        "id": "btq6",
        "en": "Tom ___ ill today, so he stays in bed.",
        "cs": "Tom je dnes nemocný, takže zůstává v posteli.",
        "answer": "is",
        "why": "Tom = he, jméno jednoho člověka, proto is. V posteli zůstává, protože nemocný opravdu je.",
        "pron": "tom iz il teDEJ sou hí stejz in bed",
        "full": "Tom is ill today, so he stays in bed."
      },
      {
        "id": "btq7",
        "en": "There ___ a cat in the garden, so the dog barks.",
        "cs": "Na zahradě je kočka, takže pes štěká.",
        "answer": "is",
        "why": "There + jedna věc (a cat), proto is. Pes štěká, protože kočka tam opravdu je.",
        "pron": "dheə iz e ket in dhe GÁdn sou dhe dog báks",
        "full": "There is a cat in the garden, so the dog barks."
      },
      {
        "id": "btq8",
        "en": "We ___ very happy, because we have a new dog.",
        "cs": "Máme velkou radost, protože máme nového psa.",
        "answer": "are",
        "why": "Podmět je we, proto are. Nový pes je důvod k radosti, takže věta je kladná.",
        "pron": "wí á VEri HEpi biKOZ wí hev e njú dog",
        "full": "We are very happy, because we have a new dog."
      },
      {
        "id": "btq9",
        "en": "You ___ very kind, so everyone likes you.",
        "cs": "Jsi moc hodný, takže tě má každý rád.",
        "answer": "are",
        "why": "Podmět je you, proto are. K you patří are, i když mluvíš jen s jedním člověkem.",
        "pron": "jú á VEri kajnd sou EVriwan lajks jú",
        "full": "You are very kind, so everyone likes you."
      },
      {
        "id": "btq10",
        "en": "My parents ___ on holiday, so I look after their cat.",
        "cs": "Rodiče jsou na dovolené, takže se starám o jejich kočku.",
        "answer": "are",
        "why": "My parents = they, víc lidí, proto are. O kočku se starám, protože rodiče opravdu pryč jsou.",
        "pron": "maj PEerents á on HOlidej sou aj luk ÁFte dheə ket",
        "full": "My parents are on holiday, so I look after their cat."
      },
      {
        "id": "btq11",
        "en": "There ___ three chairs in the room, so we can all sit down.",
        "cs": "V pokoji jsou tři židle, takže si můžeme všichni sednout.",
        "answer": "are",
        "why": "There + víc věcí (three chairs), proto are.",
        "pron": "dheə á thrí čeəz in dhe rúm sou wí ken ól sit daun",
        "full": "There are three chairs in the room, so we can all sit down."
      },
      {
        "id": "btq12",
        "en": "She ___ at home, so nobody answers the phone.",
        "cs": "Není doma, takže nikdo nebere telefon.",
        "answer": "isn't",
        "why": "Podmět je she, proto is. Nikdo telefon nebere, takže doma není: isn't.",
        "pron": "ší IZnt et houm sou NOUbedi ÁNsez dhe foun",
        "full": "She isn't at home, so nobody answers the phone."
      },
      {
        "id": "btq13",
        "en": "The shop ___ open on Sundays, so we buy bread on Saturdays.",
        "cs": "Obchod má v neděli zavřeno, takže chleba kupujeme v sobotu.",
        "answer": "isn't",
        "why": "The shop = it, jedna věc, proto is. Chleba kupujeme v sobotu, protože v neděli otevřeno není: isn't.",
        "pron": "dhe šop IZnt OUpn on SANdejz sou wí baj bred on SEtedejz",
        "full": "The shop isn't open on Sundays, so we buy bread on Saturdays."
      },
      {
        "id": "btq14",
        "en": "Anna ___ at school today, because she has a cold.",
        "cs": "Anna dnes není ve škole, protože je nachlazená.",
        "answer": "isn't",
        "why": "Anna = she, jméno jednoho člověka, proto is. Je nachlazená, takže ve škole není: isn't.",
        "pron": "ENe IZnt et skúl teDEJ biKOZ ší hez e kould",
        "full": "Anna isn't at school today, because she has a cold."
      },
      {
        "id": "btq15",
        "en": "We ___ hungry, because we had a big lunch.",
        "cs": "Nemáme hlad, protože jsme měli velký oběd.",
        "answer": "aren't",
        "why": "Podmět je we, proto are. Po velkém obědě hlad nemáme: aren't.",
        "pron": "wí ánt HANgri biKOZ wí hed e big lanč",
        "full": "We aren't hungry, because we had a big lunch."
      },
      {
        "id": "btq16",
        "en": "You ___ late, so you can relax.",
        "cs": "Nemáš zpoždění, takže si můžeš oddechnout.",
        "answer": "aren't",
        "why": "Podmět je you, proto are. Oddechnout si můžeš, protože zpoždění nemáš: aren't.",
        "pron": "jú ánt lejt sou jú ken riLEKS",
        "full": "You aren't late, so you can relax."
      },
      {
        "id": "btq17",
        "en": "My keys ___ in my bag, so I can't open the door.",
        "cs": "Klíče nejsou v tašce, takže nemůžu odemknout dveře.",
        "answer": "aren't",
        "why": "My keys = they, víc věcí, proto are. Dveře neodemknu, protože klíče v tašce nejsou: aren't.",
        "pron": "maj kíz ánt in maj beg sou aj kánt OUpn dhe dó",
        "full": "My keys aren't in my bag, so I can't open the door."
      },
      {
        "id": "btq18",
        "en": "There ___ many people in the shop, so we can pay quickly.",
        "cs": "V obchodě není moc lidí, takže můžeme rychle zaplatit.",
        "answer": "aren't",
        "why": "There + víc lidí (many people), proto are. Zaplatíme rychle, protože lidí tam moc není: aren't.",
        "pron": "dheə ánt MEni PÍpl in dhe šop sou wí ken pej KWIkli",
        "full": "There aren't many people in the shop, so we can pay quickly."
      }
    ]
  },
  "quantity": {
    "scenes": [
      {
        "id": "mn1",
        "title": "Spočítat × nespočítat",
        "text": "Angličtina rozlišuje věci, které jdou spočítat (jedno jablko, dvě jablka), a věci, které spočítat nejdou (mléko, voda, peníze). Nespočitatelné slovo nemá množné číslo a nedává se před něj a ani číslo. Na tom pak záleží, které slovo pro množství vybereš.",
        "elements": [
          {
            "id": "j1",
            "type": "kusy",
            "label": "jablko",
            "relation": null,
            "amountKind": "pocet",
            "amount": 1
          },
          {
            "id": "j3",
            "type": "kusy",
            "label": "jablka",
            "relation": null,
            "amountKind": "pocet",
            "amount": 3
          },
          {
            "id": "m",
            "type": "nadoba",
            "label": "mléko",
            "relation": null,
            "amountKind": "hladina",
            "amount": 60
          }
        ],
        "steps": [
          {
            "show": [
              "j1"
            ],
            "text": "Jedno jablko: an apple. Jde spočítat, proto před ním stojí an."
          },
          {
            "show": [
              "j1",
              "j3"
            ],
            "text": "Tři jablka: three apples. Množné číslo dostane na konci s."
          },
          {
            "show": [
              "j1",
              "j3",
              "m"
            ],
            "text": "Mléko: milk. Na kusy ho nespočítáš, proto ne a milk ani two milks."
          }
        ],
        "sentences": [
          {
            "id": "mn1-1",
            "en": "I have an apple.",
            "cs": "Mám jablko.",
            "pron": "aj hev en EPl"
          },
          {
            "id": "mn1-2",
            "en": "There are three apples.",
            "cs": "Jsou tu tři jablka.",
            "pron": "dheə á thrí EPlz"
          },
          {
            "id": "mn1-3",
            "en": "I drink milk.",
            "cs": "Piju mléko.",
            "pron": "aj drink milk"
          }
        ],
        "renderer": "quantity"
      },
      {
        "id": "mn2",
        "title": "some v kladné větě",
        "text": "Some znamená „nějaké, trochu, pár“. Patří do kladné věty a jde s oběma druhy slov: some apples i some milk. Česky ho často ani neříkáš.",
        "elements": [
          {
            "id": "j",
            "type": "kusy",
            "label": "jablka",
            "relation": null,
            "amountKind": "pocet",
            "amount": 4
          },
          {
            "id": "m",
            "type": "nadoba",
            "label": "mléko",
            "relation": null,
            "amountKind": "hladina",
            "amount": 50
          }
        ],
        "steps": [
          {
            "show": [
              "j"
            ],
            "text": "Some apples: nějaká jablka. Kolik přesně, to neříkáme."
          },
          {
            "show": [
              "j",
              "m"
            ],
            "text": "Some milk: trochu mléka. Slovo milk zůstává v jednotném čísle."
          }
        ],
        "sentences": [
          {
            "id": "mn2-1",
            "en": "We have some apples.",
            "cs": "Máme nějaká jablka.",
            "pron": "wí hev sam EPlz"
          },
          {
            "id": "mn2-2",
            "en": "There is some milk in the fridge.",
            "cs": "V lednici je trochu mléka.",
            "pron": "dheə iz sam milk in dhe fridž"
          }
        ],
        "renderer": "quantity"
      },
      {
        "id": "mn3",
        "title": "any v záporu",
        "text": "V záporné větě se some mění na any. Any tu znamená „žádný“: we have not got any apples. Zase funguje s oběma druhy slov.",
        "elements": [
          {
            "id": "j",
            "type": "kusy",
            "label": "jablka",
            "relation": null,
            "amountKind": "pocet",
            "amount": 0
          },
          {
            "id": "m",
            "type": "nadoba",
            "label": "mléko",
            "relation": null,
            "amountKind": "hladina",
            "amount": 0
          }
        ],
        "steps": [
          {
            "show": [
              "j"
            ],
            "text": "Prázdný talíř: There aren't any apples. Nejsou tu žádná jablka."
          },
          {
            "show": [
              "j",
              "m"
            ],
            "text": "Prázdná sklenice: There isn't any milk. Není tu žádné mléko."
          }
        ],
        "sentences": [
          {
            "id": "mn3-1",
            "en": "We haven't got any apples.",
            "cs": "Nemáme žádná jablka.",
            "pron": "wí HEvnt got Eni EPlz"
          },
          {
            "id": "mn3-2",
            "en": "There isn't any milk.",
            "cs": "Není tu žádné mléko.",
            "pron": "dheə IZnt Eni milk"
          }
        ],
        "renderer": "quantity"
      },
      {
        "id": "mn4",
        "title": "any v otázce",
        "text": "Když se ptáš, jestli něco je, použiješ any. Výjimka: když něco nabízíš nebo o něco prosíš, zůstává some (Would you like some tea?).",
        "elements": [
          {
            "id": "j",
            "type": "kusy",
            "label": "jablka",
            "relation": null,
            "amountKind": "pocet",
            "amount": 0,
            "unknown": true
          },
          {
            "id": "m",
            "type": "nadoba",
            "label": "mléko",
            "relation": null,
            "amountKind": "hladina",
            "amount": 0,
            "unknown": true
          }
        ],
        "steps": [
          {
            "show": [
              "j"
            ],
            "text": "Are there any apples? Jsou tu nějaká jablka? Nevím, proto any."
          },
          {
            "show": [
              "j",
              "m"
            ],
            "text": "Is there any milk? Je tu nějaké mléko?"
          }
        ],
        "sentences": [
          {
            "id": "mn4-1",
            "en": "Are there any apples?",
            "cs": "Jsou tu nějaká jablka?",
            "pron": "á dheə Eni EPlz"
          },
          {
            "id": "mn4-2",
            "en": "Is there any milk?",
            "cs": "Je tu nějaké mléko?",
            "pron": "iz dheə Eni milk"
          },
          {
            "id": "mn4-3",
            "en": "Would you like some tea?",
            "cs": "Dáš si čaj?",
            "pron": "wud jú lajk sam tí"
          }
        ],
        "renderer": "quantity"
      },
      {
        "id": "mn5",
        "title": "many: hodně kusů",
        "text": "Many znamená „mnoho“ u věcí, které jdou spočítat: many apples, many friends. Nejčastěji ho uslyšíš v záporu a v otázce.",
        "elements": [
          {
            "id": "j",
            "type": "kusy",
            "label": "jablka",
            "relation": null,
            "amountKind": "pocet",
            "amount": 12
          },
          {
            "id": "v",
            "type": "vejce",
            "label": "vejce",
            "relation": null,
            "amountKind": "pocet",
            "amount": 11
          }
        ],
        "steps": [
          {
            "show": [
              "j"
            ],
            "text": "Many apples: hodně jablek. Dají se spočítat, proto many."
          },
          {
            "show": [
              "j",
              "v"
            ],
            "text": "Many eggs: hodně vajec. Po many je vždy množné číslo."
          }
        ],
        "sentences": [
          {
            "id": "mn5-1",
            "en": "Are there many apples?",
            "cs": "Je tam hodně jablek?",
            "pron": "á dheə MEni EPlz"
          },
          {
            "id": "mn5-2",
            "en": "I haven't got many eggs.",
            "cs": "Nemám moc vajec.",
            "pron": "aj HEvnt got MEni egz"
          }
        ],
        "renderer": "quantity"
      },
      {
        "id": "mn6",
        "title": "much: hodně toho, co spočítat nejde",
        "text": "Much znamená „mnoho“ u toho, co spočítat nejde: much milk, much money. Používá se hlavně v záporu a v otázce.",
        "elements": [
          {
            "id": "m",
            "type": "nadoba",
            "label": "mléko",
            "relation": null,
            "amountKind": "hladina",
            "amount": 95
          },
          {
            "id": "w",
            "type": "nadoba",
            "label": "voda",
            "relation": null,
            "amountKind": "hladina",
            "amount": 90
          }
        ],
        "steps": [
          {
            "show": [
              "m"
            ],
            "text": "Much milk: hodně mléka. Nespočítáš ho, proto much."
          },
          {
            "show": [
              "m",
              "w"
            ],
            "text": "Much water: hodně vody. Slovo po much nemá množné číslo."
          }
        ],
        "sentences": [
          {
            "id": "mn6-1",
            "en": "Is there much milk?",
            "cs": "Je tam hodně mléka?",
            "pron": "iz dheə mač milk"
          },
          {
            "id": "mn6-2",
            "en": "We haven't got much water.",
            "cs": "Nemáme moc vody.",
            "pron": "wí HEvnt got mač WÓte"
          }
        ],
        "renderer": "quantity"
      },
      {
        "id": "mn7",
        "title": "a lot of, How much, How many",
        "text": "V kladné větě se pro „hodně“ nejčastěji říká a lot of, a to u obou druhů slov. Na množství se ptáš How many u spočitatelných a How much u nespočitatelných.",
        "elements": [
          {
            "id": "j",
            "type": "kusy",
            "label": "jablka",
            "relation": null,
            "amountKind": "pocet",
            "amount": 12
          },
          {
            "id": "m",
            "type": "nadoba",
            "label": "mléko",
            "relation": null,
            "amountKind": "hladina",
            "amount": 95
          }
        ],
        "steps": [
          {
            "show": [
              "j"
            ],
            "text": "A lot of apples: spousta jablek. Ptáš se: How many apples?"
          },
          {
            "show": [
              "j",
              "m"
            ],
            "text": "A lot of milk: spousta mléka. Ptáš se: How much milk?"
          }
        ],
        "sentences": [
          {
            "id": "mn7-1",
            "en": "She has a lot of friends.",
            "cs": "Má spoustu přátel.",
            "pron": "ší hez e LOT ov frendz"
          },
          {
            "id": "mn7-2",
            "en": "How many apples do you want?",
            "cs": "Kolik jablek chceš?",
            "pron": "hau MEni EPlz dú jú wont"
          },
          {
            "id": "mn7-3",
            "en": "How much milk do you want?",
            "cs": "Kolik mléka chceš?",
            "pron": "hau mač milk dú jú wont"
          }
        ],
        "renderer": "quantity"
      }
    ],
    "quiz": [
      {
        "id": "mnq1",
        "en": "I have got ___ friends in London.",
        "cs": "Mám pár přátel v Londýně.",
        "answer": "some",
        "why": "Kladná věta: some.",
        "pron": "aj hev got sam frendz in LAndn",
        "full": "I have got some friends in London."
      },
      {
        "id": "mnq2",
        "en": "There is ___ bread on the table.",
        "cs": "Na stole je trochu chleba.",
        "answer": "some",
        "why": "Kladná věta: some.",
        "pron": "dheə iz sam bred on dhe TEJbl",
        "full": "There is some bread on the table."
      },
      {
        "id": "mnq3",
        "en": "We need ___ eggs for the cake.",
        "cs": "Na dort potřebujeme pár vajec.",
        "answer": "some",
        "why": "Kladná věta: some.",
        "pron": "wí níd sam egz fó dhe kejk",
        "full": "We need some eggs for the cake."
      },
      {
        "id": "mnq4",
        "en": "She wants ___ water.",
        "cs": "Chce trochu vody.",
        "answer": "some",
        "why": "Kladná věta: some.",
        "pron": "ší wonts sam WÓte",
        "full": "She wants some water."
      },
      {
        "id": "mnq5",
        "en": "They bought ___ new chairs.",
        "cs": "Koupili nějaké nové židle.",
        "answer": "some",
        "why": "Kladná věta: some.",
        "pron": "dhej bót sam njú čeəz",
        "full": "They bought some new chairs."
      },
      {
        "id": "mnq6",
        "en": "I haven't got ___ money.",
        "cs": "Nemám žádné peníze.",
        "answer": "any",
        "why": "Zápor: any.",
        "pron": "aj HEvnt got Eni MAni",
        "full": "I haven't got any money."
      },
      {
        "id": "mnq7",
        "en": "There aren't ___ shops near here.",
        "cs": "Poblíž nejsou žádné obchody.",
        "answer": "any",
        "why": "Zápor: any.",
        "pron": "dheə ánt Eni šops nie hie",
        "full": "There aren't any shops near here."
      },
      {
        "id": "mnq8",
        "en": "Have you got ___ brothers?",
        "cs": "Máš nějaké bratry?",
        "answer": "any",
        "why": "Zjišťovací otázka: any.",
        "pron": "hev jú got Eni BRAdhez",
        "full": "Have you got any brothers?"
      },
      {
        "id": "mnq9",
        "en": "There isn't ___ sugar in this tea.",
        "cs": "V tom čaji není žádný cukr.",
        "answer": "any",
        "why": "Zápor: any.",
        "pron": "dheə IZnt Eni ŠUge in dhis tí",
        "full": "There isn't any sugar in this tea."
      },
      {
        "id": "mnq10",
        "en": "He doesn't eat ___ meat.",
        "cs": "Nejí žádné maso.",
        "answer": "any",
        "why": "Zápor: any.",
        "pron": "hí DAznt ít Eni mít",
        "full": "He doesn't eat any meat."
      },
      {
        "id": "mnq11",
        "en": "We haven't got ___ time.",
        "cs": "Nemáme moc času.",
        "answer": "much",
        "why": "Time (čas) nespočítáš: much.",
        "pron": "wí HEvnt got mač tajm",
        "full": "We haven't got much time."
      },
      {
        "id": "mnq12",
        "en": "How ___ money do you need?",
        "cs": "Kolik peněz potřebuješ?",
        "answer": "much",
        "why": "Money se nepočítá na kusy: how much.",
        "pron": "hau mač MAni dú jú níd",
        "full": "How much money do you need?"
      },
      {
        "id": "mnq13",
        "en": "Do you drink ___ coffee?",
        "cs": "Piješ hodně kávy?",
        "answer": "much",
        "why": "Coffee nespočítáš: much.",
        "pron": "dú jú drink mač KOfi",
        "full": "Do you drink much coffee?"
      },
      {
        "id": "mnq14",
        "en": "I don't do ___ homework at weekends.",
        "cs": "O víkendech nedělám moc úkolů.",
        "answer": "much",
        "why": "Homework je nespočitatelné slovo: much.",
        "pron": "aj dount dú mač HOUMwék et wíkENDz",
        "full": "I don't do much homework at weekends."
      },
      {
        "id": "mnq15",
        "en": "There aren't ___ people in the park.",
        "cs": "V parku není moc lidí.",
        "answer": "many",
        "why": "People se dají spočítat: many.",
        "pron": "dheə ánt MEni PÍpl in dhe pák",
        "full": "There aren't many people in the park."
      },
      {
        "id": "mnq16",
        "en": "How ___ books have you got?",
        "cs": "Kolik máš knih?",
        "answer": "many",
        "why": "Books se dají spočítat: how many.",
        "pron": "hau MEni buks hev jú got",
        "full": "How many books have you got?"
      },
      {
        "id": "mnq17",
        "en": "Do you know ___ English songs?",
        "cs": "Znáš hodně anglických písniček?",
        "answer": "many",
        "why": "Songs je množné číslo: many.",
        "pron": "dú jú nou MEni INgliš songz",
        "full": "Do you know many English songs?"
      },
      {
        "id": "mnq18",
        "en": "He hasn't got ___ friends here.",
        "cs": "Nemá tu moc přátel.",
        "answer": "many",
        "why": "Friends se dají spočítat: many.",
        "pron": "hí HEznt got MEni frendz hie",
        "full": "He hasn't got many friends here."
      }
    ]
  }
};
