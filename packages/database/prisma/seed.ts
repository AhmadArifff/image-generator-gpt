import { PrismaClient } from "@prisma/client";
import * as dotenv from "dotenv";
import * as path from "path";

// Load environment variables from root
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting gptcommand database seeding on Supabase PostgreSQL...");

  // 1. Seed Superadmin User
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@gptcommand.dev" },
    update: {},
    create: {
      email: "admin@gptcommand.dev",
      name: "Lead System Admin",
      passwordHash: "$2b$10$epGk0bY63J2w7s/9zM9R7e29gUjXnNqH4.F05UjXzN1e1zZ8bX6v6", // Secure hashed placeholder
      role: "SUPERADMIN",
      isActive: true
    }
  });
  console.log(`👤 Admin user verified: ${adminUser.email}`);

  // 2. Seed Master Categories
  const categoriesData = [
    { name: "Technical & Engineering", slug: "technical-engineering", description: "Blueprints, schematics, and mechanical illustrations", iconName: "Cpu", orderIndex: 1 },
    { name: "3D & Exploded Anatomy", slug: "3d-exploded-anatomy", description: "3D perspective, layer-by-layer deconstruction, and internal biology", iconName: "Layers", orderIndex: 2 },
    { name: "Commercial & Product", slug: "commercial-product", description: "Product tech packs, studio setups, and dramatic culinary explosions", iconName: "ShoppingBag", orderIndex: 3 },
    { name: "Scientific & Educational", slug: "scientific-educational", description: "Whiteboard diagrams, microscopic zooms, and historical sketch journals", iconName: "GraduationCap", orderIndex: 4 },
    { name: "Artistic & Conceptual", slug: "artistic-conceptual", description: "Handwritten journals, vintage aesthetics, and conceptual art", iconName: "Sparkles", orderIndex: 5 }
  ];

  const categoryMap = new Map<string, string>();
  for (const cat of categoriesData) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, iconName: cat.iconName, orderIndex: cat.orderIndex },
      create: cat
    });
    categoryMap.set(cat.slug, created.id);
  }
  console.log(`📂 Categories seeded: ${categoryMap.size}`);

  // 3. Seed Master Tags
  const tagsData = [
    { name: "3D Render", slug: "3d-render" },
    { name: "Isometric", slug: "isometric" },
    { name: "Technical", slug: "technical" },
    { name: "Blueprint", slug: "blueprint" },
    { name: "Culinary", slug: "culinary" },
    { name: "Science", slug: "science" },
    { name: "Product Design", slug: "product-design" },
    { name: "Infographic", slug: "infographic" },
    { name: "Cinematic", slug: "cinematic" },
    { name: "Anatomy", slug: "anatomy" }
  ];

  const tagMap = new Map<string, string>();
  for (const tag of tagsData) {
    const created = await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: { name: tag.name },
      create: tag
    });
    tagMap.set(tag.slug, created.id);
  }
  console.log(`🏷️ Tags seeded: ${tagMap.size}`);

  // 4. Seed 21 Initial Prompt Commands
  const initialCommands = [
    {
      commandKey: "/anatomy",
      title: "Biological & Mechanical Anatomy",
      slug: "biological-mechanical-anatomy",
      description: "Anatomi internal struktur biologis atau mekanis kompleks dengan penunjuk label detail dan transparansi organ/komponen.",
      promptTemplate: "Ultra-detailed scientific cross-section anatomy illustration of [Subject], showing intricate internal organs, glowing neural pathways, precise Latin scientific callouts, studio neutral lighting, rendered in high clarity 8k.",
      defaultParams: [
        { key: "Subject", label: "Subject / Creature / Organism", default: "Cybernetic Human Heart" }
      ],
      categorySlug: "3d-exploded-anatomy",
      beforeImageUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["anatomy", "science", "3d-render"]
    },
    {
      commandKey: "/xray",
      title: "High-Contrast X-Ray Diagnostic",
      slug: "high-contrast-xray-diagnostic",
      description: "Tampilan tembus pandang sinar-X monokrom/cyan dengan densitas material dan tulang bergradasi presisi.",
      promptTemplate: "High-voltage medical X-ray photography of [Object], transparent skeletal view, dense inner circuitry and bone structure visible in luminous cyan on pitch black background, photorealistic inverted radiological scan.",
      defaultParams: [
        { key: "Object", label: "Target Object", default: "Vintage Mechanical Camera" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#38BDF8",
      tags: ["technical", "science"]
    },
    {
      commandKey: "/blueprint",
      title: "Cyanotype Engineering Blueprint",
      slug: "cyanotype-engineering-blueprint",
      description: "Sketsa arsitektur/teknik garis putih/cyan presisi di atas kertas cetak biru bertekstur grid ISO.",
      promptTemplate: "Architectural master blueprint of [Subject], crisp white and cyan schematics, precise dimension annotations, isometric draft grid, title block with ISO metrics, clean vintage cyanotype paper texture.",
      defaultParams: [
        { key: "Subject", label: "Architectural / Machine Concept", default: "Futuristic Lunar Space Station" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#0284C7",
      tags: ["blueprint", "technical", "isometric"]
    },
    {
      commandKey: "/layers",
      title: "Vertical Material Layers Deconstruction",
      slug: "vertical-material-layers-deconstruction",
      description: "Pemisahan lapisan material produk secara bertingkat di udara untuk memperlihatkan tekstur tiap komponen.",
      promptTemplate: "Suspended vertical exploded layers of [Product], showing [MaterialLayers], each layer floating with clean drop shadows, crisp studio lighting, neutral minimal background, industrial design portfolio render.",
      defaultParams: [
        { key: "Product", label: "Product Name", default: "Ergonomic Mechanical Keyboard" },
        { key: "MaterialLayers", label: "Materials Description", default: "brushed aluminum top plate, gasket silicone foam, PCB motherboard, and frosted polycarbonate base" }
      ],
      categorySlug: "3d-exploded-anatomy",
      beforeImageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#6366F1",
      tags: ["3d-render", "product-design"]
    },
    {
      commandKey: "/explodedview",
      title: "3D Isometric Exploded View",
      slug: "3d-isometric-exploded-view",
      description: "Komponen produk dibongkar terurai di ruang 3D secara rapi dan simetris (knolling layout).",
      promptTemplate: "Ultra-detailed 3D exploded view of [Device], all internal gears, screws, and modular parts floating in neat isometric separation, studio rim lighting, matte dark graphite background, Octane render 8k.",
      defaultParams: [
        { key: "Device", label: "Device / Object", default: "Mechanical Automatic Chronograph Watch" }
      ],
      categorySlug: "3d-exploded-anatomy",
      beforeImageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#8B5CF6",
      tags: ["3d-render", "isometric", "product-design"]
    },
    {
      commandKey: "/360view",
      title: "360-Degree Orthographic Multi-Angle",
      slug: "360-degree-orthographic-multi-angle",
      description: "Grid multi-sudut pandang (Front, Side, Back, 3/4 Isometric, Top) dalam 1 kanvas studio terisolasi.",
      promptTemplate: "Character model turnaround sheet showing [CharacterOrObject] in 5 synchronized angles (Front view, Side profile, Back view, 3/4 Perspective, Top view), consistent proportions, neutral studio backdrop, 3D artist reference sheet.",
      defaultParams: [
        { key: "CharacterOrObject", label: "Character or Prop", default: "Cyberpunk Tactical Drone" }
      ],
      categorySlug: "3d-exploded-anatomy",
      beforeImageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#EC4899",
      tags: ["3d-render", "isometric"]
    },
    {
      commandKey: "/microscopic",
      title: "Electron Microscopic Nano Zoom",
      slug: "electron-microscopic-nano-zoom",
      description: "Tampilan pembesaran ekstrem gaya Scanning Electron Microscope (SEM) dengan tekstur partikel nano.",
      promptTemplate: "Colorized scanning electron microscope (SEM) photo of [MaterialOrOrganism], extreme 50,000x magnification showing atomic crystalline surface textures, depth of field, false-color electron luminescence.",
      defaultParams: [
        { key: "MaterialOrOrganism", label: "Microscopic Specimen", default: "Graphene Nanotube Lattice" }
      ],
      categorySlug: "scientific-educational",
      beforeImageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#10B981",
      tags: ["science", "technical"]
    },
    {
      commandKey: "/cutaway",
      title: "Automotive & Mechanical Cutaway",
      slug: "automotive-mechanical-cutaway",
      description: "Potongan bodi kendaraan atau mesin yang memperlihatkan powertrain dan sistem mekanis interior.",
      promptTemplate: "Hyper-realistic section cutaway of [VehicleOrMachine], outer shell partially sliced open to expose inner pistons, turbochargers, electrical routing, highly detailed engineering rendering, studio spotlights.",
      defaultParams: [
        { key: "VehicleOrMachine", label: "Vehicle / Machinery", default: "Formula 1 Hybrid Racecar" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#F59E0B",
      tags: ["technical", "3d-render"]
    },
    {
      commandKey: "/handwritten",
      title: "Da Vinci Renaissance Journal Sketch",
      slug: "da-vinci-renaissance-journal-sketch",
      description: "Sketsa konsep jurnal penemu kuno bergaya Leonardo da Vinci dengan tinta sepia dan tulisan cermin.",
      promptTemplate: "Authentic Renaissance inventor sketchbook page by Leonardo da Vinci illustrating [InventionConcept], brown sepia ink quill drawings, anatomical crosshatching, Italian cursive notes, aged parchment texture, stained deckle edges.",
      defaultParams: [
        { key: "InventionConcept", label: "Invention Concept", default: "Ornithopter Flying Machine with Feather Gears" }
      ],
      categorySlug: "artistic-conceptual",
      beforeImageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#D97706",
      tags: ["infographic", "technical"]
    },
    {
      commandKey: "/ingredientexplosion",
      title: "High-Speed Dynamic Ingredient Explosion",
      slug: "high-speed-dynamic-ingredient-explosion",
      description: "Ledakan dinamis bahan baku kuliner melayang dramatis dengan percikan cairan di sekitar produk utama.",
      promptTemplate: "Commercial food photography of [FoodOrDrink], dynamic zero-gravity explosion of fresh ingredients: [IngredientsList] flying through air, crisp liquid droplets frozen at 1/8000s shutter speed, dramatic studio lighting, 8k commercial quality.",
      defaultParams: [
        { key: "FoodOrDrink", label: "Main Food / Beverage", default: "Artisan Double Cheeseburger" },
        { key: "IngredientsList", label: "Flying Ingredients", default: "flying sesame seeds, melting cheddar splashes, crispy bacon strips, and ripe tomato slices" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#EF4444",
      tags: ["culinary", "product-design", "cinematic"]
    },
    {
      commandKey: "/footweartechpack",
      title: "Industrial Footwear Tech Pack Spec",
      slug: "industrial-footwear-tech-pack-spec",
      description: "Lembar spesifikasi teknis desain sepatu olahraga dengan detail pola potongan, busa midsole, dan outsole.",
      promptTemplate: "Professional industrial footwear design tech pack for [ShoeModel], exploded upper mesh construction, EVA foam midsole density specs, rubber traction tread pattern, Pantone color callout swatches, technical clean CAD layout.",
      defaultParams: [
        { key: "ShoeModel", label: "Shoe Model Name", default: "Trail Running Cyberpunk Sneaker" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#14B8A6",
      tags: ["product-design", "technical"]
    },
    {
      commandKey: "/labeledingredients",
      title: "Knolling Labeled Ingredient Breakdown",
      slug: "knolling-labeled-ingredient-breakdown",
      description: "Penataan bahan baku makanan secara knolling simetris dari atas lengkap dengan label tipografi rapi.",
      promptTemplate: "Flat lay knolling photography of [DishRecipe], every raw ingredient sorted in neat geometric grid with clean minimalist typography labels, pristine marble countertop, soft natural morning diffuse lighting.",
      defaultParams: [
        { key: "DishRecipe", label: "Dish / Recipe", default: "Traditional Japanese Tonkotsu Ramen" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#F97316",
      tags: ["culinary", "infographic"]
    },
    {
      commandKey: "/factoryline",
      title: "Automated Robotic Factory Assembly Line",
      slug: "automated-robotic-factory-assembly-line",
      description: "Proses manufaktur dan perakitan produk pada ban berjalan industri otomatis dengan lengan robotik.",
      promptTemplate: "High-tech smart factory automated assembly line manufacturing [ProductBeingAssembled], glowing orange robotic welding arms, precision conveyor belts, steam and spark atmosphere, cinematic wide perspective, depth of field.",
      defaultParams: [
        { key: "ProductBeingAssembled", label: "Assembled Product", default: "Electric Vehicle Battery Module" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#64748B",
      tags: ["technical", "cinematic"]
    },
    {
      commandKey: "/shotsetup",
      title: "Behind-the-Scenes Cinematic Studio Shot Setup",
      slug: "behind-the-scenes-cinematic-studio-shot-setup",
      description: "Tampilan di balik layar setup kamera studio film, lighting softbox, c-stand, dan rig kamera sinematik.",
      promptTemplate: "Behind the scenes movie production set showing the camera lighting setup for [SceneDescription], ARRI Alexa 65 on dolly track, overhead diffused softboxes, C-stands, flag scrims, realistic film crew environment.",
      defaultParams: [
        { key: "SceneDescription", label: "Filmed Scene", default: "Noir Detective Interrogation Room" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1518135714426-c18f5ffb6f4d?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#A855F7",
      tags: ["cinematic", "technical"]
    },
    {
      commandKey: "/whiteboard",
      title: "Interactive Visual Learning Whiteboard",
      slug: "interactive-visual-learning-whiteboard",
      description: "Ilustrasi konsep edukasi gaya infografis papan tulis interaktif dengan flowchart dan doodle berwarna.",
      promptTemplate: "Clean whiteboard infographic diagram explaining [ComplexTopic], illustrated with colorful marker doodles, step-by-step arrows, concise summary cards, organized visual learning layout, high resolution.",
      defaultParams: [
        { key: "ComplexTopic", label: "Topic to Explain", default: "How Large Language Models (LLMs) & Transformers Work" }
      ],
      categorySlug: "scientific-educational",
      beforeImageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#0EA5E9",
      tags: ["infographic", "science"]
    },
    {
      commandKey: "/labeledcrosssection",
      title: "Fully Labeled Engineering Cross-Section",
      slug: "fully-labeled-engineering-cross-section",
      description: "Irisan melintang komprehensif dengan garis penunjuk teks dan callout box berstandar majalah ilmiah.",
      promptTemplate: "Detailed magazine scientific cross-section of [ComplexStructure], razor-sharp cutaway with clean callout text lines, color-coded internal sub-systems, realistic material lighting, informative educational poster format.",
      defaultParams: [
        { key: "ComplexStructure", label: "Structure", default: "Modern Nuclear Fusion Tokamak Reactor" }
      ],
      categorySlug: "scientific-educational",
      beforeImageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["technical", "science", "infographic"]
    },
    {
      commandKey: "/timelineboard",
      title: "Evolutionary Timeline Infographic Board",
      slug: "evolutionary-timeline-infographic-board",
      description: "Garis waktu evolusi produk atau sejarah dari masa ke masa dalam satu horizontal panorama visual.",
      promptTemplate: "Horizontal visual infographic board showing the evolutionary timeline of [EvolutionSubject] from [StartingEra] to modern day, 6 progressive generational models lined up sequentially, historical annotations, elegant display stand.",
      defaultParams: [
        { key: "EvolutionSubject", label: "Subject", default: "Space Exploration Suits" },
        { key: "StartingEra", label: "Start Era", default: "1960s Apollo Era" }
      ],
      categorySlug: "scientific-educational",
      beforeImageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#6366F1",
      tags: ["infographic", "science"]
    },
    {
      commandKey: "/crosssection",
      title: "Architectural 3D Building Cross-Section",
      slug: "architectural-3d-building-cross-section",
      description: "Penampang irisan 3D struktur bangunan bertingkat memperlihatkan aktivitas interior tiap lantai.",
      promptTemplate: "3D architectural dollhouse cross-section cut of [BuildingType], revealing multiple furnished interior floors, elevator shafts, underground foundation, warm interior ambient lights, architectural visualization 8k.",
      defaultParams: [
        { key: "BuildingType", label: "Building Concept", default: "Futuristic Eco-Friendly Biophilic Skyscraper" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#10B981",
      tags: ["blueprint", "isometric", "3d-render"]
    },
    {
      commandKey: "/schematic",
      title: "Electrical Circuit Logic Schematic",
      slug: "electrical-circuit-logic-schematic",
      description: "Diagram skematik simbolis kelistrikan dan aliran sistem logika kontrol.",
      promptTemplate: "Professional electronic circuit schematic board for [ElectronicSystem], neon illuminated copper traces on matte black PCB, standard electrical logic gate symbols, resistor and capacitor micro-routes, clean vector layout.",
      defaultParams: [
        { key: "ElectronicSystem", label: "Electronic System", default: "Quantum Processor Control Unit" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["technical", "blueprint"]
    },
    {
      commandKey: "/layerbylayer",
      title: "Step-by-Step 3D Printing Layer Animation",
      slug: "step-by-step-3d-printing-layer-animation",
      description: "Tampilan penumpukan lapisan demi lapisan material secara sekuensial (3D printing / additive manufacturing).",
      promptTemplate: "Progressive additive manufacturing visual of [ObjectToPrint] being 3D printed layer by layer, glowing blue laser sintering molten powder, visible microscopic micro-layer strata lines, high-precision industrial camera view.",
      defaultParams: [
        { key: "ObjectToPrint", label: "3D Printed Object", default: "Titanium Aerodynamic Drone Propeller" }
      ],
      categorySlug: "3d-exploded-anatomy",
      beforeImageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#3B82F6",
      tags: ["3d-render", "technical"]
    },
    {
      commandKey: "/piecebypiece",
      title: "Modular Piece-by-Piece Assembly Diagram",
      slug: "modular-piece-by-piece-assembly-diagram",
      description: "Dekonstruksi modular per komponen bagian terisolasi dengan nomor instruksi perakitan.",
      promptTemplate: "Assembly instruction diagram showing [ModularProduct] deconstructed piece by piece, numbered guide lines, snap-fit joints, isometric clean studio render, white background with subtle reflections.",
      defaultParams: [
        { key: "ModularProduct", label: "Modular Product", default: "Mechanical Robot Arm Exoskeleton" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#6366F1",
      tags: ["technical", "isometric", "product-design"]
    }
  ];

  for (let i = 0; i < initialCommands.length; i++) {
    const item = initialCommands[i];
    const categoryId = categoryMap.get(item.categorySlug);
    if (!categoryId) continue;

    const command = await prisma.command.upsert({
      where: { commandKey: item.commandKey },
      update: {
        title: item.title,
        slug: item.slug,
        description: item.description,
        promptTemplate: item.promptTemplate,
        defaultParams: item.defaultParams,
        beforeImageUrl: item.beforeImageUrl,
        afterImageUrl: item.afterImageUrl,
        dominantColor: item.dominantColor,
        categoryId: categoryId,
        orderIndex: i + 1,
        status: "PUBLISHED",
        isFeatured: i < 6 // First 6 featured on hero
      },
      create: {
        commandKey: item.commandKey,
        title: item.title,
        slug: item.slug,
        description: item.description,
        promptTemplate: item.promptTemplate,
        defaultParams: item.defaultParams,
        beforeImageUrl: item.beforeImageUrl,
        afterImageUrl: item.afterImageUrl,
        dominantColor: item.dominantColor,
        categoryId: categoryId,
        orderIndex: i + 1,
        status: "PUBLISHED",
        isFeatured: i < 6,
        createdById: adminUser.id,
        supportedModels: ["ChatGPT", "Midjourney", "Flux"],
        aspectRatioPresets: ["1:1", "16:9", "9:16", "4:5"],
        promptVersions: {
          create: {
            versionNumber: 1,
            promptTemplate: item.promptTemplate,
            changelogNote: "Initial seed creation",
            createdById: adminUser.id
          }
        }
      }
    });

    // Link Tags
    for (const tagSlug of item.tags) {
      const tagId = tagMap.get(tagSlug);
      if (tagId) {
        await prisma.commandTag.upsert({
          where: {
            commandId_tagId: {
              commandId: command.id,
              tagId: tagId
            }
          },
          update: {},
          create: {
            commandId: command.id,
            tagId: tagId
          }
        });
      }
    }
  }

  console.log(`✅ Successfully seeded 21 initial prompt commands to Supabase PostgreSQL!`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
