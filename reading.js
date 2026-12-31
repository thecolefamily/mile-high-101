/* Articles for reading more. topic = where it's listed, qs = the questions it goes with.
   Titles are descriptive, and `from` names the publisher (with a year when the page gives one). */
const CE = 'https://coloradoencyclopedia.org/article/', NPS = 'https://www.nps.gov/';
const READING = [
 // mountains
 { id:'rockies', topic:'mountains', title:'How the Rocky Mountains formed', from:'Colorado Encyclopedia', url:CE+'rocky-mountains', about:'From ancient seas to the peaks you see today.', qs:['m9','m10','m11'] },
 { id:'14ers', topic:'mountains', title:'New measurements of Colorado’s fourteeners', from:'Denver Gazette, 2024', url:'https://www.denvergazette.com/2024/04/18/theres-a-new-shortest-14er-data-shows-iconic-colorado-peaks-not-as-tall-as-once-thought/', about:'GPS surveys found many peaks are a few feet shorter than the old maps say.', qs:['m1','m2','h6'] },
 { id:'bluesky', topic:'mountains', title:'Mount Evans becomes Mount Blue Sky', from:'U.S. Department of the Interior, 2023', url:'https://www.doi.gov/pressreleases/board-geographic-names-completes-renaming-mount-evans', about:'The official announcement of the new name.', qs:['m3'] },
 { id:'parks', topic:'mountains', title:'National park sites in Colorado', from:'National Park Service', url:NPS+'state/co/list.htm?program=parks', about:'Every site in the state, from the Great Sand Dunes to Amache, with a link to each.', qs:['m4','m5','t8','d4'] },
 { id:'romo', topic:'mountains', title:'Rocky Mountain National Park by the numbers', from:'National Park Service', url:NPS+'romo/learn/management/statistics.htm', about:'Elevations, animals, trails and Trail Ridge Road.', qs:['m6','m7','h12'] },
 // high country
 { id:'tundra', topic:'high', title:'The alpine tundra', from:'National Park Service', url:NPS+'romo/learn/nature/alpine_tundra_ecosystem.htm', about:'What lives above the trees, and how it survives.', qs:['h1','h2'] },
 { id:'camphale', topic:'high', title:'Building Camp Hale', from:'History Colorado', url:'https://www.historycolorado.org/node/57145', about:'The workers who built a mountain army base at record speed.', qs:['h7'] },
 { id:'camphale2', topic:'high', title:'How Camp Hale’s soldiers changed skiing', from:'KUNC, 2026', url:'https://www.kunc.org/podcast/inthenoco/2026-08-07/how-soldiers-from-colorados-camp-hale-transformed-outdoor-recreation-from-gear-innovations-to-ski-resorts', about:'What the 10th Mountain Division did after the war. There’s audio too.', qs:['h7'] },
 // weather
 { id:'climate', topic:'weather', title:'Colorado’s climate, explained', from:'Colorado Climate Center, CSU', url:'https://climate.colostate.edu/climate_long.html', about:'Why the mountains and plains get such different weather.', qs:['w5','w7','w9','w10'] },
 { id:'chinook', topic:'weather', title:'Chinook winds', from:'Colorado Public Radio', url:'https://www.cpr.org/show-episode/chinook-winds/', about:'A two-minute read or listen on the “snow eater” winds.', qs:['w4'] },
 { id:'windy', topic:'weather', title:'Why some places are always so windy', from:'CPR News, 2023', url:'https://www.cpr.org/2023/03/10/colorado-windy-places/', about:'A listener’s question about Colorado wind, answered.', qs:['w4'] },
 { id:'nws2025', topic:'weather', title:'Denver’s weather in 2025', from:'National Weather Service, 2026', url:'https://www.weather.gov/media/bou/Annual_Weather_Summary_2025.pdf', about:'A year of rain, snow and temperatures compared with normal (PDF).', qs:['w2','w8'] },
 // wildlife & fossils
 { id:'dinoridge', topic:'dinos', title:'Dinosaur Ridge', from:'Colorado Encyclopedia', url:CE+'dinosaur-ridge', about:'The 1877 discoveries that started a dinosaur rush.', qs:['d1','d2','d5'] },
 { id:'fossils', topic:'dinos', title:'Colorado’s fossils', from:'Colorado Geological Survey', url:'https://coloradogeologicalsurvey.org/geology/colorado/fossils/', about:'What’s been found across the state, and where to see it.', qs:['d5'] },
 { id:'parkinglot', topic:'dinos', title:'The dinosaur under the parking lot', from:'Denver Museum of Nature & Science, 2025', url:'https://dmns.org/science/research/parking-lot-dinosaur/', about:'The museum’s own account of its lucky find.', qs:['d3'] },
 { id:'wolves', topic:'dinos', title:'Living with wolves', from:'Colorado Parks and Wildlife', url:'https://cpw.state.co.us/living-wolves', about:'The state’s wolf program, and what to do if you see one.', qs:['d7'] },
 { id:'moose', topic:'dinos', title:'Living with moose', from:'Colorado Parks and Wildlife', url:'https://cpw.state.co.us/living-moose', about:'How to watch moose safely, especially with a dog.', qs:['d10'] },
 { id:'bison', topic:'dinos', title:'Denver’s bison herds', from:'City and County of Denver', url:'https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Parks-Recreation/Mountain-Parks/Bison-Conservation', about:'Where the herds live and how some have returned to tribal lands.', qs:['d8'] },
 { id:'wildlife', topic:'dinos', title:'Where to see elk, pikas and bighorn sheep', from:'National Park Service', url:NPS+'romo/planyourvisit/wildlife_view.htm', about:'The best places and times in Rocky Mountain National Park.', qs:['d6','d9','s5'] },
 // early Colorado
 { id:'statehood', topic:'early', title:'Seventeen years to statehood', from:'History Colorado, 2026', url:'https://www.historycolorado.org/story/2026/07/28/seventeen-years-statehood', about:'How Colorado became a state, and what it cost Native nations.', qs:['e1','e2','s2'] },
 { id:'mesaverde', topic:'early', title:'The people of Mesa Verde', from:'National Park Service', url:NPS+'articles/mesaverde.htm', about:'Seven centuries of life on the mesas and in the cliffs.', qs:['e3'] },
 { id:'goldrush', topic:'early', title:'The Colorado Gold Rush', from:'Colorado Encyclopedia', url:CE+'colorado-gold-rush', about:'The 1858–59 rush that created Denver.', qs:['e4'] },
 { id:'larimer', topic:'early', title:'William Larimer, who founded Denver', from:'Colorado Encyclopedia', url:CE+'william-larimer-jr', about:'Claim jumping, threats, and a city named to flatter a governor.', qs:['e5','e6'] },
 { id:'sandcreek', topic:'early', title:'The Sand Creek Massacre', from:'National Park Service', url:NPS+'places/sand-creek-massacre-national-historic-site.htm', about:'What happened in 1864, and how the site is remembered. It includes graphic details.', qs:['e7'] },
 { id:'oldest', topic:'early', title:'Where is the oldest town in Colorado?', from:'History Colorado, 2019', url:'https://www.historycolorado.org/story/do-you-know-place/2019/10/15/where-oldest-town-colorado', about:'San Luis has the title, but it’s not that simple.', qs:['e8'] },
 { id:'bents', topic:'early', title:'Bent’s Forts', from:'Colorado Encyclopedia', url:CE+'bents-forts', about:'The trading empire on the Arkansas River.', qs:['e9','r5'] },
 // gold & silver
 { id:'centralcity', topic:'gold', title:'Central City and Black Hawk', from:'Colorado Encyclopedia', url:CE+'central-city-black-hawk-historic-district', about:'From John Gregory’s 1859 strike to the casinos.', qs:['g1'] },
 { id:'cripple', topic:'gold', title:'Cripple Creek', from:'Colorado Encyclopedia', url:CE+'cripple-creek', about:'The last great gold rush in Colorado.', qs:['g2'] },
 { id:'leadville', topic:'gold', title:'Leadville', from:'Colorado Encyclopedia', url:CE+'leadville', about:'Boom, bust and recovery in the highest city in the country.', qs:['e10','g12'] },
 { id:'panic', topic:'gold', title:'The Panic of 1893', from:'Colorado Encyclopedia', url:CE+'panic-1893', about:'What happened when the price of silver collapsed.', qs:['g4','t12'] },
 { id:'ludlow', topic:'gold', title:'The Ludlow Massacre', from:'Colorado Encyclopedia', url:CE+'ludlow-massacre', about:'The coal strike that shocked the country.', qs:['g8'] },
 { id:'burros', topic:'gold', title:'75 years of racing with burros', from:'Smithsonian Magazine, 2024', url:'https://www.smithsonianmag.com/travel/for-75-years-runners-have-raced-in-colorado-tethered-to-donkeys-180984523/', about:'Colorado’s strangest sport, and the people who love it.', qs:['g7'] },
 // rails, trails & ranches
 { id:'loop', topic:'rails', title:'The Georgetown Loop', from:'Colorado Encyclopedia', url:CE+'georgetown-loop', about:'How engineers got a train up an impossible valley.', qs:['r4'] },
 { id:'silverton', topic:'rails', title:'Silverton', from:'Colorado Encyclopedia', url:CE+'silverton-0', about:'The mining town at the end of the narrow-gauge line.', qs:['r1','r2','r12'] },
 { id:'moffat', topic:'rails', title:'The Moffat Tunnel', from:'American Society of Civil Engineers', url:'https://asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/moffat-tunnel', about:'Why this tunnel is an engineering landmark.', qs:['r3'] },
 { id:'dustbowl', topic:'rails', title:'The Dust Bowl in Colorado', from:'Colorado Encyclopedia', url:CE+'dust-bowl', about:'What caused it, and how the plains recovered.', qs:['r8'] },
 { id:'dearfield', topic:'rails', title:'Dearfield', from:'National Park Service', url:NPS+'places/dearfield-colorado.htm', about:'The rise and fall of a Black homesteading town.', qs:['r9'] },
 // people & stories
 { id:'molly', topic:'stories', title:'The Molly Brown House', from:'History Colorado', url:'https://www.historycolorado.org/node/55463', about:'The activist behind the “unsinkable” legend.', qs:['t1'] },
 { id:'babydoe', topic:'stories', title:'Baby Doe Tabor’s wedding gown', from:'History Colorado, 2025', url:'https://www.historycolorado.org/story/2025/08/22/against-great-odds', about:'A museum curator on a famous dress and the woman who wore it.', qs:['t12'] },
 { id:'justina', topic:'stories', title:'Dr. Justina Ford, the baby doctor', from:'UCHealth, 2026', url:'https://www.uchealth.org/today/honoring-dr-justina-ford-colorados-first-black-woman-doctor/', about:'How she built a 50-year practice after hospitals shut her out.', qs:['t5'] },
 { id:'barney', topic:'stories', title:'Barney Ford', from:'University of Colorado Boulder, 2019', url:'https://www.colorado.edu/event/barneyford/barney-ford-man', about:'From slavery to hotels, wealth and politics.', qs:['t4'] },
 { id:'olympics', topic:'stories', title:'The Olympics Denver turned down', from:'Colorado Public Radio', url:'https://www.cpr.org/show-episode/1976-olympics/', about:'A quick read or listen on the only city to win the Games and say no.', qs:['t6'] },
 // Denver basics
 { id:'grid', topic:'basics', title:'How Denver’s street numbers work', from:'Denver Public Library', url:'https://history.denverlibrary.org/news/understanding-denver-streets-decimal-system-or-why-intersection-broadway-and-ellsworth-so', about:'Why Broadway and Ellsworth matter so much.', qs:['b7','b8'] },
 { id:'capitol', topic:'basics', title:'The Colorado State Capitol', from:'Colorado Encyclopedia', url:CE+'colorado-state-capitol', about:'The gold dome and the building under it.', qs:['b1','b4'] },
 // around town
 { id:'redrocks', topic:'places', title:'Building Red Rocks', from:'National Park Service', url:NPS+'articles/red-rocks-park-and-mount-morrison-civilian-conservation-corps-camp.htm', about:'The young men who built the amphitheatre in the 1930s.', qs:['p3'] },
 { id:'jazz', topic:'places', title:'Jazz in Five Points', from:'Denver Public Library', url:'https://history.denverlibrary.org/news/events/jazz-five-points-brief-history-part-one', about:'Duke Ellington, the Rossonian and the “Welton Strip.”', qs:['p5'] },
 { id:'larimersq', topic:'places', title:'Larimer Square', from:'Colorado Encyclopedia', url:CE+'larimer-square', about:'Denver’s first main street, and how it was saved.', qs:['p6','p1'] },
 { id:'cheesman', topic:'places', title:'What lies beneath Cheesman Park', from:'Colorado Public Radio', url:'https://www.cpr.org/show-episode/cheesman-park/', about:'The crooked undertaker and the graves left behind.', qs:['p11'] },
 // symbols
 { id:'symbols', topic:'symbols', title:'The official list of state symbols', from:'Colorado State Archives', url:'https://archives.colorado.gov/collections/symbols-emblems', about:'Everything from the state bird to the state fossil.', qs:['s1','s6','s7','s8','s9','s10'] },
 { id:'flag', topic:'symbols', title:'How the state flag got its colors', from:'CPR News, 2025', url:'https://www.cpr.org/2025/02/17/colorado-state-flag-colors-explained/', about:'The story behind the big red C.', qs:['s4','s12'] },
 // food
 { id:'farms', topic:'food', title:'Ten farms and markets that shaped Colorado', from:'Colorado Sun, 2026', url:'https://coloradosun.com/2026/06/03/colorado-150-agriculture-farms-ranches/', about:'Palisade peaches, Rocky Ford melons, Pueblo chile and more.', qs:['f4','f5'] },
 { id:'chile', topic:'food', title:'What is the most Colorado food?', from:'CPR News, 2019', url:'https://www.cpr.org/2019/12/02/you-tell-us-what-is-the-most-colorado-food/', about:'Where Colorado green chile came from, and its rivals.', qs:['f1'] },
 { id:'omelet', topic:'food', title:'The history of the Denver omelet', from:'Colorado Public Radio', url:'https://www.cpr.org/show-segment/order-up-cracking-open-the-history-of-the-denver-omelet/', about:'It may have started as a sandwich.', qs:['f6'] },
 { id:'stockshow', topic:'food', title:'Inside the National Western Stock Show', from:'The Gazette, 2026', url:'https://gazette.com/2026/01/06/national-western-stock-show-to-attract-more-than-700k-over-16-days-in-denver/', about:'How a circus-tent cattle show became a giant.', qs:['f7'] },
 { id:'coors', topic:'food', title:'How Coors grew up with Colorado', from:'History Colorado', url:'https://www.historycolorado.org/node/57368', about:'150 years of the Golden brewery.', qs:['f12'] }
];
