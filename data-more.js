/* Unregelmäßige Verben: Grundform | past simple | deutsch | Unit
   In MORE! 1 kommt das past simple in Unit 12 bis 14 dran, daher gibt es die Station „Irregular Verbs“ ab Unit 12. */
const VERBS=`
be | was / were | sein | 12
have | had | haben | 12
do | did | tun, machen | 12
go | went | gehen | 12
see | saw | sehen | 12
come | came | kommen | 12
get | got | bekommen | 12
make | made | machen | 12
eat | ate | essen | 12
drink | drank | trinken | 12
say | said | sagen | 12
sit | sat | sitzen | 12
run | ran | laufen, rennen | 13
swim | swam | schwimmen | 13
fly | flew | fliegen | 13
fall | fell | fallen | 13
break | broke | brechen | 13
find | found | finden | 13
give | gave | geben | 13
take | took | nehmen | 13
know | knew | wissen, kennen | 13
think | thought | denken | 13
leave | left | verlassen, weggehen | 13
ride | rode | reiten, (Rad) fahren | 13
buy | bought | kaufen | 14
sell | sold | verkaufen | 14
pay | paid | bezahlen | 14
hold | held | halten | 14
fight | fought | kämpfen | 14
freeze | froze | erstarren, frieren | 14
bend | bent | beugen | 14
write | wrote | schreiben | 14
read | read | lesen | 14
sing | sang | singen | 14
wear | wore | tragen (Kleidung) | 14
hide | hid | (sich) verstecken | 14
sleep | slept | schlafen | 15
wake | woke | aufwachen | 15
drive | drove | fahren (Auto) | 15
meet | met | treffen | 15
put | put | legen, stellen | 15
tell | told | erzählen | 15
begin | began | beginnen | 15
bite | bit | beißen | 15
catch | caught | fangen | 15
become | became | werden | 15
spend | spent | verbringen, ausgeben | 15
stand | stood | stehen | 15
`;

/* Lese- und Hörtexte, einer pro Unit (eigene Texte, passend zum Thema und zur Grammatik der Unit).
   Fragen: "Frage | richtig | falsch | falsch" */
