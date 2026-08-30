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
      passwordHash: "$2b$10$epGk0bY63J2w7s/9zM9R7e29gUjXnNqH4.F05UjXzN1e1zZ8bX6v6",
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

  // 4. Seed 21 Initial Prompt Commands with Technical Infographic & Pointer Annotations
  const initialCommands = [
    {
      commandKey: "/cutaway",
      title: "Photorealistic 3D Technical Cutaway",
      slug: "photorealistic-3d-technical-cutaway",
      description: "Visualisasi potongan 3D produk/kendaraan dengan interior mekanik terekspos dan label penunjuk spesifikasi teknis lengkap.",
      promptTemplate: "Photorealistic 3D technical cutaway section diagram of [Subject], top-left bold brand logo and title header '[Subject] CUTAWAY', half solid exterior body shell and half precisely cut open exposing engine, powertrain, suspension, transmission, chassis structure and interior seating, surrounded by fine white callout pointer lines and technical specification labels in clean modern typography, dark neutral studio gradient background, high-end commercial automotive technical illustration, 8k octane render.",
      defaultParams: [
        { key: "Subject", label: "Vehicle / Machine / Object", default: "BMW M340i xDrive Sedan" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["technical", "3d-render", "product-design", "infographic"]
    },
    {
      commandKey: "/anatomy",
      title: "Exploded Anatomy & Layer Breakdown",
      slug: "exploded-anatomy-layer-breakdown",
      description: "Anatomi terurai bertingkat dengan penunjuk garis label bahan/lapisan dari dasar hingga atas.",
      promptTemplate: "Technical scientific exploded anatomy breakdown diagram of [Subject], top-left bold title '[Subject] ANATOMY', separated levitating layers floating sequentially in zero gravity, connected with neat fine-line callout pointer labels specifying ingredients, materials, and internal layers, clean neutral studio background, isometric perspective, hyper-detailed 8k commercial render.",
      defaultParams: [
        { key: "Subject", label: "Subject / Food / Biological Object", default: "Pepperoni Pizza" }
      ],
      categorySlug: "3d-exploded-anatomy",
      beforeImageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["anatomy", "culinary", "3d-render", "infographic"]
    },
    {
      commandKey: "/microscopic",
      title: "Colorized Scanning Electron Microscope (SEM)",
      slug: "colorized-scanning-electron-microscope",
      description: "Foto mikroskop elektron 50.000x dengan false-color luminescence memperlihatkan kristal permukaan nano.",
      promptTemplate: "Colorized scanning electron microscope (SEM) photo of [MaterialOrOrganism], top-left title '[MaterialOrOrganism] NANOSCALE 50,000x', extreme 50,000x magnification showing atomic crystalline surface textures, high depth of field, false-color electron luminescence, labeled scientific scale bar (10 µm), scientifically accurate nanostructure.",
      defaultParams: [
        { key: "MaterialOrOrganism", label: "Material / Cell / Specimen", default: "Roasted Coffee Bean" }
      ],
      categorySlug: "scientific-educational",
      beforeImageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#38BDF8",
      tags: ["science", "technical", "infographic"]
    },
    {
      commandKey: "/explodedview",
      title: "Precision CAD Mechanical Exploded View",
      slug: "precision-cad-mechanical-exploded-view",
      description: "Diagram CAD terurai presisi di sepanjang garis sumbu aksial perakitan.",
      promptTemplate: "Ultra-precise mechanical CAD exploded view diagram of [Object], top-left title '[Object] ASSEMBLY EXPLODED VIEW', all interior gears, screws, bearings, and casing levitating in disassembled alignment along dashed axial guide lines, labeled component callout numbers, dark blueprint gradient background, isometric technical render.",
      defaultParams: [
        { key: "Object", label: "Target Machine / Device", default: "Automatic Mechanical Watch" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#6366F1",
      tags: ["3d-render", "technical", "product-design"]
    },
    {
      commandKey: "/blueprint",
      title: "Vintage Cyanotype Architectural Blueprint",
      slug: "vintage-cyanotype-architectural-blueprint",
      description: "Skema cetak biru cyanotype vintage dengan garis kisi putih dan tampak multi-sudut ortografis.",
      promptTemplate: "Vintage architectural cyanotype blueprint schematic of [Subject], top-left title '[Subject] TECHNICAL SCHEMATIC', white architectural drafting grid lines on deep Prussian blue paper, technical measurement annotations, orthogonal multi-angle orthographic views (Front, Side, Top, Cross-Section).",
      defaultParams: [
        { key: "Subject", label: "Architecture / Vehicle / Invention", default: "Racing Drone Quadcopter" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#3B82F6",
      tags: ["blueprint", "technical", "infographic"]
    },
    {
      commandKey: "/xray",
      title: "Diagnostic Radiological X-Ray Scan",
      slug: "diagnostic-radiological-xray-scan",
      description: "Tampilan tembus pandang sinar-X monokrom/cyan dengan densitas material bergradasi presisi.",
      promptTemplate: "High-voltage medical radiographic X-ray scan of [Object], top-left diagnostic header '[Object] X-RAY DENSITY SCAN', transparent fluoroscopy view, dense inner circuitry, metallic screws, and bone structures visible in luminous cyan on pitch black background, photorealistic radiological scan.",
      defaultParams: [
        { key: "Object", label: "Target Object / Body Part", default: "Vintage Mechanical Camera" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["technical", "science"]
    },
    {
      commandKey: "/ingredientexplosion",
      title: "Commercial Culinary Ingredient Explosion",
      slug: "commercial-culinary-ingredient-explosion",
      description: "Foto aksi kecepatan tinggi dengan bahan baku meledak secara radial di udara dalam gravitasi nol.",
      promptTemplate: "High-speed commercial advertising photograph of [FoodOrItem] with all fresh raw ingredients exploding radially outward mid-air, dynamic liquid splashes, water droplets, and seasoning spices suspended in zero gravity, dramatic commercial studio lighting, 8k food photography.",
      defaultParams: [
        { key: "FoodOrItem", label: "Culinary Dish / Beverage", default: "Double Gourmet Cheeseburger" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#F59E0B",
      tags: ["culinary", "product-design", "cinematic"]
    },
    {
      commandKey: "/footweartechpack",
      title: "Industrial Sneaker Tech Pack Specification",
      slug: "industrial-sneaker-tech-pack-specification",
      description: "Lembar spesifikasi desain industri sepatu dengan lapisan sol terurai dan palet warna pantone.",
      promptTemplate: "Industrial footwear design specification tech pack sheet for [ShoeType], top-left title '[ShoeType] DESIGN TECH PACK', exploded sole cushioning layers (outsole, EVA midsole, zoom air unit, insole), labeled material callouts, colorway pantone swatches, orthographic front, side, and bottom outsole tread views, clean white drafting backdrop.",
      defaultParams: [
        { key: "ShoeType", label: "Sneaker / Footwear Model", default: "Futuristic Cyberpunk Running Shoe" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#EC4899",
      tags: ["product-design", "technical", "infographic"]
    },
    {
      commandKey: "/layers",
      title: "Separated Translucent Layer Stack",
      slug: "separated-translucent-layer-stack",
      description: "Diagram tumpukan lapisan terpisah secara horizontal memperlihatkan komposisi bertahap.",
      promptTemplate: "Step-by-step separated layer stack diagram of [Object], top-left title '[Object] LAYER DECONSTRUCTION', horizontal floating translucent glass planes showing sequential composition from foundation to top finish, fine pointer labels explaining each layer, clean modern technical backdrop.",
      defaultParams: [
        { key: "Object", label: "Architecture / Screen / UI / Landscape", default: "Smartphone OLED Display Assembly" }
      ],
      categorySlug: "3d-exploded-anatomy",
      beforeImageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#8B5CF6",
      tags: ["3d-render", "technical", "infographic"]
    },
    {
      commandKey: "/360view",
      title: "4-Panel Turnaround Product Showcase",
      slug: "4-panel-turnaround-product-showcase",
      description: "Tampilan multi-sudut simultan 4 panel (Depan, Samping, Perspektif 3/4, Belakang).",
      promptTemplate: "Simultaneous 4-panel multi-angle studio turnaround showcase of [Subject], top-left title '[Subject] 360° TURNAROUND', 4 aligned views (Front Elevation, 3/4 Dynamic Perspective, Side Profile, Rear View) on a clean minimal pedestal, neutral studio lighting, 8k render.",
      defaultParams: [
        { key: "Subject", label: "Character / Vehicle / Industrial Asset", default: "Concept Electric Hypercar" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#10B981",
      tags: ["3d-render", "product-design", "cinematic"]
    },
    {
      commandKey: "/handwritten",
      title: "Da Vinci Codex Sketchbook Journal",
      slug: "da-vinci-codex-sketchbook-journal",
      description: "Halaman jurnal sketsa vintage ala Da Vinci dengan tinta sepia dan tulisan tangan beranotasi.",
      promptTemplate: "Vintage Renaissance Da Vinci sketchbook codex journal page of [Subject], top-left title '[Subject] CODEX MANUSCRIPT', sepia ink cross-hatching, weathered aged parchment paper, handwritten cursive mirror-script annotations, mechanical gear diagrams and anatomical studies, museum archival quality.",
      defaultParams: [
        { key: "Subject", label: "Invention / Biological Specimen", default: "Ornithopter Flying Machine" }
      ],
      categorySlug: "artistic-conceptual",
      beforeImageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#D97706",
      tags: ["infographic", "science"]
    },
    {
      commandKey: "/labeledingredientbreakdown",
      title: "Flat Lay Knolling Ingredient Breakdown",
      slug: "flat-lay-knolling-ingredient-breakdown",
      description: "Penataan simetris knolling seluruh bahan penyusun dengan tipografi label rapi.",
      promptTemplate: "Top-down flat lay knolling arrangement breakdown of all raw ingredients that compose [DishOrProduct], top-left title '[DishOrProduct] INGREDIENT BREAKDOWN', perfectly spaced on a dark slate stone surface, clean white minimalist label text pointing to each item, commercial culinary photography.",
      defaultParams: [
        { key: "DishOrProduct", label: "Dish / Beverage / Cocktail", default: "Traditional Italian Pasta Carbonara" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1621996346565-e3d5d62810f2?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#F59E0B",
      tags: ["culinary", "product-design", "infographic"]
    },
    {
      commandKey: "/factoryline",
      title: "Smart Automated Factory Assembly Line",
      slug: "smart-automated-factory-assembly-line",
      description: "Lini perakitan otomatis pabrik pintar dengan lengan robotik dan kalibrasi laser presisi.",
      promptTemplate: "High-tech automated smart factory assembly conveyor line manufacturing [Product], top-left title '[Product] AUTOMATED ASSEMBLY LINE', multi-axis robotic welding arms, precision laser calibration beams, sparkling sparks, cool industrial cleanroom lighting, depth of field.",
      defaultParams: [
        { key: "Product", label: "Manufactured Product / Vehicle", default: "Lithium Battery EV Pack" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#6366F1",
      tags: ["technical", "cinematic"]
    },
    {
      commandKey: "/shotsetup",
      title: "Hollywood Cinematic Film Set Diagram",
      slug: "hollywood-cinematic-film-set-diagram",
      description: "Diagram tata letak kamera, lighting crane, dan blocking aktor di balik layar produksi film.",
      promptTemplate: "Behind-the-scenes cinematic Hollywood film production set schematic diagram for [Scene], top-left title '[Scene] LIGHTING & CAMERA SETUP', showing cinema camera crane positions, key light softbox angles, c-stands, boom mics, and actor blocking marks, top-down isometric blueprint render.",
      defaultParams: [
        { key: "Scene", label: "Movie Scene Type", default: "Cyberpunk Alleyway Rain Shoot" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#A855F7",
      tags: ["cinematic", "technical", "infographic"]
    },
    {
      commandKey: "/visuallearningwhiteboard",
      title: "Interactive Educational Concept Whiteboard",
      slug: "interactive-educational-concept-whiteboard",
      description: "Papan tulis edukasi interaktif dengan doodle spidol warna-warni dan diagram alur.",
      promptTemplate: "Interactive educational classroom whiteboard explanation diagram of [Concept], top-left bold title '[Concept] EXPLAINED', colorful dry-erase marker doodles, step-by-step flowchart arrows, callout sticky notes, easy-to-understand visual hierarchy.",
      defaultParams: [
        { key: "Concept", label: "Educational / Scientific Concept", default: "Quantum Computing Qubits & Superposition" }
      ],
      categorySlug: "scientific-educational",
      beforeImageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#10B981",
      tags: ["science", "infographic"]
    },
    {
      commandKey: "/fulllabeledcrosssection",
      title: "Technical Color Cross-Section with Legend",
      slug: "technical-color-cross-section-with-legend",
      description: "Potongan melintang penuh warna dengan nomor legenda teknis terindeks rapi.",
      promptTemplate: "Full-bleed technical color cross-section rendering of [MachineOrOrgan], top-left header '[MachineOrOrgan] CROSS-SECTION', cut precisely down the center axis, exposing intricate inner chambers, fluid valves, and components, with fine white pointer lines connected to a numbered technical legend.",
      defaultParams: [
        { key: "MachineOrOrgan", label: "Turbine / Engine / Organ", default: "Commercial Jet Turbofan Engine" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1519074069444-1ba4eae16e60?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["technical", "3d-render", "infographic"]
    },
    {
      commandKey: "/timelineboard",
      title: "Historical Chronological Evolution Board",
      slug: "historical-chronological-evolution-board",
      description: "Infografis papan linimasa evolusi kronologis dari era vintage hingga masa depan.",
      promptTemplate: "Horizontal chronological evolution timeline infographic board of [HistoricalEventOrTech], top-left title '[HistoricalEventOrTech] EVOLUTION TIMELINE', sequential milestone illustrations from vintage origins through modern iterations to futuristic concept designs, labeled dates and milestone badges.",
      defaultParams: [
        { key: "HistoricalEventOrTech", label: "Technology / Design Evolution", default: "History of Space Suits (1960 - 2050)" }
      ],
      categorySlug: "scientific-educational",
      beforeImageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#3B82F6",
      tags: ["infographic", "science"]
    },
    {
      commandKey: "/crosssection",
      title: "Architectural Structural Sectional Perspective",
      slug: "architectural-structural-sectional-perspective",
      description: "Potongan perspektif arsitektural longitudinal memperlihatkan struktur pondasi dan interior.",
      promptTemplate: "Architectural longitudinal sectional perspective rendering of [ArchitectureOrObject], top-left title '[ArchitectureOrObject] ARCHITECTURAL SECTION', reinforced concrete foundation details, multi-level interior room elevations, steel rebar beams, ambient natural window lighting, 8k render.",
      defaultParams: [
        { key: "ArchitectureOrObject", label: "Building / Architecture", default: "Modern Brutalist Concrete Villa" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#64748B",
      tags: ["technical", "3d-render"]
    },
    {
      commandKey: "/schematic",
      title: "High-Density Electronic Circuit Schematic",
      slug: "high-density-electronic-circuit-schematic",
      description: "Diagram skematik sirkuit elektronik dengan jalur tembaga PCB dan mikrocip beranotasi.",
      promptTemplate: "High-density electronic engineering circuit schematic diagram of [CircuitOrSystem], top-left header '[CircuitOrSystem] PCB SCHEMATIC', gold and copper PCB trace bus lines, microchip pinout callouts, labeled capacitors, resistors, and test points, clean vector engineering layout on matte dark background.",
      defaultParams: [
        { key: "CircuitOrSystem", label: "Electronic Device / Processor", default: "Quantum Microprocessor Board" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#10B981",
      tags: ["technical", "infographic"]
    },
    {
      commandKey: "/layerbylayer",
      title: "3D Additive Manufacturing Build Visualization",
      slug: "3d-additive-manufacturing-build-visualization",
      description: "Visualisasi proses pencetakan 3D lapis demi lapis dengan garis deposisi laser berpendar.",
      promptTemplate: "3D additive manufacturing layer-by-layer build visualization of [Object], top-left title '[Object] 3D PRINT DEPOSITION', progressive build plate showing half-sintered glowing laser deposition lines, micro-layer stratification textures, stereolithography showcase lighting.",
      defaultParams: [
        { key: "Object", label: "Engineered Part / Sculpture", default: "Titanium Rocket Engine Nozzle" }
      ],
      categorySlug: "technical-engineering",
      beforeImageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#06B6D4",
      tags: ["3d-render", "technical"]
    },
    {
      commandKey: "/piecebypiece",
      title: "Assembly Puzzle Flat-Lay Disassembly",
      slug: "assembly-puzzle-flat-lay-disassembly",
      description: "Tata letak pembongkaran produk ke setiap komponen individual, baut, dan pengencang.",
      promptTemplate: "Ultra-clean knolling assembly puzzle flat-lay layout of [Object] disassembled down into every single individual component, bolt, screw, and fastener, top-left title '[Object] PIECE BY PIECE BREAKDOWN', arranged in orderly geometric rows on a matte studio surface with numerical part tags.",
      defaultParams: [
        { key: "Object", label: "Hardware / Drone / Mechanism", default: "Vintage Game Boy Console" }
      ],
      categorySlug: "commercial-product",
      beforeImageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1000&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=1000&auto=format&fit=crop&q=80",
      dominantColor: "#EC4899",
      tags: ["product-design", "infographic"]
    }
  ];

  for (let i = 0; i < initialCommands.length; i++) {
    const cmd = initialCommands[i];
    const categoryId = categoryMap.get(cmd.categorySlug);
    if (!categoryId) continue;

    const upserted = await prisma.command.upsert({
      where: { commandKey: cmd.commandKey },
      update: {
        title: cmd.title,
        slug: cmd.slug,
        description: cmd.description,
        promptTemplate: cmd.promptTemplate,
        defaultParams: cmd.defaultParams,
        beforeImageUrl: cmd.beforeImageUrl,
        afterImageUrl: cmd.afterImageUrl,
        dominantColor: cmd.dominantColor,
        categoryId: categoryId,
        orderIndex: i + 1,
        isFeatured: i === 0 || i === 1,
        status: "PUBLISHED"
      },
      create: {
        commandKey: cmd.commandKey,
        title: cmd.title,
        slug: cmd.slug,
        description: cmd.description,
        promptTemplate: cmd.promptTemplate,
        defaultParams: cmd.defaultParams,
        beforeImageUrl: cmd.beforeImageUrl,
        afterImageUrl: cmd.afterImageUrl,
        dominantColor: cmd.dominantColor,
        categoryId: categoryId,
        orderIndex: i + 1,
        isFeatured: i === 0 || i === 1,
        status: "PUBLISHED",
        createdById: adminUser.id
      }
    });

    // Connect Tags
    if (cmd.tags && cmd.tags.length > 0) {
      await prisma.commandTag.deleteMany({ where: { commandId: upserted.id } });
      for (const tagSlug of cmd.tags) {
        const tagId = tagMap.get(tagSlug);
        if (tagId) {
          await prisma.commandTag.create({
            data: { commandId: upserted.id, tagId }
          }).catch(() => {});
        }
      }
    }
  }

  console.log(`✅ Successfully seeded 21 enhanced technical prompt commands to Supabase PostgreSQL!`);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
