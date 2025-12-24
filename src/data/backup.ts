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
      title: "Plastic Bottle Planter",
      steps: ["Cut bottle", "Punch holes", "Add soil", "Grow herbs"],
      details: `Start with a clean, empty plastic bottle - the bigger, the better for more plants! Using sharp scissors or a craft knife, carefully cut the top third off the bottle. You want to create a nice wide opening for planting. Around the sides and bottom, punch small drainage holes - about 4-6 should do the trick. These are super important so your plants don't get waterlogged.

      Now fill your new planter with potting soil, leaving about an inch of space at the top. Plant your favorite herbs, flowers, or even small vegetables - basil, mint, or succulents work beautifully! Water gently and place it in a sunny spot. Hang it from a string or place it on a windowsill to catch that sunlight.

      As your plants grow, you'll be amazed at how something that was destined for the trash bin is now bringing life and color to your home. Plus, you're keeping plastic out of landfills - each bottle you upcycle saves about 0.5kg of CO₂ emissions! Watch your little garden thrive and feel proud knowing you're creating beauty from what others throw away.`,
      price: "₹80–₹150",
      img: "https://media.istockphoto.com/id/914364394/photo/pink-funny-flowerpot.jpg?s=612x612&w=0&k=20&c=QogAeIAYKp9nA0k0VxxIAmOoboLrBv8nNvnjZshLD1M=",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Planter",
    },
    {
      title: "LED Plastic Bottle Lamp",
      steps: ["Shape bottle", "Insert LED", "Decorate"],
      details: `Take your plastic bottle and give it a gentle squeeze to create a unique shape - you can make it straight, curved, or even a bit squished for artistic effect. The more creative the shape, the more beautiful your lamp will be! Clean it thoroughly inside and out, then let it dry completely.

      Now for the magical part - the lights! You'll need a string of fairy LED lights (battery-operated ones work best for beginners). Carefully feed the string through the bottle, starting from the bottom and working your way up. Let the battery pack sit outside or tuck it inside if you prefer a cleaner look. Arrange the lights so they spread out nicely inside your bottle.

      Time to make it sparkle! Use paint, glitter, or colored tape to decorate the outside. Try painting patterns, wrapping with twine, or even adding small stickers for a personal touch. When you're happy with your creation, simply turn on the lights and watch your room transform. This lamp not only looks amazing but also uses very little electricity - perfect for sustainable lighting that lasts all night long.`,
      price: "₹150–₹300",
      img: "https://i.pinimg.com/originals/94/34/04/943404e21c0a19403882dd365d330b85.jpg",
      video: "https://www.youtube.com/results?search_query=LED+Plastic+Bottle+Lamp",
    },
    {
      title: "Plastic Bottle Bird Feeder",
      steps: ["Cut openings", "Insert wooden perch", "Fill seeds", "Hang outdoors"],
      details: `Begin with a clean plastic bottle - a 1-liter soda bottle works perfectly. Using a craft knife or sharp scissors, carefully cut two small rectangular windows on opposite sides of the bottle, about 2-3 inches from the bottom. These are your feeding holes where birds will access the seeds. Make the cuts smooth to avoid injuring our feathered friends.

      To give the birds a place to perch, cut two wooden sticks or straws to fit through the bottle horizontally, just below your feeding holes. Poke holes through the bottle sides and slide the sticks through - these become perfect landing spots! You can use old chopsticks, wooden dowels, or even sturdy straws. Make sure they're secure but not too tight.

      Fill the bottom of your feeder with birdseed - sunflower seeds, millet, or a mixed blend work wonderfully. Screw the cap back on loosely so birds can access the seeds as they empty. Hang your feeder from a tree branch or hook using strong string or wire, placing it about 5-6 feet off the ground in a quiet garden spot. Before long, you'll have a chorus of grateful birds visiting your recycled creation, turning waste into wildlife hospitality!`,
      price: "₹60–₹150",
      img: "https://media.istockphoto.com/id/2153338355/photo/seeds-in-bird-feeder-hunging-on-a-tree-in-forest.jpg?s=1024x1024&w=is&k=20&c=DPJ1jRz7xf0uyOQcRMolXK5cYnlMEgeMlgsPp2yy4s4=",
      video: "https://www.youtube.com/results?search_query=Plastic+Bottle+Bird+Feeder",
    },
    {
      title: "Plastic Cap Mosaic Art",
      steps: ["Collect caps", "Sort by color", "Glue to board to create pattern"],
      details: `Start your masterpiece by becoming a cap collector! Save bottle caps from your daily drinks, ask friends and family to contribute, or check recycling bins (with permission, of course). You'll be amazed at the variety of colors and sizes you'll gather. Clean them thoroughly and let them dry - they're going to be the stars of your artwork!

      Once you have a good collection (aim for at least 50-100 caps), sort them by color and size. This is like organizing your palette before painting. Lay out a piece of plywood, cardboard, or canvas - whatever size inspires you. Sketch a simple design with pencil - maybe a flower, abstract pattern, or even a landscape. Don't worry about perfection; the beauty comes from the recycled materials.

      Now the fun part - creating! Start gluing caps to your surface following your sketch. Use strong craft glue or hot glue for best results. Mix colors and sizes for interesting textures. Some caps can overlap, others can create shadows. As you work, watch your trash transform into treasure. When complete, this unique piece not only decorates your space but also tells a story of sustainability - each cap represents plastic diverted from landfills, creating conversation and inspiration wherever it hangs.`,
      price: "₹100–₹250",
      img: "https://thumbs.dreamstime.com/z/fish-mosaic-deocoration-made-cororful-plastic-bottle-caps-s-fish-mosaic-deocoration-made-cororful-plastic-bottle-caps-summer-121947009.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Cap+Mosaic+Art",
    },
    {
      title: "Tote Bag from Plastic Bags (Plarn)",
      steps: ["Cut plastic bags into strips (Plarn)", "Crochet/Knit Plarn", "Sew handles"],
      details: `Transform your plastic bag collection into stylish, eco-friendly shopping bags! First, gather colorful plastic bags - the thinner grocery bags work best. Cut them into continuous strips about 3-4 inches wide, twisting as you go to create 'plarn' (plastic yarn). This is surprisingly therapeutic and you'll be amazed at how much 'yarn' you get from just a few bags!

      Now choose your crafting method - crochet hooks work great for beginners, while knitting needles create a different texture. Use a simple stitch pattern like single crochet or garter stitch to form a rectangle about 15x18 inches. The beauty of plarn is its durability - these bags can carry heavy loads without tearing! As you work, watch the colors blend and patterns emerge from what was once considered waste.

      Finish by folding the rectangle in half and sewing up the sides, leaving the top open. For handles, either crochet long straps or repurpose old belts/fabric strips. Turn the bag right side out and you've created a sturdy, waterproof shopping companion! Each bag represents dozens of plastic bags kept out of oceans and landfills, plus you've made something beautiful and functional that gets compliments everywhere you go.`,
      price: "₹50–₹100",
      img: "https://i.etsystatic.com/38155389/r/il/47f263/4238561142/il_1080xN.4238561142_id5u.jpg",
      video: "https://www.youtube.com/results?search_query=Plastic+Bag+Tote+Bag+Plarn",
    },
  ],

  glass: [
    {
      title: "Wine Bottle Lamp",
      steps: ["Clean bottle", "Insert fairy lights", "Decorate"],
      details: `Begin with a beautiful empty wine bottle - the shape and color add character to your lamp. Remove any labels by soaking in warm soapy water, then scrub gently with a sponge. Let it dry completely so your lights shine through cleanly. This cleaning step is important not just for appearance, but also for safety.

      Choose fairy lights that match your room's vibe - warm white for cozy, multicolored for playful, or cool white for modern. Battery-operated strings are easiest for beginners, but you can use plug-in versions if you're comfortable with wiring. Carefully feed the light string through the bottle neck, letting the battery pack sit outside or tucking it inside for a sleeker look.

      Personalize your lamp with simple decorations - wrap the neck with twine, paint patterns with glass paint, or add small charms. Place it on a shelf, table, or hang it with wire for a floating effect. When darkness falls, watch your upcycled treasure cast magical patterns across the room, turning memories of celebrations into ambient lighting that sparks joy every evening.`,
      price: "₹200–₹500",
      img: "https://dornob.com/wp-content/uploads/2010/05/diy-outdoor-wine-bottle-lantern_640x.jpg",
      video: "https://www.youtube.com/results?search_query=Wine+Bottle+Lamp",
    },
    {
      title: "Glass Flower Vase",
      steps: ["Remove labels", "Paint", "Add flowers"],
      details: `Start with any glass bottle or jar - wine bottles, jam jars, or even perfume bottles create unique shapes. Soak in warm water to remove stubborn labels, using a bit of oil if needed to loosen adhesive. Once clean and dry, your canvas is ready for transformation.

      Choose colors that complement your decor - soft pastels for romantic, bold metallics for modern, or earth tones for natural beauty. Use glass or acrylic paints designed for transparency, applying thin layers for that luminous effect. Try painting the bottom half one color fading to clear at the top, or create hand-painted patterns like leaves, dots, or stripes. Let each layer dry completely between coats.

      Fill your masterpiece with fresh flowers, dried grasses, or even succulents. The painted glass catches light beautifully, creating a custom vase that changes with the seasons. This simple project turns ordinary glass into heirloom-quality decor, perfect for gifting or keeping as a reminder of sustainable creativity. Each bloom arrangement becomes a celebration of beauty born from what might have been discarded.`,
      price: "₹250–₹400",
      img: "https://cdn.pixabay.com/photo/2016/05/14/19/18/flowers-1392392_1280.jpg",
      video: "https://www.youtube.com/results?search_query=Glass+Flower+Vase",
    },
    {
      title: "Glass Bottle Painted Lamp",
      steps: ["Wash bottle", "Paint patterns", "Insert string lights", "Seal cap"],
      details: `Select a glass bottle with personality - colored glass, interesting shapes, or even vintage finds work beautifully. Give it a thorough wash inside and out, removing any residue that might affect your paint adhesion. Dry completely for the best results.

      Sketch your design lightly with a washable marker - simple patterns like stripes, dots, or nature motifs work wonderfully. Use glass paint markers for precision or soft brushes for artistic flow. Create layered effects by painting the inside through the neck, or focus on exterior designs that catch the light. Remember, imperfections add character to handcrafted pieces!

      Insert battery-powered fairy lights through the bottle neck, arranging them to fill the space evenly. For a polished finish, create a decorative cap cover from fabric, wood, or even a painted cork. This lamp becomes a conversation starter, glowing with stories of sustainability and creativity. Perfect for bedside tables, bookshelves, or as ambient lighting for intimate gatherings.`,
      price: "₹300–₹500",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc4rWAqYbZj7yCWLoWLaWQ2YLpzcD4mwufiw&s",
      video: "https://www.youtube.com/results?search_query=Glass+Bottle+Painted+Lamp",
    },
    {
      title: "Wine Bottle Coasters",
      steps: ["Cut bottom of bottle (using cutter)", "Smooth edges", "Felt bottom"],
      details: `Choose sturdy wine bottles - thicker glass works best for durability. Using a glass cutter or bottle cutter tool, score a clean line around the bottle's base where you want your coaster height (usually 1-2 inches). Carefully tap along the score line with a wooden mallet or by rolling it over a hard edge to create a clean break.

      Sand the cut edges smooth using progressively finer sandpaper (start with 80 grit, finish with 400 grit). This step is crucial for safety and appearance. Wipe away dust, then optionally polish with glass polishing compound for extra shine. Your coasters now have that professional, finished look.

      Add non-slip felt dots or full felt backing to protect surfaces. These coasters aren't just functional - they're conversation pieces that tell the story of celebration turned sustainable. Gift sets make wonderful housewarming presents, each coaster carrying the memory of special evenings while serving a practical purpose for years to come.`,
      price: "₹150–₹350",
      img: "https://i.etsystatic.com/8181074/r/il/66b5e4/927997986/il_1080xN.927997986_agsj.jpg",
      video: "https://www.youtube.com/results?search_query=Wine+Bottle+Coasters",
    },
    {
      title: "Tiki Torch from Beer Bottles",
      steps: ["Drill hole in cap", "Insert wick", "Fill with oil", "Mount on post"],
      details: `Collect clear glass beer bottles - the straight-sided ones work best for stability. Clean thoroughly and remove labels for a polished look. Using a small drill bit (1/8 inch), carefully drill a hole through the bottle cap center. This is your wick passage - go slowly to avoid cracking the metal.

      Cut cotton wick material to about 12 inches, threading it through the cap hole so roughly 1/4 inch extends above. Fill the bottle 3/4 full with citronella or lamp oil - the clear glass lets you see fuel levels easily. Let the wick soak for several hours before first use for even burning.

      Mount your torch securely using a metal holder or by burying the bottle neck-deep in sand or soil. These tiki torches create romantic, mosquito-repelling ambiance for outdoor gatherings. The flickering light through recycled glass creates beautiful patterns, turning evenings into memorable events while keeping biting insects at bay with natural citronella.`,
      price: "₹150–₹400",
      img: "https://th.bing.com/th/id/OIP.V5RkvCwNn9Hn0neFXgRwPwHaNK?w=187&h=333&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      video: "https://www.youtube.com/results?search_query=Beer+Bottle+Tiki+Torch",
    },
  ],
  paper: [
    {
      title: "Paper Wall Art",
      steps: ["Fold strips", "Create patterns", "Arrange on board", "Frame it"],
      details: `Gather colorful scrap paper, old magazines, or even junk mail - the more variety, the more interesting your art! Cut or tear into strips about 1/4 inch wide and 6-8 inches long. Don't worry about perfect edges; the organic look adds character to your piece.

      Create different folding techniques - accordion folds, simple loops, or rolled spirals all work beautifully. Experiment with color combinations and patterns. As you fold, think about the story each piece tells - that magazine page from a favorite article, the wrapping paper from a special gift.

      Arrange your folded pieces on a sturdy backing board (cardboard, foam core, or wood panel), playing with composition until you're happy. Use craft glue or hot glue to secure each piece. The beauty of this art is in the texture and depth - it catches light differently throughout the day. Frame behind glass to protect your creation while allowing natural light to highlight the colors and folds you've so carefully crafted.`,
      price: "₹80–₹150",
      img: "https://cdn.pixabay.com/photo/2022/03/05/14/16/craft-7049336_1280.jpg",
      video: "https://www.youtube.com/results?search_query=Paper+Wall+Art",
    },
    {
      title: "Recycled Paper Gift Box",
      steps: ["Blend paper pulp", "Mold into box shape", "Dry", "Decorate with paint"],
      details: `Collect scrap paper - old notebooks, printer paper, even colored construction paper work great. Shred into small pieces and soak overnight in water. The next day, blend into a smooth pulp using a kitchen blender (use an old one dedicated to crafts). This recycled pulp is the heart of your sustainable gift box.

      Pour the pulp mixture into a square mold or use a cardboard box lined with plastic wrap as your form. Press and smooth the pulp evenly across the bottom and up the sides, creating about 1/4 inch thickness. The wet pulp feels like clay - shape it with your hands to create clean corners and even walls.

      Carefully remove from the mold and let dry completely (this takes 1-2 days depending on humidity). Once dry, your sturdy paper box is ready for decoration! Paint with acrylics, add washi tape patterns, or wrap with twine. This handmade box isn't just packaging - it's a thoughtful gift in itself, showing recipients you care about both them and the planet.`,
      price: "₹120–₹220",
      img: "https://cdn.pixabay.com/photo/2020/12/09/13/59/gifts-5817555_1280.jpg",
      video: "https://www.youtube.com/results?search_query=Recycled+Paper+Gift+Box",
    },
    {
      title: "Paper Basket",
      steps: ["Roll strips", "Weave", "Glue", "Paint"],
      details: `Begin with scrap paper strips - old newspapers, magazines, or printer paper all work well. Cut into 1-inch wide strips, then roll tightly around a pencil or dowel to create paper 'ropes'. These become your weaving material. The beauty is in the variety - mix colors and textures for a unique look.

      Create your base by weaving several strips in a tight coil, gluing as you go to hold the spiral shape. Once you have a 4-5 inch base, start building upward by coiling and gluing in a continuous spiral. For sides, weave additional strips through your coil base, creating basket walls that can be as tall as you like.

      Finish with a coat of PVA glue or decoupage medium for durability, then get creative with paint or decorative paper covering. Line the inside with fabric for a luxurious touch. This basket becomes both functional and artistic - perfect for storing craft supplies, holding fruit, or displaying special treasures. Each weave tells the story of paper given new life through patient, mindful hands.`,
      price: "₹150–₹250",
      img: "https://cdn.pixabay.com/photo/2022/02/13/06/59/baskets-7010479_1280.jpg",
      video: "https://www.youtube.com/results?search_query=Paper+Basket",
    },
  ],
  kitchen: [
    {
      title: "Compost Fertilizer",
      steps: ["Collect peels", "Dry", "Grind", "Use for plants"],
      details: `Transform kitchen scraps into gold for your garden! Start collecting fruit and vegetable peels, eggshells, coffee grounds, and tea bags in a countertop container. These everyday discards are actually nutrient-rich treasures waiting to feed your plants.

      Spread your collected scraps on a baking sheet and dry them in a low oven (150°F) or in the sun for several hours. This prevents mold and makes grinding easier. Once completely dry and crisp, pulse in a blender or food processor until you have a fine powder. Store in an airtight jar - your homemade fertilizer is ready!

      Mix about 1-2 tablespoons into each planting hole or sprinkle around established plants monthly. Watch your flowers bloom brighter and vegetables grow stronger, knowing you've closed the loop from kitchen to garden. This simple practice reduces food waste while creating the world's most personalized plant food - each batch reflects exactly what you eat and grow.`,
      price: "₹0",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo30CQP1G8565J_C23DLGhmwrQwNSf3twFWw&s",
      video: "https://www.youtube.com/results?search_query=Compost+Fertilizer",
    },
    {
      title: "Biodegradable Plant Pot",
      steps: ["Mix peels + paper", "Mold", "Dry in sun"],
      details: `Create pots that feed plants as they grow! Blend equal parts dried fruit/vegetable peels with shredded paper or cardboard to create nutrient-rich pulp. Add water until it holds together like cookie dough - this earthy mixture smells like a farmer's market.

      Press the pulp firmly into small containers, muffin tins, or even yogurt cups to shape your pots. Create about 1/2 inch thickness for durability while planting. Smooth the surfaces with wet hands for a polished look, then poke drainage holes in the bottom with a toothpick.

      Place your creations in a sunny spot to dry for 2-3 days. As they harden, they develop a natural, earthy appearance perfect for organic gardening. Plant directly in these pots - roots grow through the walls, and as the pot decomposes, it releases nutrients directly to your plants. Seedlings experience less transplant shock, and you've created zero-waste gardening containers from what would have been thrown away.`,
      price: "₹50–₹120",
      img: "https://m.media-amazon.com/images/I/71-kHePpSRL.jpg",
      video: "https://www.youtube.com/results?search_query=Biodegradable+Plant+Pot",
    },
    {
      title: "Eggshell Calcium Powder",
      steps: ["Wash shells", "Dry", "Crush", "Grind into fine powder"],
      details: `Turn fragile eggshells into powerful plant medicine! After breakfast, save those shells - they're packed with calcium that strengthens plant cell walls and prevents blossom-end rot in tomatoes and peppers. Rinse immediately to remove egg residue.

      Bake clean shells at 200°F for 10 minutes to dry completely, making them easy to crush. This step also kills any bacteria. Once cooled, crush shells in a plastic bag using a rolling pin or mortar and pestle. The smaller the pieces, the better they break down in soil.

      Grind your crushed shells in a coffee grinder or blender until you have a fine powder - it should feel like baking flour. Store in a jar and sprinkle 1-2 tablespoons around plant bases monthly, or mix into planting holes. Watch your plants develop stronger stems and healthier fruit, knowing you've created a slow-release calcium supplement from nature's perfect packaging. Bonus: this keeps eggshells out of landfills where they'd take centuries to decompose!`,
      price: "₹0–₹30",
      img: "https://m.media-amazon.com/images/I/61l9TnJ0tXL._AC_UF1000,1000_QL80_.jpg",
      video: "https://www.youtube.com/results?search_query=Eggshell+Calcium+Powder",
    },
  ],
  metal: [
    {
      title: "Tin Can Pen Holder",
      steps: ["Clean can", "Wrap jute rope", "Decorate"],
      details: `Rescue a clean tin can from your recycling bin - soup cans, coffee tins, or paint cans all work beautifully. Remove any paper labels and wash thoroughly, letting it dry completely. The metallic shine peeking through your design adds industrial charm.

      Choose natural jute rope, twine, or colorful yarn for wrapping. Start at the bottom, securing with hot glue, and work upward in a spiral pattern. Overlap each row slightly for full coverage. The repetitive wrapping becomes meditative, and you can vary tension to create texture - tighter for sleek, looser for rustic.

      Personalize with buttons, beads, or fabric scraps glued between rope rows. Add a fabric liner inside for a luxurious touch that protects delicate pens. This simple project transforms kitchen trash into organized desk art, perfect for holding pencils, markers, or even makeup brushes. Each wrapped can tells a story of practicality meeting creativity.`,
      price: "₹100–₹200",
      img: "https://i0.wp.com/mydisposal.com/wp-content/uploads/2019/12/Pencil_Holder_Thumbnail.jpg?fit=1280%2C720&ssl=1",
      video: "https://www.youtube.com/results?search_query=Tin+Can+Pen+Holder",
    },
    {
      title: "Aluminum Can Flower",
      steps: ["Cut can into petals", "Shape flower", "Paint", "Attach stem"],
      details: `Transform shiny aluminum cans into delicate metal flowers! Start with a clean, empty soda or beer can. Using sharp scissors, cut the can lengthwise into petal shapes - 6-8 petals work well for a full bloom. Cut from the top edge down about 3/4 of the can's height, leaving the bottom intact as your flower's center.

      Carefully bend and shape each petal outward using your fingers or round pliers, creating natural curves. Aluminum is surprisingly malleable - you can crinkle edges for texture or smooth them for elegance. The metallic sheen catches light beautifully, giving your flowers a living, reflective quality.

      Paint with metallic or outdoor spray paint for weather resistance, or leave natural for industrial chic. Create a stem from a straightened coat hanger or wooden dowel, securing your flower head with strong adhesive or wire. These metal blooms never wilt and add year-round beauty to gardens, patios, or indoor arrangements. Each petal represents aluminum diverted from landfills, creating permanent beauty from temporary containers.`,
      price: "₹80–₹200",
      img: "https://content.instructables.com/FA9/GDNC/IDUQJL2C/FA9GDNCIDUQJL2C.jpg?auto=webp",
      video: "https://www.youtube.com/results?search_query=Aluminum+Can+Flower",
    },
    {
      title: "Old Key Wind Chime",
      steps: ["Collect old keys", "Attach to ring", "Add string", "Hang outside"],
      details: `Unlock the music of memories! Gather old keys from junk drawers, inherited collections, or even ask friends for spares. Each key carries a story - house keys from childhood homes, car keys from first vehicles, skeleton keys from forgotten locks. Clean them with vinegar for shine.

      Create your chime's foundation with a metal ring, wooden dowel, or even a repurposed coat hanger bent into a circle. Drill small holes through each key's top or use existing holes. Thread fishing line, twine, or thin wire through, attaching keys at varying lengths for musical harmony when wind moves them.

      Suspend your chime from a shepherd's hook, tree branch, or porch beam where breezes can play its tune. The gentle clinking creates soothing background music for reading, meditation, or evening relaxation. As keys catch sunlight, they sparkle like windblown jewelry. This project transforms symbols of access into instruments of peace, each note a reminder that even the smallest, most forgotten objects can create beauty when given new purpose.`,
      price: "₹120–₹250",
      img: "https://store.svaram.org/wp-content/uploads/2021/11/Wind-Chime-Space-Small-%C2%BD-Medium-%C2%BE-Big-1-New.png",
      video: "https://www.youtube.com/results?search_query=Old+Key+Wind+Chime",
    },
  ],
  ewaste: [
    {
      title: "Circuit Board Keychain",
      steps: ["Cut PCB", "Smooth edges", "Add ring"],
      details: `Give old circuit boards a stylish second life as tech-inspired accessories! Start with a discarded motherboard or circuit board - the more colorful and complex the pattern, the more striking your keychain. Using heavy-duty scissors or a Dremel tool, carefully cut your board into desired shapes - rectangles, circles, or custom designs all work beautifully.

      File or sand the cut edges smooth to prevent snagging pockets or bags. This step transforms sharp industrial edges into wearable art. The green solder mask and copper traces create natural patterns that look like abstract circuit art. Clean with isopropyl alcohol for a polished finish.

      Attach a sturdy keyring or jump ring through an existing hole or by drilling a small one. Add a small loop of leather or chain if desired. These keychains become conversation starters - people love the story of technology transformed into personal accessories. Perfect gifts for tech enthusiasts, students, or anyone who appreciates the beauty hidden in what others consider e-waste.`,
      price: "₹50–₹120",
      img: "https://content.instructables.com/FSM/S42C/KYSPDDL8/FSMS42CKYSPDDL8.jpg?auto=webp",
      video: "https://www.youtube.com/results?search_query=Circuit+Board+Keychain",
    },
    {
      title: "CPU Wall Art",
      steps: ["Remove CPU chip", "Polish", "Frame it"],
      details: `Celebrate computing history with architectural wall art! Carefully remove the CPU chip from its socket using a small flathead screwdriver - work gently to preserve the delicate pins. These tiny metal legs create beautiful, intricate patterns reminiscent of micro-cityscapes.

      Clean the chip with a soft cloth and isopropyl alcohol to remove thermal paste residue and reveal the gleaming metal beneath. The contrast between the black plastic, silver pins, and sometimes colorful markings creates striking visual interest. Consider the chip's generation - each era has its own aesthetic.

      Mount in a shallow shadow box or deep picture frame to create dimension and protect the delicate structure. Add a small label with the processor's name and year for context, or let the chip speak for itself. This piece becomes both art and artifact, celebrating the technology that powers our world while diverting e-waste from landfills. Perfect for home offices, maker spaces, or as a conversation piece for tech enthusiasts who appreciate both form and function.`,
      price: "₹200–₹600",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl6alPymzm9l1mdMcinVvQ2KH05LKIzk2Pnw&s",
      video: "https://www.youtube.com/results?search_query=CPU+Wall+Art",
    },
    {
      title: "Hard Disk Clock",
      steps: ["Remove HDD cover", "Insert clock mechanism", "Fix hands", "Mount on wall"],
      details: `Repurpose computer history into functional timepieces! Carefully disassemble an old hard drive, removing the silver platter and read/write arm to reveal the sleek metal casing. These drives have a futuristic, industrial beauty with their precise engineering and minimalist design.

      Drill a small center hole through the casing (or use existing mounting holes) to accommodate a clock mechanism kit. These inexpensive kits include hands, numerals, and the quartz movement that keeps perfect time. Insert from the back, securing tightly - the hard drive's natural weight creates a stable, balanced clock.

      Choose between leaving the industrial silver exposed for modern appeal or painting for custom colors. Add simple stick-on numbers or let the clean lines speak for themselves. Mount with heavy-duty picture hooks - these clocks become both functional art pieces and conversation starters about technology's evolution. Each tick marks not just time passing, but the clever reuse of obsolete technology given new, practical purpose in daily life.`,
      price: "₹250–₹500",
      img: "https://i.ytimg.com/vi/Cw7SyduuSf4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDr9WrF90FDdGusRDH88JAycvvEuw",
      video: "https://www.youtube.com/results?search_query=Hard+Disk+Clock",
    },
  ],
  cloth: [
    {
      title: "T-Shirt Tote Bag",
      steps: ["Cut sleeves", "Tie bottom", "Make handle"],
      details: `Breathe new life into your favorite old t-shirts! Choose a shirt with sentimental value or great color - the larger, the better for more bag space. Using sharp fabric scissors, cut straight across under the armpits, removing the sleeves completely. Save these for later projects!

      Fold the bottom of the shirt up about 4 inches and cut fringe strips (1 inch wide, 4 inches long) along the folded edge. Tie these fringe strips together in pairs, creating a secure drawstring bottom that holds even heavy loads. The more you tie, the stronger your bag becomes.

      Use the existing neckline as your bag opening, with shoulder straps naturally formed by the shirt sides. This no-sew design is incredibly durable - perfect for grocery shopping, beach days, or gym trips. Each bag represents clothing extended from wardrobe to workhorse, reducing the 92 million tons of textile waste generated annually while creating a canvas for your personal style.`,
      price: "₹100–₹250",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh2623bDqyi-am27i7-tKPzwF61Qy3XnlaEA&s",
      video: "https://www.youtube.com/results?search_query=T-Shirt+Tote+Bag",
    },
    {
      title: "Patchwork Cushion Cover",
      steps: ["Cut patches", "Sew", "Add zipper"],
      details: `Celebrate fabric memories with patchwork artistry! Gather fabric scraps from old clothes, curtains, or tablecloths - each piece carries a story. Cut into 4x4 inch squares (or rectangles for interesting layouts), aiming for 16-20 pieces to create a standard 16x16 inch cushion.

      Lay out your design on the floor or table, playing with color combinations and patterns until the composition sings. Straight lines create modern appeal, while offset patterns feel more organic. Once satisfied, pin pieces right sides together and sew with 1/4 inch seams, pressing each seam open as you go for a professional finish.

      Add a simple envelope-back closure or sew in a zipper for easy cushion insert removal. This handmade cover becomes both functional art and family heirloom, preserving fabric memories in comfortable form. Perfect for sofas, chairs, or as personalized gifts that wrap loved ones in stories sewn with care.`,
      price: "₹150–₹350",
      img: "https://atrangistudio.com/cdn/shop/products/Atrangi_Studio_Patchwork_Cushion_Cover_Yellow_01.jpg?v=1733816181&width=3024",
      video: "https://www.youtube.com/results?search_query=Patchwork+Cushion+Cover",
    },
    {
      title: "Fabric Coil Basket",
      steps: ["Cut cloth into strips", "Wrap around rope", "Coil in circles", "Stitch to hold shape"],
      details: `Create sturdy, beautiful storage from fabric scraps! Cut old clothes, sheets, or curtains into 2-inch wide continuous strips. The bias-cut (diagonal) method prevents fraying and creates flexible 'fabric rope'. Join strips end-to-end with zigzag stitches for seamless length.

      Wrap your fabric strips tightly around cotton clothesline or rope, sewing as you go to secure the wrapping. This coiled core becomes the basket's structure. Start your base with a tight spiral, sewing each coil to the previous one. As you build upward, the weight creates natural stability.

      For sides, angle your sewing slightly upward, creating graceful basket walls. Change fabric colors or patterns as you work for beautiful stripes or blocks. The repetitive sewing becomes meditative, and each finished basket becomes both functional organizer and textile artwork celebrating the stories woven into each fabric choice.`,
      price: "₹80–₹200",
      img: "https://i.redd.it/finished-fabric-coil-rope-basket-measures-6-5-x-15-v0-z3z1v36t3qeb1.jpg?width=3000&format=pjpg&auto=webp&s=ce9fccde6b9aadceae5147e4a1b0ff0d2cb92b29",
      video: "https://www.youtube.com/results?search_query=Fabric+Coil+Basket",
    },
  ],
};