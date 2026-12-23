/* ==========================================================
   ELEVGUIDEN – LIVET I SKOLAN, ÅRSKURS 4–6 (10–12 år)
   Formen beskrivs i innehall/livsteman.js.
   I quiz står det rätta svaret först (appen blandar ordningen).
   ========================================================== */
LIVSTEMAN['4-6'] = [
  {
    id:'hjalp', title:'Att be om hjälp', badge:'Hj',
    lead:'Alla behöver hjälp ibland. Vuxna i skolan finns där för dig, både med skolarbetet och med annat.',
    facts:[
      {h:'Vem gör vad på skolan?', list:[
        ['Läraren','Hjälper dig med skolarbetet. Du kan också berätta för din lärare om något annat är jobbigt.'],
        ['Kuratorn','Pratar med barn som är ledsna, oroliga eller arga, eller som har det jobbigt med kompisar eller hemma. Kuratorn har [[tystnadsplikt]].'],
        ['Skolsköterskan','Hjälper dig med kroppen och hälsan, till exempel om du ofta har ont i magen eller sover dåligt. Skolsköterskan har också tystnadsplikt.'],
        ['Specialpedagogen','Hjälper till när skolarbetet ofta är knepigt, till exempel att läsa, skriva, räkna eller koncentrera sig.'],
        ['Rastvakten och fritids','Hjälper dig direkt när något händer på rasten eller på fritids.']
      ]},
      {h:'Så kan du be om hjälp', steps:['Välj en vuxen som känns bra för dig.','Säg till exempel: ”Kan jag få prata med dig en stund?”','Berätta med egna ord. Du kan också skriva en lapp eller ta med en kompis.','Om det inte blir bättre: säg till igen, eller berätta för en annan vuxen.']},
      {h:'När något känns fel hemma', p:'Ingen får slå dig, hota dig eller göra något med din kropp som känns fel. Barn ska inte heller behöva vara rädda hemma eller ta hand om vuxna. Om det är så är det aldrig ditt fel. Berätta för en vuxen som du litar på, till exempel kuratorn eller din lärare. Du får berätta även om någon har sagt att det är hemligt. Ring 112 om du är i fara just nu.'},
      {h:'Vad händer när jag har berättat?', p:'Den vuxna lyssnar och funderar på vad som kan hjälpa. Om ett barn kanske inte har det tryggt måste vuxna i skolan berätta det för [[socialtjänsten]]. Det gäller också kuratorn och skolsköterskan. De gör det för att barnet ska få hjälp. Du får alltid fråga: ”Vem kommer du att berätta det här för? Får någon hemma veta det?” Är du rädd för att någon hemma ska få veta, så säg det också.'}
    ],
    ord:{
      'tystnadsplikt':'En regel som säger att den vuxna i vanliga fall inte får berätta vidare vad du har sagt. Men om ett barn kan fara illa måste den vuxna se till att barnet får hjälp.',
      'socialtjänsten':'Vuxna i kommunen som har som jobb att hjälpa barn och familjer.'
    },
    quiz:[
      {p:'Du har ofta ont i magen på morgonen. Vem på skolan kan särskilt mycket om sådant?',
       opts:['Skolsköterskan','Specialpedagogen','Rastvakten'],
       fel:[['Specialpedagogen','Specialpedagogen hjälper till med skolarbetet. Vem arbetar med kroppen och hälsan?'],['Rastvakten','Rastvakten hjälper till när något händer ute på rasten. Vem arbetar med kroppen och hälsan?']],
       why:'Skolsköterskan arbetar med hälsa. Ont i magen kan bero på många saker, också på att något känns oroligt. Ni kan ta reda på det tillsammans.'},
      {p:'Vad kan du prata med kuratorn om?',
       opts:['Både skolan, kompisar och hur du har det hemma','Bara sådant som händer på lektionerna','Bara sådant som är riktigt allvarligt och farligt'],
       fel:[['Bara sådant som händer på lektionerna','Kuratorn lyssnar på mer än så. Vad mer i livet kan göra ett barn ledset eller oroligt?'],['Bara sådant som är riktigt allvarligt och farligt','Måste något vara farligt för att det ska kännas jobbigt?']],
       why:'Du behöver inte veta om det är tillräckligt allvarligt. Det räcker att du vill prata.'},
      {p:'Kuratorn har tystnadsplikt. När måste kuratorn ändå berätta för någon annan?',
       opts:['När ett barn kan fara illa hemma eller någon annanstans','När läraren är nyfiken på vad ni har pratat om','När ett barn är osams med en kompis'],
       fel:[['När läraren är nyfiken på vad ni har pratat om','Räcker det att någon är nyfiken? Tänk på varför regeln om tystnadsplikt finns.'],['När ett barn är osams med en kompis','Det brukar gå att prata om utan att andra får veta. När är det viktigast att ett barn får hjälp?']],
       why:'Om ett barn kan fara illa måste vuxna i skolan berätta det för socialtjänsten. Det är till för att barnet ska få hjälp.'},
      {p:'Du berättade för en vuxen att något var jobbigt, men det blev inte bättre. Vad är bra att göra då?',
       opts:['Säga till igen eller gå till en annan vuxen','Vänta och hoppas att den vuxna kommer ihåg det','Tänka att det nog inte var så viktigt ändå'],
       fel:[['Vänta och hoppas att den vuxna kommer ihåg det','Vet den vuxna säkert att det fortfarande är jobbigt? Hur kan hen få veta det?'],['Tänka att det nog inte var så viktigt ändå','Känns det fortfarande jobbigt för dig? Vad betyder det i så fall?']],
       why:'Vuxna kan missförstå eller glömma. Det är inte ditt fel. Det du berättar är viktigt, även andra gången.'},
      {p:'En vuxen skrämmer ett barn hemma och säger: ”Det här får du inte berätta.” Vad stämmer?',
       opts:['Barnet får berätta för en vuxen ändå','Barnet måste hålla det hemligt','Barnet får bara berätta för ett syskon'],
       fel:[['Barnet måste hålla det hemligt','Vem är hemligheten bra för? Är den bra för barnet?'],['Barnet får bara berätta för ett syskon','Det kan kännas skönt att prata med ett syskon. Men vem kan hjälpa till på riktigt?']],
       why:'Hemligheter som gör dig rädd eller ledsen får du alltid berätta. Det är aldrig barnets fel.'},
      {p:'Du vill prata med en vuxen men vet inte hur du ska säga det. Vad fungerar?',
       opts:['Att skriva en lapp där det står att du vill prata','Att vänta tills du vet precis hur du ska förklara allt','Att hoppas att någon märker det av sig själv'],
       fel:[['Att vänta tills du vet precis hur du ska förklara allt','Måste allt bli rätt sagt direkt? Vad skulle kunna vara en liten början?'],['Att hoppas att någon märker det av sig själv','Ibland märker vuxna det, men ofta syns det inte. Hur kan du visa att du vill prata?']],
       why:'En lapp räcker som början, till exempel: ”Jag vill prata med dig.” Den vuxna kan ställa frågor så att det går att berätta lite i taget.'}
    ],
    scenarios:[
      {s:'Läraren har förklarat en uppgift, men du förstår inte. Det ser ut som att alla andra har börjat.', c:[
        ['Jag sitter tyst och låtsas arbeta.', false, 'Det kan kännas pinsamt att fråga, och många gör så här. Men då vet läraren inte att du behöver hjälp. Ofta är det fler som undrar samma sak.'],
        ['Jag räcker upp handen och säger: ”Kan du förklara en gång till?”', true, 'Det är modigt att fråga. Läraren får veta vad som är oklart och kan förklara på ett annat sätt.'],
        ['Jag frågar den som sitter bredvid. Vet inte hen heller frågar vi läraren.', true, 'Bra tänkt. En klasskamrat kan ibland förklara snabbt, och ni kan gå till läraren tillsammans.']]},
      {s:'Du är ledsen nästan varje dag, men du vet inte riktigt varför.', c:[
        ['Jag går till kuratorn eller skriver en lapp till hen.', true, 'Det är jobbigt att vara ledsen så ofta. Du behöver inte veta varför innan du går dit. Kuratorn kan hjälpa dig att ta reda på det.'],
        ['Jag säger ingenting, för jag vet ju inte vad det är.', false, 'Det kan vara knepigt att förklara, och då är det vanligt att vara tyst. Men du kan börja med att säga: ”Jag är ledsen och vet inte varför.” Det räcker. Om du ibland tänker att du inte vill leva: berätta för en vuxen i dag, eller ring BRIS på 116 111.'],
        ['Jag berättar för en vuxen som jag litar på.', true, 'Bra att du inte är ensam med det. Den vuxna kan lyssna och hjälpa dig att prata med kuratorn eller skolsköterskan.']]},
      {s:'En kompis berättar att någon hemma slår hen. Din kompis säger: ”Du får inte berätta för någon!”', c:[
        ['Jag lovar att vara tyst, för annars sviker jag min kompis.', false, 'Man vill hålla det man lovar, och det visar att du bryr dig. Men det här är för stort för två barn. Din kompis behöver en vuxen som kan hjälpa till.'],
        ['Jag går hem till kompisen och säger ifrån till den som slår.', false, 'Du vill skydda din kompis, och det är fint tänkt. Men det kan bli farligt för er båda. Det är vuxnas uppgift att stoppa det.'],
        ['Jag säger: ”Jag vill att du ska få hjälp.” Sedan berättar jag för en vuxen på skolan.', true, 'Det kan kännas som att svika, men du hjälper din kompis. Ingen får slå ett barn. Fråga gärna om ni ska gå till den vuxna tillsammans.']]},
      {s:'Du berättar för en vuxen på rasten att något har hänt. Hen har bråttom och säger: ”Vi tar det sedan.”', c:[
        ['Jag tänker att det inte var viktigt och säger inget mer.', false, 'Det känns tråkigt när någon inte har tid. Men det betyder inte att det du ville säga är oviktigt.'],
        ['Jag går till en annan vuxen, eller säger: ”Det är viktigt. När kan vi prata?”', true, 'Bra att du inte gav dig. När du säger att det är viktigt förstår den vuxna bättre att hen behöver lyssna.'],
        ['Jag blir arg och går därifrån. Nu får det vara.', false, 'Det är lätthänt att bli arg när ingen lyssnar. Känslan är okej. Men du behöver fortfarande hjälp, så prova en vuxen till när du har lugnat dig.']]},
      {s:'Du har ofta fastnat på matten i flera veckor. Nu vill du helst slippa gå till lektionen.', c:[
        ['Jag säger till läraren att jag har fastnat ofta.', true, 'Det är tungt när det tar stopp gång på gång. Nu vet läraren det, och ni kan hitta något som hjälper dig.'],
        ['Jag berättar för en annan vuxen att jag inte vill gå till matten.', true, 'Bra att du berättar hur det känns. Den vuxna kan hjälpa dig att prata med läraren.'],
        ['Jag säger att jag har ont i magen, så slipper jag i dag.', false, 'Det är förståeligt att vilja slippa. Men matten är kvar i morgon. Får du ofta ont i magen av oro är det också viktigt att berätta.']]}
    ],
    exercise:{type:'message', title:'Skriv en lapp', task:'Öva på att skriva en lapp eller ett meddelande till en vuxen på skolan. Hitta gärna på vad det gäller. Du behöver inte skriva något privat här. Skriv bara att du vill prata.',
      template:'Hej [namn]!\nJag skulle vilja prata med dig om … \nKan vi prata på … ?\nHälsningar [ditt namn]',
      check:['Står det vem lappen är till?','Står det att du vill prata eller få hjälp?','Står det när ni kan ses?','Har du skrivit ditt namn?']},
    extraHelp:'Om du tänker att du inte vill leva ska du inte vara ensam med det. Berätta för en vuxen i dag, eller ring BRIS på 116 111. De svarar dygnet runt. Är det fara just nu: ring 112.'
  },
  {
    id:'vanskap', title:'Vänskap och konflikter', badge:'Vä',
    lead:'Alla kompisar blir osams ibland. Mycket går att reda ut, och ibland behövs en vuxen.',
    facts:[
      {h:'När ni har blivit osams', steps:['Vänta tills ni båda är lugna.','Berätta hur det kändes för dig: ”Jag blev ledsen när …”','Lyssna på den andra. Hen kan ha upplevt det på ett annat sätt.','Bestäm tillsammans hur ni gör nästa gång. Kör ni fast kan ni be en vuxen om hjälp.']},
      {h:'Ett bra förlåt', p:'Säg vad du gjorde och att du förstår hur det kändes för den andra. Säg gärna vad du ska göra i stället nästa gång. Ett ”men” efteråt kan göra att förlåtet inte känns på riktigt. Den andra kan behöva lite tid.'},
      {h:'Konflikt eller mobbning?', p:'En [[konflikt]] är när två är osams och båda kan säga vad de tycker. [[Mobbning]] är när någon blir illa behandlad gång på gång och inte själv kan få stopp på det. Det kan vara slag och elaka ord, men också att någon blir utfryst, alltså aldrig får vara med. Mobbning är aldrig den utsattas fel.'},
      {h:'Vuxna i skolan måste hjälpa till', p:'Det står i lagen att alla som arbetar i skolan ska arbeta mot att elever blir illa behandlade. Du behöver inte vara säker på att det är mobbning. Berätta om det som hände, så är det de vuxnas ansvar att göra något åt det. Det gäller också om det är en vuxen på skolan som är elak mot dig. Berätta då för en annan vuxen. Fortsätter det? Säg till igen.'},
      {h:'Att vara ensam på rasten', p:'Nästan alla är ensamma någon rast. Ibland är det skönt och ibland gör det ont. Om du ofta är ensam fast du inte vill är det viktigt att berätta för en vuxen. Det är inget konstigt med dig.'}
    ],
    ord:{
      'konflikt':'När två eller flera är osams om något.',
      'mobbning':'När någon blir illa behandlad flera gånger och inte själv kan få stopp på det.'
    },
    quiz:[
      {p:'Två kompisar bråkar om reglerna i en lek. Båda är arga och båda säger vad de tycker. Vad är det?',
       opts:['En konflikt','Mobbning','Utfrysning'],
       fel:[['Mobbning','Mobbning händer gång på gång mot någon som inte kan få stopp på det. Är det så här?'],['Utfrysning','Utfrysning är när någon inte får vara med. Är det någon som lämnas utanför här?']],
       why:'Båda kan säga vad de tycker, och det gäller en lek som de är osams om. Då är det en konflikt. Sådant går ofta att reda ut.'},
      {p:'Vilket är ett bra förlåt?',
       opts:['Förlåt att jag knuffade dig. Det måste ha gjort ont.','Förlåt att jag knuffade dig, men det var du som började.','Förlåt om du tyckte att det var jobbigt att jag gjorde så.'],
       fel:[['Förlåt att jag knuffade dig, men det var du som började.','Läs det som kommer efter ”men”. Hur känns det för den som blev knuffad?'],['Förlåt om du tyckte att det var jobbigt att jag gjorde så.','Säger den här meningen vad personen gjorde?']],
       why:'Den meningen berättar vad som hände och visar att du förstår hur det kändes. Den lägger inte skulden på den andra.'},
      {p:'Några i klassen låter aldrig samma elev vara med. Ingen slår och ingen säger elaka ord. Kan det vara mobbning?',
       opts:['Ja, att bli utfryst gång på gång kan vara mobbning','Nej, mobbning är bara när någon slår eller knuffas','Nej, alla får ju bestämma själva vilka de leker med'],
       fel:[['Nej, mobbning är bara när någon slår eller knuffas','Kan det göra ont inuti även om ingen slår? Tänk på hur det känns för eleven.'],['Nej, alla får ju bestämma själva vilka de leker med','Man behöver inte leka med alla varje rast. Men vad händer när samma person alltid blir utanför?']],
       why:'Att alltid bli lämnad utanför gör ont. Berätta för en vuxen, även om ingen har slagits.'},
      {p:'Du ser att någon blir retad varje dag, men du vet inte om det räknas som mobbning. Vad är bra att göra?',
       opts:['Berätta för en vuxen vad du har sett','Vänta tills du är säker på att det är mobbning','Fråga dem som retas om de bara skojar'],
       fel:[['Vänta tills du är säker på att det är mobbning','Vad händer med den som blir retad medan du väntar?'],['Fråga dem som retas om de bara skojar','Kan man lita på svaret? Och vem har ansvaret för att det tar slut?']],
       why:'Du behöver inte veta vad det heter. Berätta vad du har sett. Sedan är det de vuxnas ansvar.'},
      {p:'Ni har just bråkat och du är jättearg. När är det bäst att prata om det?',
       opts:['När ni båda har lugnat er','Direkt, medan ni minns allt','Aldrig, det är bäst att glömma'],
       fel:[['Direkt, medan ni minns allt','Hur bra lyssnar man när man är som argast?'],['Aldrig, det är bäst att glömma','Ibland går det över. Men vad händer om någon av er fortfarande är ledsen?']],
       why:'När man är riktigt arg är det knepigt att lyssna. En paus hjälper båda att prata lugnare.'},
      {p:'Vad är skillnaden mellan att skvallra och att berätta för en vuxen?',
       opts:['Man berättar för att någon ska få hjälp','Det är samma sak, fast med olika ord','Man får bara berätta om det gäller en själv'],
       fel:[['Det är samma sak, fast med olika ord','Tänk på varför man säger det. Vill man att någon ska få skäll, eller vill man något annat?'],['Man får bara berätta om det gäller en själv','Vad kan du göra om en kompis är för rädd för att berätta själv?']],
       why:'När du berättar för att någon ska få hjälp eller vara trygg är det alltid okej, även om det gäller någon annan.'}
    ],
    scenarios:[
      {s:'Ni är tre som brukar vara tillsammans. I dag viskar de andra två och säger att du inte får vara med.', c:[
        ['Jag säger: ”Jag blir ledsen när ni viskar. Kan vi göra något alla tre?”', true, 'Det gör ont att hamna utanför. När du berättar hur det känns får de andra en chans att förstå och ändra sig.'],
        ['Jag försöker få en av dem att bara vara med mig i morgon.', false, 'Det är förståeligt att vilja ha en kompis på sin sida. Men då blir det någon annan som hamnar utanför, och bråket fortsätter.'],
        ['Jag gör något med andra i dag. Om det händer ofta berättar jag för en vuxen.', true, 'Bra att du tar hand om dig. Att vara tre kan vara knepigt, och en vuxen kan hjälpa er att prata om det.']]},
      {s:'Du och en kompis blev osams om en match på rasten. Du skrek något elakt som du ångrar.', c:[
        ['Jag låtsas som ingenting och hoppas att det går över.', false, 'Det kan kännas pinsamt att ta upp det. Ibland går det över, men din kompis kanske fortfarande är ledsen och undrar vad du tycker.'],
        ['Jag säger: ”Förlåt att jag skrek så. Jag var arg, men det var elakt.”', true, 'Det är modigt att säga förlåt. Du säger vad du gjorde, och det gör det enklare för kompisen att prata med dig igen.'],
        ['Jag berättar för de andra i laget att det var kompisens fel.', false, 'Man vill gärna att andra ska hålla med. Men då blir fler inblandade och bråket växer.']]},
      {s:'Du har varit ensam på rasten nästan varje dag den här veckan. Du vill ha någon att vara med.', c:[
        ['Jag gömmer mig på toaletten tills rasten är slut.', false, 'Det kan kännas skönt att slippa bli sedd. Men då märker ingen vuxen hur du har det, och du blir ännu mer ensam.'],
        ['Jag tänker att det är mig det är fel på.', false, 'Många tänker så när de är ensamma, och det gör ont. Men det är inte fel på dig. Berätta för en vuxen, så att du inte är ensam med tanken.'],
        ['Jag säger till rastvakten eller min lärare att jag ofta är ensam.', true, 'Det är starkt att berätta. Vuxna kan hjälpa till, till exempel genom att starta en lek där du kan vara med.']]},
      {s:'Några i klassen tar en elevs mössa varje dag och skrattar. Eleven ser ledsen ut.', c:[
        ['Jag berättar för en vuxen, även om eleven inte har bett mig om det.', true, 'Det är inte att skvallra. Någon blir illa behandlad gång på gång, och då måste vuxna i skolan hjälpa till.'],
        ['Jag går fram till eleven efteråt och frågar om hen vill vara med mig. Sedan säger vi till en vuxen.', true, 'Det kan betyda mycket att någon bryr sig. Och när en vuxen får veta behöver ni inte lösa det själva.'],
        ['Jag tittar bort, för annars kanske de börjar med mig.', false, 'Det är vanligt att bli rädd för det. Du behöver inte säga något till dem som retas. Men du kan berätta för en vuxen när de andra inte hör.']]},
      {s:'Någon i en annan klass hotar att slå dig efter skolan. Det har hänt förut.', c:[
        ['Jag går en annan väg hem och säger inget.', false, 'Det är klokt att vilja undvika bråk, men du ska inte behöva smyga hem. Det är inte ditt fel. En vuxen behöver veta så att det tar slut.'],
        ['Jag berättar för en vuxen på skolan innan jag går hem.', true, 'Det är läskigt att bli hotad, och du ska inte lösa det själv. En vuxen kan hjälpa dig att komma hem tryggt och ta tag i det som händer.'],
        ['Jag tar med mig kompisar så att vi är fler om det blir slagsmål.', false, 'Det kan kännas tryggare att vara fler. Men då kan fler bli skadade. Berätta för en vuxen i stället, så att det inte blir något slagsmål.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Vad gör en bra kompis, tycker du?','Tänk på en gång när några blev sams igen. Vad hjälpte?','Vad kan man säga till någon som står ensam på rasten?']}
  },
  {
    id:'grupptryck', title:'Grupptryck och att säga nej', badge:'Ne',
    lead:'Det är vanligt att vilja göra som de andra. Men du får säga nej, också till dina kompisar.',
    facts:[
      {h:'Vad är grupptryck?', p:'[[Grupptryck]] är när du känner att du måste göra som de andra, fast du inte vill. Ibland säger någon: ”Alla andra vågar!” Ibland säger ingen något, men det känns ändå. Nästan alla känner så någon gång, även vuxna.'},
      {h:'Olika sätt att säga nej', steps:['Säg det kort: ”Nej, jag vill inte.” Du behöver inte förklara varför.','Föreslå något annat: ”Vi kan väl spela fotboll i stället?”','Gå därifrån. Det är också ett nej.','Gå till en vuxen om någon tjatar, hotar eller tvingar dig.']},
      {h:'När någon säger ”Du vågar inte!”', p:'Fråga dig själv: Kan någon bli skadad? Kan någon bli ledsen? Skulle jag göra det om en vuxen såg på? Om det känns fel i magen är det ett bra skäl att låta bli. Det är också modigt att säga nej när andra säger ja.'},
      {h:'Rökning och vejp', p:'Cigaretter och många vejpar innehåller [[nikotin]]. Det är skadligt, och kroppen kan snabbt vilja ha mer. Därför får ingen sälja det till den som är under 18 år. Du får alltid säga nej. Har du redan provat kan du prata med skolsköterskan. Du kan få hjälp i stället för att vara ensam med det.'},
      {h:'Om någon vill att du ska göra ett uppdrag', p:'Ibland försöker någon få barn att göra något för pengar eller presenter, till exempel att lämna ett paket, gömma en sak eller förstöra något. Det kan vara någon du känner eller någon som skriver i ett spel eller en chatt. Det kan låta enkelt, men det är farligt. Säg nej och berätta för en vuxen direkt. Har du redan sagt ja kan du ändå berätta. Det är de vuxna som ska lösa det, inte du.'}
    ],
    ord:{
      'grupptryck':'Känslan av att man måste göra som de andra för att få vara med.',
      'nikotin':'Ett ämne som finns i tobak och i många vejpar. Det gör att kroppen vill ha mer och mer.'
    },
    quiz:[
      {p:'När är det grupptryck?',
       opts:['När du gör något du inte vill för att få vara med','När alla i gruppen tycker om samma lek och har roligt','När läraren bestämmer vilka som ska arbeta i grupp'],
       fel:[['När alla i gruppen tycker om samma lek och har roligt','Är det någon där som gör något fast hen inte vill?'],['När läraren bestämmer vilka som ska arbeta i grupp','Läraren delar in grupper. Men var kommer trycket ifrån när det är grupptryck?']],
       why:'Vid grupptryck känns det som att du måste, fast du egentligen inte vill. Att tycka om samma sak är inget grupptryck.'},
      {p:'En kompis frågar varför du inte vill vara med. Måste du förklara?',
       opts:['Nej, det räcker att säga att du inte vill','Ja, annars räknas det inte som ett riktigt nej','Ja, om det är din bästa kompis som frågar'],
       fel:[['Ja, annars räknas det inte som ett riktigt nej','Vad är det som bestämmer om ett nej gäller, förklaringen eller att du har sagt det?'],['Ja, om det är din bästa kompis som frågar','Vad gör en bra kompis när du säger att du inte vill?']],
       why:'Du får förklara om du vill, men du måste inte. Ett nej gäller ändå.'},
      {p:'Alla skrattar när någon blir retad. Du skrattar också, fast det känns fel. Vad kan den som blir retad tänka?',
       opts:['Att du tycker att det är okej','Att du skrattar åt något helt annat','Att du egentligen är på hens sida'],
       fel:[['Att du skrattar åt något helt annat','Hur ser det ut från den andras håll när alla skrattar samtidigt?'],['Att du egentligen är på hens sida','Kan den andra veta vad du tänker om du inte visar det?']],
       why:'Den andra kan bara se vad du gör, inte vad du tänker. Du kan visa det efteråt genom att gå fram till hen och berätta för en vuxen.'},
      {p:'Någon säger att du är feg om du inte klättrar upp på skolans tak. Vad stämmer?',
       opts:['Det kan vara modigt att säga nej','Det är fegt att bry sig om vad som är farligt','Det är okej om du bara gör det en enda gång'],
       fel:[['Det är fegt att bry sig om vad som är farligt','Vad kan hända om någon ramlar? Är det fegt att tänka på det?'],['Det är okej om du bara gör det en enda gång','Kan man skada sig även första gången?']],
       why:'Att klättra på tak är farligt, även en enda gång. Det krävs mod för att säga nej när andra tittar på.'},
      {p:'Vad stämmer om att vejpa?',
       opts:['Kroppen kan snabbt vilja ha mer','Det är bara farligt för vuxna','Det är ofarligt, för det är ingen riktig rök'],
       fel:[['Det är bara farligt för vuxna','Barnets kropp växer fortfarande. Tror du att den tål mer eller mindre än en vuxens?'],['Det är ofarligt, för det är ingen riktig rök','Vad är det i många vejpar som också finns i cigaretter?']],
       why:'Många vejpar innehåller nikotin. Det kan göra att kroppen snabbt vill ha mer, och då är det jobbigt att sluta.'},
      {p:'Du har sagt nej flera gånger, men de andra fortsätter att tjata och hota dig. Vad är bäst?',
       opts:['Gå därifrån och berätta för en vuxen','Göra som de säger, så att de slutar','Säga nej tills de tröttnar på att tjata'],
       fel:[['Göra som de säger, så att de slutar','Vad händer nästa gång om de märker att det fungerar att hota dig?'],['Säga nej tills de tröttnar på att tjata','Du har redan sagt nej. Vem kan hjälpa dig när någon hotar?']],
       why:'Tjat och hot är inte ditt fel, och du ska inte behöva lösa det ensam. En vuxen kan hjälpa dig.'}
    ],
    scenarios:[
      {s:'Några kompisar vill gå till affären på rasten, fast ni inte får lämna skolgården. De säger: ”Kom då, ingen märker det!”', c:[
        ['Jag följer med, för annars kanske de går utan mig nästa gång också.', false, 'Man vill gärna vara med. Men om något händer på vägen vet ingen vuxen var ni är.'],
        ['Jag säger: ”Nej, jag stannar. Vi ses när ni kommer tillbaka.”', true, 'Kort och vänligt. Du säger nej till att gå, inte till att vara kompisar. Säg till rastvakten om de går, så att någon vet var de är.'],
        ['Jag säger: ”Vi kan väl gå efter skolan i stället?”', true, 'Smart att föreslå något annat. Fråga en vuxen hemma först, så kanske ni kan göra det tillsammans utan att bryta mot reglerna.']]},
      {s:'Några har sett en film på nätet där man ska göra något farligt. De vill att du ska prova medan de filmar.', c:[
        ['Jag säger att jag kan filma i stället, så slipper jag göra det.', false, 'Det känns kanske som en bra lösning. Men då kan någon annan bli skadad, och när någon filmar vågar man ofta mer än man borde.'],
        ['Jag gör det snabbt, så att de slutar tjata.', false, 'Tjat är jobbigt, och man vill att det ska ta slut. Men en skada kan komma på en sekund, även om man är snabb.'],
        ['Jag säger nej och hämtar en vuxen om de börjar ändå.', true, 'Det är modigt, för det är pinsamt att vara den som säger stopp. Du kan hindra att någon gör sig illa. Har någon skadat sig allvarligt ringer man 112.']]},
      {s:'Din kompis vill att ni ska låtsas att ni inte hör när en elev i klassen pratar. ”Det är bara på skoj”, säger hen.', c:[
        ['Jag svarar eleven som vanligt när hen pratar med mig.', true, 'Du behöver inte hålla ett tal. Att bara svara som vanligt visar att du inte är med på det. Fortsätter det är det bra att berätta för en vuxen.'],
        ['Jag är med lite grann, men jag säger inget elakt.', false, 'Det är knepigt att gå emot en kompis. Men den som ingen svarar kan bli väldigt ledsen, även om ingen säger ett elakt ord.'],
        ['Jag säger till kompisen: ”Det där känns inte snällt. Jag vill inte vara med på det.”', true, 'Modigt sagt. Kanske har kompisen inte tänkt på hur det känns. Du kan också berätta för en vuxen.']]},
      {s:'Ett äldre barn håller fram en vejp efter skolan och säger: ”Prova, alla gör det.”', c:[
        ['Jag provar en gång så att hen slutar fråga.', false, 'Man kan bli nervös när någon äldre frågar, och man kan vilja få det överstökat. Men alla gör inte det, och kroppen kan snabbt vilja ha mer.'],
        ['Jag säger ”Nej tack”, går därifrån och berättar för en vuxen.', true, 'Du behöver inte förklara något. Det är bra att en vuxen får veta, för ingen ska ge vejp till barn.'],
        ['Jag tar emot den och slänger den sedan.', false, 'Smart tänkt att slippa bråk. Men då kan hen tro att du vill ha, och fråga igen. Ett kort nej är tydligare.']]},
      {s:'På träningen vill de andra att du ska ta en sak från en lagkompis väska och gömma den. Alla tittar på dig.', c:[
        ['Jag säger: ”Nej, det är inte kul för hen”, och fortsätter byta om.', true, 'Det är jobbigt när alla tittar. När du gör något annat direkt blir det tydligt att du menar det.'],
        ['Jag gör det och lägger tillbaka saken senare.', false, 'Du vill nog inte vara elak. Men lagkompisen vet inte att saken kommer tillbaka och kan bli både orolig och ledsen.'],
        ['Jag går ut till tränaren och säger att något är på gång.', true, 'Bra. Tränaren kan stoppa det innan någon blir ledsen. Du kan be tränaren att inte säga att det var du som berättade.']]}
    ],
    exercise:{type:'reflect', title:'Hitta ditt nej', questions:['Vilken mening kan du säga när du inte vill? Säg den högt några gånger.','Vad kan du föreslå i stället när kompisar vill göra något som känns fel?','Vilka i din närhet lyssnar när du säger nej?']}
  },
  {
    id:'natet', title:'Livet på nätet', badge:'Nä',
    lead:'Spel, filmer och chattar kan vara jätteroliga. Här får du veta vad du kan göra när något känns fel.',
    facts:[
      {h:'Bilder på dig och andra', p:'Fråga alltid innan du lägger upp eller skickar en bild på någon annan. Ett nej är ett nej. En bild som har skickats kan sparas och spridas av andra. Ingen får be dig om bilder på din kropp eller tjata om det. Händer det är det aldrig ditt fel. Berätta för en vuxen, även om du redan har skickat en bild. Får du en sådan bild på någon annan: skicka den inte vidare och ta ingen skärmdump av den, utan säg till en vuxen. Säg också till en vuxen direkt om någon hotar att visa en bild på dig för andra.'},
      {h:'Någon du bara känner från ett spel', p:'Det kan vara kul att spela med andra. Men du kan inte veta säkert vem det är, även om ni har spelat länge. Berätta för en vuxen om någon vill ha bilder, vill att ni ska träffas, ger dig gåvor eller säger att ni ska hålla det [[hemligt|hemlighet]]. Träffa aldrig någon från nätet på egen hand.'},
      {h:'Om någon är elak mot dig', steps:['Du behöver inte svara.','Spara det som har skrivits, till exempel med en [[skärmdump]].','Visa en vuxen som du litar på.','Blockera och anmäl personen i appen eller spelet. En vuxen kan hjälpa dig.']},
      {h:'Lösenord och köp', p:'Ett lösenord är som en nyckel. Dela det inte med kompisar, inte ens med den bästa. Det är okej om en vuxen hemma har det. Köp i spel kostar riktiga pengar, även när de heter mynt eller diamanter. Fråga en vuxen innan du köper något.'}
    ],
    ord:{
      'hemlighet':'En bra hemlighet gör någon glad, till exempel en present. En dålig hemlighet gör dig rädd eller orolig. Den ska du berätta för en vuxen.',
      'skärmdump':'En bild av det som syns på skärmen. Den visar vad någon har skrivit.'
    },
    extraHelp:'Polisen: om någon har hotat dig eller velat ha bilder på din kropp kan du och en vuxen ringa polisen på 114 14. Är det bråttom och någon är i fara ringer ni 112. Ditt Ecpat: ring 020-112 100 om det gäller bilder på din kropp eller någon som tjatar om sådana bilder. Du behöver inte säga vem du är. De har stängt på natten och på helgen, men BRIS har alltid öppet: 116 111.',
    quiz:[
      {p:'Du har tagit en rolig bild på en kompis. När är det okej att skicka den i klasschatten?',
       opts:['När kompisen har sagt ja till det','När bilden är snäll och alla skrattar','När bara klassen kan se den'],
       fel:[['När bilden är snäll och alla skrattar','Vem vet bäst om bilden känns okej, du eller den som är på bilden?'],['När bara klassen kan se den','Kan någon i klassen spara bilden eller skicka den vidare?']],
       why:'Den som är på bilden ska få säga ja eller nej. Fråga varje gång, för svaret kan bli olika för olika bilder.'},
      {p:'Någon i ett spel säger: ”Berätta inte för någon vuxen att vi pratar.” Vad är bra att tänka?',
       opts:['Det är en varning. Jag berättar för en vuxen','Det visar att hen litar på mig mer än på andra','Det är okej om vi har spelat länge ihop'],
       fel:[['Det visar att hen litar på mig mer än på andra','Det kan kännas så. Men varför vill någon att vuxna inte ska veta?'],['Det är okej om vi har spelat länge ihop','Kan du veta säkert vem det är, även efter lång tid?']],
       why:'Den som vill att du ska ha hemligheter för vuxna kan vilja dig illa. Du har inte gjort något fel. Berätta för en vuxen som du litar på.'},
      {p:'Din bästa kompis vill ha ditt lösenord för att hjälpa dig i ett spel. Vad är klokast?',
       opts:['Säga nej, även om ni är bästa vänner','Ge det och byta lösenord nästa vecka','Ge det om du får kompisens lösenord'],
       fel:[['Ge det och byta lösenord nästa vecka','Vad kan hända med ditt konto under veckan?'],['Ge det om du får kompisens lösenord','Blir ditt lösenord tryggare av att du också får ett?']],
       why:'Ett lösenord kan spridas av misstag. Du kan säga: ”Jag delar det inte med någon.” Ni kan spela tillsammans ändå.'},
      {p:'Någon skriver elaka saker till dig i en chatt. Varför är det bra att spara det?',
       opts:['Då kan en vuxen se vad som har hänt','Då kan du skicka det vidare till andra','Då kan du svara likadant senare'],
       fel:[['Då kan du skicka det vidare till andra','Blir det bättre eller större om många får se det?'],['Då kan du svara likadant senare','Vad brukar hända när båda skriver elaka saker?']],
       why:'En skärmdump visar precis vad som skrevs. Det hjälper den vuxna att hjälpa dig.'},
      {p:'Ett barn har skickat en bild på sig själv till någon som tjatade. Nu mår barnet dåligt. Vems fel är det?',
       opts:['Den som tjatade har gjort fel','Barnet, för hen skickade ju bilden','Bådas, för de skrev till varandra'],
       fel:[['Barnet, för hen skickade ju bilden','Vem var det som tjatade och ville ha bilden?'],['Bådas, för de skrev till varandra','Är det fel att chatta? Vem gjorde något som inte är okej?']],
       why:'Ansvaret ligger hos den som tjatade. Barnet kan berätta för en vuxen och få hjälp, även om bilden redan är skickad.'},
      {p:'I ett spel kostar en ny dräkt 500 mynt. Varför är det bra att fråga en vuxen först?',
       opts:['Mynten kan kosta riktiga pengar','Spelet slutar fungera annars','Man måste vara vuxen för att köpa dräkter'],
       fel:[['Spelet slutar fungera annars','Går det att spela utan dräkten? Vad är det mynten egentligen köps med?'],['Man måste vara vuxen för att köpa dräkter','Många barn har dräkter i spel. Men hur får man fler mynt när de tar slut?']],
       why:'Mynt i spel köps ofta med riktiga pengar. Det är knepigt att se hur mycket det blir. Därför är det bra att fråga först.'}
    ],
    scenarios:[
      {s:'I klasschatten börjar flera skriva elaka saker om en elev i klassen.', c:[
        ['Jag tar en skärmdump och visar en vuxen.', true, 'Bra. Det är jobbigt att läsa sådant. När en vuxen får se vad som skrivs kan hen hjälpa till att stoppa det.'],
        ['Jag skriver till eleven: ”Det de skriver är inte okej.” Sedan berättar jag för en vuxen.', true, 'Det betyder mycket att någon bryr sig. Och med en vuxen behöver ni inte lösa det själva.'],
        ['Jag skickar en skrattande emoji, för det gör alla andra.', false, 'Det går snabbt att göra som de andra. Men för eleven ser det ut som att du också tycker att det är roligt.']]},
      {s:'Du har spelat länge med någon som säger att hen är 12 år. Nu vill hen att ni ska träffas och att du inte ska berätta det för någon.', c:[
        ['Jag följer med om vi träffas där det finns mycket folk.', false, 'Det är roligt att ha en spelkompis, och du försöker tänka på säkerheten. Men du kan inte veta vem som kommer. Träffa aldrig någon från nätet på egen hand.'],
        ['Jag berättar för en vuxen och visar vad hen har skrivit.', true, 'Precis rätt. Du har inte gjort något fel. Den vuxna kan hjälpa dig att avgöra vad ni ska göra nu.'],
        ['Jag ber om en bild, så att jag ser att hen är 12.', false, 'Det är klokt att du är osäker. Men en bild kan vara på någon annan. Visa en vuxen vad hen har skrivit i stället.']]},
      {s:'Någon du chattar med vill ha en bild på din kropp. Hen säger att alla gör så och blir sur när du inte svarar.', c:[
        ['Jag skickar en bild så att hen slutar tjata.', false, 'Tjat kan göra att man vill få slut på det. Men ofta kommer det mer tjat efteråt. Om det redan har hänt är det inte ditt fel, och en vuxen kan hjälpa dig.'],
        ['Jag blockerar hen och säger ingenting till någon.', false, 'Bra att du vill få stopp på det. Men det här ska du inte bära själv. En vuxen behöver veta, för personen kan göra så mot andra barn också.'],
        ['Jag slutar svara, sparar chatten och visar en vuxen.', true, 'Det är modigt att berätta, för det kan kännas pinsamt. Hen gör fel, inte du. Den vuxna kan hjälpa dig att blockera och prata med polisen.']]},
      {s:'En klasskompis lägger upp en bild på dig som du inte tycker om.', c:[
        ['Jag säger: ”Ta bort bilden, jag vill inte att den ligger ute.”', true, 'Det är okej att säga till. Kanske förstod klasskompisen inte hur det kändes. Tas den inte bort kan du be en vuxen om hjälp.'],
        ['Jag lägger upp en ful bild på hen, så att vi blir lika.', false, 'Det är vanligt att vilja ge igen när man är arg eller ledsen. Men då är det två som mår dåligt, och två bilder som sprids.'],
        ['Jag visar bilden för en vuxen och ber om hjälp.', true, 'Bra. Du behöver inte prata med klasskompisen själv. En vuxen kan prata med hen och hjälpa till så att bilden tas bort.']]},
      {s:'Du råkade köpa något i ett spel för riktiga pengar. Du är rädd att någon ska bli arg.', c:[
        ['Jag tar bort spelet så att ingen märker det.', false, 'Det är vanligt att vilja gömma något när man är rädd. Men köpet finns kvar, och oron växer ofta när man är ensam med den.'],
        ['Jag berättar för en vuxen som jag litar på så fort jag kan.', true, 'Det är modigt. Många har råkat ut för det här. Ibland går det att ångra köpet, och då är det bra att vara snabb.'],
        ['Jag väntar och ser om någon säger något.', false, 'Man hoppas att det ska ordna sig. Men det kan bli enklare att ångra köpet om en vuxen får veta snabbt.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Vad tycker du är roligast att göra på nätet?','Hur vill du att andra ska göra innan de lägger upp en bild på dig?','Vilken vuxen skulle du berätta för om något på nätet kändes fel?']}
  },
  {
    id:'studieteknik', title:'Studieteknik', badge:'St',
    lead:'Att lära sig saker går att öva på. Här får du knep för läxor och prov.',
    facts:[
      {h:'Testa dig själv', p:'Läs först. Stäng sedan boken och berätta eller skriv vad du minns. Titta efter vad du missade. Forskning visar att man ofta minns mer när man testar sig själv än när man bara läser om samma text. Det kan kännas jobbigare, men det är då du övar minnet.'},
      {h:'Lite i taget', p:'Öva hellre 10 minuter i tre dagar än 30 minuter på en enda kväll. När du kommer tillbaka till något flera gånger fastnar det bättre. Så här kan du göra med glosor: några i dag, några i morgon och alla en gång till dagen efter.'},
      {h:'Så gör du ett kort pass', steps:['Bestäm vad du ska göra, till exempel fem uppgifter.','Lägg undan mobilen och stäng av andra skärmar.','Arbeta i 10–15 minuter.','Ta en [[paus]] och rör på dig. Ta sedan ett pass till om det behövs.']},
      {h:'Sömnen hjälper dig', p:'När du sover arbetar hjärnan vidare med det du har lärt dig. De flesta barn i din ålder behöver sova 9–11 timmar per dygn, men alla är olika. Sover du ofta dåligt kan du prata med skolsköterskan.'},
      {h:'Om det inte går att göra läxan hemma', p:'Det kan vara stökigt hemma, eller så finns det ingen som kan hjälpa till. Det är inte ditt fel. Säg till din lärare. Fråga om du kan få [[läxhjälp]] eller göra läxan i skolan.'}
    ],
    ord:{
      'paus':'En kort stund när du vilar från uppgiften, till exempel fem minuter.',
      'läxhjälp':'En tid när en vuxen hjälper till med läxor, till exempel i skolan eller på biblioteket.'
    },
    quiz:[
      {p:'Du har läst en text om vikingar. Vad hjälper dig mest att minnas den?',
       opts:['Stänga boken och berätta allt du minns','Läsa samma text fyra gånger i rad direkt','Stryka under nästan alla meningar i texten'],
       fel:[['Läsa samma text fyra gånger i rad direkt','Då känns texten bekant. Men hur märker du om du minns den utan boken?'],['Stryka under nästan alla meningar i texten','Om nästan allt är understruket, vad har du då övat på?']],
       why:'När du berättar utan boken övar du på att minnas. Du märker också vad du behöver läsa en gång till.'},
      {p:'Du har 12 glosor till fredag. I dag är det tisdag. Vilken plan är bäst?',
       opts:['Öva en liten stund varje dag','Öva alla länge på torsdag kväll','Öva alla i dag och sedan vila'],
       fel:[['Öva alla länge på torsdag kväll','Vad händer om du blir trött den kvällen eller får något annat att göra?'],['Öva alla i dag och sedan vila','Hur många tror du att du minns på fredag om du inte ser dem igen?']],
       why:'Lite varje dag gör att du får tänka på orden flera gånger. Då fastnar de bättre.'},
      {p:'Du ska göra läxan och mobilen ligger bredvid och plingar. Vad är bäst att göra med den?',
       opts:['Lägga den i ett annat rum tills du tar paus','Vända på den så att skärmen inte syns','Svara snabbt varje gång och fortsätta'],
       fel:[['Vända på den så att skärmen inte syns','Hör du fortfarande när den plingar?'],['Svara snabbt varje gång och fortsätta','Vad händer med det du höll på att tänka när du svarar?']],
       why:'Då blir du inte avbruten. Du kan titta på den i pausen i stället.'},
      {p:'Varför är det bra att sova ordentligt före ett prov?',
       opts:['Hjärnan arbetar vidare med det du har lärt dig','Man behöver inte öva om man sover länge nog','Man blir klar med provet snabbare än alla andra'],
       fel:[['Man behöver inte öva om man sover länge nog','Sömnen hjälper dig att minnas. Men vad behöver du ha gjort först?'],['Man blir klar med provet snabbare än alla andra','Är det bråttom på ett prov? Vad är sömnen bra för när det gäller minnet?']],
       why:'Under sömnen arbetar hjärnan med det du har övat på. Du blir också piggare och kan tänka klarare.'},
      {p:'Du testar dig själv och minns bara hälften. Vad betyder det?',
       opts:['Nu vet du vad du ska öva mer på','Du har övat på fel sätt och får börja om','Du är inte bra på det här'],
       fel:[['Du har övat på fel sätt och får börja om','Du minns redan hälften. Behöver du öva på allt igen?'],['Du är inte bra på det här','Säger ett test under övningen hur bra du kan bli?']],
       why:'Det är bra att upptäcka det innan provet. Då kan du öva på det som fattas.'},
      {p:'Du sitter med läxan och orkar inte tänka längre. Vad hjälper ofta?',
       opts:['En kort paus där du rör på dig lite','Att fortsätta tills allt är klart','Att titta på film i en timme'],
       fel:[['Att fortsätta tills allt är klart','Hur bra tänker du när du är riktigt trött?'],['Att titta på film i en timme','Hur känns det att börja med läxan igen efter en så lång stund?']],
       why:'En kort paus gör att du orkar mer. Är den lagom kort är det också enklare att komma igång igen.'}
    ],
    scenarios:[
      {s:'Du har ett prov på torsdag och vet inte var du ska börja.', c:[
        ['Jag väntar till kvällen före, för då vet jag att det är allvar.', false, 'Det är vanligt att skjuta upp det som känns stort. Men då hinner du inte fråga om det är något du inte förstår.'],
        ['Jag frågar läraren vad som är viktigast och gör en plan.', true, 'Bra början. När du vet vad som är viktigast känns det mindre. Du kan göra en plan i sista steget i det här temat.'],
        ['Jag delar upp det och tar en liten del varje dag.', true, 'Små delar är enklare att komma igång med. Och du hinner komma tillbaka till det du har glömt.']]},
      {s:'Du ska göra läxan, men en kompis vill att du ska spela nu.', c:[
        ['Jag spelar först och gör läxan när jag ska sova.', false, 'Det är roligare att spela, så klart. Men sent på kvällen är man trött, och då tar läxan ofta längre tid.'],
        ['Jag gör läxan samtidigt som jag spelar.', false, 'Det låter smart att göra båda. Men hjärnan får hoppa fram och tillbaka, så både läxan och spelet går sämre.'],
        ['Jag skriver: ”Jag kan om 20 minuter.” Sedan gör jag läxan först.', true, 'Då får du båda. Det kan också kännas skönare att spela när läxan är klar.']]},
      {s:'Du har läst sidan till NO-läxan tre gånger, men du minns nästan ingenting.', c:[
        ['Jag stänger boken och försöker berätta en sak som jag minns.', true, 'Bra! Det gör inget om det bara blir en sak. Titta i boken, stäng den och försök minnas en till.'],
        ['Jag läser den en fjärde gång på samma sätt.', false, 'Du kämpar verkligen. Men att läsa om en gång till ger ofta inte så mycket. Prova att testa dig själv i stället.'],
        ['Jag berättar för läraren att jag har läst, men inte förstår.', true, 'Bra att säga till. Ibland är texten krånglig. Läraren kan förklara den på ett annat sätt.']]},
      {s:'Det är stökigt hemma på kvällarna, och du hinner nästan aldrig göra läxan.', c:[
        ['Jag säger att jag glömde läxan, för det känns pinsamt.', false, 'Det är förståeligt att inte vilja berätta. Men då kan läraren inte veta att du behöver något annat än en påminnelse.'],
        ['Jag säger till läraren att det inte fungerar för mig att göra läxor hemma.', true, 'Bra att du berättar. Du behöver inte säga allt. Läraren kan hjälpa dig att hitta en annan tid eller plats.'],
        ['Jag sitter uppe på natten när det är tyst.', false, 'Du försöker verkligen ta ansvar. Men du behöver sova för att orka dagen efter. Det här ska du inte behöva lösa själv.']]},
      {s:'Det är kvällen före provet. Du är nervös och ligger och tänker på allt du inte kan.', c:[
        ['Jag skriver ner det jag tänker på och försöker sova.', true, 'Det är vanligt att vara nervös före ett prov. När tankarna står på papper kan det kännas lugnare i huvudet.'],
        ['Jag berättar för en vuxen att jag är nervös.', true, 'Det kan kännas mindre när man säger det högt. Är du ofta så här orolig kan ni prata med läraren eller skolsköterskan.'],
        ['Jag tänder lampan och pluggar till midnatt.', false, 'Man vill göra allt man kan. Men när du är trött är det knepigare att tänka på provet. Nu gör sömnen mest nytta.']]}
    ],
    exercise:{type:'plan', title:'Gör en plan för provet', min:'10–15'}
  },
  {
    id:'vagafel', title:'Våga göra fel', badge:'Vå',
    lead:'Alla som lär sig något nytt gör fel ibland. Ett fel visar vad du kan titta på nästa gång.',
    facts:[
      {h:'Fel är information', p:'Ett fel svar säger inte att du är dålig. Det ger dig [[information]]: ”Här tog det stopp.” Räknade du plus i stället för minus? Då vet du precis vad du ska titta på. Därför är det klokt att titta på sina fel i stället för att gömma dem.'},
      {h:'Djuren måste också försöka igen', p:'Lejon och vargar är skickliga jägare. Ändå misslyckas de för det mesta. Forskare har sett att ett lejon som jagar ensamt lyckas ungefär en gång på sex försök. För vargar är det ungefär en gång på sju. Det kan bli olika på olika platser, men alla behöver många försök.'},
      {h:'När du har fastnat', steps:['Läs uppgiften en gång till. Vad ska du ta reda på?','Börja med ett litet steg som du kan.','Prova, även om du är osäker.','Tar det stopp? Titta på en [[ledtråd]] eller fråga någon.']},
      {h:'Lägg till ordet ”än”', p:'Säg ”Jag kan inte det här än” i stället för ”Jag kan inte”. Ordet ”än” påminner dig om att du kan fortsätta öva. Och om någon annan gör fel: skratta inte, utan låt hen försöka igen. Då vågar fler.'}
    ],
    ord:{
      'information':'Något som du får veta och kan ha nytta av.',
      'ledtråd':'En liten hjälp på vägen. Den säger inte hela svaret.'
    },
    quiz:[
      {p:'Du får tillbaka en uppgift och ser ett fel. Vad kan felet visa?',
       opts:['Vilket steg du kan öva mer på','Att du inte passar för ämnet','Att du måste arbeta fortare'],
       fel:[['Att du inte passar för ämnet','Kan ett enda fel berätta allt om vad du kan lära dig?'],['Att du måste arbeta fortare','Blir det färre fel om man skyndar sig?']],
       why:'Felet visar var det tog stopp. Då vet du var du kan börja nästa gång.'},
      {p:'Ungefär hur ofta lyckas ett lejon som jagar ensamt?',
       opts:['En gång på sex försök','Fem gånger på sex försök','Nästan varje gång'],
       fel:[['Fem gånger på sex försök','Tänk på vad du läste om djuren. Misslyckas lejonet sällan eller ofta?'],['Nästan varje gång','Lejonet är starkt, men bytet är snabbt. Vad läste du om hur ofta det går bra?']],
       why:'Lejonet misslyckas alltså de flesta gångerna. Det försöker igen ändå.'},
      {p:'Vad händer när du säger ”Jag kan inte det här än”?',
       opts:['Du påminner dig om att du kan öva mer','Du lovar att du ska kunna det i morgon','Du visar läraren att uppgiften är för krånglig'],
       fel:[['Du lovar att du ska kunna det i morgon','Säger ordet ”än” när du ska kunna det?'],['Du visar läraren att uppgiften är för krånglig','Vem är det du pratar med när du säger så? Vad vill du påminna om?']],
       why:'Ordet ”än” betyder att du inte är klar. Det kan ta en dag eller längre, och det är okej.'},
      {p:'En klasskompis svarar fel högt, och någon skrattar. Vad kan det leda till?',
       opts:['Att färre vågar svara nästa gång','Att klasskompisen lär sig snabbare','Att alla lyssnar bättre på läraren'],
       fel:[['Att klasskompisen lär sig snabbare','Hur känns det att bli skrattad åt? Tänker man bättre då?'],['Att alla lyssnar bättre på läraren','Vad tror du att de andra tänker på när någon skrattar?']],
       why:'När någon skrattar blir fler rädda för att svara. När alla får göra fel i lugn och ro vågar fler vara med.'},
      {p:'Du ska be om hjälp med en uppgift där det har blivit fel. Vad är bra att visa?',
       opts:['Hur du har tänkt, även det som blev fel','Bara uppgiften, så att ingen ser felet','Det rätta svaret, om du har sett det i facit'],
       fel:[['Bara uppgiften, så att ingen ser felet','Hur kan den som hjälper dig veta var det tog stopp?'],['Det rätta svaret, om du har sett det i facit','Visar svaret hur du har tänkt?']],
       why:'När någon ser hur du har tänkt blir det tydligt var det tog stopp. Då kan du få rätt hjälp.'},
      {p:'Du är osäker på svaret på en fråga. Varför är det bra att prova ändå?',
       opts:['Du får veta mer om vad du kan','Läraren blir besviken annars','Det blir oftast rätt när man gissar'],
       fel:[['Läraren blir besviken annars','Övar du för lärarens skull? Vad får du själv ut av att prova?'],['Det blir oftast rätt när man gissar','Ibland blir det rätt, ibland fel. Vad kan du lära dig i båda fallen?']],
       why:'Blir det rätt vet du det. Blir det fel vet du vad du kan titta på. Du lär dig något i båda fallen.'}
    ],
    scenarios:[
      {s:'Du får tillbaka ett matteprov med många fel. Det bränner bakom ögonen.', c:[
        ['Jag slänger provet i papperskorgen.', false, 'Det gör ont när det inte går som man vill, och man vill slippa se det. Men provet kan visa vad du behöver öva på. Lägg undan det en stund i stället.'],
        ['Jag väntar tills jag är lugnare. Sedan tittar jag på ett av felen.', true, 'Bra att du ger dig själv tid. Du behöver inte titta på allt. Ett fel i taget räcker.'],
        ['Jag ber läraren gå igenom en uppgift med mig.', true, 'Bra. Läraren kan visa var det blev fel. Du kan också säga att du blev ledsen.']]},
      {s:'Ni ska läsa högt på engelskan. Du är rädd att du ska säga fel och att någon ska skratta.', c:[
        ['Jag läser ändå. Blir det fel försöker jag igen.', true, 'Det är modigt när man är nervös. Alla som lär sig ett språk säger fel ibland.'],
        ['Jag säger att jag har ont i halsen.', false, 'Det är förståeligt att vilja slippa. Men då är oron ofta kvar nästa gång. Läraren kan hjälpa dig om hen vet hur det känns.'],
        ['Jag säger till läraren före lektionen att jag är nervös.', true, 'Bra att berätta. Ni kan hitta ett sätt som känns bättre, till exempel att läsa för en kompis först.']]},
      {s:'Du har försökt lösa samma uppgift fyra gånger, och det blir fel varje gång.', c:[
        ['Jag skriver av svaret från den som sitter bredvid.', false, 'Man blir trött när det inte går, och då vill man bara bli klar. Men då vet varken du eller läraren var det tog stopp.'],
        ['Jag tänker att jag är dålig på det här och ger upp.', false, 'Många tänker så när de har kämpat länge. Men fyra försök visar att du inte ger dig så snabbt. Nu är det dags att få hjälp.'],
        ['Jag visar läraren hur jag har tänkt och frågar var det blir fel.', true, 'Precis. Kanske är det bara ett litet steg som ställer till det. Fyra försök är mycket kämpat.']]},
      {s:'Du missar en straff på träningen, och en lagkompis suckar högt.', c:[
        ['Jag vill inte skjuta fler straffar någon gång.', false, 'Det är jobbigt när någon suckar, och då vill man slippa. Men alla som skjuter straffar missar ibland. Du får prova igen när du vill.'],
        ['Jag tar ett andetag och frågar tränaren hur jag kan träna på det.', true, 'Bra. Du gör något av missen. Berätta också för tränaren om någon ofta suckar eller säger tråkiga saker.'],
        ['Jag säger argt att lagkompisen är sämre än jag.', false, 'Det är vanligt att vilja säga något tillbaka när man blir sårad. Men då är ni två som är ledsna. Du kan säga: ”Det hjälper inte när du suckar.”']]},
      {s:'En klasskompis svarar fel på en fråga och några fnissar. Hen blir röd i ansiktet.', c:[
        ['Jag säger till hen efteråt: ”Jag tyckte att det var modigt att du svarade.”', true, 'Några snälla ord kan göra stor skillnad. Då vågar din klasskompis kanske svara igen.'],
        ['Jag fnissar lite också, för det var ju roligt.', false, 'Man kan börja fnissa utan att mena något elakt. Men den som svarade vet inte det och kan bli rädd för att svara igen.'],
        ['Jag berättar för läraren om det händer ofta.', true, 'Bra. Alla ska kunna svara fel utan att någon skrattar. Det är lärarens ansvar att hjälpa klassen med det.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Vad kan du i dag som du inte kunde när du var liten? Hur lärde du dig det?','Vad skulle du säga till en kompis som är ledsen över ett fel?','Vad vill du kunna som du inte kan än? Vad är ett litet första steg?']}
  }
];
