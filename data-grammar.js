/* Grammatik der 1. Klasse AHS (nach den Grammatik-Themen von MORE! 1). Übungszeilen:
   "Satz mit ___ | richtig | falsch | falsch # Tipp"   oder   "o:Satz in richtiger Reihenfolge."  */
const GRAMMAR={

plural:{t:"Plural nouns",de:"Mehrzahl: ein Buch, zwei Bücher",ex:`
<p>Meistens hängt man im Englischen einfach <b>-s</b> an: <i>a book → two book<b>s</b>, a cat → three cat<b>s</b></i>.</p>
<p>Nach <i>-s, -sh, -ch, -x</i> kommt <b>-es</b>: <i>bus → bus<b>es</b>, box → box<b>es</b>, sandwich → sandwich<b>es</b></i>.</p>
<p>Mitlaut + <b>-y</b> wird zu <b>-ies</b>: <i>baby → bab<b>ies</b>, party → part<b>ies</b></i>. Aber Selbstlaut + y bleibt: <i>boy → boy<b>s</b></i>, <i>pony → pon<b>ies</b></i>.</p>
<p><b>Unregelmäßige</b> Mehrzahl musst du auswendig lernen:<br><i>child → <b>children</b>, man → <b>men</b>, woman → <b>women</b>, foot → <b>feet</b>, tooth → <b>teeth</b>, mouse → <b>mice</b>, fish → <b>fish</b>, sheep → <b>sheep</b></i>.</p>`,q:`
I've got two ___ in my school bag. | books | book | bookes # Mehrzahl → -s
There are three ___ on the desk. | boxes | boxs | box # nach -x → -es
The ___ are in the garden. | children | childs | childrens # child → children
Look at the two ___. They are so cute! | babies | babys | babyes # Mitlaut + y → -ies
I brush my ___ every morning. | teeth | tooths | teeths # tooth → teeth
Pirates sometimes have only one leg and one foot, not two ___. | feet | foots | feets # foot → feet
There are four ___ in the box. | mice | mouses | mices # mouse → mice
We've got five ___ in our tank. | fish | fishs | fishies # fish bleibt fish
The farm has got three ___. | ponies | ponys | ponyes # pony → ponies
Two ___ are talking to the teacher. | men | mans | mens # man → men
My sister has got lots of ___. | friends | friend | friendes # Mehrzahl → friends
o:The children are in the classroom.
o:I have got two brothers and three sisters.
`},
imper:{t:"Imperatives",de:"Befehlsform: Open the door! Don’t speak!",ex:`
<p>Mit dem <b>Imperativ</b> (Befehlsform) gibst du Anweisungen. Du nimmst einfach die <b>Grundform</b> des Verbs, ohne <i>you</i>:</p>
<p><i><b>Open</b> your books. <b>Listen</b> to the song. <b>Sit</b> down, please.</i></p>
<p>Verneinung mit <b>Don't</b> + Grundform: <i><b>Don't</b> speak. <b>Don't</b> run in the classroom.</i></p>
<p>Mit <b>Let's</b> machst du einen Vorschlag für alle: <i><b>Let's</b> sing a song!</i></p>`,q:`
___ your books, please. | Open | Opens | To open # Grundform am Satzanfang
___ talk in class! | Don't | Not | No # Verbot → Don't
Please ___ down, children. | sit | sits | sitting # Grundform
___ go to the zoo! | Let's | Lets | Let # Vorschlag → Let's
___ to the teacher. | Listen | Listens | Listening # Grundform
Don't ___ on the board. | write | writes | writing # Don't + Grundform
___ the window, please. It's cold. | Close | Closes | Closing # Grundform
___ late for school! | Don't be | Not be | Don't are # Verbot mit be
___ out your pencil case. | Take | Takes | Taking # Grundform
___ the numbers in your exercise book. | Write | Writes | You write # keine Person beim Befehl
o:Don't run in the classroom.
o:Please stand up and close the door.
`},
tobe:{t:"to be (am, is, are)",de:"Das Verb „sein“: I am, you are, he is …",ex:`
<p>Das Verb <b>to be</b> (sein) hat drei Formen in der Gegenwart:</p>
<table class="tbl"><tr><td>I</td><td><b>am</b> (I'm)</td></tr><tr><td>you / we / they</td><td><b>are</b> (you're, we're, they're)</td></tr><tr><td>he / she / it</td><td><b>is</b> (he's, she's, it's)</td></tr></table>
<p><i>I<b>'m</b> eleven. My sister <b>is</b> nine. We <b>are</b> from Austria. The parrot<b>'s</b> in the tree.</i></p>`,q:`
I ___ eleven years old. | am | is | are # I → am
My brother ___ at school. | is | am | are # he → is
We ___ from Vienna. | are | is | am # we → are
The monkeys ___ in the tree. | are | is | am # Mehrzahl → are
It ___ a big giraffe. | is | are | am # it → is
You ___ my best friend. | are | is | am # you → are
Sophie and Tom ___ in class 1A. | are | is | am # zwei Personen → are
The parrot ___ very beautiful. | is | are | am # ein Tier → is
They ___ happy today. | 're | 's | 'm # they're
She ___ from England. | 's | 're | 'm # she's
o:My name is Lionel and I am eleven.
o:The lions are next to the penguins.
`},
thereis:{t:"there is / there are",de:"Es gibt …: There is a lion. There are two lions.",ex:`
<p>Mit <b>there is / there are</b> sagst du, was es irgendwo gibt (deutsch: <i>es gibt</i>, <i>da ist</i>, <i>da sind</i>).</p>
<p>Einzahl: <b>There is</b> (There's) <i>a book on my desk.</i></p>
<p>Mehrzahl: <b>There are</b> <i>three books on my desk.</i></p>
<p>Frage: <i><b>Is there</b> a zoo in your town? <b>Are there</b> any monkeys?</i></p>`,q:`
___ a big tree in the park. | There is | There are | It is # Einzahl → There is
___ two giraffes at the zoo. | There are | There is | They are # Mehrzahl → There are
There ___ a pencil under the chair. | is | are | am # ein Bleistift → is
There ___ lots of animals in the wildlife park. | are | is | am # viele Tiere → are
___ there a parrot in the cage? | Is | Are | Do # Frage Einzahl
___ there any penguins? | Are | Is | Do # Frage Mehrzahl
There ___ five children in the garden. | are | is | be # children = Mehrzahl
There ___ a lion behind the rock. | 's | 're | are # There's
There are three ___ on the desk. | books | book | a book # Mehrzahl nach there are
___ an apple in my school bag. | There's | There are | It's # Einzahl
o:There is a monkey in the tree.
o:There are two penguins in the water.
`},
prep:{t:"Prepositions of place",de:"Wo ist etwas? in, on, under, behind, next to, in front of",ex:`
<p>Diese Wörter sagen, <b>wo</b> etwas ist:</p>
<p><b>in</b> = in · <b>on</b> = auf · <b>under</b> = unter · <b>behind</b> = hinter · <b>next to</b> = neben · <b>in front of</b> = vor</p>
<p><i>The cat is <b>in</b> the box. The book is <b>on</b> the desk. The ball is <b>under</b> the chair. The dog is <b>behind</b> the tree. Tom is <b>next to</b> Anna. The car is <b>in front of</b> the school.</i></p>`,q:`
The book is ___ the desk. (auf) | on | in | under # auf → on
The cat is ___ the box. (in) | in | on | at # in → in
My shoes are ___ the bed. (unter) | under | on | behind # unter → under
The monkey is ___ the tree. (hinter) | behind | in front | next # hinter → behind
Tom sits ___ Anna. (neben) | next to | next | near of # neben → next to
The bus stops ___ the school. (vor) | in front of | in front | before of # vor → in front of
The pencil is ___ my pencil case. (in) | in | on | under # in → in
The parrot is ___ Buddy's head. (auf) | on | in | under # auf → on
There's a ball ___ the chair. (unter) | under | behind | on # unter → under
The door is ___ the window. (neben) | next to | in | on # neben → next to
o:The dog is under the table.
o:My bag is next to the chair.
`},
havegot:{t:"have got / has got",de:"Besitz: I have got a dog. She has got blue eyes.",ex:`
<p>Mit <b>have got</b> sagst du, was jemand <b>hat</b> (besitzt) oder wie jemand aussieht.</p>
<p><i>I / you / we / they <b>have got</b> ('ve got)</i> – <i>he / she / it <b>has got</b> ('s got)</i></p>
<p>Verneinung: <i>I <b>haven't got</b> a cat. He <b>hasn't got</b> a ship.</i></p>
<p>Frage und Kurzantwort: <i><b>Have</b> you <b>got</b> a pet? – Yes, I <b>have</b>. / No, I <b>haven't</b>.</i><br><i><b>Has</b> she <b>got</b> red hair? – Yes, she <b>has</b>. / No, she <b>hasn't</b>.</i></p>`,q:`
I ___ got a big brother. | have | has | am # I → have got
The pirate ___ got a wooden leg. | has | have | is # he → has got
We ___ got a new teacher. | have | has | are # we → have got
She ___ got long hair. | has | have | is # she → has got
My parrot ___ got a long tail. | hasn't | haven't | isn't # it → hasn't got
They ___ got a ship. | haven't | hasn't | aren't # they → haven't got
___ you got a pet? | Have | Has | Are # Frage mit you
___ Tamara got red hair? | Has | Have | Is # Frage mit she
Have you got a sister? – Yes, I ___. | have | has | got # Kurzantwort
Has he got a beard? – No, he ___. | hasn't | haven't | isn't # Kurzantwort
o:The captain has got a blue ship.
o:Have you got a brother or a sister?
`},
tobeneg:{t:"to be: negative & questions",de:"Verneinung und Fragen mit am, is, are",ex:`
<p>Verneinung: einfach <b>not</b> nach <i>am, is, are</i>:</p>
<p><i>I<b>'m not</b> tired. He <b>isn't</b> (is not) happy. We <b>aren't</b> (are not) at home.</i></p>
<p>Fragen: Die Form von <i>be</i> kommt <b>vor</b> die Person:</p>
<p><i><b>Are</b> you OK? – Yes, I <b>am</b>. / No, I<b>'m not</b>.</i><br><i><b>Is</b> she sad? – Yes, she <b>is</b>. / No, she <b>isn't</b>.</i><br><i>Why <b>are</b> you tired? Where <b>is</b> Mike?</i></p>`,q:`
I ___ hungry. I'm fine. | 'm not | isn't | aren't # I → 'm not
Mike ___ at school today. He is ill. | isn't | aren't | 'm not # he → isn't
We ___ bored. This is fun! | aren't | isn't | 'm not # we → aren't
___ you OK? | Are | Is | Am # Frage mit you
___ Miss Baker angry? | Is | Are | Am # Frage mit she
Are you tired? – Yes, I ___. | am | is | are # Kurzantwort mit I
Is he nervous? – No, he ___. | isn't | aren't | not # Kurzantwort
Where ___ my school bag? | is | are | am # eine Tasche → is
Why ___ they so excited? | are | is | am # they → are
It ___ cold today. It's hot! | isn't | aren't | 'm not # it → isn't
o:Are you happy today?
o:My friends aren't at home.
`},
poss:{t:"Possessives (my, your, his …)",de:"Besitzanzeigende Fürwörter",ex:`
<p>Diese Wörter sagen, <b>wem</b> etwas gehört:</p>
<table class="tbl"><tr><td>I → <b>my</b></td><td>mein</td></tr><tr><td>you → <b>your</b></td><td>dein / euer / Ihr</td></tr><tr><td>he → <b>his</b></td><td>sein</td></tr><tr><td>she → <b>her</b></td><td>ihr</td></tr><tr><td>it → <b>its</b></td><td>sein / ihr (Ding, Tier)</td></tr><tr><td>we → <b>our</b></td><td>unser</td></tr><tr><td>they → <b>their</b></td><td>ihr (Mehrzahl)</td></tr></table>
<p><i>This is <b>my</b> guitar. Jack is <b>her</b> boyfriend. The band is great. <b>Its</b> name is Project 11.</i></p>
<p>Achtung: <b>its</b> (sein) ist nicht <b>it's</b> (= it is)!</p>`,q:`
I play the guitar. This is ___ guitar. | my | me | I # I → my
Tom plays the drums. ___ drums are red. | His | Her | Its # Tom → his
Jessica is ___ sister. She's my sister. | my | me | mine # mein → my
Anna is a singer. ___ voice is beautiful. | Her | His | She # Anna → her
We've got a band. ___ band is called The Stars. | Our | We | Us # we → our
The dog is happy. ___ name is Buddy. | Its | It's | His # ein Tier/Ding → its
They are in a band. ___ concert is tomorrow. | Their | They | There # they → their
What's ___ name? – I'm Lionel. | your | you | you're # you → your
My friends live here. This is ___ house. | their | there | they're # their = ihr
Mr Davis is ___ teacher. He teaches us. | our | us | we # we → our
o:This is my sister and that is her boyfriend.
o:What is your favourite band?
`},
can:{t:"can / can't",de:"Können: I can swim. I can't sing.",ex:`
<p>Mit <b>can</b> sagst du, was jemand <b>kann</b>; mit <b>can't</b> (cannot), was jemand <b>nicht kann</b>.</p>
<p><i>can</i> ist für alle Personen gleich, und danach kommt die <b>Grundform</b> (ohne <i>to</i>):</p>
<p><i>I <b>can</b> play the drums. She <b>can't</b> sing. He <b>can</b> walk on his hands.</i></p>
<p>Frage: <i><b>Can</b> you juggle? – Yes, I <b>can</b>. / No, I <b>can't</b>.</i></p>`,q:`
She can ___ the guitar. | play | plays | to play # can + Grundform
He ___ swim. He's scared of water. | can't | don't | isn't # nicht können → can't
I can ___ on my head. | stand | stands | standing # Grundform
___ you dance? | Can | Do | Are # Frage mit can
Can you juggle? – Yes, I ___. | can | do | am # Kurzantwort
Can he sing? – No, he ___. | can't | doesn't | isn't # Kurzantwort
My dog ___ open the door! | can | cans | can to # can bleibt gleich
We ___ hear you. Please speak loud! | can't | cannot to | not can # can't + Grundform
Can Tom ___ the drums? | play | plays | playing # Grundform nach can
They ___ wiggle their ears. | can | can to | cans # can + Grundform
o:Can you play the piano?
o:My brother can't touch his nose with his tongue.
`},
pres:{t:"Present simple",de:"Gegenwart: I play, he plays – mit -s bei he, she, it",ex:`
<p>Das <b>present simple</b> verwendest du für <b>Gewohnheiten</b> und Dinge, die <b>immer</b> oder <b>regelmäßig</b> passieren.</p>
<p>Bei <b>he / she / it</b> hängst du <b>-s</b> an: <i>I play → he play<b>s</b>, I live → she live<b>s</b></i>.</p>
<p>Besonderheiten: <i>go → go<b>es</b>, watch → watch<b>es</b>, catch → catch<b>es</b></i>; Mitlaut + y → <b>-ies</b>: <i>fly → fl<b>ies</b>, carry → carr<b>ies</b></i>; <i>have → <b>has</b></i>.</p>
<p><i>Sherlock <b>lives</b> in London. He <b>wears</b> a hat. He always <b>catches</b> the bad people.</i></p>`,q:`
Sherlock ___ in London. | lives | live | living # he → -s
I ___ to school by bus. | go | goes | going # I → ohne -s
My sister ___ a black hat. | wears | wear | wearing # she → -s
The dog ___ the ball. | catches | catchs | catch # -ch → -es
He ___ to the park every day. | goes | gos | go # go → goes
We ___ football on Fridays. | play | plays | playing # we → ohne -s
The bird ___ into the tree. | flies | flys | fly # Mitlaut + y → -ies
Doctor Grey ___ the office at five. | leaves | leave | leavs # she/he → -s
They ___ the people in the street. | watch | watches | watchs # they → ohne -s
Sherlock ___ a pipe in his mouth. | has | haves | have # have → has
o:He smiles in the mirror every morning.
o:My friends play football in the park.
`},
alot:{t:"a lot of / lots of / how many",de:"Viel, viele: a lot of / lots of",ex:`
<p><b>a lot of</b> und <b>lots of</b> bedeuten <b>viel / viele</b>. Du kannst sie bei Mehrzahl und bei Dingen, die man nicht zählen kann, verwenden:</p>
<p><i>There are <b>a lot of</b> trees in the park. She has got <b>lots of</b> books. We have <b>a lot of</b> homework.</i></p>
<p>Frage nach der Anzahl: <b>How many</b> + Mehrzahl: <i><b>How many</b> frogs can you see?</i></p>`,q:`
There are ___ trees in the park. | lots of | lots | a lot # lots of + Nomen
She has got a ___ books about pirates. | lot of | lots of | lot # a lot of
___ cats have you got? | How many | How much | How # Anzahl → How many
We've got a lot ___ homework today. | of | off | on # a lot of
I eat lots of ___. | apples | apple | an apple # Mehrzahl nach lots of
How many ___ can you see? | birds | bird | a bird # How many + Mehrzahl
There are ___ people in the street. | a lot of | a lot | much of # a lot of
He's got lots ___ friends. | of | from | with # lots of
___ children are in your class? | How many | How much | How old # Anzahl
There are a lot of ___ at the zoo. | animals | animal | an animal # Mehrzahl
o:There are lots of beautiful trees in the park.
o:How many brothers have you got?
`},
presneg:{t:"Present simple: negative",de:"Verneinung: I don’t like … He doesn’t like …",ex:`
<p>Verneinung im <b>present simple</b>:</p>
<p><i>I / you / we / they</i> + <b>don't</b> (do not) + Grundform<br><i>he / she / it</i> + <b>doesn't</b> (does not) + Grundform</p>
<p><i>I <b>don't like</b> fish. She <b>doesn't eat</b> meat. They <b>don't drink</b> milk.</i></p>
<p>Achtung: Nach <i>doesn't</i> kommt <b>kein -s</b> mehr: <i>He doesn't <b>like</b></i> (nicht: likes).</p>`,q:`
I ___ like broccoli. | don't | doesn't | not # I → don't
She ___ eat meat. She's a vegetarian. | doesn't | don't | isn't # she → doesn't
We ___ have lunch at school. | don't | doesn't | aren't # we → don't
My dad ___ drink coffee. | doesn't | don't | not # he → doesn't
He doesn't ___ chips. | like | likes | liking # nach doesn't kein -s
They ___ eat fish. | don't | doesn't | isn't # they → don't
The cat doesn't ___ vegetables. | eat | eats | eating # Grundform
You ___ like tea, right? | don't | doesn't | aren't # you → don't
Tom ___ go to school on Sundays. | doesn't | don't | isn't # Tom → doesn't
I don't ___ rice for breakfast. | have | has | having # Grundform
o:My sister doesn't like tomatoes.
o:We don't eat meat on Fridays.
`},
articles:{t:"Articles: a / an",de:"Unbestimmter Artikel: a apple oder an apple?",ex:`
<p>Der unbestimmte Artikel heißt <b>a</b> oder <b>an</b> (ein, eine).</p>
<p><b>a</b> vor einem <b>Mitlaut</b> (Konsonant): <i><b>a</b> banana, <b>a</b> carrot, <b>a</b> pizza</i></p>
<p><b>an</b> vor einem <b>Selbstlaut</b> (a, e, i, o, u): <i><b>an</b> apple, <b>an</b> egg, <b>an</b> orange, <b>an</b> ice cream</i></p>
<p>Entscheidend ist der <b>Laut</b>, den man hört: <i><b>an</b> hour</i> (h ist stumm), aber <i><b>a</b> uniform</i> (gesprochen „ju“).</p>`,q:`
I've got ___ apple in my bag. | an | a | the a # Selbstlaut → an
She eats ___ banana every day. | a | an | some a # Mitlaut → a
Can I have ___ egg, please? | an | a | one an # Selbstlaut → an
He's got ___ orange. | an | a | two # Selbstlaut → an
We need ___ carrot for the soup. | a | an | a an # Mitlaut → a
I'd like ___ ice cream. | an | a | the an # Selbstlaut → an
There's ___ onion on the table. | an | a | two # Selbstlaut → an
It's ___ big pizza! | a | an | the an # big beginnt mit Mitlaut
My mum is ___ cook. | a | an | one an # Mitlaut → a
We have lunch in ___ hour. | an | a | the an # h ist stumm → an
o:I have an egg and a sausage for breakfast.
o:Can I have an orange juice please?
`},
freq:{t:"Adverbs of frequency",de:"Wie oft? always, usually, often, sometimes, never",ex:`
<p>Diese Wörter sagen, <b>wie oft</b> etwas passiert:</p>
<p><b>always</b> (immer) · <b>usually</b> (normalerweise) · <b>often</b> (oft) · <b>sometimes</b> (manchmal) · <b>never</b> (nie)</p>
<p>Sie stehen <b>vor</b> dem Hauptverb: <i>I <b>always</b> have breakfast. She <b>never</b> eats meat.</i></p>
<p>Aber <b>nach</b> <i>am / is / are</i>: <i>He <b>is always</b> hungry.</i></p>`,q:`
I ___ have cereal for breakfast. (immer) | always | never | sometimes # immer → always
She ___ eats meat. She's a vegetarian. | never | always | often # nie → never
We ___ have pizza on Fridays. (oft) | often | never | always # oft → often
He is ___ late for school. (nie) | never | always | usually # nie → never
I ___ go to bed at nine. (normalerweise) | usually | never | sometimes # normalerweise → usually
They ___ eat fish. (manchmal) | sometimes | always | never # manchmal → sometimes
My dog ___ hungry. (immer) | is always | always is | always # nach is
I ___ football on Saturdays. (oft) | often play | play often | often playing # vor dem Hauptverb
Tom ___ has lunch at school. (immer) | always | never | often # immer → always
My mum ___ drinks tea in the evening. (oft) | often | never | sometimes # oft → often
o:I usually have toast for breakfast.
o:My brother is never tired.
`},
presq:{t:"Present simple: questions",de:"Fragen mit do / does und Kurzantworten",ex:`
<p>Fragen im <b>present simple</b> bildest du mit <b>do</b> oder <b>does</b>:</p>
<p><b>Do</b> + I / you / we / they + Grundform: <i><b>Do</b> you <b>like</b> jeans?</i><br><b>Does</b> + he / she / it + Grundform: <i><b>Does</b> she <b>wear</b> a uniform?</i></p>
<p>Kurzantworten: <i>Yes, I <b>do</b>. / No, I <b>don't</b>. – Yes, she <b>does</b>. / No, she <b>doesn't</b>.</i></p>
<p>Mit Fragewort: <i>What <b>do</b> you wear at home? Where <b>does</b> he live?</i></p>`,q:`
___ you like my new jacket? | Do | Does | Are # you → Do
___ she wear a school uniform? | Does | Do | Is # she → Does
Does he ___ trainers to school? | wear | wears | wearing # nach does Grundform
Do you like hoodies? – Yes, I ___. | do | does | am # Kurzantwort
Does Anna have a dress? – No, she ___. | doesn't | don't | isn't # Kurzantwort
What ___ you wear at parties? | do | does | are # you → do
Where ___ your brother buy his clothes? | does | do | is # he → does
___ they play football at the weekend? | Do | Does | Are # they → Do
Do your parents like jeans? – Yes, they ___. | do | does | are # Kurzantwort they
Does your sister ___ pink? | like | likes | liking # Grundform
o:Do you wear a cap at school?
o:What does your sister wear at home?
`},
qwords:{t:"Question words",de:"Fragewörter: What, Where, Who, When, How often …",ex:`
<p>Mit Fragewörtern fragst du nach genauen Informationen:</p>
<p><b>What</b> (was) · <b>Where</b> (wo) · <b>Who</b> (wer) · <b>When</b> (wann) · <b>Why</b> (warum) · <b>How</b> (wie) · <b>How often</b> (wie oft) · <b>How many</b> (wie viele) · <b>How old</b> (wie alt) · <b>What time</b> (um wie viel Uhr)</p>
<p><i><b>Where</b> does your pet live? – In a tank. <b>How often</b> do you feed it? – Twice a day.</i></p>`,q:`
___ does your hamster live? – In a cage. | Where | What | Who # Ort → Where
___ do you feed your rabbit? – Once a day. | How often | How many | When often # Häufigkeit → How often
___ is your pet's name? – Snap. | What | Where | Who # was → What
___ is your best friend? – Lukas. | Who | What | Where # Person → Who
___ pets have you got? – Three. | How many | How much | How often # Anzahl → How many
___ is your dog? – He's five. | How old | How many | What old # Alter → How old
___ are you sad? – Because my cat is ill. | Why | What | Where # Grund → Why
___ do you go to bed? – At nine o'clock. | What time | What hour | How time # Uhrzeit → What time
___ does your spider eat? – Insects. | What | Who | Where # was → What
___ is your birthday? – In May. | When | Where | Who # Zeit → When
o:How often do you walk your dog?
o:Where does your tortoise sleep?
`},
objpron:{t:"Object pronouns",de:"me, you, him, her, it, us, them",ex:`
<p>Nach dem Verb oder nach Wörtern wie <i>with, for, to</i> brauchst du die <b>Objektform</b>:</p>
<table class="tbl"><tr><td>I → <b>me</b></td><td>you → <b>you</b></td><td>he → <b>him</b></td><td>she → <b>her</b></td></tr><tr><td>it → <b>it</b></td><td>we → <b>us</b></td><td>they → <b>them</b></td><td></td></tr></table>
<p><i>Can you help <b>me</b>? I like Tom. I play with <b>him</b>. My budgies are cute. I love <b>them</b>.</i></p>`,q:`
Can you help ___, please? (ich) | me | I | my # I → me
Peter is nice. We like ___. | him | he | his # he → him
Anna is my friend. I often call ___. | her | she | hers # she → her
My rabbits are cute. I feed ___ every day. | them | they | their # they → them
Can you see ___? We're here! | us | we | our # we → us
Where's my pencil? I can't find ___. | it | its | him # it → it
This present is for ___, Mum. | you | your | yours # you → you
Grandpa visits ___ on Sundays. (uns) | us | we | our # we → us
The dog bites. Don't touch ___! | it | its | them # it → it
Tell ___ about your pet! (mir) | me | I | my # I → me
o:My aunt sends me a letter every month.
o:I love my guinea pigs and I play with them.
`},
gen:{t:"Possessive 's",de:"Wem gehört es? Tom's dog, my parents' car",ex:`
<p>Mit <b>'s</b> zeigst du, wem etwas gehört: <i>Tom<b>'s</b> dog</i> (Toms Hund), <i>my sister<b>'s</b> room</i> (das Zimmer meiner Schwester).</p>
<p>Bei Mehrzahl mit <b>-s</b> nur ein Apostroph: <i>my parent<b>s'</b> car</i> (das Auto meiner Eltern).</p>
<p>Unregelmäßige Mehrzahl bekommt <b>'s</b>: <i>the children<b>'s</b> toys</i>.</p>`,q:`
This is ___ hamster. (Toms Hamster) | Tom's | Toms | Tom # Tom's
The ___ name is Snap. (der Name des Krokodils) | crocodile's | crocodiles | crocodile # 's
That's my ___ bike. (das Rad meines Bruders) | brother's | brothers | brother # 's
These are my ___ cars. (die Autos meiner Eltern) | parents' | parent's | parents # Mehrzahl → s'
It's the ___ classroom. (das Klassenzimmer der Kinder) | children's | childrens' | childrens # children's
___ cat is black. (Annas Katze) | Anna's | Annas | Anna # 's
My ___ name is Olivia. (der Name meiner Tante) | aunt's | aunts | aunt # 's
The ___ cage is small. (der Käfig des Vogels) | bird's | birds | bird # 's
Where is ___ cuddly toy? (Clares Stofftier) | Clare's | Clares | Clare # 's
That's the ___ office. (das Büro des Lehrers) | teacher's | teachers | teacher # 's
o:My sister's rabbit lives in a big cage.
o:Jamie is the owner of an unusual pet.
`},
thisthat:{t:"this / that – these / those",de:"dieser hier, jener dort; How much is / are …?",ex:`
<p><b>this</b> (dieses hier) und <b>these</b> (diese hier) für Dinge in deiner <b>Nähe</b>.<br><b>that</b> (jenes dort) und <b>those</b> (jene dort) für Dinge, die <b>weiter weg</b> sind.</p>
<table class="tbl"><tr><th></th><th>nah</th><th>weit weg</th></tr><tr><td>Einzahl</td><td><b>this</b> pen</td><td><b>that</b> pen</td></tr><tr><td>Mehrzahl</td><td><b>these</b> pens</td><td><b>those</b> pens</td></tr></table>
<p>Nach dem Preis fragen: <i><b>How much is</b> this cap? – It's £8. <b>How much are</b> these socks? – They're £3.</i></p>`,q:`
I'd like ___ shoes here. | these | this | that # nah + Mehrzahl → these
Look at ___ scooter over there! | that | this | those # weit weg + Einzahl → that
How much are ___ trainers over there? | those | that | this # weit weg + Mehrzahl → those
___ magazine here is very good. | This | These | Those # nah + Einzahl → This
How much ___ the headphones? | are | is | am # Mehrzahl → are
How much ___ this computer game? | is | are | does # Einzahl → is
These socks ___ £3. | are | is | am # Mehrzahl → are
I like ___ T-shirt in the window over there. | that | these | this # weit weg + Einzahl
Can I try on ___ jeans here? | these | this | that # jeans = Mehrzahl
___ sweets over there are expensive. | Those | That | This # weit weg + Mehrzahl
o:How much is this key ring?
o:I would like those socks over there.
`},
prog:{t:"Present continuous",de:"Was passiert gerade? I am reading. She is cooking.",ex:`
<p>Das <b>present continuous</b> verwendest du für Dinge, die <b>gerade jetzt</b> passieren (now, at the moment, Look!, Listen!).</p>
<p>Bildung: <b>am / is / are</b> + Verb + <b>-ing</b>: <i>I<b>'m reading</b>. She<b>'s cooking</b>. They<b>'re playing</b> football.</i></p>
<p>Schreibung: <i>write → writ<b>ing</b></i> (stummes e fällt weg), <i>sit → si<b>tting</b>, swim → swi<b>mming</b>, run → ru<b>nning</b></i> (Mitlaut wird verdoppelt).</p>
<p>Verneinung: <i>I'm <b>not</b> sleeping.</i> Frage: <i><b>Are</b> you watch<b>ing</b> TV? – Yes, I am.</i> <i>What <b>are</b> you do<b>ing</b>?</i></p>`,q:`
Look! Tim ___ in the bushes. | is hiding | hides | are hiding # gerade jetzt → is + -ing
I ___ a text message at the moment. | 'm writing | write | 'm writeing # write → writing
They ___ football in the park now. | are playing | is playing | play # they → are
Listen! My dad ___ in the kitchen. | is singing | sings | singing # he → is + -ing
What ___ you doing? | are | is | do # you → are
She isn't ___. She's reading. | sleeping | sleep | sleeps # nicht → isn't + -ing
We ___ in the sea right now. | 're swimming | 're swiming | swim # swim → swimming
___ he watching TV? – Yes, he is. | Is | Does | Are # Frage mit he
The cat ___ on my bed at the moment. | is sitting | sits | is siting # sit → sitting
It's snowing. Look, the children ___ outside! | are running | is running | run # run → running
o:My mum is cooking spaghetti at the moment.
o:What are you doing right now?
`},
ordinal:{t:"Ordinal numbers & dates",de:"Ordnungszahlen: first, second, third … und das Datum",ex:`
<p>Ordnungszahlen sagen, an welcher <b>Stelle</b> etwas ist: <i>1st <b>first</b>, 2nd <b>second</b>, 3rd <b>third</b></i>, dann meist <b>-th</b>: <i>4th fourth, 5th <b>fifth</b>, 9th <b>ninth</b>, 12th <b>twelfth</b>, 20th twentieth, 21st twenty-first</i>.</p>
<p>Das Datum: <i>My birthday is on the <b>12th of May</b></i> (gesprochen: <i>the twelfth of May</i>) oder <i>on <b>May 12th</b></i>.</p>
<p>Frage: <i><b>When</b> is your birthday? – It's on the <b>third</b> of June.</i></p>`,q:`
January is the ___ month of the year. | first | one | firth # 1 → first
February is the ___ month. | second | two | secondth # 2 → second
March is the ___ month. | third | threeth | three # 3 → third
May is the ___ month of the year. | fifth | fiveth | five # 5 → fifth
December is the ___ month. | twelfth | twelveth | twelve # 12 → twelfth
My birthday is ___ the 7th of July. | on | in | at # Datum → on
Today is the ___ of October. (21.) | twenty-first | twenty-one | twenty-firth # 21 → twenty-first
September is the ___ month. | ninth | nineth | nine # 9 → ninth
Tom is ___ in the race. He wins! | first | one | the one # Platz 1 → first
Christmas Eve is on the ___ of December. (24.) | twenty-fourth | twenty-four | twenty-forth # 24 → twenty-fourth
o:My birthday is on the third of March.
o:When is your birthday?
`},
timeprep:{t:"Time prepositions: in, on, at",de:"Wann? in January, on Monday, at 6 o’clock",ex:`
<p><b>in</b> bei Monaten, Jahreszeiten, Jahren und Tageszeiten: <i><b>in</b> January, <b>in</b> summer, <b>in</b> 2025, <b>in</b> the morning</i></p>
<p><b>on</b> bei Tagen und Daten: <i><b>on</b> Monday, <b>on</b> May 12th, <b>on</b> my birthday, <b>on</b> the weekend</i></p>
<p><b>at</b> bei Uhrzeiten und festen Zeitpunkten: <i><b>at</b> 6 o'clock, <b>at</b> midnight, <b>at</b> lunchtime, <b>at</b> night</i></p>`,q:`
My birthday is ___ March. | in | on | at # Monat → in
We have English ___ Monday. | on | in | at # Tag → on
School starts ___ eight o'clock. | at | in | on # Uhrzeit → at
I go swimming ___ summer. | in | on | at # Jahreszeit → in
The party is ___ the 5th of June. | on | in | at # Datum → on
I read a book ___ the evening. | in | on | at # Tageszeit → in
We have lunch ___ midday. | at | in | on # fester Zeitpunkt → at
The owl hunts ___ night. | at | in | on # at night
I was born ___ 2015. | in | on | at # Jahr → in
Let's meet ___ Saturday afternoon. | on | in | at # Tag + Tageszeit → on
o:My party is on Saturday at three o'clock.
o:We go skiing in February.
`},
waswere:{t:"Past simple: was / were",de:"Vergangenheit von „sein“: I was, you were",ex:`
<p>Die Vergangenheit von <b>to be</b>:</p>
<p><i>I / he / she / it</i> → <b>was</b> · <i>you / we / they</i> → <b>were</b></p>
<p><i>I <b>was</b> at home yesterday. We <b>were</b> at the cinema last night.</i></p>
<p>Verneinung: <b>wasn't</b> / <b>weren't</b>: <i>He <b>wasn't</b> ill. They <b>weren't</b> in the garden.</i></p>
<p>Frage: <i><b>Where were</b> you at 9 p.m.? – I <b>was</b> in my room. <b>Was</b> she at school? – Yes, she <b>was</b>.</i></p>`,q:`
I ___ at home yesterday. | was | were | am # I → was
We ___ at the cinema last night. | were | was | are # we → were
Where ___ you at 9 p.m.? | were | was | are # you → were
The cake ___ delicious. | was | were | is # it → was
My friends ___ at the party. | were | was | is # Mehrzahl → were
He ___ at school. He was ill. | wasn't | weren't | isn't # he → wasn't
They ___ in the garden. They were in the kitchen. | weren't | wasn't | aren't # they → weren't
___ she at the match yesterday? | Was | Were | Is # Frage mit she
Were you tired? – Yes, I ___. | was | were | am # Kurzantwort mit I
There ___ a robbery last night. | was | were | is # ein Überfall → was
o:I was in the garden yesterday at six.
o:Where were you last night?
`},
pastreg:{t:"Past simple: regular verbs",de:"Vergangenheit regelmäßiger Verben: -ed",ex:`
<p>Mit dem <b>past simple</b> erzählst du, was <b>in der Vergangenheit</b> passiert ist (yesterday, last week, two days ago).</p>
<p>Regelmäßige Verben bekommen <b>-ed</b> – für alle Personen gleich: <i>help → help<b>ed</b>, call → call<b>ed</b>, climb → climb<b>ed</b></i>.</p>
<p>Schreibung: <i>arrive → arriv<b>ed</b></i> (nur -d), <i>try → tr<b>ied</b></i> (Mitlaut + y → -ied), <i>stop → sto<b>pped</b>, slip → sli<b>pped</b></i> (Mitlaut verdoppelt).</p>
<p><i>The rescue team <b>arrived</b> at six. She <b>slipped</b> on the wet rocks and <b>shouted</b> for help.</i></p>`,q:`
Yesterday I ___ my grandma. | visited | visit | visitted # -ed
The helicopter ___ on the mountain. | landed | land | landded # -ed
She ___ on the wet rocks. | slipped | sliped | slips # slip → slipped
The rescue team ___ at six o'clock. | arrived | arriveed | arrive # arrive → arrived
He ___ for help. | shouted | shout | shoutted # -ed
We ___ to open the door. | tried | tryed | try # try → tried
Last week my dog ___ a cat. | chased | chaseed | chase # chase → chased
They ___ football yesterday. | played | plaied | play # Selbstlaut + y → -yed
The man ___ the rescue team. | called | calld | call # -ed
I ___ TV last night. | watched | watchd | watch # -ed
o:The rescue team arrived in a helicopter.
o:Yesterday we played football in the park.
`},
link:{t:"Linking words: and, but, because",de:"Sätze verbinden: und, aber, weil",ex:`
<p>Mit Bindewörtern verbindest du Sätze:</p>
<p><b>and</b> (und) – etwas kommt dazu: <i>I like pizza <b>and</b> I like pasta.</i></p>
<p><b>but</b> (aber) – ein Gegensatz: <i>I like pizza, <b>but</b> I don't like fish.</i></p>
<p><b>because</b> (weil) – ein Grund: <i>I'm happy <b>because</b> it's the weekend.</i></p>`,q:`
I'm tired ___ I went to bed late. | because | but | and # Grund → because
She can sing, ___ she can't dance. | but | because | and # Gegensatz → but
We went to the beach ___ we swam in the sea. | and | but | because # dazu → and
He was scared ___ it was very dark. | because | but | and # Grund → because
I like dogs, ___ I don't like cats. | but | and | because # Gegensatz → but
The storm was strong ___ the sky was dark. | and | because | but # dazu → and
She called the police ___ there was a fire. | because | but | and # Grund → because
It was cold, ___ we played outside. | but | because | and # Gegensatz → but
I've got a brother ___ a sister. | and | but | because # dazu → and
They were lucky ___ the helicopter came. | because | but | and # Grund → because
o:I stayed at home because I was ill.
o:My brother likes football but I like tennis.
`},
pastneg:{t:"Past simple: didn't & questions",de:"Verneinung und Fragen in der Vergangenheit mit did",ex:`
<p>Verneinung in der Vergangenheit: <b>didn't</b> (did not) + <b>Grundform</b> – für alle Personen gleich:</p>
<p><i>I <b>didn't watch</b> TV yesterday. She <b>didn't go</b> to school.</i></p>
<p>Frage: <b>Did</b> + Person + <b>Grundform</b>: <i><b>Did</b> you <b>see</b> the film? – Yes, I <b>did</b>. / No, I <b>didn't</b>.</i></p>
<p>Achtung: Nach <i>did / didn't</i> kommt die <b>Grundform</b>, nicht die Vergangenheitsform: <i>He didn't <b>go</b></i> (nicht: went).</p>`,q:`
I ___ watch TV last night. | didn't | don't | wasn't # Vergangenheit → didn't
She didn't ___ to the cinema. | go | went | goes # nach didn't Grundform
___ you see the new film? | Did | Do | Were # Frage Vergangenheit
Did you like the book? – Yes, I ___. | did | do | was # Kurzantwort
Did he play computer games? – No, he ___. | didn't | doesn't | wasn't # Kurzantwort
We didn't ___ the shopkeeper. | see | saw | seeing # Grundform
What did you ___ yesterday? | do | did | done # Grundform nach did
They ___ buy the remote control. | didn't | don't | weren't # Vergangenheit → didn't
Did she ___ a story? | write | wrote | writes # Grundform
Where ___ you go on Sunday? | did | do | were # Frage Vergangenheit
o:I didn't go to school yesterday.
o:Did you watch the match on Saturday?
`},
pastirr:{t:"Past simple: irregular verbs",de:"Unregelmäßige Verben: go – went, see – saw …",ex:`
<p>Viele wichtige Verben sind <b>unregelmäßig</b>. Ihre Vergangenheitsform musst du lernen:</p>
<p><i>go → <b>went</b>, see → <b>saw</b>, have → <b>had</b>, eat → <b>ate</b>, come → <b>came</b>, get → <b>got</b>, buy → <b>bought</b>, sell → <b>sold</b>, pay → <b>paid</b>, hold → <b>held</b>, fight → <b>fought</b>, find → <b>found</b>, take → <b>took</b>, write → <b>wrote</b></i></p>
<p><i>Yesterday we <b>went</b> to the lake. The giraffe <b>ate</b> leaves. I <b>paid</b> three pounds.</i></p>
<p>Tipp: In der Station <b>⚡ Irregular Verbs</b> übst du diese Formen.</p>`,q:`
Yesterday we ___ to the lake. | went | goed | go # go → went
The giraffe ___ some leaves. | ate | eated | eat # eat → ate
I ___ a lion at the zoo. | saw | seed | see # see → saw
He ___ his old bike. | sold | selled | sell # sell → sold
I ___ three pounds for the comic. | paid | payed | pay # pay → paid
The robber ___ a bag in his hand. | held | holded | hold # hold → held
She ___ a book for her birthday. | got | getted | get # get → got
We ___ pizza for dinner. | had | haved | have # have → had
He ___ a story about a dragon. | wrote | writed | write # write → wrote
The film ___ and the people stopped. | froze | freezed | freeze # freeze → froze
o:Last Sunday we went to the cinema.
o:The girl found a magic remote control.
`},
goingto:{t:"going to",de:"Pläne für die Zukunft: I’m going to visit …",ex:`
<p>Mit <b>going to</b> sagst du, was du <b>vorhast</b> (Pläne, Absichten).</p>
<p>Bildung: <b>am / is / are + going to + Grundform</b>:</p>
<p><i>I<b>'m going to</b> visit my aunt. She<b>'s going to</b> fly to London. We<b>'re going to</b> stay at a campsite.</i></p>
<p>Verneinung: <i>I<b>'m not going to</b> watch TV.</i> Frage: <i>What <b>are</b> you <b>going to</b> do in the summer? <b>Is</b> he <b>going to</b> swim?</i></p>`,q:`
I'm going ___ visit my grandma. | to | for | at # going to
We ___ going to stay at a campsite. | are | is | am # we → are
She's going to ___ to Italy. | fly | flies | flying # Grundform
What are you going to ___ in the summer? | do | doing | does # Grundform
He ___ going to play badminton. | is | are | am # he → is
They aren't going ___ the museum. | to visit | visit | visiting # going to + Grundform
___ you going to swim in the sea? | Are | Do | Is # Frage mit you
I ___ going to watch TV. I'm going to read. | 'm not | don't | isn't # Verneinung
My parents ___ going to drive to France. | are | is | am # Mehrzahl → are
Is Tom going to ___ a postcard? | write | writes | writing # Grundform
o:We are going to play board games tonight.
o:What are you going to do on holiday?
`}
};
