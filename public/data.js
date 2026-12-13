/* Trafikvägen – all text appen säger, inklusive ihopsatta meningar.
   Samhällskunskap åk 1–3, Lgr22 SH.1-3.1.5 (trafikregler och hur man beter sig
   säkert i trafiken). Fakta: Trafikverket och NTF. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Över gatan',
      scen: 'overgang',
      intro: 'Nivå 1. Över gatan. Här lär du dig var och hur du går över en gata.',
      fel1: 'Inte riktigt. Leta efter ett övergångsställe, stanna vid kanten och titta åt båda håll.',
      uppgifter: [
        { bild: 'overgang', q: 'Var ska du gå över gatan?',
          svar: ['På ett övergångsställe med vita ränder', 'Mellan två parkerade bilar', 'Där vägen svänger'],
          ratt: 0,
          bra: 'Rätt! På övergångsstället vet bilisterna att de ska släppa fram den som går. Mellan bilar och i en kurva syns du sent.',
          fel2: 'Gå över på ett övergångsställe. Mellan bilar och i en kurva ser föraren dig för sent.' },
        { bild: 'titta', q: 'Vad gör du först när du kommer fram till övergångsstället?',
          svar: ['Går rakt ut med en gång', 'Stannar och tittar vänster, höger och vänster igen', 'Blundar och lyssnar'],
          ratt: 1,
          bra: 'Rätt! Du stannar vid kanten och tittar åt båda håll, och en gång till åt vänster. Då hinner du se en bil som kommer.',
          fel2: 'Stanna vid kanten och titta vänster, höger och vänster igen innan du går.' },
        { bild: 'stannat', q: 'Bilen har stannat vid övergångsstället. Vad gör du?',
          svar: ['Går över, men möter förarens blick först', 'Springer fort över', 'Vinkar och väntar på att bilen ska köra'],
          ratt: 0,
          bra: 'Rätt! När bilen står stilla kan du gå, men möt förarens blick så att du vet att hen har sett dig.',
          fel2: 'Gå när bilen står stilla, och möt förarens blick först så att du syns.' },
        { bild: 'rod', q: 'Det är röd gubbe i trafikljuset. Vad gör du?',
          svar: ['Väntar tills den gröna gubben lyser', 'Går över om ingen bil syns', 'Går på mitten av vägen'],
          ratt: 0,
          bra: 'Rätt! Röd gubbe betyder stanna. Du väntar tills den gröna gubben lyser, även om vägen ser tom ut.',
          fel2: 'Röd gubbe betyder stanna. Vänta tills den gröna gubben lyser.' },
        { bild: 'buss', q: 'En buss står stilla vid hållplatsen och skymmer sikten. Vad gör du?',
          svar: ['Går ut framför bussen', 'Springer runt bussen bakom och över vägen', 'Går fram till kanten där du ser och tittar noga innan du går'],
          ratt: 2,
          bra: 'Rätt! Bussen skymmer både dig och bilarna. Gå fram till en plats där du ser vägen och blir sedd, och titta noga först.',
          fel2: 'Gå inte ut framför eller bakom bussen. Gå dit du ser vägen och blir sedd.' }
      ]
    },
    {
      namn: 'Nära vägen',
      scen: 'nara',
      intro: 'Nivå 2. Nära vägen. Leken och vägen hör inte ihop.',
      fel1: 'Inte riktigt. Tänk på att du syns dåligt nära bilar, och att bollen inte är värd något alls.',
      uppgifter: [
        { bild: 'boll', q: 'Bollen rullar ut på gatan. Vad gör du?',
          svar: ['Springer efter bollen direkt', 'Stannar och hämtar en vuxen', 'Väntar tills bilarna stannat och springer sedan'],
          ratt: 1,
          bra: 'Rätt! Du stannar och hämtar en vuxen. En boll kan du få igen, men en bil hinner inte stanna.',
          fel2: 'Stanna och hämta en vuxen. Spring aldrig ut efter en boll.' },
        { bild: 'trottoar', q: 'Var går du när det finns en trottoar?',
          svar: ['På trottoaren', 'På vägen där det är jämnt', 'På cykelbanan'],
          ratt: 0,
          bra: 'Rätt! Trottoaren är för den som går. Cykelbanan är för cyklar, och vägen är för bilar.',
          fel2: 'Gå på trottoaren. Vägen är för bilar och cykelbanan för cyklar.' },
        { bild: 'utan', q: 'Du går på en väg utan trottoar. Vilken sida går du på?',
          svar: ['Höger sida, med bilarna bakom dig', 'Vänster sida, så att du möter bilarna', 'I mitten av vägen'],
          ratt: 1,
          bra: 'Rätt! På vänster sida möter du bilarna och ser dem komma. Trafikverket säger: gå på vänster sida när du möter trafiken.',
          fel2: 'Gå på vänster sida så att du möter bilarna och ser dem komma.' },
        { bild: 'lek', q: 'Var leker du helst?',
          svar: ['På en lekplats eller en gård utan bilar', 'Mellan parkerade bilar', 'På gatan när det är lite trafik'],
          ratt: 0,
          bra: 'Rätt! På en lekplats eller en gård utan bilar kan du leka utan att tänka på trafiken.',
          fel2: 'Lek på en lekplats eller en gård utan bilar, inte på eller vid gatan.' },
        { bild: 'mellan', q: 'Du står mellan två parkerade bilar. Vad gäller?',
          svar: ['Du syns dåligt för andra förare, så gå inte ut där', 'Förarna ser dig direkt', 'Det är den säkraste platsen att gå över'],
          ratt: 0,
          bra: 'Rätt! Mellan parkerade bilar syns du nästan inte alls. Gå till ett övergångsställe i stället.',
          fel2: 'Mellan parkerade bilar syns du dåligt. Gå till ett övergångsställe.' }
      ]
    },
    {
      namn: 'Synas i trafiken',
      scen: 'synas',
      intro: 'Nivå 3. Synas i trafiken. Den som syns i tid hinner bilen väja för.',
      fel1: 'Inte riktigt. Tänk på att mörker och mörka kläder gör att du syns sent, och att reflexen ska sitta lågt.',
      uppgifter: [
        { bild: 'reflex', q: 'Hur långt bort syns du i mörkret om du har reflex?',
          svar: ['Ungefär 125 meter', 'Ungefär 10 meter', 'Ungefär 30 meter'],
          ratt: 0,
          bra: 'Rätt! Med reflex syns du på ungefär 125 meter när bilen har halvljus. Då hinner föraren sakta in.',
          fel2: 'Med reflex syns du på ungefär 125 meter i halvljus. Det är därför reflexen är så viktig.' },
        { bild: 'morker', q: 'Du har mörka kläder och ingen reflex. När ser föraren dig?',
          svar: ['På 125 meters håll', 'Först när bilen är 20–30 meter bort', 'På 300 meters håll'],
          ratt: 1,
          bra: 'Rätt! Utan reflex och i mörka kläder ser föraren dig först på 20–30 meter. Då är det för sent att stanna.',
          fel2: 'Utan reflex syns du först på 20–30 meter. Med ljusa kläder syns du på ungefär 60 meter.' },
        { bild: 'knan', q: 'Var sitter reflexen bäst?',
          svar: ['I fickan', 'Lågt vid knäna, där bilens ljus träffar', 'Högt uppe på mössan'],
          ratt: 1,
          bra: 'Rätt! Reflexen ska hänga fritt och lågt, ungefär vid knäna, där bilens halvljus träffar den. Den ska röra sig när du går.',
          fel2: 'Häng reflexen lågt och fritt, ungefär vid knäna, så att bilens ljus träffar den.' },
        { bild: 'cykel', q: 'När måste cykeln ha lyse?',
          svar: ['Bara när det regnar', 'I mörker och när det är dålig sikt', 'Aldrig om du cyklar på en cykelbana'],
          ratt: 1,
          bra: 'Rätt! I mörker och dålig sikt ska cykeln ha lyse fram och bak, och reflexer. Det gäller även på cykelbanan.',
          fel2: 'Cykeln ska ha lyse fram och bak i mörker och dålig sikt, även på cykelbanan.' },
        { bild: 'hjalm', q: 'Vem måste ha cykelhjälm?',
          svar: ['Alla som är under 15 år', 'Bara den som cyklar fort', 'Ingen, det är frivilligt'],
          ratt: 0,
          bra: 'Rätt! Barn under 15 år ska ha cykelhjälm enligt lagen. Hjälmen skyddar huvudet om du faller, och den ska sitta spänd under hakan.',
          fel2: 'Alla under 15 år ska ha cykelhjälm. Hjälmen ska sitta spänd under hakan.' }
      ]
    }
  ];

  G.LF = {
    ANTAL: 15,
    nivaer: nivaer,
    FRASER: {
      start: 'Trafikvägen. Hjälp Kotten att ta sig fram säkert i trafiken. Tryck på det svar som stämmer.',
      klarniva: 'Nivån är klar!',
      klar: 'Alla nivåer är klara! Nu kan du trafikens regler.',
      slut: 'Du har klarat alla nivåer. Tryck på den gröna knappen för att spela igen.'
    }
  };
})();
