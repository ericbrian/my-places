import type { FeatureCollection, Point } from "geojson";

export type PlaceType = 'Birth' | 'Home' | 'Work' | 'Travel' | 'Upcoming' | 'Future';

export interface PlaceProperties {
    place: string;
    /** Sort key in "Country, City[, Additional Specificity]" format (US: "United States, State, City[, Additional Specificity]"), used by `npm run sort-places`. */
    sortBy: string;
    localname: string | null;
    placeType: PlaceType;
    description: string;
}

const geoJson: FeatureCollection<Point, PlaceProperties> = {
    "type": "FeatureCollection",
    "features": [{
        'type': 'Feature',
        'properties': {
            'place': 'Tirana, Albania',
            'sortBy': 'Albania, Tirana',
            'localname': 'Tiranë',
            'placeType': 'Future',
            'description': `🤞 Future Location. Albania's vibrant capital, known for its colorful Ottoman and Soviet-era architecture, bustling Skanderbeg Square, and proximity to stunning mountain landscapes. In the early 2000s the city painted its drab Soviet-era blocks in bright colors, possibly the most cheerful act of urban planning on record.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [19.8187, 41.3275],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Andorra la Vella, Andorra',
            'sortBy': 'Andorra, Andorra la Vella',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Interested in visiting the Caldea Spa Center, a comprehensive thermal spring complex featuring indoor and outdoor pools, hydrotherapy facilities, Turkish baths, and massage services. Andorra has no airport of its own, so getting there takes some effort, which is exactly why the spa part sounds so appealing.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [1.5116108, 42.5051006,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Buenos Aires, Argentina',
            'sortBy': 'Argentina, Buenos Aires',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Argentina's capital city, known for its European-influenced architecture and rich cultural heritage. Dinner here traditionally starts around 10 p.m., so pack patience and a snack.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-58.4332985, -34.6158238,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Salzburg, Austria',
            'sortBy': 'Austria, Salzburg',
            'localname': null,
            'placeType': 'Travel',
            'description': `Historic Austrian city known for its baroque architecture and as the birthplace of Mozart. Visited for tourism and entertainment venues. It's also where The Sound of Music was filmed, so the hills are, as advertised, alive.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [13.05501, 47.80949,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Brussels, Belgium',
            'sortBy': 'Belgium, Brussels',
            'localname': 'Bruxelles',
            'placeType': 'Work',
            'description': `Location of the Agusta Aerospace branch headquarters, visited multiple times on business. Belgium softens the blow of business travel with waffles, fries, and chocolate.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [4.351721, 50.850346,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Liège, Belgium',
            'sortBy': 'Belgium, Liège',
            'localname': 'Lüttich/Liège',
            'placeType': 'Work',
            'description': `Business trips for Agusta Aerospace partnership meetings with TeamCo at the local airport. Meetings at the airport: the most efficient way to visit a city without actually seeing it.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [5.579666, 50.632557,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Gaborone, Botswana',
            'sortBy': 'Botswana, Gaborone',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital and largest city of Botswana. That's the full extent of my research so far, which is exactly why it's on the list.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [25.92314, -24.6282,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Vancouver, Canada',
            'sortBy': 'Canada, Vancouver',
            'localname': null,
            'placeType': 'Travel',
            'description': `Major Canadian west coast city visited during family travels. Mountains, ocean, and rain, frequently all before lunch.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-123.120738, 49.282729,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'San José, Costa Rica',
            'sortBy': 'Costa Rica, San José',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital and largest city of Costa Rica. Costa Rica abolished its army in 1948 and appears to be doing just fine.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-84.1483645, 9.9356284,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Dubrovnik, Croatia',
            'sortBy': 'Croatia, Dubrovnik',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Known as the "Pearl of the Adriatic," I'm eager to walk along its ancient city walls and explore the well-preserved medieval Old Town. Game of Thrones fans know it as King's Landing, minus the dragons.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [18.0944, 42.6488]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Carlsbad, Czechia',
            'sortBy': 'Czechia, Carlsbad',
            'localname': 'Karlovy Vary',
            'placeType': 'Future',
            'description': `🤞 Future Location. The most visited spa town in the Czech Republic, featuring numerous hot springs. The historic city center and spa cultural landscape are protected as an urban monument reservation. Better known locally as Karlovy Vary, it's also the home of Becherovka herbal liqueur, for when the spa water alone isn't quite enough.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [12.8752562, 50.2244427,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Prague, Czechia',
            'sortBy': 'Czechia, Prague',
            'localname': 'Praha',
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital city of the Czech Republic, known for its Old Town Square, colorful baroque buildings, and medieval Astronomical Clock. The Astronomical Clock has been running since 1410 and still draws a crowd every hour, which is more than most clocks can say.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [14.3255419, 50.0598058,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Nakskov, Denmark',
            'sortBy': 'Denmark, Nakskov',
            'localname': null,
            'placeType': 'Travel',
            'description': `Danish town on the island of Lolland, visited during personal travels. Yes, Lolland is a real place, and no, it does not get less funny.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.143724, 54.833406,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Helsinki, Finland',
            'sortBy': 'Finland, Helsinki',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Finland's capital, notable for its distinctive architecture and temperate climate, with summer temperatures rarely exceeding the low 20s Celsius. Finland has an estimated three million saunas for about 5.5 million people, so the cool summers come with a built-in warm-up option.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [24.93837, 60.16985,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Colmar, France',
            'sortBy': 'France, Colmar',
            'localname': null,
            'placeType': 'Travel',
            'description': `A picturesque town in the Alsace region of France, known for its well-preserved medieval and early Renaissance architecture. Visited with my school's marching band. Colmar is also the birthplace of Frédéric Bartholdi, designer of the Statue of Liberty, so the town is used to big, loud, attention-grabbing projects. Like a marching band.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [7.3530502, 48.0783803,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Heillecourt, France',
            'sortBy': 'France, Heillecourt',
            'localname': null,
            'placeType': 'Travel',
            'description': `Partner city of Neuhofen, visited as part of cultural exchange initiatives with Ute and Michael. Town twinning: international diplomacy for small towns, conducted largely over dinner.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.0580735, 48.657881,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Metz, France',
            'sortBy': 'France, Metz',
            'localname': null,
            'placeType': 'Travel',
            'description': `Historic city in northeastern France visited as part of school band performances. Its Gothic cathedral has one of the largest expanses of stained glass in the world, earning it the nickname "the Good Lord's Lantern".`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.175716, 49.119309,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Nancy, France',
            'sortBy': 'France, Nancy',
            'localname': null,
            'placeType': 'Travel',
            'description': `A riverfront city in northeastern France's Grand Est region, known for its late baroque and art nouveau landmarks from its time as capital of the Duchy of Lorraine. The focal point is the 18th-century Place Stanislas with gilded wrought-iron gates and rococo fountains. Visited with the school band, which brought even more brass to a square that already had plenty of gold.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.184417, 48.692054,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Paris, France',
            'sortBy': 'France, Paris',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. France's capital, renowned for its art, fashion, gastronomy, and culture. When the Eiffel Tower went up, a group of prominent artists formally protested it as an eyesore. They lost.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [2.35222, 48.85661,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Saint-Avold, France',
            'sortBy': 'France, Saint-Avold',
            'localname': null,
            'placeType': 'Travel',
            'description': `Home to Europe's largest US World War II military cemetery, the Lorraine American Cemetery and Memorial, containing the graves of 10,489 American soldiers who died during World War II.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.91642, 49.0962607,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Strasbourg, France',
            'sortBy': 'France, Strasbourg',
            'localname': null,
            'placeType': 'Travel',
            'description': `Historic city featuring a remarkable cathedral. Capital of the Alsace region. For more than two centuries, that cathedral was the tallest building in the world, which is a tough act for any city to follow.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [7.752111, 48.573405,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Wissembourg, France',
            'sortBy': 'France, Wissembourg',
            'localname': 'Weißenburg',
            'placeType': 'Travel',
            'description': `Picturesque town in Alsace, so close to the German border that the half-timbered houses and the menu may leave you unsure which country you're in.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [7.94454, 49.036858,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Altrip, Germany',
            'sortBy': 'Germany, Altrip',
            'localname': null,
            'placeType': 'Travel',
            'description': `A small town near the Rhine River with family historical significance. The location previously housed a family-owned restaurant and includes camping areas near the riverfront. Small on the map, big in the family history.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.494974, 49.431436,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Andechs, Germany',
            'sortBy': 'Germany, Andechs',
            'localname': null,
            'placeType': 'Travel',
            'description': `Home to the historic Klosterbrauerei Andechs monastery, visited as part of an educational excursion led by Dr. Schmalzbauer for German language studies. A monastery brewery as a classroom: a bold and, frankly, inspired teaching choice.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.18525, 47.97487,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Dürkheimer Fass, Bad Dürkheim, Germany',
            'sortBy': 'Germany, Bad Dürkheim, Dürkheimer Fass',
            'localname': 'Dürkheimer Riesenfass',
            'placeType': 'Travel',
            'description': `A giant wine barrel landmark and restaurant (Riesenfass) on the Brühlwiesen in Bad Dürkheim along the German Wine Route. A restaurant inside a wine barrel answers a question nobody asked, and everyone is glad it did. Visited the area many times during regional travels.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.169167, 49.464889],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Berlin, Germany',
            'sortBy': 'Germany, Berlin',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Germany's capital and largest city, a major cultural and historical center that has undergone significant transformation since reunification. Berlin has more bridges than Venice, a fact Berliners bring up a lot more often than Venetians do.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [13.38698, 52.51573,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Bernau am Chiemsee & Lake Chiemsee, Germany',
            'sortBy': 'Germany, Bernau am Chiemsee, Lake Chiemsee',
            'localname': null,
            'placeType': 'Travel',
            'description': `A vacation destination visited during childhood, located at Bavaria's largest lake. Locals call it the "Bavarian Sea", presumably because "big lake" lacked drama.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [12.373964, 47.811639,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Bonn, Germany',
            'sortBy': 'Germany, Bonn',
            'localname': null,
            'placeType': 'Work',
            'description': `Conducted business at the US Embassy while employed by Agusta Aerospace, back when the embassy was still in Bonn rather than Berlin. Bonn is also Beethoven's birthplace, so the meetings had a tough act to follow.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [7.0975198, 50.722775,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Cologne, Germany',
            'sortBy': 'Germany, Cologne',
            'localname': 'Köln',
            'placeType': 'Travel',
            'description': `The city's medieval Catholic cathedral is the third-tallest church and tallest cathedral in the world, serving as a recognized landmark and pilgrimage destination. Construction started in 1248 and finished in 1880, so nobody can accuse Cologne of rushing. The cityscape features twelve Romanesque churches, and the city has been producing Eau de Cologne since 1709, which explains the name.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.960279, 50.937531,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Duisburg, Germany',
            'sortBy': 'Germany, Duisburg',
            'localname': null,
            'placeType': 'Travel',
            'description': `An industrial city in the Ruhr area of Germany, visited during personal travels. Home to Europe's largest inland port: not exactly romantic, but extremely good at logistics.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.762329, 51.434408,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Düsseldorf, Germany',
            'sortBy': 'Germany, Düsseldorf',
            'localname': null,
            'placeType': 'Travel',
            'description': `Major city on the Rhine River, visited during a family member's business travels. Düsseldorf and Cologne have a famously friendly rivalry, in the sense that it is not friendly at all.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.8143502, 51.2384547,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Frankenthal, Germany',
            'sortBy': 'Germany, Frankenthal',
            'localname': null,
            'placeType': 'Travel',
            'description': `A town in the Rhineland-Palatinate region where friends previously lived. Friends move on; the pin stays.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.351234, 49.543185,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Frankfurt, Germany',
            'sortBy': 'Germany, Frankfurt',
            'localname': null,
            'placeType': 'Travel',
            'description': `Major financial center of Germany, visited for various purposes, including the US Consulate General, the zoo, and the botanical gardens: a well-balanced itinerary of paperwork, animals, and plants.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.682127, 50.110922,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Freising, Germany',
            'sortBy': 'Germany, Freising',
            'localname': null,
            'placeType': 'Travel',
            'description': `A historic Bavarian town near Munich where I stayed with a friend when visiting Munich after university. Freising is home to Weihenstephan, which claims to be the world's oldest operating brewery, so the local hospitality has had some practice.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.7462246, 48.3997044,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Glashütte, Germany',
            'sortBy': 'Germany, Glashütte',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The historic center of German watchmaking, home to prestigious manufacturer A. Lange & Söhne. A small town whose main industry is making time very, very expensive.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [13.7816008, 50.8515416,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Hassloch, Germany',
            'sortBy': 'Germany, Hassloch',
            'localname': 'Haßloch',
            'placeType': 'Home',
            'description': `Former residence in the Rhineland-Palatinate region. Famous as "Germany's largest village", which is a bit like being the tallest short person in the room. The family's home from 1974.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.257806, 49.361015,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Heidelberg, Germany',
            'sortBy': 'Germany, Heidelberg',
            'localname': null,
            'placeType': 'Travel',
            'description': `A popular tourist destination renowned for its romantic cityscape, including Heidelberg Castle, the Philosophers' Walk, and the Baroque old town. Mark Twain stayed here and wrote about it, so we're in good company.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.672434, 49.398752,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Herrenchiemsee, Germany',
            'sortBy': 'Germany, Herrenchiemsee',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited the palace of Ludwig II, designed as a replica of the Palace of Versailles. Ludwig ran out of money before it was finished, which may be the most relatable thing a king has ever done.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [12.3941113, 47.8607805,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Ingolstadt, Germany',
            'sortBy': 'Germany, Ingolstadt',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited archaeological sites as part of university studies in archaeology. Ingolstadt is also where Mary Shelley's Victor Frankenstein studied and built his creature, so the town knows a thing or two about digging things up.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.42523, 48.76237,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Limburgerhof, Germany',
            'sortBy': 'Germany, Limburgerhof',
            'localname': null,
            'placeType': 'Travel',
            'description': `A town in the Rhineland-Palatinate region. Former workplace location during my post-college job search period, proof that a job search really can take you places.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.390031, 49.420761,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Ludwigshafen am Rhein, Germany',
            'sortBy': 'Germany, Ludwigshafen am Rhein',
            'localname': null,
            'placeType': 'Birth',
            'description': `An industrial city best known as the headquarters of BASF, the world's largest chemical producer, and for being voted Germany's ugliest city in 2018 by viewers of the TV satire show extra 3. The city took it in stride and now runs "Germany's Ugliest City Tours". Culturally, it offers the Staatsphilharmonie Rheinland-Pfalz; historically, it produced Chancellor Helmut Kohl, who was born here and lived here until the end. Then it produced something far more attractive: this will go down in history as the birthplace of the author of this map.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.44518, 49.47741,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Gartenstadt, Ludwigshafen am Rhein, Germany',
            'sortBy': 'Germany, Ludwigshafen am Rhein, Gartenstadt',
            'localname': null,
            'placeType': 'Home',
            'description': `A residential area in Ludwigshafen am Rhein, known for its garden city layout and green spaces. In other words: Ludwigshafen, but with more trees.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.4022006, 49.4706328,],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Mainz, Germany',
            'sortBy': 'Germany, Mainz',
            'localname': null,
            'placeType': 'Travel',
            'description': `Capital of Rhineland-Palatinate, visited during a family member's business layovers. Home of Johannes Gutenberg, without whom descriptions like this one would still be copied out by hand.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.247253, 49.992862,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Mannheim, Germany',
            'sortBy': 'Germany, Mannheim',
            'localname': null,
            'placeType': 'Home',
            'description': `Former residence and site of my first independent apartment. Mannheim's city center is laid out in a grid of lettered squares, with addresses like "Q5", so even finding a friend's place feels like a game of Battleship.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.466039, 49.487459,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Mummelsee, Germany',
            'sortBy': 'Germany, Mummelsee',
            'localname': null,
            'placeType': 'Travel',
            'description': `A scenic lake in the Black Forest region, visited during family vacations. According to legend, water nymphs live in it, which is about as Black Forest as it gets.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.2000645, 48.5971936,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Munich, Germany',
            'sortBy': 'Germany, Munich',
            'localname': 'München',
            'placeType': 'Home',
            'description': `Bavaria's capital and one of Germany's major cultural and economic centers. Former residence during my university studies, in a city where the beer gardens are serious competition for the lecture halls.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.5849172, 48.1003723,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Oktoberfest, Munich, Germany',
            'sortBy': 'Germany, Munich, Oktoberfest',
            'localname': 'Theresienwiese',
            'placeType': 'Travel',
            'description': `Visited the famous Oktoberfest folk festival on the Theresienwiese in Munich multiple times. Despite the name, it mostly takes place in September, a detail best not debated after the second Maß.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.5492, 48.1319,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Mutterstadt, Germany',
            'sortBy': 'Germany, Mutterstadt',
            'localname': null,
            'placeType': 'Home',
            'description': `A quiet town in the Rhineland-Palatinate region that I called home for several years. "Quiet" is doing a lot of work in that sentence.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.35527, 49.44197,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Neuhofen, Germany',
            'sortBy': 'Germany, Neuhofen',
            'localname': null,
            'placeType': 'Home',
            'description': `One of the many charming communities in the Rhine valley where I lived. The Rhine valley has plenty of them, and I made a decent attempt at trying them all.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.423456, 49.422421,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Partnachklamm, Germany',
            'sortBy': 'Germany, Partnachklamm',
            'localname': null,
            'placeType': 'Travel',
            'description': `The Partnach Gorge is a deep gorge carved by a mountain stream near Garmisch-Partenkirchen. Visited this natural attraction and nearby salt mines, for a day spent mostly between rocks or under them.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.12162, 47.46555]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Rothenburg ob der Tauber, Germany',
            'sortBy': 'Germany, Rothenburg ob der Tauber',
            'localname': null,
            'placeType': 'Travel',
            'description': `Rothenburg ob der Tauber is a German town in northern Bavaria known for its medieval architecture, so well preserved it looks like it's waiting for a film crew. The town walls include many preserved gate houses and towers, plus a covered walkway on top. St. Jakob's Church houses an intricate, late Gothic altarpiece. The medieval Town Hall has a tower with panoramic views, available to anyone willing to earn them on the stairs.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [10.186739, 49.380183,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Seckenheim, Germany',
            'sortBy': 'Germany, Seckenheim',
            'localname': null,
            'placeType': 'Work',
            'description': `District of Mannheim where my offices were during my time with both Agusta Aerospace and Raytheon Aerospace. Two employers, one district: the commute stayed delightfully familiar.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.5562368, 49.4633734,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Siedelsbrunn, Germany',
            'sortBy': 'Germany, Siedelsbrunn',
            'localname': null,
            'placeType': 'Travel',
            'description': `A destination for winter day trips during family excursions. Sleds optional, cold mandatory.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.8135726, 49.5504949,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Speyer, Germany',
            'sortBy': 'Germany, Speyer',
            'localname': null,
            'placeType': 'Travel',
            'description': `Founded by the Romans, it is one of Germany's oldest cities. Speyer Cathedral, a number of other churches, and the Altpörtel (old gate) dominate the Speyer landscape. In the cathedral, beneath the high altar, are the tombs of eight Holy Roman Emperors and German kings, which makes it the most exclusive basement in Germany.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.441217, 49.317277,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Stuttgart, Germany',
            'sortBy': 'Germany, Stuttgart',
            'localname': null,
            'placeType': 'Travel',
            'description': `Capital of Baden-Württemberg, visited a friend during my university years. Home to both Mercedes-Benz and Porsche, so even the traffic jams are expensive.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [9.182932, 48.775846,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Titisee, Germany',
            'sortBy': 'Germany, Titisee',
            'localname': null,
            'placeType': 'Travel',
            'description': `Lake resort in the Black Forest region, visited during childhood family vacations. Generations of English-speaking tourists have giggled at the name. We are above that. Mostly.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.1410769, 47.8881538,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Trier, Germany',
            'sortBy': 'Germany, Trier',
            'localname': null,
            'placeType': 'Travel',
            'description': `Founded by the Celts in the late 4th century BC as Treuorum and conquered 300 years later by the Romans, who renamed it Augusta Treverorum ("The City of Augustus among the Treveri"), presumably to keep anyone from saying it out loud. Trier is considered Germany's oldest city, and it will mention this.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.63629, 49.75735,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Rhein-Neckar-Zentrum, Viernheim, Germany',
            'sortBy': 'Germany, Viernheim, Rhein-Neckar-Zentrum',
            'localname': null,
            'placeType': 'Travel',
            'description': `A large shopping mall in Viernheim (RNZ) near the A659/A6 interchange in the Rhine-Neckar region. Used to frequent this location for shopping and eating Currywurst, not necessarily in that order of importance.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.566194, 49.527167],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Wald-Michelbach, Germany',
            'sortBy': 'Germany, Wald-Michelbach',
            'localname': null,
            'placeType': 'Travel',
            'description': `A destination for winter day trips during family excursions. Siedelsbrunn is actually part of Wald-Michelbach, so technically this pin got visited twice.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.8248267, 49.571291,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Worms, Germany',
            'sortBy': 'Germany, Worms',
            'localname': null,
            'placeType': 'Travel',
            'description': `A pre-Roman foundation and one of the oldest cities in northern Europe. Former capital of the Kingdom of the Burgundians in the early fifth century and setting for medieval legends including the Nibelungenlied. Home to a Roman Catholic bishopric since 614 and an important palatinate of Charlemagne. Worms Cathedral exemplifies Romanesque architecture. And yes, Martin Luther was summoned to the Diet of Worms in 1521, which sounds like the worst meal in history.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.350718, 49.634137,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Accra, Ghana',
            'sortBy': 'Ghana, Accra',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. I have a longstanding interest in visiting Ghana, inspired by conversations with a former neighbor from Neuhofen who was originally from this country. A neighbor's recommendation is the best kind of travel advice there is.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-0.18696, 5.60371,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Athens, Greece',
            'sortBy': 'Greece, Athens',
            'localname': 'Αθήνα',
            'placeType': 'Future',
            'description': `🤞 Future Location. The historic capital of Greece, home to numerous ancient monuments and archaeological sites. Athens has been inhabited for more than 3,000 years, so the city has heard every tourist question at least once.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [23.7383394, 37.9908372,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Antigua, Guatemala',
            'sortBy': 'Guatemala, Antigua',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. A small city surrounded by volcanoes in southern Guatemala, renowned for its preserved Spanish colonial architecture. Many buildings have been restored following the 1773 earthquake that ended Antigua's 200-year period as Guatemala's colonial capital. Three volcanoes keep watch over the town, and one of them, Fuego, is still active, so the view comes with a hint of suspense.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-90.7338202, 14.5591442,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Reykjavík, Iceland',
            'sortBy': 'Iceland, Reykjavík',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Iceland's coastal capital, known for its dramatic landscapes and geothermal features. It's the world's northernmost capital of a sovereign state, where hot water comes straight out of the ground, with a faint smell of eggs for your trouble.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-21.8524424, 64.1334904,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Agra, India',
            'sortBy': 'India, Agra',
            'localname': 'आगरा',
            'placeType': 'Future',
            'description': `🤞 Future Location. I am particularly interested in experiencing the Taj Mahal, one of the world's most iconic monuments, especially during moonlight viewing hours. Night viewings are offered only on a few nights around each full moon, so this trip requires consulting a lunar calendar.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [78.042068, 27.173891,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Jaipur, India',
            'sortBy': 'India, Jaipur',
            'localname': 'जयपुर',
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital of Rajasthan, known as the "Pink City" for its distinctive architecture. The city was painted pink in 1876 to welcome the Prince of Wales, and it has been touching up the paint job ever since.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [75.7205179, 26.8853466,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'New Delhi, India',
            'sortBy': 'India, New Delhi',
            'localname': 'नई दिल्ली',
            'placeType': 'Future',
            'description': `🤞 Future Location. India's capital territory, containing the capital city New Delhi. The wider Delhi metropolitan area is home to more than 30 million people, so "a quiet afternoon" is a relative concept.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [77.1389452, 28.5274851,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Dublin, Ireland',
            'sortBy': 'Ireland, Dublin',
            'localname': 'Baile Átha Cliath',
            'placeType': 'Future',
            'description': `🤞 Future Location. I'd love to visit the "Fair City" to experience its rich literary history, vibrant music scene, and perhaps a pint at the Guinness Storehouse. The Guinness Storehouse tour ends with a pint in a rooftop bar, which is how every museum visit should end.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-6.2603, 53.3498,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Bari, Italy',
            'sortBy': 'Italy, Bari',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. One of the most significant cities in southern Italy, located on the Adriatic Sea coast. Bari's basilica holds the relics of Saint Nicholas, which technically makes it the final resting place of Santa Claus.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [16.8120405, 41.1114853,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Como, Lombardy, Italy',
            'sortBy': 'Italy, Como',
            'localname': null,
            'placeType': 'Travel',
            'description': `A charming city at the southern tip of Lake Como in Lombardy, northern Italy. Known for its beautiful cathedral, historic old town, and as a gateway to the stunning Lake Como region. Visited in 2025. George Clooney has a villa on the lake; the invitation must have gotten lost in the mail.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [9.0832, 45.8081],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Uffizi Galleries, Florence, Italy',
            'sortBy': 'Italy, Florence, Uffizi Galleries',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited one of Italy's most famous art museums, home to Renaissance masterpieces including Botticelli's Birth of Venus, in which the goddess arrives on a giant scallop shell wearing nothing but a remarkably well-placed amount of hair. Plan for plenty of time: the Renaissance does not hurry.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.25528, 43.76833]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Gera Lario, Lake Como, Italy',
            'sortBy': 'Italy, Lake Como, Gera Lario',
            'localname': null,
            'placeType': 'Travel',
            'description': `Lake Como, of glacial origin in Lombardy, Italy, is the third-largest Italian lake. Known for its distinctive "Y" shape and as a popular retreat featuring numerous villas and palaces along its shores. Vacation destination in 2024. A lake shaped like a Y, which is also what everyone asks when it's time to leave.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [9.367, 46.167]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Livorno, Italy',
            'sortBy': 'Italy, Livorno',
            'localname': null,
            'placeType': 'Work',
            'description': `Business trip for Raytheon to verify an inventory of high-value assets. Counting expensive things on the Tuscan coast: as work assignments go, it could have been worse.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [10.2552443, 43.539653,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Milan, Lombardy, Italy',
            'sortBy': 'Italy, Milan',
            'localname': 'Milano',
            'placeType': 'Travel',
            'description': `Italy's second-largest city and the capital of Lombardy, known for its historic center, Duomo di Milano, and role as a major cultural and business hub. Visited in 2025. The Duomo took nearly six centuries to complete, which makes Cologne look downright punctual.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [9.1900, 45.4642],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Morbegno, Lombardy, Italy',
            'sortBy': 'Italy, Morbegno',
            'localname': null,
            'placeType': 'Travel',
            'description': `A historic town in the Valtellina valley in Lombardy, northern Italy. Located at the foot of the Alps, known for its medieval architecture and as a gateway to the beautiful mountain valleys. Visited in 2025. Valtellina is famous for its Bitto and Casera cheeses, so the gateway is well stocked.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [9.5686, 46.1364],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Pesaro, Italy',
            'sortBy': 'Italy, Pesaro',
            'localname': null,
            'placeType': 'Travel',
            'description': `Coastal city on the Adriatic Sea, visited during family vacations. Birthplace of the composer Gioachino Rossini, who retired from opera early and devoted himself to food. A man with priorities.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [12.915549, 43.912476,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Pisa, Italy',
            'sortBy': 'Italy, Pisa',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited the famous Leaning Tower during business travels in the region. It has been leaning since construction began in the 1170s and has, so far, politely declined to fall over.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [10.401689, 43.722839,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Riccione, Italy',
            'sortBy': 'Italy, Riccione',
            'localname': null,
            'placeType': 'Travel',
            'description': `Popular resort town on the Adriatic coast, visited during multiple summer family vacations. Home of beach umbrellas lined up so precisely you could use them to calibrate a ruler.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [12.650329, 43.992109,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Venice, Italy',
            'sortBy': 'Italy, Venice',
            'localname': 'Venezia',
            'placeType': 'Travel',
            'description': `Built on a group of 118 small islands separated by canals and linked by over 400 bridges. Visited during business travels in the region. An excellent city for walking, provided you enjoy getting lost on purpose.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [12.315515, 45.440847,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Verona, Italy',
            'sortBy': 'Italy, Verona',
            'localname': null,
            'placeType': 'Travel',
            'description': `Historic Italian city visited during business travels in the region. Home of Juliet's balcony, which was added in the 20th century for a fictional character. Let's not ruin it for anyone.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [10.993313, 45.438619,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Vicenza, Italy',
            'sortBy': 'Italy, Vicenza',
            'localname': null,
            'placeType': 'Work',
            'description': `Business destination for visits to the Raytheon Aerospace office. Vicenza is the city of the architect Andrea Palladio, so even a business trip came with a side of Renaissance.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.535421, 45.545479,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Piazza delle Biade, Vicenza, Italy',
            'sortBy': 'Italy, Vicenza, Piazza delle Biade',
            'localname': null,
            'placeType': 'Travel',
            'description': `Historic square in downtown Vicenza explored during travels. In Vicenza, it's hard to throw a gelato without hitting something designed by Palladio.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.547450, 45.547805,],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Santuario della Madonna di Monte Berico, Vicenza, Italy',
            'sortBy': 'Italy, Vicenza, Santuario della Madonna di Monte Berico',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited this important Catholic pilgrimage site overlooking Vicenza. Great views, and the climb up counts as a small penance.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [11.544958, 45.535145,],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Kyoto, Japan',
            'sortBy': 'Japan, Kyoto',
            'localname': '京都市',
            'placeType': 'Future',
            'description': `🤞 Future Location. I am very interested in exploring Kyoto, which served as Japan's capital for over a millennium. It is renowned for its classical Buddhist temples, stunning gardens, imperial palaces, and traditional wooden houses. With around 1,600 Buddhist temples, "we'll just see the main ones" is a bold plan.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [135.7681, 35.0116]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Tokyo, Japan',
            'sortBy': 'Japan, Tokyo',
            'localname': '東京都',
            'placeType': 'Future',
            'description': `🤞 Future Location. Japan's capital and most populous metropolis. Its trains are so punctual that a delay of a few minutes can earn passengers an official note of apology.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [139.65031, 35.67619,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Vaduz, Liechtenstein',
            'sortBy': 'Liechtenstein, Vaduz',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital of Liechtenstein, located along the Rhine River. Liechtenstein is one of only two doubly landlocked countries in the world, so a beach day is not on the itinerary.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [9.5086904, 47.1427529,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Luxembourg',
            'sortBy': 'Luxembourg, Luxembourg',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. One of Europe's smallest sovereign nations and a major financial center. In 2020 it became the first country to make all public transport free, a generous way to get around a very small country.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [6.0641124, 49.6076384,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Hilton Mexico City Reforma, Mexico City, Mexico',
            'sortBy': 'Mexico, Mexico City, Hilton Mexico City Reforma',
            'localname': 'Ciudad de México',
            'placeType': 'Work',
            'description': `Attended The Nature Conservancy's Science Conference here in 2024. Mexico City sits about 2,240 m (7,350 ft) above sea level, so the conference came with complimentary altitude.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-99.1465194, 19.4344500,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Monaco',
            'sortBy': 'Monaco, Monaco',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Home to the Prince's Palace, built in 1191 as a Genoese fortress. Throughout its dramatic history, it has been bombarded and besieged by many foreign powers. In 1297, François Grimaldi captured the fortress disguised as a monk, arguably the boldest real-estate acquisition in European history.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [7.422118, 43.736536,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Marrakesh, Morocco',
            'sortBy': 'Morocco, Marrakesh',
            'localname': 'مراكش',
            'placeType': 'Future',
            'description': `🤞 Future Location. A major city in Morocco known for its historic medina and vibrant souks. Shopping in the souks is a full-contact sport in which haggling isn't just allowed, it's expected.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-7.98108, 31.62947,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Amsterdam, Netherlands',
            'sortBy': 'Netherlands, Amsterdam',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited multiple times as part of school band performances at the Bloemencorso Bollenstreek, one of the world's largest flower parades. This annual event occurs in late April, with a route from Noordwijk to Haarlem. Marching with a brass section through a parade of flowers is about as cheerful as music gets.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [4.895168, 52.370216,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Rotterdam, Netherlands',
            'sortBy': 'Netherlands, Rotterdam',
            'localname': null,
            'placeType': 'Travel',
            'description': `Major port city visited for business operations related to helicopter shipping logistics. Rotterdam has Europe's largest port, so if you need to ship a helicopter, this is where you go.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [4.477733, 51.92442,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Oslo, Norway',
            'sortBy': 'Norway, Oslo',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital and most populous city of Norway. It's where the Nobel Peace Prize is awarded. The other Nobel Prizes are handed out in Stockholm, in case Sweden asks.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [10.75224, 59.91386,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Karachi, Pakistan',
            'sortBy': 'Pakistan, Karachi',
            'localname': 'کراچی',
            'placeType': 'Future',
            'description': `🤞 Future Location. I'm curious to visit Pakistan's largest city and financial hub, known for its diverse culture and historic landmarks like the Mazar-e-Quaid. With well over 15 million people, it's one of the largest cities in the world, so "curious to visit" will require comfortable shoes.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [67.0011, 24.8607]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Lahore, Pakistan',
            'sortBy': 'Pakistan, Lahore',
            'localname': 'لاہور',
            'placeType': 'Future',
            'description': `🤞 Future Location. Lahore is Pakistan's cultural capital, renowned for the Badshahi Mosque, Lahore Fort, and vibrant food scene along the famous Food Street. A Punjabi saying goes: "Whoever hasn't seen Lahore hasn't been born." Clearly an oversight that needs correcting.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [74.3587, 31.5204],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Panama City, Panama',
            'sortBy': 'Panama, Panama City',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital and largest city of Panama, known for the Panama Canal. Where else can you watch giant ships climb up and down a staircase of water?`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-79.5932221, 9.0817275,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Lima, Peru',
            'sortBy': 'Peru, Lima',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Lima's Historic Center is a UNESCO World Heritage Site. Founded in the 1500s, the city retains significant historical value despite the destruction of many original structures. Lima is widely ranked among the food capitals of the world, so the historic center will have to compete with lunch.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-77.1278636, -12.0262676,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Lisbon, Portugal',
            'sortBy': 'Portugal, Lisbon',
            'localname': 'Lisboa',
            'placeType': 'Future',
            'description': `🤞 Future Location. Portugal's capital city, renowned for its historic architecture, scenic views, and culinary traditions. The city is built on seven hills, so the pastéis de nata aren't just a treat, they're fuel.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-9.13933, 38.72225,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'San Juan, Puerto Rico',
            'sortBy': 'Puerto Rico, San Juan',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital and most populous city of Puerto Rico. Its old city fortifications date back to the 1500s, and the piña colada is said to have been invented here, so history and refreshments are both covered.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-66.1305125, 18.3893875,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'San Marino',
            'sortBy': 'San Marino, San Marino',
            'localname': null,
            'placeType': 'Travel',
            'description': `A mountainous microstate surrounded by north-central Italy. Among the world's oldest republics, it retains much of its historic architecture. Visited during Italian vacations. San Marino dates its founding to 301 AD, so it has had a lot of practice at being a republic.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [12.457777, 43.94236,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'al-Kobar, Saudi Arabia',
            'sortBy': 'Saudi Arabia, al-Kobar',
            'localname': 'الخبر المملكة العربية السعودية',
            'placeType': 'Work',
            'description': `During the First Gulf War, I was stationed here while employed by Agusta Aerospace, managing financial operations for personnel supporting aircraft maintenance operations.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [50.197138, 26.217191,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Seoul, South Korea',
            'sortBy': 'South Korea, Seoul',
            'localname': '서울시',
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital and largest metropolis of South Korea. About half of South Korea's population lives in the Seoul metropolitan area, which makes it, quite literally, the place to be.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [126.97796, 37.56653,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Lloret de Mar, Spain',
            'sortBy': 'Spain, Lloret de Mar',
            'localname': null,
            'placeType': 'Travel',
            'description': `Coastal resort town on the Costa Brava visited during an educational spring break trip. "Educational spring break at a beach resort" is a phrase that deserves a closer look, but we'll let it stand.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [2.839819, 41.700599,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Stockholm, Sweden',
            'sortBy': 'Sweden, Stockholm',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Sweden's capital, built on 14 islands connected by over 50 bridges. It's home to the Vasa, a warship that sank on its maiden voyage in 1628 after about 1,300 meters and now has one of Scandinavia's most popular museums. Talk about a comeback.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [18.06858, 59.32932,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Lake Lucerne, Switzerland',
            'sortBy': 'Switzerland, Lake Lucerne',
            'localname': 'Vierwaldstättersee',
            'placeType': 'Travel',
            'description': `Surrounded by popular excursion mountains, Lake Lucerne offers Switzerland's greatest scenic variety. The landscape is reminiscent of fjords while maintaining a mild lake climate. Its German name, Vierwaldstättersee, is longer than some of the villages on its shore.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [8.4518942, 46.9854077,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Mount Kilimanjaro, Tanzania',
            'sortBy': 'Tanzania, Mount Kilimanjaro',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Africa's highest peak and the world's tallest free-standing mountain. It can be climbed without technical mountaineering gear, a reassurance that sounds much better from the bottom.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [37.35562, -3.06742,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Bangkok, Thailand',
            'sortBy': 'Thailand, Bangkok',
            'localname': 'กรุงเทพมหานคร',
            'placeType': 'Future',
            'description': `🤞 Future Location. Interested in exploring Thailand's vibrant capital city as an introduction to the country. Its full ceremonial name is one of the longest place names in the world, so "Bangkok" is very much the abbreviated version.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [100.50176, 13.75633,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Istanbul, Turkey',
            'sortBy': 'Turkey, Istanbul',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. A transcontinental city straddling Europe and Asia, known for its rich history and cultural heritage. The Grand Bazaar has around 4,000 shops, so "just a quick look around" is a myth.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [28.97835, 41.00823,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Bath, England',
            'sortBy': 'United Kingdom, Bath',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. A historic spa city in Somerset, England, known for its Roman-built baths and Georgian architecture. The Romans built the baths nearly 2,000 years ago. You can no longer bathe in them, but you can look at them very longingly.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-2.35968, 51.3781,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Belfast, Northern Ireland',
            'sortBy': 'United Kingdom, Belfast',
            'localname': 'Béal Feirste',
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital and largest city of Northern Ireland. It's where the Titanic was built, and locals have a ready answer for that: "She was fine when she left here."`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-5.93012, 54.59728,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Cardiff, Wales',
            'sortBy': 'United Kingdom, Cardiff',
            'localname': 'Caerdydd',
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital city of Wales, planned as part of a comprehensive tour of the United Kingdom and Ireland. Cardiff Castle traces its origins to a Roman fort, so it has been waiting for visitors for quite a while.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-3.16809, 51.4837,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Edinburgh, Scotland',
            'sortBy': 'United Kingdom, Edinburgh',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. Scotland's capital city, renowned for its historic and cultural attractions. Every August it hosts the Fringe, the world's largest arts festival, and the city's population roughly doubles.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-3.2012045, 55.948451,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Glasgow, Scotland',
            'sortBy': 'United Kingdom, Glasgow',
            'localname': 'Glesca',
            'placeType': 'Future',
            'description': `🤞 Future Location. Scotland's largest city, known for its Victorian architecture and vibrant cultural scene. The Duke of Wellington statue outside the Gallery of Modern Art has worn a traffic cone on its head since the 1980s, and Glaswegians will not hear of it being removed.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-4.2518, 55.86423,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Leeds, England',
            'sortBy': 'United Kingdom, Leeds',
            'localname': null,
            'placeType': 'Upcoming',
            'description': `Planned trip to Leeds in West Yorkshire, a lively, historic city known for its Victorian arcades, the Royal Armouries Museum, and being close enough to the Yorkshire Dales to feel outdoorsy without having to go camping.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-1.5486, 53.8013],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'London, England',
            'sortBy': 'United Kingdom, London',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited the United Kingdom's capital city during a friend's educational residency. Free museums, world-class theatre, and weather that encourages you to enjoy both indoors.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-0.127758, 51.507351,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Port Isaac, England',
            'sortBy': 'United Kingdom, Port Isaac',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. A picturesque fishing village on the north Cornwall coast, filming location for the television series "Doc Martin". Doc Martin's surgery is a real private house, so please resist the urge to knock and ask for a diagnosis.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-4.8305485, 50.593474,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'York, England',
            'sortBy': 'United Kingdom, York',
            'localname': null,
            'placeType': 'Upcoming',
            'description': `Planned trip to York in North Yorkshire, a walled city with York Minster, the medieval Shambles, and Roman and Viking heritage. Both the Romans and the Vikings wanted York, so it's probably worth a look.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-1.0803, 53.9583],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Little Rock, AR, USA',
            'sortBy': 'United States, Arkansas, Little Rock',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited the William J. Clinton Presidential Library and Museum, featuring impressive architecture and informative exhibits. The building was designed to evoke a "bridge to the 21st century", Clinton's campaign slogan in architectural form. Explored the charming downtown area.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-92.289595, 34.746481,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Bakersfield, California',
            'sortBy': 'United States, California, Bakersfield',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited family members residing in this Central Valley community, home of the "Bakersfield sound" in country music.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-119.018712, 35.373292,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Carpinteria, California',
            'sortBy': 'United States, California, Carpinteria',
            'localname': null,
            'placeType': 'Home',
            'description': `Residential location in coastal Southern California. Its beach is known as the "World's Safest Beach", which is a reassuring thing to have as a neighbor.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-119.5132741, 34.3899915,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Long Beach, California',
            'sortBy': 'United States, California, Long Beach',
            'localname': null,
            'placeType': 'Travel',
            'description': `A coastal getaway in Southern California, often visited to catch up with family and enjoy the ocean breeze. Also home to the Queen Mary, an ocean liner that retired here in 1967 and has been enjoying the view ever since.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-118.193739, 33.77005,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Salinas, California',
            'sortBy': 'United States, California, Salinas',
            'localname': null,
            'placeType': 'Home',
            'description': `City in California's Central Coast region and birthplace of a family member. Also the birthplace of John Steinbeck, but we know which birth matters more around here.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-121.655501, 36.677737,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'San Francisco, California',
            'sortBy': 'United States, California, San Francisco',
            'localname': null,
            'placeType': 'Travel',
            'description': `Major California city visited during US vacation travels. Mark Twain supposedly said the coldest winter he ever spent was a summer in San Francisco. He probably never said it, but it's still accurate.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-122.419416, 37.77493,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Santa Barbara/Goleta, CA, USA',
            'sortBy': 'United States, California, Santa Barbara/Goleta',
            'localname': null,
            'placeType': 'Home',
            'description': `Former residence in California's Central Coast region, home of the kind of weather that makes everyone else's weather look like a clerical error.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-119.69819, 34.420831,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Ventura, California',
            'sortBy': 'United States, California, Ventura',
            'localname': null,
            'placeType': 'Home',
            'description': `Former residence in coastal Southern California. Sun, surf, and the 101 freeway, in roughly that order.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-119.29452, 34.280492,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Boulder, Colorado',
            'sortBy': 'United States, Colorado, Boulder',
            'localname': null,
            'placeType': 'Work',
            'description': `Attended a professional team conference here. I have a vivid memory of a major snowstorm where my friend and former boss, Paul, picked us up in his car to get us safely to the conference center. It turned a work trip into quite an adventure!`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-105.270546, 40.014986,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Denver, Colorado',
            'sortBy': 'United States, Colorado, Denver',
            'localname': null,
            'placeType': 'Work',
            'description': `Attended a team retreat in Colorado's capital. Getting home was complicated by a presidential visit, which is a pretty impressive excuse for running late.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-104.990251, 39.739236,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Washington, DC',
            'sortBy': 'United States, District of Columbia, Washington',
            'localname': null,
            'placeType': 'Travel',
            'description': `The heart of U.S. history and politics. I've visited frequently to explore the Smithsonian museums, the iconic monuments on the National Mall, and the vibrant neighborhoods of Capitol Hill and Georgetown. The Smithsonian museums are free, which is a rare bargain in a city that runs on budgets.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-77.036871, 38.907192,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Cape Coral, Florida',
            'sortBy': 'United States, Florida, Cape Coral',
            'localname': null,
            'placeType': 'Travel',
            'description': `A vacation destination on Florida's Gulf Coast I visited with Ute and Michael. Cape Coral has over 400 miles of canals, more than Venice, though with noticeably fewer gondoliers.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-81.949533, 26.562854,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Daytona Beach, Florida',
            'sortBy': 'United States, Florida, Daytona Beach',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited this Atlantic coast city known for its motor sports and beach activities with Ute and Michael. Daytona used to race cars directly on the beach, which is exactly as sandy as it sounds.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-81.022833, 29.210815,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Jupiter, Florida',
            'sortBy': 'United States, Florida, Jupiter',
            'localname': null,
            'placeType': 'Work',
            'description': `Location of a departmental team retreat, including time at the Blowing Rocks Preserve, a stunning natural site on the Atlantic coast. Yes, the town is called Jupiter. No, the retreat was not in space.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-80.094209, 26.934225,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Key West, Florida',
            'sortBy': 'United States, Florida, Key West',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited the southernmost city in the continental United States. There's a buoy marking the "Southernmost Point", and usually a line of tourists waiting to prove they were there.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-81.779987, 24.555059,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Miami, Florida',
            'sortBy': 'United States, Florida, Miami',
            'localname': null,
            'placeType': 'Travel',
            'description': `Major city in southeastern Florida, visited as a vacation destination. Pack sunscreen and a healthy respect for humidity.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-80.19179, 25.76168,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Orlando, Florida',
            'sortBy': 'United States, Florida, Orlando',
            'localname': null,
            'placeType': 'Travel',
            'description': `Vacation destination featuring visits to Walt Disney World theme parks. Disney World covers more ground than Manhattan, so comfortable shoes are not optional.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-81.379236, 28.538336,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Sanibel Island, FL, USA',
            'sortBy': 'United States, Florida, Sanibel Island',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited J.N. "Ding" Darling National Wildlife Refuge on this barrier island known for its shell beaches. Shell hunting is taken so seriously here that the bent-over search posture has a name: the "Sanibel Stoop".`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-82.111512, 26.443397,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Atlanta, Georgia',
            'sortBy': 'United States, Georgia, Atlanta',
            'localname': null,
            'placeType': 'Upcoming',
            'description': `Planned work trip to the Greater Atlanta Metro Area, a place with dozens of streets named Peachtree, which makes getting lost practically a local tradition.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-84.3880, 33.7490],
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Chicago, Illinois',
            'sortBy': 'United States, Illinois, Chicago',
            'localname': null,
            'placeType': 'Work',
            'description': `Attended a professional conference in this major Midwestern city, notable for its distinctive architecture and diverse culinary scene. Pro tip: get the Vienna hot dog with everything on it at Portillo's. Very delicious. Do not ask for ketchup.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-87.629798, 41.878114,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Des Moines, Iowa',
            'sortBy': 'United States, Iowa, Des Moines',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited Iowa's capital city during a cross-country journey. The name is usually traced to French for "of the monks", which is not what most people guess.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-93.6058276, 41.5912062,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Wichita, Kansas',
            'sortBy': 'United States, Kansas, Wichita',
            'localname': null,
            'placeType': 'Home',
            'description': `Former residence in Kansas and my first US home, thanks to a relocation through Raytheon Aerospace. From the Rhineland to Kansas: noticeably fewer castles, considerably more horizon.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-97.330053, 37.687176,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Annapolis, Maryland',
            'sortBy': 'United States, Maryland, Annapolis',
            'localname': null,
            'placeType': 'Work',
            'description': `Attended a corporate IT department meeting in Maryland's historic capital. A city famous for sailboats and colonial charm, hosting a meeting famous for being an IT meeting.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-76.492183, 38.978445,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Baltimore, Maryland',
            'sortBy': 'United States, Maryland, Baltimore',
            'localname': null,
            'placeType': 'Travel',
            'description': `The Inner Harbor is located at the mouth of Jones Falls, creating the wide and short northwest branch of the Patapsco River. Officially, the district includes any water west of a line drawn between the foot of President Street and the American Visionary Art Museum, a level of precision usually reserved for property disputes. Visited this historic waterfront district during multiple trips to the area.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-76.6171139, 39.2827433,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Boston, Massachusetts',
            'sortBy': 'United States, Massachusetts, Boston',
            'localname': null,
            'placeType': 'Work',
            'description': `Attended a professional conference in Massachusetts' historic capital with my former coworker, Sally. Boston: where the history is old, the accents are strong, and the conference was, thankfully, indoors.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-71.05888, 42.360083,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Olive Branch, Mississippi',
            'sortBy': 'United States, Mississippi, Olive Branch',
            'localname': null,
            'placeType': 'Work',
            'description': `Attended The Nature Conservancy's Science Conference in October 2011, in what may be the most peaceful-sounding town name on this map.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-89.829532, 34.96176,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Saint Louis, Missouri',
            'sortBy': 'United States, Missouri, Saint Louis',
            'localname': null,
            'placeType': 'Travel',
            'description': `Missouri's second-largest city, visited on multiple occasions. Home of the Gateway Arch, which is exactly as wide as it is tall (630 feet), in case that ever comes up at trivia night.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-90.199404, 38.627003,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Omaha, Nebraska',
            'sortBy': 'United States, Nebraska, Omaha',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited family members during cross-country travels to Colorado. Omaha is often credited with inventing the Reuben sandwich, a claim New York would like to discuss.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-95.934503, 41.256537,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Las Vegas, Nevada',
            'sortBy': 'United States, Nevada, Las Vegas',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited Nevada's entertainment capital known for its casinos and resorts. What happens there stays there, which is why this description is so short.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-115.13983, 36.169941,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Albany, New York',
            'sortBy': 'United States, New York, Albany',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited this state capital during a travel excursion with Ute and Michael. Many people assume New York City is the capital of New York. Albany would like a word.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-73.755912, 42.651897,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'New York City, New York',
            'sortBy': 'United States, New York, New York City',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited for Broadway and Off-Broadway theatrical performances, the Statue of Liberty, and social engagements. On and off Broadway covers most of the ways to sit in the dark with strangers and enjoy it.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-74.005973, 40.712775,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Newburgh, New York',
            'sortBy': 'United States, New York, Newburgh',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited the Orange County Choppers showroom facility, made famous by the TV show American Chopper, where custom motorcycles were built and tempers were lost on camera.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-74.0392206, 41.5032087,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Oklahoma City, Oklahoma',
            'sortBy': 'United States, Oklahoma, Oklahoma City',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited colleagues from Raytheon Aerospace during US travels. Oklahoma City is where the parking meter was invented, in 1935, so you can thank it the next time you're feeding one.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-97.516428, 35.46756,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Houston, Texas',
            'sortBy': 'United States, Texas, Houston',
            'localname': null,
            'placeType': 'Travel',
            'description': `Visited Texas's largest city during family travels. "Houston" was the first word spoken from the surface of the Moon, which is more than most cities can say.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-95.369803, 29.760427,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Alexandria, Virginia',
            'sortBy': 'United States, Virginia, Alexandria',
            'localname': null,
            'placeType': 'Home',
            'description': `A historic city on the Potomac River, just south of Washington, DC. Its Old Town has brick sidewalks and 18th- and 19th-century architecture, so you can walk through history and, if you're not careful, trip over it.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-77.046921, 38.804836,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Arlington, Virginia',
            'sortBy': 'United States, Virginia, Arlington',
            'localname': null,
            'placeType': 'Work',
            'description': `Primary work location in the Washington, DC metropolitan area, where commuting teaches you that 10 miles is a unit of time, not distance.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-77.1123516, 38.8829587,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Strasburg, Virginia',
            'sortBy': 'United States, Virginia, Strasburg',
            'localname': null,
            'placeType': 'Travel',
            'description': `Small town in Virginia's Shenandoah Valley, visited during family travels. Not to be confused with Strasbourg, France, also on this map. We like our Strasburgs varied.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-78.3543833, 38.9926675,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Virginia Beach, Virginia',
            'sortBy': 'United States, Virginia, Virginia Beach',
            'localname': null,
            'placeType': 'Home',
            'description': `Former residence on Virginia's Atlantic coast, courtesy of a work transfer. As transfers go, "move to the beach" is hard to complain about.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-75.977985, 36.852926,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Charlotte Amalie, US Virgin Islands',
            'sortBy': 'US Virgin Islands, Charlotte Amalie',
            'localname': null,
            'placeType': 'Future',
            'description': `🤞 Future Location. The capital of the US Virgin Islands, known for its pristine beaches, turquoise waters, and Caribbean cuisine. As a US territory, it requires no passport for US citizens, so the only real obstacle is the airfare.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [-64.9391814, 18.3412971,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Hanoi, Vietnam',
            'sortBy': 'Vietnam, Hanoi',
            'localname': 'Hà Nội',
            'placeType': 'Future',
            'description': `🤞 Future Location. Vietnam's capital city, known for its centuries-old architecture and rich cultural heritage. The city has millions of motorbikes, so crossing the street is an art form: walk slowly, steadily, and with faith.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [105.83415, 21.02776,]
        }
    },
    {
        'type': 'Feature',
        'properties': {
            'place': 'Ho Chi Minh City/Saigon, Vietnam',
            'sortBy': 'Vietnam, Ho Chi Minh City/Saigon',
            'localname': 'Thành phố Hồ Chí Minh/Sài Gòn',
            'placeType': 'Future',
            'description': `🤞 Future Location. Vietnam's largest city. Particularly interested in exploring the Bùi Viện street area, famous for being loud, late, and lively.`
        },
        'geometry': {
            'type': 'Point',
            'coordinates': [106.62966, 10.82309,]
        }
    },
    ]
};

export default geoJson;
