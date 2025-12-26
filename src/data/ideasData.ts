// src/data/ideasData.ts

export type CraftIdea = {
  title: string;
  steps: string[];
  details: string; // ← New field: 2-3 paragraphs of easy instructions
  price?: string;
  img?: string;
  video?: string;
};

export type WasteIdeas = {
  [key: string]: CraftIdea[];
};

export const wasteIdeasData: WasteIdeas = {
  plastic: [
    {
      title: "Self-Watering Plastic Bottle Planter",
      steps: ["Cut bottle in half", "Invert top part", "Add wick + soil", "Fill base with water"],
      details: `Take a clean plastic bottle and cut it roughly in half. Turn the top part upside down so the neck points down into the bottom half. Thread a piece of cotton string or fabric through the cap to act as a wick, then screw the cap back on.

Fill the top section with potting soil and plant your seed or small plant. Pour water into the lower half and sit the top half into it so the wick touches the water. The soil will slowly pull up moisture as needed, so you don’t have to water every day—perfect if you’re busy or forgetful, and a clever way to reuse a single bottle.`,
      price: "₹60–₹150",
      img: "https://content.instructables.com/F9P/GESS/IQXDYU4C/F9PGESSIQXDYU4C.jpg?auto=webp&fit=bounds&frame=1&height=1024&width=1024auto=webp&frame=1&height=300",
      video: "https://www.youtube.com/results?search_query=Self+Watering+Plastic+Bottle+Planter",
    },
    {
      title: "Vertical Plastic Bottle Wall Garden",
      steps: ["Cut side window", "Add drainage holes", "String bottles", "Hang on wall"],
      details: `Save several plastic bottles of the same size and wash them well. Cut a rectangular window on one side of each bottle and poke a few small holes in the bottom for drainage. Make two holes near the top and bottom edges of the bottles so you can run a strong rope or wire through them.

Thread the bottles onto the rope, spacing them evenly to form a vertical column. Fill each with soil and plant herbs or small flowers. Hang the finished column on a balcony grille or sunny wall. You’ve just turned thrown-away bottles into a space-saving garden that also helps insulate your wall from heat.`,
      price: "₹100–₹250",
      img: "https://www.sharonsable.com/images/17/16766/diy-vertival-wall-plastic-bottle-garden-instructions-diy-plastic-...-6512.jpg",
      video: "https://www.youtube.com/results?search_query=Vertical+Plastic+Bottle+Wall+Garden",
    },
    {
      title: "Plastic Bottle Desk Organizer",
      steps: ["Cut bottles at angles", "Smooth edges", "Arrange on base", "Decorate"],
      details: `Collect 3–5 plastic bottles of different heights and clean them thoroughly. Cut off the tops at slanted angles so the openings face you, making it easy to see what’s inside. Smooth any sharp edges with sandpaper or by carefully passing them near a low flame (do this only with adult supervision and plenty of ventilation).

Glue the cut bottles onto a piece of cardboard or an old plastic tray to form a stable base. Decorate with paint, tape, or stickers to match your room. Now you have separate sections for pens, brushes, scissors, and clips—an entire organizer made from what would have gone straight into the trash.`,
      price: "₹80–₹180",
      img: "https://i.pinimg.com/originals/a2/f2/4d/a2f24dc33a89b44c3d68da55ec12aaa2.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Desk+Organizer",
    },
    {
      title: "Plastic Bottle Piggy Bank",
      steps: ["Choose bottle", "Cut coin slot", "Decorate as animal", "Add removable lid"],
      details: `Pick a sturdy plastic bottle with a wide, flat side—shampoo or detergent bottles work great. Wash and dry it completely, then carefully cut a narrow coin slot on the top or side. Make sure the opening is smooth so little fingers don’t get scratched.

Use paint, colored paper, or markers to turn the bottle into a cute character: a pig, panda, robot, or even a superhero. Glue on paper ears, eyes, and a tail for extra fun. Keep the original cap or cut a small door at the bottom that can be taped closed, so you can empty the coins when it’s full. Now saving money becomes a daily reminder of upcycling too.`,
      price: "₹40–₹120",
      img: "https://i.ytimg.com/vi/jp7HGL9GFSw/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Piggy+Bank",
    },
    {
      title: "Plastic Bottle Terrarium",
      steps: ["Cut bottle", "Add pebbles + soil", "Plant small greens", "Close with cap"],
      details: `Choose a clear plastic bottle so you can see inside easily. Cut off the top third and keep both pieces. In the bottom part, add a thin layer of pebbles for drainage, then a layer of activated charcoal if you have it to keep things fresh. Top with moist potting soil.

Plant tiny ferns, moss, or small succulents and arrange them like a mini landscape. Gently slide the top part of the bottle back on, creating a dome. Condensation will form and drip back down, creating a mini water cycle inside your terrarium. Place it in bright, indirect light and enjoy your tiny self-contained garden made entirely from a discarded bottle and a few plant clippings.`,
      price: "₹80–₹200",
      img: "https://content.instructables.com/FYF/S21N/IY4QQPEO/FYFS21NIY4QQPEO.jpg?auto=webp&frame=1",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Terrarium",
    },
    {
      title: "Plastic Bottle Drip Irrigation System",
      steps: ["Poke small holes", "Bury near plant", "Fill with water", "Cap loosely"],
      details: `Take a 1–2 liter plastic bottle and poke several very tiny holes on one side near the bottom using a heated needle or safety pin. The holes should be small enough that water drips slowly, not gushes out. Fill the bottle with water.

Bury the bottle next to a plant with the holes facing its roots, leaving the top above soil level. Screw the cap on loosely to control the airflow and drip speed. The water will slowly seep into the soil over several hours, keeping your plants hydrated even when you’re not around. It’s a simple irrigation trick that reuses bottles and saves water at the same time.`,
      price: "₹20–₹80",
      img: "https://i.ytimg.com/vi/HoCpbdAVOgA/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Drip+Irrigation+System",
    },
    {
      title: "Plastic Bottle Broom",
      steps: ["Cut strips in bottle", "Attach to stick", "Tie tightly", "Trim bristles"],
      details: `Grab 3–4 strong plastic bottles of the same size. Cut off the bottoms and slice the remaining cylinder into long, even strips, stopping about 3 cm below the neck so they stay attached. These strips will become the broom bristles.

Bundle the cut bottles together around a wooden stick or old mop handle, with all the necks facing up around the stick. Secure firmly with strong wire, zip ties, or thick rope, then screw or glue a final bottle over the top to hold everything in place. Trim the bristles evenly at the bottom and you’ve got a surprisingly tough outdoor broom made from trash.`,
      price: "₹40–₹100",
      img: "https://i.ytimg.com/vi/NeOAbPFuIUg/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Broom",
    },
    {
      title: "Plastic Bag Woven Mat",
      steps: ["Cut bags into loops", "Make plarn", "Weave or crochet", "Flatten and trim"],
      details: `Collect lots of clean plastic bags and flatten them. Cut off the handles and bottom seam, then cut the remaining tube into wide rings. Link the rings together to form long chains—this stretchy “plarn” (plastic yarn) is your weaving material.

Use your hands, a cardboard loom, or a crochet hook to weave the plarn into a rectangle the size of a doormat or sitting mat. Pull the rows tight for a strong, flat surface, and tuck in any loose ends. The result is a colorful, waterproof mat that’s perfect for the balcony, bathroom, or picnic trips, made entirely from bags that usually end up in drains or landfills.`,
      price: "₹0–₹80",
      img: "https://i.ytimg.com/vi/mn0SZbMiO9s/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Woven+Mat",
    },
    {
      title: "Plastic Spoon Flower Bouquet",
      steps: ["Cut spoons", "Arrange as petals", "Glue on stem", "Paint"],
      details: `Gather a handful of used, clean plastic spoons. Cut off the handles, leaving just the bowl part—these will become flower petals. Arrange 6–8 spoon heads in a circle on a piece of cardboard or felt and glue them in place, overlapping slightly to form a bloom.

Attach a wooden skewer or wire to the back as a stem and add leaves cut from green plastic or paper. Once dry, spray paint the whole flower or paint each petal in different colors. Make several and stand them in a reused glass jar or bottle for a bouquet that never wilts and keeps plastic out of the trash.`,
      price: "₹60–₹150",
      img: "https://i.ytimg.com/vi/gzY5sSgLcwQ/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Spoon+Flower+Craft",
    },
    {
      title: "Plastic Container Drawer Organizers",
      steps: ["Collect food boxes", "Wash and dry", "Arrange in drawer", "Label sections"],
      details: `Save shallow plastic food boxes, ice‑cream tubs, and takeaway containers instead of throwing them away. Wash and dry them well. Open your messy drawer and test different containers inside until you find a snug layout with little empty space.

Use each box to group items: one for pens, one for cables, one for makeup, and so on. Add handwritten or printed labels on the rim so everyone knows what goes where. This no-cost system instantly makes your drawers tidy and stops small items from getting lost, all while reusing sturdy plastic that would otherwise be waste.`,
      price: "₹0–₹50",
      img: "https://i.ytimg.com/vi/rhjoBXKDGjM/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Container+Drawer+Organizer",
    },
    {
      title: "Plastic Bottle Jewelry Stand",
      steps: ["Cut bottle bottoms", "Drill center holes", "Stack on rod", "Secure base"],
      details: `Collect 3–4 plastic bottles in different sizes and cut off the bottom 3–4 cm of each. These shallow “flower” shapes will become jewelry trays. Make a small hole in the center of each using a heated nail or skewer.

Slide the pieces onto a metal rod, dowel, or old chopstick, spacing them like tiers of a cake stand. Fix the rod into a heavy base such as a stone, wooden block, or filled jar. You can hang earrings, rings, and bracelets on each level, turning scrap plastic into a spinning, colorful display for your favorite accessories.`,
      price: "₹80–₹180",
      img: "https://i.pinimg.com/736x/f1/c0/a3/f1c0a3d174df34297dc3ef0bbec04c8b.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Jewelry+Stand",
    },
    {
      title: "Plastic Bottle Magazine Holder",
      steps: ["Cut tall bottles", "Shape front curve", "Tape together", "Decorate"],
      details: `Find tall, rectangular plastic containers such as cooking‑oil bottles. Cut off the top at a diagonal so the front is lower and the back is higher, similar to a store magazine file. Smooth any sharp edges with sandpaper or tape.

Place two or three of these holders side by side and tape or glue them together on a cardboard base. Decorate the outside with paper, fabric, or paint to match your room. Slide in magazines, notebooks, or files and enjoy a sturdy organizer that keeps your desk clear while giving bulky plastic containers a second life.`,
      price: "₹70–₹150",
      img: "https://i.pinimg.com/736x/c3/4c/fd/c34cfded171ce1eedd07d07672511438.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Magazine+Holder",
    },
    {
      title: "Plastic Bottle Hanging Bird Bath",
      steps: ["Cut wide opening", "Add hanging cords", "Fill with water", "Hang in shade"],
      details: `Choose a wide plastic bottle or tub-style container. Cut a large opening at the top or side so birds can easily reach the water, making sure the edges are rounded and safe. Punch three or four holes around the rim and tie equal‑length cords or strings to each.

Bring the cords together above the container and tie them in a knot to form a hanger. Fill the bath with clean water and hang it from a tree branch or balcony hook in a shady, quiet spot. Birds will visit to drink and bathe, and your simple bath will turn wasted plastic into a mini wildlife spa.`,
      price: "₹40–₹120",
      img: "https://i.pinimg.com/originals/0b/76/c6/0b76c6102ea7953092baea06ff9a948e.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Bird+Bath",
    },
    {
      title: "Plastic Bag Pom-Pom Garland",
      steps: ["Cut bags into strips", "Tie and fluff pom-poms", "Thread on string", "Hang"],
      details: `Flatten colorful plastic bags and cut them into long, thin strips. Gather a small bundle of strips together, tie them tightly in the middle with another strip, and then trim the ends to form a round pom‑pom shape. Fluff and separate the strips with your fingers until it looks full.

Make several pom‑poms in different colors and sizes. Thread them onto a long string or jute rope, spacing them evenly, and tie knots to keep them in place. Hang your garland across a wall, doorway, or balcony for a festive look. It’s light, weather‑resistant decor made entirely from bags that might otherwise blow around your neighborhood.`,
      price: "₹0–₹70",
      img: "https://th.bing.com/th/id/R.0f45cb1a61534b799724127566c1f77c?rik=OPNbQrP%2bg7hjIA&riu=http%3a%2f%2fdiyjoy.com%2fwp-content%2fuploads%2f2017%2f09%2fPlastic-Bag-Pom-Poms.jpg&ehk=8hZW8XCgEbOkGX8zVGfeDtcwIKpNIDMr3X7ratR8i%2fs%3d&risl=&pid=ImgRaw&r=0",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Pom+Pom+Garland",
    },
    {
      title: "Plastic Bottle Funnel and Scoop Set",
      steps: ["Cut top as funnel", "Cut bottom as scoop", "Smooth edges", "Label uses"],
      details: `Take a sturdy plastic bottle and wash it well. Cut off the top third, just below the neck—this instantly becomes a useful funnel for transferring liquids, grains, or powders. Cut the bottom third into a scoop shape by removing one side so you can easily dig and pour.

Smooth the cut edges with sandpaper or by wrapping them in tape. Keep this simple set in your kitchen, garden, or pet‑food area. You’ll find yourself using the funnel and scoop all the time, and you’ll remember that they were once single‑use containers now doing long‑term helpful work.`,
      price: "₹0–₹40",
      img: "https://i.pinimg.com/736x/2f/79/7f/2f797fa69f7348d680e31dd563f72613.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Funnel+Scoop+DIY",
    },
  ],

  glass: [
    {
      title: "Mason Jar Hanging Lantern",
      steps: ["Clean jar", "Add wire handle", "Insert tealight or LED", "Hang outdoors"],
      details: `Choose a glass jar with a wide mouth, like a mason or pickle jar, and remove any labels. Wrap soft wire tightly around the neck, making a loop or handle on top so it can hang securely. Make sure the handle is balanced so the jar hangs straight.

Place a tealight candle or a small LED light inside the jar. Hang several lanterns from tree branches, balcony grills, or hooks to create a warm, cozy glow in the evening. You’ve turned simple jars into magical garden lights that can be reused again and again for parties or quiet nights.`,
      price: "₹150–₹300",
      img: "https://tse4.mm.bing.net/th/id/OIP.bpZn3p3Q2ea3s-QZDXCWJwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Mason+Jar+Hanging+Lantern",
    },
    {
      title: "Glass Jar Kitchen Organizer",
      steps: ["Wash jars", "Remove labels", "Fill with staples", "Label lids"],
      details: `Collect glass jars from sauces, pickles, or honey and wash them thoroughly. Soak them in warm soapy water to remove labels and adhesive, leaving you with clear, matching containers. Dry completely to prevent any moisture from spoiling food.

Fill the jars with pantry staples like lentils, rice, sugar, tea, or snacks. Write labels for the lids or sides with marker or stickers so everything is easy to find. Lining these jars on a shelf instantly makes your kitchen look neat and stylish, while cutting down on buying new plastic storage boxes.`,
      price: "₹0–₹200",
      img: "https://i.pinimg.com/736x/ed/83/38/ed833857725fca7d8bf9c875972a249f.jpg",
      video: "https://www.youtube.com/results?search_query=Glass+Jar+Kitchen+Organizer",
    },
    {
      title: "Glass Bottle Wind Chime",
      steps: ["Cut bottle bottoms", "Drill small holes", "String pieces", "Hang with top ring"],
      details: `Select colorful glass bottles and carefully cut off the bottoms using a bottle‑cutting tool or the hot‑cold water method (always wear safety goggles and gloves). Sand the cut edges until they are smooth. You’ll have rings or tubes of glass that make lovely sounds when they touch.

Drill tiny holes near the edges of each glass piece and thread strong fishing line or wire through them. Hang the pieces at different lengths from a circular ring, piece of driftwood, or metal hoop. Suspend the whole chime where it can catch a breeze, and enjoy the gentle tinkling music created by bottles that used to be silent waste.`,
      price: "₹200–₹500",
      img: "https://tse2.mm.bing.net/th/id/OIP.Q36zs2tOSIJTx4LeQ_kT1QHaHJ?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+Wind+Chime",
    },
    {
      title: "Stained Glass Tissue Paper Jar",
      steps: ["Apply glue on jar", "Stick tissue pieces", "Seal layer", "Add candle"],
      details: `Clean a glass jar and dry it fully. Tear colored tissue paper into small random shapes. Brush a thin layer of white glue or decoupage medium onto the outside of the jar and press the tissue pieces on, overlapping them like mosaic tiles.

Once the jar is covered, gently brush another layer of glue over the top to seal everything and let it dry until clear. Place a tealight or battery candle inside. When lit, the light shines through the colored tissue like stained glass, creating a soft, magical pattern on nearby walls.`,
      price: "₹80–₹180",
      img: "https://i.pinimg.com/originals/f4/72/f5/f472f573df3357ec64be622d58ec9088.jpg",
      video: "https://www.youtube.com/results?search_query=Stained+Glass+Tissue+Paper+Jar",
    },
    {
      title: "Frosted Glass Candle Holder",
      steps: ["Clean jar", "Apply frosted spray or glue+salt", "Decorate rim", "Add candle"],
      details: `Take a plain glass jar and wash off any labels or oil. To get a frosted look, either use frosted glass spray paint or brush the outside with glue and roll it in fine salt or sugar. Let it dry completely so the texture sets.

Wrap jute rope, ribbon, or lace around the rim for a pretty finish. Place a candle or LED light inside and enjoy the soft, diffused glow. The frosted surface spreads the light gently, making an ordinary jar look like a boutique candle holder made from something that once held jam or pickles.`,
      price: "₹100–₹220",
      img: "https://tse2.mm.bing.net/th/id/OIP.7DJsYAVPy8_yxE8fyjLtzgHaKU?w=832&h=1160&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Frosted+Glass+Jar+Candle+Holder",
    },
    {
      title: "Glass Bottle Soap Dispenser",
      steps: ["Clean bottle", "Fit pump top", "Fill with soap", "Label bottle"],
      details: `Choose a pretty glass bottle from juice, syrup, or oil and clean it very well. Find a pump top from an old plastic soap bottle that fits the glass bottle’s neck, or buy a universal pump if needed. Trim the pump tube to match the height of your bottle.

Fill the bottle with liquid soap, dishwashing liquid, or lotion and screw on the pump. Add a small label so everyone knows what’s inside. This turns a simple glass bottle into a reusable, refillable soap dispenser that looks far nicer than most store packaging and keeps both glass and plastic out of the bin.`,
      price: "₹150–₹350",
      img: "https://i.pinimg.com/736x/24/36/0e/24360e4188bbd5f303deec0a45241de7.jpg",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+Soap+Dispenser+DIY",
    },
    {
      title: "Mini Glass Jar Terrarium",
      steps: ["Add pebbles", "Add soil and moss", "Plant tiny succulents", "Close lid loosely"],
      details: `Use small glass jars from baby food, spices, or desserts. Add a thin layer of pebbles or small stones to the bottom for drainage, then a little activated charcoal if you have it to keep things fresh. Top with moist potting soil.

Plant a small succulent, cactus, or patch of moss and gently press it into place. Wipe any soil off the glass and close the lid loosely or leave it slightly open for air. These tiny terrariums look like living snow globes and are perfect as desk companions, gifts, or windowsill decorations made from jars that usually go to recycling.`,
      price: "₹80–₹200",
      img: "https://m.media-amazon.com/images/I/71JZTFKopZL._AC_SL1500_.jpg",
      video: "https://www.youtube.com/results?search_query=Mini+Glass+Jar+Terrarium",
    },
    {
      title: "Glass Jar Snow Globe",
      steps: ["Glue figure to lid", "Fill jar with water + glitter", "Add glycerin", "Seal tightly"],
      details: `Find a small waterproof figurine or decoration that fits inside a jar when the lid is closed. Glue it firmly to the inside of the lid and let it dry completely. Fill the jar almost to the top with water, add a pinch of glitter, and a few drops of glycerin or clear glue to slow the falling glitter.

Screw the lid on tightly, optionally sealing the edge with waterproof glue or tape to prevent leaks. Turn the jar upside down and shake gently to see the glitter swirl around your little scene. This simple snow globe turns an everyday jar into a magical, reusable decoration for holidays or gifts.`,
      price: "₹120–₹250",
      img: "https://tse2.mm.bing.net/th/id/OIP.S4CwjtCW_1MBjktGBSCYAQHaJs?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Glass+Jar+Snow+Globe",
    },
    {
      title: "Glass Bottle Garden Border",
      steps: ["Collect bottles", "Remove labels", "Bury neck-down", "Align along bed edge"],
      details: `Gather many glass bottles of similar height and remove all labels. Wash them so they shine in the sunlight. In your garden or along a path, dig a shallow trench where you want the border to be.

Place each bottle upside down (neck in the ground, base upwards) side by side in the trench. Press soil firmly around the necks so they stand straight and secure. The row of colorful glass bottoms creates a beautiful, durable edge for flower beds or walkways, using bottles that might otherwise clutter recycling bins.`,
      price: "₹0–₹150",
      img: "https://tse4.mm.bing.net/th/id/OIP.4GXJFhqM9vpTWFiZvvp7dQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+Garden+Edging",
    },
    {
      title: "Herb Planters from Glass Bottles",
      steps: ["Cut side window", "Add gravel + soil", "Plant herbs", "Place on sunny sill"],
      details: `Choose sturdy glass bottles and lay them on their sides. Cut a large window in the upper half of each bottle using a glass‑cutting tool or get it done at a glass shop. Carefully sand any sharp edges. Plug the neck hole with a small stone or mesh so soil doesn’t fall out.

Add a layer of small stones for drainage, then fill with potting soil. Plant herbs like mint, basil, or coriander in the long opening. Line these planters along a sunny windowsill or balcony rail and enjoy snipping fresh herbs from containers that once held soft drinks or wine.`,
      price: "₹150–₹350",
      img: "https://www.greenwashingindex.com/wp-content/uploads/2025/02/recycled-glass-bottles-herb-planters-indoor-window.jpg",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+Herb+Planter",
    },
    {
      title: "Glass Bottle String Light Garland",
      steps: ["Collect small bottles", "Drill hole near base", "Thread string lights", "Hang"],
      details: `Collect several small glass bottles, such as mini soda or tonic bottles, and remove all labels. Drill a small hole near the base of each bottle just big enough to pass one LED bulb through (use safety goggles and a proper glass drill bit). Clean away any dust.

Take a string of LED fairy lights and push one bulb into each hole from the outside so the light sits inside the bottle. Hang the entire garland along a wall, window, or balcony. When switched on, each tiny bottle glows like a lantern, turning what used to be trash into eye‑catching decor.`,
      price: "₹250–₹600",
      img: "https://tse1.mm.bing.net/th/id/OIP.E6myu6QU-8hLk5B7Yy5t8gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+String+Lights+DIY",
    },
    {
      title: "Glass Jar Bathroom Storage",
      steps: ["Clean jars", "Paint or wrap", "Store cotton + brushes", "Arrange on tray"],
      details: `Collect different sized glass jars and wash them well. You can leave them clear, frost them, or paint only the bottoms for a dipped‑color effect. Another option is to wrap the middle with jute rope or lace for a soft, spa‑like look.

Fill them with cotton balls, earbuds, makeup brushes, toothbrushes, or hair ties. Place the jars together on a tray or small shelf in your bathroom. They keep everything tidy and visible, and you avoid buying new plastic organizers by giving your old jars a second, stylish life.`,
      price: "₹80–₹250",
      img: "https://i.pinimg.com/originals/3f/c3/ff/3fc3ff95ab1ea6605cbfd55a58fc7e51.png",
      video: "https://www.youtube.com/results?search_query=Glass+Jar+Bathroom+Organizer",
    },
    {
      title: "Glass Bottle Sand Art",
      steps: ["Layer colored sand", "Tap to settle", "Seal with cork", "Display upright"],
      details: `Pick clear glass bottles with narrow necks so the patterns stay in place. Using a funnel or a rolled paper cone, pour in layers of different colored sand or salt that you’ve dyed with food coloring. Tilt the bottle slightly while pouring to create waves, zigzags, and slopes.

Gently tap the bottle to settle each layer before adding the next. When it’s full, carefully insert a cork or glue on the original cap to seal it. Stand the finished bottle on a shelf or windowsill and enjoy the bright stripes of color made from simple sand and an old container.`,
      price: "₹100–₹220",
      img: "https://tse3.mm.bing.net/th/id/OIP.45C-qIiqs2faq9I8bBERUwHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+Sand+Art",
    },
    {
      title: "Oil and Vinegar Glass Bottle Set",
      steps: ["Clean matching bottles", "Add pour spouts", "Fill with oil/vinegar", "Label"],
      details: `Find two or more matching glass bottles, ideally with long necks. Clean them thoroughly to remove any old smells or residue. Fit each bottle with a metal or plastic pour spout—these are often reusable from old oil bottles or can be bought cheaply.

Fill one with cooking oil and another with vinegar or flavored infusions like chili oil or herb oil. Add simple labels so you know which is which. This set looks elegant on your dining table or kitchen counter and gives a useful new job to bottles that once held soft drinks or other liquids.`,
      price: "₹200–₹450",
      img: "https://m.media-amazon.com/images/I/61AN-+fFIiL._AC_SS450_.jpg",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+Oil+and+Vinegar+Dispenser",
    },
  ],
  paper: [
    {
      title: "Cardboard Tube Shelf",
      steps: ["Cut tubes to height", "Sand edges", "Paint or wrap", "Mount on wall"],
      details: `Save clean cardboard tubes from paper towels or wrapping paper. Cut them into equal lengths (e.g., 12–15 inches) and sand any rough edges. Paint them in colors that match your room, or wrap them with decorative paper or fabric.

Drill two small holes near the top of each tube and insert picture hooks or strong adhesive strips. Mount the tubes horizontally on the wall, spaced evenly, to create instant floating shelves for books, plants, or small décor. This project turns discarded tubes into minimalist storage that’s both eco-friendly and stylish.`,
      price: "₹100–₹250",
      img: "https://s3images.coroflot.com/user_files/individual_files/250770_8yLukc28WHMPA496FZSmbji2x.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Tube+Shelf+DIY",
    },
    {
      title: "Newspaper Basket",
      steps: ["Roll newspaper strips", "Weave in coils", "Glue edges", "Trim top"],
      details: `Cut old newspapers into long, 1-inch wide strips. Roll each strip tightly around a pencil to form a “rope,” then secure with a dot of glue. Start coiling the rope in a spiral, gluing each new coil to the previous one to build a basket base and walls.

Finish by trimming the top evenly and reinforcing the rim with a strip of masking tape. These baskets are sturdy enough for fruits, keys, or notebooks and transform crumpled newsprint into functional storage with zero cost.`,
      price: "₹0–₹80",
      img: "https://i.ytimg.com/vi/7heVlTOEy84/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Newspaper+Basket+Weave",
    },
    {
      title: "Cardboard Box Bookshelf",
      steps: ["Flatten box sides", "Cut slots", "Assemble upright", "Paint"],
      details: `Use a sturdy cardboard box (e.g., shipping box). Cut vertical slots along the sides, spacing them about 6–8 inches apart. Fold the sides upright to form a mini “shelf unit” and secure the corners with tape or brass fasteners.

Paint or cover the cardboard with craft paper for a finished look. Place it on a desk, floor, or bedside table to hold books, plants, or small items. It’s a temporary, lightweight organizer that’s perfect for dorm rooms or kids’ spaces.`,
      price: "₹50–₹150",
      img: "https://2.bp.blogspot.com/--KS3NAHmREg/WnAEqtutwPI/AAAAAAAAzhA/-qN2TuvJpIcArdLhnpKhxeWtswMVUJqoQCKgBGAs/s1600/IMG_20180130_084227.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Box+Bookshelf",
    },
    {
      title: "Paper Bag Wall Hanging",
      steps: ["Flatten bags", "Cut strips", "Braid or weave", "Add hooks"],
      details: `Flatten brown paper bags and cut them into long, even strips. Braid 3–4 strips together to form thick cords, or weave them into a rectangular panel. Attach a wooden dowel or metal ring at the top for hanging.

These rustic wall hangings add texture to any room and can be customized with painted patterns or glued-on leaves. Each bag reused prevents it from clogging landfills, where they take months to break down.`,
      price: "₹0–₹100",
      img: "https://i.pinimg.com/originals/a3/59/fd/a359fd1c67a2fb21e26e581c9b36906c.jpg",
      video: "https://www.youtube.com/results?search_query=Paper+Bag+Wall+Hanging",
    },
    {
      title: "Recycled Paper Notebook",
      steps: ["Stack scrap paper", "Staple", "Decorate cover", "Label pages"],
      details: `Collect clean scrap paper (printer paper, notebook pages, magazine sheets). Fold them in half to form a booklet, stack 20–30 sheets, and staple along the crease using a stapler or needle and thread.

Decorate the cover with washi tape, paint, or glued fabric scraps. Write, sketch, or journal in it—perfect for quick notes or travel logs. Making your own notebooks cuts demand for new paper products and gives discarded sheets a second life.`,
      price: "₹0",
      img: "https://earthfriendlytips.com/wp-content/uploads/2024/01/Recycled-Paper-Notebook-copy.jpg",
      video: "https://www.youtube.com/results?search_query=DIY+Recycled+Notebook",
    },
    {
      title: "Paper Roll Pen Holder",
      steps: ["Cut roll in half", "Decorate", "Add dividers", "Place pens"],
      details: `Save empty cardboard rolls from toilet paper or paper towels. Cut each roll to 4–5 inches tall and sand the edges. Wrap the outside with colorful paper, paint, or ribbon to match your desk.

Optionally, cut vertical slits inside to create separate sections for pens, pencils, and markers. Place it upright on your desk for instant organization. This simple project takes minutes but keeps countless rolls out of trash bins.`,
      price: "₹0–₹50",
      img: "https://i.ytimg.com/vi/Clt0RySr8ic/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Paper+Roll+Pen+Holder",
    },
    {
      title: "Cardboard Photo Frame",
      steps: ["Cut rectangle", "Fold tabs", "Paint", "Insert photo"],
      details: `From a sturdy cardboard box, cut a rectangle slightly larger than your photo. Cut an inner rectangle slightly smaller to create a “window.” Fold small tabs at the back to act as a stand.

Decorate the frame with paint, stickers, or glued sequins. Slide your photo into the window and adjust the tabs to keep it upright. These lightweight frames are great for desks, lockers, or gifting, made entirely from discarded boxes.`,
      price: "₹40–₹100",
      img: "https://i.ytimg.com/vi/ye2UWvelJ20/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Photo+Frame+DIY",
    },
    {
      title: "Newspaper Plant Pots",
      steps: ["Roll newspaper", "Secure with tape", "Fold bottom", "Plant seeds"],
      details: `Cut newspaper into strips 4 inches wide. Roll each strip tightly around a small cylinder (e.g., pen) to form a tube. Overlap the edges and tape to hold shape. Fold the bottom flap inward to create a stable base.

Fill the pot with soil and plant herbs or small flowers. The newspaper biodegrades slowly, so you can transplant it directly into the ground later. These pots are perfect for starting seedlings indoors with zero plastic waste.`,
      price: "₹0",
      img: "https://th.bing.com/th/id/R.ab654bbc39435f00cfba4084ac19a7ee?rik=x5OUTlXhGcFJ9g&riu=http%3a%2f%2fhgtvhome.sndimg.com%2fcontent%2fdam%2fimages%2fgrdn%2ffullset%2f2014%2f10%2f22%2f0%2fOriginal_gardening-club-newspaper-pots-step-planting-s4x3.jpg.rend.hgtvcom.966.725.jpeg&ehk=gpz2rKs0SipSwFnlFKXNbxF6Q21yYT32xx7UsqGLgA8%3d&risl=&pid=ImgRaw&r=0",
      video: "https://www.youtube.com/results?search_query=Newspaper+Seedling+Pots",
    },
    {
      title: "Paper Strip Rug",
      steps: ["Cut paper strips", "Braid", "Glue to base", "Trim edges"],
      details: `Use colorful craft paper or old magazines. Cut long, thin strips (½ inch wide). Braid 3 strips together tightly, then glue the braid onto a recycled cardboard or foam-core base in parallel rows.

Once the base is covered, trim any uneven edges. The result is a soft, vibrant rug for small spaces like balconies or bathrooms. Paper rugs are lightweight and fully customizable with your favorite colors.`,
      price: "₹80–₹150",
      img: "https://tse1.mm.bing.net/th/id/OIP.rVn4uvhVSt_j6-qYUrEm8AHaD5?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Paper+Strip+Rug+DIY",
    },
    {
      title: "Cardboard Clock",
      steps: ["Cut circle", "Attach mechanism", "Paint numbers", "Add hands"],
      details: `Cut a large circle from thick cardboard. Attach a clock mechanism kit (available at craft stores) to the center using hot glue. Paint numbers or Roman numerals around the edge with acrylic paint.

Add hour and minute hands, and hang it on the wall. This functional clock turns plain cardboard into a personalized timepiece, perfect for kids’ rooms or craft studios.`,
      price: "₹150–₹300",
      img: "https://i.ytimg.com/vi/DtMf2VaRnXs/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Clock+DIY",
    },
    {
      title: "Paper Bead Jewelry",
      steps: ["Cut paper strips", "Roll beads", "Paint", "String into necklace"],
      details: `Cut magazine pages or colorful paper into long, thin triangles. Roll each triangle tightly around a toothpick, secure with glue, and pop the toothpick out to leave a bead. Paint beads in metallic or matte colors if desired.

String the beads onto elastic or wire to make necklaces, bracelets, or earrings. These vibrant accessories upcycle paper that would otherwise be tossed and make great gifts for friends.`,
      price: "₹50–₹120",
      img: "https://i.pinimg.com/originals/04/40/c2/0440c23b31ddfad7f8dec817ca5cf10a.jpg",
      video: "https://www.youtube.com/results?search_query=Paper+Bead+Jewelry",
    },
    {
      title: "Cardboard Tube Vases",
      steps: ["Cut tube height", "Line with plastic", "Decorate", "Add flowers"],
      details: `Slice cardboard tubes to desired vase height (6–10 inches). Line the inside with a plastic bag to hold water. Decorate the outside with paint, twine, or glued crystals.

Fill with fresh or dried flowers. These lightweight vases are ideal for tabletop centerpieces at parties and can be repurposed for pens afterward.`,
      price: "₹60–₹150",
      img: "https://tse2.mm.bing.net/th/id/OIP._1KFKZRlJyoit7ua9NM1MQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Cardboard+Tube+Vase",
    },
    {
      title: "Newspaper Lampshade",
      steps: ["Roll strips", "Weave into cylinder", "Trim top/bottom", "Add bulb"],
      details: `Cut newspaper into long, even strips. Weave them into a cylindrical lampshade using a simple over-under technique. Secure the top and bottom edges with glue or tape.

Place the shade over an LED bulb (use low heat to avoid fire). The soft light shines through the paper, creating patterns and a cozy ambiance. This project turns crumpled newsprint into elegant lighting.`,
      price: "₹100–₹200",
      img: "https://tse1.explicit.bing.net/th/id/OIP.EM2IlOouzXxiQkdU1shkJAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Newspaper+Lampshade+DIY",
    },
    {
      title: "Paper Plate Chimes",
      steps: ["Cut plate rings", "Paint", "Attach strings", "Hang"],
      details: `Cut the center out of paper plates to create rings. Paint each ring with patterns, glitter, or leave them natural. Poke 3–4 holes around the edge and thread thin strings or ribbons through.

Tie the strings together at the top to form a hanging loop. When breezes blow, the plates gently collide, creating soft chimes. These lightweight decorations are perfect for balconies or kids’ rooms.`,
      price: "₹0–₹80",
      img: "https://i.ytimg.com/vi/KciFXXZDvLk/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Paper+Plate+Wind+Chime",
    },
    {
      title: "Cardboard Dollhouse",
      steps: ["Cut box layers", "Score walls", "Assemble", "Decorate"],
      details: `Use a large cardboard box as the base. Cut smaller boxes for rooms, windows, and doors. Score fold lines with a ruler so walls stand upright. Assemble with tape or brass fasteners.

Paint or cover with fabric for walls, add tiny furniture from bottle caps or matchsticks. Kids love building and customizing these miniature homes, and it keeps cardboard out of landfills.`,
      price: "₹150–₹350",
      img: "https://tse2.mm.bing.net/th/id/OIP.TKvRyU8zw4VshAoW4DKe6gHaLI?w=800&h=1202&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Cardboard+Dollhouse+DIY",
    },
    {
      title: "Paper Quilling Art",
      steps: ["Cut strips", "Roll coils", "Shape into art", "Glue on board"],
      details: `Cut thin strips from colorful paper. Use a quilling tool or toothpick to roll each strip into tight coils. Shape coils into flowers, leaves, or abstract designs.

Arrange the shapes on cardboard and glue in place. This intricate art form turns plain strips into stunning wall décor or greeting cards, showcasing creativity while reusing paper scraps.`,
      price: "₹80–₹200",
      img: "https://www.thesprucecrafts.com/thmb/lZOuWUEW0JPaS7hHqgCZB1UYVfY=/1341x1000/filters:no_upscale():max_bytes(150000):strip_icc()/How-to-make-Paper-Quilled-flowers-in-basket-5b929ff846e0fb0025b6d380.jpg",
      video: "https://www.youtube.com/results?search_query=Paper+Quilling+Art",
    },
    {
      title: "Newspaper Tie or Belt",
      steps: ["Roll newspaper", "Shape into tie/belt", "Secure", "Paint"],
      details: `Roll several newspaper sheets tightly into long rods. Weave rods together to form a tie shape (for neckties) or a long belt strip. Secure ends with tape or glue.

Paint with glossy or matte finishes, or wrap in ribbon for extra flair. These accessories are lightweight, fun, and entirely made from recycled materials—great for costumes or eco-fashion statements.`,
      price: "₹0–₹70",
      img: "https://i.ytimg.com/vi/NgdAgANfG2Y/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Newspaper+Tie+DIY",
    },
  ],
  kitchen: [
    {
      title: "Glass Jar Piggy Bank",
      steps: ["Clean jar", "Cut slot", "Decorate", "Start saving"],
      details: `Wash a glass jar thoroughly and dry it. Cut a coin slot in the lid using a craft knife (adults only) or use the existing opening. Paint the jar with fun designs, stickers, or wrap it with ribbon.

Drop coins or notes through the slot. This transparent piggy bank lets you watch savings grow while giving jars a second purpose. It’s perfect for teaching kids about money or saving for small goals.`,
      price: "₹0–₹100",
      img: "https://i.ytimg.com/vi/3Oy9bMYE6fE/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Glass+Jar+Piggy+Bank",
    },
    {
      title: "Plastic Container Herb Garden",
      steps: ["Drill holes", "Fill with soil", "Plant herbs", "Place on windowsill"],
      details: `Repurpose old plastic food containers (yogurt tubs, takeout boxes). Drill or poke small drainage holes in the bottom. Fill with potting mix and plant basil, mint, or parsley seeds.

Place the containers on a sunny windowsill or balcony. These mini gardens need minimal space and water, and they turn single-use containers into fresh kitchen ingredients year-round.`,
      price: "₹0–₹80",
      img: "https://crockpotladies.com/wp-content/uploads/2018/04/Plastic-Bottle-Herb-Garden.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Container+Herb+Garden",
    },
    {
      title: "Eggshell Candle Holders",
      steps: ["Clean shells", "Melt wax", "Add wick", "Pour wax"],
      details: `After breakfast, rinse eggshells and let them dry. Melt leftover candle wax (paraffin or soy) in a double boiler. Place a small wick in the center of each shell and pour melted wax carefully.

Let the wax solidify for 1–2 hours. These tiny candles make charming tea-light replacements and ensure eggshells don’t clog landfills. Use them for birthdays or cozy dinners.`,
      price: "₹0",
      img: "https://tse4.mm.bing.net/th/id/OIP.0NEj_Qk1HS58JrBn6z1AxwHaH8?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Eggshell+Candle+Holder",
    },
    {
      title: "Jar Lid Coasters",
      steps: ["Collect lids", "Smooth edges", "Seal with resin", "Decorate"],
      details: `Gather metal or plastic jar lids (e.g., from pickles or sauces). Sand any sharp edges smooth. Apply a clear resin or sealant to protect the surface and add shine.

Decorate with paint, stickers, or glued-on crystals. Use the lids as coasters for mugs—their flat surface protects furniture and adds a pop of color to your table.`,
      price: "₹0–₹50",
      img: "https://singlegirlsdiy.com/wp-content/uploads/2023/01/uCollage1_MG_2105-2-800x1200.jpg.webp",
      video: "https://www.youtube.com/results?search_query=Jar+Lid+Coasters",
    },
    {
      title: "Bottle Cap Magnets",
      steps: ["Clean caps", "Glue magnets", "Decorate", "Stick to fridge"],
      details: `Wash bottle caps thoroughly. Attach small round magnets (available at craft stores) to the back using hot glue. Decorate the front with paint, photos, or quotes.

These magnets hold notes, photos, or shopping lists on your fridge or metal board. Each magnet represents a beverage enjoyed and recycled thoughtfully.`,
      price: "₹50–₹120",
      img: "https://www.guidepatterns.com/wp-content/uploads/2016/03/Bottle-Cap-Magnet-Pictures.jpg",
      video: "https://www.youtube.com/results?search_query=Bottle+Cap+Magnets",
    },
    {
      title: "Spice Jar Vertical Garden",
      steps: ["Mount jars on board", "Add soil", "Plant herbs", "Hang on wall"],
      details: `Take empty glass spice jars and wash them well. Mount them horizontally on a wooden board or shelf using strong adhesive or hooks. Fill each with soil and plant a different herb (basil, thyme, etc.).

Hang the board in sunlight. This space-saving garden turns tiny jars into a living herb rack right in your kitchen, reducing the need for plastic herb tubs.`,
      price: "₹150–₹300",
      img: "https://homebnc.com/homeimg/2016/05/12-an-unusual-twist-on-kitchen-spice-jars-vertical-garden-idea-homebnc-680x1024.jpg",
      video: "https://www.youtube.com/results?search_query=Spice+Jar+Vertical+Garden",
    },
    {
      title: "Old Utensil Wall Hooks",
      steps: ["Straighten utensils", "Screw into board", "Paint", "Hang items"],
      details: `Repurpose bent forks, spoons, or whisks. Straighten the handles and screw the base into a wooden board or wall. Paint the utensils in bright colors for visibility.

Use these hooks to hang kitchen tools, aprons, or keys. It’s a quirky way to keep your space organized while breathing new life into worn-out utensils.`,
      price: "₹0–₹100",
      img: "https://tse3.mm.bing.net/th/id/OIP.M-hWNa-r1vhLnKPHlX2cqgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Utensil+Wall+Hooks",
    },
    {
      title: "Food Can Lanterns",
      steps: ["Cut designs", "Paint black", "Insert candle", "Hang outdoors"],
      details: `Clean empty food cans (tomato soup, tuna). Use a hammer and nail to punch hole patterns (stars, circles) on the sides. Paint the inside black to enhance shadow contrast.

Place a battery tealight inside and hang the can with wire. These rustic lanterns add charm to patios or camping trips and keep metal cans out of trash.`,
      price: "₹60–₹150",
      img: "https://content.instructables.com/FZY/5V4I/I5THUTXU/FZY5V4II5THUTXU.jpg?auto=webp&fit=bounds&frame=1&height=1024&width=1024auto=webp&frame=1&height=300",
      video: "https://www.youtube.com/results?search_query=Food+Can+Lantern",
    },
    {
      title: "Jar Lid Picture Frame",
      steps: ["Glue lids in grid", "Add photo slot", "Decorate", "Insert picture"],
      details: `Arrange jar lids in a square or rectangle on cardboard, gluing them edge-to-edge. Cut a slot in the center to hold a photo. Decorate the frame with paint or crystals.

Slide in your favorite picture for a unique, metallic frame made from what would have been trash. These make great personalized gifts for friends and family.`,
      price: "₹70–₹150",
      img: "https://i.pinimg.com/originals/20/b0/47/20b0479266424420240042c5a8ab8cd4.jpg",
      video: "https://www.youtube.com/results?search_query=Jar+Lid+Photo+Frame",
    },
    {
      title: "Coffee Grounds Body Scrub",
      steps: ["Collect grounds", "Mix with oil", "Add scent", "Store in jar"],
      details: `Save used coffee grounds (unwashed). Mix ½ cup grounds with ¼ cup coconut or olive oil and a few drops of essential oil (citrusy scents work well). Stir into a paste.

Store in a clean glass jar. In the shower, rub the scrub on skin to exfoliate—coffee gently removes dead cells and smells amazing. This turns kitchen waste into a spa-quality product.`,
      price: "₹0",
      img: "https://tse1.mm.bing.net/th/id/OIP.X_WKSsT9j16p5TeaPxiywQHaNG?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Coffee+Grounds+Scrub",
    },
    {
      title: "Wine Cork Board",
      steps: ["Glue corks on board", "Sand smooth", "Paint", "Use as pinboard"],
      details: `Collect wine corks and glue them tightly onto a foam-core or wooden board, covering it completely. Sand the surface smooth to even out the cork texture.

Paint edges or leave natural. Insert pins or notes directly into the soft cork surface. This classic upcycled project is perfect for home offices or kitchens and uses corks that take years to biodegrade.`,
      price: "₹200–₹400",
      img: "https://tse3.mm.bing.net/th/id/OIP.wo_eqyVaYknqUazKuYIeVgHaHa?w=500&h=500&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Wine+Cork+Board",
    },
    {
      title: "Bottle Cap Trivets",
      steps: ["Glue caps on fabric", "Stitch edges", "Line with insulation", "Use under pots"],
      details: `Arrange bottle caps in a circular or square pattern on heavy fabric. Glue them down and stitch the edges to secure. Add a layer of insulating fabric (cotton or foam) on the back.

These trivets protect tables from hot pots and pans while turning colorful caps into functional kitchen gear. Each trivet tells the story of beverages enjoyed over time.`,
      price: "₹80–₹180",
      img: "https://i.pinimg.com/originals/fe/ea/71/feea718d6718102feb0f7b6e821079e8.jpg",
      video: "https://www.youtube.com/results?search_query=Bottle+Cap+Trivet",
    },
    {
      title: "Eggshell Seedling Pots",
      steps: ["Clean shells", "Poke holes", "Fill with soil", "Plant seeds"],
      details: `Rinse eggshells and poke a few drainage holes with a needle. Fill with seed-starting mix and plant herb or vegetable seeds. The calcium-rich shells nourish seedlings as they grow.

When ready to transplant, crack the shell gently and plant it whole—the shell decomposes naturally in soil. This method reduces plastic pot waste and kickstarts healthy plants.`,
      price: "₹0",
      img: "https://gardenerspath.com/wp-content/uploads/2020/05/Seedlings-Growing-in-Eggshell-Containers.jpg",
      video: "https://www.youtube.com/results?search_query=Eggshell+Seedling+Pots",
    },
    {
      title: "Plastic Wrap Dispenser",
      steps: ["Cut bottle shape", "Attach cutter", "Fill with wrap", "Pull through slot"],
      details: `Use a sturdy plastic bottle (e.g., detergent bottle). Cut a rectangular slot near the top and attach a serrated edge cutter (from an old wrapper box) at the bottom of the slot.

Fill the bottle with plastic wrap and pull it through the slot as needed. This DIY dispenser reduces single-use plastic waste by portioning wrap efficiently and reusing the bottle.`,
      price: "₹50–₹100",
      img: "https://tse4.mm.bing.net/th/id/OIP.-AQPE8aGawm_lftCLYOiEAHaEE?w=747&h=411&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Wrap+Dispenser+DIY",
    },
    {
      title: "Kitchen Clip from Fork Handles",
      steps: ["Cut fork handles", "Bend into clip", "Sand edges", "Use for bags"],
      details: `Take the handle part of metal forks. Cut and bend the tines inward to form a clip shape. Sand any sharp edges smooth. This sturdy clip is perfect for sealing food bags, hanging notes, or clipping aprons.`,
      price: "₹0",
      img: "https://m.media-amazon.com/images/I/71WYJ6D9GbL._AC_SL1500_.jpg",
      video: "https://www.youtube.com/results?search_query=Fork+Clip+DIY",
    },
    {
      title: "Vinegar from Kitchen Scraps",
      steps: ["Collect scraps", "Ferment in jar", "Strain", "Store in bottle"],
      details: `Collect vegetable peels, cores, and leftover wine. Place in a jar, cover with water, and let ferment for 2–4 weeks in a dark place. Strain out solids to get homemade vinegar.

Store in a clean glass bottle. This tangy vinegar is great for dressings and cleaning, and it ensures food scraps don’t rot in bins. Add herbs for flavor if desired.`,
      price: "₹0",
      img: "https://tse4.mm.bing.net/th/id/OIP.COl7azTqcQm3Q4WM6BjUqgHaLG?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Kitchen+Scrap+Vinegar",
    },
    {
      title: "Repurposed Bottle Soap Dispenser",
      steps: ["Clean bottle", "Attach pump", "Fill with soap", "Label"],
      details: `Wash a glass or plastic bottle thoroughly. Attach a pump dispenser (from an old soap bottle or bought). Fill with liquid soap or hand wash. Label if needed.

This dispenser cuts down on single-use plastic bottles and adds a sleek touch to sinks. Refill it whenever needed—simple, sustainable, and cost-effective.`,
      price: "₹100–₹250",
      img: "https://www.rebootedmom.com/wp-content/uploads/2020/08/IMG_8501-2-768x1024.jpg",
      video: "https://www.youtube.com/results?search_query=Bottle+Soap+Dispenser",
    },
  ],
  metal: [
    {
      title: "Tin Can Lantern",
      steps: ["Clean can", "Punch holes", "Paint", "Add candle"],
      details: `Wash and dry an empty tin can (soup, beans, etc.). Use a hammer and nail to punch small holes in patterns—stars, moons, or abstract designs. Paint the outside with heat-resistant spray paint for extra flair.

Place a tea light or LED candle inside. The holes let light shine through, creating beautiful shadows on walls. These lanterns are perfect for outdoor evenings or festive decor, turning trash into magical lighting.`,
      price: "₹50–₹150",
      img: "https://tse4.mm.bing.net/th/id/OIP.qVsohiI-6AjezoBMn-ku7gHaFo?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Lantern+DIY",
    },
    {
      title: "Aluminum Can Wind Spinner",
      steps: ["Cut can into spirals", "Shape blades", "Attach to stick", "Hang outdoors"],
      details: `Cut an aluminum can into a continuous spiral strip, leaving a small circle in the center. Bend the strip into a pinwheel shape, alternating directions for each blade.

Attach the center to a wooden stick or dowel with a nail or screw. Hang it where wind can catch the blades—it spins beautifully in breezes, adding movement and color to gardens or balconies.`,
      price: "₹40–₹120",
      img: "https://i.pinimg.com/originals/31/a2/de/31a2de4435b61771f7a137a0b8c1f967.jpg",
      video: "https://www.youtube.com/results?search_query=Aluminum+Can+Wind+Spinner",
    },
    {
      title: "Metal Spoon Hooks",
      steps: ["Bend spoon handles", "Screw to board", "Paint", "Hang items"],
      details: `Take old metal spoons and bend the handles upward at a 90-degree angle. Screw the bowl part into a wooden board or directly into the wall. Paint the spoons for a pop of color.

Use these hooks to hang keys, coats, or kitchen towels. They’re sturdy, stylish, and give old utensils a second life as functional decor.`,
      price: "₹0–₹100",
      img: "https://i.etsystatic.com/16244989/r/il/51c8e5/1656692922/il_794xN.1656692922_ejf8.jpg",
      video: "https://www.youtube.com/results?search_query=Metal+Spoon+Hooks+DIY",
    },
    {
      title: "Tin Can Planters",
      steps: ["Clean can", "Paint", "Add drainage holes", "Plant herbs"],
      details: `Wash and dry tin cans thoroughly. Paint them in bright colors or patterns. Punch a few small holes in the bottom for drainage.

Fill with soil and plant herbs, succulents, or small flowers. These planters are perfect for windowsills or balconies and add a rustic touch to your space.`,
      price: "₹60–₹150",
      img: "https://tse2.mm.bing.net/th/id/OIP.2doKYPhd1WCfSndghisFqAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Planters",
    },
    {
      title: "Aluminum Can Jewelry",
      steps: ["Cut can into shapes", "Sand edges", "Paint", "Add string"],
      details: `Cut aluminum cans into small shapes—hearts, stars, or circles. Sand the edges smooth to avoid cuts. Paint or decorate with markers.

Punch a hole at the top and thread string or wire to make earrings, pendants, or keychains. These lightweight accessories are eco-friendly and eye-catching.`,
      price: "₹50–₹120",
      img: "https://i.pinimg.com/originals/71/b6/7d/71b67d67700b19af229baca6c41a10e5.jpg",
      video: "https://www.youtube.com/results?search_query=Aluminum+Can+Jewelry+DIY",
    },
    {
      title: "Metal Bottle Cap Magnets",
      steps: ["Clean caps", "Glue magnets", "Decorate", "Stick to fridge"],
      details: `Collect bottle caps and clean them thoroughly. Glue small magnets to the back using strong adhesive. Decorate the front with paint, stickers, or photos.

These magnets are perfect for holding notes, photos, or shopping lists on your fridge. Each one represents a beverage enjoyed and recycled thoughtfully.`,
      price: "₹40–₹100",
      img: "https://i.pinimg.com/736x/e2/fa/9b/e2fa9be5c5c33f009f2fbeed9681615f.jpg",
      video: "https://www.youtube.com/results?search_query=Bottle+Cap+Magnets+DIY",
    },
    {
      title: "Tin Can Utensil Holder",
      steps: ["Clean can", "Wrap with fabric", "Decorate", "Fill with utensils"],
      details: `Wash and dry a large tin can (e.g., coffee can). Wrap the outside with fabric, ribbon, or twine, securing it with glue. Decorate with paint or stickers.

Fill the can with kitchen utensils, pens, or makeup brushes. This simple project turns trash into a stylish organizer for your desk or kitchen.`,
      price: "₹80–₹180",
      img: "https://sustainmycrafthabit.com/wp-content/uploads/2020/05/Painted-Tin-Can-Utensil-Holder-18.jpg.webp",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Utensil+Holder",
    },
    {
      title: "Aluminum Can Lantern Garland",
      steps: ["Cut can bottoms", "Punch holes", "String together", "Add lights"],
      details: `Cut the bottoms off aluminum cans and punch small holes in patterns. String the can bottoms together with wire or fishing line, spacing them evenly.

Hang the garland outdoors and place LED lights inside each can. The holes create beautiful light patterns, turning trash into festive decor.`,
      price: "₹100–₹250",
      img: "https://content.instructables.com/FIL/6LE9/ICMHN1BP/FIL6LE9ICMHN1BP.jpg?auto=webp&fit=bounds&frame=1&height=1024auto=webp&frame=1&height=300",
      video: "https://www.youtube.com/results?search_query=Aluminum+Can+Lantern+Garland",
    },
    {
      title: "Metal Key Wind Chime",
      steps: ["Collect old keys", "Attach to ring", "Add string", "Hang outdoors"],
      details: `Gather old keys from junk drawers or thrift stores. Attach them to a metal ring or wooden dowel using string or wire, spacing them at different lengths.

Hang the wind chime where breezes can catch the keys. The gentle clinking creates soothing music, turning forgotten keys into a decorative piece.`,
      price: "₹120–₹250",
      img: "https://i.pinimg.com/originals/da/f3/01/daf301193fa3316acf129b7eb998d5fa.jpg",
      video: "https://www.youtube.com/results?search_query=Metal+Key+Wind+Chime",
    },
    {
      title: "Tin Can Candle Holders",
      steps: ["Clean can", "Cut designs", "Paint", "Add candle"],
      details: `Wash and dry tin cans thoroughly. Use a craft knife or scissors to cut intricate designs into the sides. Paint the cans in metallic or matte colors.

Place a tea light or small candle inside. The cut-out designs cast beautiful shadows when lit, creating a cozy ambiance for evenings.`,
      price: "₹70–₹160",
      img: "https://media.susieharrisblog.com/wp-content/uploads/2023/05/Inexpensive-Tin-Can-Candle-Holder.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Candle+Holders",
    },
    {
      title: "Aluminum Can Bird Feeder",
      steps: ["Cut can in half", "Punch holes", "Add perches", "Fill with seeds"],
      details: `Cut an aluminum can in half horizontally. Punch small holes near the bottom for drainage and larger holes on the sides for perches (use wooden sticks or dowels).

Fill the can with birdseed and hang it from a tree branch or balcony. Birds will flock to this simple feeder, and you’ll keep aluminum cans out of landfills.`,
      price: "₹60–₹150",
      img: "https://1.bp.blogspot.com/-onzYjil6_tY/VOqKVn_TSaI/AAAAAAAAG6o/AQhrtewjwsQ/s1600/aluminum-can-bird-feeders.jpg",
      video: "https://www.youtube.com/results?search_query=Aluminum+Can+Bird+Feeder",
    },
    {
      title: "Metal Spoon Wind Chime",
      steps: ["Bend spoons", "Attach to ring", "Add string", "Hang outdoors"],
      details: `Take old metal spoons and bend the handles slightly to create movement. Attach the spoons to a metal ring or wooden dowel using string or wire.

Hang the wind chime where breezes can catch the spoons. The gentle clinking creates a soothing sound, turning old utensils into a decorative piece.`,
      price: "₹100–₹220",
      img: "https://i.pinimg.com/originals/9e/8c/a0/9e8ca0a86eab01aa525fdafaac56362e.jpg",
      video: "https://www.youtube.com/results?search_query=Metal+Spoon+Wind+Chime",
    },
    {
      title: "Tin Can Pencil Holder",
      steps: ["Clean can", "Wrap with paper", "Decorate", "Fill with pens"],
      details: `Wash and dry a tin can thoroughly. Wrap the outside with decorative paper, fabric, or washi tape. Decorate with paint, stickers, or markers.

Fill the can with pens, pencils, or makeup brushes. This simple project turns trash into a stylish organizer for your desk or vanity.`,
      price: "₹50–₹120",
      img: "https://tse1.explicit.bing.net/th/id/OIP.wHkDDw5p-ftXPgAC_38iagHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Pencil+Holder",
    },
    {
      title: "Aluminum Can Coasters",
      steps: ["Cut can into circles", "Sand edges", "Paint", "Seal with resin"],
      details: `Cut aluminum cans into small circles (about 3–4 inches in diameter). Sand the edges smooth to avoid cuts. Paint or decorate the circles with patterns or designs.

Seal the coasters with clear resin or Mod Podge to protect the surface. These coasters are lightweight, durable, and perfect for protecting tables from hot or cold drinks.`,
      price: "₹80–₹180",
      img: "https://th.bing.com/th/id/R.d075ec571938c52954ae1be4360f3f10?rik=tprfkPfIMD4EFA&riu=http%3a%2f%2fartismessy.com%2fwp-content%2fuploads%2f2020%2f08%2faluminum-can-coaster-image-scaled.jpg&ehk=W1zZIhKZuintiECa2Z6712zeNJEWyRWrEDeDzVAsKeA%3d&risl=&pid=ImgRaw&r=0",
      video: "https://www.youtube.com/results?search_query=Aluminum+Can+Coasters",
    },
    {
      title: "Metal Bottle Cap Wall Art",
      steps: ["Collect caps", "Arrange in pattern", "Glue to board", "Hang"],
      details: `Gather bottle caps in various colors and designs. Arrange them in a pattern or image (e.g., flowers, abstract shapes) on a wooden board or canvas.

Glue the caps in place and let dry. Hang the finished piece on the wall for a unique, eye-catching art installation made from recycled materials.`,
      price: "₹150–₹350",
      img: "https://i.pinimg.com/originals/fa/89/27/fa89274b720ca3115a3bf00d5f170496.jpg",
      video: "https://www.youtube.com/results?search_query=Bottle+Cap+Wall+Art",
    },
    {
      title: "Tin Can Herb Garden",
      steps: ["Clean cans", "Paint", "Add drainage holes", "Plant herbs"],
      details: `Wash and dry tin cans thoroughly. Paint them in bright colors or patterns. Punch small holes in the bottom for drainage.

Fill the cans with soil and plant herbs like basil, mint, or parsley. Arrange them on a windowsill or balcony for a mini herb garden that’s both functional and decorative.`,
      price: "₹100–₹250",
      img: "https://bloomyheaven.com/wp-content/uploads/2024/12/Recycled-Tin-Can-Herb-Garden.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Herb+Garden",
    },
    {
      title: "Aluminum Can Wind Chime",
      steps: ["Cut can into strips", "Shape into chimes", "Attach to ring", "Hang outdoors"],
      details: `Cut an aluminum can into long, thin strips. Bend the strips into chime shapes (e.g., tubes, spirals). Attach the strips to a metal ring or wooden dowel using string or wire.

Hang the wind chime where breezes can catch the chimes. The gentle sounds create a soothing atmosphere, turning trash into a musical decoration.`,
      price: "₹90–₹200",
      img: "https://tse4.mm.bing.net/th/id/OIP.V0bHV9LX7osCUrJRRmQP5QHaJ6?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Aluminum+Can+Wind+Chime",
    },
    {
      title: "Metal Key Photo Holder",
      steps: ["Bend keys", "Glue to base", "Clip photos", "Display"],
      details: `Take old keys and bend the handles slightly to create a clip shape. Glue the base of each key to a wooden or metal base.

Use the bent handles to clip photos, notes, or small artwork. This simple project turns forgotten keys into a functional and decorative photo holder.`,
      price: "₹70–₹160",
      img: "https://i.pinimg.com/originals/7d/a4/ad/7da4ad95bdb42190826facb921592be3.jpg",
      video: "https://www.youtube.com/results?search_query=Metal+Key+Photo+Holder",
    },
    {
      title: "Tin Can Organizer",
      steps: ["Clean cans", "Paint", "Attach to board", "Label sections"],
      details: `Wash and dry tin cans thoroughly. Paint them in bright colors or patterns. Attach the cans to a wooden board or wall using strong adhesive or screws.

Label each can for different items (e.g., pens, scissors, makeup). This organizer keeps your space tidy and turns trash into a stylish storage solution.`,
      price: "₹120–₹280",
      img: "https://tse1.mm.bing.net/th/id/OIP.ctdeDS_om8SZ-Vdfd5r9PAHaGy?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Organizer",
    },
  ],
  ewaste: [
    {
      title: "Circuit Board Coasters",
      steps: ["Collect old PCBs", "Cut to size", "Sand edges", "Seal with resin"],
      details: `Gather old computer motherboards or circuit boards from broken electronics. Cut them into square or circular shapes (3-4 inches) using a saw or have them professionally cut. Sand the edges smooth to avoid cuts.

Seal with clear epoxy resin to protect the components and create a glossy finish. These tech-inspired coasters are conversation starters and perfect for geeky home decor.`,
      price: "₹100–₹300",
      img: "https://tse2.mm.bing.net/th/id/OIP.NRLyFT4_19S3bjRGX2dwRQHaE6?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Circuit+Board+Coasters+DIY",
    },
    {
      title: "Old CD Wall Art",
      steps: ["Collect CDs", "Clean surface", "Arrange pattern", "Glue to board"],
      details: `Gather scratched or unwanted CDs and DVDs. Clean them thoroughly with alcohol. Arrange them on a wooden board in geometric patterns, flowers, or abstract designs.

Glue each CD in place and hang the finished piece. The reflective surface creates dazzling light effects, turning e-waste into stunning wall decor.`,
      price: "₹50–₹150",
      img: "https://i.ytimg.com/vi/b9fuNoUYDqI/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Old+CD+Wall+Art+DIY",
    },
    {
      title: "Keyboard Key Jewelry",
      steps: ["Remove keys from keyboard", "Clean thoroughly", "Drill hole", "Attach jump ring"],
      details: `Take keys from old, broken keyboards. Clean them with soapy water and let dry. Use a small drill to make a hole at the top of each key. Attach jump rings to turn them into earrings, pendants, or keychains.

Paint or leave them as-is for a retro tech look. Each piece represents thousands of typed words and gives e-waste a fashionable second life.`,
      price: "₹40–₹120",
      img: "https://i.etsystatic.com/40526114/r/il/1e2322/5402707143/il_600x600.5402707143_a8i3.jpg",
      video: "https://www.youtube.com/results?search_query=Keyboard+Key+Jewelry+DIY",
    },
    {
      title: "USB Cable Organizer",
      steps: ["Cut old USB cables", "Strip ends", "Braid together", "Add clips"],
      details: `Cut old or damaged USB cables into 6-8 inch lengths. Strip the outer insulation to expose the inner colored wires. Braid three cables together to create a strong, colorful cord.

Attach binder clips or carabiners to the ends. Use them to organize desk cables, hang plants, or secure notes. This project turns tangled e-waste into functional organizers.`,
      price: "₹30–₹80",
      img: "https://images-cdn.ubuy.co.in/641d49ccfa577c6a8852a243-crafstor-handmade-wooden-usb-extension.jpg",
      video: "https://www.youtube.com/results?search_query=USB+Cable+Organizer+DIY",
    },
    {
      title: "Old Phone Case Planter",
      steps: ["Clean phone case", "Add drainage holes", "Fill with soil", "Plant succulent"],
      details: `Take broken or unwanted phone cases (plastic or silicone). Punch 3-4 small holes in the bottom for drainage. Fill with potting soil and plant small succulents or cacti.

These mini planters are perfect for desks and add a quirky touch. Each one saves a phone case from the landfill while growing something beautiful.`,
      price: "₹20–₹60",
      img: "https://img.freepik.com/premium-photo/retro-rotary-phone-repurposed-as-succulent-planter_952832-125381.jpg",
      video: "https://www.youtube.com/results?search_query=Old+Phone+Case+Planter+DIY",
    },
    {
      title: "Wire Wrapped Stone Art",
      steps: ["Collect old copper wires", "Find smooth stones", "Wrap wire around stone", "Add hook"],
      details: `Gather old electrical wires and strip them to reveal copper. Find smooth river stones or pebbles. Wrap the copper wire artistically around each stone, creating webs, spirals, or geometric patterns.

Attach a small hook to turn them into wall hangings or ornaments. The contrast between rough stone and shiny wire creates stunning decorative pieces.`,
      price: "₹60–₹150",
      img: "https://i.ytimg.com/vi/1q3wVt3n7Po/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Wire+Wrapped+Stone+DIY",
    },
    {
      title: "Hard Drive Clock",
      steps: ["Disassemble old hard drive", "Clean components", "Attach clock mechanism", "Mount on wall"],
      details: `Take apart an old computer hard drive (keep the magnetic discs and metal casing). Clean all components thoroughly. Remove the central spindle and attach a clock mechanism.

Keep the magnetic discs as decorative elements or remove them for a steampunk look. This industrial clock becomes a focal point in any room and gives dead tech new purpose.`,
      price: "₹200–₹500",
      img: "https://content.instructables.com/ORIG/FDV/CQ6X/JJEK2MQS/FDVCQ6XJJEK2MQS.jpg?auto=webp&frame=1&width=2100",
      video: "https://www.youtube.com/results?search_query=Hard+Drive+Clock+DIY",
    },
    {
      title: "Old Mouse Pad Bags",
      steps: ["Cut mouse pad", "Sew sides", "Add strap", "Decorate"],
      details: `Take worn-out mouse pads and cut them into bag shapes (pencil case, makeup bag, or small tote). Sew or glue the sides together, leaving an opening. Add a zipper or button closure.

Decorate with fabric paint or patches. These waterproof bags are durable, unique, and keep mouse pads out of trash bins.`,
      price: "₹50–₹120",
      img: "https://tse1.mm.bing.net/th/id/OIP.-V_Oo-Cd7H7oaGRlIA0UMgHaGt?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Mouse+Pad+Bag+DIY",
    },
    {
      title: "RAM Module Photo Frame",
      steps: ["Remove RAM sticks", "Clean gold contacts", "Glue photo to chip", "Mount on wall"],
      details: `Collect old RAM modules from upgraded computers. Clean the gold contacts gently. Print small photos (2x2 inches) and glue them onto the memory chips.

Mount multiple RAM sticks on a board in a pattern. The green circuit board and gold contacts create a techy frame for your memories. Perfect for geek chic decor.`,
      price: "₹80–₹200",
      img: "https://i.etsystatic.com/34612797/r/il/cb5b60/4668386025/il_fullxfull.4668386025_dcp8.jpg",
      video: "https://www.youtube.com/results?search_query=RAM+Module+Photo+Frame+DIY",
    },
    {
      title: "Earphone Cord Bracelets",
      steps: ["Cut old earphone cords", "Wrap around wrist", "Tie knots", "Add beads"],
      details: `Cut the cord from broken earphones into 7-8 inch lengths. Wrap the colorful cord around your wrist to measure length. Tie secure knots and trim excess.

Add small beads or charms between knots for flair. These durable, waterproof bracelets are fun, free, and keep tangled cords from the trash. Make different colors to match every outfit!`,
      price: "₹20–₹50",
      img: "https://tse1.mm.bing.net/th/id/OIP.LgCAg1VgLHj06PNH0amepAHaIL?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Earphone+Cord+Bracelet+DIY",
    },
  ],
  clothes: [
    {
      title: "Denim Tote Bag",
      steps: ["Cut old jeans", "Sew bottom", "Add handles", "Decorate"],
      details: `Take worn-out jeans and cut off the legs below the crotch. Sew the bottom closed to create a bag. Use the waistband as the top edge and add straps from the leg seams or cut from the remaining fabric.

Add pockets from the original jeans for extra storage. These sturdy totes last forever and give old denim a stylish second life.`,
      price: "₹100–₹250",
      img: "https://i.etsystatic.com/13618049/r/il/0b0438/3086063975/il_1588xN.3086063975_43wh.jpg",
      video: "https://www.youtube.com/results?search_query=Denim+Tote+Bag+DIY",
    },
    {
      title: "T-Shirt Yarn Bowl",
      steps: ["Cut t-shirt into strips", "Stretch to curl", "Coil into bowl", "Sew layers"],
      details: `Cut old cotton t-shirts into 1-inch wide spirals (start at bottom, cut upward). Stretch each strip—it will naturally curl into yarn. Coil the "yarn" into a bowl shape, sewing layers together with needle and thread.

Use bright colors or mix patterns. These bowls are washable, durable, and perfect for keys, fruit, or as pet feeding bowls.`,
      price: "₹80–₹180",
      img: "https://i.pinimg.com/originals/fd/44/2e/fd442e40071239350f072b909c10ae98.jpg",
      video: "https://www.youtube.com/results?search_query=T-Shirt+Yarn+Bowl+DIY",
    },
    {
      title: "Fabric Scrap Coasters",
      steps: ["Collect fabric scraps", "Cut squares", "Layer and quilt", "Bind edges"],
      details: `Gather fabric scraps from old clothes, bedding, or sewing projects. Cut into 4x4 inch squares. Layer 3-4 squares with batting in between. Quilt them together in simple patterns.

Bind the edges with bias tape or extra fabric. Mix patterns, colors, and textures. These absorbent coasters protect tables and use up tiny fabric pieces that would otherwise be waste.`,
      price: "₹40–₹100",
      img: "https://tse3.mm.bing.net/th/id/OIP.KKYVGRTjpstQ84Zucsr_6QHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Fabric+Scrap+Coasters+DIY",
    },
    {
      title: "Old Sweater Mittens",
      steps: ["Cut sleeves off sweater", "Trace hand", "Sew edges", "Add lining"],
      details: `Take an unwearable wool sweater. Cut off the sleeves and turn them inside out. Trace your hand with extra space, then cut two mitten shapes per sleeve. Sew the edges, leaving the cuff open.

Add a soft fleece lining for warmth. These cozy mittens are perfect for winter and give old sweaters a practical second life.`,
      price: "₹60–₹150",
      img: "https://tse1.mm.bing.net/th/id/OIP.Miy_9gxgP9uSrUwukKp2pgHaFs?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Sweater+Mittens+DIY",
    },
    {
      title: "Scarf Wall Hanging",
      steps: ["Collect old scarves", "Stretch on embroidery hoop", "Trim ends", "Add tassels"],
      details: `Gather vintage or unwanted scarves with interesting patterns. Stretch them taut on large embroidery hoops or wooden dowels. Trim frayed ends neatly.

Add tassels or pom-poms made from scrap yarn. Hang multiple hoops at different heights for a boho wall display. This turns forgotten accessories into statement art.`,
      price: "₹50–₹120",
      img: "https://tse4.mm.bing.net/th/id/OIP.jW_78RcoUkWxqdiGhzGCgAHaJw?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Scarf+Wall+Hanging+DIY",
    },
    {
      title: "Button Art Canvas",
      steps: ["Collect buttons", "Sketch design", "Glue buttons", "Frame"],
      details: `Save buttons from old clothes or hit thrift stores for bulk buttons. Sketch a design on canvas (heart, tree, quote, or abstract). Glue buttons in place using fabric glue or a hot glue gun.

Vary sizes and colors for depth. Frame it for a 3D art piece that's tactile and colorful. Each button has a history—now it's part of your story.`,
      price: "₹100–₹300",
      img: "https://craftsbyamanda.com/wp-content/uploads/2012/05/vibrant-button-tree-amanda-formaro-top.jpg",
      video: "https://www.youtube.com/results?search_query=Button+Art+Canvas+DIY",
    },
    {
      title: "Sock Monkey Toy",
      steps: ["Cut old socks", "Stuff with scraps", "Sew features", "Add details"],
      details: `Take clean cotton socks (colorful or patterned). Cut and sew into a monkey shape—body, head, arms, legs, and tail. Stuff with fabric scraps or old pillow filling.

Sew on button eyes and embroider a smile. Add a hat from another sock scrap. These adorable toys are nostalgic, free, and keep socks from the trash. Kids love them!`,
      price: "₹30–₹80",
      img: "https://i.pinimg.com/736x/d8/35/b2/d835b2395f7fc9e9cc8ee34c5f665b31.jpg",
      video: "https://www.youtube.com/results?search_query=Sock+Monkey+DIY",
    },
    {
      title: "Zipper Pouch",
      steps: ["Collect zippers", "Cut fabric", "Sew sides", "Add lining"],
      details: `Save zippers from old clothes or buy bulk cheap ones. Cut two fabric rectangles (zipper length + 4 inches). Sew the zipper between them. Sew sides and bottom, leaving top open.

Add a lining for durability. Use for pens, makeup, or cables. Each pouch saves a zipper from landfill and organizes your life. Make them in different sizes!`,
      price: "₹40–₹100",
      img: "https://tse3.mm.bing.net/th/id/OIP.q9YBgLmek58w-rzpjhQ6XAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Zipper+Pouch+DIY",
    },
    {
      title: "Tie-Dye T-Shirt Rug",
      steps: ["Cut old t-shirts", "Tie-dye strips", "Braid strips", "Coil into rug"],
      details: `Cut faded t-shirts into 1-inch wide strips. Tie-dye them in bright colors if the shirts are dull. Braid 3-4 strips together into a long cord. Coil the braid into a rug shape, sewing layers together.

These soft, washable rugs are perfect for bathrooms or entryways. Each rug uses 15-20 old shirts—major waste reduction with maximum coziness!`,
      price: "₹120–₹280",
      img: "https://tse3.mm.bing.net/th/id/OIP.6S5FvSoIEV21-x6uQdRGKwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=T-Shirt+Rug+DIY",
    },
    {
      title: "Fabric Bowl Liner",
      steps: ["Cut fabric circle", "Mix fabric stiffener", "Drape over bowl", "Dry"],
      details: `Cut a fabric circle 2 inches larger than a mixing bowl. Mix fabric stiffener (or diluted white glue + water). Dip the fabric completely, squeeze out excess. Drape over an inverted bowl.

Let dry 24 hours—it will harden into a bowl shape. Remove and trim edges. These lined bowls are perfect for keys, jewelry, or pet treats. They're washable and reusable!`,
      price: "₹50–₹120",
      img: "https://hearthandvine.com/wp-content/uploads/2017/03/bowl-covers-from-fat-quarters-HV.jpg",
      video: "https://www.youtube.com/results?search_query=Fabric+Bowl+Liner+DIY",
    },
    {
      title: "Old Belt Key Holder",
      steps: ["Collect leather belts", "Cut to size", "Add hooks", "Mount on wall"],
      details: `Gather unwanted leather belts. Cut to 12-18 inches and sand edges. Attach 3-4 vintage hooks or S-hooks with screws. Mount the belt on the wall horizontally.

The distressed leather adds rustic charm. Hang keys, leashes, or lanyards. Each belt has character—scratches, patina, and history—now it's functional decor.`,
      price: "₹80–₹200",
      img: "https://tse2.mm.bing.net/th/id/OIP.t2wzNUlpxDR1UQvYg_-67AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Old+Belt+Key+Holder+DIY",
    },
    {
      title: "Quilted Table Runner",
      steps: ["Collect fabric scraps", "Cut squares", "Sew patchwork", "Add batting", "Quilt"],
      details: `Save fabric scraps from sewing projects or old clothes. Cut into 5-inch squares. Sew together in a patchwork pattern. Add batting and backing fabric. Quilt in simple lines or patterns.

Bind the edges. Each square tells a story—that shirt from college, those curtains from grandma's house. Now they're a cohesive, sentimental table runner.`,
      price: "₹150–₹350",
      img: "https://tse1.mm.bing.net/th/id/OIP.LRksvXW7_bNjARSTrV8r7QHaHd?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Quilted+Table+Runner+DIY",
    },
    {
      title: "Ribbon Bookmarks",
      steps: ["Collect ribbon scraps", "Cut to size", "Add charm", "Seal ends"],
      details: `Save ribbon scraps from gifts or buy bulk cheap ribbon. Cut into 8x1 inch strips. Fold in half lengthwise and sew or glue. Add a charm, tassel, or bead to the folded end.

Seal raw edges with clear nail polish or fray for a boho look. These colorful bookmarks never fall out of books and use up tiny ribbon scraps. Make sets as gifts!`,
      price: "₹20–₹60",
      img: "https://images.saymedia-content.com/.image/t_share/MTc2Mjk3NTM1NTk3OTEzMjc4/ribbon-craft-ideas.jpg",
      video: "https://www.youtube.com/results?search_query=Ribbon+Bookmarks+DIY",
    },
    {
      title: "Lace Lampshade",
      steps: ["Collect vintage lace", "Cut to size", "Glue to shade", "Trim excess"],
      details: `Find old lace doilies, curtains, or tablecloths at thrift stores. Cut to fit your lampshade (leave 1-inch overlap). Apply fabric glue to the shade and smooth the lace on.

Trim excess and seal with more glue. When lit, the lace casts beautiful shadows. This transforms a boring shade into a romantic statement piece.`,
      price: "₹60–₹150",
      img: "https://tse1.mm.bing.net/th/id/OIP.-cS8rpBtluvXtC9wghRgRwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Lace+Lampshade+DIY",
    },
    {
      title: "Pocket Tissue Holder",
      steps: ["Cut fabric rectangle", "Sew sides", "Add velcro", "Insert tissue"],
      details: `Cut a 5x8 inch fabric rectangle (old shirt fabric works great). Fold in half, sew sides, leaving top open. Add velcro or a button closure. Insert a small tissue pack.

These are perfect for purses, pockets, or cars—no more crumpled tissues! Use cute patterns or sentimental fabrics (baby's first onesie, wedding shirt).`,
      price: "₹30–₹70",
      img: "https://tse3.mm.bing.net/th/id/OIP.rGZjQUmuJOUD0ZXE1iZe_QHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Pocket+Tissue+Holder+DIY",
    },
  ],
  cardboard: [
    {
      title: "Cardboard Tube Organizer",
      steps: ["Cut tubes to height", "Arrange in box", "Decorate", "Fill with items"],
      details: `Collect empty cardboard tubes from paper towels, toilet paper, or wrapping paper. Cut them to equal heights (e.g., 4–6 inches) and arrange them vertically inside a shoebox or small cardboard box.

Decorate the outside with paint, washi tape, or fabric. Use the tubes to organize pens, makeup brushes, or cables. This simple project turns trash into a customizable desk organizer.`,
      price: "₹0–₹80",
      img: "https://tse1.mm.bing.net/th/id/OIP.P3_6OHRX3y9-nKpb70DkygHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Cardboard+Tube+Organizer+DIY",
    },
    {
      title: "Cardboard Playhouse",
      steps: ["Cut box panels", "Assemble with tape", "Paint", "Add windows/doors"],
      details: `Use a large appliance box (e.g., fridge or TV box). Cut out windows, doors, and a peaked roof. Assemble the panels with strong packing tape or glue.

Paint the house with non-toxic paint and add details like shutters or a mailbox. Kids can decorate it further with stickers or drawings. This playhouse turns a single box into hours of imaginative fun.`,
      price: "₹0–₹200",
      img: "https://i.ytimg.com/vi/m5HFamWvbEU/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Playhouse+DIY",
    },
    {
      title: "Cardboard Wall Art",
      steps: ["Cut shapes from cardboard", "Layer and glue", "Paint", "Hang"],
      details: `Cut cardboard into geometric shapes (triangles, hexagons, etc.) or nature-inspired designs (leaves, animals). Layer and glue the pieces to create dimension.

Paint the finished piece with acrylics or spray paint. Hang it on the wall for a lightweight, eco-friendly art installation. This project turns flat cardboard into textured decor.`,
      price: "₹50–₹150",
      img: "https://app.contentgoblin.ai/media/users/354/article_images/cardboard_wall_art_for_home_decor.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Wall+Art+DIY",
    },
    {
      title: "Cardboard Cat Scratcher",
      steps: ["Cut corrugated cardboard", "Roll into tight spiral", "Glue layers", "Add catnip"],
      details: `Cut corrugated cardboard into long, 2-inch wide strips. Roll the strips tightly into a spiral, gluing each layer to the previous one. Secure the end with tape.

Sprinkle catnip on top to attract your cat. This scratcher is sturdy, inexpensive, and satisfies your cat’s natural scratching instincts while reusing cardboard.`,
      price: "₹0–₹60",
      img: "https://m.media-amazon.com/images/I/81PK-3DyCnL._AC_SL1500_.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Cat+Scratcher+DIY",
    },
    {
      title: "Cardboard Drawer Dividers",
      steps: ["Measure drawer", "Cut cardboard strips", "Assemble with glue", "Insert"],
      details: `Measure your drawer’s interior. Cut cardboard into strips to create compartments for socks, underwear, or office supplies. Assemble the strips into a grid using hot glue or tape.

Insert the dividers into the drawer. This no-cost solution keeps small items organized and prevents clutter from spreading.`,
      price: "₹0",
      img: "https://i.ytimg.com/vi/QaiLwXhMMno/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Drawer+Dividers+DIY",
    },
    {
      title: "Cardboard Magazine Holder",
      steps: ["Cut box into shape", "Fold and glue", "Decorate", "Fill with magazines"],
      details: `Cut a cereal box or shoebox into a diagonal shape, leaving the back taller than the front. Fold and glue the sides to create a slanted holder.

Decorate with wrapping paper, paint, or fabric. Use it to store magazines, files, or notebooks on a shelf or desk. This project turns a single box into a stylish organizer.`,
      price: "₹0–₹50",
      img: "https://www.unknownbrewing.com/wp-content/uploads/2024/05/Cardboard-Magazine-Holder-768x782.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Magazine+Holder+DIY",
    },
    {
      title: "Cardboard Jewelry Box",
      steps: ["Cut box into layers", "Glue compartments", "Decorate", "Add lid"],
      details: `Use a sturdy shoebox. Cut cardboard into smaller pieces to create compartments for rings, earrings, and necklaces. Glue the pieces inside the box.

Decorate the outside with fabric, paint, or decoupage. Add a lid for a polished finish. This jewelry box keeps accessories organized and turns trash into treasure.`,
      price: "₹50–₹150",
      img: "https://m.media-amazon.com/images/I/71SJbJLlGGL.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Jewelry+Box+DIY",
    },
    {
      title: "Cardboard Pet Bed",
      steps: ["Cut box to size", "Line with cushion", "Decorate", "Add pet blanket"],
      details: `Choose a sturdy cardboard box large enough for your pet. Cut it to a comfortable height. Line the bottom with a cushion or folded blanket.

Decorate the outside with paint or fabric. This cozy bed gives your pet a dedicated space while reusing a box that would otherwise be discarded.`,
      price: "₹0–₹100",
      img: "https://i.ytimg.com/vi/36zGD8ihVJY/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Pet+Bed+DIY",
    },
    {
      title: "Cardboard Laptop Stand",
      steps: ["Cut box into shape", "Fold and glue", "Decorate", "Place laptop"],
      details: `Cut a cardboard box into a slanted stand with a flat base. Fold and glue the pieces to create a sturdy structure that elevates your laptop for better airflow.

Decorate with paint or stickers. This stand improves ergonomics and reduces heat buildup, all while reusing cardboard.`,
      price: "₹0–₹80",
      img: "https://i.pinimg.com/originals/12/c2/1d/12c21df5d1377ce18d312c7d00c3fadd.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Laptop+Stand+DIY",
    },
    {
      title: "Cardboard Plant Pot",
      steps: ["Cut box into shape", "Line with plastic", "Add soil", "Plant"],
      details: `Cut a cardboard box into a pot shape (e.g., square or round). Line the inside with a plastic bag to hold moisture. Fill with soil and plant herbs or small flowers.

Decorate the outside with paint or fabric. These pots are lightweight and biodegradable, perfect for temporary plant displays.`,
      price: "₹0–₹60",
      img: "https://m.media-amazon.com/images/I/71MUok2iAFL._AC_SL1500_.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Plant+Pot+DIY",
    },
    {
      title: "Cardboard Puzzle Storage",
      steps: ["Cut box into trays", "Label sections", "Store puzzle pieces", "Stack"],
      details: `Cut a cardboard box into shallow trays (e.g., shoebox lids). Label each tray with puzzle piece descriptions (e.g., "edges," "sky," "trees").

Use the trays to sort and store puzzle pieces. Stack the trays to save space. This system keeps puzzles organized and makes assembly easier.`,
      price: "₹0",
      img: "https://i.pinimg.com/originals/29/a5/7d/29a57d962a6d7fc824cf4bbdacd30151.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Puzzle+Storage+DIY",
    },
    {
      title: "Cardboard Wall Shelves",
      steps: ["Cut box into shelves", "Reinforce with glue", "Paint", "Mount on wall"],
      details: `Cut sturdy cardboard boxes into shelf shapes (e.g., rectangles or hexagons). Reinforce the edges with glue or tape for extra strength.

Paint or decorate the shelves. Mount them on the wall with strong adhesive strips or screws. These lightweight shelves are perfect for displaying small items like plants or books.`,
      price: "₹50–₹150",
      img: "https://tse2.mm.bing.net/th/id/OIP.R9iO2kCr6r0fPp8JhSFj4AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Cardboard+Wall+Shelves+DIY",
    },
    {
      title: "Cardboard Toy Car",
      steps: ["Cut box into car shape", "Add wheels", "Paint", "Play"],
      details: `Cut a cardboard box into a car shape (e.g., sedan or race car). Use bottle caps or cardboard circles for wheels. Attach the wheels with brads or glue.

Paint the car with bright colors and add details like headlights or a license plate. Kids can decorate it further with stickers. This toy car turns a box into a fun plaything.`,
      price: "₹0–₹80",
      img: "https://i.ytimg.com/vi/71yS4Zjx4iM/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Toy+Car+DIY",
    },
    {
      title: "Cardboard Desk Organizer",
      steps: ["Cut box into sections", "Assemble with glue", "Decorate", "Fill with items"],
      details: `Cut a cardboard box into sections for pens, notebooks, and other desk supplies. Assemble the sections into a grid using glue or tape.

Decorate with paint, fabric, or washi tape. This organizer keeps your desk tidy and turns trash into a functional accessory.`,
      price: "₹0–₹100",
      img: "https://i.pinimg.com/originals/bb/84/35/bb8435396ab60d4bdfc571a77bdc0e82.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Desk+Organizer+DIY",
    },
    {
      title: "Cardboard Photo Frame",
      steps: ["Cut box into frame shape", "Decorate", "Insert photo", "Hang"],
      details: `Cut a cardboard box into a frame shape (e.g., rectangle or heart). Decorate the frame with paint, glitter, or fabric.

Insert a photo and hang it on the wall. This lightweight frame turns cardboard into a personalized decor piece.`,
      price: "₹0–₹50",
      img: "https://i.ytimg.com/vi/2op4UHuUiQw/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Photo+Frame+DIY",
    },
    {
      title: "Cardboard Coasters",
      steps: ["Cut box into squares", "Layer with glue", "Decorate", "Seal"],
      details: `Cut cardboard into small squares (about 4x4 inches). Layer 2–3 squares with glue to create thickness. Decorate with paint, fabric, or decoupage.

Seal the coasters with Mod Podge or clear resin to protect them from moisture. These coasters are perfect for protecting tables from hot or cold drinks.`,
      price: "₹0–₹60",
      img: "https://i.ytimg.com/vi/XBVdPdyYZWE/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Coasters+DIY",
    },
    {
      title: "Cardboard Bookends",
      steps: ["Cut box into shapes", "Fill with sand/rice", "Decorate", "Place on shelf"],
      details: `Cut cardboard into bookend shapes (e.g., triangles or rectangles). Fill the inside with sand or rice for weight. Seal the opening with tape or glue.

Decorate the outside with paint, fabric, or stickers. These bookends keep books upright and add a personal touch to your shelf.`,
      price: "₹0–₹80",
      img: "https://diycraftbloom.com/wp-content/uploads/2025/02/6.-Cardboard-Bookends-559x1024.webp",
      video: "https://www.youtube.com/results?search_query=Cardboard+Bookends+DIY",
    },
    {
      title: "Cardboard Gift Box",
      steps: ["Cut box into template", "Fold and glue", "Decorate", "Fill with gift"],
      details: `Cut a cardboard box into a gift box template (e.g., cube or rectangle). Fold and glue the sides to create a sturdy box.

Decorate with wrapping paper, paint, or fabric. Fill the box with a gift and present it. This project turns trash into a beautiful, reusable gift box.`,
      price: "₹0–₹50",
      img: "https://tse1.mm.bing.net/th/id/OIP.J6DudzemMqlo6kWjtdOakwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Cardboard+Gift+Box+DIY",
    },
    {
      title: "Cardboard Wall Hooks",
      steps: ["Cut box into hooks", "Reinforce with glue", "Paint", "Mount on wall"],
      details: `Cut cardboard into hook shapes (e.g., curved or geometric). Reinforce the hooks with glue or tape for extra strength.

Paint or decorate the hooks. Mount them on the wall with strong adhesive or screws. These hooks are perfect for hanging coats, bags, or keys.`,
      price: "₹0–₹70",
      img: "https://tse2.mm.bing.net/th/id/OIP.yUKNoRgQH6_Bw-6jlBa6OQHaEO?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Cardboard+Wall+Hooks+DIY",
    },
    {
      title: "Cardboard Puzzle Board",
      steps: ["Cut box into board", "Decorate", "Assemble puzzle on board", "Store"],
      details: `Cut a large cardboard box into a flat board (e.g., 2x3 feet). Decorate the board with paint or fabric.

Assemble a puzzle on the board. When not in use, slide the board under a bed or behind a couch to save space. This project turns a box into a portable puzzle surface.`,
      price: "₹0–₹100",
      img: "https://i.ytimg.com/vi/qiHViJjpa0g/hqdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Cardboard+Puzzle+Board+DIY",
    },
  ],
  ceramic: [
    {
      title: "Broken Tile Mosaic Tabletop",
      steps: ["Collect tile pieces", "Arrange on table", "Glue", "Grout"],
      details: `Gather broken ceramic tiles, plates, or mugs. Clean the pieces and arrange them in a pattern on a wooden or metal tabletop. Use strong adhesive to glue the pieces in place.

Once dry, apply grout between the tiles to fill gaps. Seal the surface with a clear sealant. This mosaic tabletop turns broken ceramics into a durable, artistic surface.`,
      price: "₹200–₹500",
      img: "https://i.pinimg.com/originals/5b/8b/3f/5b8b3f9f5db16fed15d027f8791592c4.jpg",
      video: "https://www.youtube.com/results?search_query=Broken+Tile+Mosaic+Tabletop+DIY",
    },
    {
      title: "Ceramic Shard Wind Chime",
      steps: ["Drill holes in shards", "String with wire", "Hang", "Enjoy sounds"],
      details: `Collect broken ceramic pieces (e.g., plates, mugs). Drill small holes near the edges using a diamond-tipped drill bit. Thread wire or fishing line through the holes.

Hang the shards from a wooden or metal ring at varying lengths. When the wind blows, the shards chime together, creating soothing sounds. This project turns trash into a decorative outdoor piece.`,
      price: "₹150–₹350",
      img: "https://tse4.mm.bing.net/th/id/OIP.ovzNaEFzD0iRa6sx0fvc6wHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Ceramic+Shard+Wind+Chime+DIY",
    },
    {
      title: "Teacup Candle Holder",
      steps: ["Clean teacup", "Melt wax", "Add wick", "Pour wax"],
      details: `Use a chipped or mismatched teacup. Melt soy or beeswax in a double boiler. Place a wick in the center of the cup and secure it with a dab of glue.

Pour the melted wax into the cup and let it cool. Once set, trim the wick. This candle holder turns a broken teacup into a charming, functional decor piece.`,
      price: "₹100–₹250",
      img: "https://craftingagreenworld.com/wp-content/uploads/2016/11/How-to-Make-a-Teacup-Candle-Holder-2409-600x400.jpg",
      video: "https://www.youtube.com/results?search_query=Teacup+Candle+Holder+DIY",
    },
    {
      title: "Ceramic Tile Coasters",
      steps: ["Cut tiles to size", "Sand edges", "Decorate", "Seal"],
      details: `Use broken ceramic tiles or leftover tiles from a renovation. Cut them into small squares (about 4x4 inches) using a tile cutter. Sand the edges smooth.

Decorate the tiles with paint, markers, or decoupage. Seal the surface with clear resin or Mod Podge. These coasters protect tables from hot or cold drinks and add a stylish touch.`,
      price: "₹150–₹350",
      img: "https://tse1.explicit.bing.net/th/id/OIP.PPR4X9GUKkqgqgiiVKXoAgHaLG?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Ceramic+Tile+Coasters+DIY",
    },
    {
      title: "Broken Plate Wall Art",
      steps: ["Arrange plate pieces", "Glue to board", "Grout", "Hang"],
      details: `Collect broken ceramic plates. Arrange the pieces in a pattern or image (e.g., flowers, abstract shapes) on a wooden board or canvas. Glue the pieces in place.

Apply grout between the pieces to fill gaps. Let dry and hang the finished piece on the wall. This project turns broken plates into a unique, textured art installation.`,
      price: "₹200–₹500",
      img: "https://i.pinimg.com/originals/75/7a/06/757a069a9f509d2e365f2dae79f7ec73.jpg",
      video: "https://www.youtube.com/results?search_query=Broken+Plate+Wall+Art+DIY",
    },
    {
      title: "Ceramic Spoon Rest",
      steps: ["Clean broken ceramic", "Shape into rest", "Glue", "Use"],
      details: `Use a broken ceramic plate or bowl. Cut or break a piece into a small, flat shape (e.g., rectangle or oval). Sand the edges smooth.

Glue the piece to a small base (e.g., another ceramic shard or a wooden block). This spoon rest keeps your countertop clean while reusing broken ceramics.`,
      price: "₹50–₹150",
      img: "https://images.woodenstreet.de/image/data/Vareesha/manohar-yellow-white-ceramic-spoon-rests-set-of-two/1.jpg",
      video: "https://www.youtube.com/results?search_query=Ceramic+Spoon+Rest+DIY",
    },
    {
      title: "Teapot Planter",
      steps: ["Clean teapot", "Add drainage holes", "Fill with soil", "Plant"],
      details: `Use an old or chipped teapot. Drill small drainage holes in the bottom. Fill the teapot with potting soil and plant small flowers or herbs.

Place the teapot on a windowsill or balcony. This planter turns a broken teapot into a charming home for plants.`,
      price: "₹100–₹250",
      img: "https://th.bing.com/th/id/OIP.ve89GXXyi20_ROxRuS3PYwHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Teapot+Planter+DIY",
    },
    {
      title: "Ceramic Tile Trivet",
      steps: ["Arrange tiles", "Glue together", "Seal edges", "Use"],
      details: `Use small ceramic tiles or broken tile pieces. Arrange them in a square or rectangle on a flat surface. Glue the tiles together and let dry.

Seal the edges with grout or clear resin. This trivet protects your table from hot pots and pans while adding a decorative touch.`,
      price: "₹150–₹350",
      img: "https://i.etsystatic.com/17776797/d/il/4ab0b5/1769607824/il_340x270.1769607824_ah6e.jpg?version=1",
      video: "https://www.youtube.com/results?search_query=Ceramic+Tile+Trivet+DIY",
    },
    {
      title: "Broken Mug Bird Feeder",
      steps: ["Clean mug", "Attach wire", "Fill with seeds", "Hang outdoors"],
      details: `Use a broken or chipped mug. Attach wire or string to the handle for hanging. Fill the mug with birdseed.

Hang the feeder from a tree branch or balcony. Birds will flock to this simple feeder, and you’ll give a broken mug a second life.`,
      price: "₹50–₹150",
      img: "https://cdn.shopify.com/s/files/1/0365/5892/9965/files/broken_mug_used_as_a_bird_feeder_480x480.jpg?v=1675975293",
      video: "https://www.youtube.com/results?search_query=Broken+Mug+Bird+Feeder+DIY",
    },
    {
      title: "Ceramic Tile Picture Frame",
      steps: ["Cut tiles to size", "Arrange around photo", "Glue", "Hang"],
      details: `Use small ceramic tiles or broken tile pieces. Cut the tiles to fit around a photo (e.g., 4x6 inches). Arrange the tiles in a frame shape and glue them to a backing board.

Insert the photo and hang the frame on the wall. This project turns broken tiles into a unique, textured frame.`,
      price: "₹200–₹450",
      img: "https://tse1.mm.bing.net/th/id/OIP.WGkuNynjSaHld-r8ntJ6pQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Ceramic+Tile+Picture+Frame+DIY",
    },
    {
      title: "Ceramic Shard Garden Path",
      steps: ["Collect shards", "Dig shallow trench", "Arrange shards", "Fill gaps"],
      details: `Gather broken ceramic pieces (e.g., plates, mugs, tiles). Dig a shallow trench in your garden or yard. Arrange the shards in a pattern to create a path.

Fill the gaps between shards with sand or small pebbles. This garden path turns broken ceramics into a durable, decorative walkway.`,
      price: "₹100–₹300",
      img: "https://garden.lighting/content/images/2024/07/mirror-shard-mosaic.jpg",
      video: "https://www.youtube.com/results?search_query=Ceramic+Shard+Garden+Path+DIY",
    },
    {
      title: "Teacup Fairy Garden",
      steps: ["Clean teacup", "Add soil", "Plant tiny greens", "Decorate"],
      details: `Use a chipped or mismatched teacup. Fill it with potting soil and plant tiny succulents, moss, or herbs. Add miniature decorations like pebbles, twigs, or tiny figurines.

Place the teacup on a windowsill or balcony. This fairy garden turns a broken teacup into a magical, miniature world.`,
      price: "₹150–₹350",
      img: "https://tse4.mm.bing.net/th/id/OIP.s9e9BFCBX2n4WsnpwPVvEwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Teacup+Fairy+Garden+DIY",
    },
    {
      title: "Ceramic Tile Wall Hooks",
      steps: ["Cut tiles to size", "Drill holes", "Attach hooks", "Mount on wall"],
      details: `Use small ceramic tiles or broken tile pieces. Cut them into small squares (about 3x3 inches). Drill holes in the corners and attach small hooks.

Mount the tiles on the wall with screws or strong adhesive. These hooks are perfect for hanging coats, bags, or keys.`,
      price: "₹100–₹250",
      img: "https://tse1.explicit.bing.net/th/id/OIP.RWD5OZ5I5VBclY_C-KaY1gHaKi?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Ceramic+Tile+Wall+Hooks+DIY",
    },
    {
      title: "Broken Plate Garden Border",
      steps: ["Collect plate pieces", "Dig shallow trench", "Arrange pieces", "Fill gaps"],
      details: `Gather broken ceramic plates. Dig a shallow trench along a garden bed. Arrange the plate pieces vertically in the trench to create a border.

Fill the gaps with soil or small pebbles. This garden border turns broken plates into a decorative, functional edge for your garden.`,
      price: "₹50–₹200",
      img: "https://tse3.mm.bing.net/th/id/OIP.x3ZFLDLlyK02s9y4R053KQHaE0?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Broken+Plate+Garden+Border+DIY",
    },
    {
      title: "Ceramic Tile Coasters with Cork Backing",
      steps: ["Cut tiles to size", "Sand edges", "Glue cork", "Seal"],
      details: `Use small ceramic tiles or broken tile pieces. Cut them into small squares (about 4x4 inches). Sand the edges smooth.

Glue cork or felt to the back of each tile to protect surfaces. Seal the front with clear resin or Mod Podge. These coasters protect tables from hot or cold drinks.`,
      price: "₹200–₹400",
      img: "https://m.media-amazon.com/images/I/816uMZlEmLL._AC_SL1500_.jpg",
      video: "https://www.youtube.com/results?search_query=Ceramic+Tile+Coasters+Cork+DIY",
    },
    {
      title: "Teacup Succulent Planter",
      steps: ["Clean teacup", "Add drainage holes", "Fill with soil", "Plant succulents"],
      details: `Use a chipped or mismatched teacup. Drill small drainage holes in the bottom. Fill the teacup with potting soil and plant small succulents.

Place the teacup on a windowsill or balcony. This planter turns a broken teacup into a charming home for succulents.`,
      price: "₹100–₹250",
      img: "https://cdn.wonderfuldiy.com/wp-content/uploads/2019/05/Rock-filled-tea-cup-succulent-planters.jpg",
      video: "https://www.youtube.com/results?search_query=Teacup+Succulent+Planter+DIY",
    },
    {
      title: "Ceramic Shard Stepping Stones",
      steps: ["Collect shards", "Mix concrete", "Arrange shards", "Set"],
      details: `Gather broken ceramic pieces (e.g., plates, mugs, tiles). Mix concrete according to package instructions. Pour the concrete into a mold (e.g., pie tin or wooden frame).

Arrange the ceramic shards on top of the concrete in a pattern. Let the concrete set and harden. These stepping stones turn broken ceramics into durable, decorative garden paths.`,
      price: "₹150–₹400",
      img: "https://i.pinimg.com/originals/38/27/e6/3827e60c514849d22c698d24e6843bc4.png",
      video: "https://www.youtube.com/results?search_query=Ceramic+Shard+Stepping+Stones+DIY",
    },
    {
      title: "Broken Mug Pen Holder",
      steps: ["Clean mug", "Cut to height", "Sand edges", "Use"],
      details: `Use a broken or chipped mug. Cut the mug to your desired height using a tile cutter or diamond saw (wear safety goggles). Sand the cut edges smooth.

Place the mug on your desk to hold pens, pencils, or makeup brushes. This pen holder turns a broken mug into a functional desk accessory.`,
      price: "₹50–₹150",
      img: "https://i.ytimg.com/vi/7rlilhk8gfs/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Broken+Mug+Pen+Holder+DIY",
    },
    {
      title: "Ceramic Tile Mirror Frame",
      steps: ["Cut tiles to size", "Arrange around mirror", "Glue", "Grout"],
      details: `Use small ceramic tiles or broken tile pieces. Cut the tiles to fit around a mirror. Arrange the tiles in a frame shape and glue them to the mirror’s edges.

Apply grout between the tiles to fill gaps. Let dry and hang the mirror on the wall. This project turns broken tiles into a unique, textured mirror frame.`,
      price: "₹300–₹600",
      img: "https://i.etsystatic.com/6560530/r/il/05c54c/863700639/il_1588xN.863700639_nry8.jpg",
      video: "https://www.youtube.com/results?search_query=Ceramic+Tile+Mirror+Frame+DIY",
    },
  ],
  Can: [
    {
      title: "Tin Can Lantern Garland",
      steps: ["Collect 6-8 tin cans", "Punch holes in patterns", "Paint exterior", "Thread LED string through", "Hang outdoors"],
      details: `Clean and dry multiple tuna or soup cans. Use a hammer and nail to punch small holes in each can to create star, moon, or abstract patterns. Paint them in bright colors or metallic shades. Thread a battery-powered LED string light through the cans, spacing them evenly. Hang the garland on a balcony or patio for festive, energy-efficient lighting that casts beautiful shadows.`,
      price: "₹100–₹250",
      img: "https://i.pinimg.com/736x/aa/24/c1/aa24c1df41282c1c2c31d4f39e87b19e.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Lantern+Garland+DIY",
    },
    {
      title: "Tin Can Desk Organizer",
      steps: ["Clean 3-4 cans", "Paint in matching colors", "Attach to wooden board", "Add labels", "Fill with supplies"],
      details: `Take 3-4 tin cans of varying sizes (soup, coffee, bean cans). Clean thoroughly and paint them in a coordinated color scheme. Glue or screw them to a small wooden board or tray. Label each can for pens, scissors, paper clips, or makeup brushes. This sturdy organizer keeps your desk tidy while giving trash a functional second life.`,
      price: "₹120–₹280",
      img: "https://tse2.mm.bing.net/th/id/OIP.nXGk7FdcqVhpeSvrp7jaCgHaFA?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Desk+Organizer+DIY",
    },
    {
      title: "Tin Can Herb Garden",
      steps: ["Clean 5-6 cans", "Punch drainage holes", "Paint and decorate", "Fill with potting soil", "Plant herbs"],
      details: `Collect 5-6 large tin cans (coffee or soup size). Punch 3-4 small holes in the bottom of each for drainage. Paint them in bright colors or chalkboard paint so you can label each herb. Fill with potting soil and plant seeds or seedlings of basil, mint, cilantro, or parsley. Arrange on a windowsill or balcony for a compact, eco-friendly herb garden.`,
      price: "₹100–₹250",
      img: "https://bloomyheaven.com/wp-content/uploads/2024/12/Recycled-Tin-Can-Herb-Garden.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Herb+Garden+DIY",
    },
    {
      title: "Tin Can Bird Feeder",
      steps: ["Clean large can", "Punch perches holes", "Add wooden sticks", "Fill with seeds", "Hang with wire"],
      details: `Use a large, clean coffee tin can. Punch two holes near the bottom and insert wooden dowels or skewers as perches. Punch small drainage holes in the base. Fill the can with birdseed and cover with a plastic lid (punch a small hole in the center). Thread a sturdy wire through the top to hang from a tree branch. Birds will flock to this durable, weather-resistant feeder.`,
      price: "₹60–₹150",
      img: "https://i.ytimg.com/vi/zoPqu8KPiiw/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Bird+Feeder+DIY",
    },
    {
      title: "Tin Can Wall Vase",
      steps: ["Clean can", "Paint exterior", "Attach hanging loop", "Add water", "Insert flowers"],
      details: `Clean and dry a medium-sized tin can. Paint the outside in matte or metallic paint for a modern look. Attach a sturdy wire loop to the top for hanging. Fill halfway with water and place fresh or dried flowers inside. Hang on a wall, fence, or balcony railing for instant rustic-chic decor.`,
      price: "₹50–₹120",
      img: "https://tse2.mm.bing.net/th/id/OIP.NWv8al35eMitJkwHLDRr6AHaF4?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Wall+Vase+DIY",
    },
    {
      title: "Tin Can Candle Holder",
      steps: ["Clean can", "Fill with water and freeze", "Punch design holes", "Thaw and dry", "Paint and add candle"],
      details: `Fill a clean tin can with water and freeze overnight (this prevents denting). Use a hammer and nail to punch holes in a pattern while the can is solid. Let it thaw, dry completely, then paint the exterior. Place a tea light or pillar candle inside—the punched holes create beautiful light patterns on walls.`,
      price: "₹70–₹160",
      img: "https://media.susieharrisblog.com/wp-content/uploads/2025/05/Tin-Can-Candle-Holders.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Candle+Holders+DIY",
    },
    {
      title: "Tin Can Pencil Holder with Chalkboard",
      steps: ["Clean can", "Paint with chalkboard paint", "Let dry 24 hours", "Write labels", "Fill with supplies"],
      details: `Clean a tin can and apply 2-3 coats of chalkboard paint, letting each coat dry completely. After 24 hours, season the chalkboard by rubbing chalk all over and wiping off. Write "Pens," "Pencils," or draw designs with chalk. This reusable label system lets you change the purpose anytime—perfect for desks, craft rooms, or kitchen utensil storage.`,
      price: "₹60–₹140",
      img: "https://i.pinimg.com/736x/c0/0a/ad/c00aad64cf612e8623cc32b2c8288d75.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Chalkboard+DIY",
    },
    {
      title: "Tin Can Stilts for Kids",
      steps: ["Collect 2 large cans", "Punch side holes", "Thread rope through", "Knot securely", "Test balance"],
      details: `Use two large, sturdy coffee cans. Punch two holes on opposite sides near the bottom. Thread a long rope (about 6 feet) through the holes and knot securely inside. Kids stand on the cans, hold the rope handles, and walk. Sand any sharp edges and test weight capacity. This classic toy develops balance and coordination while reusing cans.`,
      price: "₹40–₹100",
      img: "https://welcometonanas.com/wp-content/uploads/2021/07/Welcome-to-Nanas-DIY-Recycled-Tin-Can-Stilts-Easy-Kids-Toy-Project-10-720x1080.jpg",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Stilts+DIY",
    },
    {
      title: "Tin Can Utensil Caddy",
      steps: ["Clean 3-5 cans", "Paint and seal", "Attach to rotating base", "Add handles", "Fill with utensils"],
      details: `Clean 3-5 tin cans of equal height. Paint them with heat-resistant paint and seal with clear coat. Attach them to a rotating lazy Susan base (or a wooden circle with a central bolt). Add a handle to the center for easy carrying. Fill with cooking utensils, napkins, and condiments for a portable outdoor dining caddy.`,
      price: "₹150–₹350",
      img: "https://tse2.mm.bing.net/th/id/OIP.IOsv4GH3gxraXrZ5BD66YQHaLh?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Utensil+Caddy+DIY",
    },
    {
      title: "Tin Can Christmas Ornaments",
      steps: ["Clean small cans", "Punch snowflake patterns", "Spray paint gold/silver", "Add ribbon loop", "Hang on tree"],
      details: `Use small tuna or tomato paste cans. Clean and remove labels. Fill with water, freeze, then punch snowflake or star patterns with a nail. Thaw, dry, and spray paint metallic gold or silver. Attach a decorative ribbon loop to the top for hanging. These lightweight ornaments catch light beautifully and can be stored flat after the holidays.`,
      price: "₹50–₹120",
      img: "https://tse1.mm.bing.net/th/id/OIP.ZD3mwJUCctbtVpah8698xgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Christmas+Ornaments+DIY",
    },
  ],
  battery: [
    {
      title: "Old Battery-Powered Emergency Flashlight",
      steps: ["Collect 2-3 old D-cell batteries", "Test voltage with multimeter", "Insert in flashlight housing", "Salvage LED from broken toy", "Wire and test"],
      details: `Gather old D-cell batteries from flashlights or toys—test each with a multimeter; if they read above 1.2V, they still work. Place them in any standard flashlight housing. If the bulb is dead, salvage a high-brightness LED from a broken toy or gadget. Wire the LED to the battery terminals (long leg to positive). This emergency light costs nothing and keeps partially used batteries out of the trash.`,
      price: "₹0–₹50",
      img: "https://i.ytimg.com/vi/a5tRgjAFKXE/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Old+Battery+Emergency+Flashlight+DIY",
    },
    {
      title: "Rechargeable Battery Solar Charger",
      steps: ["Salvage solar panel", "Wire to battery holder", "Add diode to prevent discharge", "Mount in enclosure", "Test charging"],
      details: `Take a solar panel from a broken garden light or calculator. Wire it to a battery holder for AA or AAA rechargeable batteries. Add a diode (salvaged from old electronics) to prevent nighttime discharge. Mount the assembly in a plastic food container with holes for the solar panel. Place it in direct sunlight—this charges batteries for free and gives solar panels a second life.`,
      price: "₹80–₹180",
      img: "https://m.media-amazon.com/images/I/913ByATVdLL._AC_.jpg",
      video: "https://www.youtube.com/results?search_query=Rechargeable+Battery+Solar+Charger+DIY",
    },
    {
      title: "Old Battery-Powered Mini Fan",
      steps: ["Salvage DC motor", "Test with old AA batteries", "Attach fan blade", "Mount in plastic bottle", "Wire and switch"],
      details: `Find a small DC motor from a broken toy or gadget. Test it with two old AA batteries (they should spin). Cut a plastic bottle cap into fan blades and attach to the motor shaft. Mount the motor inside a cut plastic bottle for safety. Wire the batteries to the motor through a small on/off switch. This portable fan is perfect for desks or travel, using batteries that would otherwise be discarded.`,
      price: "₹40–₹100",
      img: "https://tse2.mm.bing.net/th/id/OIP.5tlPfysTXxl3Pk-lJ7Az7wHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Old+Battery+Powered+Mini+Fan+DIY",
    },
    {
      title: "Dead Battery Voltage Checker",
      steps: ["Collect dead batteries", "Build simple circuit", "Add LED indicator", "Test each battery", "Sort by residual voltage"],
      details: `Even "dead" batteries often have 0.5-1.0V left. Build a simple tester using an LED, resistor, and battery holder. Salvage these from broken electronics. When you insert a battery, the LED brightness indicates remaining voltage. Sort batteries—bright ones can power clocks or remotes; dim ones go to recycling. This tool prevents wasting usable energy and teaches electronics basics.`,
      price: "₹30–₹80",
      img: "https://i.ytimg.com/vi/nQBXIBupwkA/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Battery+Voltage+Tester+DIY",
    },
    {
      title: "Old Battery-Powered Plant Watering Reminder",
      steps: ["Salvage buzzer module", "Wire to 3V coin battery", "Set timer circuit", "Mount in waterproof case", "Place in plant pot"],
      details: `Take a small buzzer or vibration motor from a broken phone or toy. Wire it to an old 3V coin battery (from watches or calculators). Use a simple timer circuit (or salvage one from a timer toy) to trigger the buzzer every 3 days. Mount it in a small waterproof case and bury it in your plant pot. It gently reminds you to water, using batteries that are too weak for devices but perfect for this low-power task.`,
      price: "₹50–₹120",
      img: "https://thegadgetflow.com/wp-content/uploads/2018/10/PlantRay-Smart-Plant-Watering-Reminder-004-scaled.jpg",
      video: "https://www.youtube.com/results?search_query=Plant+Watering+Reminder+DIY",
    },
    {
      title: "Rechargeable Battery Power Bank",
      steps: ["Extract 18650 cells from laptop battery", "Test each cell", "Solder to power bank circuit", "Mount in case", "Add USB ports"],
      details: `Carefully open an old laptop battery pack to extract 18650 lithium cells. Test each cell with a multimeter—discard any below 3.0V. Solder 2-3 good cells to a power bank circuit board (available online or salvaged from broken power banks). Mount in a small plastic box with USB-A and USB-C ports. This gives laptop batteries a new life and provides free portable charging.`,
      price: "₹150–₹400",
      img: "https://i.ytimg.com/vi/6Ohyw1Ez85k/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=18650+Power+Bank+DIY",
    },
    {
      title: "Old Battery-Powered Closet Light",
      steps: ["Salvage LED strip", "Wire to 4 AA batteries", "Add magnetic switch", "Mount in closet", "Test door activation"],
      details: `Take an LED strip from broken fairy lights or a car interior. Wire it to 4 old AA batteries in series. Add a magnetic reed switch (from old alarm sensors) that activates when the closet door opens. Mount the strip on the closet ceiling and the switch on the door frame. The light turns on automatically, using batteries that can't power high-drain devices but work perfectly for low-power LEDs.`,
      price: "₹60–₹150",
      img: "https://tse3.mm.bing.net/th/id/OIP.JwaBuRhNwIEV74GsOScxigHaFk?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Battery+Powered+Closet+Light+DIY",
    },
    {
      title: "Dead Battery Coffee Grinder Timer",
      steps: ["Collect 2 dead AA batteries", "Wire to timer module", "Attach to grinder", "Set 30-second interval", "Test grinding"],
      details: `Even dead AA batteries (0.8-1.0V) can run a low-power timer module. Salvage a timer from a broken microwave or oven. Wire the batteries to power the timer's display. Attach the timer's output to your manual coffee grinder's button. Set it for 30 seconds—press start and it automatically stops. This gives dead batteries months of life and perfect coffee grounds every time.`,
      price: "₹40–₹90",
      img: "https://core-electronics.com.au/media/faq/projects/assets/5064/images/1515624314_coffee-grinder-project-cover-photo.png",
      video: "https://www.youtube.com/results?search_query=Battery+Powered+Timer+DIY",
    },
    {
      title: "Old Battery-Powered Bike Light",
      steps: ["Salvage white LED", "Wire to 2 AA batteries", "Mount in reflector housing", "Attach to handlebars", "Test beam"],
      details: `Take a bright white LED from a broken flashlight. Wire it to 2 old AA batteries and a simple on/off switch. Mount the LED in a bike reflector housing (or a small tin can reflector). Attach the assembly to your bike handlebars with zip ties. This safety light costs nothing and keeps partially used batteries in service for months of evening rides.`,
      price: "₹30–₹70",
      img: "https://content.instructables.com/F5N/FCCQ/LIUNVSYT/F5NFCCQLIUNVSYT.jpg?auto=webp&frame=1&width=2100",
      video: "https://www.youtube.com/results?search_query=Battery+Powered+Bike+Light+DIY",
    },
    {
      title: "Rechargeable Battery Bluetooth Speaker",
      steps: ["Extract cells from power tool battery", "Wire to amp board", "Connect salvaged speaker", "Mount in enclosure", "Test audio"],
      details: `Open a dead cordless drill battery pack—often only 1-2 cells fail while others are good. Extract 3-4 working 18650 cells. Wire them to a Bluetooth amplifier board (salvaged from broken speakers). Connect a small speaker driver from old headphones or a car stereo. Mount in a wooden or plastic box. This gives power tool batteries new life and creates a portable, upcycled speaker system.`,
      price: "₹200–₹500",
      img: "https://i.ytimg.com/vi/9Q859ra_gKU/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=18650+Bluetooth+Speaker+DIY",
    },
  ],
  plasticBags: [
    {
      title: "Plastic Bag Tote Bag",
      steps: ["Cut bags into strips", "Braid or weave", "Sew handles", "Reinforce seams"],
      details: `Cut plastic grocery bags into long, 1-inch wide strips. Braid or weave the strips into a sturdy fabric-like material. Sew the edges together to form a tote bag shape, and attach handles made from braided strips.

This tote bag is waterproof, lightweight, and perfect for shopping or carrying books. It turns single-use plastic bags into a reusable, eco-friendly accessory.`,
      price: "₹50–₹150",
      img: "https://m.media-amazon.com/images/I/71LAwoSQKEL._AC_.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Tote+Bag+DIY",
    },
    {
      title: "Plastic Bag Rug",
      steps: ["Cut bags into loops", "Crochet or weave", "Shape into rug", "Secure edges"],
      details: `Cut plastic bags into loops and connect them to form long "plarn" (plastic yarn). Crochet or weave the plarn into a rug using a large hook or loom.

This rug is durable, waterproof, and perfect for entryways, bathrooms, or patios. It repurposes plastic bags into a functional and stylish floor covering.`,
      price: "₹100–₹300",
      img: "https://diyjoy.com/wp-content/uploads/2022/07/easy-diy-rug-using-plastic-bags-tutorial.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Rug+DIY",
    },
    {
      title: "Plastic Bag Pom-Poms",
      steps: ["Cut bags into strips", "Tie into pom-poms", "Fluff", "Use as decor"],
      details: `Cut plastic bags into thin strips. Gather a bundle of strips and tie them tightly in the middle. Fluff the strips to create a pom-pom shape.

Use these pom-poms to decorate garlands, wreaths, or gifts. They add a colorful, eco-friendly touch to any project.`,
      price: "₹0–₹50",
      img: "https://i.ytimg.com/vi/S570ZaHuloA/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Pom+Poms+DIY",
    },
    {
      title: "Plastic Bag Basket",
      steps: ["Cut bags into strips", "Weave into basket", "Shape and secure", "Add handles"],
      details: `Cut plastic bags into strips and weave them into a basket shape using a simple over-under technique. Secure the edges with glue or stitching.

Add handles made from braided strips. This basket is perfect for storing small items like toys, craft supplies, or toiletries.`,
      price: "₹80–₹200",
      img: "https://i.ytimg.com/vi/BEchvxS7KN8/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Basket+DIY",
    },
    {
      title: "Plastic Bag Kite",
      steps: ["Cut bag into kite shape", "Attach sticks", "Add tail", "Fly"],
      details: `Cut a plastic bag into a diamond or delta shape for the kite body. Attach lightweight sticks (e.g., bamboo skewers) to form the frame. Add a tail made from strips of the same bag.

Decorate with markers or paint. This kite is lightweight and perfect for flying on windy days.`,
      price: "₹0–₹60",
      img: "https://tse2.mm.bing.net/th/id/OIP.j3Q9rZ4Bkouc39YurWYqTQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Kite+DIY",
    },
    {
      title: "Plastic Bag Raincoat",
      steps: ["Cut bags open", "Tape together", "Cut armholes", "Wear"],
      details: `Cut open plastic bags and tape them together to form a large sheet. Cut armholes and a neck hole to create a poncho-style raincoat.

This raincoat is waterproof and perfect for emergencies or outdoor activities. It turns plastic bags into a functional, weather-resistant garment.`,
      price: "₹0–₹50",
      img: "https://content.instructables.com/F3K/VG83/FWYHTC2A/F3KVG83FWYHTC2A.jpg?auto=webp&fit=bounds&frame=1auto=webp&frame=1&height=300",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Raincoat+DIY",
    },
    {
      title: "Plastic Bag Stuffed Toy",
      steps: ["Cut bags into strips", "Stuff into shape", "Sew or glue", "Decorate"],
      details: `Cut plastic bags into small strips and stuff them into a fabric or mesh cover to create a stuffed toy (e.g., a plush animal or pillow).

Sew or glue the edges closed and decorate with buttons, fabric, or paint. This project turns plastic bags into a fun, lightweight toy.`,
      price: "₹50–₹150",
      img: "https://i.ytimg.com/vi/4LvawvKWDGQ/hqdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Stuffed+Toy+DIY",
    },
    {
      title: "Plastic Bag Wall Art",
      steps: ["Cut bags into shapes", "Layer and glue", "Arrange on board", "Hang"],
      details: `Cut plastic bags into geometric shapes or abstract designs. Layer and glue the pieces onto a wooden board or canvas to create a textured art piece.

Hang the finished artwork on the wall for a colorful, eco-friendly decoration. This project turns plastic bags into a unique statement piece.`,
      price: "₹80–₹200",
      img: "https://i.ytimg.com/vi/xw1OYp1uCKM/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Wall+Art+DIY",
    },
    {
      title: "Plastic Bag Coasters",
      steps: ["Cut bags into squares", "Layer and fuse", "Seal edges", "Use"],
      details: `Cut plastic bags into small squares. Layer 4–5 squares together and fuse them with an iron (place parchment paper between the iron and plastic to avoid sticking).

Seal the edges with glue or stitching. These coasters are waterproof and perfect for protecting tables from hot or cold drinks.`,
      price: "₹0–₹50",
      img: "https://tse1.mm.bing.net/th/id/OIP.JP9C-OAFlbKCvUAXaQQgKAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Coasters+DIY",
    },
    {
      title: "Plastic Bag Jump Rope",
      steps: ["Cut bags into strips", "Braid into rope", "Add handles", "Use"],
      details: `Cut plastic bags into long, thin strips. Braid 3–4 strips together tightly to form a jump rope. Attach handles made from fabric or rope.

This jump rope is lightweight and perfect for outdoor play. It turns plastic bags into a fun, active toy.`,
      price: "₹0–₹80",
      img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZAsy0BPwIaN-IHD8H7ogq-p9Dv7MsiMMZe-tKBhUFgEonZ5LSt03jBeces4l0cIilFKARt-rcOit5epIsAWQLQZlhAXKytVmjmzvOgJzAs7kIGhB4qasZGkama5KsGFl5HTs-ILWbl-A/s1600/IMG_8976.JPG",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Jump+Rope+DIY",
    },
    {
      title: "Plastic Bag Flower Pot",
      steps: ["Cut bags into strips", "Weave into pot", "Line with soil", "Plant"],
      details: `Cut plastic bags into strips and weave them into a pot shape. Line the inside with a plastic bag to hold soil and plant small flowers or herbs.

This pot is lightweight and perfect for indoor or outdoor use. It turns plastic bags into a functional planter.`,
      price: "₹60–₹150",
      img: "https://i.ytimg.com/vi/g7abrjfiahI/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Flower+Pot+DIY",
    },
    {
      title: "Plastic Bag Beach Bag",
      steps: ["Cut bags into strips", "Weave into fabric", "Sew into bag", "Add handles"],
      details: `Cut plastic bags into strips and weave them into a sturdy fabric. Sew the fabric into a beach bag shape and attach handles made from braided strips.

This bag is waterproof and perfect for carrying towels, sunscreen, and other beach essentials. It turns plastic bags into a reusable, eco-friendly accessory.`,
      price: "₹100–₹250",
      img: "https://tse4.mm.bing.net/th/id/OIP.ObSfvfCqjgFFuhEL5VxqEAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Beach+Bag+DIY",
    },
    {
      title: "Plastic Bag Wreath",
      steps: ["Cut bags into strips", "Tie onto ring", "Fluff", "Hang"],
      details: `Cut plastic bags into long strips. Tie the strips onto a wire or cardboard ring, spacing them evenly. Fluff the strips to create a full, textured wreath.

Hang the wreath on your door or wall for a colorful, eco-friendly decoration. This project turns plastic bags into a festive statement piece.`,
      price: "₹50–₹150",
      img: "https://tse4.mm.bing.net/th/id/OIP.vYHM21aZRckkMjWehhwd0gHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Wreath+DIY",
    },
    {
      title: "Plastic Bag Shoe Covers",
      steps: ["Cut bags open", "Tape into shape", "Slip over shoes", "Use"],
      details: `Cut open plastic bags and tape them into shoe-shaped covers. Slip the covers over your shoes to protect them from mud, rain, or snow.

These shoe covers are lightweight and perfect for outdoor activities or emergencies. They turn plastic bags into a functional, weather-resistant accessory.`,
      price: "₹0–₹40",
      img: "https://tse3.mm.bing.net/th/id/OIP.0OfjDRYm1sVGlR-ofJFGvAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Shoe+Covers+DIY",
    },
    {
      title: "Plastic Bag Curtain",
      steps: ["Cut bags into strips", "Tie onto rod", "Hang", "Enjoy"],
      details: `Cut plastic bags into long strips. Tie the strips onto a curtain rod, spacing them evenly. Hang the rod in a doorway or window.

This curtain adds privacy and a colorful, textured touch to any space. It turns plastic bags into a functional and decorative home accessory.`,
      price: "₹80–₹200",
      img: "https://i.ytimg.com/vi/nlR2jvz6qt0/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Curtain+DIY",
    },
    {
      title: "Plastic Bag Pillow",
      steps: ["Cut bags into strips", "Stuff into cover", "Sew closed", "Use"],
      details: `Cut plastic bags into small strips and stuff them into a fabric pillow cover. Sew the cover closed to create a lightweight, waterproof pillow.

This pillow is perfect for outdoor use or as a floor cushion. It turns plastic bags into a functional and comfortable accessory.`,
      price: "₹50–₹150",
      img: "https://tse1.mm.bing.net/th/id/OIP.OHhijA6jhKIyb77gfvhuOwHaLG?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Pillow+DIY",
    },
    {
      title: "Plastic Bag Lantern",
      steps: ["Cut bags into shapes", "Glue to jar", "Add LED light", "Hang"],
      details: `Cut plastic bags into small shapes (e.g., stars, circles). Glue the shapes onto the outside of a glass jar. Place an LED tea light inside the jar.

Hang the lantern outdoors or indoors for a colorful, glowing decoration. This project turns plastic bags into a festive lighting piece.`,
      price: "₹60–₹150",
      img: "https://media.gettyimages.com/id/977017642/photo/plastic-bag-lantern-display-at-durham-lumiere-festival-2013.jpg?s=612x612&w=gi&k=20&c=pzpP7ZwgsLutf2S91VqYoYyI077MKUoD7qAeSdsEwqc=",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Lantern+DIY",
    },
    {
      title: "Plastic Bag Book Cover",
      steps: ["Cut bags open", "Wrap around book", "Secure with tape", "Decorate"],
      details: `Cut open plastic bags and wrap them around a book to create a protective cover. Secure the edges with tape and decorate with markers or stickers.

This book cover is waterproof and perfect for protecting textbooks or notebooks. It turns plastic bags into a functional and customizable accessory.`,
      price: "₹0–₹50",
      img: "https://i.pinimg.com/736x/02/51/4a/02514a63f761dad8b70a24455590e18d.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Book+Cover+DIY",
    },
    {
      title: "Plastic Bag Garden Trellis",
      steps: ["Cut bags into strips", "Braid into rope", "Tie to stakes", "Train plants"],
      details: `Cut plastic bags into long strips and braid them into a sturdy rope. Tie the rope between garden stakes to create a trellis for climbing plants like beans or cucumbers.

This trellis is lightweight, durable, and perfect for supporting plants as they grow. It turns plastic bags into a functional garden accessory.`,
      price: "₹0–₹80",
      img: "https://i.ytimg.com/vi/qR8B5XCp3PY/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Garden+Trellis+DIY",
    },
  ],
  plasticBottles: [
    {
      title: "Plastic Bottle Planter",
      steps: ["Cut bottle in half", "Punch drainage holes", "Add soil", "Plant"],
      details: `Cut a plastic bottle in half horizontally. Punch small drainage holes in the bottom half. Fill the bottom with potting soil and plant herbs, flowers, or small vegetables.

This planter is perfect for windowsills, balconies, or gardens. It turns a single-use bottle into a functional, eco-friendly home for plants.`,
      price: "₹0–₹80",
      img: "https://tse4.mm.bing.net/th/id/OIP.Jvq8mvvNnQXMBvIyevMapwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Planter+DIY",
    },
    {
      title: "Plastic Bottle Bird Feeder",
      steps: ["Cut bottle in half", "Add perches", "Fill with seeds", "Hang"],
      details: `Cut a plastic bottle in half horizontally. Punch small holes near the bottom for drainage and larger holes on the sides for perches (use wooden sticks or dowels).

Fill the bottle with birdseed and hang it from a tree branch or balcony. Birds will flock to this simple feeder, and you’ll keep plastic bottles out of landfills.`,
      price: "₹0–₹60",
      img: "https://www.familyhandyman.com/wp-content/uploads/2018/02/plastic-bottle-bird-feeder-collage.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Bird+Feeder+DIY",
    },
    {
      title: "Plastic Bottle Self-Watering Planter",
      steps: ["Cut bottle in half", "Invert top half", "Add wick", "Fill with water"],
      details: `Cut a plastic bottle in half. Invert the top half and place it inside the bottom half. Thread a cotton wick through the bottle cap to act as a water conduit.

Fill the top half with soil and plant your seeds. Fill the bottom half with water. The wick will slowly draw water into the soil, keeping your plants hydrated.`,
      price: "₹0–₹100",
      img: "https://content.instructables.com/F8W/IWMH/K970G4G4/F8WIWMHK970G4G4.jpg?auto=webp&fit=bounds&frame=1&height=1024&width=1024auto=webp&frame=1&height=300",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Self+Watering+Planter+DIY",
    },
    {
      title: "Plastic Bottle Vertical Garden",
      steps: ["Cut bottle sides", "Punch holes", "String bottles", "Hang on wall"],
      details: `Cut plastic bottles horizontally to create planters. Punch small drainage holes in the bottom of each planter. String the bottles together with rope or wire and hang them vertically on a wall or fence.

Fill each planter with soil and plant herbs, flowers, or small vegetables. This vertical garden saves space and turns bottles into a lush, green display.`,
      price: "₹50–₹200",
      img: "https://i.ytimg.com/vi/DgHvEUfCAEU/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Vertical+Garden+DIY",
    },
    {
      title: "Plastic Bottle Pencil Holder",
      steps: ["Cut bottle to height", "Decorate", "Fill with pens", "Place on desk"],
      details: `Cut a plastic bottle to your desired height (e.g., 4–6 inches). Decorate the outside with paint, washi tape, or fabric.

Fill the bottle with pens, pencils, or makeup brushes. This pencil holder turns a single-use bottle into a stylish desk organizer.`,
      price: "₹0–₹50",
      img: "https://hative.com/wp-content/uploads/2018/05/6-diy-plastic-bottle-pencil-holder-thumb.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Pencil+Holder+DIY",
    },
    {
      title: "Plastic Bottle Lantern",
      steps: ["Cut bottle into shape", "Punch holes", "Add LED light", "Hang"],
      details: `Cut a plastic bottle into a decorative shape (e.g., star, heart). Punch small holes in patterns on the sides. Place an LED tea light inside the bottle.

Hang the lantern outdoors or indoors for a colorful, glowing decoration. This project turns a plastic bottle into a festive lighting piece.`,
      price: "₹0–₹80",
      img: "https://i.ytimg.com/vi/vQXmKBhbckI/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Lantern+DIY",
    },
    {
      title: "Plastic Bottle Piggy Bank",
      steps: ["Cut coin slot", "Decorate", "Add lid", "Start saving"],
      details: `Cut a small coin slot in the top of a plastic bottle. Decorate the bottle with paint, stickers, or fabric. Keep the original cap or add a removable lid for easy access to savings.

This piggy bank turns a plastic bottle into a fun, transparent savings jar.`,
      price: "₹0–₹60",
      img: "https://i.ytimg.com/vi/nFe4oQ3h7FE/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Piggy+Bank+DIY",
    },
    {
      title: "Plastic Bottle Sprinkler",
      steps: ["Punch holes in bottle", "Attach to hose", "Turn on water", "Use"],
      details: `Punch small holes in the sides of a plastic bottle. Attach the bottle to a garden hose using duct tape or a hose adapter.

Turn on the water and use the bottle as a sprinkler for your lawn or garden. This simple project turns a plastic bottle into a functional watering tool.`,
      price: "₹0–₹50",
      img: "https://i.ytimg.com/vi/0Jm_tirnkCw/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Sprinkler+DIY",
    },
    {
      title: "Plastic Bottle Terrarium",
      steps: ["Cut bottle in half", "Add pebbles + soil", "Plant small greens", "Close"],
      details: `Cut a plastic bottle in half horizontally. Add a layer of pebbles for drainage, followed by a layer of soil. Plant small succulents, moss, or ferns.

Place the top half of the bottle back on to create a mini greenhouse. This terrarium turns a plastic bottle into a self-contained ecosystem.`,
      price: "₹0–₹100",
      img: "https://i.ytimg.com/vi/0Jm_tirnkCw/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Terrarium+DIY",
    },
    {
      title: "Plastic Bottle Wind Spinner",
      steps: ["Cut bottle into spirals", "Shape blades", "Attach to stick", "Hang"],
      details: `Cut a plastic bottle into a continuous spiral strip. Shape the strip into a pinwheel by bending the blades in alternating directions.

Attach the center of the pinwheel to a stick or dowel. Hang it outdoors where the wind can catch the blades and make it spin.`,
      price: "₹0–₹60",
      img: "https://tse4.mm.bing.net/th/id/OIP.Ob5EMPy2FEibAnvVIF1pugHaHH?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Wind+Spinner+DIY",
    },
    {
      title: "Plastic Bottle Organizer",
      steps: ["Cut bottle into sections", "Arrange in box", "Decorate", "Fill with items"],
      details: `Cut plastic bottles into sections (e.g., bottoms, tops). Arrange the sections in a shoebox or cardboard box to create compartments for small items like office supplies, craft materials, or toiletries.

Decorate the outside of the box with paint or fabric. This organizer turns plastic bottles into a functional storage solution.`,
      price: "₹0–₹80",
      img: "https://i.ytimg.com/vi/XJm0r_lMUXo/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Organizer+DIY",
    },
    {
      title: "Plastic Bottle Jewelry Stand",
      steps: ["Cut bottle into rings", "Stack on rod", "Decorate", "Use"],
      details: `Cut a plastic bottle into horizontal rings. Stack the rings on a wooden dowel or metal rod, spacing them evenly. Decorate the rings with paint or fabric.

Use the stand to hold necklaces, bracelets, or earrings. This jewelry stand turns a plastic bottle into a stylish organizer.`,
      price: "₹0–₹100",
      img: "https://img.thrfun.com/img/231/785/upcycled-jewelry-stand_9_tx10.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Jewelry+Stand+DIY",
    },
    {
      title: "Plastic Bottle Drip Irrigation System",
      steps: ["Punch holes in bottle", "Bury near plant", "Fill with water", "Use"],
      details: `Punch small holes in the sides of a plastic bottle. Bury the bottle near a plant with the holes facing the roots. Fill the bottle with water.

The water will slowly drip into the soil, keeping your plants hydrated. This system turns a plastic bottle into an efficient irrigation tool.`,
      price: "₹0–₹50",
      img: "https://trucoshogarjardin.com/wp-content/uploads/2025/04/14-3-512x500.png",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Drip+Irrigation+DIY",
    },
    {
      title: "Plastic Bottle Hanging Garden",
      steps: ["Cut bottle sides", "Punch holes", "String bottles", "Hang"],
      details: `Cut plastic bottles horizontally to create planters. Punch small drainage holes in the bottom of each planter. String the bottles together with rope or wire and hang them vertically.

Fill each planter with soil and plant herbs, flowers, or small vegetables. This hanging garden saves space and turns bottles into a lush, green display.`,
      price: "₹50–₹200",
      img: "https://i.ytimg.com/vi/6DGBDRRmgRI/maxresdefault.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Hanging+Garden+DIY",
    },
    {
      title: "Plastic Bottle Desk Organizer",
      steps: ["Cut bottle into sections", "Arrange on base", "Decorate", "Fill with items"],
      details: `Cut plastic bottles into sections (e.g., bottoms, tops). Arrange the sections on a wooden or cardboard base to create compartments for pens, scissors, and other desk supplies.

Decorate the organizer with paint or fabric. This desk organizer turns plastic bottles into a functional and stylish storage solution.`,
      price: "₹0–₹100",
      img: "https://th.bing.com/th/id/OIP.ShiQntg3oOSbEwaT3L2BOwHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Desk+Organizer+DIY",
    },
    {
      title: "Plastic Bottle Greenhouse",
      steps: ["Cut bottle in half", "Place over plant", "Secure", "Use"],
      details: `Cut a large plastic bottle in half horizontally. Place the top half over a small plant to create a mini greenhouse. Secure the bottle with stakes or rocks to keep it in place.

This greenhouse protects young plants from cold weather and pests. It turns a plastic bottle into a functional gardening tool.`,
      price: "₹0–₹60",
      img: "https://tse4.mm.bing.net/th/id/OIP.youaDVm2M8sULt4M1AA7ZgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Greenhouse+DIY",
    },
    {
      title: "Plastic Bottle Soap Dispenser",
      steps: ["Clean bottle", "Attach pump", "Fill with soap", "Use"],
      details: `Clean a plastic bottle thoroughly. Attach a pump dispenser (from an old soap bottle or bought separately). Fill the bottle with liquid soap or hand wash.

This soap dispenser turns a plastic bottle into a reusable, eco-friendly container for your bathroom or kitchen.`,
      price: "₹0–₹80",
      img: "https://tse1.mm.bing.net/th/id/OIP.hdoD-CVR6Vxp-TAD4AxXdgHaLJ?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Soap+Dispenser+DIY",
    },
  ],
  shoes: [
    {
      title: "Shoe Planter",
      steps: ["Clean shoes thoroughly", "Drill drainage holes in soles", "Fill with soil and plant succulents", "Add decorative paint if desired"],
      details: `Wash and dry old athletic shoes. Drill 3-4 small holes in the soles for drainage. Fill with potting soil and plant succulents, herbs, or small flowers. Arrange multiple shoes on a shelf or hang them on a wall for a quirky garden display. Great for balconies or patios!`,
      price: "₹150–₹400",
      img: "https://th.bing.com/th/id/R.f2557e443ad881a2063bacc8b529b18c?rik=ACOt9EeMa8OR4w&riu=http%3a%2f%2fwww.diyhowto.org%2fwp-content%2fuploads%2fDIY-Heel-Boots-Shoe-Planter-Instructions-20-DIY-Upcycled-Container-Gardening-Planters-Projects-DIYHowto.jpg&ehk=drNZijOsFV4SNnfljNU0Utd7kJqJ0vcP33iyPbFIetU%3d&risl=&pid=ImgRaw&r=0",
      video: "https://www.youtube.com/results?search_query=Shoe+Planter+DIY",
    },
    {
      title: "Hanging Shoe Organizer",
      steps: ["Cut shoes into strips", "Weave strips into a mat", "Attach hooks or loops", "Hang on wall or door"],
      details: `Cut old sneakers into long vertical strips. Braid or weave the strips into a flexible mat. Attach hooks or adhesive loops to the back. Hang on a wall, closet door, or inside a cabinet to organize scarves, belts, or charging cables. Durable and colorful!`,
      price: "₹50–₹120",
      img: "https://i.pinimg.com/736x/bf/2e/21/bf2e211da5d7b7b66a5b088a8728ebd0.jpg",
      video: "https://www.youtube.com/results?search_query=Shoe+Organizer+DIY",
    },
    {
      title: "Shoe Storage Bench",
      steps: ["Arrange 2-3 shoes vertically", "Secure with rope or wire", "Line with weatherproof fabric", "Add cushion for seating"],
      details: `Stack 2-3 clean, sturdy shoes (e.g., boots or hiking shoes) vertically. Secure them with thick rope or metal wire. Line the interior with waterproof fabric and add a cushion. Perfect for entryways, garages, or small outdoor seating. Holds shoes *and* provides a seat!`,
      price: "₹100–₹250",
      img: "https://tse2.mm.bing.net/th/id/OIP.2M7Bscr-_IfdPu-MKFuxBgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Shoe+Storage+Bench+DIY",
    },
    {
      title: "Shoe Coasters",
      steps: ["Cut felt into squares", "Glue to shoe soles", "Trim excess", "Add decorative details"],
      details: `Cut squares of thick felt (4x4 inches). Glue them to the bottoms of clean, smooth-soled shoes (e.g., dress shoes or loafers). Trim edges for a snug fit. Decorate with paint, stencils, or fabric markers. Protect tables while showcasing your shoe collection.`,
      price: "₹30–₹80",
      img: "https://tse2.mm.bing.net/th/id/OIP.DmeqjoznH7akw9-WRPb4gQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Shoe+Coasters+DIY",
    },
    {
      title: "Shoe Herb Garden",
      steps: ["Arrange 4-6 shoes in a circle", "Fill with soil and compost", "Plant herbs like basil or thyme", "Water regularly"],
      details: `Place several clean, flat-soled shoes (e.g., sandals or flip-flops) in a circle. Fill with nutrient-rich soil and plant herbs. The enclosed space creates a mini greenhouse effect, ideal for growing herbs even in dry climates. Move outdoors in summer for sunlight.`,
      price: "₹80–₹200",
      img: "https://www.yates.com.au/media/ideas-and-plans/How_to_create_a_Shoe_Garden/image.jpg",
      video: "https://www.youtube.com/results?search_query=Shoe+Herb+Garden+DIY",
    },
    {
      title: "Shoe Bookends",
      steps: ["Fill shoes with sand or beans for weight", "Paint or decorate", "Place on bookshelves"],
      details: `Empty the shoes and fill the toes with sand, beans, or pebbles for stability. Paint them in bold colors or add patterns. These weighted bookends keep books upright and add retro charm to shelves.`,
      price: "₹40–₹100",
      img: "https://tse1.explicit.bing.net/th/id/OIP.HFr2g7BP-BtKEmuiLw1hrQHaFP?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Shoe+Bookends+DIY",
    },
    {
      title: "Shoe Birdhouse",
      steps: ["Cut a large shoe in half", "Drill entry hole", "Add perch and insulation", "Mount on tree or pole"],
      details: `Use a sturdy athletic shoe or boot. Cut it in half lengthwise. Drill a 1.5-inch hole for the entrance and add a small perch. Line the interior with straw or wood chips. Mount on a tree or fence. A cozy, whimsical home for birds!`,
      price: "₹60–₹150",
      img: "https://th.bing.com/th/id/OIP.4dfPSav7PpZS7YCWv0eBlwHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Shoe+Birdhouse+DIY",
    },
    {
      title: "Shoe Chandelier",
      steps: ["Arrange 10-20 shoes on a circular frame", "Add fairy lights or LED strips", "Hang from ceiling"],
      details: `Collect colorful shoes and arrange them on a large circular wire frame or hula hoop. Weave fairy lights or LED strips through them. Hang from the ceiling for a playful, eco-friendly lighting fixture. Perfect for kids' rooms or bohemian decor.`,
      price: "₹200–₹500",
      img: "https://i.pinimg.com/originals/d6/02/b4/d602b43097eebc8a5b3434f9c798f747.jpg",
      video: "https://www.youtube.com/results?search_query=Shoe+Chandelier+DIY",
    },
  ],
  trash: [
    {
      title: "Plastic Bottle Planter",
      steps: ["Cut bottle in half", "Add drainage holes", "Fill with soil", "Plant herbs or flowers"],
      details: `Cut a 2-liter plastic bottle in half. Punch 3-4 drainage holes in the bottom. Fill with potting soil and plant herbs, succulents, or small flowers. The clear walls let you monitor plant health. Perfect for indoor or outdoor use!`,
      price: "₹30–₹80",
      img: "https://th.bing.com/th/id/OIP.4wfq4WsGtLe8Pci2RughNgHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Planter+DIY",
    },
    {
      title: "CD/DVD Wall Art",
      steps: ["Collect 50+ CDs/DVDs", "Arrange in pattern on canvas", "Glue with heat-resistant adhesive", "Hang and add lighting"],
      details: `Gather scratched or unwanted discs. Arrange them in geometric patterns, flowers, or abstract designs on a canvas or board. Secure with strong adhesive. Add LED strip lighting behind it for a dazzling reflective effect. A conversation-starting eco-art piece!`,
      price: "₹100–₹300",
      img: "https://tse3.mm.bing.net/th/id/OIP.NTMkpSx2YW4MhnD3i0fhlQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=CD+Wall+Art+DIY",
    },
    {
      title: "Newspaper Gift Boxes",
      steps: ["Roll newspaper strips tightly", "Glue into box shape", "Add handles and lining", "Decorate with paint or stamps"],
      details: `Roll old newspapers into tight bundles. Glue them together to form cube or rectangular shapes. Add ribbon handles and line the interior with fabric or recycled paper. Seal with glue or mod podge. Customizable and biodegradable!`,
      price: "₹50–₹120",
      img: "https://i.pinimg.com/originals/85/ea/c1/85eac129020a4b8f7af8ccc9f46bdff8.jpg",
      video: "https://www.youtube.com/results?search_query=Newspaper+Gift+Box+DIY",
    },
    {
      title: "Egg Carton Seed Starters",
      steps: ["Cut egg carton into cups", "Fill with soil and seeds", "Cover with plastic wrap", "Place in sunlight"],
      details: `Cut an egg carton into individual cups. Fill each with moist potting soil and plant 1-2 seeds. Cover with plastic wrap to retain moisture. Place in a sunny spot. Transplant seedlings once they grow! Ideal for starting tomatoes, peppers, or flowers.`,
      price: "₹20–₹60",
      img: "https://tse1.mm.bing.net/th/id/OIP.FiEo8EgATbEQNnQfsmM3bAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Egg+Carton+Seed+Starters",
    },
    {
      title: "Tin Can Pencil Holder",
      steps: ["Clean tin can", "Wrap with fabric", "Paint and decorate", "Fill with stationery"],
      details: `Reuse a small tin can (e.g., coffee can). Wrap the exterior with fabric or washi tape. Paint with chalkboard paint for labeling. Fill with pens, pencils, or makeup. A compact and stylish organizer for desks or vanity tables.`,
      price: "₹50–₹120",
      img: "https://th.bing.com/th/id/OIP.5CtY6yGb2FQAI6L4nISSmgHaGT?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Pencil+Holder+DIY",
    },
    {
      title: "Bottle Cap Magnet Board",
      steps: ["Clean bottle caps", "Glue magnets to backs", "Arrange on magnetic board", "Label with chalk"],
      details: `Collect bottle caps from recycled drinks. Attach small magnets to the backs. Arrange them on a magnetic board or fridge. Use chalk markers to write labels (e.g., "Coffee from Italy"). A colorful, reusable organizational tool.`,
      price: "₹40–₹100",
      img: "https://tse1.mm.bing.net/th/id/OIP.BYkbB0ws7dbde9whXh-ZMQHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Bottle+Cap+Magnet+Board+DIY",
    },
    {
      title: "Fabric Scrap Coasters",
      steps: ["Cut fabric scraps into squares", "Layer and quilt", "Bind edges with bias tape", "Let dry"],
      details: `Save fabric remnants from old clothes or craft projects. Cut into 4x4-inch squares. Layer 3-4 squares with batting, quilt with simple stitches, and bind edges. These absorbent, colorful coasters protect surfaces and use up tiny scraps.`,
      price: "₹40–₹100",
      img: "https://orangebettie.com/wp-content/uploads/2015/07/scrapfabriccoasters_orangebettie.jpg",
      video: "https://www.youtube.com/results?search_query=Fabric+Scrap+Coasters+DIY",
    },
    {
      title: "Glass Jar Terrarium",
      steps: ["Clean glass jar", "Add gravel and activated charcoal", "Plant small succulents", "Seal with lid or mesh"],
      details: `Wash a glass jar or vase. Layer small gravel and activated charcoal for drainage. Add succulents or air plants. Seal with a lid (poke holes for airflow) or cover with mesh. Create a low-maintenance desktop jungle!`,
      price: "₹50–₹150",
      img: "https://tse3.mm.bing.net/th/id/OIP.8ZR-eI2OC2G9iqQAt39zTAHaFO?rs=1&pid=ImgDetMain&o=7&rm=3",
      video: "https://www.youtube.com/results?search_query=Glass+Jar+Terrarium+DIY",
    },
  ],
};