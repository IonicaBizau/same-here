// The hobby list.
//
// Line format:  Name|code|short hint
// Code, 4 characters:
//   1  where   i = indoors, o = outdoors, b = either
//   2  effort  1 = calm, 2 = some effort, 3 = strenuous
//   3  cost    1 = free or cheap, 2 = some spending, 3 = expensive
//   4  company s = mostly solo, d = good for two, g = best in a group
//
// IMPORTANT: share links store answers by position in this list. Never reorder
// or delete lines. Add new hobbies only to LATER at the very bottom.

export const CATEGORIES = {
  art: 'Drawing and art',
  craft: 'Yarn, fabric and paper',
  make: 'Building and making',
  food: 'Cooking and baking',
  drink: 'Drinks and tasting',
  garden: 'Plants and gardening',
  nature: 'Nature and wildlife',
  adventure: 'Outdoor adventure',
  water: 'On the water',
  winter: 'Snow and ice',
  sport: 'Sports',
  move: 'Fitness and dance',
  calm: 'Slow living',
  music: 'Music',
  stage: 'Stage, film and photo',
  words: 'Reading and writing',
  game: 'Games and puzzles',
  tech: 'Tech and science',
  collect: 'Collecting and history',
  learn: 'Learning new skills',
  travel: 'Travel and exploring',
  animal: 'Animals',
  people: 'People and community',
};

