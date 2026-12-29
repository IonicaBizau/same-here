// The hobby list.
//
// Line format:  Name|code|short hint
// Code, 5 characters:
//   1  where   i = indoors, o = outdoors, b = either
//   2  effort  1 = calm, 2 = some effort, 3 = strenuous
//   3  cost    1 = free or cheap, 2 = some spending, 3 = expensive
//   4  company s = mostly solo, d = good for two, g = best in a group
//   5  meaning 3 = meaningful: helps others, deepens bonds or beliefs, or leaves
//                  something that lasts
//              2 = enriching: builds a skill, knowledge or health
//              1 = light fun: play, rest or a treat
//              A starting opinion about the hobby, not a verdict. Edit freely.
//
// IMPORTANT: share links store answers by position in this list. Never reorder
// or delete lines. Add new hobbies only to LATER at the very bottom.

export const CATEGORIES = {
  art: 'Drawing and art',
  craft: 'Yarn, fabric and paper',
  make: 'Building and making',
  food: 'Cooking and baking',
  drink: 'Drinks',
  garden: 'Plants and gardening',
  nature: 'Nature and wildlife',
  adventure: 'Outdoor adventure',
  water: 'On the water',
  winter: 'Snow and ice',
  sport: 'Cycling and active play',
  move: 'Fitness',
  calm: 'Slow living',
  music: 'Music',
  stage: 'Photography and storytelling',
  words: 'Reading and writing',
  game: 'Puzzles and quiet games',
  tech: 'Tech and science',
  collect: 'Collecting and history',
  learn: 'Learning new skills',
  travel: 'Travel and exploring',
  animal: 'Animals',
  people: 'People and community',
};

