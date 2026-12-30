// Výchozí obsah webu Kontejnery Coufal (cms/seed/seed.mjs ho nahraje do prázdného Directusu). Po prvním
// nahrání se obsah mění už jen v administraci; tento soubor se pak nepoužije.
// "@klíč" = soubor cms/seed/images/<klíč>.(jpg|svg|mp4), seed ho nahraje a nahradí ID souboru.
// "#locations:<název>" / "#pages:<adresa>" = ID už vytvořené provozovny / stránky (vazba M2O).
// Kolekce se vytváří v pořadí tohoto souboru – odkazovaná kolekce musí být výš.
//
// Ceny jsou z dosavadního webu klienta (kontejnery-coufal.webnode.cz). Firma není plátce DPH (ARES).

const HQ = "#locations:Provozovna Včelákov";
const PHONE = "+420 732 704 984";
const EMAIL = "coufaljarda@centrum.cz";

const LEGAL_TEXT =
  "Jaroslav Coufal, Včelákov 131, 539 57 Včelákov · IČO: 21433887 · Nejsme plátci DPH · " +
  "Fyzická osoba podnikající podle živnostenského zákona, zapsaná v živnostenském rejstříku.";

// Blok stránky: { collection: "block_…", item: { pole bloku } }
const block = (collection, item) => ({ collection, item });

const FORM_TEXT = "Napište, co potřebujete, kam a na kdy. Ozveme se a domluvíme cenu i termín.";

export const singletons = {
  site_settings: {
    site_name: "Kontejnery Coufal",
    tagline: "Kontejnery · zemní práce · doprava",
    logo: "@logo",
    logo_inverted: "@logo-inverted",
    seo_description:
      "Pronájem kontejnerů, odvoz odpadu, zemní práce, dovoz sypkých materiálů a stěhování. " +
      "Jaroslav Coufal z Včelákova – Hlinecko, Skutečsko a Chrudimsko.",
    og_image: "@about-site",
    header_cta_label: "Objednat kontejner",
    header_cta_url: "/kontakt#formular",
    footer_text:
      "Kontejnery, odvoz odpadu, zemní práce a doprava pro rodinné domy, zahrady i stavby. " +
      "Jaroslav Coufal, Včelákov.",
    legal_text: LEGAL_TEXT,
    privacy_page: "#pages:/ochrana-osobnich-udaju",
    service_cta_label: "Poptat službu",
    service_highlights_title: "Co zahrnuje",
    service_other_eyebrow: null,
    service_other_title: "Další služby",
    service_form_eyebrow: null,
    service_form_title: "Poptejte službu",
    service_form_text: FORM_TEXT,
    service_form_location: HQ,
  },
};

