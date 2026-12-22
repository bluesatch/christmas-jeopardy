require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const categories = [
  {
    name: "What the Elf?",
    clues: [
      { d: 1, clue: "The best way to spread Christmas cheer is singing loud for all to do this.", answer: 'What is "hear"?' },
      { d: 1, clue: "This actor stars as Buddy the Elf in the 2003 holiday classic.", answer: "Who is Will Ferrell?" },
      { d: 2, clue: "The four elf food groups are candy, candy canes, candy corn, and this.", answer: "What is syrup?" },
      { d: 2, clue: 'Buddy tells the department store Santa, "You sit on a throne of" these.', answer: "What are lies?" },
      { d: 3, clue: "Buddy was raised at the North Pole by this elf, played by Bob Newhart.", answer: "Who is Papa Elf?" },
      { d: 3, clue: "Buddy gets excited when he sees a diner window sign advertising this superlative claim about their coffee.", answer: 'What is "World\'s Best Cup of Coffee"?' },
      { d: 4, clue: "Buddy answers the phone at his dad's office with this greeting, which includes asking about a favorite color.", answer: 'What is "Buddy the Elf, what\'s your favorite color?"' },
      { d: 4, clue: "Jovie sings this classic holiday duet in the locker room shower at Gimbels.", answer: 'What is "Baby, It\'s Cold Outside"?' },
      { d: 5, clue: "This children's book author, played by Peter Dinklage, doesn't take kindly to being called an elf.", answer: "Who is Miles Finch?" },
      { d: 5, clue: "Walter Hobbs works at this publishing company in the Empire State Building.", answer: "What is Greenway Press?" }
    ]
  },
  {
    name: "Come Thru Jesus",
    clues: [
      { d: 1, clue: "At a wedding in Cana, Jesus performed his first miracle by turning water into this.", answer: "What is wine?" },
      { d: 1, clue: "Jesus fed 5,000 people with five loaves of bread and two of these.", answer: "What are fish?" },
      { d: 2, clue: "Jesus amazed his disciples by walking on the waters of this sea.", answer: "What is the Sea of Galilee?" },
      { d: 2, clue: "Jesus told a paralyzed man to pick up his mat and do this, and the man obeyed.", answer: "What is walk?" },
      { d: 3, clue: 'Jesus calmed a raging storm with just his words, telling the wind and waves "Peace, be" this.', answer: 'What is "still"?' },
      { d: 3, clue: "Jesus raised this friend from the dead four days after his burial in Bethany.", answer: "Who is Lazarus?" },
      { d: 4, clue: "Of the ten lepers Jesus healed, only this many returned to give thanks.", answer: "What is one?" },
      { d: 4, clue: "Jesus healed a man born with this disability, using mud and the Pool of Siloam.", answer: "What is blindness?" },
      { d: 5, clue: "Jesus restored this body part of the high priest's servant after Peter cut it off with a sword.", answer: "What is his ear?" },
      { d: 5, clue: 'Jesus raised the son of a widow in this town, telling the young man to "get up" from his funeral procession.', answer: "What is Nain?" }
    ]
  },
  {
    name: "Stocking Stuffers",
    clues: [
      { d: 1, clue: "This classic drawing toy lets you twist two knobs to create pictures, then shake to erase.", answer: "What is an Etch A Sketch?" },
      { d: 1, clue: "These interlocking plastic bricks from Denmark have been a Christmas morning staple for decades.", answer: "What are LEGOs?" },
      { d: 2, clue: "This spring toy, invented by accident by a naval engineer, is famous for walking down stairs.", answer: "What is a Slinky?" },
      { d: 2, clue: "This classic red wagon, made by the company of the same name, has been under Christmas trees since 1917.", answer: "What is a Radio Flyer?" },
      { d: 3, clue: "In 1983, parents literally fought in stores to get their kids one of these 'adoptable' dolls.", answer: "What are Cabbage Patch Kids?" },
      { d: 3, clue: "This cube-shaped puzzle, invented by a Hungarian professor, was a hot Christmas gift in the early '80s.", answer: "What is a Rubik's Cube?" },
      { d: 4, clue: "These small, furry robotic toys with big eyes and ears were the must-have Christmas gift of 1998.", answer: "What are Furbies?" },
      { d: 4, clue: "This talking toy bear with a cassette player in its back was the must-have gift of 1985.", answer: "Who is Teddy Ruxpin?" },
      { d: 5, clue: "This iconic doll, first sold in 1959, was named after the creator's daughter and came in a black-and-white swimsuit.", answer: "Who is Barbie?" },
      { d: 5, clue: "This handheld virtual pet from Japan had '90s kids feeding and cleaning up after digital creatures.", answer: "What is a Tamagotchi?" }
    ]
  },
  {
    name: "Christmas Carols",
    clues: [
      { d: 1, clue: 'In "Rudolph the Red-Nosed Reindeer," all the other reindeer used to laugh and call him these.', answer: "What are names?" },
      { d: 1, clue: 'In "Jingle Bells," you ride in a one-horse open this.', answer: "What is a sleigh?" },
      { d: 2, clue: "According to the song, Frosty the Snowman's nose was made of this.", answer: "What is a button?" },
      { d: 2, clue: 'Nat King Cole roasts these on an open fire in "The Christmas Song."', answer: "What are chestnuts?" },
      { d: 3, clue: 'In "The Christmas Song," Jack Frost is nipping at this body part.', answer: "What is your nose?" },
      { d: 3, clue: 'In "Let It Snow," the singer doesn\'t care about the weather because the fire is so this.', answer: "What is delightful?" },
      { d: 4, clue: '"Silent Night" was originally written and performed in this European language.', answer: "What is German?" },
      { d: 4, clue: '"Do You Hear What I Hear?" was written during this 1962 international crisis as a plea for peace.', answer: "What is the Cuban Missile Crisis?" },
      { d: 5, clue: "This now-famous Christmas carol was originally written as a Thanksgiving song in 1857.", answer: 'What is "Jingle Bells"?' },
      { d: 5, clue: "This Christmas song, first recorded by Bing Crosby in 1942, is the best-selling single of all time.", answer: 'What is "White Christmas"?' }
    ]
  },
  {
    name: "12 Days of Christmas",
    clues: [
      { d: 1, clue: "On the first day of Christmas, the partridge came perched in this type of fruit tree.", answer: "What is a pear tree?" },
      { d: 1, clue: "The five rings given on the fifth day are described as this shiny color.", answer: "What is gold (golden)?" },
      { d: 2, clue: "On the second day, my true love gave me two of these birds.", answer: "What are turtle doves?" },
      { d: 2, clue: "On the third day, three hens of this European nationality were given.", answer: "What is French?" },
      { d: 3, clue: 'Seven of these graceful birds were "a-swimming" on the seventh day.', answer: "What are swans?" },
      { d: 3, clue: 'On the sixth day, six of these farm birds were "a-laying."', answer: "What are geese?" },
      { d: 4, clue: "On the ninth day, nine of these women were dancing.", answer: "What are ladies?" },
      { d: 4, clue: 'On the eighth day, eight of these workers were "a-milking."', answer: "What are maids?" },
      { d: 5, clue: "On the twelfth day, twelve of these musicians were drumming.", answer: "What are drummers?" },
      { d: 5, clue: "If you count every individual gift given across all 12 days, the grand total is this number.", answer: "What is 364?" }
    ]
  },
  {
    name: "Yule Fuel",
    clues: [
      { d: 1, clue: "This classic holiday drink is made with milk, cream, sugar, eggs, and often spiked with rum.", answer: "What is eggnog?" },
      { d: 1, clue: "Leaving these two items out for Santa on Christmas Eve is a beloved tradition.", answer: "What are milk and cookies?" },
      { d: 2, clue: "These small, decorated cookies shaped like people are a holiday baking tradition.", answer: "What are gingerbread men?" },
      { d: 2, clue: "This dense, fruit-filled holiday cake has a reputation for being re-gifted year after year.", answer: "What is fruitcake?" },
      { d: 3, clue: "This holiday roast, often spiral-cut and glazed with brown sugar or honey, is a Christmas dinner staple.", answer: "What is ham?" },
      { d: 3, clue: "This warm, spiced drink made from pressed apples is a holiday party favorite.", answer: "What is (hot) apple cider?" },
      { d: 4, clue: "This chocolate dessert, shaped like a wooden log, is a traditional French Christmas treat.", answer: "What is a Yule log (Bûche de Noël)?" },
      { d: 4, clue: "These hook-shaped, red-and-white striped peppermint treats are the most iconic Christmas candy.", answer: "What are candy canes?" },
      { d: 5, clue: 'This warm, spiced wine served at European Christmas markets is known as "glühwein" in German.', answer: "What is mulled wine?" },
      { d: 5, clue: "This dome-shaped Italian Christmas bread, studded with dried fruits and candied orange peel, originated in Milan.", answer: "What is panettone?" }
    ]
  },
  {
    name: "Christmas Movies",
    clues: [
      { d: 1, clue: "In this 1990 film, 8-year-old Kevin McCallister defends his house from two bumbling burglars.", answer: "What is Home Alone?" },
      { d: 1, clue: "This animated Dr. Seuss character tries to steal Christmas from the Whos of Whoville.", answer: "Who is the Grinch?" },
      { d: 2, clue: "This 1983 movie follows Ralphie Parker's desperate quest for a Red Ryder BB gun.", answer: "What is A Christmas Story?" },
      { d: 2, clue: 'This 1946 Frank Capra film features the line, "Every time a bell rings, an angel gets his wings."', answer: "What is It's a Wonderful Life?" },
      { d: 3, clue: "Clark Griswold's holiday plans go hilariously wrong in this 1989 Chevy Chase film.", answer: "What is National Lampoon's Christmas Vacation?" },
      { d: 3, clue: "In this 1994 Tim Allen film, a dad accidentally causes Santa to fall off the roof and must take his place.", answer: "What is The Santa Clause?" },
      { d: 4, clue: "This 2004 animated film features Tom Hanks voicing characters on a magical train headed to the North Pole.", answer: "What is The Polar Express?" },
      { d: 4, clue: "This 1964 stop-motion TV special features Rudolph, Hermey the elf dentist, and the Island of Misfit Toys.", answer: "What is Rudolph the Red-Nosed Reindeer?" },
      { d: 5, clue: "In this 1988 Bruce Willis film — often debated as a Christmas movie — the hero fights terrorists in Nakatomi Plaza on Christmas Eve.", answer: "What is Die Hard?" },
      { d: 5, clue: "This 1966 animated TV special, narrated by Boris Karloff, tells the story of a green creature who hated Christmas.", answer: "What is How the Grinch Stole Christmas?" }
    ]
  },
  {
    name: "Ho Ho Who?",
    clues: [
      { d: 1, clue: "This jolly man in a red suit delivers presents to children around the world on Christmas Eve.", answer: "Who is Santa Claus?" },
      { d: 1, clue: "This red-nosed reindeer guides Santa's sleigh through foggy Christmas Eve weather.", answer: "Who is Rudolph?" },
      { d: 2, clue: 'This snowman, brought to life by a magic silk hat, says "Happy Birthday!" every time he comes alive.', answer: "Who is Frosty the Snowman?" },
      { d: 2, clue: "Santa's wife, often depicted baking cookies at the North Pole, goes by this name.", answer: "Who is Mrs. Claus?" },
      { d: 3, clue: "This green, cave-dwelling creature's heart grew three sizes when he finally understood the meaning of Christmas.", answer: "Who is the Grinch?" },
      { d: 3, clue: 'This Charles Dickens character says "Bah! Humbug!" and is visited by three ghosts on Christmas Eve.', answer: "Who is Ebenezer Scrooge?" },
      { d: 4, clue: "In 'It's a Wonderful Life,' this angel earns his wings by showing George Bailey the value of his life.", answer: "Who is Clarence?" },
      { d: 4, clue: "This wooden soldier toy, featured in a famous Tchaikovsky ballet, battles the Mouse King on Christmas Eve.", answer: "What is the Nutcracker?" },
      { d: 5, clue: "This real 4th-century Greek bishop, known for secret gift-giving, inspired the legend of Santa Claus.", answer: "Who is St. Nicholas?" },
      { d: 5, clue: "In German and Austrian folklore, this horned, demonic figure accompanies St. Nicholas to punish naughty children.", answer: "Who is Krampus?" }
    ]
  },
  {
    name: "Christmas Oddities",
    clues: [
      { d: 1, clue: "In Catalonia, Spain, families hide a small log with a face painted on it, then beat it with sticks until it 'poops out' presents. It's called this.", answer: "What is Caga Tió (the pooping log)?" },
      { d: 1, clue: "This country hides all brooms on Christmas Eve, believing evil spirits will steal them for joyrides.", answer: "What is Norway?" },
      { d: 2, clue: "In Japan, a Colonel Sanders statue dressed as Santa stands outside these restaurants every Christmas.", answer: "What is KFC?" },
      { d: 2, clue: "NORAD tracks Santa's journey every Christmas Eve using this military technology originally designed to detect missiles.", answer: "What is radar?" },
      { d: 3, clue: "In Austria, people mail letters to the town of Christkindl, which translates to this.", answer: "What is Christ Child?" },
      { d: 3, clue: "Scientists calculated that Santa would need to visit roughly 822 homes per second to deliver all presents in one night, requiring his sleigh to travel at this many times the speed of sound.", answer: "What is about 3,000 (times)?" },
      { d: 4, clue: "In the Czech Republic, single women throw this footwear over their shoulder on Christmas — if it lands pointing toward the door, they'll marry soon.", answer: "What is a shoe?" },
      { d: 4, clue: "Ukrainians decorate their Christmas trees with these creepy-crawly ornaments, based on a folk tale about a poor family's tree.", answer: "What are spiders (spider webs)?" },
      { d: 5, clue: "In Gavle, Sweden, a giant straw version of this animal is erected every Christmas — and locals keep trying to burn it down.", answer: "What is a goat?" },
      { d: 5, clue: "In Oaxaca, Mexico, December 23rd features a festival where artists carve elaborate scenes out of these root vegetables.", answer: "What are radishes?" }
    ]
  },
  {
    name: "Also Born on This Day",
    clues: [
      { d: 1, clue: "This legendary musician, actor, and peace activist — half of the most famous songwriting duo ever — was born on Christmas Day 1954 in Brooklyn.", answer: "Who is Annie Lennox?" },
      { d: 1, clue: "This scientist, born December 25, 1642, discovered gravity and the laws of motion.", answer: "Who is Isaac Newton?" },
      { d: 2, clue: "This two-time Academy Award-winning actor, born on Christmas Day 1899, starred in Casablanca and The African Queen.", answer: "Who is Humphrey Bogart?" },
      { d: 2, clue: "This entertainer, born December 25, 1907, was famous for entertaining U.S. troops overseas during the holidays for decades.", answer: "Who is Cab Calloway?" },
      { d: 3, clue: "This singer-songwriter, born on Christmas Day 1945, wrote 'Take Me Home, Country Roads' and 'Rocky Mountain High.'", answer: "Who is John Denver?" },
      { d: 3, clue: "Born December 25, 1821, this founder of the American Red Cross shared her birthday with the Prince of Peace.", answer: "Who is Clara Barton?" },
      { d: 4, clue: "This blues guitar legend, born Riley B. King on December 16, 1925, was known by these two initials.", answer: "Who is B.B. King?" },
      { d: 4, clue: "This Egyptian president, born December 25, 1918, signed the Camp David Accords and won the Nobel Peace Prize.", answer: "Who is Anwar Sadat?" },
      { d: 5, clue: "This baby-faced Canadian singer, born on Christmas Day 1971, had massive hits in the '80s with 'Never Gonna Give You Up.'", answer: "Who is Rick Astley? (born February 6 — trick question! Dido was born Dec 25)" },
      { d: 5, clue: "This legendary frontman of Motörhead, known for his gravel voice and mutton chops, was born on Christmas Eve 1945.", answer: "Who is Lemmy Kilmister?" }
    ]
  },
  {
    name: "The North Pole",
    clues: [
      { d: 1, clue: "The North Pole sits in the middle of this frozen ocean.", answer: "What is the Arctic Ocean?" },
      { d: 1, clue: "This large white bear is the most famous predator of the Arctic region.", answer: "What is a polar bear?" },
      { d: 2, clue: "During winter at the North Pole, the sun doesn't rise for about this many months.", answer: "What is six months?" },
      { d: 2, clue: "Unlike the South Pole, the North Pole has no land — it sits on a floating sheet of this.", answer: "What is sea ice?" },
      { d: 3, clue: "This indigenous Arctic people have lived in the region for thousands of years, with groups across Alaska, Canada, and Greenland.", answer: "Who are the Inuit?" },
      { d: 3, clue: "This shimmering natural light display, visible near the North Pole, is also called the Aurora Borealis.", answer: "What are the Northern Lights?" },
      { d: 4, clue: "In 1909, this American explorer claimed to be the first person to reach the North Pole, though his claim remains disputed.", answer: "Who is Robert Peary?" },
      { d: 4, clue: "This tusked Arctic whale, sometimes called the 'unicorn of the sea,' lives in waters near the North Pole.", answer: "What is a narwhal?" },
      { d: 5, clue: "There is a real city in Alaska called North Pole, located in this U.S. state's interior, where the street names include Snowman Lane and Santa Claus Lane.", answer: "What is Alaska?" },
      { d: 5, clue: "In 1958, this U.S. Navy submarine became the first vessel to reach the North Pole by traveling under the Arctic ice cap.", answer: "What is the USS Nautilus?" }
    ]
  },
  {
    name: "Wrap It Up",
    clues: [
      { d: 1, clue: "This sticky, transparent material on a roll is essential for wrapping gifts and sealing paper edges.", answer: "What is tape (Scotch tape)?" },
      { d: 1, clue: "Many families open gifts on Christmas morning, but some traditions open them on this evening instead.", answer: "What is Christmas Eve?" },
      { d: 2, clue: "Before wrapping paper was widely available, gifts were traditionally wrapped in this plain brown material.", answer: "What is brown paper (kraft paper)?" },
      { d: 2, clue: "The tradition of putting gifts in these hung-up footwear items comes from the legend of St. Nicholas tossing gold coins.", answer: "What are stockings?" },
      { d: 3, clue: "This gift-giving game, where players can steal each other's unwrapped presents, is a popular holiday party activity.", answer: "What is White Elephant (or Dirty Santa)?" },
      { d: 3, clue: "In the UK, Christmas crackers are pulled apart to reveal a paper crown, a small toy, and one of these groan-worthy items.", answer: "What is a joke?" },
      { d: 4, clue: "Hallmark introduced the first modern wrapping paper in 1917 when this Kansas City store ran out of tissue paper and sold decorated envelope lining instead.", answer: "What is Hallmark?" },
      { d: 4, clue: "In Iceland, children receive a new book on Christmas Eve and spend the night reading — this tradition is called Jolabokaflod, meaning this.", answer: "What is 'Christmas Book Flood'?" },
      { d: 5, clue: "The Japanese art of wrapping gifts using cloth instead of paper is called this.", answer: "What is furoshiki?" },
      { d: 5, clue: "Americans use roughly 4.6 million pounds of this material each holiday season just for wrapping gifts — enough to cover about 5,787 football fields.", answer: "What is wrapping paper?" }
    ]
  },
  {
    name: "Naughty or Nice",
    clues: [
      { d: 1, clue: "Kids who end up on Santa's 'naughty list' traditionally receive this in their stocking instead of gifts.", answer: "What is coal?" },
      { d: 1, clue: "This green Dr. Seuss villain stole Christmas presents, decorations, and even the roast beast.", answer: "Who is the Grinch?" },
      { d: 2, clue: "In the movie Home Alone, these two bumbling burglars call themselves the 'Wet Bandits.'", answer: "Who are Harry and Marv?" },
      { d: 2, clue: "This Dickens ghost, draped in heavy chains, warns Scrooge to change his ways.", answer: "Who is Jacob Marley?" },
      { d: 3, clue: "In the Christmas classic 'Rudolph,' this prospector character is obsessed with finding silver and gold.", answer: "Who is Yukon Cornelius?" },
      { d: 3, clue: "This Tim Burton character, the Pumpkin King of Halloween Town, tries to take over Christmas with disastrous results.", answer: "Who is Jack Skellington?" },
      { d: 4, clue: "In A Christmas Story, this neighborhood bully with yellow eyes terrorizes Ralphie and his friends.", answer: "Who is Scut Farkus?" },
      { d: 4, clue: "In the movie Elf, this actor plays Walter Hobbs, Buddy's grumpy biological father who's on the naughty list.", answer: "Who is James Caan?" },
      { d: 5, clue: "In the Icelandic Yule Lad tradition, this character peers through windows on December 21st — his name literally means 'Window Peeper.'", answer: "Who is Gluggagægir?" },
      { d: 5, clue: "In Bavarian folklore, this demonic female figure with iron teeth punishes children who misbehave during Advent.", answer: "Who is Perchta (Frau Perchta)?" }
    ]
  },
  {
    name: "Deck the Halls",
    clues: [
      { d: 1, clue: "This star or angel is traditionally placed at the very top of the Christmas tree.", answer: "What is a tree topper?" },
      { d: 1, clue: "These colorful strands of small bulbs are wrapped around houses, trees, and bushes every December.", answer: "What are Christmas lights?" },
      { d: 2, clue: "Hanging this parasitic plant in a doorway means anyone standing under it must share a kiss.", answer: "What is mistletoe?" },
      { d: 2, clue: "This circular decoration made of evergreen branches is hung on doors during the holiday season.", answer: "What is a wreath?" },
      { d: 3, clue: "These thin, shiny metallic strips were draped on Christmas trees for decades before being largely replaced by garlands.", answer: "What is tinsel?" },
      { d: 3, clue: "This German tradition of a small wooden house with candles inside counts down the days until Christmas.", answer: "What is an Advent calendar?" },
      { d: 4, clue: "The Rockefeller Center Christmas tree in New York City is traditionally this type of evergreen.", answer: "What is a Norway spruce?" },
      { d: 4, clue: "This red flowering plant from Mexico, associated with Christmas, is named after the first U.S. ambassador to Mexico.", answer: "What is a poinsettia?" },
      { d: 5, clue: "The tradition of decorating Christmas trees originated in this European country in the 16th century.", answer: "What is Germany?" },
      { d: 5, clue: "Before electric lights, these small wax items were clipped to tree branches — a serious fire hazard.", answer: "What are candles?" }
    ]
  },
  {
    name: "Christmas #1 Hits",
    clues: [
      { d: 1, clue: "Mariah Carey's holiday megahit, released in 1994, finally reached #1 on the Billboard Hot 100 in 2019.", answer: 'What is "All I Want for Christmas Is You"?' },
      { d: 1, clue: "This Bing Crosby classic from 1942 is the best-selling single of all time worldwide.", answer: 'What is "White Christmas"?' },
      { d: 2, clue: "This Brenda Lee hit, recorded when she was just 13 years old, starts with the lyric 'Rockin\' around the Christmas tree.'", answer: 'What is "Rockin\' Around the Christmas Tree"?' },
      { d: 2, clue: "Bobby Helms scored a holiday classic in 1957 with this song about a swingin\' holiday dance.", answer: 'What is "Jingle Bell Rock"?' },
      { d: 3, clue: "This 1984 Wham! hit features George Michael singing about giving his heart away 'the very next day.'", answer: 'What is "Last Christmas"?' },
      { d: 3, clue: "Band Aid's 1984 charity single, organized by Bob Geldof, asked this question in its title.", answer: 'What is "Do They Know It\'s Christmas?"' },
      { d: 4, clue: "This controversial 1943 holiday song has been pulled from some radio stations due to its lyrics about a woman trying to leave.", answer: 'What is "Baby, It\'s Cold Outside"?' },
      { d: 4, clue: "In 2011, Michael Bublé released a full Christmas album; its biggest hit was his version of this classic that starts with 'It's beginning to look a lot like' the holiday.", answer: 'What is "It\'s Beginning to Look a Lot Like Christmas"?' },
      { d: 5, clue: "This 1979 Paul McCartney single about a 'wonderful Christmastime' was recorded entirely by McCartney himself.", answer: 'What is "Wonderful Christmastime"?' },
      { d: 5, clue: "The Pogues and Kirsty MacColl recorded this 1987 duet set on Christmas Eve in the drunk tank of the NYPD.", answer: 'What is "Fairytale of New York"?' }
    ]
  }
];

