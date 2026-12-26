// Original cases, trivia and simulation content. All trivia answers are stored on host.
const CASES=[
 ['The mayor’s missing toupee','The suspects were working at the town fair.',['Where were you at noon?','What were you carrying?','How did you leave?'],[['Ticket booth','Fountain','Backstage'],['Lunch bag','Umbrella','Hat box'],['Golf cart','Bicycle','On foot']],[0,1,2],['A booth receipt is time-stamped 12:00.','Security recovered a wet umbrella.','Footprints lead directly to the gate.']],
 ['The suspiciously empty bakery','A whole tray of cookies disappeared.',['Where were you?','What did you buy?','Who called you?'],[['Corner shop','Library','Bus stop'],['Milk','Flour','A newspaper'],['The baker','Your neighbor','A radio station']],[1,0,1],['The library scanner logged an entry.','A milk carton was on the seat.','A neighbor left a voicemail.']],
 ['The museum’s disco dinosaur','Someone installed a mirror ball inside the dinosaur.',['Which entrance?','What tool?','What time?'],[['Main lobby','Loading dock','Garden'],['Ladder','Tape','Wrench'],['7:10','7:45','8:20']],[1,2,0],['The dock camera shows your badge.','A wrench was signed out.','The parking slip reads 7:10.']],
 ['Operation rubber duck','The city fountain is full of giant ducks.',['Meet-up spot?','Vehicle?','Snack?'],[['Boat house','Parking garage','Coffee shop'],['Van','Taxi','Skateboard'],['Pretzel','Muffin','Popcorn']],[2,0,1],['A coffee shop loyalty receipt was found.','The vehicle was a rented van.','Someone found muffin crumbs.']],
 ['The runaway trophy','The bowling champion’s trophy has wheels.',['Your destination?','Your package?','Your companion?'],[['Bowling alley','Arcade','Train station'],['Shoebox','Suitcase','Gift bag'],['Coach','Janitor','Cousin']],[0,2,1],['A lane reservation has your names.','Wrapping paper matches a gift bag.','The janitor signed the visitor log.']],
 ['The invisible parade','A parade float was reported missing.',['Your route?','Your drink?','Your excuse?'],[['River road','Main street','Hill road'],['Tea','Lemonade','Water'],['Flat tire','Wrong address','Lost keys']],[2,1,0],['A toll receipt names Hill Road.','A lemonade cup was recovered.','A mechanic repaired a tire.']],
 ['The midnight moon swap','A novelty moon sculpture disappeared.',['Meeting place?','What did you bring?','When did you arrive?'],[['Rooftop','Playground','Garage'],['Blanket','Camera','Flashlight'],['9:00','10:30','11:15']],[0,1,2],['The rooftop door opened.','A photo was printed.','The elevator log reads 11:15.']],
 ['The extremely loud library','Someone replaced the silence sign with a horn.',['Which aisle?','Which book?','What was your excuse?'],[['History','Travel','Cooking'],['Atlas','Dictionary','Cookbook'],['Lost bookmark','Wrong room','Fire drill']],[2,2,0],['The cooking aisle shelf was disturbed.','A cookbook was checked out.','A bookmark was found in the return bin.']]
]
const LAWS=[
 ['Should pigeons be allowed to vote?','A parking ticket','A loaf of bread','A tiny ballot box'],
 ['Is a sandwich legally a roommate?','A rental agreement','A toaster','A suspicious key'],
 ['Can a microwave be sued for emotional damage?','A burned burrito','A warranty card','A kitchen timer'],
 ['Should elevators have a driver’s license?','A floor plan','A helmet','A broken button'],
 ['Should naps be a competitive sport?','A stopwatch','A pillow','A gym membership'],
 ['Is a shopping cart qualified to be mayor?','A wheel','A campaign poster','A grocery receipt'],
 ['Can a goldfish inherit a mansion?','A treasure chest','A tiny deed','A fish bowl'],
 ['Should the moon be charged rent?','A telescope','A lease','A very large invoice'],
 ['Does a hot dog qualify as a musical instrument?','A music stand','A bun','A tuning fork'],
 ['Should bad jokes be taxed?','A receipt','A microphone','A rubber chicken']
]
const SHOWS=[
 ['Plan the worst company retreat.',['Location',['Beach','Museum','Bowling alley']],['Food',['Pizza','Waffles','Tacos']],['Activity',['Talent show','Scavenger hunt','Dance contest']]],
 ['Design a brand-new holiday.',['Mascot',['Pigeon','Frog','Robot']],['Tradition',['Costume party','Gift exchange','Parade']],['Snack',['Popcorn','Cookies','Pretzels']]],
 ['Plan a hotel for celebrities.',['Room theme',['Space','Jungle','Ocean']],['Breakfast',['Cereal','Pancakes','Toast']],['Entertainment',['Magic','Karaoke','Trivia']]],
 ['Choose the ultimate school field trip.',['Destination',['Aquarium','Amusement park','Farm']],['Lunch',['Burgers','Sandwiches','Donuts']],['Transportation',['Train','Bus','Boat']]],
 ['Create the next ridiculous theme park.',['Ride',['Roller coaster','Ferris wheel','Haunted house']],['Mascot',['Dinosaur','Octopus','Squirrel']],['Drink',['Lemonade','Smoothie','Hot chocolate']]],
 ['Plan a festival on Mars.',['Stage',['Dome','Crater','Satellite']],['Headliner',['Brass band','Magician','Dance crew']],['Souvenir',['Sticker','Mug','Hat']]]
]
const QUIZ=[
 ['Science','Which planet has the shortest rotation period?',['Earth','Jupiter','Mars','Neptune'],1,'Jupiter’s day is about ten hours.'],
 ['Science','Which element has the chemical symbol W?',['Tungsten','Tin','Tellurium','Titanium'],0,'W comes from wolfram.'],
 ['Science','Which part of a plant primarily absorbs water?',['Petal','Stem','Root','Fruit'],2,'Roots absorb water and minerals.'],
 ['Science','What type of wave cannot travel through a vacuum?',['Visible light','Radio','Sound','X-ray'],2,'Sound needs matter to travel through.'],
 ['Science','What is the most abundant gas in Earth’s atmosphere?',['Oxygen','Nitrogen','Carbon dioxide','Argon'],1,'Nitrogen makes up about 78 percent.'],
 ['Science','Which blood cells carry oxygen?',['White cells','Red cells','Platelets','Nerve cells'],1,'Hemoglobin in red blood cells transports oxygen.'],
 ['Science','What is the SI unit of force?',['Watt','Joule','Newton','Pascal'],2,'One newton is one kilogram meter per second squared.'],
 ['Science','Which organ produces bile?',['Heart','Liver','Pancreas','Kidney'],1,'The liver produces bile.'],
 ['Science','What is the closest star to Earth?',['Sirius','The Sun','Proxima Centauri','Polaris'],1,'Our Sun is a star.'],
 ['Science','What does a prism separate white light into?',['Sound waves','Magnetic fields','Colors','Atoms'],2,'Refraction separates different wavelengths.'],
 ['World','Which country contains the ancient city of Petra?',['Greece','Jordan','Egypt','Turkey'],1,'Petra is in southern Jordan.'],
 ['World','Which ocean is the largest?',['Atlantic','Indian','Pacific','Arctic'],2,'The Pacific is the largest ocean.'],
 ['World','What is the capital of Canada?',['Toronto','Vancouver','Ottawa','Montreal'],2,'Ottawa is in Ontario.'],
 ['World','Which continent contains the Andes?',['Asia','Europe','South America','Africa'],2,'The Andes run along western South America.'],
 ['World','Which country is home to the city of Kyoto?',['China','Japan','South Korea','Vietnam'],1,'Kyoto was once Japan’s capital.'],
 ['World','Which river flows through Paris?',['Thames','Seine','Danube','Rhine'],1,'The Seine crosses Paris.'],
 ['World','What is the largest island in the world, excluding continents?',['Australia','Iceland','Greenland','Madagascar'],2,'Greenland is the largest island under this convention.'],
 ['World','Which country has the city of Auckland?',['Australia','New Zealand','Canada','Ireland'],1,'Auckland is on New Zealand’s North Island.'],
 ['World','Which mountain range marks part of the traditional Europe–Asia boundary?',['Alps','Urals','Rockies','Pyrenees'],1,'The Urals run through Russia.'],
 ['World','In which country is the city of Marrakech?',['Morocco','Tunisia','Spain','Greece'],0,'Marrakech is in Morocco.'],
 ['Culture','How many strings does a standard violin have?',['3','4','5','6'],1,'G, D, A and E.'],
 ['Culture','Which author wrote Frankenstein?',['Mary Shelley','Jane Austen','Emily Brontë','Agatha Christie'],0,'Mary Shelley published it in 1818.'],
 ['Culture','What is the highest standard female classical voice type?',['Alto','Soprano','Tenor','Baritone'],1,'Soprano is the highest common classification.'],
 ['Culture','Which artist painted The Starry Night?',['Monet','Van Gogh','Klimt','Picasso'],1,'Van Gogh painted it in 1889.'],
 ['Culture','In chess, which piece moves in an L shape?',['Bishop','Knight','Rook','Queen'],1,'The knight moves two squares and one perpendicular.'],
 ['Culture','How many rings are on the Olympic symbol?',['4','5','6','7'],1,'The symbol contains five interlocking rings.'],
 ['Culture','Which dance is traditionally associated with Argentina and Uruguay?',['Tango','Polka','Ballet','Waltz'],0,'Tango emerged around the Río de la Plata.'],
 ['Culture','Which instrument has pedals, pipes and manuals?',['Harp','Pipe organ','Trombone','Accordion'],1,'A pipe organ typically has multiple keyboards.'],
 ['Culture','What is the name of a sculpture made by joining different objects?',['Sonnet','Assemblage','Fresco','Etching'],1,'Assemblage combines objects into a work.'],
 ['Culture','How many players on a basketball team are on court at once?',['4','5','6','7'],1,'Five per team in standard basketball.'],
 ['Logic','What number comes next: 2, 6, 12, 20, 30?',['36','40','42','44'],2,'The pattern is n × (n + 1).'],
 ['Logic','A triangle has angles 40° and 60°. What is the third?',['70°','80°','90°','100°'],1,'The angles sum to 180°.'],
 ['Logic','What is 15 percent of 200?',['15','20','25','30'],3,'0.15 × 200 = 30.'],
 ['Logic','Which number is prime?',['21','27','29','33'],2,'29 has only two positive factors.'],
 ['Logic','How many seconds are in 4 minutes?',['120','180','240','400'],2,'4 × 60 = 240.'],
 ['Logic','Which shape has exactly six sides?',['Octagon','Hexagon','Pentagon','Heptagon'],1,'Hexa means six.'],
 ['Logic','What is the next value: 81, 27, 9, 3?',['0','1','2','6'],1,'Divide by three each time.'],
 ['Logic','A cube has how many edges?',['6','8','12','16'],2,'A cube has twelve edges.'],
 ['Logic','What fraction is equivalent to 0.125?',['1/4','1/6','1/8','1/12'],2,'One divided by eight is 0.125.'],
 ['Logic','If every blick is a zorp, and all zorps are blue, what must be true?',['All blue things are blicks','Every blick is blue','No blicks are blue','Every zorp is a blick'],1,'The two premises imply all blicks are blue.'],
 ['Science','Which mammal lays eggs?',['Platypus','Dolphin','Koala','Bat'],0,'The platypus is a monotreme.'],
 ['World','Which country contains the ruins of Machu Picchu?',['Chile','Peru','Bolivia','Colombia'],1,'The Inca site sits in the Peruvian Andes.'],
 ['Culture','In standard sheet music, what does a crescendo mean?',['Gradually softer','Gradually louder','Faster','Repeat'],1,'A crescendo increases loudness.'],
 ['Logic','A dozen plus half a dozen equals what?',['12','15','18','24'],2,'12 + 6 = 18.']
]
const DRAW_GOALS=['a cat wearing a crown','an umbrella with teeth','a tiny rocket','a fish on a skateboard','a mountain with a face','a castle made of cheese','a giant telephone','a turtle wearing a hat','a shocked cactus','a sandwich with legs','a sleepy robot','a flying teapot','a ghost carrying flowers','a violin with wings','a very unhappy sun','a dinosaur with glasses','a mailbox with feet','a dancing banana','a monster in a bathtub','a bird in a tuxedo','a star with sunglasses','a wheel with eyes','a frog on a throne','a mysterious key','a pizza planet','a penguin with an umbrella','a small submarine','a cloud with a mustache','a bear driving a bus','a dragon holding a balloon']
const COMMISSIONS=['A perfectly normal town','The world’s most unusual zoo','A vacation postcard from another planet','A royal portrait with too many guests','A chaotic birthday party','The world’s worst theme park','A neighborhood after midnight','A very questionable museum exhibit']
const PERSONAL=[
 ['Your ideal Saturday?',['Sleep until noon','Road trip','Game marathon','Make something']],
 ['Which superpower?',['Teleportation','Time freeze','Invisibility','Talk to animals']],
 ['Pick a vacation disaster.',['Lost luggage','Missed flight','Wrong hotel','No Wi-Fi']],
 ['What would you bring to Mars?',['A pet','An instrument','A lifetime of snacks','A gaming setup']],
 ['Which unusual job would you take?',['Ghost tour guide','Professional nap tester','Moon gardener','Villain’s assistant']],
 ['A stranger hands you $100. First move?',['Save it','Buy dinner','Buy something funny','Give it away']],
 ['Choose a house feature.',['Secret room','Huge kitchen','Rooftop pool','Movie theater']],
 ['Which trophy matters most?',['Best chef','Funniest friend','Best driver','Best dancer']],
 ['Your greatest fictional nemesis?',['A talking toaster','A jealous robot','A giant goose','An evil twin']],
 ['Choose a magical transport.',['Flying carpet','Portal','Dragon','Time machine']],
 ['Which mystery would you investigate?',['Missing treasure','Strange footprints','Anonymous note','Alien signal']],
 ['First thing at a party?',['Find snacks','Greet everyone','Watch quietly','Pick the music']]
]
const COMPONENTS=[
 ['Rocket motor',350,'speed'],['Solar panel',200,'eco'],['Velvet casing',250,'luxury'],['Rubber wheels',120,'speed'],['Recycled cardboard',80,'eco'],['Gold plating',550,'luxury'],['Spring launcher',160,'speed'],['Rechargeable battery',270,'eco'],['Memory foam',190,'luxury'],['Tiny robot arm',310,'speed'],['Water filter',130,'eco'],['Polished brass',300,'luxury'],['Hand crank',90,'eco'],['Turbo fan',300,'speed'],['Silk ribbon',110,'luxury']
]
const MARKETS=[['The city bans single-use products.','eco'],['Everyone is late for work.','speed'],['Celebrities are suddenly buying your products.','luxury'],['An energy crisis changes shopping habits.','eco'],['Express delivery becomes mandatory.','speed'],['People want affordable indulgence.','luxury']]
const SURPRISES=['Your product must work underwater.','A customer reviews it with one star.','Your product is now expected to be edible.','You can only advertise at 3 a.m.','A celebrity endorses the wrong product.','A rival makes a version half the size.']
const CONTRACTS=[
 ['Loyalty club',600,'Earn $900 on a busy market.','crowd',900,'storm',-450],['Gold umbrella',400,'Insurance pays $850 when it rains.','storm',850,'boom',-300],['Express franchise',950,'Earn $1,400 during a boom.','boom',1400,'crowd',-650],['Silent partner',500,'Earn $650 in a quiet market.','quiet',650,'boom',-400],['Umbrella factory',700,'Earn $1,100 when it rains.','storm',1100,'quiet',-350],['Coffee kiosk',450,'Earn $850 in a crowd.','crowd',850,'quiet',-400],['Luxury train',1200,'Earn $1,800 in a boom.','boom',1800,'storm',-900],['Repair hotline',650,'Earn $1,000 when it rains.','storm',1000,'crowd',-350],['Self-storage',500,'Earn $850 when quiet.','quiet',850,'crowd',-300],['Fireworks permit',800,'Earn $1,300 in a crowd.','crowd',1300,'storm',-700],['Adventure insurance',650,'Earn $950 in a storm.','storm',950,'boom',-400],['Secret vending machine',350,'Earn $650 during a boom.','boom',650,'quiet',-250],['Rent-a-statue',400,'Earn $750 when quiet.','quiet',750,'storm',-350],['Dancing taxi',700,'Earn $1,300 in a crowd.','crowd',1300,'boom',-500],['Cloud storage',350,'Earn $800 in a storm.','storm',800,'quiet',-300],['Pop-up museum',600,'Earn $1,200 during a boom.','boom',1200,'crowd',-600]
]
const EVENTS=[['A street festival fills the city','crowd'],['A sudden rainstorm shuts the streets','storm'],['Business is booming','boom'],['Everyone goes home early','quiet']]
const MOVIES=[
 {title:'The Last Donut',premise:'A detective investigates a pastry heist.',items:[['Opening','A bakery opens to find an empty display case.','A spaceship lands in a desert.','The detective arrives before the bakery opens.'],['Clue','A trail of sprinkles leads to a laundromat.','A trail of seashells leads to the ocean.','The culprit left something colorful.'],['Twist','The laundromat owner is filling a donut-shaped balloon.','A dragon is hiding a diamond.','The missing pastries were only a cover.'],['Ending','The detective returns the donuts and gets one for free.','The hero rides a dragon into a sunset.','The pastries must return to the bakery.']]},
 {title:'Elevator to Nowhere',premise:'A confused tourist takes an elevator that skips reality.',items:[['Opening','A tourist presses a button marked basement.','A sailor finds a map on a ship.','The tourist wants to go down.'],['Clue','The doors open onto a room with upside-down clocks.','The doors open onto a sandy beach.','The room has impossible timepieces.'],['Twist','The elevator attendant is the tourist from tomorrow.','The attendant is a talking penguin.','The stranger knows the tourist’s future.'],['Ending','They press the lobby button together and escape.','They board a submarine.','The original building has a safe floor.']]},
 {title:'The Great Teapot Robbery',premise:'A thief tries to recover a famous teapot without waking a very large cat.',items:[['Opening','A guard puts a famous teapot in the display case.','A knight enters a castle.','The important object is ceramic.'],['Clue','A pawprint appears beside the open display.','A feather falls on the street.','The culprit walks on four feet.'],['Twist','The cat has mistaken the teapot for its food bowl.','The teapot grants wishes to a king.','The cat wants breakfast.'],['Ending','The thief trades a bowl of tuna for the teapot.','The king destroys the castle.','Fish can solve the problem.']]},
 {title:'A Wedding on Mars',premise:'Two astronauts try to hold a wedding while a colony malfunctions.',items:[['Opening','The astronauts send out invitations from the Mars dome.','Two chefs open a restaurant.','The celebration is far from Earth.'],['Clue','The gravity machine has been set to party mode.','A recipe book is missing.','Everything starts floating.'],['Twist','The ring drifts into the ventilation duct.','The cake becomes a monster.','The ceremony cannot continue without jewelry.'],['Ending','The guests form a human chain and recover the ring.','The guests flee a haunted mansion.','The wedding party works together.']]},
 {title:'The Piano Underwater',premise:'A musician tries to perform beneath the sea.',items:[['Opening','A pianist accepts an invitation to a submarine concert.','A photographer visits a jungle.','The invitation involves music.'],['Clue','The piano keys are filled with sand.','A camera lens is fogged up.','The instrument is difficult to play.'],['Twist','An octopus can play eight notes at once.','A monkey steals a hat.','A sea creature can help.'],['Ending','The pianist and octopus perform a duet.','The photographer returns to Earth.','The two musicians work together.']]}
]
const INTERVENTIONS=[
 ['Invent the public teleportation booth',2,[16,-8,8,-6]],['Legalize naps at work',1,[-4,5,10,7]],['Replace roads with trampolines',2,[9,-6,5,8]],['Fund solar-powered everything',2,[10,12,-4,5]],['Put cats in charge of government',1,[-3,4,12,-8]],['Turn all money into coupons',1,[-5,0,-12,9]],['Teach every citizen engineering',2,[13,-3,6,2]],['Ban disposable packaging',1,[-2,13,-6,4]],['Create a universal snack fund',1,[0,-3,5,13]],['Build a moon colony',3,[19,-12,6,-4]],['Replace meetings with dance-offs',1,[-2,2,4,10]],['Fund rewilding of cities',2,[-3,18,-3,7]],['Automate the entire economy',3,[18,-6,17,-9]],['Declare a four-day weekend',2,[-5,6,-8,17]],['Build the largest public library',2,[8,4,2,6]],['Make trains free everywhere',2,[3,11,-8,12]],['Open a portal to unknown worlds',3,[22,-14,9,-12]],['Repair public infrastructure',1,[4,5,4,3]]
]
const ERAS=['The age of invention · 1880','The machine age · 1950','The digital century · 2020','The impossible future · 2200']
const STAT_NAMES=['Technology','Environment','Prosperity','Happiness']
if(typeof module!=='undefined')module.exports={CASES,LAWS,SHOWS,QUIZ,DRAW_GOALS,COMMISSIONS,PERSONAL,COMPONENTS,MARKETS,SURPRISES,CONTRACTS,EVENTS,MOVIES,INTERVENTIONS,ERAS,STAT_NAMES}
