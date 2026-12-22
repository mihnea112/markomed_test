export const metadata = {
  title: "Protecția datelor",
  description: "Cum prelucrează MARKO MED datele cu caracter personal.",
};

// Text taken over from markomed.ro/protectie-date.
const TEXT: string[] = [
  "Protectia datelor dumneavoastra cu caracter personal este importanta pentru noi, prin urmare, acordam o atentie deosebita protejarii vietii private a vizitatorilor care acceseaza site-ul www.markomed.ro, precum si a celor ale caror date cu caracter personal ne-au fost furnizate de o terta parte, sau la care am avut acces dintr-o alta sursa, in conformitate cu Regulamentul (UE) 2016/679 al Parlamentului European si al Consiliului din data de 27 aprilie 2016 privind protectia persoanelor fizice in ceea ce priveste prelucrarea datelor cu caracter personal si libera circulatie a acestor date (denumit in continuare “GDPR”).",
  "Va rugam sa acordati o atentie deosebita lecturarii urmatoarei Politici (denumita in continuare “DPP”) pentru a intelege modul in care vor fi tratate informatiile dumneavoastra („date cu caracter personal”).",
  "DPP explica practicile Marko Med, referitoare la aplicarea prevederilor GDPR, precum si drepturile de care beneficiati cu privire la modul in care informatiile dumneavoastra sunt prelucrate de catre Marko Med.",
  "Prelucrarea datelor cu caracter personal efectuata de Marko Med se va realiza intotdeauna in conformitate cu prevederile GDPR.",
  "Prin DPP, Marko Med doreste sa informeze persoanele vizate cu privire la natura datelor cu caracter personal pe care le colectam si le procesam, precum si cu privire la scopurile prelucrarii. In plus, persoanele vizate sunt informate prin intermediul DPP si cu privire la drepturile de care beneficiaza.",
  "CINE SUNTEM?",
  "Suntem Marko Med, o societate cu sediul social in judetul Timis, str. Iancu Vacarescu nr.19, ap.4, cu numar de ordine in Registrul Comerțului J35/3012/2006, si cod unic de inregistrare RO19055104.",
  "CE SUNT DATELE CU CARACTER PERSONAL?",
  "„Date cu caracter personal” inseamna orice informatii privind o persoana fizica identificata sau identificabila. O persoana fizica identificabila este o persoana fizica care poate fi identificata, direct (de exemplu numele dumneavoastra) sau indirect (de exemplu, prin intermediul datelor pseudonime, cum ar fi un numar de identificare unic). Aceasta inseamna ca datele personale includ lucruri precum adresa de e-mail, domiciliul, telefonul mobil, preferintele personale si obiceiurile de cumparaturi. Acesta ar putea include și identificatori numerici unici, cum ar fi adresa IP a computerului dumneavoastra sau adresa MAC a dispozitivului dumneavoastra mobil, precum si modulele cookie.",
  "CE INSEAMNA PRELUCRAREA DATELOR CU CARACTER PERSONAL?",
  "“Prelucrare” inseamna orice operatiune sau set de operatiuni efectuate asupra datelor cu caracter personal sau asupra seturilor de date cu caracter personal, cu sau fara utilizarea de mijloace automatizate, cum ar fi colectarea, inregistrarea, organizarea, structurarea, stocarea, adaptarea sau modificarea, extragerea, consultarea, utilizarea, divulgarea prin transmitere, diseminarea sau punerea la dispozitie in orice alt mod, alinierea sau combinarea, restrictionarea, stergerea sau distrugerea.",
  "OPERATOR DE DATE CU CARACTER PERSONAL",
  "Operatorul de date cu caracter personal (denumit in continuare “operatorul”) este Marko Med.",
  "PRINCIPII PRIVIND PRELUCRAREA DATELOR",
  "Marko Med se obliga sa respecte principiile de protectie a datelor cu caracter personal prevazute de GDPR, pentru a se asigura ca toate datele sunt:",
  "Prelucrate in mod corect, legal si transparent;",
  "Colectate in scopuri specificate, explicite si legitime;",
  "Adecvate, relevante si limitate in raport cu scopurile pentru care sunt prelucrate;",
  "Corecte si actualizate;",
  "Pastrate intr-o forma care nu permite identificarea persoanelor vizate mai mult timp decat este necesar in raport de scopul prelucrarii;",
  "Procesate in conformitate cu drepturile persoanei vizate, intr-un mod care sa asigure o securitate adecvata a prelucrarii, astfel incat datele sa fie integre, confidentiale si disponibile.",
  "TEMEIUL SI SCOPURILE PRELUCRARII DATELOR CU CARACTER PERSONAL",
  "In scopul incheierii si executarii contractelor – Conform art. 6 alin. 1 lit. b) din GDPR, pot fi prelucrate date personale in scopul incheierii sau executarii contractului. Pentru a putea sa va oferim produsele si serviciile noastre, este nevoie sa prelucram date cu caracter personal care va apartin.",
  "In scopul indeplinirii unor obligatii legale – Conform art. 6 alin. 1 lit. c) din GDPR, pot fi prelucrate date personale in scopul indeplinirii unor obligatii legale. Solicitam o serie de date personale, in scopul de a ne indeplini obligatiile impuse de catre autoritatile fiscale in legatura cu facturarea si raportarile catre autoritatile fiscale.",
  "In scop de marketing – Conform art. 6 alin. 1 lit. a) din GDPR, pot fi prelucrate date personale daca persoana vizata si-a dat consimtamantul pentru prelucrarea datelor sale cu caracter personal pentru unul sau mai multe scopuri specifice. Astfel, in anumite situatii, datele dumneavoastra cu caracter personal vor fi utilizate cu scopul de a va transmite mesaje de marketing, oferte, stiri, viitoare campanii, invitatii la diverse evenimente.",
  "In scopul indeplinirii obiectului nostru de activitate – Conform art. 6 alin. 1 lit. a) din GDPR, pot fi prelucrate date personale daca persoana vizata si-a dat consimtamantul pentru prelucrarea datelor sale cu caracter personal pentru unul sau mai multe scopuri specifice. Astfel, va putem contacta sau putem transmite datele dumneavoastra cu caracter personal in scopul realizarii obiectului nostru de activitate.",
  "DIVULGAREA DATELOR CU CARACTER PERSONAL CATRE TERTI",
  "Datele cu caracter personal prelucrate de catre Marko Med vor putea fi divulgate si/sau transferate catre terti doar in situatia in care exista consimtamantul dumneavoastra expres pentru a proceda in acest sens, cu exceptia situatiilor in care exista o obligatie legala/contractuala pentru Marko Med de a proceda in acest mod.",
  "Va rugam sa aveti in vedere faptul ca este posibil ca, in anumite circumstante, sa avem obligatia de a divulga datele dumneavoastra cu caracter personal, partenerilor cu care Marko Med colaboreaza si/sau altor terti furnizori de servicii ai Marko Med.",
  "PRELUCRARE AUTOMATA DE DATE. COOKIE",
  "In acest sens puteti consulta Politica noastra de Cookie, disponibila pe site, si va puteti exercita dreptul de a dezactiva Cookies, astfel cum este mai jos precizat.",
  "PERIOADA STOCARII DATELOR",
  "Marko Med poate pastra datele prelucrate pentru diferite perioade de timp, apreciate ca fiind rezonabile, in conformitate cu scopurile indicate anterior. Pastram datele dumneavoastra numai pentru perioada necesara pentru atingerea scopului pentru care deținem datele, pentru a satisface nevoile dumneavoastra sau pentru a ne indeplini obligatiile impuse de lege.",
  "Pentru a sti cat timp pot fi pastrate datele dumneavoastra, folosim urmatoarele criterii:",
  "Atunci cand achizitionati produse si servicii, pastram datele dumneavoastra personale pe durata relatiei noastre contractuale;",
  "In cazul in care participati la o oferta promotionala, pastram datele dumneavoastra personale pe durata ofertei promotionale;",
  "In cazul in care ne contactati pentru o intrebare, pastram datele dumneavoastra personale pe durata necesara procesarii intrebarilor dvs.;",
  "In cazul in care v-ati oferit consimtamantul pentru marketing, pastram datele dumneavoastra personale pana cand va dezabonati sau solicitati sa le stergem sau dupa o perioada de inactivitate (fara o interactiune activa cu marcile noastre) definite in conformitate cu reglementarile si indrumarile locale;",
  "In cazul in care modulele cookie sunt stocate pe computer, le pastram atata timp cat este necesar pentru ca acestea sa isi atinga scopurile (de exemplu, pe durata unei sesiuni pentru cookie-urile de cos de cumparaturi sau cookie-urile pentru ID-uri de sesiune) si pentru o perioada definita in conformitate cu reglementarile si indrumarile locale.",
  "DREPTURILE PERSOANELOR VIZATE",
  "In conformitate cu GDPR, aveti o serie de drepturi cu privire la datele personale pe care Marko Med le prelucreaza:",
  "Dreptul de acces la datele prelucrare – Aveti dreptul de a accesa datele personale pe care le detinem. Prima furnizare de informatii se va face fara a percepe niciun fel de taxa. Daca veti mai avea nevoie de copii ale informatiilor deja furnizate, este posibil sa percepem o taxa rezonabila tinand cont de costurile administrative de furnizare a informatiilor. Solicitarile vadit neintemeiate, excesive sau repetate pot sa nu primeasca un raaspuns.",
  "Dreptul la rectificarea datelor – Aveti dreptul sa cereti ca Datele dumneavoastra sa fie rectificate daca sunt inexacte sau invechite si/sau sa le completati daca acestea sunt incomplete.",
  "Dreptul la stergerea datelor (“dreptul de a fi uitat”) – In unele cazuri, aveti dreptul de a obtine stergerea sau distrugerea Datelor dumneavoastra. Acesta nu este un drept absolut, deoarece uneori s-ar putea sa fim fortati sa pastram Datele dumneavoastra din motive legale sau juridice.",
  "Dreptul la restrictionarea prelucrarii – Aveti dreptul sa solicitati restrictionarea procesarii Datelor dumneavoastra. Acest lucru inseamna ca prelucrarea Datelor dumneavoastra este limitata, astfel incat sa putem pastra Datele, dar sa nu le utilizam sau sa le procesam. Acest drept se aplica in circumstante specifice prevazute de Regulamentul general privind protectia datelor, si anume:",
  "– exactitatea Datelor este contestata de persoana vizata (adica de dumneavoastra), pentru o perioada care permite operatorului (adica Marko Med) sa verifice corectitudinea Datelor;",
  "– prelucrarea este ilegala si persoana vizata (adica dumneavoastra) se opune stergerii Datelor si solicita restrictia de utilizare a acestora;",
  "– operatorul (de exemplu, Marko Med) nu mai are nevoie de Date pentru prelucrare, dar acestea sunt solicitate de persoana vizata (adica de dumneavoastra) pentru stabilirea, exercitarea sau apararea unor pretentii legale;",
  "– persoana vizata (adica dumneavoastra) a ridicat obiectii procesarii bazata pe motive legitime din partea operatorului (in acest caz Marko Med) in temeiul verificarii daca motivele legitime ale operatorului (Marko Med) depasesc pe cele ale persoanei vizate (adica dumneavoastra).",
  "Dreptul la portabilitatea datelor – Aveti dreptul sa mutati, sa copiati sau sa transferati datele care va intereseaza din baza noastra de date intr-o alta. Acest lucru se aplica numai datelor pe care le-ati furnizat, atunci cand procesarea se bazeaza pe consimtamantul dumneavoastra sau pe baza unui contract si este implementata prin mijloace automate.",
  "Dreptul de opozitie – Va puteti opune in orice moment prelucrarii datelor dumneavoastra atunci cand o astfel de prelucrare se bazeaza pe un interes legitim.",
  "Dreptul de a retrage consimtamantul in orice moment – Va puteti retrage consimtamantul in ceea ce priveste prelucrarea datelor dumneavoastra atunci cand o astfel de procesare se bazeaza pe consimtamant. Retragerea consimtamantului nu afecteaza legalitatea prelucrarii pe baza consimtamantului inainte de retragerea acestuia.",
  "Dreptul de a depune o plangere la autoritatea de supraveghere competenta – Aveti dreptul sa depuneti o plangere in fata autoritatii de protectie a datelor din tara dumneavoastra de resedinta sau de domiciliu pentru a contesta practicile de protectie a datelor oferite de Marko Med.",
  "Dreptul de a va opune prelucrarii datelor dumneavoastra de catre noi atunci cand desfasuram actiuni in interes public sau in interesele legitime proprii sau ale unui tert – Va puteti opune in orice moment prelucrarii datelor dumneavoastra atunci cand o astfel de prelucrare se bazeaza pe un interes legitim.",
  "Dreptul de a dezactiva Cookies – aveti dreptul sa dezactivati modulele cookie. Setarile din browser-ele de Internet sunt de obicei programate in mod implicit pentru a accepta modulele cookie, dar puteti sa le reglati usor modificand setarile browser ului. Multe module cookie sunt utilizate pentru a spori gradul de utilizare sau functionalitate a site-urilor web / aplicatiilor; prin urmare, dezactivarea modulelor cookie va poate impiedica sa utilizati anumite parti ale site-urilor sau aplicatiilor noastre, asa cum este detaliat in tabelul Cookie relevant. Daca doriti sa restrictionati sau sa blocati toate cookie-urile stabilite de site-urile web / aplicatiile noastre (care va pot impiedica sa utilizati anumite parti ale site-ului) sau orice alte site-uri / aplicatii, puteti face acest lucru prin setarile browserului. Functia Ajutor din browserul dumneavoastra va va indruma cum. Pentru mai multe informatii, consultati link-ul http://www.aboutcookies.org/;",
  "Va puteti exercita oricare dintre aceste drepturi in ceea ce priveste datele personale pe care Marko Med le prelucreaza prin adresarea unei simple cereri catre DPO-ul Marko Med. Intr-o astfel de situatie este foarte posibil sa solicitam o dovada a identitatii dumneavoastra.",
  "Informatiile pe care le primim despre dumneavoastra pot fi accesate si stocate o perioada mai lunga de timp atunci cand fac obiectul unei solicitari de natura juridica sau unei obligatii legale, al unei anchete guvernamentale, sau al unor investigatii privind posibile incalcari ale conditiilor sau politicilor noastre, sau in alte cazuri pentru a preveni prejudiciile.",
  "EXONERARE DE RASPUNDERE",
  "Site-ul Marko Med poate contine legaturi catre alte site-uri si/sau alte pagini web care nu sunt proprietatea Marko Med nu isi asuma nicio responsabilitate cu privire la continutul acestor site-uri si, prin urmare, nu va putea fi tinuta raspunzatoare pentru continutul, publicitatea, bunurile, serviciile, software-ul, informatiile sau alte materiale disponibile pe sau prin intermediul acestor site-uri. Marko Med nu va fi responsabila de pierderea datelor cu caracter personal, de orice efecte negative asupra datelor personale ale vizitatorilor sau de alte daune morale si/sau patrimoniale cauzate de accesul la respectivele site-uri.",
  "ACTUALIZAREA POLITICII DE PROTECTIE SI PRELUCRARE A DATELOR CU CARACTER PERSONAL",
  "Va rugam sa aveti in vedere faptul ca prezenta Politica de protectie a datelor cu caracter personal poate face obiectul unor modificari periodice de continut, prin actualizarea site-ului Marko Med.",
  "Cum va vom anunta despre modificarile aduse acestei Politici?",
  "CONTACT",
  "Daca aveti intrebari sau preocupari cu privire la modul in care tratam si folosim datele dumneavoastra cu caracter personal sau doriti sa va exercitati oricare dintre drepturile dumneavoastra, va rugam sa ne contactati accesand datele de contact ale DPO-ului nostru.",
  "Nume DPO: Milorad Avramovic",
  "E-mail DPO: office@markomed.ro",
  "Tel. DPO: 0723 174 945",
  "Adresa de corespondenta DPO: Timisoara, Str. Iancu Vacarescu nr.19, ap.4, jud. Timis"
];

const isHeading = (line: string) => line === line.toUpperCase() && line.length < 100;

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Protecția datelor</h1>
      <div className="mt-8 space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
        {TEXT.map((line, i) => isHeading(line)
          ? <h2 key={i} className="pt-4 text-lg font-bold text-slate-900 dark:text-white">{line}</h2>
          : <p key={i}>{line}</p>)}
      </div>
    </div>
  );
}
