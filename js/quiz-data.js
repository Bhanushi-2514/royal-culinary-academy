/* ============================================================
   ROYAL CULINARY ACADEMY — QUIZ QUESTION BANK
   js/quiz-data.js
   30 questions per cuisine (3 quizzes x 10 questions)

   The answer values use 0-based indexing, which is common in JavaScript:
   Ans 
0 = Option A (1st option)
1 = Option B (2nd option)
2 = Option C (3rd option)
3 = Option D (4th option)
============================================================ */

const QUIZ_BANK = {
  /* ============== INDIAN CUISINE ============== */
  "Indian Cuisine": {
    quiz1: {
      title: "History & Origins",
      questions: [
        {
          q: "Which ancient text contains some of the earliest references to food and dietary practices in India?",
          options: ["Arthashastra", "Rigveda", "Mahabharata", "Natya Shastra"],
          answer: 1,
          explain:
            "The Rigveda, among the oldest Vedic texts, contains some of the earliest mentions of food offerings and dietary customs in India.",
        },
        {
          q: "Which vegetarian ingredient originated in the Americas but became a staple in Indian cuisine after the 16th century?",
          options: ["Lentils", "Tomato", "Mustard Seeds", "Fenugreek"],
          answer: 1,
          explain:
            "Tomatoes are native to the Americas and were introduced to India by Portuguese traders after the 16th century, later becoming a kitchen staple.",
        },
        {
          q: "The spice trade from India's Malabar Coast was primarily driven by demand for which spice?",
          options: ["Turmeric", "Coriander", "Black Pepper", "Fennel"],
          answer: 2,
          explain:
            'Black pepper, once called "black gold", was the main spice European traders sought from India\'s Malabar Coast.',
        },
        {
          q: "Which Indian emperor's court is associated with the development of several rich culinary traditions that later influenced vegetarian dishes?",
          options: ["Ashoka", "Akbar", "Chandragupta Maurya", "Harsha"],
          answer: 1,
          explain:
            "Akbar's court was known for its rich culinary culture, blending Mughal and Indian traditions that shaped many vegetarian dishes.",
        },
        {
          q: "The traditional South Indian dish dosa is believed to have originated in which region?",
          options: ["Punjab", "Gujarat", "Karnataka", "Rajasthan"],
          answer: 2,
          explain:
            "Dosa is widely believed to have originated in the Karnataka region of South India before spreading across the south.",
        },
        {
          q: "Which ancient university helped document agricultural and food practices in early India?",
          options: ["Nalanda", "Oxford", "Takshashila", "Both A and C"],
          answer: 3,
          explain:
            "Both Nalanda and Takshashila were ancient centers of learning where texts on agriculture and food practices were documented.",
        },
        {
          q: "Which community is widely known for developing a rich vegetarian culinary tradition based on Ahimsa?",
          options: ["Rajputs", "Jains", "Mughals", "Parsis"],
          answer: 1,
          explain:
            "The Jain community follows strict vegetarianism rooted in Ahimsa (non-violence), producing one of India's richest vegetarian culinary traditions.",
        },
        {
          q: "Which famous chef became the first Indian woman to receive a Michelin Star?",
          options: [
            "Tarla Dalal",
            "Madhur Jaffrey",
            "Garima Arora",
            "Nita Mehta",
          ],
          answer: 2,
          explain:
            "Garima Arora became the first Indian woman chef to earn a Michelin star, for her restaurant Gaa in Bangkok.",
        },
        {
          q: "Who is often referred to as the 'First Celebrity Chef of India'?",
          options: [
            "Sanjeev Kapoor",
            "Tarla Dalal",
            "Vikas Khanna",
            "Ranveer Brar",
          ],
          answer: 1,
          explain:
            "Tarla Dalal is widely credited as India's first celebrity chef, popularizing home cooking through her cookbooks and TV shows.",
        },
        {
          q: "Which Indian chef won MasterChef India Season 1 and later became a well-known culinary personality?",
          options: [
            "Pankaj Bhadouria",
            "Garima Arora",
            "Shipra Khanna",
            "Ripu Daman Handa",
          ],
          answer: 0,
          explain:
            "Pankaj Bhadouria won the very first season of MasterChef India and went on to become a well-known culinary personality.",
        },
      ],
      badge: "History Explorer",
    },
    quiz2: {
      title: "Ingredients & Techniques",
      questions: [
        {
          q: "What is the primary ingredient used to make paneer?",
          options: ["Wheat Flour", "Milk", "Rice", "Lentils"],
          answer: 1,
          explain:
            "Paneer is a fresh cheese made by curdling milk with an acid like lemon juice or vinegar.",
        },
        {
          q: "What does the cooking technique 'tadka' involve?",
          options: [
            "Baking vegetables",
            "Tempering spices in hot oil or ghee",
            "Steaming rice",
            "Roasting bread",
          ],
          answer: 1,
          explain:
            "Tadka (tempering) means briefly frying whole or ground spices in hot oil or ghee to release their aroma before adding to a dish.",
        },
        {
          q: "Which lentil is commonly used to prepare traditional yellow dal?",
          options: ["Toor Dal", "Kidney Beans", "Chickpeas", "Soybeans"],
          answer: 0,
          explain:
            "Toor dal (split pigeon peas) is the classic base lentil for everyday yellow dal across most Indian households.",
        },
        {
          q: "What is the purpose of fermenting dosa batter?",
          options: [
            "To increase sweetness",
            "To improve texture and flavor",
            "To remove color",
            "To reduce volume",
          ],
          answer: 1,
          explain:
            "Fermentation develops the batter's tangy flavor and light, airy texture, and also aids digestibility.",
        },
        {
          q: "Which spice gives turmeric its characteristic yellow color?",
          options: ["Curcumin", "Capsaicin", "Piperine", "Eugenol"],
          answer: 0,
          explain:
            "Curcumin is the natural pigment compound in turmeric responsible for its bright yellow-orange color.",
        },
        {
          q: "Which ingredient is essential in making traditional Gujarati khaman?",
          options: [
            "Semolina",
            "Gram Flour (Besan)",
            "Rice Flour",
            "Corn Flour",
          ],
          answer: 1,
          explain:
            "Khaman is a steamed, spongy snack made primarily from gram flour (besan) batter.",
        },
        {
          q: "Which cooking method is commonly used for preparing tandoori vegetables?",
          options: [
            "Pressure Cooking",
            "Deep Frying",
            "High-Heat Roasting",
            "Boiling",
          ],
          answer: 2,
          explain:
            "Tandoori cooking uses intense, high-heat roasting inside a clay tandoor to char and cook food quickly.",
        },
        {
          q: "What is 'ghee'?",
          options: [
            "Fermented Yogurt",
            "Clarified Butter",
            "Coconut Milk",
            "Mustard Paste",
          ],
          answer: 1,
          explain:
            "Ghee is butter that has been simmered to remove milk solids and water, leaving pure clarified butterfat.",
        },
        {
          q: "Which spice is known as 'hing' in Indian cuisine?",
          options: ["Cardamom", "Asafoetida", "Cinnamon", "Clove"],
          answer: 1,
          explain:
            "Hing is the Hindi name for asafoetida, a pungent resin used sparingly to add a savory, umami depth to dishes.",
        },
        {
          q: "Which ingredient is commonly used as a natural souring agent in many Indian dishes?",
          options: ["Tamarind", "Sugar", "Cashew", "Saffron"],
          answer: 0,
          explain:
            "Tamarind pulp is a common natural souring agent, adding tangy flavor to curries, chutneys, and sambar.",
        },
      ],
      badge: "Spice Specialist",
    },
    quiz3: {
      title: "Dishes, Culture & Etiquette",
      questions: [
        {
          q: "Which vegetarian dish is made from spinach and paneer?",
          options: ["Chole Bhature", "Palak Paneer", "Poha", "Upma"],
          answer: 1,
          explain:
            "Palak Paneer combines a smooth spinach (palak) gravy with cubes of paneer cheese.",
        },
        {
          q: "Which Indian snack is famous for its crispy texture and potato filling?",
          options: ["Idli", "Samosa", "Kheer", "Rasmalai"],
          answer: 1,
          explain:
            "The samosa is a deep-fried pastry famous for its crispy shell and spiced potato filling.",
        },
        {
          q: "Which South Indian dish is steamed and made from fermented rice batter?",
          options: ["Idli", "Paratha", "Puri", "Kachori"],
          answer: 0,
          explain:
            "Idli is a soft, steamed cake made from a fermented rice and lentil batter, a South Indian breakfast staple.",
        },
        {
          q: "Which bread is typically cooked in a tandoor?",
          options: ["Naan", "Pav", "Bun", "Croissant"],
          answer: 0,
          explain:
            "Naan is a leavened flatbread traditionally baked on the hot inner walls of a tandoor.",
        },
        {
          q: "What is the main ingredient in chole?",
          options: ["Kidney Beans", "Chickpeas", "Lentils", "Peas"],
          answer: 1,
          explain:
            "Chole is a spiced chickpea curry, chickpeas being its defining ingredient.",
        },
        {
          q: "Traditionally, many Indians eat food using:",
          options: ["Chopsticks", "Hands", "Fork Only", "Knife Only"],
          answer: 1,
          explain:
            "Eating with the right hand is a long-standing tradition in much of India, believed to connect the senses to the meal.",
        },
        {
          q: "Which dessert is made by cooking rice in milk and sugar?",
          options: ["Jalebi", "Kheer", "Halwa", "Ladoo"],
          answer: 1,
          explain:
            "Kheer is a creamy rice pudding made by slow-cooking rice in sweetened milk.",
        },
        {
          q: "During Indian meals, guests are traditionally encouraged to:",
          options: [
            "Leave Immediately",
            "Eat Quickly",
            "Accept Hospitality and Additional Servings",
            "Eat Standing Up",
          ],
          answer: 2,
          explain:
            "Indian hosting culture places strong emphasis on hospitality, and guests are traditionally urged to accept second helpings.",
        },
        {
          q: "Which popular Indian street food consists of hollow crispy puris filled with flavored water?",
          options: ["Vada Pav", "Bhel Puri", "Pani Puri", "Dabeli"],
          answer: 2,
          explain:
            "Pani Puri consists of hollow crispy shells filled with spiced, tangy flavored water — a beloved street food.",
        },
        {
          q: "Which festival is especially associated with sharing sweets and snacks across India?",
          options: ["Holi", "Diwali", "Onam", "Pongal"],
          answer: 1,
          explain:
            "Diwali, the festival of lights, is especially known across India for the widespread exchange of sweets and snacks.",
        },
      ],
      badge: "Culture Expert",
    },
    masterBadge: "Indian Cuisine Master",
  },

  /* ============== ITALIAN CUISINE ============== */
  "Italian Cuisine": {
    quiz1: {
      title: "History & Origins",
      questions: [
        {
          q: "Which ancient civilization heavily influenced early Italian culinary traditions through trade and conquest?",
          options: [
            "The Greeks",
            "The Romans",
            "The Egyptians",
            "The Persians",
          ],
          answer: 1,
          explain:
            "The Romans' extensive trade networks and culinary innovations laid much of the foundation for Italian cuisine.",
        },
        {
          q: "Which New World ingredient, now central to Italian cooking, arrived in Italy only after the 16th century?",
          options: ["Basil", "Tomato", "Olive Oil", "Garlic"],
          answer: 1,
          explain:
            "Like in India, the tomato arrived in Italy from the Americas after the 16th century and eventually became central to Italian cooking.",
        },
        {
          q: "The Italian region of Naples is historically credited as the birthplace of which iconic dish?",
          options: ["Lasagna", "Pizza", "Risotto", "Tiramisu"],
          answer: 1,
          explain:
            "Naples is historically credited as the birthplace of pizza, particularly the classic Margherita style.",
        },
        {
          q: "Which medieval Italian city-state was a major hub for the spice trade that shaped Italian cuisine?",
          options: ["Florence", "Venice", "Milan", "Turin"],
          answer: 1,
          explain:
            "Venice's powerful maritime trade network made it a major hub for spices entering Europe, shaping Italian cuisine.",
        },
        {
          q: "The Italian region of Emilia-Romagna is historically famous for which two products?",
          options: [
            "Olive Oil and Wine",
            "Parmesan Cheese and Balsamic Vinegar",
            "Truffles and Honey",
            "Saffron and Rice",
          ],
          answer: 1,
          explain:
            "Emilia-Romagna is the historic home of Parmigiano-Reggiano cheese and traditional balsamic vinegar.",
        },
        {
          q: "Which family's patronage during the Renaissance helped elevate Italian cuisine to refined dining?",
          options: ["The Borgias", "The Medici", "The Sforza", "The Visconti"],
          answer: 1,
          explain:
            "The Medici family's patronage during the Renaissance helped elevate Italian dining into a refined art form.",
        },
        {
          q: "Pasta is widely believed to have been popularized in Italy through trade connections with which region?",
          options: ["China", "India", "The Middle East", "Africa"],
          answer: 2,
          explain:
            "Historical trade connections with the Middle East are widely credited with helping popularize pasta in Italy.",
        },
        {
          q: "Which famous Italian chef is credited with modernizing Italian fine dining on the global stage?",
          options: [
            "Massimo Bottura",
            "Gordon Ramsay",
            "Jamie Oliver",
            "Wolfgang Puck",
          ],
          answer: 0,
          explain:
            "Massimo Bottura is internationally recognized for modernizing Italian fine dining while honoring its traditions.",
        },
        {
          q: "Which Italian-American chef is widely credited with popularizing authentic Italian cuisine in the United States?",
          options: [
            "Lidia Bastianich",
            "Mario Batali",
            "Giada De Laurentiis",
            "All of the above",
          ],
          answer: 3,
          explain:
            "Lidia Bastianich, Mario Batali, and Giada De Laurentiis all played major roles in popularizing authentic Italian cuisine in America.",
        },
        {
          q: "Which Italian chef became the first woman to receive three Michelin stars at her own restaurant?",
          options: [
            "Nadia Santini",
            "Antonia Klugmann",
            "Cristina Bowerman",
            "Viviana Varese",
          ],
          answer: 0,
          explain:
            "Nadia Santini became the first woman to earn three Michelin stars at her own restaurant, Dal Pescatore.",
        },
      ],
      badge: "History Explorer",
    },
    quiz2: {
      title: "Ingredients & Techniques",
      questions: [
        {
          q: "What is the primary ingredient used to make traditional mozzarella?",
          options: [
            "Goat Milk",
            "Buffalo or Cow Milk",
            "Sheep Milk",
            "Almond Milk",
          ],
          answer: 1,
          explain:
            "Traditional mozzarella is made from buffalo or cow's milk, with buffalo mozzarella considered the classic original.",
        },
        {
          q: "What does the Italian cooking technique 'soffritto' involve?",
          options: [
            "Deep frying vegetables",
            "Slow-cooking onion, celery, and carrot",
            "Boiling pasta",
            "Baking bread",
          ],
          answer: 1,
          explain:
            "Soffritto is a flavorful base created by gently cooking onion, celery, and carrot in olive oil.",
        },
        {
          q: "Which flour is traditionally used to make authentic Neapolitan pizza dough?",
          options: [
            "All-Purpose Flour",
            "'00' Flour",
            "Whole Wheat Flour",
            "Rice Flour",
          ],
          answer: 1,
          explain:
            "Finely milled '00' flour gives authentic Neapolitan pizza dough its characteristic soft, elastic texture.",
        },
        {
          q: "What is the purpose of 'al dente' cooking for pasta?",
          options: [
            "To make it very soft",
            "To keep a firm bite in the center",
            "To remove starch",
            "To add sweetness",
          ],
          answer: 1,
          explain:
            "Cooking pasta al dente keeps a firm bite at the center, giving better texture and preventing mushiness.",
        },
        {
          q: "Which ingredient gives traditional pesto its signature green color and flavor?",
          options: ["Parsley", "Basil", "Spinach", "Mint"],
          answer: 1,
          explain:
            "Fresh basil leaves give traditional pesto its vibrant green color and signature aromatic flavor.",
        },
        {
          q: "Which cheese is essential in making authentic tiramisu?",
          options: ["Ricotta", "Mascarpone", "Mozzarella", "Pecorino"],
          answer: 1,
          explain:
            "Mascarpone, a rich Italian cream cheese, gives tiramisu its signature creamy texture.",
        },
        {
          q: "Which cooking method is traditionally used for risotto to achieve its creamy texture?",
          options: [
            "Boiling and draining",
            "Gradual broth addition while stirring",
            "Pressure cooking",
            "Baking",
          ],
          answer: 1,
          explain:
            "Risotto gets its creaminess from slowly adding warm broth while stirring, releasing starch from the rice.",
        },
        {
          q: "Which ingredient is commonly used in vegetarian Italian ragù as a meat substitute?",
          options: ["Mushrooms", "Sugar", "Butter", "Milk"],
          answer: 0,
          explain:
            "Mushrooms provide an umami-rich flavor and texture often used in vegetarian ragù sauces.",
        },
        {
          q: "Which vinegar, aged in wooden barrels, is a prized ingredient from Modena?",
          options: [
            "Red Wine Vinegar",
            "Balsamic Vinegar",
            "White Vinegar",
            "Apple Cider Vinegar",
          ],
          answer: 1,
          explain:
            "Balsamic vinegar aged in wooden barrels is a prized specialty product of Modena, Italy.",
        },
        {
          q: "Which oil is considered the foundation of traditional Italian cooking?",
          options: ["Mustard Oil", "Sunflower Oil", "Olive Oil", "Sesame Oil"],
          answer: 2,
          explain:
            "Extra virgin olive oil is one of the most important ingredients in Italian cuisine.",
        },
      ],
      badge: "Technique Specialist",
    },
    quiz3: {
      title: "Dishes, Culture & Etiquette",
      questions: [
        {
          q: "Which Italian dish is made with layers of pasta, vegetables, sauce, and cheese baked together?",
          options: ["Gnocchi", "Lasagna", "Risotto", "Polenta"],
          answer: 1,
          explain:
            "Vegetable lasagna is a classic Italian baked dish layered with pasta sheets, vegetables, sauce, and cheese.",
        },
        {
          q: "Which Italian appetizer typically features bread topped with tomatoes, garlic, and basil?",
          options: ["Bruschetta", "Caprese", "Antipasto", "Focaccia"],
          answer: 0,
          explain:
            "Bruschetta is grilled bread rubbed with garlic and topped with tomatoes, basil, and olive oil.",
        },
        {
          q: "Which dish is made from small potato dumplings?",
          options: ["Risotto", "Gnocchi", "Polenta", "Orzo"],
          answer: 1,
          explain:
            "Gnocchi are soft dumplings traditionally made from potato, flour, and egg.",
        },
        {
          q: "Which Italian bread is famous for its olive-oil rich, airy texture?",
          options: ["Ciabatta", "Focaccia", "Baguette", "Pita"],
          answer: 1,
          explain:
            "Focaccia is a flat, oven-baked bread known for its generous olive oil and light, airy crumb.",
        },
        {
          q: "What is the main ingredient in classic Caprese salad besides mozzarella and basil?",
          options: ["Cucumber", "Tomato", "Bell Pepper", "Avocado"],
          answer: 1,
          explain:
            "Classic Caprese salad pairs fresh tomato slices with mozzarella and basil.",
        },
        {
          q: "Traditional Italian meals are usually served as:",
          options: [
            "One large course",
            "Multiple courses",
            "Buffet only",
            "Fast food style",
          ],
          answer: 1,
          explain:
            "Italian meals traditionally include multiple courses from antipasto to dessert.",
        },
        {
          q: "Which dessert consists of coffee-soaked ladyfingers layered with mascarpone cream?",
          options: ["Panna Cotta", "Tiramisu", "Cannoli", "Gelato"],
          answer: 1,
          explain:
            "Tiramisu layers coffee-soaked ladyfingers with sweetened mascarpone cream, dusted with cocoa.",
        },
        {
          q: "In Italian dining culture, it is considered polite to:",
          options: [
            "Rush through the meal",
            "Savor each course slowly",
            "Skip the appetizer always",
            "Eat standing up",
          ],
          answer: 1,
          explain:
            "Italian dining culture favors a relaxed pace, savoring each course rather than rushing through the meal.",
        },
        {
          q: "Which Sicilian dessert consists of a fried pastry shell filled with sweet ricotta?",
          options: ["Tiramisu", "Cannoli", "Panna Cotta", "Zeppole"],
          answer: 1,
          explain:
            "Cannoli are Sicilian fried pastry shells filled with sweetened ricotta cream.",
        },
        {
          q: "Which Italian festival is especially associated with feasting and traditional regional dishes?",
          options: [
            "Ferragosto",
            "Carnevale",
            "La Festa della Repubblica",
            "All of the above",
          ],
          answer: 3,
          explain:
            "Ferragosto, Carnevale, and La Festa della Repubblica are all Italian celebrations closely tied to traditional feasting.",
        },
      ],
      badge: "Culture Expert",
    },
    masterBadge: "Italian Cuisine Master",
  },

  /* ============== CHINESE CUISINE ============== */
  "Chinese Cuisine": {
    quiz1: {
      title: "History & Origins",
      questions: [
        {
          q: "Which ancient Chinese philosophy emphasizes balance of flavors and is foundational to Chinese cooking?",
          options: ["Confucianism", "Yin and Yang", "Legalism", "Taoism only"],
          answer: 1,
          explain:
            "The concept of Yin and Yang, representing balance, underlies the harmony of flavors and ingredients in Chinese cooking.",
        },
        {
          q: "The use of chopsticks in Chinese dining dates back to which dynasty?",
          options: [
            "Qin Dynasty",
            "Shang Dynasty",
            "Ming Dynasty",
            "Tang Dynasty",
          ],
          answer: 1,
          explain:
            "Chopsticks are believed to date back to the Shang Dynasty, making them one of the oldest utensils still in everyday use.",
        },
        {
          q: "Which trade route helped introduce many spices and ingredients into Chinese cuisine?",
          options: [
            "The Silk Road",
            "The Spice Route",
            "The Amber Road",
            "The Tea Horse Road",
          ],
          answer: 0,
          explain:
            "The Silk Road connected China to distant regions, introducing many new spices and ingredients over centuries.",
        },
        {
          q: "Which Chinese region is historically known as the birthplace of dim sum culture?",
          options: ["Beijing", "Sichuan", "Guangdong (Canton)", "Shanghai"],
          answer: 2,
          explain:
            "Dim sum culture is historically rooted in Guangdong (Canton), especially its teahouse traditions.",
        },
        {
          q: "The wok, a staple cooking vessel in Chinese kitchens, has been used for how long, approximately?",
          options: ["200 years", "500 years", "Over 2,000 years", "100 years"],
          answer: 2,
          explain:
            "The wok has been a central cooking vessel in Chinese kitchens for over 2,000 years.",
        },
        {
          q: "Which Chinese emperor's reign is associated with significant advancements in royal court cuisine?",
          options: [
            "Qin Shi Huang",
            "Kangxi Emperor",
            "Han Wudi",
            "All of the above",
          ],
          answer: 3,
          explain:
            "Qin Shi Huang, the Kangxi Emperor, and Han Wudi are all associated with notable developments in Chinese royal court cuisine.",
        },
        {
          q: "Soy sauce fermentation techniques in China date back over how many years?",
          options: ["500", "1,000", "2,000", "3,000"],
          answer: 2,
          explain:
            "Soy sauce fermentation techniques in China trace back over 2,000 years.",
        },
        {
          q: "Which world-renowned chef helped popularize authentic Sichuan cuisine internationally?",
          options: [
            "Fuchsia Dunlop",
            "Martin Yan",
            "Ken Hom",
            "All of the above",
          ],
          answer: 3,
          explain:
            "Fuchsia Dunlop, Martin Yan, and Ken Hom have all played major roles in bringing authentic Sichuan cuisine to global audiences.",
        },
        {
          q: "Which Hong Kong-born chef is famous for popularizing Cantonese cuisine on global television?",
          options: ["Martin Yan", "Ming Tsai", "Kylie Kwong", "Susur Lee"],
          answer: 0,
          explain:
            "Martin Yan, born in Guangzhou and raised partly in Hong Kong, became famous for popularizing Cantonese cooking on television.",
        },
        {
          q: "Which Chinese-American chef became widely known for fusion cooking blending Chinese and Western styles?",
          options: ["Susur Lee", "Ming Tsai", "Martin Yan", "Both A and B"],
          answer: 3,
          explain:
            "Both Susur Lee and Ming Tsai are well known for blending Chinese and Western culinary styles.",
        },
      ],
      badge: "History Explorer",
    },
    quiz2: {
      title: "Ingredients & Techniques",
      questions: [
        {
          q: "What is the primary ingredient used to make traditional tofu?",
          options: ["Rice", "Soybeans", "Mung Beans", "Wheat"],
          answer: 1,
          explain:
            "Tofu is made by curdling fresh soy milk and pressing the curds into blocks.",
        },
        {
          q: "What does the technique 'stir-frying' primarily rely on?",
          options: [
            "Low heat, slow cooking",
            "High heat, quick cooking with constant movement",
            "Steaming with no oil",
            "Deep frying only",
          ],
          answer: 1,
          explain:
            "Stir-frying uses very high heat and constant tossing to cook ingredients quickly while keeping them crisp.",
        },
        {
          q: "Which sauce is fundamental to most Cantonese stir-fry dishes?",
          options: ["Soy Sauce", "Ketchup", "Mayonnaise", "Mustard Sauce"],
          answer: 0,
          explain:
            "Soy sauce is the backbone seasoning of most Cantonese stir-fry dishes.",
        },
        {
          q: "What is the purpose of 'velveting' meat in Chinese cooking?",
          options: [
            "To add color",
            "To keep meat tender and silky when cooked",
            "To add sweetness",
            "To remove fat",
          ],
          answer: 1,
          explain:
            "Velveting coats meat in a light starch-and-egg-white mixture, keeping it tender and silky when cooked at high heat.",
        },
        {
          q: "Which ingredient gives Sichuan cuisine its signature numbing spiciness?",
          options: [
            "Black Pepper",
            "Sichuan Peppercorn",
            "Chili Powder",
            "Ginger",
          ],
          answer: 1,
          explain:
            "Sichuan peppercorn produces the distinctive tingling, numbing sensation (málà) unique to Sichuan cuisine.",
        },
        {
          q: "Which starch is commonly used to thicken Chinese sauces?",
          options: ["Wheat Flour", "Cornstarch", "Rice Flour", "Potato Starch"],
          answer: 1,
          explain:
            "Cornstarch mixed with water is the standard thickener for glossy Chinese sauces.",
        },
        {
          q: "Which cooking method is traditionally used to prepare dim sum dumplings?",
          options: ["Deep Frying", "Steaming", "Grilling", "Boiling only"],
          answer: 1,
          explain:
            "Most classic dim sum dumplings are gently cooked by steaming in bamboo baskets.",
        },
        {
          q: "What is 'hoisin sauce' primarily used for?",
          options: [
            "As a dipping sauce and glaze with sweet-savory flavor",
            "As a soup base",
            "As a dessert syrup",
            "As a salad dressing",
          ],
          answer: 0,
          explain:
            "Hoisin sauce's thick, sweet-savory profile makes it popular as a dipping sauce and glaze.",
        },
        {
          q: "Which fermented ingredient is essential in authentic Chinese black bean sauce?",
          options: [
            "Fermented Black Soybeans",
            "Fermented Rice",
            "Fermented Tofu",
            "Fermented Cabbage",
          ],
          answer: 0,
          explain:
            "Chinese black bean sauce gets its deep umami flavor from fermented black soybeans (douchi).",
        },
        {
          q: "Which technique describes preparing ingredients into uniform small pieces before cooking?",
          options: [
            "Mise en Place",
            "Knife Skills (Dao Gong)",
            "Marinating",
            "Blanching",
          ],
          answer: 1,
          explain:
            "Dao Gong, or knife skills, refers to the precise cutting techniques central to Chinese food preparation.",
        },
      ],
      badge: "Technique Specialist",
    },
    quiz3: {
      title: "Dishes, Culture & Etiquette",
      questions: [
        {
          q: "Which dish consists of small steamed or fried dumplings served in bamboo baskets?",
          options: ["Spring Rolls", "Dim Sum", "Wontons", "Bao"],
          answer: 1,
          explain:
            "Dim sum refers to the wide variety of small steamed or fried dishes traditionally served in bamboo baskets.",
        },
        {
          q: "Which iconic Sichuan dish is known for its spicy, numbing tofu and minced meat?",
          options: [
            "Kung Pao Chicken",
            "Mapo Tofu",
            "Sweet and Sour Pork",
            "Hot Pot",
          ],
          answer: 1,
          explain:
            "Mapo Tofu is a signature Sichuan dish combining silky tofu and minced meat in a spicy, numbing sauce.",
        },
        {
          q: "Which dish features thin noodles served in a savory broth with toppings?",
          options: ["Fried Rice", "Noodle Soup (Mian)", "Congee", "Dumplings"],
          answer: 1,
          explain:
            "Mian (noodle soup) features noodles served in a flavorful broth, often with meat or vegetable toppings.",
        },
        {
          q: "Which steamed bun, often filled with pork, is a popular Cantonese dim sum item?",
          options: ["Spring Roll", "Char Siu Bao", "Egg Tart", "Wonton"],
          answer: 1,
          explain:
            "Char Siu Bao is a fluffy steamed bun filled with sweet barbecued pork, a dim sum favorite.",
        },
        {
          q: "What is the main ingredient in traditional congee?",
          options: ["Wheat", "Rice", "Corn", "Millet"],
          answer: 1,
          explain:
            "Congee is a soft, savory rice porridge made by slow-simmering rice in a large amount of water or broth.",
        },
        {
          q: "Traditionally, in Chinese dining culture, dishes are typically served:",
          options: [
            "One course per person",
            "Family-style and shared",
            "Only as individual plates",
            "As a buffet only",
          ],
          answer: 1,
          explain:
            "Chinese meals are traditionally served family-style, with shared dishes placed at the center of the table.",
        },
        {
          q: "Which communal cooking style involves diners cooking ingredients in a simmering pot at the table?",
          options: ["Stir Fry Bar", "Hot Pot", "Dim Sum", "Wok Cooking"],
          answer: 1,
          explain:
            "Hot Pot involves diners cooking their own ingredients together in a simmering pot at the table.",
        },
        {
          q: "In Chinese dining etiquette, it is considered polite to:",
          options: [
            "Finish every grain of rice",
            "Leave a little food to show abundance",
            "Eat as fast as possible",
            "Never use chopsticks",
          ],
          answer: 1,
          explain:
            "Leaving a small amount of food traditionally signals that the host provided more than enough — a sign of abundance.",
        },
        {
          q: "Which dish symbolizes good fortune and is traditionally eaten during Chinese New Year?",
          options: [
            "Spring Rolls",
            "Dumplings (Jiaozi)",
            "Fried Rice",
            "Noodles",
          ],
          answer: 1,
          explain:
            "Dumplings (jiaozi), shaped like ancient gold ingots, symbolize wealth and good fortune during Chinese New Year.",
        },
        {
          q: "Which festival is especially associated with mooncakes and family reunions in Chinese culture?",
          options: [
            "Spring Festival",
            "Mid-Autumn Festival",
            "Dragon Boat Festival",
            "Lantern Festival",
          ],
          answer: 1,
          explain:
            "The Mid-Autumn Festival is celebrated with mooncakes and family gatherings under the full moon.",
        },
      ],
      badge: "Culture Expert",
    },
    masterBadge: "Chinese Cuisine Master",
  },

  /* ============== CONTINENTAL CUISINE ============== */
  "Continental Cuisine": {
    quiz1: {
      title: "History & Origins",
      questions: [
        {
          q: "The term 'Continental Cuisine' broadly refers to culinary traditions originating from which region?",
          options: ["East Asia", "Europe", "South America", "Africa"],
          answer: 1,
          explain:
            '"Continental Cuisine" broadly refers to culinary traditions from continental Europe.',
        },
        {
          q: "Which French culinary figure is widely regarded as the father of modern haute cuisine?",
          options: [
            "Paul Bocuse",
            "Auguste Escoffier",
            "Julia Child",
            "Gordon Ramsay",
          ],
          answer: 1,
          explain:
            "Auguste Escoffier is widely regarded as the father of modern haute cuisine, having modernized and systemized French cooking.",
        },
        {
          q: "Which European country's culinary traditions heavily influenced fine dining service standards globally?",
          options: ["Germany", "France", "Spain", "Portugal"],
          answer: 1,
          explain:
            "French culinary traditions set the global standard for formal fine dining service.",
        },
        {
          q: "The codification of classical French sauces (the 'mother sauces') is credited to which chef?",
          options: [
            "Escoffier",
            "Marie-Antoine Carême",
            "Bocuse",
            "Both A and B",
          ],
          answer: 3,
          explain:
            "Both Marie-Antoine Carême and Auguste Escoffier are credited with codifying the classical French mother sauces.",
        },
        {
          q: "Which European trade routes historically brought spices into continental cooking traditions?",
          options: [
            "The Silk Road only",
            "Maritime spice trade routes",
            "The Amber Road only",
            "None of these",
          ],
          answer: 1,
          explain:
            "Maritime spice trade routes, pioneered by European explorers, brought spices into continental cooking traditions.",
        },
        {
          q: "Which European royal court is historically associated with elevating culinary presentation to an art form?",
          options: [
            "The Romanovs",
            "The French Royal Court",
            "The British Monarchy",
            "All of the above",
          ],
          answer: 3,
          explain:
            "The Romanovs, French Royal Court, and British Monarchy all contributed to elevating culinary presentation as an art form.",
        },
        {
          q: "Which culinary movement, originating in France, emphasized lighter, fresher cooking over heavy classical methods?",
          options: [
            "Nouvelle Cuisine",
            "Slow Food",
            "Molecular Gastronomy",
            "Farm-to-Table",
          ],
          answer: 0,
          explain:
            "Nouvelle Cuisine emerged in France to favor lighter, fresher preparations over heavy classical techniques.",
        },
        {
          q: "Which globally renowned chef is known for pioneering modern French fine dining techniques?",
          options: [
            "Paul Bocuse",
            "Wolfgang Puck",
            "Nobu Matsuhisa",
            "Heston Blumenthal",
          ],
          answer: 0,
          explain:
            "Paul Bocuse was a pioneering figure in modernizing French fine dining techniques for the global stage.",
        },
        {
          q: "Which female chef became one of the most influential figures in bringing French cooking techniques to American audiences?",
          options: [
            "Julia Child",
            "Ina Garten",
            "Martha Stewart",
            "Rachael Ray",
          ],
          answer: 0,
          explain:
            "Julia Child famously introduced French cooking techniques to American home cooks through her books and television show.",
        },
        {
          q: "Which British chef is internationally known for pioneering molecular gastronomy techniques in continental cooking?",
          options: [
            "Gordon Ramsay",
            "Heston Blumenthal",
            "Jamie Oliver",
            "Marco Pierre White",
          ],
          answer: 1,
          explain:
            "Heston Blumenthal is internationally known for pioneering molecular gastronomy techniques in British fine dining.",
        },
      ],
      badge: "History Explorer",
    },
    quiz2: {
      title: "Ingredients & Techniques",
      questions: [
        {
          q: "What is the base of a classical French roux, used to thicken sauces?",
          options: [
            "Cornstarch and water",
            "Butter and flour",
            "Cream and eggs",
            "Oil and rice flour",
          ],
          answer: 1,
          explain:
            "A classical roux is made by cooking equal parts butter and flour together to thicken sauces.",
        },
        {
          q: "What does the technique 'sauté' mean?",
          options: [
            "Slow-boil in liquid",
            "Quick-cook in a small amount of fat over high heat",
            "Steam without fat",
            "Deep fry in oil",
          ],
          answer: 1,
          explain:
            "Sautéing means quickly cooking food in a small amount of fat over high heat, tossing or stirring frequently.",
        },
        {
          q: "Which of the five classical French mother sauces is tomato-based?",
          options: ["Béchamel", "Velouté", "Sauce Tomate", "Hollandaise"],
          answer: 2,
          explain:
            "Sauce Tomate is the tomato-based sauce among the five classical French mother sauces.",
        },
        {
          q: "What is the purpose of 'deglazing' a pan after searing meat?",
          options: [
            "To clean the pan only",
            "To lift browned bits and create a flavorful sauce base",
            "To cool the pan quickly",
            "To remove excess fat",
          ],
          answer: 1,
          explain:
            "Deglazing lifts the flavorful browned bits left in a pan after searing, using liquid to build a rich sauce base.",
        },
        {
          q: "Which dairy-based sauce is made from butter, egg yolks, and lemon juice?",
          options: ["Béchamel", "Hollandaise", "Velouté", "Espagnole"],
          answer: 1,
          explain:
            "Hollandaise is an emulsified sauce made from butter, egg yolks, and lemon juice.",
        },
        {
          q: "Which technique describes slow-cooking meat in liquid at low temperature for tenderness?",
          options: ["Braising", "Searing", "Grilling", "Blanching"],
          answer: 0,
          explain:
            "Braising cooks meat slowly in liquid at low temperature, breaking down connective tissue for tenderness.",
        },
        {
          q: "What is 'mise en place'?",
          options: [
            "A type of sauce",
            "The preparation and organization of ingredients before cooking",
            "A French dessert",
            "A plating style",
          ],
          answer: 1,
          explain:
            "Mise en place means having all ingredients prepared and organized before cooking begins.",
        },
        {
          q: "Which technique involves cooking food gently in fat below its smoke point?",
          options: ["Confit", "Roasting", "Grilling", "Blanching"],
          answer: 0,
          explain:
            "Confit involves slowly cooking food submerged in fat kept below its smoke point, for a tender result.",
        },
        {
          q: "Which European technique uses a water bath for gentle, even cooking?",
          options: [
            "Bain-marie",
            "Sous Vide only",
            "Poaching only",
            "Steaming only",
          ],
          answer: 0,
          explain:
            "A bain-marie (water bath) provides gentle, even heat for delicate cooking or melting.",
        },
        {
          q: "Which ingredient is essential for making classical French stock (fond)?",
          options: [
            "Bones, vegetables, and aromatics simmered slowly",
            "Cream and butter",
            "Flour and water",
            "Pre-made bouillon cubes only",
          ],
          answer: 0,
          explain:
            "Classical French stock (fond) is built by slowly simmering bones, vegetables, and aromatics together.",
        },
      ],
      badge: "Technique Specialist",
    },
    quiz3: {
      title: "Dishes, Culture & Etiquette",
      questions: [
        {
          q: "Which French dish consists of thin slices of beef cooked in red wine with mushrooms and onions?",
          options: [
            "Coq au Vin",
            "Beef Bourguignon",
            "Ratatouille",
            "Cassoulet",
          ],
          answer: 1,
          explain:
            "Beef Bourguignon is a French classic of beef braised in red wine with mushrooms and onions.",
        },
        {
          q: "Which dish is a French vegetable stew typically made with eggplant, zucchini, and tomatoes?",
          options: ["Ratatouille", "Bouillabaisse", "Cassoulet", "Niçoise"],
          answer: 0,
          explain:
            "Ratatouille is a rustic French vegetable stew of eggplant, zucchini, and tomatoes.",
        },
        {
          q: "Which Italian-influenced continental dish features layered pasta sheets, sauce, and cheese?",
          options: ["Risotto", "Lasagna", "Gnocchi", "Polenta"],
          answer: 1,
          explain:
            "Lasagna, though Italian in origin, is often included in continental menus for its layered pasta, sauce, and cheese.",
        },
        {
          q: "Which classical dessert is a baked custard topped with a hard caramelized sugar layer?",
          options: ["Panna Cotta", "Crème Brûlée", "Tiramisu", "Mousse"],
          answer: 1,
          explain:
            "Crème Brûlée is a baked custard topped with a hard, caramelized sugar crust.",
        },
        {
          q: "What is the main ingredient in a classic Caesar salad?",
          options: ["Romaine Lettuce", "Spinach", "Arugula", "Kale"],
          answer: 0,
          explain:
            "Romaine lettuce is the traditional base of a classic Caesar salad.",
        },
        {
          q: "In formal continental dining etiquette, cutlery is traditionally used:",
          options: [
            "From outside in, course by course",
            "Randomly, any piece first",
            "Only a fork for everything",
            "Only as needed at the very end",
          ],
          answer: 0,
          explain:
            "Formal dining etiquette uses cutlery from the outside in, matching each course as the meal progresses.",
        },
        {
          q: "Which French dessert features delicate choux pastry filled with cream and topped with icing?",
          options: ["Éclair", "Macaron", "Soufflé", "Tarte Tatin"],
          answer: 0,
          explain:
            "An éclair is made from choux pastry, filled with cream and typically topped with icing.",
        },
        {
          q: "In continental fine dining, it is considered polite to:",
          options: [
            "Rush through each course",
            "Pace the meal and converse between courses",
            "Finish the entire meal in silence",
            "Skip courses freely",
          ],
          answer: 1,
          explain:
            "Fine dining etiquette favors pacing the meal and enjoying conversation between courses rather than rushing.",
        },
        {
          q: "Which French seafood stew is traditionally associated with the port city of Marseille?",
          options: ["Bouillabaisse", "Velouté", "Consommé", "Bisque"],
          answer: 0,
          explain:
            "Bouillabaisse is a traditional seafood stew associated with the port city of Marseille.",
        },
        {
          q: "Which European festive dish, a slow-cooked bean and meat casserole, originates from southern France?",
          options: ["Cassoulet", "Ratatouille", "Paella", "Risotto"],
          answer: 0,
          explain:
            "Cassoulet is a hearty slow-cooked casserole of beans and meat, originating in southern France.",
        },
      ],
      badge: "Culture Expert",
    },
    masterBadge: "Continental Cuisine Master",
  },
};

/* Fallback for any cuisine not in the bank */
function getQuizBank(cuisine) {
  return QUIZ_BANK[cuisine] || QUIZ_BANK["Continental Cuisine"];
}

module.exports = { QUIZ_BANK, getQuizBank };