export const collections = {
  locations: [
    {
      sort: 1,
      name: "Provozovna Včelákov",
      street: "Včelákov 131",
      city: "539 57 Včelákov",
      map_url: "https://mapy.cz/zakladni?q=Vcelakov%20131",
      phone: PHONE,
      email: EMAIL,
      opening_hours: [{ days: "Pondělí – sobota", hours: "po telefonické domluvě" }],
      note: "Kontejnery i techniku přivezeme k vám – na provozovnu není potřeba jezdit.",
      cta_title: "Potřebujete kontejner?",
      cta_text: "Napište, kam a na kdy ho chcete a co v něm pojede.",
      cta_label: "Napsat poptávku",
      cta_url: "/kontakt#formular",
    },
  ],

  services: [
    {
      sort: 1,
      status: "published",
      title: "Pronájem kontejnerů",
      slug: "kontejnery",
      icon: "roll-off-container",
      summary:
        "Kontejner přistavíme k domu, na zahradu nebo na stavbu a plný odvezeme. Přistavení 300 Kč, pronájem 100 Kč za den.",
      image: "@service-containers",
      intro:
        "Kontejner na suť, zeminu, zeleň nebo objemný odpad přivezeme, kam potřebujete, a odvezeme, až bude plný.",
      content: [
        "## Jak to funguje",
        "",
        "Zavoláte a řeknete, co budete vyhazovat a kam kontejner postavit. Domluvíme termín a velikost " +
          "kontejneru podle druhu a množství odpadu. Kontejner složíme, kam se domluvíme, a plný naložíme " +
          "a odvezeme k likvidaci.",
        "",
        "## Co do kontejneru patří",
        "",
        "- stavební suť – cihly, beton, omítky, obklady",
        "- zemina a kamení",
        "- zeleň ze zahrady – větve, tráva, listí",
        "- objemný odpad z vyklízení – nábytek, koberce",
        "",
        "## Co do něj nepatří",
        "",
        "Nebezpečný odpad: eternit, barvy a ředidla, oleje, pneumatiky a elektrospotřebiče. Ty patří do " +
          "sběrného dvora.",
      ].join("\n"),
      highlights: [
        { text: "Přistavení 300 Kč" },
        { text: "Pronájem 100 Kč za den" },
        { text: "Odvoz a likvidace odpadu" },
        { text: "Konečné ceny – nejsme plátci DPH" },
      ],
      seo_description:
        "Pronájem kontejnerů na suť, zeminu, zeleň a objemný odpad – Hlinecko, Skutečsko a Chrudimsko. " +
        "Přistavení 300 Kč, pronájem 100 Kč za den.",
    },
    {
      sort: 2,
      status: "published",
      title: "Odvoz a likvidace odpadu",
      slug: "odvoz-odpadu",
      icon: "container-truck",
      summary:
        "Odvezeme stavební suť, zeminu, zeleň i objemný odpad a předáme je do zařízení, které je smí převzít.",
      image: "@service-waste",
      intro: "Odpad z rekonstrukce, stavby nebo vyklízení odvezeme a předáme k využití nebo likvidaci.",
      content: [
        "## Co odvezeme",
        "",
        "Stavební suť, zeminu a kamení, zeleň ze zahrad a objemný odpad z vyklízení. Nebezpečný odpad – eternit, " +
          "chemikálie, oleje a pneumatiky – neodvážíme.",
        "",
        "## Kolik to stojí",
        "",
        "Likvidace začíná na 1 500 Kč. Cena záleží na druhu a množství odpadu – řekneme ji předem, jakmile víme, " +
          "co pojede.",
      ].join("\n"),
      highlights: [
        { text: "Suť, zemina, zeleň i objemný odpad" },
        { text: "Předání do zařízení, které odpad smí převzít" },
        { text: "Likvidace od 1 500 Kč" },
      ],
      seo_description: "Odvoz a likvidace stavební suti, zeminy, zeleně a objemného odpadu. Likvidace od 1 500 Kč.",
    },
    {
      sort: 3,
      status: "published",
      title: "Zemní práce",
      slug: "zemni-prace",
      icon: "excavator",
      summary:
        "Výkopy pro základy, přípojky a jímky, terénní úpravy. Bagrem 2 t nebo 4 t, kam se stroj nevejde, kopeme ručně.",
      image: "@service-earthworks",
      intro: "Malé bagry projedou i na zahradu nebo mezi domy. Výkopek rovnou naložíme a odvezeme.",
      content: [
        "## Co vykopeme",
        "",
        "- základy domů, garáží a plotů",
        "- přípojky vody, kanalizace a elektřiny",
        "- jímky, šachty a drenáže",
        "- terénní úpravy a srovnání pozemku",
        "",
        "## Ruční výkopy",
        "",
        "Tam, kde se bagr nevejde nebo kde v zemi vedou sítě, kopeme ručně.",
        "",
        "## Odvoz výkopku",
        "",
        "Zeminu naložíme na nákladní auto nebo do kontejneru a odvezeme. Nemusíte shánět dalšího dopravce.",
      ].join("\n"),
      highlights: [
        { text: "Bagry 2 t a 4 t" },
        { text: "Ruční výkopy od 500 Kč" },
        { text: "Strojní výkopy od 1 500 Kč" },
        { text: "Odvoz výkopku" },
      ],
      seo_description:
        "Zemní práce bagrem 2 t a 4 t i ručně: výkopy základů, přípojek a jímek, terénní úpravy, odvoz výkopku.",
    },
    {
      sort: 4,
      status: "published",
      title: "Sypké materiály a beton",
      slug: "sypke-materialy",
      icon: "mountain",
      summary: "Přivezeme písek, štěrk, kačírek, zeminu nebo beton na stavbu i na zahradu.",
      image: "@service-materials",
      intro: "Materiál na stavbu nebo zahradu přivezeme a složíme tam, kde ho budete potřebovat.",
      content: [
        "## Co přivezeme",
        "",
        "- písek a štěrk na stavbu",
        "- kačírek a drť na cesty a zahradu",
        "- zeminu na terénní úpravy",
        "- beton",
        "",
        "## Cena",
        "",
        "Dovoz začíná na 1 000 Kč. Cena záleží na vzdálenosti a množství materiálu – řekneme ji předem.",
      ].join("\n"),
      highlights: [{ text: "Písek, štěrk, kačírek, zemina" }, { text: "Dovoz betonu" }, { text: "Dovoz od 1 000 Kč" }],
      seo_description: "Dovoz písku, štěrku, kačírku, zeminy a betonu na stavbu i na zahradu. Od 1 000 Kč.",
    },
    {
      sort: 5,
      status: "published",
      title: "Stěhování a vyklízení",
      slug: "stehovani-a-vyklizeni",
      icon: "sofa",
      summary:
        "Přestěhujeme nábytek, převezeme materiál a vyklidíme dům, byt, půdu nebo sklep. Dodávkou do 3,5 t.",
      image: "@service-moving",
      intro: "Stěhování, převozy a vyklízení – s dodávkou, a když je odpadu víc, i s kontejnerem.",
      content: [
        "## Stěhování a převozy",
        "",
        "Nábytek, spotřebiče, krabice i stavební materiál převezeme dodávkou do 3,5 t. Doprava dodávkou " +
          "od 10 Kč za kilometr.",
        "",
        "## Vyklízení",
        "",
        "Vyklidíme dům, byt, půdu, sklep nebo garáž. Věci vyneseme, naložíme a odvezeme, odpad předáme " +
          "k likvidaci. Při větším vyklízení přistavíme kontejner.",
      ].join("\n"),
      highlights: [
        { text: "Dodávka do 3,5 t" },
        { text: "Stěhování od 2 000 Kč" },
        { text: "Vyklízení včetně odvozu odpadu" },
      ],
      seo_description: "Stěhování, převozy dodávkou do 3,5 t a vyklízení domů, bytů, půd a sklepů včetně odvozu odpadu.",
    },
    {
      sort: 6,
      status: "published",
      title: "Nákladní doprava",
      slug: "nakladni-doprava",
      icon: "truck",
      summary: "Převezeme stavební materiál, palety a další náklad nákladním autem po okolí i dál.",
      image: "@service-transport",
      intro: "Nákladní auto pro stavební materiál, palety a sypké materiály.",
      content: [
        "## Co převezeme",
        "",
        "Stavební materiál, palety s tvárnicemi nebo dlažbou, sypké materiály a další náklad. Jezdíme po okolí " +
          "i na delší vzdálenosti.",
        "",
        "## Cena",
        "",
        "Doprava nákladním vozem od 35 Kč za kilometr. Přesnou cenu řekneme podle trasy a nákladu.",
      ].join("\n"),
      highlights: [
        { text: "Nákladní auto nad 3,5 t" },
        { text: "Palety, materiál, sypké hmoty" },
        { text: "Od 35 Kč za kilometr" },
      ],
      seo_description: "Nákladní doprava stavebního materiálu, palet a sypkých hmot. Od 35 Kč za kilometr.",
    },
  ],

  pages: [
    {
      sort: 1,
      status: "published",
      title: "Úvod",
      permalink: "/",
      seo_title: "Kontejnery, odvoz odpadu a zemní práce – Včelákov a okolí",
      seo_description: null,
      blocks: [
        block("block_hero", {
          title: "Kontejner přivezeme, plný odvezeme",
          text:
            "Na suť, zeminu, větve i starý nábytek. Vykopeme také základy nebo přípojku. " +
            "Z Včelákova jezdíme po Hlinecku, Skutečsku a Chrudimsku.",
          image: "@hero-home",
          video: "@hero-home-video",
          size: "full",
          buttons: [
            { label: "Objednat kontejner", url: "/kontakt#formular", variant: "primary" },
            { label: "Ceník", url: "/cenik", variant: "outline" },
          ],
        }),
        block("block_stats", {
          eyebrow: null,
          title: "Kolik to stojí",
          text: "Ceny jsou konečné, nejsme plátci DPH. Přesnou cenu vaší zakázky řekneme vždy předem.",
          button_label: "Celý ceník",
          button_url: "/cenik",
          stats: [
            { value: "300 Kč", label: "přistavení kontejneru" },
            { value: "100 Kč", label: "pronájem kontejneru za den" },
            { value: "od 1 500 Kč", label: "likvidace odpadu podle druhu a množství" },
            { value: "od 35 Kč", label: "doprava nákladním autem za kilometr" },
          ],
        }),
        block("block_services", {
          eyebrow: null,
          title: "Co pro vás uděláme",
          text: null,
          background: "surface",
        }),
        block("block_tiles", {
          eyebrow: null,
          title: "Co do kontejneru patří",
          text:
            "Velikost kontejneru a cenu likvidace domluvíme podle toho, co v něm pojede. " +
            "Eternit, barvy, oleje a pneumatiky patří do sběrného dvora.",
          variant: "containers",
          background: "dark",
          tiles: [
            { sort: 1, title: "Stavební suť", text: "Cihly, beton, omítky a obklady z bourání a rekonstrukcí.", image: "@tile-rubble" },
            { sort: 2, title: "Zemina a kamení", text: "Výkopek ze základů, přípojek a terénních úprav.", image: "@tile-soil" },
            { sort: 3, title: "Zeleň ze zahrady", text: "Větve, tráva a listí z prořezu a úklidu zahrady.", image: "@tile-green" },
            {
              sort: 4,
              title: "Objemný odpad",
              text: "Starý nábytek, koberce a vybavení z vyklízení domů, půd a sklepů.",
              image: "@tile-bulky",
            },
          ],
        }),
        block("block_steps", {
          eyebrow: null,
          title: "Jak objednat kontejner",
          text: null,
          steps: [
            { title: "Zavoláte nebo napíšete", text: "Řeknete, co budete vyhazovat, kam kontejner přistavit a na jak dlouho." },
            { title: "Domluvíme termín", text: "Doporučíme velikost kontejneru a řekneme cenu dopravy i likvidace." },
            { title: "Přistavíme kontejner", text: "Složíme ho, kam se domluvíme: k domu, na zahradu nebo na stavbu." },
            { title: "Odvezeme odpad", text: "Plný kontejner naložíme a odpad předáme do zařízení, které ho smí převzít." },
          ],
        }),
        block("block_feature_band", {
          eyebrow: null,
          title: "Proč objednat u nás",
          text: "Jsme malá firma z Včelákova. Domluvíte se s člověkem, který pak přijede.",
          image: "@about-site",
          points: [
            { text: "Cenu znáte předem, ceník je na webu" },
            { text: "Kontejner postavíme, kam potřebujete, i na zahradu" },
            { text: "Kontejner i bagr máte od jednoho dodavatele" },
            { text: "Odpad předáme do zařízení, které ho smí převzít" },
          ],
        }),
        block("block_cta", {
          title: "Potřebujete kontejner?",
          text: "Zavolejte nebo napište, kam a na kdy ho chcete. Domluvíme velikost i odvoz.",
          button_label: "Napsat poptávku",
          button_url: "/kontakt#formular",
        }),
      ],
    },
    {
      sort: 2,
      status: "published",
      title: "Služby",
      permalink: "/sluzby",
      seo_title: null,
      seo_description:
        "Pronájem kontejnerů, odvoz odpadu, zemní práce, sypké materiály a beton, stěhování a vyklízení, nákladní doprava.",
      blocks: [
        block("block_hero", {
          title: "Služby",
          text: "Kontejnery, odvoz odpadu, zemní práce, sypké materiály, stěhování a nákladní doprava.",
          image: "@hero-services",
          size: "page",
          buttons: [{ label: "Poptat službu", url: "#formular", variant: "primary" }],
        }),
        block("block_services", { eyebrow: null, title: "S čím pomůžeme", text: null, background: "surface" }),
        block("block_image_text", {
          eyebrow: null,
          title: "Kontejner i bagr od jednoho dodavatele",
          text:
            "Když stavíte nebo bouráte, nemusíte shánět zvlášť bagr, odvoz zeminy a kontejner na suť. " +
            "Vykopeme, naložíme a odvezeme. Termíny si pohlídáme sami.",
          image: "@about-site",
          image_position: "left",
          background: "white",
          button_label: "Zemní práce",
          button_url: "/sluzby/zemni-prace",
        }),
        block("block_image_text", {
          eyebrow: null,
          title: "Vyklízení domů, půd a sklepů",
          text:
            "Přijedeme s dodávkou nebo přistavíme kontejner. Vybavení vyneseme, naložíme a odvezeme, " +
            "odpad předáme k likvidaci. Po nás zůstane prázdný prostor.",
          image: "@clearing",
          image_position: "right",
          background: "white",
          button_label: "Stěhování a vyklízení",
          button_url: "/sluzby/stehovani-a-vyklizeni",
        }),
        block("block_faq", {
          eyebrow: null,
          title: "Časté dotazy",
          items: [
            {
              question: "Co do kontejneru nepatří?",
              answer:
                "Nebezpečný odpad: eternit a jiný azbest, barvy a ředidla, oleje, pneumatiky, elektrospotřebiče " +
                "a zářivky. Ty patří do sběrného dvora. Když si nejste jistí, zavolejte.",
            },
            {
              question: "Jak dlouho může kontejner stát u mě?",
              answer: "Jak dlouho potřebujete. Pronájem je 100 Kč za každý den, kdy kontejner stojí u vás.",
            },
            {
              question: "Potřebuji povolení, když kontejner stojí na ulici?",
              answer:
                "Na vlastním pozemku ne. Na chodníku nebo silnici je potřeba zábor veřejného prostranství, který " +
                "povoluje obecní úřad.",
            },
            {
              question: "Kolik zaplatím za likvidaci odpadu?",
              answer:
                "Záleží na druhu a množství odpadu. Likvidace začíná na 1 500 Kč, přesnou cenu řekneme předem.",
            },
            { question: "Jste plátci DPH?", answer: "Ne. Všechny ceny na webu jsou konečné." },
          ],
        }),
        block("block_form", {
          location: HQ,
          anchor: "formular",
          eyebrow: null,
          title: "Poptejte službu",
          text: FORM_TEXT,
        }),
      ],
    },
    {
      sort: 3,
      status: "published",
      title: "Ceník",
      permalink: "/cenik",
      seo_title: null,
      seo_description:
        "Ceník kontejnerů, dopravy, likvidace odpadu, zemních prací a stěhování. Přistavení kontejneru 300 Kč, " +
        "pronájem 100 Kč za den.",
      blocks: [
        block("block_hero", {
          title: "Ceník",
          text: "Ceny jsou konečné, nejsme plátci DPH. Přesnou cenu vaší zakázky řekneme vždy předem.",
          image: "@hero-pricing",
          size: "page",
          buttons: [{ label: "Objednat kontejner", url: "/kontakt#formular", variant: "primary" }],
        }),
        block("block_prices", {
          eyebrow: null,
          title: "Co kolik stojí",
          text: "Kde je u ceny „od“, záleží na rozsahu práce, druhu odpadu nebo vzdálenosti. Domluvíme ji předem.",
          groups: [
            {
              title: "Kontejner",
              items: [
                { name: "Přistavení", price: "300 Kč", detail: "jednorázově" },
                { name: "Pronájem", price: "100 Kč", detail: "za každý den" },
                { name: "Likvidace odpadu", price: "od 1 500 Kč", detail: "podle druhu a množství" },
              ],
            },
            {
              title: "Doprava a stěhování",
              items: [
                { name: "Nákladní auto", price: "od 35 Kč", detail: "za kilometr" },
                { name: "Dodávka do 3,5 t", price: "od 10 Kč", detail: "za kilometr" },
                { name: "Stěhování nebo převoz", price: "od 2 000 Kč", detail: "podle rozsahu" },
              ],
            },
            {
              title: "Zemní práce a materiál",
              items: [
                { name: "Ruční výkop", price: "od 500 Kč", detail: "podle rozsahu" },
                { name: "Výkop bagrem", price: "od 1 500 Kč", detail: "stroj 2 t nebo 4 t" },
                { name: "Dovoz materiálu", price: "od 1 000 Kč", detail: "písek, štěrk, zemina nebo beton" },
              ],
            },
          ],
        }),
        block("block_image_text", {
          eyebrow: null,
          title: "Jak se počítá cena kontejneru",
          text:
            "Zaplatíte přistavení, pronájem za dny, kdy kontejner stojí u vás, dopravu a likvidaci odpadu. Suť, " +
            "zemina, zeleň a objemný odpad mají každý jinou cenu. Proto se vždy zeptáme, co v kontejneru pojede, " +
            "a cenu řekneme dopředu.",
          image: "@service-earthworks",
          image_position: "left",
          background: "surface",
        }),
        block("block_cta", {
          title: "Spočítáme vám cenu předem",
          text: "Napište, co a kam potřebujete odvézt nebo přivézt. Ozveme se s cenou a termínem.",
          button_label: "Napsat poptávku",
          button_url: "/kontakt#formular",
        }),
      ],
    },
    {
      sort: 4,
      status: "published",
      title: "Kontakt",
      permalink: "/kontakt",
      seo_title: null,
      seo_description: "Kontakt na Kontejnery Coufal – Jaroslav Coufal, Včelákov 131. Telefon +420 732 704 984.",
      blocks: [
        block("block_hero", {
          title: "Kontakt",
          text: "Nejrychleji se domluvíme po telefonu. Můžete také napsat přes formulář níže.",
          image: "@service-transport",
          size: "page",
          buttons: [
            { label: `Zavolat ${PHONE}`, url: "tel:+420732704984", variant: "primary" },
            { label: "Napsat zprávu", url: "#formular", variant: "outline" },
          ],
        }),
        block("block_locations", { eyebrow: null, title: "Kde nás najdete" }),
        block("block_form", {
          location: HQ,
          anchor: "formular",
          eyebrow: null,
          title: "Napište nám",
          text:
            "Popište, co potřebujete – kam a na kdy kontejner, co v něm pojede, nebo rozsah zemních prací. " +
            "Ozveme se a domluvíme cenu i termín.",
        }),
        block("block_text", {
          eyebrow: null,
          title: "Fakturační údaje",
          text: [
            "**Jaroslav Coufal**  ",
            "Včelákov 131, 539 57 Včelákov",
            "",
            "IČO: 21433887  ",
            "Nejsme plátci DPH.",
          ].join("\n"),
          layout: "split",
          background: "white",
        }),
      ],
    },
    {
      sort: 5,
      status: "published",
      title: "Ochrana osobních údajů",
      permalink: "/ochrana-osobnich-udaju",
      seo_title: null,
      seo_description: "Jak zpracováváme osobní údaje z kontaktního formuláře.",
      blocks: [
        block("block_hero", {
          title: "Ochrana osobních údajů",
          text: "Jak zacházíme s údaji, které nám pošlete přes formulář.",
          image: "@hero-privacy",
          size: "compact",
          buttons: [],
        }),
        block("block_text", {
          eyebrow: null,
          title: null,
          layout: "stacked",
          background: "white",
          text: [
            `Správcem osobních údajů je **Jaroslav Coufal**, IČO 21433887, Včelákov 131, 539 57 Včelákov ` +
              `(e-mail [${EMAIL}](mailto:${EMAIL}), telefon ${PHONE}).`,
            "",
            "## Jaké údaje zpracováváme a proč",
            "",
            "Když nám pošlete zprávu přes formulář, zpracováváme jméno, e-mail, telefon a text zprávy. " +
              "Údaje používáme jen k tomu, abychom vám odpověděli a připravili nabídku (jednání o smlouvě, " +
              "čl. 6 odst. 1 písm. b) GDPR).",
            "",
            "## Jak dlouho",
            "",
            "Web zprávy z formuláře neukládá – rovnou je e-mailem předá do naší schránky. V ní zprávy uchováváme " +
              "po dobu nezbytnou k vyřízení dotazu, nejdéle 3 roky.",
            "",
            "## Kdo s údaji pracuje",
            "",
            "Zprávu z formuláře vyřizujeme sami. Údaje neprodáváme ani nepoužíváme k marketingu. " +
              "Podle našich pokynů s nimi při provozu webu pracují tito zpracovatelé:",
            "",
            "- správce webu – provoz, údržba a zálohy webu,",
            "- INTERNET CZ, a.s. (Forpsi) – server v České republice, na kterém web běží,",
            "- Brevo (Francie) – doručení upozornění na novou zprávu e-mailem,",
            "- Cloudflare, Inc. – úložiště záloh webu a ochrana formulářů proti spamu (viz níže),",
            "- poskytovatel naší e-mailové schránky, do které zprávy přicházejí.",
            "",
            "## Vaše práva",
            "",
            "Máte právo na přístup k údajům, jejich opravu nebo výmaz, omezení zpracování a vznést námitku. " +
              "Stížnost můžete podat u Úřadu pro ochranu osobních údajů (www.uoou.cz).",
            "",
            "## Ochrana formulářů proti spamu",
            "",
            "Formuláře chráníme službou Cloudflare Turnstile (Cloudflare, Inc.). Když začnete formulář " +
              "vyplňovat, načte se z jejích serverů skript, který z údajů o prohlížeči a IP adresy ověří, že " +
              "zprávu neposílá robot. Cloudflare tyto údaje zpracovává jako náš zpracovatel jen k rozpoznání " +
              "robotů, nepoužívá je k profilování ani reklamě (jako samostatný správce je využívá ke zlepšování " +
              "rozpoznávání robotů). Právním základem je náš oprávněný zájem na ochraně před spamem (čl. 6 " +
              "odst. 1 písm. f) GDPR); data jsou nezbytná pro bezpečnost formuláře, proto se na ně neptáme v cookie " +
              "liště. Cloudflare je certifikovaný v rámci EU-US Data Privacy Framework. Podrobnosti: " +
              "[Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/).",
          ].join("\n"),
        }),
      ],
    },
  ],

  menu_items: [
    { sort: 1, menu: "header", visible: true, label: "Služby", page: "#pages:/sluzby", url: null },
    { sort: 2, menu: "header", visible: true, label: "Ceník", page: "#pages:/cenik", url: null },
    { sort: 3, menu: "header", visible: true, label: "Kontakt", page: "#pages:/kontakt", url: null },
    { sort: 4, menu: "footer", visible: true, label: "Služby", page: "#pages:/sluzby", url: null },
    { sort: 5, menu: "footer", visible: true, label: "Ceník", page: "#pages:/cenik", url: null },
    { sort: 6, menu: "footer", visible: true, label: "Kontakt", page: "#pages:/kontakt", url: null },
    { sort: 7, menu: "footer", visible: true, label: "Ochrana osobních údajů", page: "#pages:/ochrana-osobnich-udaju", url: null },
  ],

  // Banner přes stránku (Obsah → Bannery) jako Koncept – na webu se ukáže, až ho klient zveřejní
  // (zveřejněný v seedu by překrýval i E2E testy)
  promo_banners: [
    {
      status: "draft",
      sort: 1,
      title: "Vyklízíte dům nebo chystáte stavbu?",
      text:
        "Kontejner přistavíme za **300 Kč**, pronájem je **100 Kč za den**. " +
        `Zavolejte na **${PHONE}** nebo napište a domluvíme termín.`,
      image: "@service-containers",
      button_label: "Objednat kontejner",
      button_url: "/kontakt#formular",
      layout: "split",
      theme: "light",
      delay: 4,
      dismiss_days: 14,
    },
  ],
};
