const bank={
 who:["What’s the worst thing to say at a wedding?","What’s the most useless superpower?","What should never be in a school lunch?","What did the principal just ban?","What would you name a very expensive hamster?","What’s your first law as mayor of the moon?","What would make a terrible candle scent?","What’s the last thing you want your pilot to say?","What’s an immediate red flag on a résumé?","What’s your secret talent during a zombie apocalypse?","What’s written on your villain business card?","What’s the worst possible prize in a cereal box?","What would you do with 30 seconds of invisibility?","What would your fridge complain about?","What’s a terrible name for a roller coaster?","What do aliens think humans do for fun?","What’s the worst excuse for missing band practice?","What would you yell before jumping out of a cake?","What’s a weird thing to autograph?","What deserves its own Olympic event?"],
 alibi:["Someone replaced every school desk with a refrigerator.","The moon was listed for sale online.","Someone filled the pool with mashed potatoes.","The entire marching band vanished during halftime.","A penguin was elected class president.","Every stop sign now says MAYBE.","Someone taught the zoo animals to pick locks.","A parade of lawn mowers shut down the highway.","The museum’s dinosaur is wearing tiny shorts.","Someone swapped every elevator button with a grape.","The city fountain is dispensing hot soup.","The wedding cake escaped on roller skates."],
 pitch:"Banana Rocket Grandma Disco Pirate Soup Magnet Marshmallow Lawyer Cloud Pickle Pillow Dinosaur Sneaker Ghost Robot Waffle Shark Pizza Volcano Shampoo Bubble Cowboy Traffic Glitter Tuba Pocket Moon Cat Chair Wizard Laser Rubber Toast Castle Turtle Fan Dragon Backpack Mystery Umbrella Pants Donut Sleepy Tunnel Cheese Invisible Pancake Thunder Fancy Noodle Telescope Potato Karaoke Sandwich Mermaid Chicken Awkward Tiny Whale".split(" ")
}
const questions=["Where were you?","What time was it?","Who else was there?","What were you doing?"]
function shuffle(items){
 let a=[...items]
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}

bank.who.push(
 "What would get you kicked out of a haunted house?",
 "What’s the worst thing to hear through the hotel wall?",
 "Your dog learned one sentence. What does it keep saying?",
 "What’s the real reason dinosaurs went extinct?",
 "What would you put on a billboard outside your ex’s house?",
 "What’s a terrible excuse for returning a wedding dress?",
 "What’s a weird thing to whisper to a bowling ball?",
 "What would the world’s laziest superhero be called?",
 "What did the raccoon buy with your credit card?",
 "What would make a dentist drop everything and run?",
 "Your phone starts narrating your life. What’s its opening line?",
 "What’s the first thing you’d ban on a group trip?",
 "What would be a terrible thing to find inside a piñata?",
 "You get to rename the sun. What’s the new name?",
 "What would you leave in a time capsule to confuse historians?",
 "What’s the worst sound for a doorbell to make?",
 "What’s the most suspicious item to buy in bulk?",
 "What does your evil twin do for a living?",
 "What’s the weirdest thing a waiter could bring instead of bread?",
 "What should a driving instructor never say?",
 "What would convince you to fight a goose?",
 "What did the school mascot do to get fired?",
 "What’s a horrible name for a cruise ship?",
 "Your search history is now a movie. Give it a title.",
 "What’s the worst thing to hear during a magic trick?",
 "Which two things should never share a vending machine?",
 "What’s the weirdest thing to put on a trophy?",
 "What’s your last request before being turned into a frog?",
 "What message did you accidentally send to the whole school?",
 "What’s an embarrassing thing to need a tutorial for?")
bank.alibi.push(
 "The entire town woke up with matching mustaches.",
 "A baby goat drove the getaway car.",
 "Every seat at the stadium was covered in pudding.",
 "Somebody installed a waterslide in the courthouse.",
 "A marching band followed the mayor home.",
 "Seven thousand identical sandwiches arrived at the airport.",
 "A very angry goose took over the morning news.",
 "The city’s last parking spot was stolen.",
 "Someone sold the school to a family of squirrels.",
 "Someone filled a limousine with garlic bread.",
 "A robot crashed the prom and won the crown.",
 "Every pizza in town was delivered to the same tree.",
 "Someone replaced the orchestra with squeaky toys.",
 "The bank vault was found filled with tiny plastic ducks.",
 "Someone painted racing stripes on the principal’s car.",
 "A bowling alley mysteriously opened in the cafeteria.",
 "The zoo’s entire gift shop was found inside a whale.",
 "The airport baggage carousel is serving breakfast.")
bank.pitch.push(...'Slipper Principal Hotdog Astronaut Sock Cactus Slime Dolphin Arcade Velvet Crocodile Mustache Backpack Tornado Flower Lava Crunchy Library Pillowcase Haunted Skateboard Clown Detective Squid Burrito Diamond Elastic Disco Pancakes Sombrero Helmet Toaster Scooter Glitter Sandwiches Mirror Bubblegum Lobster Hoodie Sockpuppet Opera Space Toffee Unicorn Turbo BananaPeel Funky Knight Trampoline Bluetooth Vacuum Spaghetti Penguin Sponge Pretzel Thunderstorm Carrot Sunglasses Crown String TrafficCone Waterproof Parrot Marsh Volcanoes Tinfoil Mushroom'.split(' ').filter(t=>!bank.pitch.includes(t)))
const evidence=[
 ['Where were you?','When did you get there?','Who saw you arrive?','What were you carrying?'],
 ['Where did you meet?','How did you get there?','What did you eat?','Who paid the bill?'],
 ['What was your destination?','Who was driving?','What was on the radio?','Why did you stop?'],
 ['What were you celebrating?','What was the dress code?','Who brought the cake?','What went wrong?'],
 ['Where did you hide?','Who suggested it?','What noise gave you away?','What did you leave behind?'],
 questions
]