const RAW = `
#art
Pencil drawing|i11s|Sketch whatever is in front of you
Urban sketching|o11d|Draw streets and cafés on location
Watercolour painting|b11d|Loose washes, happy accidents
Oil painting|i12s|Slow, rich colour on canvas
Acrylic painting|i11d|Fast-drying and forgiving
Gouache painting|i11s|Flat, bold, poster-like colour
Life drawing|i11g|Draw a posed model from life
Portrait drawing|i11d|Learn to catch a likeness
Charcoal drawing|i11s|Smudgy, dramatic light and dark
Pastel drawing|i11s|Soft colour straight from the stick
Calligraphy|i11s|Beautiful letters with pen and ink
Hand lettering|i11s|Draw words as pictures
Chinese ink painting|i11s|Few strokes, lots of meaning
Digital illustration|i12s|Paint on a tablet
Pixel art|i11s|Tiny pictures, one square at a time
Comic making|i11s|Tell a story in panels
Manga drawing|i11s|Characters, speed lines and drama
Botanical illustration|b11s|Plants drawn in fine detail
Mural painting|o22g|Paint a whole wall
Spray paint art|o22d|Stencils and colour on legal walls
Linocut printing|i11d|Carve a block, print it many times
Screen printing|i12d|Put your own designs on shirts
Monotype printing|i11d|One-off prints from an inked plate
Etching|i12s|Lines bitten into a metal plate
Collage|i11d|Cut, layer and glue
Mixed media art|i11s|Paint, paper, thread, anything
Mandala drawing|i11s|Repeating patterns, very soothing
Colouring books|i11d|Relax without a blank page
Paint by numbers|i11d|A finished painting, guaranteed
Diamond painting|i11d|Pictures made of tiny gems
Rock painting|b11d|Decorate stones and hide them outside
Marbling|i11d|Float ink on water, lift it onto paper
Sidewalk chalk art|o11d|Big, bright and gone with the rain
Zentangle|i11s|Structured doodling, tile by tile
Glass painting|i11d|Colour on jars and windows
Caricature drawing|i11d|Exaggerate your friends
#craft
Knitting|i11d|Scarves first, then sweaters
Crochet|i11d|One hook, endless shapes
Amigurumi|i11s|Crocheted little creatures
Embroidery|i11d|Draw with thread
Cross-stitch|i11d|Pictures made of tiny crosses
Needlepoint|i11s|Stitched canvas, strong patterns
Sewing clothes|i12s|Make things that truly fit you
Quilting|i12d|Patchwork you can sleep under
Weaving|i12s|Cloth and wall hangings on a loom
Macramé|i11d|Knots that become plant hangers
Needle felting|i11s|Sculpt wool with a barbed needle
Wet felting|i21d|Soap, water and wool
Tie-dye|b11d|Twist, dip and unfold a surprise
Natural dyeing|b12d|Colour cloth with plants
Batik|i11d|Wax and dye patterns
Shibori|i11d|Japanese folded indigo dyeing
Visible mending|i11s|Repairs worth showing off
Upcycling clothes|i11d|New life for old jeans
Spinning yarn|i12s|From fleece to thread
Rug tufting|i12d|Punch your own rug
Punch needle|i11d|Loopy, textured pictures
Beading|i11d|Patterns in tiny glass beads
Friendship bracelets|i11d|Knotted gifts for each other
Lace making|i11s|Patient, delicate threadwork
Origami|i11d|One sheet, no scissors
Paper cutting|i11s|Lacy pictures from a single sheet
Quilling|i11s|Curled paper strips as art
Papermaking|i21d|Turn scraps into new sheets
Bookbinding|i11d|Sew your own notebooks
Scrapbooking|i11d|Memories, photos and tape
Junk journaling|i11d|Books made of beautiful scraps
Card making|i11d|Handmade cards for every birthday
Papier-mâché|i11d|Messy bowls, masks and lamps
Stamp carving|i11s|Tiny prints from an eraser
Hat making|i12s|Shape felt and straw
Costume making|i12d|Outfits for fairs and conventions
Doll making|i11s|Characters in cloth
Basket weaving|i11d|Willow, reed or paper
#make
Woodworking|i23d|Furniture and boxes from raw boards
Wood carving|b11d|A knife, a block and patience
Spoon carving|b11d|Carve your own kitchen spoons
Wood turning|i23s|Bowls shaped on a lathe
Wood burning|i11s|Draw on wood with heat
Pottery wheel|i22d|Centre the clay, then breathe
Hand-built ceramics|i12d|Pinch pots, slabs and coils
Kintsugi|i12d|Mend broken pottery with gold
Polymer clay|i11d|Tiny charms baked at home
Sculpture|i12s|Think in three dimensions
Blacksmithing|i33d|Hot steel and a hammer
Knife making|i23s|Grind and handle your own blade
Welding|i23s|Join metal, build anything
Jewellery making|i12d|Rings, wire and stones
Silversmithing|i13s|Saw, solder and polish silver
Leatherwork|i12d|Wallets and belts that last decades
Glassblowing|i23d|Molten glass at the end of a pipe
Stained glass|i12d|Cut, foil and solder coloured panes
Mosaic|i12d|Pictures from broken tiles
Candle making|i11d|Wax, wicks and scent
Soap making|i11d|Bars in every colour and scent
Home cosmetics|i11d|Balms, scrubs and bath bombs
Resin casting|i12d|Clear shapes with things inside
Furniture restoration|i22d|Rescue a tired old chair
Upholstery|i22s|New cover, new life
Scale model building|i12s|Planes, ships and tiny tanks
Miniature painting|i12s|Very small, very detailed
Dollhouses and miniatures|i12d|Whole rooms on a shelf
Model railways|i13d|Build a tiny world with trains
Ship in a bottle|i11s|The classic patience test
LEGO building|i12d|Sets or your own inventions
3D printing|i12s|Design it, print it, use it
Laser cutting|i13s|Precise shapes in wood and acrylic
DIY home projects|i22d|Shelves, paint and pride
Tiny house design|i11d|Plan life in 20 square metres
Terrazzo casting|i12d|Speckled trays and coasters
Concrete crafts|i11d|Planters and lamps in cement
Clock making|i13s|Gears, springs and ticking
Watch repair|i12s|Tiny screws, big satisfaction
Kite making|b11d|Build it, then fly it
Prop making|i12s|Film and game replicas
Birdhouse building|b11d|A weekend build with tenants
#food
Baking bread|i11d|Flour, water, salt, time
Sourdough|i11d|Raise a starter together
Cake decorating|i12d|Piping, layers and sugar flowers
Cookie baking|i11d|Low effort, high reward
Pastry making|i12d|Croissants from scratch
Chocolate making|i12d|Temper, fill and snap
Candy making|i11d|Caramels, brittle and marshmallows
Homemade pasta|i11d|Roll it, cut it, eat it tonight
Pizza making|b12d|Chase the perfect crust
Grilling|o12g|Fire, smoke and friends
Smoking food|o12s|Low, slow and worth the wait
Dutch oven cooking|o11d|One heavy pot over coals
Sushi rolling|i12d|Easier in pairs
Dumpling folding|i11g|Fold a hundred, freeze half
Ramen from scratch|i12d|A weekend broth project
Curry from scratch|i11d|Toast and grind your own spices
Vegan cooking|i11d|Plants as the main event
Cooking a new country weekly|i12d|Travel by dinner plate
Family recipe archiving|i11d|Save grandma's cooking on paper
Wok cooking|i21d|Fast, hot and loud
Cheese making|i12d|Start with ricotta
Yoghurt making|i11s|Milk, warmth and one spoonful
Fermenting vegetables|i11d|Kimchi, sauerkraut and pickles
Canning and preserves|i11d|Jars of summer for January
Jam making|i11d|Sticky, sweet and giftable
Ice cream making|i12d|Invent your own flavours
Food photography|i12d|Make dinner look its best
Bento box making|i11s|Lunch as a tiny artwork
Gingerbread houses|i11d|Architecture you can eat
Supper club hosting|i22g|Cook for a full table
Restaurant hunting|b12d|Try every place in town
Street food hunting|o12d|Follow the longest queue
Cooking classes|i12d|Learn a cuisine side by side
Blind taste tests|i11d|Is the pricey one really better?
Spice blending|i11d|Your own house mixes
Raw and living food|i11d|Dehydrators, sprouts and salads
Hot sauce making|i11d|Chillies, vinegar and courage
#drink
Speciality coffee|i12d|Pour-overs, beans and scales
Latte art|i12d|Hearts first, swans later
Coffee roasting|i12s|From green bean to first crack
Loose-leaf tea|i11d|A whole world in small cups
Japanese tea ceremony|i11d|Hospitality as an art form
Gongfu tea brewing|i11d|Many short steeps, one pot
Kombucha brewing|i11d|Fizzy tea you grow yourself
Mocktail mixing|i11d|Clever drinks without alcohol
Cocktail mixing|i12d|Shake, stir and garnish
Wine tasting|b12d|Learn what you actually like
Beer brewing|i12d|A batch every few weeks
Cider making|b12d|Press apples in autumn
Mead making|i12s|Honey, water, patience
Herbal infusions|b11d|Blend teas from the garden
Smoothies and juicing|i11d|Colourful breakfast experiments
Homemade lemonades|i11d|Syrups, citrus and bubbles
Hot chocolate tasting|i11d|Serious cocoa for cold evenings
Olive oil tasting|i12d|Peppery, grassy, buttery
Cheese tasting|i12d|Build a board around a theme
Honey tasting|i11d|Every meadow tastes different
Café hopping|b12d|A new corner table each week
Homemade kefir|i11s|Tangy, easy and alive
#garden
Vegetable gardening|o21d|Grow your own dinner
Herb gardening|b11d|Basil within arm's reach
Flower gardening|o21d|Something blooming all season
Rose growing|o22s|Fussy, fragrant and worth it
Houseplants|i11d|Turn a room into a jungle
Bonsai|b12s|A tree on a timescale of decades
Terrariums|i11d|A tiny forest in a jar
Succulents and cacti|i11d|Hard to kill, easy to love
Orchid growing|i12s|Learn the reblooming trick
Carnivorous plants|i12s|Plants that bite back
Balcony gardening|o11d|Tomatoes five floors up
Community gardening|o21g|Share a plot and the harvest
Hydroponics|i12s|Lettuce without soil
Microgreens|i11d|Seed to salad in ten days
Mushroom growing|i11d|Oyster mushrooms from a kit
Composting|o11d|Scraps into black gold
Permaculture|o22d|Design a garden that runs itself
Fruit tree growing|o22d|Plant now, thank yourself later
Berry growing|o11d|Raspberries straight from the bush
Flower arranging|i12d|Shape, colour and stems
Ikebana|i11d|Japanese arranging, less is more
Flower pressing|b11d|Flat, dried and framed
Dried flower wreaths|i11d|Door decor for each season
Kokedama|i11d|Plants in hanging moss balls
Seed saving|o11s|Keep favourites for next year
Topiary|o22s|Hedges with personality
Zen garden|b11d|Rake sand, clear the head
Wildflower meadow|o11d|Less mowing, more bees
Garden pond building|o22d|Frogs will find it
Greenhouse growing|o23d|Stretch summer at both ends
Garden visiting|o11d|Borrow ideas from grand estates
Grafting trees|o11s|Two varieties on one trunk
#nature
Birdwatching|o11d|Learn ten birds, then a hundred
Bird feeding|o11d|Breakfast with a view
Wildlife watching|o12d|Dusk, silence and a thermos
Stargazing|o11d|A blanket and a clear night
Astronomy with a telescope|o13d|Saturn's rings, live
Meteor shower nights|o11d|Mark August on the calendar
Aurora chasing|o23d|North, winter and luck
Eclipse chasing|o13d|Plan trips around the moon's shadow
Mushroom foraging|o21d|Go with an expert first
Berry picking|o11d|One in the bucket, two in the mouth
Wild plant foraging|o11d|Nettles, garlic and elderflower
Rock hounding|o21d|Hunt for crystals and minerals
Fossil hunting|o21d|Find something older than people
Beachcombing|o11d|Shells, driftwood and sea glass
Sea glass hunting|o11d|Frosted colours after a storm
Tide pooling|o11d|Small worlds at low tide
Butterfly watching|o11d|Bring a net or a camera
Insect spotting|o11s|Look closer at the lawn
Tree identification|o11d|Know your walk by name
Wildflower identification|o11d|Slow walks with a field guide
Cloud spotting|o11d|Lie down and look up
Storm watching|o11d|From somewhere safe and dry
Weather station keeping|b12s|Your own daily climate record
Forest bathing|o11d|Walk slowly, notice everything
Sunrise watching|o11d|Set the alarm, bring coffee
Sunset picnics|o11d|Same sky, better sandwiches
Nature journaling|o11d|Sketch and note what you see
Leaf collecting|o11d|Best in October
Animal tracking|o21d|Read footprints like a story
Citizen science|o11d|Count species for real research
Waterfall hunting|o21d|Follow the sound upstream
Bat watching|o11d|Summer evenings with a detector
Whale watching|o13d|Cold wind, huge reward
#adventure
Day hiking|o21d|A trail, a sandwich, a view
Backpacking|o32d|Carry your home for days
Long-distance trails|o32d|Weeks on one path
Wild camping|o21d|No reception, many stars
Car camping|o12d|All the comfort, all the snacks
Glamping|o13d|Camping with a real bed
Campervan trips|o13d|Wake up somewhere new
Bushcraft|o21d|Fire, shelter and knots
Campfire cooking|o11d|Everything tastes better smoky
Hammock camping|o11d|Two trees are enough
Indoor climbing|i32d|One climbs, one holds the rope
Bouldering|b32d|Short walls, soft mats, puzzles
Outdoor climbing|o33d|Real rock, real weather
Via ferrata|o32d|Cliff routes with cables
Mountaineering|o33g|Summits, ropes and early starts
Canyoning|o33g|Slide, jump and abseil down a gorge
Caving|o32g|Dark, muddy and fascinating
Orienteering|o31d|Race with a map and compass
Geocaching|o11d|A worldwide treasure hunt
Letterboxing|o11d|Clues, stamps and hidden boxes
Metal detecting|o12d|Coins, buttons and history
Trail running|o31d|Running, but interesting
Peak bagging|o31d|Tick off every summit on a list
Night hiking|o21d|Head torches and owls
Barefoot hiking|o21d|Feel the path for once
Snorkel hiking|o22d|Walk in, swim out
Zip lining|o23d|A short scream downhill
Bungee jumping|o23d|Once might be enough
Skydiving|o23d|Jump out of a working plane
Paragliding|o33d|Quiet flight off a hillside
Hang gliding|o33s|Fly like a large bird
Hot air ballooning|o13d|Drift over fields at dawn
Horse trekking|o22d|Let someone else do the walking
Off-road driving|o13d|Mud, ruts and low gears
Motorcycle touring|o23d|Two wheels and winding roads
Survival courses|o32g|Learn it before you need it
Treetop rope courses|o22d|A playground for grown-ups
Slacklining|o21d|Balance between two trees
#water
Swimming laps|i21s|Good for everything, easy on joints
Open water swimming|o31d|Lakes, sea and a bright buoy
Cold water dipping|o21d|Two minutes, then tea
Snorkelling|o22d|Float above another world
Scuba diving|o33d|You always dive with a buddy
Freediving|o32d|One breath, calm mind
Surfing|o32d|Fall off until you don't
Bodyboarding|o21d|Waves without the learning curve
Windsurfing|o33s|Sail and surf together
Kitesurfing|o33s|Pulled along by the wind
Wing foiling|o33s|Hover over the water
Paddleboarding|o22d|Stand, kneel or just float
Kayaking|o22d|Double kayaks test a relationship
Canoeing|o22d|Quiet rivers, shared paddles
White-water rafting|o32g|Everyone paddles, everyone's wet
Packrafting|o32d|Hike in, float out
Sailing|o23d|Learn the ropes, literally
Rowing|o32g|In time with each other
Dragon boating|o32g|Twenty paddlers and a drum
Fishing|o12d|Mostly sitting, sometimes a fish
Fly fishing|o22s|A graceful cast in a cold river
Ice fishing|o12d|A hole, a stool and a flask
Magnet fishing|o11d|Pull odd metal out of canals
Water polo|i32g|Swimming plus wrestling plus a ball
Synchronised swimming|i31g|Harder than it looks
Wakeboarding|o33s|Snowboarding behind a boat
Diving from boards|i21s|Twists, tucks and splashes
Aqua aerobics|i21g|Gentle, silly and effective
Boat trips|o12d|Let the river set the pace
Thermal baths|i12d|Warm water, no phones
Model boating|o12s|Regattas on the pond
Stone skipping|o11d|Beat your record of seven
#winter
Downhill skiing|o33d|Speed, views and hot chocolate
Snowboarding|o33d|A rough first day, then bliss
Cross-country skiing|o32d|Silent forests, full workout
Ski touring|o33d|Earn every turn
Snowshoeing|o21d|Winter hiking for everyone
Sledging|o11d|Still brilliant as an adult
Ice skating|b22d|Hold hands, stay upright
Figure skating|i32s|Edges, spins and grace
Ice hockey|i33g|Fast, loud and padded
Curling|i22g|Chess with brooms
Snow sculpting|o21d|Beyond the snowman
Igloo building|o31d|Build it and have lunch inside
Ice climbing|o33d|Axes in a frozen waterfall
Dog sledding|o23d|Pulled by a very happy team
Winter swimming|o21d|A hole in the ice and a sauna
Sauna|i11d|Heat, quiet, repeat
Christmas market visits|o12d|Lights, gingerbread and wool hats
Winter photography|o12d|Low sun and blue shadows
Biathlon|o33s|Ski hard, then shoot calmly
#sport
Football|o31g|A ball and enough friends
Basketball|b31g|Pick-up games or just hoops
Volleyball|i31g|Keep it off the floor
Beach volleyball|o31g|Two a side on sand
Tennis|o32d|Singles against each other or doubles together
Table tennis|i21d|Small table, big rivalry
Badminton|i21d|Easy to start, hard to stop
Squash|i32d|Four walls and quick feet
Padel|b32g|Doubles that anyone can enjoy
Pickleball|b22g|Friendly and quickly addictive
Handball|i31g|Fast and physical
Rugby|o31g|Mud and teamwork
Touch rugby|o31g|The running without the tackling
American football|o32g|Flag version welcome
Baseball|o22g|Long afternoons, sudden drama
Cricket|o22g|A sport with a tea break
Field hockey|o32g|Sticks, sprints and shin pads
Lacrosse|o32g|Catch, cradle, throw
Ultimate frisbee|o31g|Self-refereed and good-natured
Disc golf|o11d|Golf with frisbees, mostly free
Golf|o23d|A long walk with a small ball
Minigolf|b11d|Windmills and grudges
Bowling|i12d|Rented shoes and strikes
Pétanque|o11d|Toss, chat, repeat
Bocce|o11d|Lawn bowls, Italian style
Croquet|o11d|Politely ruthless
Darts|i11d|A board on the wall is enough
Billiards|i11d|Angles, chalk and quiet
Archery|b22d|Breathe, aim, release
Axe throwing|i12d|Oddly calming
Fencing|i32d|Fast, polite sword fights
Boxing|i32d|Pads, footwork and fitness
Kickboxing|i32d|Punches plus kicks
Judo|i32d|Throw and be thrown
Karate|i32s|Forms, focus and discipline
Taekwondo|i32s|High, fast kicks
Aikido|i22d|Redirect rather than resist
Brazilian jiu-jitsu|i32d|Ground-based human chess
Krav maga|i32d|Practical self-defence
Wrestling|i31d|The oldest sport
Capoeira|b31g|Fight, dance and music at once
Historical sword fighting|i32d|Longswords from old manuals
Road cycling|o33d|Far, fast and in a tidy line
Mountain biking|o33d|Roots, berms and grins
Gravel cycling|o33d|Where the tarmac ends
Casual bike rides|o12d|To the lake and back
Bike touring|o32d|Panniers and no schedule
BMX|o32s|Tricks, ramps and scrapes
Skateboarding|o22d|Never too old to learn an ollie
Longboarding|o22d|Smooth cruising downhill
Roller skating|b22d|Four wheels and a playlist
Inline skating|o22d|Fly along the riverside
Go-karting|b13d|Settle it on the track
Horse riding|o23d|Partnership with a large animal
Triathlon|o33s|Three sports, one long day
Watching live sport|b12d|Scarves, chants and snacks
Fantasy leagues|i11g|Manage a team from the sofa
Foosball|i11d|No spinning allowed
#move
Running|o31d|Shoes on, out the door
Couch to 5K|o21d|Nine weeks from zero
Running races together|o31d|Sign up so you can't back out
Parkrun|o21g|A free, friendly 5K in the park
Evening walks|o11d|Twenty minutes, no phones
Nordic walking|o21d|Poles make it a workout
Strength training|i32d|Spot each other
Calisthenics|b31d|Your body is the gym
Kettlebells|i21d|One weight, whole workout
CrossFit|i33g|Hard, together
Home workouts|i21d|A mat and a video
Yoga|i21d|Stretch, breathe, wobble
Partner yoga|i21d|Two bodies, one pose
Acro yoga|b31d|Fly on someone's feet
Pilates|i22d|Small moves, deep shake
Tai chi|b11d|Slow, flowing and steady
Qigong|b11d|Breath and gentle movement
Stretching and mobility|i11d|Touch your toes by spring
Barre|i21g|Ballet-inspired burn
Spinning classes|i32g|Loud music, sweaty bikes
Jump rope|b21s|Ten minutes is plenty
Hula hooping|b21d|Harder and funnier than you recall
Trampolining|i22d|Bounce until you laugh
Parkour|o31g|The city as an obstacle course
Gymnastics for adults|i32g|Finally learn the cartwheel
Obstacle races|o32g|Mud, walls and matching shirts
Salsa dancing|i22d|A dance floor in every city
Bachata|i21d|Close, slow and simple to start
Tango|i22d|A conversation without words
Ballroom dancing|i22d|Waltz, foxtrot and posture
Swing dancing|i22d|Lindy hop to live bands
Folk dancing|b21g|Circles, steps and tradition
Line dancing|i21g|No partner required
Square dancing|i21g|Listen to the caller
Ballet for adults|i22s|Start at any age
Contemporary dance|i22s|Move how it feels
Hip-hop dance|i22g|Choreography and attitude
Belly dancing|i21g|Isolations and rhythm
Tap dancing|i22s|Be your own drummer
Kitchen dancing|i11d|One song while dinner cooks
Pole fitness|i32s|Serious strength
Aerial silks|i32s|Climb, wrap and drop
Zumba|i21g|A party that counts as cardio
#calm
Meditation|i11d|Sit still for ten minutes
Breathwork|i11d|Calm on demand
Journaling|i11s|A page a day
Gratitude lists|i11d|Three good things each night
Bullet journaling|i11s|Plans, trackers and neat pens
Reading aloud to each other|i11d|A chapter before bed
Picnics|o11d|A blanket makes it an event
Slow breakfasts|i11d|Long table, no rush
Napping|i11d|A respectable pursuit
Massage exchange|i11d|Twenty minutes each
Spa days|i13d|Robes and cucumber water
Home spa evenings|i11d|Candles, masks and warm towels
Aromatherapy|i11d|Learn what scents do
Incense and scent|i11s|Quiet evening rituals
Perfume blending|i12d|Compose your own fragrance
Decluttering|i11d|Oddly thrilling once you start
Interior decorating|i12d|Move the sofa again
Feng shui|i11d|Arrange a room with intent
Digital detox days|b11d|Phones in a drawer
Vision boards|i11d|Picture the next few years
Board of goals and check-ins|i11d|A monthly date with your plans
Hygge evenings|i11d|Blankets, soup and candles
Sleeping under the stars|o11d|Skip the tent once
Prayer and devotion|i11d|Quiet time with meaning
Sacred text study|i11d|Read slowly and talk it over
Letter writing|i11d|Real paper, real stamps
Pen pals|i11s|A friend you've never met
Skincare rituals|i11d|Ten calm minutes at the mirror
Hammock lounging|o11d|Bring a book, forget the book
People watching|b11d|Guess the story of each table
#music
Playing guitar|i12d|Three chords, hundreds of songs
Playing piano|i12d|Four hands on one keyboard
Playing ukulele|i11d|Cheap, cheerful and quick
Playing violin|i12s|Brave the first year
Playing cello|i13s|Closest to a human voice
Playing drums|i22s|Tell the neighbours
Hand percussion|b11g|Cajón, djembe and bongos
Playing bass guitar|i12s|Every band needs one
Playing flute|i12s|Light, breathy and portable
Playing saxophone|i13s|Instant late-night mood
Playing trumpet|i12s|Bright and bold
Playing harmonica|b11s|Fits in a pocket
Playing accordion|i13s|A whole band in a box
Playing harp|i13s|Big, beautiful and calming
Playing handpan|b13s|Hard to sound bad
Playing banjo|i12s|Bright, fast and folky
Tin whistle and recorder|i11d|Better than school remembered
Kalimba|b11s|A thumb piano for quiet nights
Singing lessons|i12d|Everyone can improve
Choir singing|i11g|One voice among many
Hymn singing|i11g|Old tunes in full harmony
Karaoke|i11g|Confidence over accuracy
Duets|i11d|Two parts, one song
Barbershop and a cappella|i11g|Chords without instruments
Songwriting|i11d|Words from one, tune from the other
Music production|i12s|A studio in a laptop
Synthesizers|i13s|Knobs, cables and strange noises
DJing|i12d|Blend one song into the next
Beatboxing|i11s|Your mouth is the drum kit
Rapping|i11d|Rhythm, rhyme and nerve
Going to concerts|b12d|Pick a band each, take turns
Classical concerts and opera|i12d|Dress up, sit back
Jazz nights|i12d|Small tables, long solos
Music festivals|o13g|Tents, wristbands and sunburn
Vinyl collecting|i12d|Dig through crates together
Making playlists|i11d|Swap one each month
Album listening nights|i11d|Start to finish, no skipping
Instrument building|i12s|Start with a cigar box guitar
Music theory|i11s|Why that chord made you cry
Conducting|i11s|Lead with your hands
#stage
Photography|b12d|See ordinary days better
Film photography|b12d|36 frames, no preview
Darkroom printing|i12d|Red light and slow magic
Street photography|o12d|Catch the moment before it goes
Portrait photography|b12d|Take turns being the model
Landscape photography|o12d|Wait for the light
Macro photography|b12s|A beetle, enormous
Night photography|o12d|Long exposures and light trails
Astrophotography|o13s|The Milky Way from a field
Drone flying|o13d|Your street from above
Instant photography|b12d|One print, no copies
Photo editing|i11s|Finish what the camera started
Family photo albums|i11d|Finally print them
Short film making|b12g|A story in three minutes
Video editing|i11s|Holiday clips into a real film
Stop-motion animation|i11d|Move, click, repeat
2D animation|i11s|Make drawings breathe
Vlogging|b12d|Record your weeks
Podcasting|i12d|You already talk this much
Acting classes|i12g|Be someone else on Tuesdays
Amateur theatre|i11g|Lines, lights and opening night
Improv comedy|i11g|Say yes, then see
Stand-up comedy|i11s|Five minutes, one microphone
Magic tricks|i11d|Cards, coins and misdirection
Juggling|b11d|Three balls, one weekend
Puppetry|i11d|Give a sock a soul
Ventriloquism|i11s|Keep your lips still
Clowning and circus skills|i21g|Unicycles, stilts and red noses
Fire spinning|o22g|Practise unlit for a long time
Cosplay|i12d|Matching characters optional
Theatre going|i12d|Interval ice cream included
Film club at home|i11d|Take turns choosing
Going to the cinema|i12d|Big screen, no pausing
Classic film marathons|i11d|Work through a director
Documentary nights|i11d|Learn something with popcorn
Series binge-watching|i11d|No watching ahead
Anime watching|i11d|Something for every mood
Film score listening|i11s|The other half of the movie
Voice acting|i11s|Characters from a cupboard studio
Storytelling nights|i11g|True stories, told live
#words
Reading novels|i11d|Side by side on the sofa
Book club for two|i11d|Same book, different opinions
Joining a book club|i11g|Finish it by Thursday
Audiobooks|b11d|A shared story on long drives
Reading non-fiction|i11s|One new subject a month
Reading poetry|i11d|One poem is enough
Reading comics and manga|i11d|Pictures count as reading
Reading the classics|i11d|Find out why they lasted
Fantasy and sci-fi reading|i11d|Maps in the front pages
Crime novels|i11d|Race each other to the culprit
Biographies|i11s|Other people's lives in detail
Library visits|i11d|Free and full of surprises
Second-hand bookshops|i11d|Leave with one more than planned
Creative writing|i11s|Start with a bad first draft
Novel writing|i11s|500 words a day
Short story writing|i11d|Same prompt, two stories
Poetry writing|i11s|Say it in fewer words
Haiku|b11d|Five, seven, five
Blogging|i11s|A corner of the web that's yours
Memoir writing|i11s|Your life while you remember it
Screenwriting|i11d|Dialogue is better with two
Fan fiction|i11s|What happened after the ending
Songs and lyrics translation|i11d|What does it really say?
Zine making|i11d|Fold, staple, hand out
Spoken word|i11s|Poems with a pulse
Writing children's stories|i11d|One writes, one draws
Travel writing|b11s|Notes from the road
Book reviewing|i11s|Stars plus reasons
Word games|i11d|Puns strongly encouraged
Typewriters|i12s|Clack, ding, no delete key
Fountain pens and ink|i12s|Everyday writing made lovely
#game
Board games|i12d|From quick to all-evening
Cooperative board games|i12d|Win together or lose together
Two-player board games|i11d|Made for exactly this
Chess|i11d|A lifelong rivalry
Go|i11d|Simple rules, bottomless depth
Backgammon|i11d|Luck and nerve
Draughts|i11d|Everyone knows the rules
Mahjong|i11g|Clicking tiles for four
Dominoes|i11d|Good on any café table
Scrabble|i11d|Two-letter words win games
Card games|i11d|A deck goes anywhere
Bridge|i11g|You two against another pair
Rummy|i11d|Easy to play while talking
Solitaire variants|i11s|Hundreds beyond the famous one
Trading card games|i12d|Build a deck, find a rival
Tabletop role-playing|i11g|Dice, dragons and in-jokes
Wargaming|i13d|Armies on the dining table
Murder mystery nights|i12g|One guest did it
Escape rooms|i12d|Sixty minutes of teamwork
Escape games at home|i11d|A locked box and a timer
Jigsaw puzzles|i11d|Edges first, obviously
Crosswords|i11d|One pen, two brains
Sudoku|i11s|Numbers, no maths
Logic puzzles|i11d|Who owns the zebra?
Speedcubing|i11s|Under a minute is possible
Mechanical puzzles|i12s|Boxes that refuse to open
Pub quizzes|i11g|You know more than you think
Trivia games|i11d|Settle who's smarter
Couch co-op video games|i12d|One screen, two controllers
Online multiplayer games|i12g|Headsets and heroics
Cosy video games|i12d|Farms, fishing and friendly villagers
Strategy video games|i12s|Just one more turn
Story-driven video games|i12d|One plays, one advises
Racing games|i12d|Loser makes tea
Retro gaming|i12d|Blow on the cartridge
Virtual reality games|i23d|Clear the coffee table
Pinball and arcades|i12d|A pocket full of coins
Mobile game duels|b11d|Rivalry in the supermarket queue
Speedrunning|i11s|Finish it faster
Tabletop game design|i11d|Invent it, then playtest
Scavenger hunts|o11d|Write clues for each other
Laser tag|i22g|Teams, darkness and drama
Paintball|o23g|It stings a bit
Lawn games|o11d|Giant Jenga, quoits and mölkky
Marble runs|i11d|Build, drop, rebuild
#tech
Programming|i11s|Make the computer do it
Web design|i11d|Build a site for your cat
App making|i12d|Solve one annoying thing
Game development|i11d|One codes, one draws
Electronics|i12s|Blink an LED, then keep going
Arduino projects|i12d|Gadgets that sense and move
Raspberry Pi projects|i12s|A tiny computer for odd jobs
Robotics|i13d|Things that roll and grab
Smart home tinkering|i13s|Lights that know you're home
Home server building|i12s|Your own little cloud
PC building|i13d|Expensive LEGO
Mechanical keyboards|i12s|The hunt for the perfect click
Soldering kits|i11d|Follow the diagram, breathe out
Radio amateur|i12s|Talk across the world by antenna
Retro computing|i12s|Restore a beige machine
Cybersecurity challenges|i11s|Capture the flag puzzles
Data visualisation|i11s|Draw what numbers mean
AI experiments|i11d|See what it can and can't do
Generative art|i11s|Code that paints
RC cars|o13d|Race in an empty car park
RC planes|o13s|Learn to land first
FPV drone racing|o13s|Fly through the goggles
Model rockets|o12d|Three, two, one
Microscopy|i12d|Pond water is full of monsters
Kitchen chemistry|i11d|Safe experiments, big reactions
Physics demonstrations|i11d|Pendulums, magnets and mess
Maths puzzles|i11d|Beautiful problems for a napkin
Amateur geology|o11d|Read the landscape
Map making|b11s|Real places or invented ones
OpenStreetMap editing|b11d|Put your village on the map
Wikipedia editing|i11s|Fix one page a day
Car restoration|i23d|A garage project for years
Motorbike maintenance|i22s|Greasy hands, clear head
Bicycle repair|b12d|Keep both bikes rolling
Fixing broken things|i11d|Try before you throw away
Inventing gadgets|i12d|Solve problems nobody else has
#collect
Coin collecting|i12s|History in your palm
Stamp collecting|i11s|The world in tiny pictures
Antique hunting|b12d|Dust, bargains and stories
Flea markets|o11d|Set a tiny budget, compare finds
Vintage clothes hunting|i12d|Dress each other
Book collecting|i12s|First editions and odd ones
Postcard collecting|b11d|Send one from every trip
Trading card collecting|i12s|Binders and rare finds
Action figure collecting|i13s|Never too grown-up
Fridge magnet collecting|b11d|One per place, no exceptions
Mineral collecting|b12d|Shelves of sparkle
Shell collecting|o11d|Summer in a jar
Watch collecting|i13s|Little machines for the wrist
Sneaker collecting|i13s|Too nice to wear
Perfume collecting|i13s|A scent for every season
Teapot collecting|i12d|Practical, technically
Snow globe collecting|i12d|Shake and remember
Vintage toy collecting|i12d|The ones you wanted at eight
Old map collecting|i12s|Where the borders used to be
Poster collecting|i12d|Fill the hallway
Autograph collecting|b12s|Proof you met them
Genealogy|i12d|Trace both family trees
Local history|b11d|Who lived here before?
Museum visits|i12d|Pick one favourite per room
Art gallery visits|i12d|Which one would you take home?
Castle and ruin visits|o12d|Climb every tower
Historical re-enactment|o22g|Full kit, full weekend
Archaeology digs|o21g|Volunteer with a trowel
Old photograph restoration|i11s|Bring back faded faces
Oral history recording|i11d|Interview your grandparents
Time capsules|b11d|Open in ten years
#learn
Learning a language together|i11d|Practise over dinner
Language exchange meetups|i11g|Trade your words for theirs
Sign language|i11d|Talk across a noisy room
Latin or ancient Greek|i11s|Read words two thousand years old
Learning each other's language|i11d|Teach the words you grew up with
Online courses|i11d|Study buddies again
Public lectures|i11d|An evening of someone's life's work
Philosophy discussions|i11d|Big questions, long walks
Psychology reading|i11d|Understand each other better
History deep dives|i11d|Pick a century
Economics and investing|i11d|Plan the future with charts
Budgeting as a game|i11d|Beat last month
Debating|i11g|Argue the side you dislike
Public speaking|i11g|Less scary every time
Memory training|i11s|Memorise a deck of cards
Speed reading|i11s|More books, same evenings
Shorthand writing|i11s|A secret-looking script
Knot tying|b11d|Bowline, then show off
Lock picking|i11d|Only locks you own
First aid training|i12d|Useful, together
Morse code|i11d|Tap messages under the table
Code breaking|i11d|Ciphers for each other
Touch typing|i11s|A small daily superpower
Mental arithmetic|i11d|Race to the total
Astronomy theory|i11d|What's actually up there
Architecture appreciation|o11d|Walk with your head up
Art history|i11d|Know why it's famous
Wine-free sommelier skills|i11d|Taste water, tea and juice properly
Car driving skills|o13d|Track days and skid pans
Learning to fly|o23s|Lessons in a tiny plane
Boat licence|o12d|Then rent one all summer
Etiquette and hosting|i11d|Set a beautiful table
Self-tailoring and style|i12d|Dress like you mean it
Hairdressing at home|i11d|Requires real trust
Make-up artistry|i12d|Everyday or dramatic
Nail art|i11d|Tiny canvases
#travel
City breaks|b13d|48 hours somewhere new
Road trips|o12d|Playlist, snacks, no motorway
Train journeys|b12d|Watch countries slide past
Night trains|b12d|Fall asleep here, wake up there
Interrailing|b12d|One pass, many borders
Backpacker travel|o22d|Small bag, big loop
Budget travel hacking|i11d|The thrill of a cheap fare
Travel planning|i11d|Half the joy, none of the queues
Staycations|b11d|Be a tourist at home
Walking tours|o11d|Follow a local with an umbrella
Random bus rides|b11d|Ride to the last stop
Exploring by dice roll|o11d|Even goes left, odd goes right
Visiting every district|o11d|Tick off your own city
National park visits|o22d|Collect them all
Island hopping|o23d|Ferries and sandals
Lighthouse visits|o11d|Always a good walk
Abandoned place photography|o21d|With permission, and care
Pilgrimage routes|o21d|Walk with a purpose
House swapping|b12d|Live someone else's week
Cruise trips|b13d|Unpack once
Desert trips|o23d|Silence and huge skies
Volunteering abroad|b22d|Go and be useful
Hot spring trips|o12d|Soak with a view
Theme parks|o13d|Front row or not at all
Zoo and aquarium visits|b12d|Everyone picks a favourite
Bridge and tower climbing|o22d|The view is the prize
Village hopping|o11d|One café in each
Farm stays|o12d|Wake up with the goats
Pretend holiday evenings|i11d|One country, food, film and music
Travel journals|b11d|Tickets, sketches and notes
Plane spotting|o11s|Learn tails and engines
Train spotting|o11s|Numbers, timetables and flasks
#animal
Dog walking|o21d|Yours or a neighbour's
Dog training|b21d|Mostly training yourselves
Dog agility|o22d|Tunnels, jumps and pure joy
Cat care|i12d|You are staff
Fostering pets|i22d|A home in between
Animal shelter volunteering|b21d|Walks, brushes and cuddles
Aquarium keeping|i13d|An underwater garden at home
Aquascaping|i13s|Landscapes under water
Reptile keeping|i12s|Quiet, warm-loving companions
Bird keeping|i12d|A chatty household
Beekeeping|o23d|Honey, and healthy respect
Chicken keeping|o22d|Breakfast from the garden
Goat keeping|o23d|Chaos with hooves
Rabbit keeping|b12d|Soft, clever and stubborn
Ant keeping|i11s|A civilisation in a tank
Snail keeping|i11s|Very low drama
Butterfly raising|b11d|Release day is the best day
Horse care|o23d|Muck, brushes and trust
Pigeon racing|o22s|They always come home
Falconry experience|o13d|A hawk on your glove
Hedgehog rescue|o11d|Water, shelter and patience
Pet photography|b12d|Bribes are allowed
Pet portraits|i11d|Paint the cat like royalty
Pet sitting|b11d|All the fun, home by Sunday
#people
Volunteering at a food bank|i21d|A few hours that matter
Litter picking|o11d|Leave the path better
Tree planting|o21g|Shade for someone later
Community choir or band|i11g|No audition needed
Repair café helping|i11d|Fix things for strangers
Mentoring|i11s|Pass on what you know
Tutoring|i11s|Explain it until it clicks
Visiting older neighbours|i11d|Tea, cake and stories
Church or community group|i11g|A weekly place to belong
Charity runs|o31g|Sore legs, good cause
Fundraising|b11g|Bake sales and big ideas
Hosting game nights|i11g|You bring snacks, I'll explain rules
Hosting dinner parties|i12g|Five guests, one good pot
Potluck dinners|i11g|Everyone brings a dish
Party planning|i12d|Themes, lists and balloons
Double dates|b12g|Find another pair you like
Speed friending|i11g|Meet ten people in an hour
Local festivals|o12d|Whatever your town celebrates
Neighbourhood projects|o21g|Benches, planters and paint
Scouting and youth groups|o21g|Badges, knots and campfires
Coaching a team|o21g|Oranges at half-time
Blood donation together|i11d|Biscuits afterwards
Making care packages|i11d|Small boxes of kindness
Random acts of kindness|b11d|Do one and don't mention it
Gift making|i11d|Start in October
Holiday decorating|b12d|The more lights the better
Family game days|b11g|All ages, loose rules
Playing with kids|b21g|Build the fort properly
Toy making for children|i11d|Wooden, sewn or cardboard
Local politics|i11g|Turn up and speak
Museum or heritage guiding|b11g|Tell visitors the good bits
Language café hosting|i11g|Coffee and beginners
`;

// Add new hobbies here, at the end, as:  category|Name|code|hint
const LATER = `
`;

export const HOBBIES = [];
let cat = '';
const add = (c, [name, code, hint]) => HOBBIES.push({
  id: HOBBIES.length, cat: c, name, hint,
  place: code[0], effort: +code[1], cost: +code[2], company: code[3],
});
for (const line of RAW.trim().split('\n')) {
  if (line[0] === '#') cat = line.slice(1);
  else add(cat, line.split('|'));
}
for (const line of LATER.trim().split('\n').filter(Boolean)) {
  const [c, ...rest] = line.split('|');
  add(c, rest);
}