const READS={
1:{t:'My new school',x:`Hello! My name is Ben and I'm eleven. This is my new school. My class is 1B. There are twenty-four children in my class. My teacher is Mrs Green. She is very nice. My favourite colour is blue, so my school bag is blue too. In my pencil case there are three pencils, a rubber, a ruler and a glue stick. My best friend is Mia. Her pencil case is pink and yellow. Our classroom is big. There is a big board and there are two windows. Every morning Mrs Green says: "Good morning, children! Sit down, please. Open your books."`,q:`
How old is Ben? | eleven | ten | twelve
How many children are in his class? | twenty-four | fourteen | twenty-one
What colour is Ben's school bag? | blue | pink | yellow
What is in Ben's pencil case? | pencils, a rubber, a ruler and a glue stick | a tablet and scissors | watercolours and a paintbrush
`},
2:{t:'A day at the wildlife park',x:`Today Emma and her brother Jack are at a wildlife park. It is very big. There are lions, giraffes, monkeys and penguins. The penguins are in the water. They are very funny. The giraffe is very tall. It is next to a big tree. "Where is the lion?" asks Jack. "It's behind the rock," says the guide. "It's asleep." Then Emma sees a parrot. It is red, blue and yellow. It is on a monkey's head! "That's a beautiful parrot," says Emma. At four o'clock the children go on the little train. It is a great day.`,q:`
Where are the penguins? | in the water | behind the rock | in a tree
Where is the giraffe? | next to a big tree | in front of the train | under a tree
Where is the lion? | behind the rock | in the water | on the train
Where is the parrot? | on a monkey's head | on Emma's head | in a cage
`},
3:{t:'Captain Redbeard',x:`Captain Redbeard is a famous pirate. He has got long red hair and a big red beard. He has got a hook and a wooden leg. He hasn't got a lot of teeth – only five! Redbeard has got a big ship. Its name is The Black Cat. On his shoulder there is a green parrot. Its name is Polly. Polly can talk. She always says: "Where is the treasure?" The pirates on the ship are scared of the captain because he is very strong. But Redbeard has got a secret: he is scared of mice!`,q:`
What colour is Captain Redbeard's beard? | red | black | brown
How many teeth has he got? | five | fifteen | none
What is the name of his ship? | The Black Cat | Polly | The Red Pirate
What is Redbeard scared of? | mice | parrots | the sea
`},
4:{t:'A bad Monday',x:`It's Monday morning. Lily isn't happy. She is tired because it is very early. Her mum says: "Get up, Lily! It's seven o'clock. Don't be late!" Lily is hungry, but there isn't any bread for breakfast. Oh dear! At school Lily is nervous because there is a test. "Are you OK?" asks her friend Sam. "No, I'm not," says Lily. "I'm scared." But the test isn't difficult. In the afternoon Lily is excited. It's her friend Sam's birthday and there is a party. In the evening Lily is happy. "Mondays aren't so bad," she says.`,q:`
Why is Lily tired in the morning? | because it is very early | because she is ill | because it is Sunday
Why is Lily nervous at school? | there is a test | she is late | she hasn't got her books
Whose birthday is it? | Sam's | Lily's | her mum's
How is Lily in the evening? | happy | angry | bored
`},
5:{t:'The Super Five',x:`We are a band and our name is The Super Five. There are five of us. I'm Leo and I can play the guitar. My sister Ella is our singer. Her voice is beautiful. Max can play the drums. He can play very fast! Nina is our keyboard player. And Tom? Tom can't play an instrument and he can't sing. But he can dance and he can walk on his hands! Our concert is on Friday at school. All our friends and their parents are there. "Don't worry," says Ella before the concert. "We can do it!"`,q:`
What can Leo play? | the guitar | the drums | the keyboard
Who is the singer? | Ella | Nina | Max
What can Tom do? | dance and walk on his hands | play the drums | sing very well
When is the concert? | on Friday | on Monday | on Saturday
`},
6:{t:'Detective Daisy',x:`Daisy is ten and she lives in a small town. She wants to be a detective. Every day after school she watches the people in her street. She has a notebook and she writes everything in it. Mr Brown walks his dog at five o'clock. Mrs Lee goes to the market every morning. One day Mrs Lee's cat is missing. Daisy looks for the cat in the park and in the woods. Then she hears a noise. The cat is in a tree! It can't climb down. Daisy calls her dad and he gets the cat. Mrs Lee is very happy. "You are a real detective, Daisy!" she says.`,q:`
What does Daisy write in her notebook? | everything she sees | her homework | stories about cats
When does Mr Brown walk his dog? | at five o'clock | every morning | at night
Where is the cat? | in a tree | in the woods | at the market
Who gets the cat down? | Daisy's dad | Mrs Lee | Mr Brown
`},
7:{t:'Food around the world',x:`Kenji lives in Japan. He usually has rice, fish and soup for breakfast. He doesn't eat bread in the morning. He often eats noodles for lunch. Carla lives in Mexico. She always has eggs and beans for breakfast. She loves chillies, but her little brother doesn't like them. Finn lives in Austria. He usually has bread with butter and honey for breakfast. He sometimes eats an apple too. Finn doesn't like fish, and he never eats broccoli. "Broccoli is healthy," says his mum. "But I don't like it!" says Finn.`,q:`
What does Kenji have for breakfast? | rice, fish and soup | bread and honey | eggs and beans
What does Carla love? | chillies | noodles | broccoli
What does Finn sometimes eat for breakfast? | an apple | fish | an egg
What does Finn never eat? | broccoli | bread | honey
`},
8:{t:'What do you wear?',x:`Ruby and Sam are at the shop. "What do you wear at school, Sam?" asks Ruby. "We have a school uniform," says Sam. "I wear a white shirt, a blue sweater, grey trousers and a school tie." "Do you like it?" asks Ruby. "No, I don't! I like jeans and hoodies." Ruby doesn't wear a uniform. She usually wears jeans and a T-shirt. "Does your brother wear a uniform?" she asks. "Yes, he does. And he likes it!" Sam laughs. Then Ruby tries on a red jacket. It fits and it isn't expensive. "I love it," she says.`,q:`
What colour is Sam's sweater? | blue | grey | red
Does Sam like his uniform? | No, he doesn't. | Yes, he does. | He doesn't know.
What does Ruby usually wear? | jeans and a T-shirt | a school uniform | a dress
What does Ruby try on? | a red jacket | a blue hoodie | white trainers
`},
9:{t:'An unusual pet',x:`Hi, I'm Jamie and I've got an unusual pet. It's a tortoise and its name is Speedy. It isn't fast, of course! Speedy is thirty years old. He was my grandpa's pet. Speedy lives in a big box in our garden. In winter he sleeps in our cellar. I feed him every day. He eats salad, carrots and strawberries. Strawberries are his favourite food. How often do I clean his box? Once a week. My friends love Speedy. They often visit me and play with him. My sister's pet is a hamster. She loves it, but I love Speedy!`,q:`
What is Speedy? | a tortoise | a hamster | a rabbit
How old is Speedy? | thirty | three | thirteen
What is Speedy's favourite food? | strawberries | carrots | salad
How often does Jamie clean the box? | once a week | twice a day | every day
`},
10:{t:'At the toy shop',x:`Oliver wants a present for his little sister. Her birthday is tomorrow. He goes to a toy shop in town. "Can I help you?" asks the shop assistant. "Yes, please. How much is that teddy bear over there?" "It's twenty-five pounds." "Oh, that's expensive," says Oliver. "I've only got fifteen pounds." "What about these key rings? They're three pounds." Oliver looks at the key rings, but then he sees a small cuddly toy. It's a pink pony. "How much is this pony?" "It's twelve pounds." "Great! I'd like the pony, please." He pays and goes home. He is very happy.`,q:`
Who is the present for? | Oliver's little sister | Oliver's mum | Oliver's friend
How much is the teddy bear? | twenty-five pounds | fifteen pounds | twelve pounds
How much money has Oliver got? | fifteen pounds | twenty-five pounds | three pounds
What does Oliver buy? | a pink pony | a key ring | a teddy bear
`},
11:{t:'A postcard from the mountains',x:`Dear Grandma, we are on holiday in the mountains. It's three o'clock in the afternoon and it's snowing. Dad is skiing with my brother Max. Mum isn't skiing today. She is sitting in a café and she is reading a book. I'm writing this postcard in our room. Later I'm going to the ice rink, because I love skating. Every day we get up at half past seven. In the evening we play board games. The weather is cold, but we are having a great time! See you soon. Love, Hannah`,q:`
What is the weather like? | it's snowing | it's sunny | it's raining
What is Mum doing? | reading a book in a café | skiing with Max | skating
What does Hannah love? | skating | skiing | snowboarding
When do they get up every day? | at half past seven | at seven o'clock | at a quarter to eight
`},
12:{t:'Where were you, Max?',x:`Yesterday was Max's birthday. He was twelve. There was a big party in the garden. His friends were there and there was a big chocolate cake on the table. But at four o'clock the cake wasn't there. "Where is my birthday cake?" asked Max. Everybody was surprised. "I was in the kitchen," said his sister. "Dad and I were in the living room," said Mum. Then Max saw his dog, Rocky. Rocky was under the table, and his face was brown. "Rocky! Where were you?" laughed Max. The cake was in the dog! It was a funny birthday.`,q:`
How old was Max? | twelve | eleven | thirteen
Where was the party? | in the garden | in the kitchen | at a restaurant
Where were Mum and Dad? | in the living room | in the garden | in the kitchen
Who ate the cake? | Rocky, the dog | Max's sister | Dad
`},
13:{t:'Rescue in the mountains',x:`Last summer Anna and her dad walked in the mountains. The weather was sunny in the morning, but in the afternoon a storm arrived. It was very windy and it rained. Anna slipped on a wet rock and hurt her leg. She couldn't walk. Her dad called the mountain rescue on his mobile phone. They waited for an hour. Anna was cold and scared, but her dad stayed with her. Then they heard a helicopter. The rescue team landed near them and helped Anna. In the hospital the doctor said: "You were very lucky because your dad called us quickly."`,q:`
What was the weather like in the morning? | sunny | windy | rainy
What happened to Anna? | she slipped and hurt her leg | she lost her phone | she fell into a river
Who did Anna's dad call? | the mountain rescue | the fire brigade | the police
How did the rescue team come? | in a helicopter | in an ambulance | on foot
`},
14:{t:'The magic book',x:`Last Saturday Tim went to the library. He found an old book with a green cover. The title was "The Dragon of the Lake". Tim sat down and read the first page. Suddenly the room disappeared and Tim was next to a lake. A huge dragon came out of the water. Tim didn't run away. He said: "Hello, dragon. Are you hungry?" The dragon laughed. "No, I'm not. I only eat leaves!" They talked for a long time. Then Tim closed the book and he was in the library again. He didn't tell anyone about it, but he took the book home.`,q:`
Where did Tim find the book? | in the library | at school | in his room
What colour was the cover? | green | red | blue
What does the dragon eat? | leaves | fish | children
What did Tim do at the end? | he took the book home | he told his friends | he ran away
`},
15:{t:'Summer plans',x:`School finishes next week and everybody is excited. Lena is going to fly to Spain with her parents. They are going to stay in a hotel near the beach. Lena is going to swim in the sea every day. Paul isn't going to travel. He is going to stay at home, but he is going to visit his aunt on her farm. He is going to ride a horse there! Sara and her family are going to stay at a campsite in the mountains. They are going to sleep in a tent and go fishing. "What are you going to do?" asks Lena. "I'm going to sleep a lot!" laughs her friend Ben.`,q:`
Where is Lena going to fly? | to Spain | to the mountains | to her aunt's farm
What is Paul going to do? | visit his aunt on her farm | fly to Spain | stay at a campsite
Where is Sara's family going to sleep? | in a tent | in a hotel | on a farm
What is Ben going to do? | sleep a lot | go fishing | swim in the sea
`}
};
