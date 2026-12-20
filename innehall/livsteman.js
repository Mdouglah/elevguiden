/* ==========================================================
   ELEVGUIDEN – LIVET I SKOLAN (de sex livstemana)
   Flyttad oförändrad från index.html i omgång 1. Innehållet görs om
   i omgång 14 (versioner för åk 4–6 och åk 7–9).
   ========================================================== */
/* ==========================================================
   LIVET I SKOLAN
   Situationerna har inga poäng. Elevens val och texter sparas aldrig.
   good: true  -> ”Det här brukar fungera bra”
   good: false -> ”Tänk ett varv till”
   ========================================================== */
const THEMES = [
  {
    id:'hjalp', title:'Att be om hjälp', badge:'Hj',
    lead:'Alla behöver hjälp ibland. Att be om det är ett tecken på att du tar ansvar, inte på att du är svag.',
    facts:[
      {h:'Vem gör vad på skolan?', list:[
        ['Mentorn','Din första kontakt. Mentorn har koll på hur det går för dig i alla ämnen och kan hjälpa dig att prata med andra lärare.'],
        ['Ämnesläraren','Fråga när du inte förstår en uppgift, behöver mer tid eller vill veta vad som krävs i ämnet.'],
        ['Kuratorn','Dit kan du gå om du är ledsen eller orolig, har det jobbigt med kompisar eller hemma, eller bara behöver prata. Kuratorn har tystnadsplikt, men om någon far illa måste kuratorn se till att det kommer fram hjälp.'],
        ['Skolsköterskan','För frågor om hälsa, sömn, ont i magen eller huvudet, eller när kroppen inte känns bra.'],
        ['Specialpedagogen','Hjälper till om skolarbetet är svårt på ett sätt som inte går över, till exempel med läsning, skrivning eller koncentration.']
      ]},
      {h:'Så ber du om hjälp', steps:['Välj ett bra tillfälle, till exempel efter lektionen, eller skriv ett meddelande.','Säg kort vad det gäller.','Säg vad du behöver: en förklaring, mer tid eller ett samtal.','Tacka. Det gör det lättare nästa gång.']}
    ],
    scenarios:[
      {s:'Läraren har gått igenom en uppgift, men du förstod ingenting. Alla andra verkar sätta igång direkt.', c:[
        ['Jag sitter tyst och hoppas att jag fattar senare.', false, 'Det är vanligt att göra så, men det brukar bli svårare ju längre man väntar. Och du är nästan aldrig den enda som inte förstod.'],
        ['Jag räcker upp handen eller går fram och säger: ”Jag förstod inte riktigt. Kan du förklara en gång till?”', true, 'Det är precis vad lärare vill att du ska göra. Att fråga är en del av att lära sig.'],
        ['Jag frågar bänkkompisen först, och om det inte hjälper frågar jag läraren.', true, 'Bra! En kompis kan ofta hjälpa snabbt. Gå vidare till läraren om ni båda är osäkra.']]},
      {s:'Du har sovit dåligt i flera veckor och är trött i skolan. Du vet inte vem du ska prata med.', c:[
        ['Jag pratar med skolsköterskan.', true, 'Skolsköterskan kan hjälpa dig att förstå varför du sover dåligt och vad du kan göra åt det.'],
        ['Jag väntar, det går säkert över.', false, 'Ibland gör det det, men flera veckor är länge. Sömnen påverkar både humöret och skolarbetet, så det är värt att ta upp med någon.'],
        ['Jag berättar för min mentor att jag är trött.', true, 'En bra start. Mentorn kan ta hänsyn till det och hjälpa dig vidare till skolsköterskan eller kuratorn.']]},
      {s:'Du ligger efter i flera ämnen och känner dig stressad. Det känns pinsamt att säga det.', c:[
        ['Jag skriver ett kort meddelande till min mentor och ber om ett samtal.', true, 'Ett meddelande kan vara lättare än att säga det öga mot öga. Mentorn kan hjälpa dig att göra en plan, ett ämne i taget.'],
        ['Jag försöker ta ikapp allt själv på en helg.', false, 'Det är modigt, men det brukar bli för mycket på en gång. Med hjälp av en vuxen kan du välja vad som är viktigast först.'],
        ['Jag slutar bry mig om ämnena där jag ligger efter.', false, 'Det kan kännas skönt en stund, men då växer högen. Det är aldrig för sent att be om hjälp, även om det känns så.']]}
    ],
    exercise:{type:'message', title:'Skriv ett meddelande', task:'Skriv ett kort meddelande till din mentor eller en lärare där du ber om hjälp. Det kan gälla en uppgift du inte förstår, att du behöver mer tid eller att du vill prata.',
      template:'Hej [namn]!\nJag behöver hjälp med … \nSkulle vi kunna prata en stund på … ?\nTack!\n[ditt namn]',
      check:['Hälsar du och skriver vem det är till?','Står det tydligt vad det gäller?','Står det vad du vill ha hjälp med, eller när ni kan ses?','Avslutar du vänligt?']}
  },
  {
    id:'vanskap', title:'Vänskap och konflikter', badge:'Vä',
    lead:'Vänner är viktiga, men alla vänskaper har sina gupp. Det går att lära sig att reda ut dem.',
    facts:[
      {h:'Ny i klassen?', p:'Många känner sig osäkra i början av högstadiet, även de som ser självsäkra ut. Små saker hjälper: säg hej, fråga något om den andra, eller sätt dig bredvid någon ny.'},
      {h:'Fyra steg för att reda ut ett bråk', steps:['Vänta tills ni båda är lugna.','Berätta hur du upplevde det. Säg ”jag blev ledsen när …” istället för ”du är så dum”.','Lyssna på hur den andra upplevde det.','Kom överens om hur ni gör nästa gång.']},
      {h:'Ett bra förlåt', p:'Säg vad du gjorde, att du förstår att det sårade och vad du ska göra annorlunda. Ett förlåt med ”men” efteråt låter ofta som en bortförklaring.'},
      {h:'Konflikt eller mobbning?', p:'En konflikt är ett bråk mellan två som är ungefär lika starka. Mobbning är när någon gång på gång blir illa behandlad och har svårt att försvara sig. Mobbning ska alltid berättas för en vuxen, och skolan måste enligt lag ta tag i det.'}
    ],
    scenarios:[
      {s:'Din bästa kompis har börjat hänga mer med några andra och svarar inte lika snabbt på dina meddelanden.', c:[
        ['Jag frågar lugnt: ”Jag har saknat dig lite. Är allt okej mellan oss?”', true, 'Ärligt och vänligt. Ofta finns det en enkel förklaring, och din kompis får chansen att berätta.'],
        ['Jag slutar också svara, så får hen se hur det känns.', false, 'Förståeligt, men tystnad gör det oftast värre. Din kompis kanske inte ens vet att du är ledsen.'],
        ['Jag försöker lära känna de nya kompisarna också.', true, 'En bra tanke. En vänskap kan rymma fler personer, och du kanske får nya vänner på köpet.']]},
      {s:'Du och en klasskompis bråkade på rasten. Ni sa saker som ni inte menade.', c:[
        ['Jag går fram nästa dag och säger: ”Jag sa dumma saker igår. Förlåt. Kan vi prata?”', true, 'Starkt gjort. Den som tar första steget gör det ofta lättare för båda.'],
        ['Jag berättar för alla andra vad hen sa.', false, 'Då sprids bråket och blir större, och det blir svårare att bli sams.'],
        ['Jag låtsas som om ingenting har hänt.', false, 'Ibland lägger sig ett bråk av sig självt, men ofta ligger det kvar och skaver. Ett kort samtal kan lösa mycket.']]},
      {s:'Du ser att en elev i klassen ofta sitter ensam och blir retad av några andra.', c:[
        ['Jag säger till en vuxen på skolan vad jag har sett.', true, 'Det är inte att skvallra. Det är att hjälpa någon som kanske inte orkar säga det själv.'],
        ['Jag frågar eleven om hen vill sitta med mig.', true, 'En liten handling kan betyda enormt mycket för den som är utanför.'],
        ['Jag håller mig utanför. Det är inte mitt problem.', false, 'Det är lätt att tänka så, men den som blir retad märker vilka som tittar bort. Du behöver inte lösa allt själv, men att säga till en vuxen gör skillnad.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Vad gör en bra vän, tycker du?','Tänk på ett bråk som löste sig bra. Vad var det som hjälpte?','Finns det någon i din klass som du skulle kunna vara lite extra snäll mot?']}
  },
  {
    id:'grupptryck', title:'Grupptryck och att säga nej', badge:'Ne',
    lead:'Att vilja höra till är mänskligt. Men du har rätt att säga nej, även till dina vänner.',
    facts:[
      {h:'Vad är grupptryck?', p:'Det är när du känner att du måste göra som de andra för att inte hamna utanför, fast du egentligen inte vill. Det kan gälla allt från kläder till att skolka, snusa eller vara elak mot någon.'},
      {h:'Sätt att säga nej', steps:['Säg det kort och tydligt: ”Nej, jag är inte sugen.” Du behöver inte förklara dig.','Föreslå något annat: ”Ska vi inte göra så här istället?”','Gå därifrån om det behövs.','Skyll gärna på en vuxen: ”Mina föräldrar skulle bli galna.” Det fungerar ofta.']},
      {h:'Riktiga vänner', p:'En riktig vän respekterar ditt nej. Om någon bara vill vara med dig när du gör som hen säger, är det värt att fundera på om det är en bra vänskap.'}
    ],
    scenarios:[
      {s:'Några kompisar ska skolka från sista lektionen och tycker att du ska följa med.', c:[
        ['Jag säger: ”Nej, jag stannar. Vi ses efter skolan!”', true, 'Kort och vänligt. Du säger nej till skolket, inte till vänskapen.'],
        ['Jag följer med för att inte verka tråkig.', false, 'Det är lätt hänt, men frånvaro gör att du missar saker, och skolan hör av sig hem. Nästa gång blir det också svårare att säga nej.'],
        ['Jag hittar på en ursäkt, som att jag har ett prov.', true, 'Det fungerar ofta i stunden. Öva gärna också på att säga ett rakt nej, för det blir lättare för varje gång.']]},
      {s:'I en gruppchatt börjar alla skriva elaka saker om en elev som inte är med i chatten. Någon frågar vad du tycker.', c:[
        ['Jag skriver: ”Kom igen, det där är inte okej.”', true, 'Modigt. Ofta är det fler som håller med dig, men som inte vågar säga något först.'],
        ['Jag skickar en skrattande emoji för att inte sticka ut.', false, 'Då blir du en del av det, även om du inte menar något illa. Den som blir utpekad kan få se chatten senare.'],
        ['Jag lämnar chatten och berättar för en vuxen.', true, 'Bra. Du behöver inte stå emot ensam. En vuxen kan hjälpa till att stoppa det.']]},
      {s:'En äldre elev bjuder dig på snus och säger att alla gör det.', c:[
        ['Jag säger: ”Nej tack, det är inget för mig.”', true, 'Tydligt och enkelt. Du behöver inte förklara mer än så.'],
        ['Jag tar det för att inte verka barnslig.', false, 'Många börjar just så. Nikotin skapar snabbt ett beroende, och det är mycket svårare att sluta än att låta bli att börja.'],
        ['Jag säger att jag har lovat min tränare att inte snusa.', true, 'Smart. När du hänvisar till något du bryr dig om blir nejet lättare att säga.']]}
    ],
    exercise:{type:'reflect', title:'Hitta ditt eget nej', questions:['I vilken situation är det svårast för dig att säga nej?','Vilken mening skulle du kunna säga då? Säg den tyst för dig själv några gånger.','Vem i din närhet respekterar alltid ditt nej?']}
  },
  {
    id:'natet', title:'Livet på nätet', badge:'Nä',
    lead:'Mobilen är en stor del av livet. Det mesta är roligt, men en del saker är bra att ha koll på.',
    facts:[
      {h:'Tänk innan du delar', p:'Det du lägger upp kan sparas, skärmdumpas och spridas, även om det försvinner efter en stund. Fråga dig: skulle jag vara okej med att hela skolan såg det här?'},
      {h:'Bilder på andra', p:'Fråga alltid innan du lägger upp en bild eller film på någon annan. Att sprida nakenbilder på någon är ett allvarligt brott, även om personen själv skickade bilden till dig.'},
      {h:'Om någon är elak mot dig', steps:['Svara inte.','Ta skärmdumpar, så att du har bevis.','Blockera och anmäl kontot i appen.','Berätta för en vuxen du litar på.']},
      {h:'Någon du bara känner från nätet', p:'Var försiktig med personliga uppgifter, bilder och att träffas. Om någon ber dig hålla er kontakt hemlig, ber om bilder eller får dig att känna dig obekväm: säg till en vuxen du litar på. Det är aldrig ditt fel.'}
    ],
    scenarios:[
      {s:'Någon lägger upp en bild på dig som du tycker är pinsam, och folk börjar kommentera.', c:[
        ['Jag ber personen ta bort bilden, och säger till en vuxen om den inte tas bort.', true, 'Bra. Du har rätt att bestämma över bilder på dig själv.'],
        ['Jag lägger upp en pinsam bild på den personen tillbaka.', false, 'Det är förståeligt att vilja ge igen, men då blir det två som blir sårade, och bråket växer.'],
        ['Jag anmäler bilden i appen.', true, 'Bra. De flesta appar tar bort bilder som delas utan lov. Berätta också gärna för en vuxen.']]},
      {s:'Någon du har chattat med i ett spel i några veckor ber om en bild på dig och säger att ni ska hålla det hemligt.', c:[
        ['Jag säger nej, slutar svara och berättar för en vuxen jag litar på.', true, 'Precis rätt. När någon ber dig hålla något hemligt för vuxna är det en varningssignal. Du gör ingenting fel genom att berätta.'],
        ['Jag skickar en bild. Hen verkar ju schysst.', false, 'Det är lätt att lita på någon man har pratat länge med, men man kan aldrig veta vem som finns bakom skärmen. En bild man har skickat går inte att ta tillbaka.'],
        ['Jag frågar varför hen vill ha den.', false, 'Det är bra att vara misstänksam, men du behöver inte förhandla. Ett nej räcker, och det är klokt att prata med en vuxen.']]},
      {s:'Du får ett hotfullt meddelande från ett konto du inte känner igen.', c:[
        ['Jag tar en skärmdump, blockerar kontot och visar en vuxen.', true, 'Precis så. Då har du bevis, och en vuxen kan hjälpa dig att avgöra om det ska polisanmälas.'],
        ['Jag svarar och säger åt dem att sluta.', false, 'Det är lätt att vilja svara, men det ger ofta mer av samma sak. Spara bevis och prata med en vuxen.'],
        ['Jag raderar meddelandet och försöker glömma det.', false, 'Det kan kännas skönt, men då försvinner bevisen. Ta en skärmdump först, och berätta för någon.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Hur mycket tid lägger du på mobilen en vanlig dag? Känns det lagom?','Vilka appar får dig att må bra, och vilka får dig att må sämre?','Vem skulle du prata med om något hände på nätet?']},
    extraHelp:'Polisen: ring 114 14 om du vill anmäla något som inte är akut, till exempel hot eller näthat.'
  },
  {
    id:'studieteknik', title:'Studieteknik', badge:'St',
    lead:'Att plugga är också något man kan lära sig. Med rätt knep går det snabbare och känns lättare.',
    facts:[
      {h:'Testa dig själv istället för att läsa om', p:'Att läsa samma text många gånger känns som att plugga, men det fastnar dåligt. Stäng boken och försök förklara eller skriva ner det du minns. Det är jobbigare, men du lär dig mycket mer.'},
      {h:'Lite, men ofta', p:'Tre gånger 20 minuter på olika dagar ger mer än en hel kväll före provet. Hjärnan behöver tid, och sömn, för att spara det du lär dig.'},
      {h:'Korta pass med fokus', p:'Lägg mobilen i ett annat rum. Plugga i 20–25 minuter och ta sedan en kort paus. Det kallas ibland för pomodoro-tekniken.'},
      {h:'Sömn är också plugg', p:'Det du lär dig under dagen sparas medan du sover. En natts sömn före provet är värd mer än en sen kväll med boken.'}
    ],
    scenarios:[
      {s:'Du har ett prov om en vecka och vet inte var du ska börja.', c:[
        ['Jag delar upp området i små delar och pluggar en del varje dag.', true, 'Ett bra upplägg. Prova pluggplanen längre ner, så får du hjälp att dela upp det.'],
        ['Jag pluggar allt kvällen före.', false, 'Det är vanligt, men stress och trötthet gör att du minns mindre. Lite varje dag fungerar bättre.'],
        ['Jag frågar läraren vad som är viktigast att kunna.', true, 'Smart! Då vet du vad du ska lägga mest tid på.']]},
      {s:'Du sätter dig med läxan, men mobilen plingar hela tiden.', c:[
        ['Jag lägger mobilen i ett annat rum i 25 minuter.', true, 'Det fungerar bäst. Efteråt kan du kolla allt i lugn och ro under pausen.'],
        ['Jag svarar snabbt på allt och fortsätter sedan.', false, 'Varje avbrott gör att hjärnan måste starta om. Det tar längre tid än man tror att komma tillbaka in i uppgiften.'],
        ['Jag stänger av ljudet men har mobilen bredvid mig.', false, 'Bättre än ingenting, men bara att se mobilen kan locka. Avstånd hjälper mest.']]},
      {s:'Du har läst igenom texten tre gånger, men känner ändå att du inte kan något.', c:[
        ['Jag stänger boken och försöker skriva ner allt jag minns.', true, 'Ett av de bästa sätten att lära sig. Kolla sedan vad du missade, och gör om det.'],
        ['Jag läser den en fjärde gång.', false, 'Att läsa om känns tryggt, men det är inte så effektivt. Prova att testa dig själv istället.'],
        ['Jag förklarar för någon hemma vad texten handlar om.', true, 'Bra! Kan du förklara något för någon annan, har du förstått det.']]}
    ],
    exercise:{type:'plan', title:'Gör en pluggplan'}
  },
  {
    id:'vagafel', title:'Våga göra fel', badge:'Vå',
    lead:'Ingen lär sig något nytt utan att göra fel på vägen. Ett fel svar betyder inte att du är dålig. Det visar vad du kan titta närmare på.',
    facts:[
      {h:'Fel svar är information', p:'När du ser var det blev fel och rättar det, lär du dig ofta mer än om du hade gissat rätt direkt. Felet visar precis vilket steg du behöver öva på. Därför är det värt att titta på dina fel i stället för att gömma dem.'},
      {h:'Varje försök räknas', p:'Även de bästa jägarna i naturen misslyckas för det mesta. Ett lejon som jagar ensamt lyckas ungefär en gång på fem eller sex försök. En isbjörn som jagar säl lyckas ungefär en gång på tio. Vargar som jagar älg kan behöva femton försök eller fler. De slutar inte för att det blev fel, och det behöver inte du heller göra.'},
      {h:'När det känns tungt', steps:['Dela upp uppgiften i små steg och börja med det första.','Gör ett försök, även om du är osäker. Ett fel svar är bättre än inget svar.','Titta på var det blev fel. Vilket steg var det?','Försök igen, gärna på ett nytt sätt.']},
      {h:'Fastna? Fråga!', p:'Att be om hjälp är inte att ge upp. Det är ett sätt att fortsätta. Fråga en lärare, en kompis eller någon hemma, och visa hur du har tänkt, även om det blev fel. Då blir det lättare för den andra att hjälpa dig.'}
    ],
    scenarios:[
      {s:'Du får tillbaka ett matteprov och ser att du har fått fel på flera uppgifter.', c:[
        ['Jag tittar på uppgifterna och försöker se var det blev fel.', true, 'Precis så. Felen visar vad du behöver öva på, och nästa gång har du redan lärt dig något nytt.'],
        ['Jag stoppar ner provet i väskan och tittar aldrig på det igen.', false, 'Det är lätt att vilja glömma det som gick dåligt, men då försvinner chansen att lära sig av det.'],
        ['Jag ber läraren förklara en av uppgifterna jag fick fel på.', true, 'Bra. Läraren kan visa var det blev fel, och då är det lättare att göra rätt nästa gång.']]},
      {s:'På engelskan ska alla läsa en mening högt. Du är rädd att uttala något fel och att någon ska skratta.', c:[
        ['Jag läser ändå. Om något blir fel rättar jag mig och fortsätter.', true, 'Modigt. Alla som lär sig ett nytt språk säger fel ibland, och det är så man blir bättre.'],
        ['Jag säger att jag har ont i halsen.', false, 'Det kan kännas skönt i stunden, men rädslan brukar växa när man undviker det. Varje gång du vågar blir det lite lättare.'],
        ['Jag säger till läraren efteråt att jag tycker det är jobbigt att läsa högt.', true, 'Bra att säga till. Läraren kan hjälpa dig att öva, till exempel i en mindre grupp först.']]},
      {s:'Du har försökt lösa samma uppgift fyra gånger, och det blir fel varje gång.', c:[
        ['Jag ger upp. Jag är bara dålig på det här.', false, 'Det är lätt att tänka så när det känns tungt. Men fyra försök betyder att du kämpar, inte att du är dålig. Ett lejon behöver ofta fler försök än så.'],
        ['Jag ber en lärare eller kompis om hjälp och visar hur jag har tänkt.', true, 'Precis. När du visar hur du har tänkt kan den andra se var det blev fel och hjälpa dig vidare.'],
        ['Jag tar en kort paus, läser en ledtråd eller ett exempel och försöker igen.', true, 'Bra. Ibland behöver hjärnan en paus, och en ledtråd kan visa vägen.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Tänk på något du kan i dag som du inte kunde förut, till exempel att cykla, simma eller ett spel. Hur många försök tror du att det tog?','Vad brukar du säga till dig själv när något blir fel? Vad skulle du säga till en kompis i samma läge?','Vem kan du fråga när du har fastnat på något?']}
  }
];
const HELP = [
  ['På skolan','Kontakta skolkuratorn på din skola. Kuratorn finns där för att lyssna och hjälpa dig, både med det som händer i skolan och med annat. Du kan också prata med din mentor eller skolsköterskan.'],
  ['BRIS','Ring 116 111 eller chatta på bris.se. För dig under 18 år. Det är gratis, och du behöver inte säga vem du är.'],
  ['Vid fara','Ring 112.']
];
/* Kunskapsfrågor till spelet i Livet i skolan. Första alternativet är rätt. */
const LIFE_QUIZ = {
  hjalp:[
    ['Vem är oftast din första kontakt på skolan?',['Mentorn','Skolsköterskan','Rektorn'],'Mentorn har koll på hur det går för dig i alla ämnen och kan hjälpa dig vidare.'],
    ['Du har ofta ont i magen och sover dåligt. Vem kan hjälpa dig med det?',['Skolsköterskan','Ämnesläraren','Specialpedagogen'],'Skolsköterskan hjälper till med frågor om hälsa, sömn och kroppen.'],
    ['Du är ledsen och orolig för något hemma. Vem kan du prata med?',['Kuratorn','Ingen, det är privat','Vaktmästaren'],'Kuratorn finns där för att lyssna, både om skolan och om annat.'],
    ['Vad är ett bra första steg när du ber om hjälp?',['Välja ett bra tillfälle och säga kort vad det gäller','Vänta tills det blir riktigt jobbigt','Skicka ett argt meddelande'],'Ett bra tillfälle och ett kort, tydligt besked gör det lättare för den du frågar.']
  ],
  vanskap:[
    ['Vad är skillnaden mellan en konflikt och mobbning?',['Mobbning är när någon gång på gång blir illa behandlad och har svårt att försvara sig','Det är samma sak','En konflikt är alltid värre'],'En konflikt är ett bråk mellan två som är ungefär lika starka. Mobbning upprepas, och den som utsätts har svårt att försvara sig.'],
    ['Vad är ett bra sätt att börja när ni ska reda ut ett bråk?',['Vänta tills ni båda är lugna','Säga allt direkt medan du är arg','Berätta för alla andra först'],'När båda är lugna blir det lättare att lyssna på varandra.'],
    ['Vilken mening är ett bra förlåt?',['Förlåt att jag sa så. Jag förstår att det sårade dig.','Förlåt, men det var du som började.','Förlåt om du blev ledsen.'],'Ett bra förlåt säger vad du gjorde och att du förstår att det sårade, utan ”men”.'],
    ['Vad måste skolan göra om någon blir mobbad?',['Ta tag i det, eftersom det står i lagen','Låta eleverna lösa det själva','Ingenting, det är föräldrarnas sak'],'Enligt lagen måste skolan agera när någon blir kränkt eller mobbad.']
  ],
  grupptryck:[
    ['Vad är grupptryck?',['När du känner att du måste göra som de andra fast du inte vill','När man spelar i ett lag','När man pratar högt i en grupp'],'Grupptryck är känslan av att behöva göra som andra för att inte hamna utanför.'],
    ['Måste du förklara varför du säger nej?',['Nej, ett kort nej räcker','Ja, alltid','Bara om det är en vuxen som frågar'],'Du har rätt att säga nej utan att förklara dig.'],
    ['Vad gör en riktig vän när du säger nej?',['Respekterar ditt nej','Blir arg och slutar prata med dig','Tjatar tills du säger ja'],'En riktig vän respekterar ditt nej.'],
    ['Varför är det lättare att aldrig börja snusa än att sluta?',['Nikotin gör att man snabbt blir beroende','Snus är dyrt','Det är förbjudet att sluta'],'Nikotin skapar snabbt ett beroende, och det är svårt att sluta.']
  ],
  natet:[
    ['Vad gör du först om någon är elak mot dig på nätet?',['Svarar inte, tar skärmdumpar och berättar för en vuxen','Svarar lika elakt tillbaka','Raderar allt direkt'],'Spara bevis, svara inte och berätta för en vuxen du litar på.'],
    ['Får du lägga upp en bild på en kompis utan att fråga?',['Nej, fråga alltid först','Ja, om bilden är snygg','Ja, om ni är vänner'],'Alla har rätt att bestämma över bilder på sig själva.'],
    ['Någon du bara känner från nätet vill att ni håller er kontakt hemlig. Vad betyder det?',['Det är en varningssignal, och du bör prata med en vuxen','Att personen är snäll','Ingenting särskilt'],'Den som ber dig hålla hemligheter för vuxna kan vilja dig illa. Det är aldrig ditt fel.'],
    ['Vilket nummer ringer du för att anmäla något till polisen som inte är akut?',['114 14','112','116 111'],'114 14 är polisens nummer för sådant som inte är akut. 112 är vid fara, och 116 111 är BRIS.']
  ],
  studieteknik:[
    ['Vilket är det bästa sättet att plugga?',['Testa dig själv, till exempel genom att skriva ner det du minns','Läsa samma text många gånger','Plugga hela natten före provet'],'Att testa sig själv gör att kunskapen fastnar mycket bättre än att läsa om.'],
    ['Hur långt är ett bra fokuspass?',['20–25 minuter, sedan en kort paus','Fem timmar i sträck','Två minuter'],'Korta pass med pauser hjälper dig att hålla fokus.'],
    ['Varför är sömn viktig före ett prov?',['Det du har lärt dig sparas medan du sover','Man blir längre','Det spelar ingen roll'],'Hjärnan sparar det du har lärt dig medan du sover.'],
    ['Var är det bäst att ha mobilen när du pluggar?',['I ett annat rum','Bredvid dig med ljudet på','I handen'],'Avstånd till mobilen hjälper mest, eftersom bara att se den kan locka.']
  ],
  vagafel:[
    ['Vad kan ett fel svar visa dig?',['Vad du behöver titta närmare på','Att du är dålig på ämnet','Att du ska sluta försöka'],'Ett fel svar visar vilket steg du behöver öva på. Det säger ingenting om hur smart du är.'],
    ['Ungefär hur ofta lyckas ett lejon som jagar ensamt?',['En gång på fem eller sex försök','Varje gång','En gång på hundra försök'],'Även ett lejon misslyckas för det mesta. Det fortsätter ändå att försöka.'],
    ['Du har fastnat på en uppgift länge. Vad är ett bra nästa steg?',['Be en lärare eller kompis om hjälp och visa hur du har tänkt','Låtsas att uppgiften inte finns','Skriva vilket svar som helst'],'Att be om hjälp är ett sätt att fortsätta, inte att ge upp.'],
    ['Vad är ett bra sätt att ta sig an en svår uppgift?',['Dela upp den i små steg','Göra allt på en gång','Vänta tills den känns lätt'],'Små steg gör en svår uppgift lättare att börja med, och lättare att se var det blir fel.']
  ]
};
function makePlan(n){
  const days = [];
  const m = Math.max(0, n - 2), parts = Math.max(1, Math.ceil(m / 2));
  for (let j = 0; j < m; j++) {
    days.push(j % 2 === 0
      ? (parts === 1 ? 'Läs igenom området och skriv en kort sammanfattning med egna ord.' : `Läs del ${j/2 + 1} av ${parts} och skriv en kort sammanfattning med egna ord.`)
      : (parts === 1 ? 'Testa dig själv: stäng boken, skriv ner det du minns och kolla sedan vad du missade.' : `Testa dig själv på del ${(j+1)/2}: stäng boken, skriv ner det du minns och kolla sedan vad du missade.`));
  }
  if (n >= 2) days.push(n === 2 ? 'Gå igenom hela området och testa dig själv: förklara, skriv ner eller gör uppgifter.' : 'Testa dig själv på allt: förklara högt, skriv ner det du minns eller gör gamla uppgifter.');
  days.push('Kort repetition, cirka 20 minuter, av det som fortfarande känns svårt. Lägg dig i tid.');
  return days;
}