const RAW = `
#art
Pencil drawing|i11s2|Sketch whatever is in front of you
Urban sketching|o11d2|Draw streets and squares on location
Watercolour painting|b11d2|Loose washes, happy accidents
Oil painting|i12s2|Slow, rich colour on canvas
Acrylic painting|i11d2|Fast-drying and forgiving
Gouache painting|i11s2|Flat, bold, poster-like colour
Life drawing|i11g2|Draw a posed model from life
Portrait drawing|i11d2|Learn to catch a likeness
Charcoal drawing|i11s2|Smudgy, dramatic light and dark
Pastel drawing|i11s2|Soft colour straight from the stick
Calligraphy|i11s2|Beautiful letters with pen and ink
Hand lettering|i11s2|Draw words as pictures
Chinese ink painting|i11s2|Few strokes, lots of meaning
Digital illustration|i12s2|Paint on a tablet
Pixel art|i11s2|Tiny pictures, one square at a time
Comic making|i11s2|Tell a story in panels
Manga drawing|i11s2|Characters, speed lines and drama
Botanical illustration|b11s2|Plants drawn in fine detail
Mural painting|o22g2|Paint a whole wall
Spray paint art|o22d2|Stencils and colour on legal walls
Linocut printing|i11d2|Carve a block, print it many times
Screen printing|i12d2|Put your own designs on shirts
Monotype printing|i11d2|One-off prints from an inked plate
Etching|i12s2|Lines bitten into a metal plate
Collage|i11d2|Cut, layer and glue
Mixed media art|i11s2|Paint, paper, thread, anything
Mandala drawing|i11s2|Repeating patterns, very soothing
Colouring books|i11d1|Relax without a blank page
Paint by numbers|i11d1|A finished painting, guaranteed
Diamond painting|i11d1|Pictures made of tiny gems
Rock painting|b11d1|Decorate stones and hide them outside
Marbling|i11d2|Float ink on water, lift it onto paper
Sidewalk chalk art|o11d1|Big, bright and gone with the rain
Zentangle|i11s2|Structured doodling, tile by tile
Glass painting|i11d2|Colour on jars and windows
Caricature drawing|i11d1|Exaggerate your friends
#craft
Knitting|i11d2|Scarves first, then sweaters
Crochet|i11d2|One hook, endless shapes
Amigurumi|i11s2|Crocheted little creatures
Embroidery|i11d2|Draw with thread
Cross-stitch|i11d2|Pictures made of tiny crosses
Needlepoint|i11s2|Stitched canvas, strong patterns
Sewing clothes|i12s2|Make things that truly fit you
Quilting|i12d2|Patchwork you can sleep under
Weaving|i12s2|Cloth and wall hangings on a loom
Macramé|i11d2|Knots that become plant hangers
Needle felting|i11s2|Sculpt wool with a barbed needle
Wet felting|i21d2|Soap, water and wool
Tie-dye|b11d1|Twist, dip and unfold a surprise
Natural dyeing|b12d2|Colour cloth with plants
Batik|i11d2|Wax and dye patterns
Shibori|i11d2|Japanese folded indigo dyeing
Visible mending|i11s2|Repairs worth showing off
Upcycling clothes|i11d2|New life for old jeans
Spinning yarn|i12s2|From fleece to thread
Rug tufting|i12d2|Punch your own rug
Punch needle|i11d2|Loopy, textured pictures
Beading|i11d2|Patterns in tiny glass beads
Friendship bracelets|i11d2|Knotted gifts for each other
Lace making|i11s2|Patient, delicate threadwork
Origami|i11d2|One sheet, no scissors
Paper cutting|i11s2|Lacy pictures from a single sheet
Quilling|i11s2|Curled paper strips as art
Papermaking|i21d2|Turn scraps into new sheets
Bookbinding|i11d2|Sew your own notebooks
Scrapbooking|i11d3|Memories, photos and tape
Junk journaling|i11d2|Books made of beautiful scraps
Card making|i11d3|Handmade cards for every birthday
Papier-mâché|i11d2|Messy bowls, masks and lamps
Stamp carving|i11s2|Tiny prints from an eraser
Hat making|i12s2|Shape felt and straw
Costume making|i12d2|Outfits for fairs and conventions
Doll making|i11s2|Characters in cloth
Basket weaving|i11d2|Willow, reed or paper
#make
Woodworking|i23d2|Furniture and boxes from raw boards
Wood carving|b11d2|A knife, a block and patience
Spoon carving|b11d2|Carve your own kitchen spoons
Wood turning|i23s2|Bowls shaped on a lathe
Wood burning|i11s2|Draw on wood with heat
Pottery wheel|i22d2|Centre the clay, then breathe
Hand-built ceramics|i12d2|Pinch pots, slabs and coils
Kintsugi|i12d2|Mend broken pottery with gold
Polymer clay|i11d2|Tiny charms baked at home
Sculpture|i12s2|Think in three dimensions
Blacksmithing|i33d2|Hot steel and a hammer
Knife making|i23s2|Grind and handle your own blade
Welding|i23s2|Join metal, build anything
Jewellery making|i12d2|Rings, wire and stones
Silversmithing|i13s2|Saw, solder and polish silver
Leatherwork|i12d2|Wallets and belts that last decades
Glassblowing|i23d2|Molten glass at the end of a pipe
Stained glass|i12d2|Cut, foil and solder coloured panes
Mosaic|i12d2|Pictures from broken tiles
Candle making|i11d2|Wax, wicks and scent
Soap making|i11d2|Bars in every colour and scent
Home cosmetics|i11d2|Balms, scrubs and bath bombs
Resin casting|i12d1|Clear shapes with things inside
Furniture restoration|i22d2|Rescue a tired old chair
Upholstery|i22s2|New cover, new life
Scale model building|i12s2|Planes, ships and tiny tanks
Miniature painting|i12s2|Very small, very detailed
Dollhouses and miniatures|i12d2|Whole rooms on a shelf
Model railways|i13d2|Build a tiny world with trains
Ship in a bottle|i11s2|The classic patience test
LEGO building|i12d1|Sets or your own inventions
3D printing|i12s2|Design it, print it, use it
Laser cutting|i13s2|Precise shapes in wood and acrylic
DIY home projects|i22d2|Shelves, paint and pride
Tiny house design|i11d2|Plan life in 20 square metres
Terrazzo casting|i12d2|Speckled trays and coasters
Concrete crafts|i11d2|Planters and lamps in cement
Clock making|i13s2|Gears, springs and ticking
Watch repair|i12s2|Tiny screws, big satisfaction
Kite making|b11d2|Build it, then fly it
Prop making|i12s2|Film and game replicas
Birdhouse building|b11d2|A weekend build with tenants
#food
Baking bread|i11d2|Flour, water, salt, time
Sourdough|i11d2|Raise a starter together
Cake decorating|i12d2|Piping, layers and sugar flowers
Cookie baking|i11d2|Low effort, high reward
Pastry making|i12d2|Croissants from scratch
Chocolate making|i12d2|Temper, fill and snap
Candy making|i11d1|Caramels, brittle and marshmallows
Homemade pasta|i11d2|Roll it, cut it, eat it tonight
Pizza making|b12d2|Perfect crust, garden toppings
Grilling|o12g2|Fire, smoke and friends
Smoking food|o12s2|Low, slow and worth the wait
Dutch oven cooking|o11d2|One heavy pot of beans over coals
Sushi rolling|i12d2|Easier in pairs
Dumpling folding|i11g2|Cabbage, tofu and mushroom fillings
Ramen from scratch|i12d2|A rich vegetable broth project
Curry from scratch|i11d2|Mild, fragrant and full of vegetables
Vegan cooking|i11d2|Plants as the main event
Cooking a new country weekly|i12d2|Travel by vegetarian dinner plate
Family recipe archiving|i11d3|Save grandma's cooking on paper
Wok cooking|i21d2|Fast, hot and loud
Cheese making|i12d2|Start with ricotta
Yoghurt making|i11s2|Milk, warmth and one spoonful
Fermenting vegetables|i11d2|Sauerkraut and crunchy carrots
Canning and preserves|i11d2|Jars of summer for January
Jam making|i11d2|Sticky, sweet and giftable
Ice cream making|i12d2|Invent your own flavours
Food photography|i12d2|Make dinner look its best
Bento box making|i11s2|A colourful vegetarian lunch
Gingerbread houses|i11d1|Architecture you can eat
Supper club hosting|i22g3|Cook for a full table
Restaurant hunting|b12d1|Try every vegetarian place in town
Street food hunting|o12d1|Find the best meat-free stalls
Cooking classes|i12d2|Learn a cuisine side by side
Blind taste tests|i11d1|Is the pricey one really better?
Spice blending|i11d2|Your own house mixes
Raw and living food|i11d2|Dehydrators, sprouts and salads
Hot sauce making|i11d1|Chillies, vinegar and courage
#drink
Speciality coffee|i12d2|Pour-overs, beans and scales
Latte art|i12d1|Hearts first, swans later
Coffee roasting|i12s2|From green bean to first crack
Loose-leaf tea|i11d2|A whole world in small cups
Japanese tea ceremony|i11d2|Hospitality as an art form
Gongfu tea brewing|i11d2|Many short steeps, one pot
Kombucha brewing|i11d2|Fizzy tea you grow yourself
Mocktail mixing|i11d1|Colourful drinks, always alcohol-free
Cocktail mixing|i12d1|Shake, stir and garnish
Wine tasting|b12d1|Learn what you actually like
Beer brewing|i12d1|A batch every few weeks
Cider making|b12d1|Press apples in autumn
Mead making|i12s1|Honey, water, patience
Herbal infusions|b11d2|Mint, lemon balm and chamomile
Smoothies and juicing|i11d1|Colourful breakfast experiments
Homemade lemonades|i11d1|Syrups, citrus and bubbles
Hot chocolate tasting|i11d1|Serious cocoa for cold evenings
Olive oil tasting|i12d1|Peppery, grassy, buttery
Cheese tasting|i12d1|Build a board around a theme
Honey tasting|i11d2|Every meadow tastes different
Café hopping|b12d1|A new corner table each week
Homemade kefir|i11s2|Tangy, easy and alive
#garden
Vegetable gardening|o21d2|Grow your own dinner
Herb gardening|b11d2|Basil within arm's reach
Flower gardening|o21d2|Something blooming all season
Rose growing|o22s2|Fussy, fragrant and worth it
Houseplants|i11d2|Turn a room into a jungle
Bonsai|b12s2|A tree on a timescale of decades
Terrariums|i11d2|A tiny forest in a jar
Succulents and cacti|i11d2|Hard to kill, easy to love
Orchid growing|i12s2|Learn the reblooming trick
Carnivorous plants|i12s2|Plants that bite back
Balcony gardening|o11d2|Tomatoes five floors up
Community gardening|o21g3|Share a plot and the harvest
Hydroponics|i12s2|Lettuce without soil
Microgreens|i11d2|Seed to salad in ten days
Mushroom growing|i11d2|Oyster mushrooms from a kit
Composting|o11d2|Scraps into black gold
Permaculture|o22d3|Design a garden that runs itself
Fruit tree growing|o22d3|Plant now, thank yourself later
Berry growing|o11d2|Raspberries straight from the bush
Flower arranging|i12d2|Shape, colour and stems
Ikebana|i11d2|Japanese arranging, less is more
Flower pressing|b11d2|Flat, dried and framed
Dried flower wreaths|i11d2|Door decor for each season
Kokedama|i11d2|Plants in hanging moss balls
Seed saving|o11s2|Keep favourites for next year
Topiary|o22s2|Hedges with personality
Zen garden|b11d2|Rake sand, clear the head
Wildflower meadow|o11d3|Less mowing, more bees
Garden pond building|o22d2|Frogs will find it
Greenhouse growing|o23d2|Stretch summer at both ends
Garden visiting|o11d2|Borrow ideas from grand estates
Grafting trees|o11s2|Two varieties on one trunk
#nature
Birdwatching|o11d2|Learn ten birds, then a hundred
Bird feeding|o11d2|Breakfast with a view
Wildlife watching|o12d2|Dusk, silence and a thermos
Stargazing|o11d2|A blanket and a clear night
Astronomy with a telescope|o13d2|Saturn's rings, live
Meteor shower nights|o11d2|Mark August on the calendar
Aurora chasing|o23d2|North, winter and luck
Eclipse chasing|o13d2|Plan trips around the moon's shadow
Mushroom foraging|o21d2|Go with an expert first
Berry picking|o11d2|One in the bucket, two in the mouth
Wild plant foraging|o11d2|Nettles, garlic and elderflower
Rock hounding|o21d2|Hunt for crystals and minerals
Fossil hunting|o21d2|Find something older than people
Beachcombing|o11d2|Shells, driftwood and sea glass
Sea glass hunting|o11d1|Frosted colours after a storm
Tide pooling|o11d2|Small worlds at low tide
Butterfly watching|o11d2|Bring a net or a camera
Insect spotting|o11s2|Look closer at the lawn
Tree identification|o11d2|Know your walk by name
Wildflower identification|o11d2|Slow walks with a field guide
Cloud spotting|o11d2|Lie down and look up
Storm watching|o11d1|From somewhere safe and dry
Weather station keeping|b12s2|Your own daily climate record
Forest bathing|o11d2|Walk slowly, notice everything
Sunrise watching|o11d2|Set the alarm, bring a blanket
Sunset picnics|o11d2|Same sky, better sandwiches
Nature journaling|o11d2|Sketch and note what you see
Leaf collecting|o11d2|Best in October
Animal tracking|o21d2|Read footprints like a story
Citizen science|o11d3|Count species for real research
Waterfall hunting|o21d2|Follow the sound upstream
Bat watching|o11d2|Summer evenings with a detector
Whale watching|o13d2|Cold wind, huge reward
#adventure
Day hiking|o21d2|A trail, a sandwich, a view
Backpacking|o32d2|Carry your home for days
Long-distance trails|o32d2|Weeks on one path
Wild camping|o21d2|No reception, many stars
Car camping|o12d1|All the comfort, all the snacks
Glamping|o13d1|Camping with a real bed
Campervan trips|o13d2|Wake up somewhere new
Bushcraft|o21d2|Fire, shelter and knots
Campfire cooking|o11d2|Everything tastes better smoky
Hammock camping|o11d2|Two trees are enough
Indoor climbing|i32d2|One climbs, one holds the rope
Bouldering|b32d2|Short walls, soft mats, puzzles
Outdoor climbing|o33d2|Real rock, real weather
Via ferrata|o32d2|Cliff routes with cables
Mountaineering|o33g2|Summits, ropes and early starts
Canyoning|o33g2|Slide, jump and abseil down a gorge
Caving|o32g2|Dark, muddy and fascinating
Orienteering|o31d2|Race with a map and compass
Geocaching|o11d2|A worldwide treasure hunt
Letterboxing|o11d2|Clues, stamps and hidden boxes
Metal detecting|o12d2|Coins, buttons and history
Trail running|o31d2|Running, but interesting
Peak bagging|o31d2|Tick off every summit on a list
Night hiking|o21d2|Head torches and owls
Barefoot hiking|o21d2|Feel the path for once
Snorkel hiking|o22d2|Walk in, swim out
Zip lining|o23d1|A short scream downhill
Bungee jumping|o23d1|Once might be enough
Skydiving|o23d1|Jump out of a working plane
Paragliding|o33d2|Quiet flight off a hillside
Hang gliding|o33s2|Fly like a large bird
Hot air ballooning|o13d2|Drift over fields at dawn
Horse trekking|o22d2|Let someone else do the walking
Off-road driving|o13d1|Mud, ruts and low gears
Motorcycle touring|o23d2|Two wheels and winding roads
Survival courses|o32g2|Learn it before you need it
Treetop rope courses|o22d1|A playground for grown-ups
Slacklining|o21d2|Balance between two trees
#water
Swimming laps|i21s2|Good for everything, easy on joints
Open water swimming|o31d2|Lakes, sea and a bright buoy
Cold water dipping|o21d2|Two minutes, then a warm towel
Snorkelling|o22d2|Float above another world
Scuba diving|o33d2|You always dive with a buddy
Freediving|o32d2|One breath, calm mind
Surfing|o32d2|Fall off until you don't
Bodyboarding|o21d2|Waves without the learning curve
Windsurfing|o33s2|Sail and surf together
Kitesurfing|o33s2|Pulled along by the wind
Wing foiling|o33s2|Hover over the water
Paddleboarding|o22d2|Stand, kneel or just float
Kayaking|o22d2|Double kayaks test a relationship
Canoeing|o22d2|Quiet rivers, shared paddles
White-water rafting|o32g2|Everyone paddles, everyone's wet
Packrafting|o32d2|Hike in, float out
Sailing|o23d2|Learn the ropes, literally
Rowing|o32g2|In time with each other
Dragon boating|o32g2|Twenty paddlers and a drum
Fishing|o12d2|Mostly sitting, sometimes a fish
Fly fishing|o22s2|A graceful cast in a cold river
Ice fishing|o12d2|A hole, a stool and a flask
Magnet fishing|o11d1|Pull odd metal out of canals
Water polo|i32g2|Swimming plus wrestling plus a ball
Synchronised swimming|i31g2|Harder than it looks
Wakeboarding|o33s2|Snowboarding behind a boat
Diving from boards|i21s2|Twists, tucks and splashes
Aqua aerobics|i21g2|Gentle, silly and effective
Boat trips|o12d1|Let the river set the pace
Thermal baths|i12d1|Warm water, no phones
Model boating|o12s1|Regattas on the pond
Stone skipping|o11d1|Beat your record of seven
#winter
Downhill skiing|o33d2|Speed, views and mountain air
Snowboarding|o33d2|A rough first day, then bliss
Cross-country skiing|o32d2|Silent forests, full workout
Ski touring|o33d2|Earn every turn
Snowshoeing|o21d2|Winter hiking for everyone
Sledging|o11d1|Still brilliant as an adult
Ice skating|b22d2|Hold hands, stay upright
Figure skating|i32s2|Edges, spins and grace
Ice hockey|i33g2|Fast, loud and padded
Curling|i22g2|Chess with brooms
Snow sculpting|o21d2|Beyond the snowman
Igloo building|o31d2|Build it and have lunch inside
Ice climbing|o33d2|Axes in a frozen waterfall
Dog sledding|o23d2|Pulled by a very happy team
Winter swimming|o21d2|A hole in the ice and a sauna
Sauna|i11d1|Heat, quiet, repeat
Christmas market visits|o12d1|Lights, gingerbread and wool hats
Winter photography|o12d2|Low sun and blue shadows
Biathlon|o33s2|Ski hard, then shoot calmly
#sport
Football|o31g2|A ball and enough friends
Basketball|b31g2|Pick-up games or just hoops
Volleyball|i31g2|Keep it off the floor
Beach volleyball|o31g2|Two a side on sand
Tennis|o32d2|Singles against each other or doubles together
Table tennis|i21d2|Small table, easy fun
Badminton|i21d2|Easy to start, hard to stop
Squash|i32d2|Four walls and quick feet
Padel|b32g2|Doubles that anyone can enjoy
Pickleball|b22g2|Friendly and quickly addictive
Handball|i31g2|Fast and physical
Rugby|o31g2|Mud and teamwork
Touch rugby|o31g2|The running without the tackling
American football|o32g2|Flag version welcome
Baseball|o22g2|Long afternoons, sudden drama
Cricket|o22g2|A sport with a tea break
Field hockey|o32g2|Sticks, sprints and shin pads
Lacrosse|o32g2|Catch, cradle, throw
Ultimate frisbee|o31g2|Self-refereed and good-natured
Disc golf|o11d2|Golf with frisbees, mostly free
Golf|o23d2|A long walk with a small ball
Minigolf|b11d1|Windmills and lucky bounces
Bowling|i12d1|Rented shoes and strikes
Pétanque|o11d1|Toss, chat, repeat
Bocce|o11d1|Lawn bowls, Italian style
Croquet|o11d1|Hoops, mallets and an easy pace
Darts|i11d1|A board on the wall is enough
Billiards|i11d1|Angles, chalk and quiet
Archery|b22d2|Breathe, aim, release
Axe throwing|i12d1|Oddly calming
Fencing|i32d2|Fast, polite sword fights
Boxing|i32d2|Pads, footwork and fitness
Kickboxing|i32d2|Punches plus kicks
Judo|i32d2|Throw and be thrown
Karate|i32s2|Forms, focus and discipline
Taekwondo|i32s2|High, fast kicks
Aikido|i22d2|Redirect rather than resist
Brazilian jiu-jitsu|i32d2|Ground-based human chess
Krav maga|i32d2|Practical self-defence
Wrestling|i31d2|The oldest sport
Capoeira|b31g2|Fight, dance and music at once
Historical sword fighting|i32d2|Longswords from old manuals
Road cycling|o33d2|Far, fast and in a tidy line
Mountain biking|o33d2|Roots, berms and grins
Gravel cycling|o33d2|Where the tarmac ends
Casual bike rides|o12d2|To the lake and back
Bike touring|o32d2|Panniers and no schedule
BMX|o32s2|Tricks, ramps and scrapes
Skateboarding|o22d2|Never too old to learn an ollie
Longboarding|o22d2|Smooth cruising downhill
Roller skating|b22d2|Four wheels and a playlist
Inline skating|o22d2|Fly along the riverside
Go-karting|b13d1|Settle it on the track
Horse riding|o23d2|Partnership with a large animal
Triathlon|o33s2|Three sports, one long day
Watching live sport|b12d1|Scarves, chants and snacks
Fantasy leagues|i11g1|Manage a team from the sofa
Foosball|i11d1|No spinning allowed
#move
Running|o31d2|Shoes on, out the door
Couch to 5K|o21d2|Nine weeks from zero
Running races together|o31d2|Sign up so you can't back out
Parkrun|o21g2|A free, friendly 5K in the park
Evening walks|o11d2|Twenty minutes, no phones
Nordic walking|o21d2|Poles make it a workout
Strength training|i32d2|Spot each other
Calisthenics|b31d2|Your body is the gym
Kettlebells|i21d2|One weight, whole workout
CrossFit|i33g2|Hard, together
Home workouts|i21d2|A mat and a video
Yoga|i21d2|Stretch, breathe, wobble
Partner yoga|i21d2|Two bodies, one pose
Acro yoga|b31d2|Fly on someone's feet
Pilates|i22d2|Small moves, deep shake
Tai chi|b11d2|Slow, flowing and steady
Qigong|b11d2|Breath and gentle movement
Stretching and mobility|i11d2|Touch your toes by spring
Barre|i21g2|Ballet-inspired burn
Spinning classes|i32g2|Loud music, sweaty bikes
Jump rope|b21s2|Ten minutes is plenty
Hula hooping|b21d1|Harder and funnier than you recall
Trampolining|i22d1|Bounce until you laugh
Parkour|o31g2|The city as an obstacle course
Gymnastics for adults|i32g2|Finally learn the cartwheel
Obstacle races|o32g2|Mud, walls and matching shirts
Salsa dancing|i22d2|A dance floor in every city
Bachata|i21d2|Close, slow and simple to start
Tango|i22d2|A conversation without words
Ballroom dancing|i22d2|Waltz, foxtrot and posture
Swing dancing|i22d2|Lindy hop to live bands
Folk dancing|b21g2|Circles, steps and tradition
Line dancing|i21g2|No partner required
Square dancing|i21g2|Listen to the caller
Ballet for adults|i22s2|Start at any age
Contemporary dance|i22s2|Move how it feels
Hip-hop dance|i22g2|Choreography and attitude
Belly dancing|i21g2|Isolations and rhythm
Tap dancing|i22s2|Be your own drummer
Kitchen dancing|i11d1|One song while dinner cooks
Pole fitness|i32s2|Serious strength
Aerial silks|i32s2|Climb, wrap and drop
Zumba|i21g2|A party that counts as cardio
#calm
Meditation|i11d3|Ten minutes of quiet reflection
Breathwork|i11d2|Calm on demand
Journaling|i11s3|A page a day
Gratitude lists|i11d3|Three good things each night
Bullet journaling|i11s2|Plans, trackers and neat pens
Reading aloud to each other|i11d3|A chapter before bed
Picnics|o11d2|A blanket makes it an event
Slow breakfasts|i11d1|Long table, no rush
Napping|i11d1|A respectable pursuit
Massage exchange|i11d2|Twenty minutes each
Spa days|i13d1|Robes and cucumber water
Home spa evenings|i11d1|Candles, masks and warm towels
Aromatherapy|i11d1|Learn what scents do
Incense and scent|i11s1|Quiet evening rituals
Perfume blending|i12d1|Compose your own fragrance
Decluttering|i11d2|Oddly thrilling once you start
Interior decorating|i12d2|Move the sofa again
Feng shui|i11d1|Arrange a room with intent
Digital detox days|b11d3|Phones in a drawer
Vision boards|i11d2|Picture the next few years
Board of goals and check-ins|i11d3|A monthly date with your plans
Hygge evenings|i11d2|Blankets, soup and candles
Sleeping under the stars|o11d2|Skip the tent once
Prayer and devotion|i11d3|Quiet time with meaning
Sacred text study|i11d3|Read slowly and talk it over
Letter writing|i11d3|Real paper, real stamps
Pen pals|i11s3|A friend you've never met
Skincare rituals|i11d1|Ten calm minutes at the mirror
Hammock lounging|o11d1|Bring a book, forget the book
People watching|b11d1|Guess the story of each table
#music
Playing guitar|i12d2|Three chords, hundreds of songs
Playing piano|i12d2|Four hands on one keyboard
Playing ukulele|i11d2|Cheap, cheerful and quick
Playing violin|i12s2|Brave the first year
Playing cello|i13s2|Closest to a human voice
Playing drums|i22s2|Tell the neighbours
Hand percussion|b11g2|Cajón, djembe and bongos
Playing bass guitar|i12s2|Every band needs one
Playing flute|i12s2|Light, breathy and portable
Playing saxophone|i13s2|Warm, rich and expressive
Playing trumpet|i12s2|Bright and bold
Playing harmonica|b11s2|Fits in a pocket
Playing accordion|i13s2|A whole band in a box
Playing harp|i13s2|Big, beautiful and calming
Playing handpan|b13s2|Hard to sound bad
Playing banjo|i12s2|Bright, fast and folky
Tin whistle and recorder|i11d2|Better than school remembered
Kalimba|b11s2|A thumb piano for quiet nights
Singing lessons|i12d2|Everyone can improve
Choir singing|i11g3|One voice among many
Hymn singing|i11g3|Old tunes in full harmony
Karaoke|i11g1|Confidence over accuracy
Duets|i11d2|Two parts, one song
Barbershop and a cappella|i11g2|Chords without instruments
Songwriting|i11d3|Words from one, tune from the other
Music production|i12s2|A studio in a laptop
Synthesizers|i13s2|Knobs, cables and strange noises
DJing|i12d1|Blend one song into the next
Beatboxing|i11s1|Your mouth is the drum kit
Rapping|i11d2|Rhythm, rhyme and nerve
Going to concerts|b12d2|Choose uplifting music together
Classical concerts and opera|i12d2|Dress up, sit back
Jazz nights|i12d2|Small tables, long solos
Music festivals|o13g1|Tents, wristbands and sunburn
Vinyl collecting|i12d1|Dig through crates together
Making playlists|i11d1|Swap one each month
Album listening nights|i11d2|Start to finish, no skipping
Instrument building|i12s2|Start with a cigar box guitar
Music theory|i11s2|Why that chord made you cry
Conducting|i11s2|Lead with your hands
#stage
Photography|b12d2|See ordinary days better
Film photography|b12d2|36 frames, no preview
Darkroom printing|i12d2|Red light and slow magic
Street photography|o12d2|Catch the moment before it goes
Portrait photography|b12d2|Take turns being the model
Landscape photography|o12d2|Wait for the light
Macro photography|b12s2|A beetle, enormous
Night photography|o12d2|Long exposures and light trails
Astrophotography|o13s2|The Milky Way from a field
Drone flying|o13d1|Your street from above
Instant photography|b12d1|One print, no copies
Photo editing|i11s2|Finish what the camera started
Family photo albums|i11d3|Finally print them
Short film making|b12g2|A story in three minutes
Video editing|i11s2|Holiday clips into a real film
Stop-motion animation|i11d2|Move, click, repeat
2D animation|i11s2|Make drawings breathe
Vlogging|b12d1|Record your weeks
Podcasting|i12d2|You already talk this much
Acting classes|i12g2|Be someone else on Tuesdays
Amateur theatre|i11g2|Lines, lights and opening night
Improv comedy|i11g2|Say yes, then see
Stand-up comedy|i11s2|Five minutes, one microphone
Magic tricks|i11d1|Cards, coins and misdirection
Juggling|b11d2|Three balls, one weekend
Puppetry|i11d2|Give a sock a soul
Ventriloquism|i11s1|Keep your lips still
Clowning and circus skills|i21g2|Unicycles, stilts and red noses
Fire spinning|o22g2|Practise unlit for a long time
Cosplay|i12d1|Matching characters optional
Theatre going|i12d2|Interval ice cream included
Film club at home|i11d2|Take turns choosing
Going to the cinema|i12d1|Big screen, no pausing
Classic film marathons|i11d1|Work through a director
Documentary nights|i11d2|Learn something with popcorn
Series binge-watching|i11d1|No watching ahead
Anime watching|i11d1|Something for every mood
Film score listening|i11s1|The other half of the movie
Voice acting|i11s2|Characters from a cupboard studio
Storytelling nights|i11g3|True stories, told live
#words
Reading novels|i11d2|Side by side on the sofa
Book club for two|i11d2|Same book, different opinions
Joining a book club|i11g2|Finish it by Thursday
Audiobooks|b11d1|A shared story on long drives
Reading non-fiction|i11s2|One new subject a month
Reading poetry|i11d2|One poem is enough
Reading comics and manga|i11d1|Pictures count as reading
Reading the classics|i11d2|Find out why they lasted
Fantasy and sci-fi reading|i11d2|Maps in the front pages
Crime novels|i11d1|Race each other to the culprit
Biographies|i11s2|Other people's lives in detail
Library visits|i11d2|Free and full of surprises
Second-hand bookshops|i11d2|Leave with one more than planned
Creative writing|i11s2|Start with a bad first draft
Novel writing|i11s2|500 words a day
Short story writing|i11d2|Same prompt, two stories
Poetry writing|i11s2|Say it in fewer words
Haiku|b11d2|Five, seven, five
Blogging|i11s2|A corner of the web that's yours
Memoir writing|i11s3|Your life while you remember it
Screenwriting|i11d2|Dialogue is better with two
Fan fiction|i11s1|What happened after the ending
Songs and lyrics translation|i11d2|What does it really say?
Zine making|i11d2|Fold, staple, hand out
Spoken word|i11s2|Poems with a pulse
Writing children's stories|i11d3|One writes, one draws
Travel writing|b11s2|Notes from the road
Book reviewing|i11s2|Stars plus reasons
Word games|i11d1|Puns strongly encouraged
Typewriters|i12s1|Clack, ding, no delete key
Fountain pens and ink|i12s1|Everyday writing made lovely
#game
Board games|i12d1|From quick to all-evening
Cooperative board games|i12d1|Win together or lose together
Two-player board games|i11d1|Made for exactly this
Chess|i11d2|A lifelong rivalry
Go|i11d2|Simple rules, bottomless depth
Backgammon|i11d1|Luck and nerve
Draughts|i11d1|Everyone knows the rules
Mahjong|i11g1|Clicking tiles for four
Dominoes|i11d1|Good on any café table
Scrabble|i11d1|Two-letter words win games
Card games|i11d1|A deck goes anywhere
Bridge|i11g2|You two against another pair
Rummy|i11d1|Easy to play while talking
Solitaire variants|i11s1|Hundreds beyond the famous one
Trading card games|i12d1|Build a deck, find a rival
Tabletop role-playing|i11g1|Dice, dragons and in-jokes
Wargaming|i13d1|Armies on the dining table
Murder mystery nights|i12g1|One guest did it
Escape rooms|i12d1|Sixty minutes of teamwork
Escape games at home|i11d1|A locked box and a timer
Jigsaw puzzles|i11d1|Edges first, obviously
Crosswords|i11d1|One pen, two brains
Sudoku|i11s1|Numbers, no maths
Logic puzzles|i11d1|Who owns the zebra?
Speedcubing|i11s1|Under a minute is possible
Mechanical puzzles|i12s1|Boxes that refuse to open
Pub quizzes|i11g1|You know more than you think
Trivia games|i11d1|Learn something from every answer
Couch co-op video games|i12d1|One screen, two controllers
Online multiplayer games|i12g1|Headsets and heroics
Cosy video games|i12d1|Farms, fishing and friendly villagers
Strategy video games|i12s1|Just one more turn
Story-driven video games|i12d1|One plays, one advises
Racing games|i12d1|Loser makes tea
Retro gaming|i12d1|Blow on the cartridge
Virtual reality games|i23d1|Clear the coffee table
Pinball and arcades|i12d1|A pocket full of coins
Mobile game duels|b11d1|Rivalry in the supermarket queue
Speedrunning|i11s1|Finish it faster
Tabletop game design|i11d2|Invent it, then playtest
Scavenger hunts|o11d1|Write clues for each other
Laser tag|i22g1|Teams, darkness and drama
Paintball|o23g1|It stings a bit
Lawn games|o11d1|Giant Jenga, quoits and mölkky
Marble runs|i11d1|Build, drop, rebuild
#tech
Programming|i11s2|Make the computer do it
Web design|i11d2|Build a site for your cat
App making|i12d2|Solve one annoying thing
Game development|i11d2|One codes, one draws
Electronics|i12s2|Blink an LED, then keep going
Arduino projects|i12d2|Gadgets that sense and move
Raspberry Pi projects|i12s2|A tiny computer for odd jobs
Robotics|i13d2|Things that roll and grab
Smart home tinkering|i13s1|Lights that know you're home
Home server building|i12s2|Your own little cloud
PC building|i13d1|Expensive LEGO
Mechanical keyboards|i12s1|The hunt for the perfect click
Soldering kits|i11d2|Follow the diagram, breathe out
Radio amateur|i12s2|Talk across the world by antenna
Retro computing|i12s2|Restore a beige machine
Cybersecurity challenges|i11s2|Capture the flag puzzles
Data visualisation|i11s2|Draw what numbers mean
AI experiments|i11d2|See what it can and can't do
Generative art|i11s2|Code that paints
RC cars|o13d1|Race in an empty car park
RC planes|o13s1|Learn to land first
FPV drone racing|o13s1|Fly through the goggles
Model rockets|o12d2|Three, two, one
Microscopy|i12d2|Pond water is full of monsters
Kitchen chemistry|i11d2|Safe experiments, big reactions
Physics demonstrations|i11d2|Pendulums, magnets and mess
Maths puzzles|i11d2|Beautiful problems for a napkin
Amateur geology|o11d2|Read the landscape
Map making|b11s2|Real places or invented ones
OpenStreetMap editing|b11d2|Put your village on the map
Wikipedia editing|i11s3|Fix one page a day
Car restoration|i23d2|A garage project for years
Motorbike maintenance|i22s2|Greasy hands, clear head
Bicycle repair|b12d2|Keep both bikes rolling
Fixing broken things|i11d2|Try before you throw away
Inventing gadgets|i12d2|Solve problems nobody else has
#collect
Coin collecting|i12s1|History in your palm
Stamp collecting|i11s1|The world in tiny pictures
Antique hunting|b12d2|Dust, bargains and stories
Flea markets|o11d1|Set a tiny budget, compare finds
Vintage clothes hunting|i12d1|Dress each other
Book collecting|i12s2|First editions and odd ones
Postcard collecting|b11d1|Send one from every trip
Trading card collecting|i12s1|Binders and rare finds
Action figure collecting|i13s1|Never too grown-up
Fridge magnet collecting|b11d1|One per place, no exceptions
Mineral collecting|b12d1|Shelves of sparkle
Shell collecting|o11d1|Summer in a jar
Watch collecting|i13s1|Little machines for the wrist
Sneaker collecting|i13s1|Too nice to wear
Perfume collecting|i13s1|A scent for every season
Teapot collecting|i12d1|Practical, technically
Snow globe collecting|i12d1|Shake and remember
Vintage toy collecting|i12d1|The ones you wanted at eight
Old map collecting|i12s2|Where the borders used to be
Poster collecting|i12d1|Fill the hallway
Autograph collecting|b12s1|Proof you met them
Genealogy|i12d3|Trace both family trees
Local history|b11d2|Who lived here before?
Museum visits|i12d2|Pick one favourite per room
Art gallery visits|i12d2|Which one would you take home?
Castle and ruin visits|o12d2|Climb every tower
Historical re-enactment|o22g2|Full kit, full weekend
Archaeology digs|o21g2|Volunteer with a trowel
Old photograph restoration|i11s3|Bring back faded faces
Oral history recording|i11d3|Interview your grandparents
Time capsules|b11d3|Open in ten years
#learn
Learning a language together|i11d3|Practise over dinner
Language exchange meetups|i11g2|Trade your words for theirs
Sign language|i11d3|Talk across a noisy room
Latin or ancient Greek|i11s2|Read words two thousand years old
Learning each other's language|i11d3|Teach the words you grew up with
Online courses|i11d2|Study buddies again
Public lectures|i11d2|An evening of someone's life's work
Philosophy discussions|i11d3|Big questions, long walks
Psychology reading|i11d2|Understand each other better
History deep dives|i11d2|Pick a century
Economics and investing|i11d2|Plan the future with charts
Budgeting as a game|i11d1|Beat last month
Debating|i11g2|Argue the side you dislike
Public speaking|i11g2|Less scary every time
Memory training|i11s2|Learn whole chapters by heart
Speed reading|i11s2|More books, same evenings
Shorthand writing|i11s2|A secret-looking script
Knot tying|b11d2|Bowline, then show off
Lock picking|i11d1|Only locks you own
First aid training|i12d3|Useful, together
Morse code|i11d2|Tap messages under the table
Code breaking|i11d2|Ciphers for each other
Touch typing|i11s2|A small daily superpower
Mental arithmetic|i11d2|Race to the total
Astronomy theory|i11d2|What's actually up there
Architecture appreciation|o11d2|Walk with your head up
Art history|i11d2|Know why it's famous
Wine-free sommelier skills|i11d2|Taste water, tea and juice properly
Car driving skills|o13d2|Track days and skid pans
Learning to fly|o23s2|Lessons in a tiny plane
Boat licence|o12d2|Then rent one all summer
Etiquette and hosting|i11d2|Set a beautiful table
Self-tailoring and style|i12d1|Neat clothes that truly fit
Hairdressing at home|i11d2|Requires real trust
Make-up artistry|i12d1|Everyday or dramatic
Nail art|i11d1|Tiny canvases
#travel
City breaks|b13d1|48 hours somewhere new
Road trips|o12d2|Playlist, snacks, no motorway
Train journeys|b12d2|Watch countries slide past
Night trains|b12d2|Fall asleep here, wake up there
Interrailing|b12d2|One pass, many borders
Backpacker travel|o22d2|Small bag, big loop
Budget travel hacking|i11d1|The thrill of a cheap fare
Travel planning|i11d2|Half the joy, none of the queues
Staycations|b11d1|Be a tourist at home
Walking tours|o11d2|Follow a local with an umbrella
Random bus rides|b11d1|Ride to the last stop
Exploring by dice roll|o11d1|Even goes left, odd goes right
Visiting every district|o11d2|Tick off your own city
National park visits|o22d2|Collect them all
Island hopping|o23d2|Ferries and sandals
Lighthouse visits|o11d1|Always a good walk
Abandoned place photography|o21d2|With permission, and care
Pilgrimage routes|o21d3|Walk with a purpose
House swapping|b12d2|Live someone else's week
Cruise trips|b13d1|Unpack once
Desert trips|o23d2|Silence and huge skies
Volunteering abroad|b22d3|Go and be useful
Hot spring trips|o12d1|Soak with a view
Theme parks|o13d1|Front row or not at all
Zoo and aquarium visits|b12d1|Everyone picks a favourite
Bridge and tower climbing|o22d1|The view is the prize
Village hopping|o11d2|A new village each time
Farm stays|o12d2|Wake up with the goats
Pretend holiday evenings|i11d1|One country, food, film and music
Travel journals|b11d2|Tickets, sketches and notes
Plane spotting|o11s1|Learn tails and engines
Train spotting|o11s1|Numbers, timetables and flasks
#animal
Dog walking|o21d2|Yours or a neighbour's
Dog training|b21d2|Mostly training yourselves
Dog agility|o22d2|Tunnels, jumps and pure joy
Cat care|i12d2|You are staff
Fostering pets|i22d3|A home in between
Animal shelter volunteering|b21d3|Walks, brushes and cuddles
Aquarium keeping|i13d2|An underwater garden at home
Aquascaping|i13s2|Landscapes under water
Reptile keeping|i12s2|Quiet, warm-loving companions
Bird keeping|i12d2|A chatty household
Beekeeping|o23d2|Honey, and healthy respect
Chicken keeping|o22d2|Breakfast from the garden
Goat keeping|o23d2|Chaos with hooves
Rabbit keeping|b12d2|Soft, clever and stubborn
Ant keeping|i11s2|A civilisation in a tank
Snail keeping|i11s1|Very low drama
Butterfly raising|b11d2|Release day is the best day
Horse care|o23d2|Muck, brushes and trust
Pigeon racing|o22s1|They always come home
Falconry experience|o13d1|A hawk on your glove
Hedgehog rescue|o11d3|Water, shelter and patience
Pet photography|b12d1|Bribes are allowed
Pet portraits|i11d2|Paint the cat like royalty
Pet sitting|b11d2|All the fun, home by Sunday
#people
Volunteering at a food bank|i21d3|A few hours that matter
Litter picking|o11d3|Leave the path better
Tree planting|o21g3|Shade for someone later
Community choir or band|i11g3|No audition needed
Repair café helping|i11d3|Fix things for strangers
Mentoring|i11s3|Pass on what you know
Tutoring|i11s3|Explain it until it clicks
Visiting older neighbours|i11d3|Cake, company and stories
Church or community group|i11g3|A weekly place to belong
Charity runs|o31g3|Sore legs, good cause
Fundraising|b11g3|Bake sales and big ideas
Hosting game nights|i11g2|You bring snacks, I'll explain rules
Hosting dinner parties|i12g3|Five guests, one good pot
Potluck dinners|i11g2|Everyone brings a dish
Party planning|i12d1|Themes, lists and balloons
Double dates|b12g2|Find another pair you like
Speed friending|i11g1|Meet ten people in an hour
Local festivals|o12d1|Whatever your town celebrates
Neighbourhood projects|o21g3|Benches, planters and paint
Scouting and youth groups|o21g3|Badges, knots and campfires
Coaching a team|o21g3|Oranges at half-time
Blood donation together|i11d3|Biscuits afterwards
Making care packages|i11d3|Small boxes of kindness
Random acts of kindness|b11d3|Do one and don't mention it
Gift making|i11d3|Start in October
Holiday decorating|b12d1|The more lights the better
Family game days|b11g3|All ages, loose rules
Playing with kids|b21g3|Build the fort properly
Toy making for children|i11d3|Wooden, sewn or cardboard
Local politics|i11g3|Turn up and speak
Museum or heritage guiding|b11g2|Tell visitors the good bits
Language café hosting|i11g3|Biscuits and beginners
`;