const finalJeopardyClues = [
  { category: "Christmas Around the World", clue: "In Japan, eating a bucket of fried chicken from this American fast-food chain on Christmas Day has been a beloved tradition since the 1970s.", answer: "What is KFC?" },
  { category: "Christmas Around the World", clue: "In Australia, Christmas falls during this season, so many families celebrate with barbecues and trips to the beach.", answer: "What is summer?" },
  { category: "Christmas Around the World", clue: "In Venezuela, residents of Caracas have a tradition of traveling to Christmas morning Mass on these wheeled devices — streets are even closed to cars.", answer: "What are roller skates?" },
  { category: "Christmas Around the World", clue: "In the Netherlands, Santa Claus is known by this name and is said to arrive by steamboat from Spain each November.", answer: "Who is Sinterklaas?" },
  { category: "Christmas Around the World", clue: "In Ethiopia, Christmas is celebrated on January 7th and is known by this name, with everyone wearing traditional white clothing to church.", answer: "What is Ganna?" },
  { category: "The Real St. Nick", clue: "The real St. Nicholas was a 4th-century bishop in the city of Myra, which is located in this modern-day country.", answer: "What is Turkey?" },
  { category: "The Real St. Nick", clue: "According to legend, St. Nicholas saved three young women from being sold into slavery by secretly tossing bags of this precious metal through their window at night.", answer: "What is gold?" },
  { category: "The Real St. Nick", clue: "St. Nicholas is the patron saint of sailors, children, and this European country, where Sinterklaas celebrations begin each November.", answer: "What is the Netherlands?" },
  { category: "Christmas by the Numbers", clue: "Americans buy approximately this many real Christmas trees each year — roughly 25 to 30 million.", answer: "What is 25-30 million?" },
  { category: "Christmas by the Numbers", clue: "According to NORAD's annual tracker, Santa visits roughly 510 million children and travels about 317 million miles — meaning his sleigh would need to move at roughly this many miles per second.", answer: "What is about 3,000 miles per second?" },
  { category: "Christmas by the Numbers", clue: "Americans spend an average of roughly this much per person on Christmas gifts each year — a figure that has topped $900 in recent surveys.", answer: "What is about $900?" },
  { category: "Before They Were Carols", clue: "'Jingle Bells' was originally written for this completely different American holiday and was titled 'One Horse Open Sleigh.'", answer: "What is Thanksgiving?" },
  { category: "Before They Were Carols", clue: "'Silent Night' was first performed in 1818 in this country, accompanied only by a guitar because the church organ had broken.", answer: "What is Austria?" },
  { category: "Before They Were Carols", clue: "The poem 'A Visit from St. Nicholas,' which begins 'Twas the night before Christmas,' is traditionally attributed to this author, though some scholars dispute it.", answer: "Who is Clement Clarke Moore?" },
  { category: "Royal Christmases", clue: "The tradition of decorating a Christmas tree in England was popularized by Queen Victoria and this German-born husband in the 1840s.", answer: "Who is Prince Albert?" },
  { category: "Royal Christmases", clue: "In 1932, King George V delivered the first of these annual addresses to the British Empire on Christmas Day, a tradition the monarchy continues today.", answer: "What is the Royal Christmas Message (King's/Queen's Speech)?" },
  { category: "Royal Christmases", clue: "During World War I, on Christmas Day 1914, soldiers from Britain and this country famously laid down arms in No Man's Land to exchange gifts and play football.", answer: "What is Germany?" }
];

