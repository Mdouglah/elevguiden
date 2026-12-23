/* ==========================================================
   ELEVGUIDEN – LIVET I SKOLAN, ÅRSKURS 7–9
   Formen står överst i innehall/livsteman.js.
   Första alternativet i varje fråga är rätt (appen blandar).
   ========================================================== */
LIVSTEMAN['7-9'] = [
  {
    id:'hjalp', title:'Att be om hjälp', badge:'Hj',
    lead:'Alla behöver hjälp ibland. Att be om det är att ta ansvar, inte att vara svag.',
    facts:[
      {h:'Vem gör vad på skolan?', list:[
        ['Mentorn','Ofta din första kontakt. Mentorn vet hur det går för dig i skolan och kan hjälpa dig att prata med andra lärare.'],
        ['Ämnesläraren','Fråga när du inte förstår en uppgift, behöver mer tid eller vill veta vad som krävs i ämnet.'],
        ['Kuratorn','Dit kan du gå om du är ledsen, orolig eller arg, om något är jobbigt med kompisar eller hemma, eller om du bara behöver prata.'],
        ['Skolsköterskan','För frågor om hälsa, sömn, ont i magen eller huvudet, eller när kroppen inte känns bra.'],
        ['Specialpedagogen','Hjälper till när skolarbetet är tungt länge, till exempel med läsning, skrivning eller koncentration.']
      ]},
      {h:'Så ber du om hjälp', steps:['Välj ett lugnt tillfälle, till exempel efter lektionen, eller skriv ett meddelande.','Säg kort vad det gäller. Du behöver inte berätta allt på en gång.','Säg vad du behöver, om du vet det: en förklaring, mer tid eller någon att prata med.','Får du ingen hjälp? Fråga igen, eller gå till en annan vuxen. Det är inte ditt fel om den första inte förstod.']},
      {h:'Vad händer när jag berättar?', p:'Kuratorn och skolsköterskan har [[tystnadsplikt]]. De får inte berätta vidare hur som helst. Men om någon som arbetar på skolan misstänker att ett barn far illa måste hen göra en [[orosanmälan]]. Den är till för att du ska få hjälp, inte för att straffa dig. Vad dina föräldrar får veta beror bland annat på hur gammal du är och vad det gäller. Fråga innan du berättar: ”Vad händer med det jag säger till dig? Får någon hemma veta det?” Är du rädd för att någon hemma ska få veta, så säg det först av allt.'},
      {h:'När det är allvarligt', p:'Ingen får slå, hota eller kränka dig, eller göra något sexuellt mot dig som du inte vill. Det gäller också någon i din familj. Det är aldrig ditt fel. Du kan också behöva hjälp om någon hemma dricker för mycket, mår mycket dåligt eller gör dig rädd. Berätta för en vuxen som du litar på, på skolan eller någon annanstans. Detsamma gäller om du själv har mått dåligt i flera veckor eller har tankar på att skada dig eller inte vilja leva. Vänta inte då, utan berätta i dag. Är det fara just nu: ring 112.'},
      {h:'När en kompis mår dåligt', steps:['Fråga hur det är, och lyssna. Du behöver inte ha några svar.','Säg att du bryr dig och att du vill att hen ska få hjälp.','Lova inte att hålla det hemligt om du är orolig för att hen kan bli skadad.','Berätta för en vuxen, eller gå dit tillsammans. Är det fara just nu: ring 112. Ansvaret är de vuxnas, inte ditt.']}
    ],
    ord:{
      'tystnadsplikt':'En regel i lagen som säger att den du pratar med inte får berätta vidare hur som helst. Det finns undantag, till exempel när ett barn kan fara illa.',
      'orosanmälan':'När någon berättar för socialtjänsten att ett barn kan ha det dåligt. Socialtjänsten tar då reda på om barnet och familjen behöver hjälp.'
    },
    quiz:[
      {p:'Du har ofta ont i magen och sover dåligt. Vem på skolan arbetar särskilt med sådant?', opts:['Skolsköterskan','Specialpedagogen','Ämnesläraren'], fel:[
        ['Specialpedagogen','Specialpedagogen arbetar mest med lärande. Vem arbetar med kropp och hälsa?'],
        ['Ämnesläraren','Läraren kan lyssna, men vem på skolan arbetar med just hälsa?']],
        why:'Skolsköterskan kan mycket om sömn, värk och hälsa. Du kan också börja hos någon annan vuxen, som visar dig rätt.'},
      {p:'Vad betyder det att kuratorn har tystnadsplikt?', opts:['Kuratorn får inte berätta vidare hur som helst, men måste agera om ett barn far illa','Kuratorn får aldrig berätta något för någon, oavsett vad det handlar om och hur allvarligt det är','Kuratorn berättar allt för mentorn'], fel:[
        ['Kuratorn får aldrig berätta något för någon, oavsett vad det handlar om och hur allvarligt det är','Nästan. Men vad måste kuratorn göra om ett barn kan fara illa?'],
        ['Kuratorn berättar allt för mentorn','Vad tror du att ordet tystnad säger om det?']],
        why:'Det mesta stannar hos kuratorn. Om ett barn kan fara illa måste kuratorn göra en orosanmälan, så att barnet får hjälp.'},
      {p:'Vad är en orosanmälan?', opts:['Ett sätt att se till att ett barn som kan fara illa får hjälp','En polisanmälan mot barnets föräldrar, som leder till straff','En varning till elever som har brutit mot skolans regler'], fel:[
        ['En polisanmälan mot barnets föräldrar, som leder till straff','En orosanmälan går till socialtjänsten. Vad är socialtjänstens uppgift?'],
        ['En varning till elever som har brutit mot skolans regler','Vem är det man är orolig för när man gör en orosanmälan?']],
        why:'Den går till socialtjänsten, som tar reda på hur barnet har det och vilken hjälp som behövs.'},
      {p:'Din kompis säger: ”Lova att inte berätta för någon.” Sedan säger hen att hen inte vill leva. Vad är bäst?', opts:['Berätta för en vuxen direkt, även om hen blir arg','Hålla löftet, för annars kan hen sluta lita på dig','Vänta några dagar och se om det går över av sig självt'], fel:[
        ['Hålla löftet, för annars kan hen sluta lita på dig','Det är fint att vilja hålla det man lovar. Men vad är viktigast just nu, löftet eller att din kompis är trygg?'],
        ['Vänta några dagar och se om det går över av sig självt','Kan du vara säker på att det går att vänta?']],
        why:'Vissa hemligheter är för tunga att bära själv. En vuxen behöver få veta det direkt, även om det är kväll eller helg. Är det fara just nu: ring 112.'},
      {p:'Du berättar något viktigt för en vuxen, men hen verkar inte förstå. Vad kan du göra?', opts:['Försöka en gång till, eller berätta för en annan vuxen','Låta det vara, det var nog inte så viktigt','Vänta tills den vuxna frågar dig igen'], fel:[
        ['Låta det vara, det var nog inte så viktigt','Känns det fortfarande jobbigt för dig? Vad säger det om hur viktigt det är?'],
        ['Vänta tills den vuxna frågar dig igen','Den vuxna kanske inte har förstått att du väntar. Vem mer kan du gå till?']],
        why:'Ibland behöver man berätta för fler än en. Du har rätt att bli tagen på allvar.'},
      {p:'Vem får kontakta BRIS?', opts:['Alla under 18 år, om vad som helst','Bara den som blir slagen eller hotad hemma','Den som har fått lov av en vuxen att ringa eller chatta'], fel:[
        ['Bara den som blir slagen eller hotad hemma','Måste det vara så allvarligt? Vad tror du att BRIS vill att unga ska kunna prata om?'],
        ['Den som har fått lov av en vuxen att ringa eller chatta','Tänk på att du inte behöver säga vem du är. Behövs det då något lov?']],
        why:'Du kan prata om stort och smått. Det är gratis, och du behöver inte säga vem du är.'}
    ],
    scenarios:[
      {s:'Läraren har gått igenom en uppgift, men du förstod ingenting. Alla andra verkar sätta igång direkt.', c:[
        ['Jag räcker upp handen eller går fram och säger: ”Jag förstod inte riktigt. Kan du förklara en gång till?”', true, 'Att fråga är en del av att lära sig, och läraren får veta vad som behöver förklaras bättre.'],
        ['Jag frågar bänkkompisen först, och om det inte hjälper frågar jag läraren.', true, 'En kompis kan ofta hjälpa snabbt. Gå vidare till läraren om ni båda är osäkra.'],
        ['Jag sitter tyst och hoppas att jag fattar senare.', false, 'Det är vanligt att göra så, särskilt när alla andra ser ut att förstå. Men ofta är det fler som sitter och undrar. Ju tidigare du frågar, desto mindre har du att ta igen.']]},
      {s:'Du har sovit dåligt i flera veckor. Du är trött och nedstämd, och det som brukar vara roligt känns inte roligt längre.', c:[
        ['Jag pratar med skolsköterskan eller kuratorn.', true, 'De är vana vid sådana samtal. De kan hjälpa dig att förstå vad det beror på och vad som kan göra det bättre.'],
        ['Jag väntar. Andra har det säkert värre.', false, 'Många tänker så. Men du behöver inte ha det värst för att få hjälp. När det har varit så i flera veckor är det dags att prata med någon.'],
        ['Jag berättar för min mentor att jag inte mår så bra.', true, 'En bra början. Du behöver inte förklara allt. Mentorn kan ta hänsyn till det och följa med dig till kuratorn eller skolsköterskan.']]},
      {s:'Du ligger efter i flera ämnen och känner dig stressad. Det känns pinsamt att säga det.', c:[
        ['Jag försöker ta igen allt själv på en helg.', false, 'Det visar att du bryr dig, men det brukar bli för mycket på en gång. Med hjälp av en vuxen kan du välja vad som är viktigast först.'],
        ['Jag skriver ett kort meddelande till min mentor och ber om ett samtal.', true, 'Att skriva kan kännas bättre än att säga det öga mot öga. Tillsammans kan ni göra en plan, ett ämne i taget.'],
        ['Jag slutar bry mig om ämnena där jag ligger efter.', false, 'Det kan kännas skönt en stund att slippa tänka på det. Men högen växer i tysthet. Det är inte för sent att be om hjälp, även om det känns så.']]},
      {s:'Hemma är det ofta bråk. Ibland blir du rädd, och ibland blir du själv illa behandlad. Du har aldrig berättat det för någon.', c:[
        ['Jag tänker att det är privat och säger inget.', false, 'Många känner så, ofta för att de vill skydda sin familj. Men du har rätt att vara trygg hemma, och det är aldrig ditt fel. Du behöver inte bära det här själv.'],
        ['Jag berättar för en vuxen på skolan som jag litar på.', true, 'Det är modigt, och det är så hjälpen kan börja. Skolan måste göra en orosanmälan om du kan fara illa. Du kan be den vuxna berätta vad som händer steg för steg. Är det fara just nu: ring 112.'],
        ['Jag ringer eller chattar med BRIS och berättar hur jag har det.', true, 'Det kan vara skönt att först prata med någon som inte känner dig. De kan hjälpa dig att tänka ut hur du berättar för en vuxen i din närhet.']]},
      {s:'En kompis skriver sent på kvällarna att hen mår jättedåligt. Du är den enda som vet, och du vågar knappt lägga ifrån dig mobilen.', c:[
        ['Jag berättar för en vuxen, även om min kompis har bett mig att inte göra det.', true, 'Du sviker inte din kompis. Du ser till att hen får hjälp av någon som kan det här. Säg gärna till din kompis att du gör det för att du bryr dig.'],
        ['Jag svarar varje gång, hela natten om det behövs.', false, 'Det visar hur mycket du bryr dig. Men du behöver också sova, och din kompis behöver mer hjälp än en vän kan ge. Du kan finnas där utan att bära allt. Skriver hen att hen inte vill leva eller tänker skada sig: väck en vuxen eller ring 112 direkt, även mitt i natten.'],
        ['Jag frågar om vi ska gå till kuratorn tillsammans.', true, 'Det kan kännas tryggare att vara två. Säger din kompis nej, kan du ändå gå dit själv och berätta att du är orolig. Är det fara just nu: ring 112.']]}
    ],
    exercise:{type:'message', title:'Skriv ett meddelande', task:'Öva på att skriva ett kort meddelande till din mentor eller en lärare där du ber om hjälp. Det kan gälla en uppgift, mer tid eller att du vill prata. Skriv inget privat här. I ett riktigt meddelande räcker det med ”Jag behöver prata med dig om en sak”.',
      template:'Hej [namn]!\nJag behöver hjälp med … \nSkulle vi kunna prata en stund på … ?\nTack!\n[ditt namn]',
      check:['Hälsar du och skriver vem det är till?','Står det tydligt vad det gäller?','Står det vad du vill ha hjälp med, eller när ni kan ses?','Avslutar du vänligt?']},
    extraHelp:'Självmordslinjen: har du tankar på att inte vilja leva kan du ringa 90101 eller chatta på mind.se, dygnet runt. Är det fara just nu, ring 112.'
  },
  {
    id:'vanskap', title:'Vänskap och konflikter', badge:'Vä',
    lead:'De flesta vänskaper har sina gupp. Mycket går att reda ut, och en del ska vuxna ta hand om.',
    facts:[
      {h:'Ny i klassen?', p:'Många är osäkra i början, även de som ser självsäkra ut. Små saker hjälper: säg hej, fråga något om den andra eller sätt dig bredvid någon som också är ny. Det tar ofta några veckor innan det känns bättre. Känns det fortfarande ensamt, säg det till din mentor eller kuratorn.'},
      {h:'Fyra steg för att reda ut ett bråk', steps:['Vänta tills ni båda är lugna.','Berätta hur du upplevde det. Säg ”jag blev ledsen när …” i stället för ”du är så dum”.','Lyssna på hur den andra upplevde det.','Säg förlåt för din del, utan ”men” efteråt. Kom överens om hur ni gör nästa gång.']},
      {h:'Konflikt eller mobbning?', p:'I en [[konflikt]] är ni ungefär jämnstarka och båda kan påverka vad som händer. [[Mobbning]] är när någon blir illa behandlad flera gånger och har fått ett underläge. Det kan vara ord, knuffar, blickar, rykten eller att bli utfryst, i skolan eller på nätet. De fyra stegen är till för bråk, inte för mobbning. Den som blir mobbad ska inte behöva lösa det själv, och det är aldrig hens fel.'},
      {h:'Det här måste skolan göra', p:'Alla som arbetar på skolan ska enligt lagen vara uppmärksamma på [[kränkningar|kränkning]] och göra något åt dem. Är det allvarligt, händer det flera gånger eller är det en vuxen på skolan som kränker dig, ska rektorn få veta det. Då ska det utredas snabbt, och skolan ska göra det som behövs för att det inte ska hända igen. Om det ändå fortsätter kan du eller en vuxen anmäla till Barn- och elevombudet, BEO.'},
      {h:'Svartsjuka och kontroll', p:'De flesta blir svartsjuka ibland. Känslan är okej, men den ger ingen rätt att bestämma över någon annan. Varningstecken är om någon kräver dina lösenord, vill veta var du är hela tiden, bestämmer vem du får träffa eller blir så arg att du blir rädd. Det är [[kontroll]], inte kärlek. Det gäller både kompisar och den du är ihop med. Prata med en vuxen som du litar på, särskilt om någon har hotat eller slagit dig. Du behöver inte vara säker på att det är ”tillräckligt allvarligt”. Är du i fara just nu: ring 112.'},
      {h:'När familjen eller släkten bestämmer för mycket', p:'Föräldrar får ha regler. Men ingen får hota, slå eller tvinga dig för att skydda familjens rykte. Det kan handla om att du inte får välja vänner, vem du blir kär i eller vilka kläder du har, eller att du alltid är övervakad, ibland av syskon eller släktingar. Det kallas [[hedersförtryck]] och finns i många olika sorters familjer. Alla kan drabbas, oavsett kön. Du har rätt att själv bestämma vem du vill leva med, och ingen får gifta bort dig. Berätta för en vuxen på skolan som du litar på, och säg om det är farligt för dig att någon hemma får veta. Är du rädd att bli tagen utomlands mot din vilja: berätta före resan. Är du i fara just nu: ring 112.'}
    ],
    ord:{
      'konflikt':'Ett bråk eller en oenighet där båda kan påverka vad som händer.',
      'mobbning':'När någon blir illa behandlad flera gånger och har fått ett underläge.',
      'kränkning':'När någon gör eller säger något som sårar en annan persons värdighet. I skollagen står det ”kränkande behandling”.',
      'kontroll':'Här: när någon försöker bestämma över vad en annan person gör, vem hen träffar eller vad hen har på sig.',
      'hedersförtryck':'När familj eller släkt kontrollerar, hotar eller tvingar någon för att skydda familjens rykte.'
    },
    quiz:[
      {p:'Vad skiljer mobbning från en konflikt?', opts:['Den som mobbas är i underläge, och det händer flera gånger','Mobbning är alltid fysisk, medan en konflikt bara handlar om ord','En konflikt är värre, för då är båda arga på varandra'], fel:[
        ['Mobbning är alltid fysisk, medan en konflikt bara handlar om ord','Kan man bli mobbad genom rykten eller genom att bli utfryst?'],
        ['En konflikt är värre, för då är båda arga på varandra','I en konflikt kan båda säga ifrån. Hur är det för den som blir mobbad?']],
        why:'I en konflikt är man ungefär jämnstark. Vid mobbning har den ena svagare ställning, och då behöver vuxna ta över.'},
      {p:'Vilken mening är ett bra förlåt?', opts:['Förlåt att jag sa så. Det var sårande.','Förlåt om du tog illa upp av det jag sa.','Förlåt, men det var faktiskt du som började.'], fel:[
        ['Förlåt om du tog illa upp av det jag sa.','Handlar den meningen om vad jag gjorde, eller om hur du reagerade?'],
        ['Förlåt, men det var faktiskt du som började.','Vad händer med ett förlåt när det kommer ett ”men” efteråt?']],
        why:'Det säger vad du gjorde och att du förstår hur det kändes, utan att lägga skulden på den andra.'},
      {p:'En elev berättar för en lärare att hen blir utfryst och retad varje dag. Vad gäller enligt lagen?', opts:['Rektorn ska få veta det, och det ska utredas','Läraren får själv välja om det är värt att ta upp','Skolan kan göra något först när det finns bevis'], fel:[
        ['Läraren får själv välja om det är värt att ta upp','Det händer varje dag. Vem på skolan måste få veta det då?'],
        ['Skolan kan göra något först när det finns bevis','Räcker det att en elev berättar att hen blir utsatt?']],
        why:'Det räcker att eleven upplever sig utsatt. Eleven behöver inte bevisa något, utan det är de vuxna som ska ta reda på vad som har hänt.'},
      {p:'Vilket av det här är ett tecken på kontroll i en relation?', opts:['Hen vill läsa dina meddelanden för att kunna lita på dig','Hen blir ledsen när ni måste ställa in något','Hen säger att hen har saknat dig när du varit borta med dina vänner'], fel:[
        ['Hen blir ledsen när ni måste ställa in något','Att bli ledsen är en känsla. Vilket av alternativen handlar om att bestämma eller övervaka?'],
        ['Hen säger att hen har saknat dig när du varit borta med dina vänner','Att sakna någon är inget krav. Vilket av alternativen är ett krav på dig?']],
        why:'Du har rätt till egna samtal och egna vänner. Tillit byggs inte genom att någon övervakar dig.'},
      {p:'Du får höra ett rykte om någon i parallellklassen. Vad hjälper mest?', opts:['Att låta det stanna hos dig och inte föra det vidare','Att fråga runt om det stämmer','Att berätta det bara för din närmaste vän'], fel:[
        ['Att fråga runt om det stämmer','Hur många fler får höra ryktet när du frågar?'],
        ['Att berätta det bara för din närmaste vän','Vad händer om din vän också berättar det för bara en person?']],
        why:'Ett rykte lever bara så länge någon för det vidare. Är ryktet elakt eller handlar om något allvarligt ska en vuxen få veta det.'},
      {p:'När är det bäst att prata med någon du har bråkat med?', opts:['När ni båda har hunnit lugna er, kanske nästa dag','Direkt, medan du minns allt som sades','När den andra har sagt förlåt först'], fel:[
        ['Direkt, medan du minns allt som sades','Hur bra brukar man lyssna när man fortfarande är arg?'],
        ['När den andra har sagt förlåt först','Vad händer om ni båda väntar på varandra?']],
        why:'När båda är lugna går det att lyssna på varandra. Det gör inget om det dröjer till nästa dag.'}
    ],
    scenarios:[
      {s:'Din bästa kompis har börjat hänga mer med några andra och svarar inte lika snabbt på dina meddelanden.', c:[
        ['Jag frågar lugnt: ”Jag har saknat dig lite. Är allt okej mellan oss?”', true, 'Ärligt och vänligt. Ofta finns det en enkel förklaring, och din kompis får chansen att berätta.'],
        ['Jag slutar också svara, så får hen se hur det känns.', false, 'Det gör ont att känna sig bortvald, och det är begripligt att vilja visa det. Men din kompis vet kanske inte att du är ledsen, och tystnaden kan göra avståndet större.'],
        ['Jag frågar om jag kan hänga med någon gång.', true, 'Då visar du att du vill vara med, och du lär känna de andra. En vänskap kan rymma fler personer.']]},
      {s:'Du och en klasskompis bråkade på rasten. Ni sa båda saker som ni inte menade.', c:[
        ['Jag berättar för de andra vad hen sa.', false, 'Det är skönt när någon tar ens parti. Men då växer bråket, och fler blir inblandade. Behöver du prata av dig, välj en person som du litar på.'],
        ['Jag går fram nästa dag och säger: ”Jag sa dumma saker i går. Förlåt. Kan vi prata?”', true, 'Det krävs mod för att ta första steget, och ofta blir den andra lättad. Kommer ni inte vidare kan mentorn eller kuratorn hjälpa er.'],
        ['Jag låtsas som om ingenting har hänt.', false, 'Ibland lägger sig ett bråk av sig självt, så det är begripligt att hoppas på det. Men ofta ligger det kvar och skaver. Ett kort samtal kan lösa mycket.']]},
      {s:'Några i klassen retar samma elev nästan varje dag. Eleven sitter ofta ensam och säger inget.', c:[
        ['Jag berättar för en vuxen på skolan vad jag har sett.', true, 'Det är inte att skvallra. Skolan måste agera när den får veta, och du kan be att de inte säger vem som berättade.'],
        ['Jag frågar eleven om hen vill sitta med mig, och jag säger till en vuxen.', true, 'Att inte vara ensam betyder mycket. Och när en vuxen vet kan det få ett slut på riktigt.'],
        ['Jag håller mig utanför. Det är inte mitt problem.', false, 'Många gör så, ofta för att de är rädda att själva bli utsatta. Men den som blir retad märker att ingen reagerar. Du behöver inte säga ifrån inför alla. Det räcker att berätta för en vuxen.']]},
      {s:'Det går ett rykte om dig. Det är inte sant, men folk tittar och viskar.', c:[
        ['Jag går till mentorn eller kuratorn och berättar vad som sägs.', true, 'Bra. Ryktesspridning kan vara en kränkning, och då måste skolan agera. Det är inte du som har gjort något fel.'],
        ['Jag sprider något om den som jag tror började.', false, 'Det är begripligt att vilja ge igen när man blir orättvist behandlad. Men du kan ha fel om vem det var, och då finns det två rykten i stället för ett.'],
        ['Jag stannar hemma tills det har gått över.', false, 'Det är inte konstigt att vilja slippa blickarna. Men då blir du ensam med det, och de vuxna får inte veta varför. Berätta för någon i dag, gärna i ett meddelande om det känns bättre.']]},
      {s:'Den du är ihop med vill ha lösenordet till din mobil och blir arg när du träffar dina vänner. ”Om du älskade mig skulle du inte ha några hemligheter”, säger hen.', c:[
        ['Jag pratar med en vuxen som jag litar på om hur det har blivit.', true, 'Bra. Någon utifrån kan hjälpa dig att se vad som är okej och vad som inte är det. Är du rädd för hur hen reagerar ska du inte ta samtalet eller göra slut på egen hand. Be om hjälp först.'],
        ['Jag ger hen lösenordet, så att det blir lugnt.', false, 'Det är vanligt att ge efter för att slippa bråk, och det är inte ditt fel att det har blivit så här. Men kontroll brukar växa när den får plats. Du har rätt till ditt eget liv.'],
        ['Jag slutar träffa mina vänner ett tag.', false, 'Det kan kännas som att det löser problemet. Men då blir du mer ensam, och det är just när någon försöker styra dig som du behöver dina vänner.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Vad gör en bra vän, tycker du?','Tänk på ett bråk som löste sig bra. Vad var det som hjälpte?','Finns det någon i din klass som du skulle kunna säga hej till eller bjuda in lite oftare?']},
    extraHelp:'Ungarelationer.se: där kan du chatta anonymt om svartsjuka, kontroll eller våld i en relation. Chatten är öppen på kvällarna. Rätt att välja: ring 020-57 70 70 om din familj eller släkt kontrollerar, hotar eller tvingar dig. Det är gratis, öppet dygnet runt och för alla åldrar. Du kan vara anonym. Kollar någon din mobil kan du be att få ringa från skolan.'
  },
  {
    id:'grupptryck', title:'Grupptryck och att säga nej', badge:'Ne',
    lead:'Att vilja höra till är mänskligt. Du har ändå rätt att säga nej, även till dina vänner.',
    facts:[
      {h:'Vad är grupptryck?', p:'[[Grupptryck]] är när du känner att du måste göra som de andra för att inte hamna utanför, fast du egentligen inte vill. Ingen behöver säga något. Det kan räcka med en blick, eller att alla andra redan har sagt ja. Det kan gälla allt från kläder till att skolka, snusa eller vara elak mot någon.'},
      {h:'Olika sätt att säga nej', list:[
        ['Kort nej','”Nej, jag är inte sugen.” Du behöver inte förklara dig.'],
        ['Samma igen','”Som sagt, nej.” Du behöver inte hitta på nya skäl för att någon tjatar.'],
        ['Något annat','”Ska vi inte göra det här i stället?”'],
        ['Ett skäl','”Jag ska träna i morgon.” Ett skäl kan ge dig andrum, men du måste inte ha något.'],
        ['Gå därifrån','Du får gå när du vill. Skriv till någon som kan möta dig eller hämta dig.']
      ]},
      {h:'Snus, vejp och alkohol', p:'Affärer får inte sälja snus, cigaretter, vejp eller [[folköl]] till den som är under 18 år. På Systembolaget är gränsen 20 år. Det är förbjudet att köpa ut alkohol åt någon som är för ung. [[Nikotin]] kan snabbt göra dig [[beroende]]. Det finns även i vitt snus och i många vejpar. Vill du sluta? Skolsköterskan kan hjälpa dig utan att döma dig.'},
      {h:'Om du redan har sagt ja', p:'Du får ändra dig när som helst, även mitt i. Säg: ”Jag har ångrat mig.” Har något hänt som du mår dåligt av kan du berätta det för en vuxen som du litar på, även om du själv gjorde något som du inte fick. Har någon pressat dig eller gjort dig illa är det aldrig ditt fel, inte heller om du hade druckit.'},
      {h:'Riktiga vänner', p:'En vän kan bli besviken på ett nej, men respekterar det. Om någon bara vill vara med dig när du gör som hen säger, är det värt att fundera på hur den vänskapen är för dig. Du kan också vara den som gör det enklare för andra: säg ”det är lugnt” när någon annan säger nej.'},
      {h:'Om någon erbjuder dig pengar för ett uppdrag', p:'Kriminella försöker ibland få unga att göra saker åt dem, till exempel att lämna, hämta eller gömma något, eller att skada någon. De kan locka med pengar, dyra saker eller gemenskap. Det kan börja i en chatt eller med någon som du känner, och det första uppdraget kan verka ofarligt. Men alla uppdrag är farliga, och den som har sagt ja kan bli hotad att göra mer. Säg nej och berätta för en vuxen. Har du redan sagt ja, har du skulder eller blir du eller din familj hotad ska du inte lösa det själv. Berätta för en vuxen direkt, eller ring polisen på 114 14. Är det bråttom: ring 112.'}
    ],
    ord:{
      'grupptryck':'Känslan av att man måste göra som de andra för att få vara med.',
      'folköl':'En svag öl som säljs i vanliga mataffärer. Den innehåller alkohol och har åldersgränsen 18 år.',
      'nikotin':'Ett ämne som finns i tobak, i snus och i många vejpar. Kroppen vänjer sig snabbt vid det.',
      'beroende':'Att vara beroende är när kroppen eller hjärnan vill ha något hela tiden, även när man själv vill sluta.'
    },
    quiz:[
      {p:'Vilket av det här är grupptryck?', opts:['Du skrattar med åt ett skämt som du tycker är elakt','Du börjar med en sport för att du och en vän gillar den','Din lärare säger till dig att lämna in uppgiften i tid'], fel:[
        ['Du börjar med en sport för att du och en vän gillar den','Där vill du själv. I vilket exempel gör du något som du egentligen inte tycker om?'],
        ['Din lärare säger till dig att lämna in uppgiften i tid','Det är ett krav från skolan. I vilket exempel handlar det om att få vara med i gruppen?']],
        why:'Grupptryck behöver inte sägas högt. Det kan vara att man följer med strömmen fast det känns fel.'},
      {p:'Någon frågar varför du inte vill vejpa. Vad är du skyldig att svara?', opts:['Ingenting, ett nej räcker','Du måste ha ett bra skäl, annars räknas inte ditt nej','Du behöver förklara dig, men bara om det är en nära vän'], fel:[
        ['Du måste ha ett bra skäl, annars räknas inte ditt nej','Vem bestämmer över din kropp? Behöver den personen ett skäl?'],
        ['Du behöver förklara dig, men bara om det är en nära vän','Hur gör en nära vän när du säger nej?']],
        why:'Du får förklara om du vill, men du måste inte. Ett nej är ett helt svar.'},
      {p:'Vad stämmer om vitt snus och nikotin?', opts:['Det kan göra dig beroende, även när det är utan tobak','Det är ofarligt, eftersom det inte innehåller tobak','Man blir beroende först efter flera år'], fel:[
        ['Det är ofarligt, eftersom det inte innehåller tobak','Vilket ämne är det som finns i både vitt snus och vanligt snus?'],
        ['Man blir beroende först efter flera år','Kroppen vänjer sig fort vid nikotin. Tror du att det tar flera år?']],
        why:'Det är nikotinet som skapar beroendet, och det finns även i det mesta av det vita snuset. Därför är det enklare att låta bli att börja än att sluta.'},
      {p:'På en fest har någon druckit så mycket att hen inte går att väcka. Vad gör du?', opts:['Ringer 112 direkt, stannar hos personen och följer råden du får','Låter hen sova ruset av sig i ett tyst rum där ingen stör','Väntar och ringer bara om det blir värre, så att ingen får problem'], fel:[
        ['Låter hen sova ruset av sig i ett tyst rum där ingen stör','Sover personen bara, om hen inte går att väcka? Vad kan hända om ingen är där?'],
        ['Väntar och ringer bara om det blir värre, så att ingen får problem','Kan du själv avgöra hur farligt det är? Vem kan göra det?']],
        why:'Den som inte går att väcka kan vara i livsfara. På 112 får du veta vad du ska göra. Det är alltid rätt att ringa, även om ni har gjort något som ni inte fick.'},
      {p:'Din kompis säger nej till något som alla andra vill göra. Hur stöttar du bäst?', opts:['Säger ”det är lugnt” och byter ämne, så att tjatet slutar','Frågar några gånger till, så att hen inte missar något roligt','Förklarar att det inte är så farligt som hen tror'], fel:[
        ['Frågar några gånger till, så att hen inte missar något roligt','Det kan vara snällt menat. Men hur känns det att få samma fråga om och om igen?'],
        ['Förklarar att det inte är så farligt som hen tror','Har din kompis bett om en förklaring, eller har hen redan bestämt sig?']],
        why:'När en person visar att nejet är okej vågar ofta fler säga vad de tycker.'},
      {p:'Du sa ja till att följa med på något, men nu känns det fel. Vad gäller?', opts:['Du får ändra dig, även i sista stund','Har du sagt ja måste du hålla det den här gången','Du kan ändra dig, men bara om någon annan också gör det'], fel:[
        ['Har du sagt ja måste du hålla det den här gången','Vems beslut är det? Får man ta tillbaka ett ja?'],
        ['Du kan ändra dig, men bara om någon annan också gör det','Behöver du någon annans lov för att ändra dig?']],
        why:'Ett ja gäller bara så länge du vill. Det räcker att säga: ”Jag har ångrat mig.”'}
    ],
    scenarios:[
      {s:'Några kompisar ska skolka från sista lektionen och tycker att du ska följa med.', c:[
        ['Jag följer med för att inte verka tråkig.', false, 'Det är lätthänt, för man vill vara med. Men skolan hör av sig hem samma dag om du är borta utan giltigt skäl, och det du missar behöver du ta igen. Det blir också mer väntat att du följer med nästa gång.'],
        ['Jag säger: ”Nej, jag stannar. Vi ses efter skolan!”', true, 'Kort och vänligt. Du säger nej till skolket, inte till vänskapen.'],
        ['Jag säger att jag behöver vara med på lektionen.', true, 'Det räcker som skäl. Är det i stället du själv som helst vill slippa skolan, så säg det till mentorn eller kuratorn. Det går att få hjälp med.']]},
      {s:'I en gruppchatt börjar alla skriva elaka saker om en elev som inte är med i chatten. Någon frågar vad du tycker.', c:[
        ['Jag skriver: ”Kom igen, det där är inte okej.”', true, 'Det är modigt. Ofta är det fler som tycker som du men inte vågar säga något först. Fortsätter det ska en vuxen få veta.'],
        ['Jag skickar en skrattande emoji för att inte sticka ut.', false, 'Det är ett snabbt sätt att slippa bli nästa person som de skriver om. Men för den som läser chatten senare ser det ut som att du höll med. Att inte svara alls är bättre.'],
        ['Jag svarar inte i chatten, men berättar för en vuxen.', true, 'Bra. Du behöver inte stå emot en hel grupp ensam. En vuxen kan hjälpa till att stoppa det, även om det händer på nätet.']]},
      {s:'En äldre elev bjuder dig på snus eller en vejp och säger att alla gör det.', c:[
        ['Jag tar det för att inte verka barnslig.', false, 'Många som har börjat berättar att det var just så det gick till. Men alla gör det inte, och det är mycket enklare att låta bli att börja än att sluta.'],
        ['Jag säger ”nej tack” och går vidare till mina kompisar.', true, 'Tydligt och enkelt. Du behöver inte förklara mer. Känns den äldre eleven hotfull kan du berätta för en vuxen på skolan.'],
        ['Jag provar en gång, så slutar tjatet.', false, 'Det är begripligt att vilja få slut på tjatet. Men den som har sagt ja en gång får ofta frågan igen. Ett kort nej brukar göra att tjatet tar slut snabbare.']]},
      {s:'Du är på en fest där det finns alkohol. Någon räcker dig en burk och de andra tittar på dig.', c:[
        ['Jag säger ”nej tack, jag är nöjd” och tar något annat att dricka.', true, 'De flesta släpper det snabbt, särskilt om du har något annat i handen. Du är inte skyldig någon en förklaring.'],
        ['Jag skriver till någon som jag litar på och ber om att bli hämtad.', true, 'Bra. Det är klokt att bestämma före festen vem du kan höra av dig till, oavsett vad som händer.'],
        ['Jag dricker lite så att de slutar titta.', false, 'Det är obekvämt när alla väntar på vad du ska göra. Men blicken går över på några sekunder. Alkohol gör det också knepigare att märka när något inte känns bra.']]},
      {s:'Dina kompisar vill att du filmar när de gör narr av en yngre elev. ”Det är bara på skoj”, säger de.', c:[
        ['Jag filmar, men lägger inte upp det någonstans.', false, 'Det kan kännas som en kompromiss. Men för den yngre eleven blir det värre av att någon filmar, och en film kan spridas även om du inte tänkt det.'],
        ['Jag säger: ”Nej, jag är inte med på det här”, och går därifrån till en vuxen.', true, 'Starkt. Du slipper vara en del av det, och en vuxen kan se till att det slutar. Du behöver inte ställa dig emellan själv.'],
        ['Jag säger att jag måste gå, fast det inte är sant.', false, 'Det är ett begripligt sätt att komma undan, och det är bättre än att vara med. Men den yngre eleven är kvar. Säg till en vuxen på vägen, så har du gjort skillnad.']]},
      {s:'En bekant skriver att du kan tjäna 5 000 kronor på att lämna en väska. ”Du behöver inte veta vad det är”, skriver hen.', c:[
        ['Jag säger ja, men bara den här gången.', false, 'Det är mycket pengar, och det kan låta enkelt. Men det är ofta så det börjar, och sedan kan man bli hotad att göra mer. Har du redan sagt ja kan du fortfarande få hjälp. Berätta för en vuxen direkt, eller ring polisen på 114 14.'],
        ['Jag går inte med på det, och visar en vuxen vad hen har skrivit.', true, 'Bra. Det är inte att skvallra. Den vuxna kan hjälpa dig om personen fortsätter, och ni kan ringa polisen på 114 14. Är någon i fara just nu: ring 112.'],
        ['Jag säger nej, men berättar inte för någon.', false, 'Det är starkt att säga nej. Men personen kan höra av sig igen eller fråga någon annan i din ålder. Du ska inte behöva hantera det ensam, så berätta för en vuxen också.']]}
    ],
    exercise:{type:'reflect', title:'Hitta ditt eget nej', questions:['I vilken situation tar det emot mest för dig att säga nej?','Vilken mening skulle du kunna säga då? Säg den tyst för dig själv några gånger.','Vem i din närhet respekterar alltid ditt nej?']}
  },
  {
    id:'natet', title:'Livet på nätet', badge:'Nä',
    lead:'Det mesta på nätet är roligt eller användbart. När något går fel finns det hjälp, även om du ångrar något som du har gjort.',
    facts:[
      {h:'Tänk innan du delar', p:'Det du lägger upp kan sparas och spridas, även om det försvinner i appen. Fråga dig: skulle det vara okej om hela skolan såg det här? Fråga alltid innan du lägger upp en bild eller film på någon annan. Säger någon att du ska ta bort en bild på hen, så gör det.'},
      {h:'Nakenbilder: det här gäller', p:'Att sprida nakenbilder på någon under 18 år är olagligt. Det gäller även om ni är lika gamla, även om personen själv skickade bilden till dig och även om bilden är gjord med AI. Att tjata till sig, hota sig till eller pressa någon på nakenbilder kan också vara brott. Den som får sin bild spridd har inte gjort fel. Ansvaret ligger på den som sprider, hotar eller pressar.'},
      {h:'Om någon hotar dig med bilder eller sprider dem', steps:['Betala inte, skicka inga fler bilder och svara inte mer. Det brukar inte sluta för att man gör som den andra vill.','Radera inget. Låt chatten och kontot vara kvar och skriv upp användarnamnet. Blockera först när någon har hjälpt dig att spara det som behövs. Ta inga skärmdumpar av nakenbilder och skicka dem inte till någon, inte ens som bevis.','Berätta för en vuxen som du litar på så snart du kan. Hen ska hjälpa dig, inte skälla på dig.','Kontakta polisen på 114 14, eller 112 om det är bråttom. Du får ringa själv. Polisen säger vad ni ska spara och hur.','Ditt Ecpat kan försöka få bort bilder från nätet. Du kan vara anonym där.']},
      {h:'Hat och hot i ord', steps:['Svara inte.','Ta en [[skärmdump]] av det som skrivs, så att även användarnamnet syns.','Blockera och anmäl kontot i appen.','Visa en vuxen som du litar på. Hot kan polisanmälas, och händer det mellan elever ska skolan också få veta det.']},
      {h:'Någon du bara känner från nätet', p:'Många får riktiga vänner på nätet. Men den som vill dig illa kan låtsas vara någon annan. När en vuxen tar kontakt med ett barn för att utnyttja det sexuellt kallas det [[grooming]]. Varningstecken är att någon ber om bilder, vill att ni byter till en annan app, vill hålla er kontakt hemlig eller vill träffa dig ensam. Berätta då för en vuxen. Det är aldrig ditt fel, inte heller om du redan har skickat något.'}
    ],
    ord:{
      'skärmdump':'En bild av det som syns på din skärm just nu.',
      'grooming':'När en vuxen tar kontakt med ett barn och bygger upp ett förtroende för att kunna utnyttja barnet sexuellt. Det kan vara ett brott, även om de aldrig har träffats.'
    },
    quiz:[
      {p:'Någon skickar en nakenbild på sig själv till en klasskompis. Klasskompisen lägger den i en gruppchatt. Vem har gjort fel?', opts:['Klasskompisen som spred den','Personen på bilden','Båda lika mycket, eftersom bilden skickades frivilligt'], fel:[
        ['Personen på bilden','Vem var det som valde att visa bilden för andra?'],
        ['Båda lika mycket, eftersom bilden skickades frivilligt','Personen skickade bilden till en enda. Hade hen sagt ja till att andra skulle se den?']],
        why:'Den som sprider bilden har ansvaret, och det kan vara ett brott. Den som är på bilden har rätt till hjälp.'},
      {p:'Någon hotar att sprida en bild på dig om du inte betalar. Vad är bäst att göra först?', opts:['Sluta svara, radera inget och berätta för en vuxen','Betala en gång, så att det tar slut, och sedan blockera','Radera hela chatten och kontot så att bilden försvinner därifrån'], fel:[
        ['Betala en gång, så att det tar slut, och sedan blockera','Vad kan den som hotar göra när hen har sett att du betalar?'],
        ['Radera hela chatten och kontot så att bilden försvinner därifrån','Försvinner bilden hos den som hotar? Och vad kan polisen behöva se?']],
        why:'Den som betalar får ofta nya krav. Chatten behövs som bevis, och en vuxen kan hjälpa dig att kontakta polisen.'},
      {p:'Det dyker upp en nakenbild på en elev i klassens chatt. Vad gör du med bilden?', opts:['Skickar den inte vidare, och berättar för en vuxen','Tar en skärmdump av den, så att du har bevis att visa upp','Skickar den till eleven, så att hen får veta vad som sprids'], fel:[
        ['Tar en skärmdump av den, så att du har bevis att visa upp','Då finns det en kopia till av bilden. Vem kan i stället avgöra vad som ska sparas?'],
        ['Skickar den till eleven, så att hen får veta vad som sprids','Det är omtänksamt menat. Men kan eleven få veta det utan att bilden skickas en gång till?']],
        why:'Varje ny kopia gör skadan större, och det kan vara olagligt att spara den. En vuxen kan kontakta polisen, som avgör vad som behövs.'},
      {p:'Vilket nummer ringer du för att anmäla något till polisen när det inte är akut?', opts:['114 14','112','116 111'], fel:[
        ['112','Det numret är för fara just nu. Vilket är polisens andra nummer?'],
        ['116 111','Det är till BRIS, som ger stöd. Vilket nummer går till polisen?']],
        why:'114 14 är polisens nummer när det inte är bråttom. 112 är för fara just nu, och 116 111 är BRIS.'},
      {p:'En person som du bara känner från ett spel vill att ni håller er kontakt hemlig. Vad är det tecken på?', opts:['Att hen kan vilja dig illa','Att hen är blyg','Att hen litar på dig mer än på andra och vill skydda er vänskap'], fel:[
        ['Att hen är blyg','Så kan hen säga. Men vem tjänar på att ingen vuxen vet om er kontakt?'],
        ['Att hen litar på dig mer än på andra och vill skydda er vänskap','Behöver en trygg vänskap skyddas från vuxna som bryr sig om dig?']],
        why:'Hemligheter är ett vanligt sätt att hindra någon från att få hjälp. Berätta för en vuxen, även om du inte är säker.'},
      {p:'Du har tagit en rolig bild på en kompis och vill lägga upp den. Vad gäller?', opts:['Fråga kompisen först, och låt bli om svaret är nej','Lägg upp den, och ta bort den om kompisen säger till','Det är okej om bara dina vänner ser den'], fel:[
        ['Lägg upp den, och ta bort den om kompisen säger till','Vad kan ha hänt med bilden innan din kompis hinner säga till?'],
        ['Det är okej om bara dina vänner ser den','Vet du att ingen av dem sparar eller delar bilden?']],
        why:'Det som är roligt för dig kan kännas pinsamt för den som är på bilden. Därför frågar man innan.'}
    ],
    scenarios:[
      {s:'Någon lägger upp en bild på dig som du tycker är pinsam, och folk börjar kommentera.', c:[
        ['Jag ber personen ta bort bilden, och säger till en vuxen om den inte tas bort.', true, 'Bra. Du har rätt att säga ifrån om bilder på dig. Känns det obehagligt att ta kontakt själv kan du gå till en vuxen direkt.'],
        ['Jag lägger upp en pinsam bild på den personen.', false, 'Det är begripligt att vilja ge igen. Men då är det två som blir sårade, och bråket växer.'],
        ['Jag anmäler bilden i appen och berättar för någon jag litar på.', true, 'Bra. Appen tar inte alltid bort bilden, så det är klokt att en vuxen också vet. Är det någon på skolan som gjort det ska skolan agera.']]},
      {s:'Du får ett hotfullt meddelande från ett konto som du inte känner igen.', c:[
        ['Jag tar en skärmdump, blockerar kontot och visar en vuxen.', true, 'Då finns det bevis, och ni kan tillsammans avgöra om ni ska göra en polisanmälan. Känner du dig i fara just nu: ring 112.'],
        ['Jag svarar och säger åt dem att sluta.', false, 'Det är naturligt att vilja försvara sig. Men ett svar ger ofta mer av samma sak. Låt bli att svara och visa en vuxen.'],
        ['Jag raderar meddelandet och försöker glömma det.', false, 'Det kan kännas skönt att slippa se det. Men då försvinner beviset, och du blir ensam med oron. Spara det först och berätta för någon.']]},
      {s:'Du har chattat med någon i ett spel i några veckor. Hen ber om en bild på dig och säger att ni ska hålla det hemligt.', c:[
        ['Jag skickar en bild. Hen verkar ju schysst.', false, 'Det är lätthänt att lita på någon som man har pratat länge med. Men du kan inte veta vem det är. Har du redan skickat en bild är det inte ditt fel, och du kan fortfarande få hjälp.'],
        ['Jag slutar svara och berättar för en vuxen som jag litar på.', true, 'Bra. När någon vill ha bilder och hemligheter är det en varningssignal. Låt chatten vara kvar, så att den vuxna kan se den.'],
        ['Jag frågar varför hen vill ha den.', false, 'Det är klokt att bli misstänksam. Men den som vill lura någon har ofta ett bra svar färdigt. Du behöver inte förhandla. Prata med en vuxen i stället.']]},
      {s:'Någon som du har lärt känna på nätet vill träffas. Hen säger att hen är lika gammal som du och vill att du kommer ensam.', c:[
        ['Jag berättar för en vuxen innan jag bestämmer något.', true, 'Bra. En vuxen kan hjälpa dig att se om något inte stämmer. En jämnårig med ärliga avsikter brukar förstå att du vill att en vuxen vet eller följer med.'],
        ['Jag går dit, men väljer en plats där det finns mycket folk.', false, 'Det är bra att du tänker på säkerheten. Men det räcker inte om ingen vet var du är, för personen kan vilja att ni går någon annanstans. En vuxen behöver veta och kunna följa med.'],
        ['Jag säger att jag inte vill träffas ensam, och berättar för en vuxen.', true, 'Tydligt och klokt. Blir personen arg eller börjar tjata är det ett tecken på att något är fel. Då kan du sluta svara.']]},
      {s:'I en gruppchatt lägger någon upp en nakenbild på en elev på skolan. Flera skrattar.', c:[
        ['Jag skriver inget och låtsas att jag inte såg den.', false, 'Det är obehagligt att hamna mitt i det här, och det är bra att du inte sprider bilden. Men den som är på bilden behöver att någon berättar, så att det kan stoppas.'],
        ['Jag skickar den inte vidare, och berättar för en vuxen på skolan samma dag.', true, 'Precis så hjälper du bäst. Skolan ska agera, och polisen kan kontaktas. Du behöver inte ha något bevis med dig. Och har du redan skickat bilden vidare: sluta sprida den och berätta det också.'],
        ['Jag visar den för en kompis och frågar vad vi ska göra.', false, 'Det är klokt att inte vilja vara ensam med det. Men då får ännu en person se bilden. Berätta vad som har hänt utan att visa eller skicka den.']]},
      {s:'Någon har en nakenbild på dig och hotar att sprida den om du inte skickar fler eller betalar.', c:[
        ['Jag slutar svara, raderar inget och berättar för en vuxen direkt.', true, 'Bra. Det är den som hotar som begår ett brott. Tillsammans kan ni ringa polisen på 114 14. Det här händer många, och polisen är van vid det.'],
        ['Jag gör som hen vill, så att det slutar.', false, 'När man är rädd vill man bara att det ska ta slut, och det är inte ditt fel att du är i den här situationen. Men kraven brukar fortsätta. Du kan sluta svara nu, även om du redan har betalat eller skickat något. Berätta för en vuxen i dag, eller kontakta BRIS eller Ditt Ecpat. Du ska inte vara ensam med det här.'],
        ['Jag kontaktar Ditt Ecpat eller BRIS först, för jag vågar inte berätta hemma.', true, 'Det är också ett bra första steg. Du kan vara anonym, och de kan hjälpa dig att berätta för en vuxen och göra en anmälan. Är du i fara, eller tänker du på att skada dig: ring 112.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Hur mycket tid lägger du på mobilen en vanlig dag? Känns det lagom?','Vilka appar får dig att må bra, och vilka får dig att må sämre?','Vem skulle du prata med om något hände på nätet?']},
    extraHelp:'Polisen: ring 114 14 när det inte är akut, till exempel vid hot eller om någon har spridit en bild. Ditt Ecpat: ring 020-112 100 eller chatta på dittecpat.se om det gäller nakenbilder eller någon som pressar dig. Du kan vara anonym. Ditt Ecpat har stängt på natten och på helgen. BRIS har alltid öppet: 116 111.'
  },
  {
    id:'studieteknik', title:'Studieteknik', badge:'St',
    lead:'Att plugga är också något som man kan lära sig. Några få vanor ger mycket.',
    facts:[
      {h:'Testa dig själv', p:'Att läsa samma text många gånger känns som att plugga, men det brukar fastna sämre än man tror. Stäng boken och skriv ner eller förklara det du minns. Titta sedan efter vad du missade. Det kallas [[aktiv repetition]]. Det känns jobbigare, men forskning visar att det är ett av de bästa sätten att lära sig.'},
      {h:'Lite, men ofta', p:'Sprid ut pluggandet. Tre gånger 20 minuter på olika dagar brukar fastna bättre än en timme i sträck kvällen före. När du kommer tillbaka till något som du nästan har glömt får hjärnan öva på att hämta fram det.'},
      {h:'Korta pass med fokus', steps:['Bestäm en sak som du ska göra. ”Uppgift 4 till 7” är bättre än ”plugga matte”.','Lägg mobilen i ett annat rum.','Arbeta i 20–25 minuter. Ta sedan en kort paus, gärna med rörelse. Det brukar kallas [[pomodoro]].','Kommer du inte igång? Bestäm att du ska arbeta i fem minuter. Att börja är ofta det som tar emot mest.']},
      {h:'Sömn är också plugg', p:'När du sover arbetar hjärnan vidare med det du har lärt dig under dagen. Tonåringar behöver ungefär 8–10 timmar per natt. Många får mindre, och en enstaka dålig natt klarar kroppen. Men att byta sömn mot plugg sent på kvällen lönar sig sällan.'},
      {h:'Stress inför prov', p:'Att vara nervös är vanligt, och lite [[stress]] kan göra dig vaken. Andas lugnt några gånger, läs igenom hela provet och börja med något som du kan. Ett prov visar vad du kunde just den dagen, inte vem du är. Är du stressad nästan jämt, eller får du ont i magen eller sover dåligt av det, prata med mentorn, skolsköterskan eller kuratorn. Då är det kanske mängden arbete som behöver ändras, inte du.'}
    ],
    ord:{
      'aktiv repetition':'Att öva genom att själv plocka fram kunskapen ur minnet, i stället för att bara läsa den igen.',
      'pomodoro':'Ett sätt att plugga i korta pass med pauser emellan. Ordet betyder tomat på italienska, efter en köksklocka som såg ut som en tomat.',
      'stress':'Kroppens sätt att göra sig redo när något känns viktigt eller hotande. Den behöver vila emellan.'
    },
    quiz:[
      {p:'Du har 30 minuter på dig att plugga till ett prov. Vad ger oftast mest?', opts:['Att svara på frågor utan att titta i boken','Att läsa kapitlet två gånger till, långsamt och noga','Att stryka under det viktigaste'], fel:[
        ['Att läsa kapitlet två gånger till, långsamt och noga','Det känns tryggt. Men får du veta vad du minns när texten ligger framför dig?'],
        ['Att stryka under det viktigaste','Det kan vara en början. Men övar du då på att minnas, eller på att hitta i texten?']],
        why:'När du plockar fram svaret ur minnet fastnar det bättre, och du ser direkt vad du behöver öva mer på.'},
      {p:'Du tänker plugga sammanlagt två timmar till ett prov. Hur lägger du bäst upp det?', opts:['En halvtimme om dagen i fyra dagar','Två timmar i sträck kvällen före, när allt är färskt','Två timmar en vecka före, så att det är klart'], fel:[
        ['Två timmar i sträck kvällen före, när allt är färskt','Det kan räcka för stunden. Men hur mycket orkar du ta in den sista halvtimmen?'],
        ['Två timmar en vecka före, så att det är klart','Bra att vara ute i god tid. Men vad händer med minnet om du inte repeterar på en hel vecka?']],
        why:'Samma tid ger mer när den är utspridd. Varje gång du kommer tillbaka stärks minnet.'},
      {p:'Var ska mobilen vara när du behöver koncentrera dig?', opts:['I ett annat rum','Bredvid dig, med skärmen nedåt och ljudet av','I fickan, så att du märker om något viktigt händer'], fel:[
        ['Bredvid dig, med skärmen nedåt och ljudet av','Bättre än med ljud. Men vad gör handen när uppgiften blir tråkig?'],
        ['I fickan, så att du märker om något viktigt händer','Vad händer med koncentrationen varje gång det surrar?']],
        why:'När mobilen är utom räckhåll slipper du bestämma dig för att inte titta, om och om igen.'},
      {p:'Ungefär hur mycket sömn behöver en tonåring per natt?', opts:['8–10 timmar','6–7 timmar','11–12 timmar'], fel:[
        ['6–7 timmar','Många sover så lite. Men tror du att hjärnan behöver mindre sömn under tonåren?'],
        ['11–12 timmar','Så mycket kan små barn behöva. Hur mycket räcker för en tonåring?']],
        why:'Hjärnan utvecklas mycket under tonåren, och den behöver sömnen.'},
      {p:'Klockan är elva kvällen före provet, och du kan inte allt. Vad är klokast?', opts:['Lägga dig och sova','Plugga en timme till, eftersom varje minut räknas nu','Ställa klockan på fyra och plugga innan skolan börjar'], fel:[
        ['Plugga en timme till, eftersom varje minut räknas nu','Hur mycket minns du av det du läser när du är riktigt trött?'],
        ['Ställa klockan på fyra och plugga innan skolan börjar','Hur många timmars sömn blir det? Hur känns huvudet på provet då?']],
        why:'En utvilad hjärna tänker klarare och använder det du kan bättre. Nästa gång kan du börja några dagar tidigare.'},
      {p:'Du blir nervös när provet delas ut, och huvudet känns tomt. Vad kan hjälpa?', opts:['Andas lugnt och börja med en uppgift som du kan','Skriva snabbt, innan du glömmer mer','Göra uppgifterna i ordning och inte gå vidare innan den första är klar'], fel:[
        ['Skriva snabbt, innan du glömmer mer','Kunskapen finns kvar även om det känns tomt. Vad kan få kroppen att lugna sig?'],
        ['Göra uppgifterna i ordning och inte gå vidare innan den första är klar','Vad händer om just den första är den klurigaste?']],
        why:'När du kommer igång med något som du kan brukar kroppen lugna sig, och mer dyker upp i minnet.'}
    ],
    scenarios:[
      {s:'Du har ett prov om en vecka och vet inte var du ska börja.', c:[
        ['Jag delar upp området i små delar och pluggar en del varje dag.', true, 'Ett bra upplägg. Prova pluggplanen i slutet av temat, så får du hjälp att dela upp det.'],
        ['Jag väntar till kvällen före. Jag jobbar bäst under press.', false, 'Många känner så, för då blir det äntligen av. Men trötthet och stress gör att mindre fastnar. Prova att börja med tio minuter i dag.'],
        ['Jag frågar läraren vad som är viktigast att kunna.', true, 'Då vet du vad du ska lägga mest tid på, och du slipper gissa.']]},
      {s:'Du sätter dig med läxan, men mobilen plingar hela tiden.', c:[
        ['Jag svarar snabbt på allt och fortsätter sedan.', false, 'Det känns som att det går fort. Men efter varje avbrott behöver du hitta tillbaka till uppgiften, så läxan tar längre tid.'],
        ['Jag skriver ”pluggar, svarar sen” och lägger mobilen i ett annat rum i 25 minuter.', true, 'Då vet dina vänner varför du är tyst, och du kan svara i lugn och ro i pausen.'],
        ['Jag stänger av ljudet men har mobilen bredvid mig.', false, 'Det är bättre än ingenting. Men så länge du ser den är det frestande att kolla. Prova att lägga den längre bort och se om du märker någon skillnad.']]},
      {s:'Du har läst igenom texten tre gånger, men det känns som att du inte kan något.', c:[
        ['Jag stänger boken och skriver ner allt jag minns.', true, 'Ofta minns man mer än man tror. Titta efter vad du missade och gör om det en annan dag.'],
        ['Jag läser den en fjärde gång.', false, 'Det är det man brukar göra, och det känns tryggt. Men du får inte veta vad du minns så länge texten ligger framför dig. Prova att stänga boken en stund.'],
        ['Jag förklarar högt för någon, eller för mig själv, vad texten handlar om.', true, 'Där förklaringen tar stopp vet du vad du ska titta på igen.']]},
      {s:'Du har tre prov och två inlämningar samma vecka. Du får ont i magen bara av att tänka på det.', c:[
        ['Jag säger till min mentor att det är för mycket på en gång.', true, 'Bra. Lärarna vet inte alltid vad de andra har planerat. Ibland går det att flytta något, och annars kan ni göra en plan tillsammans.'],
        ['Jag sover mindre den veckan, så hinner jag allt.', false, 'Det är begripligt att leta efter tid någonstans. Men med för lite sömn går allt långsammare, och magen mår sällan bättre av det.'],
        ['Jag struntar i alltihop.', false, 'När det blir för mycket vill hjärnan ofta bara stänga av. Det är en signal om att du behöver hjälp att välja, inte att du är lat. Säg till mentorn i dag, ett kort meddelande räcker.']]},
      {s:'Du sover ofta bara fem eller sex timmar. Du ligger med mobilen länge innan du somnar.', c:[
        ['Jag sover ikapp på helgen.', false, 'Det är skönt att sova ut. Men sover du länge på söndagen är du ofta inte trött på kvällen, och så är måndagen där igen.'],
        ['Jag laddar mobilen utanför sovrummet och lägger mig ungefär samma tid varje kväll.', true, 'Två små ändringar som gör stor skillnad för många. Ligger du ändå vaken i flera veckor kan skolsköterskan hjälpa dig.'],
        ['Jag tänker att jag är en sådan som klarar mig på lite sömn.', false, 'Man vänjer sig vid att vara trött, så det kan kännas så. Men nästan alla i din ålder behöver mer. Pröva en vecka med mer sömn och jämför.']]}
    ],
    exercise:{type:'plan', title:'Gör en pluggplan', min:'20–30'}
  },
  {
    id:'vagafel', title:'Våga göra fel', badge:'Vå',
    lead:'Ingen lär sig något nytt utan att göra fel på vägen. Ett fel svar säger inget om hur smart du är. Det visar vad du kan titta närmare på.',
    facts:[
      {h:'Fel svar är information', p:'Ett fel visar vilket steg du behöver öva på. När du ser var det blev fel och rättar det lär du dig ofta mycket. Därför är det värt att titta på dina fel i stället för att gömma dem.'},
      {h:'Varje försök räknas', p:'Även skickliga jägare i naturen misslyckas för det mesta. Ett lejon som jagar ensamt på dagen lyckas ungefär en gång på fem eller sex försök. En isbjörn som jagar säl lyckas ungefär en gång på tio. På ön Isle Royale i USA lyckades vargarna bara ungefär sex gånger av hundra när de jagade älg. De fortsätter ändå.'},
      {h:'När du har kört fast', steps:['Dela upp uppgiften i små steg och börja med det första.','Gör ett försök, även om du är osäker. Då har du något att arbeta vidare med.','Titta på var det blev fel. Vilket steg var det?','Försök igen, gärna på ett nytt sätt, eller ta en paus först.','Fråga någon och visa hur du har tänkt, även om det blev fel. Att be om hjälp är ett sätt att fortsätta.']},
      {h:'När kraven tar över', p:'Det är bra att vilja göra bra ifrån sig. Men för en del blir kraven så höga att det gör ont. Det kallas ofta [[prestationsångest]]. Det kan märkas genom att du skjuter upp saker, gör om dem många gånger, inte vågar lämna in eller aldrig känner dig nöjd. Att tycka att allt måste bli felfritt kallas [[perfektionism]]. Du är värd lika mycket oavsett betyg. Prova att bestämma i förväg vad som är tillräckligt bra. Och prata med någon, till exempel kuratorn, om det tar över din vardag.'}
    ],
    ord:{
      'prestationsångest':'Stark oro för att inte vara tillräckligt bra, till exempel inför ett prov, en redovisning eller en match.',
      'perfektionism':'När man kräver av sig själv att allt ska bli felfritt, och inget annat duger.'
    },
    quiz:[
      {p:'Du får fel på en uppgift. Vad säger det dig?', opts:['Vilket steg i uppgiften du behöver titta närmare på','Att du inte har fallenhet för ämnet','Att du borde ha hållit dig till sådant som du redan kan'], fel:[
        ['Att du inte har fallenhet för ämnet','Kan en enda uppgift visa det? Vad visar den i stället?'],
        ['Att du borde ha hållit dig till sådant som du redan kan','Hur skulle du då lära dig något nytt?']],
        why:'Felet pekar ut var du ska öva. Det säger ingenting om hur smart du är.'},
      {p:'Ungefär hur ofta lyckas ett lejon som jagar ensamt på dagen?', opts:['En gång på fem eller sex försök','Nästan varje gång, för det är savannens skickligaste jägare','Ungefär varannan gång'], fel:[
        ['Nästan varje gång, för det är savannens skickligaste jägare','Bytet är också snabbt och uppmärksamt. Hur ofta tror du att det hinner undan?'],
        ['Ungefär varannan gång','Du är på väg åt rätt håll. Tror du att det är oftare eller mer sällan än så?']],
        why:'Lejonet misslyckas alltså för det mesta, och ändå räcker det. Alla försök behöver inte lyckas.'},
      {p:'Du har suttit länge med en uppgift och kommer inte vidare. Vad hjälper oftast mest?', opts:['Att visa någon hur du har tänkt och var det tog stopp','Att göra om samma sak tills det blir rätt','Att titta i facit och skriva av svaret så att du kan gå vidare'], fel:[
        ['Att göra om samma sak tills det blir rätt','Det är bra att inte ge upp. Men vad händer om det är själva sättet som är fel?'],
        ['Att titta i facit och skriva av svaret så att du kan gå vidare','Facit kan hjälpa. Men vet du efteråt vilket steg som blev fel?']],
        why:'Då kan den andra se var det tog stopp. Ofta är det bara ett litet steg som saknas.'},
      {p:'Hur kan prestationsångest märkas?', opts:['Man skjuter upp saker för att de måste bli perfekta','Man är lite nervös före en redovisning men gör den ändå','Man tycker att skolan är tråkig'], fel:[
        ['Man är lite nervös före en redovisning men gör den ändå','Det är vanlig nervositet. När börjar oron hindra en?'],
        ['Man tycker att skolan är tråkig','Då handlar det mer om lust. Vad handlar prestationsångest om?']],
        why:'Den som skjuter upp saker är inte alltid lat. Ibland är kraven så höga att det inte går att börja.'},
      {p:'En klasskamrat säger fel när hen läser högt, och någon skrattar. Vad hjälper klassen mest?', opts:['Att fler visar att fel är okej','Att de som säger fel slipper läsa högt','Att alla övar hemma, så att ingen säger fel i klassrummet'], fel:[
        ['Att de som säger fel slipper läsa högt','Hur blir det för dem om de aldrig får öva? Vad är det egentligen som behöver ändras?'],
        ['Att alla övar hemma, så att ingen säger fel i klassrummet','Går det att lära sig något nytt helt utan fel?']],
        why:'I en klass där fel är tillåtna vågar fler försöka, och då lär sig fler. Blir någon skrattad åt gång på gång ska en vuxen få veta det.'},
      {p:'Vad är ett bra sätt att ta sig an en stor och klurig uppgift?', opts:['Dela upp den i mindre steg och börja med det första','Vänta tills du känner dig säker på att du klarar hela','Göra allt på en gång, så att du inte tappar tråden på vägen'], fel:[
        ['Vänta tills du känner dig säker på att du klarar hela','Vad brukar komma först, säkerheten eller övningen?'],
        ['Göra allt på en gång, så att du inte tappar tråden på vägen','Om något blir fel, hur ser du då var det hände?']],
        why:'Ett litet första steg gör att du kommer igång, och du ser enklare var något blir fel.'}
    ],
    scenarios:[
      {s:'Du får tillbaka ett matteprov och ser att du har fått fel på flera uppgifter.', c:[
        ['Jag tittar på uppgifterna och försöker se var det blev fel.', true, 'Då får du veta vad du behöver öva på. Ibland är det samma lilla fel som har hänt flera gånger.'],
        ['Jag ber läraren förklara en av uppgifterna.', true, 'Bra. Läraren kan visa var det gick snett, och en uppgift i taget räcker.'],
        ['Jag stoppar ner provet i väskan och tittar aldrig på det igen.', false, 'Det är begripligt att vilja glömma det som kändes dåligt. Vänta gärna till i morgon. Men titta på det då, för det är där du ser vad du kan göra annorlunda.']]},
      {s:'På engelskan ska alla läsa en mening högt. Du är rädd att uttala något fel och att någon ska skratta.', c:[
        ['Jag säger att jag har ont i halsen.', false, 'Det är skönt att slippa i stunden, och många har gjort så. Men rädslan brukar växa när man undviker något. Berätta hellre för läraren hur det känns.'],
        ['Jag läser ändå. Blir något fel rättar jag mig och fortsätter.', true, 'Modigt. Alla som lär sig ett språk säger fel ibland, och de flesta är upptagna med att tänka på sin egen mening.'],
        ['Jag berättar för läraren att jag tycker att det är jobbigt att läsa högt.', true, 'Bra att säga till. Läraren kan hjälpa dig att öva stegvis, till exempel i en mindre grupp först.']]},
      {s:'Du har försökt lösa samma uppgift fyra gånger, och det blir fel varje gång.', c:[
        ['Jag ger upp. Jag är bara dålig på det här.', false, 'Så tänker många när det tar emot. Men fyra försök visar att du kämpar, inte att du är dålig. Ett lejon behöver ofta fler försök än så.'],
        ['Jag tar en paus och visar sedan någon hur jag har tänkt.', true, 'Hjärnan behöver vila ibland. Och när någon annan ser hur du har tänkt går det ofta fort att hitta steget som blev fel.'],
        ['Jag gör likadant en femte gång.', false, 'Att du inte ger upp är en styrka. Men om sättet är fel blir svaret också fel igen. Prova något nytt: ett exempel, en ledtråd eller en fråga till någon.']]},
      {s:'Du ska lämna in en text i morgon. Du har skrivit om början åtta gånger och tycker fortfarande att den är dålig. Du funderar på att inte lämna in alls.', c:[
        ['Jag bestämmer att jag skriver i en timme till och sedan lämnar in det jag har.', true, 'Bra. En gräns hjälper dig att bli klar. Tillräckligt bra är ofta bättre än du själv tror.'],
        ['Jag skriver till läraren att jag har kört fast och frågar vad jag ska satsa på.', true, 'Då får du hjälp att välja. Händer det här ofta kan du också prata med mentorn eller kuratorn om hur kraven känns.'],
        ['Jag lämnar inte in. Hellre inget än något dåligt.', false, 'Det kan kännas säkrare, för då kan ingen säga att den var dålig. Men då får läraren inget att utgå från, och oron är kvar till nästa gång. En ofärdig text går att bygga vidare på.']]},
      {s:'Du fick ett lägre betyg än du hade hoppats på. Du skäms och tänker att alla andra är bättre än du.', c:[
        ['Jag frågar läraren vad jag kan göra för att komma vidare.', true, 'Då blir betyget en utgångspunkt i stället för en dom. Be om en eller två saker att öva på, inte tio.'],
        ['Jag säger till alla att jag inte bryr mig.', false, 'Det är ett vanligt sätt att skydda sig när man är besviken. Men då får ingen veta att du behöver stöd. Säg gärna som det är till åtminstone en person.'],
        ['Jag berättar för någon jag litar på hur det känns.', true, 'Skam blir ofta mindre när man säger den högt. Ett betyg gäller ett ämne just nu, inte dig som person. Är du rädd för hur någon hemma ska reagera, berätta det för mentorn eller kuratorn.']]}
    ],
    exercise:{type:'reflect', title:'Fundera på', questions:['Tänk på något som du kan i dag men inte kunde förut, till exempel att cykla, simma eller spela ett spel. Hur många försök tror du att det tog?','Vad brukar du säga till dig själv när något blir fel? Vad skulle du säga till en kompis i samma läge?','Vem kan du fråga när du har fastnat på något?']}
  }
];