// Add new hobbies here, at the end, as:  category|Name|code|hint
const LATER = `
food|Vegetarian cooking|i11d2|A new meat-free dish every week
food|Seitan and gluten steaks|i11d2|Knead, simmer and slice
food|Tofu and tempeh making|i11d2|From dry soybeans to dinner
food|Vegetable grilling|o11d2|Peppers, courgettes and corn over coals
food|Vegetable sushi|i11d2|Avocado, cucumber and carrot rolls
food|Bean burgers and patties|i11d2|Find your house recipe
food|Nut butters and plant spreads|i11d2|Almond, cashew and sunflower
food|Wholegrain baking|i11d2|Hearty loaves with seeds
food|Carob sweets|i11d1|Fudge and truffles without cocoa
food|Sprouting|i11d2|Fresh greens from a jar
food|Soup of the week|i11d2|One big pot, shared with neighbours
food|Healthy cooking workshops|i11g3|Teach others simple, wholesome food
drink|Plant milk making|i11d2|Oat, almond and soy
drink|Grain and chicory drinks|i11d1|Roasted flavour, no caffeine
drink|Infused waters|i11d1|Cucumber, berries and mint
drink|Fresh juice pressing|b12d2|Apples and grapes, straight from the press
nature|Lessons from nature|o11d3|Look for what creation can teach
calm|Bible reading together|i11d3|A chapter each, then talk about it
calm|Memorising scripture|i11d3|One verse a week, out loud
calm|Family worship|i11d3|A song, a reading and a prayer
calm|Prayer journal|i11d3|Write requests, then look back
calm|Bible marking|i11d3|Colours and chains of verses
music|Singing in parts at home|i11d3|Find your harmony line
music|Playing hymns|i11d3|One plays, one sings
music|Singing in care homes|i11g3|Old songs, bright faces
words|Missionary biographies|i11d3|Read true stories of courage
words|Devotional writing|i11s3|Short thoughts to encourage others
game|Bible quizzes|i11d2|Ask each other, look up the answers
learn|Bible history and maps|i11d2|Trace the journeys place by place
learn|Biblical Hebrew and Greek|i11d2|Read a verse in its own words
learn|Studying prophecy|i11d3|Compare passage with passage
learn|Natural remedies|b11d2|Water, herbs, rest and fresh air
learn|Healthy living course|i11d2|Change one habit a month together
people|Cooking for someone who is ill|i11d3|Soup and a short visit
people|Visiting the sick|i11d3|Time, a listening ear, a prayer
people|Sharing books and leaflets|b11d3|A friendly word at the door
people|Hosting a Bible study|i11g3|An open table and open questions
people|Helping new parents|i11d3|A meal, a wash, an hour of sleep
`;