async function seed() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'christmas_jeopardy',
    waitForConnections: true
  });

  try {
    console.log('Seeding categories and clues...');

    for (const cat of categories) {
      await pool.execute(
        'INSERT INTO categories (name) VALUES (?) ON DUPLICATE KEY UPDATE name = name',
        [cat.name]
      );
      const [rows] = await pool.execute('SELECT id FROM categories WHERE name = ?', [cat.name]);
      const categoryId = rows[0].id;

      // Skip if category already has clues (avoid duplicates on re-run)
      const [existing] = await pool.execute('SELECT COUNT(*) as cnt FROM clues WHERE category_id = ?', [categoryId]);
      if (existing[0].cnt > 0) {
        console.log(`  ⏭ ${cat.name} (already has ${existing[0].cnt} clues, skipping)`);
        continue;
      }

      for (const clue of cat.clues) {
        await pool.execute(
          'INSERT INTO clues (category_id, difficulty, clue_text, answer) VALUES (?, ?, ?, ?)',
          [categoryId, clue.d, clue.clue, clue.answer]
        );
      }
      console.log(`  ✓ ${cat.name} (${cat.clues.length} clues)`);
    }

    console.log('\nSeeding Final Jeopardy clues...');
    let fjAdded = 0;
    for (const fj of finalJeopardyClues) {
      const [existing] = await pool.execute(
        'SELECT id FROM final_jeopardy_clues WHERE category_name = ? AND clue_text = ?',
        [fj.category, fj.clue]
      );
      if (existing.length) continue;
      await pool.execute(
        'INSERT INTO final_jeopardy_clues (category_name, clue_text, answer) VALUES (?, ?, ?)',
        [fj.category, fj.clue, fj.answer]
      );
      fjAdded++;
    }
    console.log(`  ✓ ${fjAdded} new Final Jeopardy clues added (${finalJeopardyClues.length - fjAdded} already existed)`);

    console.log('\nSeeding complete!');
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    await pool.end();
  }
}

seed();