// Hobbies no longer offered. The list is vegetarian, alcohol-free and caffeine-free,
// and favours calm, useful and shared things over competition and spectacle. They
// stay in the list above because links count positions; delete a name here to bring
// it back (then raise DEAL in core.js, because rounds will deal differently).
const RETIRED = new Set([
  // Meat, fish, alcohol, caffeine, cheese and sharp condiments
  "Grilling", "Smoking food", "Sushi rolling", "Chocolate making", "Cheese making", "Spice blending", "Hot sauce making", "Speciality coffee", "Latte art", "Coffee roasting", "Loose-leaf tea", "Japanese tea ceremony", "Gongfu tea brewing", "Kombucha brewing", "Cocktail mixing", "Wine tasting", "Beer brewing", "Cider making", "Mead making", "Hot chocolate tasting", "Cheese tasting", "Café hopping", "Wine-free sommelier skills", "Fishing", "Fly fishing", "Ice fishing", "Falconry experience",
  // Competitive sport and games, combat and war
  "Water polo", "Synchronised swimming", "Dragon boating", "Ice hockey", "Curling", "Biathlon", "Football", "Basketball", "Volleyball", "Beach volleyball", "Tennis", "Squash", "Padel", "Pickleball", "Handball", "Rugby", "Touch rugby", "American football", "Baseball", "Cricket", "Field hockey", "Lacrosse", "Ultimate frisbee", "Golf", "Bowling", "Darts", "Billiards", "Axe throwing", "Fencing", "Boxing", "Kickboxing", "Judo", "Karate", "Taekwondo", "Aikido", "Brazilian jiu-jitsu", "Krav maga", "Wrestling", "Capoeira", "Historical sword fighting", "Go-karting", "Triathlon", "Watching live sport", "Fantasy leagues", "Foosball", "Parkrun", "Board games", "Two-player board games", "Chess", "Go", "Backgammon", "Draughts", "Mahjong", "Dominoes", "Card games", "Bridge", "Rummy", "Solitaire variants", "Trading card games", "Tabletop role-playing", "Wargaming", "Murder mystery nights", "Pub quizzes", "Couch co-op video games", "Online multiplayer games", "Cosy video games", "Strategy video games", "Story-driven video games", "Racing games", "Retro gaming", "Virtual reality games", "Pinball and arcades", "Mobile game duels", "Speedrunning", "Laser tag", "Paintball", "Game development", "FPV drone racing", "Trading card collecting", "Historical re-enactment", "Pigeon racing", "Local politics", "Exploring by dice roll",
  // Dance, stage, film, club music and fiction
  "Barre", "Salsa dancing", "Bachata", "Tango", "Ballroom dancing", "Swing dancing", "Folk dancing", "Line dancing", "Square dancing", "Ballet for adults", "Contemporary dance", "Hip-hop dance", "Belly dancing", "Tap dancing", "Kitchen dancing", "Pole fitness", "Aerial silks", "Zumba", "Karaoke", "DJing", "Beatboxing", "Rapping", "Jazz nights", "Music festivals", "Acting classes", "Amateur theatre", "Improv comedy", "Stand-up comedy", "Magic tricks", "Ventriloquism", "Clowning and circus skills", "Fire spinning", "Cosplay", "Theatre going", "Film club at home", "Going to the cinema", "Classic film marathons", "Series binge-watching", "Anime watching", "Film score listening", "Voice acting", "Costume making", "Prop making", "Reading novels", "Reading comics and manga", "Manga drawing", "Fantasy and sci-fi reading", "Crime novels", "Novel writing", "Short story writing", "Screenwriting", "Fan fiction", "Theme parks", "Action figure collecting",
  // Ornament and luxury
  "Friendship bracelets", "Jewellery making", "Silversmithing", "Make-up artistry", "Nail art", "Perfume blending", "Perfume collecting", "Watch collecting", "Sneaker collecting",
  // Practices with another spiritual background
  "Mandala drawing", "Yoga", "Partner yoga", "Acro yoga", "Tai chi", "Qigong", "Feng shui", "Incense and scent", "Vision boards", "Pilgrimage routes", "Christmas market visits", "Holiday decorating", "Local festivals",
  // Unsuitable for a general list
  "Life drawing",
]);

export const HOBBIES = []; // everything, by position
let cat = '';
const add = (c, [name, code, hint]) => HOBBIES.push({
  id: HOBBIES.length, cat: c, name, hint,
  place: code[0], effort: +code[1], cost: +code[2], company: code[3], meaning: +code[4],
});
for (const line of RAW.trim().split('\n')) {
  if (line[0] === '#') cat = line.slice(1);
  else add(cat, line.split('|'));
}
for (const line of LATER.trim().split('\n').filter(Boolean)) {
  const [c, ...rest] = line.split('|');
  add(c, rest);
}

export const LIST = HOBBIES.filter(h => !RETIRED.has(h.name)); // what the app offers
export const RETIRED_NAMES = RETIRED;
