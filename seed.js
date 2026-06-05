const { getDb, initDb } = require('./config/database');
const bcrypt = require('bcryptjs');

async function seed() {
const db = getDb();

// Clear existing data
const tables = [
    'article_tags', 'articles', 'tags', 'article_categories',
    'order_items', 'orders', 'guides', 'cultivation_methods',
    'products', 'categories', 'studies', 'project_researchers',
    'research_projects', 'contact_messages', 'users'
];
tables.forEach(t => db.prepare(`DELETE FROM ${t}`).run());

// --- Users ---
const hash = bcrypt.hashSync('admin1234', 10);
const hashR = bcrypt.hashSync('researcher1', 10);
const hashC = bcrypt.hashSync('client1234', 10);

db.prepare(`INSERT INTO users (username, email, password_hash, first_name, last_name, role) VALUES (?,?,?,?,?,?)`).run('admin', 'admin@seshi.mx', hash, 'Admin', 'Seshi', 'admin');
db.prepare(`INSERT INTO users (username, email, password_hash, first_name, last_name, role, bio, institution) VALUES (?,?,?,?,?,?,?,?)`).run('dra.martinez', 'martinez@seshi.mx', hashR, 'María', 'Martínez', 'researcher', 'Doctora en micología con 15 años de experiencia en cultivo de hongos comestibles y medicinales.', 'Universidad Nacional Autónoma de México');
db.prepare(`INSERT INTO users (username, email, password_hash, first_name, last_name, role, bio, institution) VALUES (?,?,?,?,?,?,?,?)`).run('dr.lopez', 'lopez@seshi.mx', hashR, 'Carlos', 'López', 'researcher', 'Investigador especializado en sustratos orgánicos y biotecnología fúngica.', 'Instituto Politécnico Nacional');
db.prepare(`INSERT INTO users (username, email, password_hash, first_name, last_name, role) VALUES (?,?,?,?,?,?)`).run('cliente1', 'cliente1@correo.com', hashC, 'Ana', 'García', 'client');

const adminId = db.prepare("SELECT id FROM users WHERE username='admin'").get().id;
const researcher1Id = db.prepare("SELECT id FROM users WHERE username='dra.martinez'").get().id;
const researcher2Id = db.prepare("SELECT id FROM users WHERE username='dr.lopez'").get().id;

// --- Product Categories ---
db.prepare(`INSERT INTO categories (name, name_en, slug, description) VALUES (?,?,?,?)`).run('Hongos Frescos', 'Fresh Mushrooms', 'hongos-frescos', 'Hongos recién cosechados de nuestra granja');
db.prepare(`INSERT INTO categories (name, name_en, slug, description) VALUES (?,?,?,?)`).run('Hongos Deshidratados', 'Dried Mushrooms', 'hongos-deshidratados', 'Hongos deshidratados de alta calidad');
db.prepare(`INSERT INTO categories (name, name_en, slug, description) VALUES (?,?,?,?)`).run('Kits de Cultivo', 'Growing Kits', 'kits-cultivo', 'Kits para cultivar tus propios hongos en casa');
db.prepare(`INSERT INTO categories (name, name_en, slug, description) VALUES (?,?,?,?)`).run('Suplementos', 'Supplements', 'suplementos', 'Suplementos naturales a base de hongos medicinales');

const catFresh = db.prepare("SELECT id FROM categories WHERE slug='hongos-frescos'").get().id;
const catDried = db.prepare("SELECT id FROM categories WHERE slug='hongos-deshidratados'").get().id;
const catKits = db.prepare("SELECT id FROM categories WHERE slug='kits-cultivo'").get().id;
const catSupp = db.prepare("SELECT id FROM categories WHERE slug='suplementos'").get().id;

// --- Products ---
const ins_prod = db.prepare(`INSERT INTO products (name, name_en, slug, description, description_en, price, category_id, stock, is_active, is_featured) VALUES (?,?,?,?,?,?,?,?,?,?)`);

ins_prod.run('Setas Pleurotus Frescas (500g)', 'Fresh Pleurotus Mushrooms (500g)', 'setas-pleurotus-frescas', 'Setas Pleurotus ostreatus frescas cultivadas orgánicamente. Textura firme y sabor delicado, perfectas para saltear, guisar o preparar cremas.', 'Organically grown fresh Pleurotus ostreatus mushrooms. Firm texture and delicate flavor, perfect for sautéing, stewing, or cream soups.', 85.00, catFresh, 50, 1, 1);
ins_prod.run('Shiitake Fresco Premium (300g)', 'Premium Fresh Shiitake (300g)', 'shiitake-fresco-premium', 'Shiitake de primera calidad cultivado en troncos de encino. Rico en umami y con propiedades medicinales reconocidas.', 'Premium quality shiitake grown on oak logs. Rich in umami with recognized medicinal properties.', 120.00, catFresh, 30, 1, 1);
ins_prod.run('Hongo Melena de León (250g)', 'Lion\'s Mane Mushroom (250g)', 'melena-de-leon', 'Hericium erinaceus fresco, conocido por sus beneficios cognitivos y su textura similar al marisco.', 'Fresh Hericium erinaceus, known for cognitive benefits and seafood-like texture.', 150.00, catFresh, 20, 1, 1);
ins_prod.run('Mix Hongos Deshidratados (100g)', 'Dried Mushroom Mix (100g)', 'mix-deshidratados', 'Mezcla de hongos deshidratados: shiitake, pleurotus y maitake. Ideal para sopas, risottos y salsas.', 'Dried mushroom mix: shiitake, pleurotus, and maitake. Ideal for soups, risottos, and sauces.', 95.00, catDried, 100, 1, 0);
ins_prod.run('Kit Cultivo Pleurotus Casero', 'Home Pleurotus Growing Kit', 'kit-pleurotus-casero', 'Kit completo para cultivar setas Pleurotus en casa. Incluye sustrato inoculado, guía de cultivo y spray humidificador.', 'Complete kit to grow Pleurotus mushrooms at home. Includes inoculated substrate, growing guide, and humidity spray.', 350.00, catKits, 40, 1, 1);
ins_prod.run('Extracto de Reishi (60 cápsulas)', 'Reishi Extract (60 capsules)', 'extracto-reishi', 'Cápsulas de extracto puro de Ganoderma lucidum. Refuerza el sistema inmunológico y reduce el estrés.', 'Pure Ganoderma lucidum extract capsules. Boosts immune system and reduces stress.', 280.00, catSupp, 60, 1, 0);

// --- Research Projects ---
db.prepare(`INSERT INTO research_projects (title, title_en, slug, description, description_en, start_date, is_active) VALUES (?,?,?,?,?,?,?)`).run(
    'Optimización de Sustratos para Pleurotus', 'Substrate Optimization for Pleurotus', 'optimizacion-sustratos',
    'Investigación sobre sustratos alternativos agroindustriales para el cultivo de Pleurotus ostreatus, evaluando rendimiento biológico y eficiencia de bioconversión.',
    'Research on alternative agroindustrial substrates for Pleurotus ostreatus cultivation, evaluating biological yield and bioconversion efficiency.',
    '2023-01-15', 1
);
db.prepare(`INSERT INTO research_projects (title, title_en, slug, description, description_en, start_date, is_active) VALUES (?,?,?,?,?,?,?)`).run(
    'Propiedades Medicinales del Reishi Mexicano', 'Medicinal Properties of Mexican Reishi', 'reishi-mexicano',
    'Estudio de las propiedades inmunomoduladoras y antioxidantes de cepas nativas de Ganoderma lucidum recolectadas en bosques mexicanos.',
    'Study of immunomodulatory and antioxidant properties of native Ganoderma lucidum strains collected from Mexican forests.',
    '2023-06-01', 1
);

const proj1Id = db.prepare("SELECT id FROM research_projects WHERE slug='optimizacion-sustratos'").get().id;
const proj2Id = db.prepare("SELECT id FROM research_projects WHERE slug='reishi-mexicano'").get().id;

db.prepare(`INSERT INTO project_researchers (project_id, user_id) VALUES (?,?)`).run(proj1Id, researcher1Id);
db.prepare(`INSERT INTO project_researchers (project_id, user_id) VALUES (?,?)`).run(proj1Id, researcher2Id);
db.prepare(`INSERT INTO project_researchers (project_id, user_id) VALUES (?,?)`).run(proj2Id, researcher1Id);

// --- Studies ---
const ins_study = db.prepare(`INSERT INTO studies (title, title_en, slug, abstract, abstract_en, content, content_en, project_id, author_id, is_published, published_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)`);

ins_study.run(
    'Evaluación de bagazo de caña como sustrato para P. ostreatus',
    'Evaluation of sugarcane bagasse as substrate for P. ostreatus',
    'bagazo-cana-pleurotus',
    'Se evaluó el bagazo de caña de azúcar como sustrato alternativo para el cultivo de Pleurotus ostreatus, obteniendo una eficiencia biológica del 95% y reducción en costos de producción del 30%.',
    'Sugarcane bagasse was evaluated as an alternative substrate for Pleurotus ostreatus cultivation, achieving 95% biological efficiency and 30% production cost reduction.',
    'El presente estudio evaluó la viabilidad del bagazo de caña de azúcar como sustrato principal para el cultivo de Pleurotus ostreatus en condiciones controladas de la Microgranja Seshi.\n\nMateriales y Métodos:\nSe utilizaron cuatro formulaciones de sustrato con diferentes proporciones de bagazo de caña (50%, 70%, 85% y 100%), suplementadas con salvado de trigo y carbonato de calcio. La pasteurización se realizó por inmersión en agua caliente a 80°C durante 2 horas.\n\nResultados:\nLa formulación con 85% de bagazo mostró los mejores resultados, con una eficiencia biológica del 95.3% y una tasa de colonización completa en 18 días. Los cuerpos fructíferos presentaron características organolépticas superiores en color, textura y aroma.',
    'This study evaluated the viability of sugarcane bagasse as the main substrate for Pleurotus ostreatus cultivation under controlled conditions at Seshi Microfarm.\n\nMaterials and Methods:\nFour substrate formulations with different proportions of sugarcane bagasse (50%, 70%, 85%, and 100%) were used, supplemented with wheat bran and calcium carbonate. Pasteurization was carried out by hot water immersion at 80°C for 2 hours.\n\nResults:\nThe formulation with 85% bagasse showed the best results, with a biological efficiency of 95.3% and a complete colonization rate in 18 days.',
    proj1Id, researcher1Id, 1, '2024-03-15'
);

ins_study.run(
    'Actividad antioxidante de extractos de Ganoderma nativo',
    'Antioxidant activity of native Ganoderma extracts',
    'antioxidante-ganoderma',
    'Se determinó la actividad antioxidante de extractos acuosos y etanólicos de Ganoderma lucidum recolectado en bosques de Oaxaca, mostrando potencial significativo como nutracéutico.',
    'Antioxidant activity of aqueous and ethanolic extracts from Ganoderma lucidum collected in Oaxaca forests was determined, showing significant nutraceutical potential.',
    'Las cepas nativas de Ganoderma lucidum recolectadas en los bosques templados de la Sierra Norte de Oaxaca fueron cultivadas en sustratos de aserrín de encino suplementados.\n\nSe prepararon extractos acuosos (decocción 100°C, 2h) y etanólicos (maceración 70% etanol, 72h). La actividad antioxidante se determinó mediante ensayos DPPH, ABTS y FRAP.\n\nLos resultados mostraron que los extractos etanólicos presentaron una capacidad antioxidante significativamente mayor (IC50 = 23.5 μg/mL) comparados con los acuosos (IC50 = 45.2 μg/mL).',
    'Native Ganoderma lucidum strains collected from temperate forests in Sierra Norte de Oaxaca were cultivated on supplemented oak sawdust substrates.\n\nAqueous extracts (decoction 100°C, 2h) and ethanolic extracts (70% ethanol maceration, 72h) were prepared. Antioxidant activity was determined using DPPH, ABTS, and FRAP assays.\n\nResults showed that ethanolic extracts exhibited significantly higher antioxidant capacity (IC50 = 23.5 μg/mL) compared to aqueous extracts (IC50 = 45.2 μg/mL).',
    proj2Id, researcher1Id, 1, '2024-06-20'
);

ins_study.run(
    'Comparativa de métodos de pasteurización para sustratos',
    'Comparison of substrate pasteurization methods',
    'comparativa-pasteurizacion',
    'Análisis comparativo de tres métodos de pasteurización (agua caliente, vapor y cal) para sustratos de cultivo de Pleurotus, evaluando contaminación y rendimiento.',
    'Comparative analysis of three pasteurization methods (hot water, steam, and lime) for Pleurotus cultivation substrates, evaluating contamination and yield.',
    'Se compararon tres métodos de pasteurización comúnmente utilizados en la producción de hongos comestibles a escala semi-industrial.\n\nMétodo 1: Inmersión en agua caliente a 80°C por 2 horas.\nMétodo 2: Pasteurización con vapor a 65°C por 12 horas.\nMétodo 3: Tratamiento alcalino con cal (pH 12) por 24 horas.\n\nConclusion: La pasteurización con vapor mostró la menor tasa de contaminación (2%) y el mejor rendimiento en eficiencia biológica (98.7%).',
    'Three commonly used pasteurization methods in semi-industrial edible mushroom production were compared.\n\nMethod 1: Hot water immersion at 80°C for 2 hours.\nMethod 2: Steam pasteurization at 65°C for 12 hours.\nMethod 3: Alkaline treatment with lime (pH 12) for 24 hours.\n\nConclusion: Steam pasteurization showed the lowest contamination rate (2%) and the best biological efficiency yield (98.7%).',
    proj1Id, researcher2Id, 1, '2024-09-10'
);

// --- Cultivation Methods ---
db.prepare(`INSERT INTO cultivation_methods (name, name_en, slug, description, description_en) VALUES (?,?,?,?,?)`).run('Cultivo en Bolsas', 'Bag Cultivation', 'cultivo-bolsas', 'Método de cultivo utilizando bolsas de polipropileno con sustrato.', 'Cultivation method using polypropylene bags with substrate.');
db.prepare(`INSERT INTO cultivation_methods (name, name_en, slug, description, description_en) VALUES (?,?,?,?,?)`).run('Cultivo en Troncos', 'Log Cultivation', 'cultivo-troncos', 'Método tradicional de cultivo en troncos de madera.', 'Traditional cultivation method on wood logs.');
db.prepare(`INSERT INTO cultivation_methods (name, name_en, slug, description, description_en) VALUES (?,?,?,?,?)`).run('Cultivo en Estantería', 'Shelf Cultivation', 'cultivo-estanteria', 'Sistema de cultivo vertical en estanterías.', 'Vertical shelf cultivation system.');

const method1Id = db.prepare("SELECT id FROM cultivation_methods WHERE slug='cultivo-bolsas'").get().id;
const method2Id = db.prepare("SELECT id FROM cultivation_methods WHERE slug='cultivo-troncos'").get().id;
const method3Id = db.prepare("SELECT id FROM cultivation_methods WHERE slug='cultivo-estanteria'").get().id;

// --- Guides ---
const ins_guide = db.prepare(`INSERT INTO guides (title, title_en, slug, summary, summary_en, content, content_en, method_id, difficulty, author_id, is_published) VALUES (?,?,?,?,?,?,?,?,?,?,?)`);

ins_guide.run(
    'Guía Completa: Cultivo de Pleurotus en Bolsas',
    'Complete Guide: Pleurotus Bag Cultivation',
    'cultivo-pleurotus-bolsas',
    'Aprende paso a paso cómo cultivar setas Pleurotus ostreatus en bolsas de sustrato, desde la preparación hasta la cosecha.',
    'Learn step by step how to grow Pleurotus ostreatus mushrooms in substrate bags, from preparation to harvest.',
    '1. Preparación del Sustrato\nMezcla 85% de paja de trigo picada con 10% salvado de trigo y 5% de cal agrícola. Hidrata hasta obtener 65-70% de humedad.\n\n2. Pasteurización\nSumerge el sustrato en agua caliente a 80°C por 2 horas. Escurre y enfría a 25°C.\n\n3. Inoculación\nEn una zona limpia, mezcla el sustrato con 5-7% de grano colonizado (semilla). Empaca en bolsas de polipropileno de 5 kg.\n\n4. Incubación\nColoca las bolsas en un cuarto oscuro a 22-25°C. La colonización completa tomará 15-20 días.\n\n5. Fructificación\nRealiza cortes en las bolsas y muévelas a un espacio con luz indirecta, 15-18°C, 85-90% humedad relativa. Los primordios aparecerán en 5-7 días.\n\n6. Cosecha\nCosecha cuando los sombreros estén planos, antes de que liberen esporas. Gira y arranca la racima completa.',
    '1. Substrate Preparation\nMix 85% chopped wheat straw with 10% wheat bran and 5% agricultural lime. Hydrate to 65-70% moisture.\n\n2. Pasteurization\nSubmerge substrate in hot water at 80°C for 2 hours. Drain and cool to 25°C.\n\n3. Inoculation\nIn a clean area, mix substrate with 5-7% colonized grain (spawn). Pack in 5 kg polypropylene bags.\n\n4. Incubation\nPlace bags in a dark room at 22-25°C. Full colonization takes 15-20 days.\n\n5. Fruiting\nMake cuts in bags and move to indirect light, 15-18°C, 85-90% RH. Primordia appear in 5-7 days.\n\n6. Harvest\nHarvest when caps are flat, before spore release. Twist and pull entire cluster.',
    method1Id, 'beginner', researcher1Id, 1
);

ins_guide.run(
    'Cultivo de Shiitake en Troncos de Encino',
    'Shiitake Cultivation on Oak Logs',
    'shiitake-troncos-encino',
    'Método tradicional para cultivar shiitake de alta calidad utilizando troncos de encino inoculados con tacos de semilla.',
    'Traditional method for growing high-quality shiitake using oak logs inoculated with spawn plugs.',
    'El cultivo en troncos es el método más antiguo y produce shiitake de calidad superior.\n\nSelección de Troncos:\nUtiliza troncos de encino de 10-15 cm de diámetro y 1 metro de largo, cortados durante el reposo vegetativo (invierno). Deja secar 2-3 semanas.\n\nInoculación:\nPerfora agujeros de 8mm cada 15 cm en patrón diamante. Inserta tacos de semilla y sella con cera de abejas.\n\nIncubación:\nApila los troncos en sombra con buena ventilación. Mantén húmedos regando cada semana. La colonización toma 6-12 meses.\n\nFructificación:\nSumerge los troncos en agua fría 24 horas para inducir la fructificación. Los hongos aparecen en 7-10 días.',
    'Log cultivation is the oldest method and produces superior quality shiitake.\n\nLog Selection:\nUse oak logs 10-15 cm diameter and 1 meter long, cut during dormancy (winter). Air dry 2-3 weeks.\n\nInoculation:\nDrill 8mm holes every 15 cm in diamond pattern. Insert spawn plugs and seal with beeswax.\n\nIncubation:\nStack logs in shade with good ventilation. Keep moist by watering weekly. Colonization takes 6-12 months.\n\nFruiting:\nSoak logs in cold water for 24 hours to induce fruiting. Mushrooms appear in 7-10 days.',
    method2Id, 'intermediate', researcher2Id, 1
);

ins_guide.run(
    'Sistema de Producción en Estantería Industrial',
    'Industrial Shelf Production System',
    'produccion-estanteria-industrial',
    'Diseño e implementación de un sistema de producción de hongos en estantería para escala semi-industrial con control ambiental automatizado.',
    'Design and implementation of a shelf mushroom production system for semi-industrial scale with automated environmental control.',
    'El sistema de estantería permite maximizar el uso del espacio y controlar las condiciones ambientales con precisión.\n\nDiseño del Cuarto:\nDimensiones mínimas: 4x6 metros. Estanterías de acero inoxidable con 5 niveles, 40 cm entre niveles. Capacidad: 200 bolsas por cuarto.\n\nControl Ambiental:\n- Temperatura: Sistema HVAC con control PID (±0.5°C)\n- Humedad: Nebulizadores ultrasónicos con sensor capacitivo (±2% HR)\n- CO2: Extractor con control por sensor NDIR, mantener <800 ppm en fructificación\n- Iluminación: LED 6500K, 500 lux, 12h/12h\n\nAutomatización:\nControlador Arduino/PLC con sensores conectados. Registro de datos cada 5 minutos. Alertas por SMS si los parámetros salen de rango.',
    'The shelf system maximizes space usage and allows precise environmental control.\n\nRoom Design:\nMinimum dimensions: 4x6 meters. Stainless steel shelving with 5 levels, 40 cm between levels. Capacity: 200 bags per room.\n\nEnvironmental Control:\n- Temperature: HVAC system with PID control (±0.5°C)\n- Humidity: Ultrasonic foggers with capacitive sensor (±2% RH)\n- CO2: Extractor with NDIR sensor control, maintain <800 ppm during fruiting\n- Lighting: 6500K LED, 500 lux, 12h/12h\n\nAutomation:\nArduino/PLC controller with connected sensors. Data logging every 5 minutes. SMS alerts if parameters go out of range.',
    method3Id, 'advanced', researcher1Id, 1
);

// --- Blog Categories ---
db.prepare(`INSERT INTO article_categories (name, name_en, slug) VALUES (?,?,?)`).run('Noticias', 'News', 'noticias');
db.prepare(`INSERT INTO article_categories (name, name_en, slug) VALUES (?,?,?)`).run('Recetas', 'Recipes', 'recetas');
db.prepare(`INSERT INTO article_categories (name, name_en, slug) VALUES (?,?,?)`).run('Salud', 'Health', 'salud');
db.prepare(`INSERT INTO article_categories (name, name_en, slug) VALUES (?,?,?)`).run('Sostenibilidad', 'Sustainability', 'sostenibilidad');

const catNews = db.prepare("SELECT id FROM article_categories WHERE slug='noticias'").get().id;
const catRecipes = db.prepare("SELECT id FROM article_categories WHERE slug='recetas'").get().id;
const catHealth = db.prepare("SELECT id FROM article_categories WHERE slug='salud'").get().id;

// --- Tags ---
db.prepare(`INSERT INTO tags (name, name_en, slug) VALUES (?,?,?)`).run('Pleurotus', 'Pleurotus', 'pleurotus');
db.prepare(`INSERT INTO tags (name, name_en, slug) VALUES (?,?,?)`).run('Shiitake', 'Shiitake', 'shiitake');
db.prepare(`INSERT INTO tags (name, name_en, slug) VALUES (?,?,?)`).run('Reishi', 'Reishi', 'reishi');
db.prepare(`INSERT INTO tags (name, name_en, slug) VALUES (?,?,?)`).run('Nutrición', 'Nutrition', 'nutricion');
db.prepare(`INSERT INTO tags (name, name_en, slug) VALUES (?,?,?)`).run('Recetas', 'Recipes', 'recetas-tag');
db.prepare(`INSERT INTO tags (name, name_en, slug) VALUES (?,?,?)`).run('Cultivo Casero', 'Home Growing', 'cultivo-casero');

const tagPleurotus = db.prepare("SELECT id FROM tags WHERE slug='pleurotus'").get().id;
const tagNutrition = db.prepare("SELECT id FROM tags WHERE slug='nutricion'").get().id;
const tagRecipes = db.prepare("SELECT id FROM tags WHERE slug='recetas-tag'").get().id;
const tagReishi = db.prepare("SELECT id FROM tags WHERE slug='reishi'").get().id;
const tagHomeGrow = db.prepare("SELECT id FROM tags WHERE slug='cultivo-casero'").get().id;

// --- Articles ---
const ins_art = db.prepare(`INSERT INTO articles (title, title_en, slug, excerpt, excerpt_en, content, content_en, category_id, author_id, is_published, published_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)`);

ins_art.run(
    '5 Beneficios del Pleurotus para tu Salud',
    '5 Health Benefits of Pleurotus Mushrooms',
    '5-beneficios-pleurotus',
    'Descubre los principales beneficios nutricionales y medicinales de las setas Pleurotus ostreatus, uno de los hongos más versátiles.',
    'Discover the main nutritional and medicinal benefits of Pleurotus ostreatus mushrooms, one of the most versatile fungi.',
    'Las setas Pleurotus ostreatus son mucho más que un ingrediente delicioso. Son un superalimento con propiedades comprobadas:\n\n1. Alto contenido proteico: Contienen hasta 30% de proteína en base seca, con aminoácidos esenciales.\n\n2. Reducen el colesterol: Los beta-glucanos presentes disminuyen el colesterol LDL hasta un 20%.\n\n3. Efecto antioxidante: Rico en ergotioneína, un antioxidante único que protege las células.\n\n4. Fortalecen el sistema inmune: Estimulan la producción de células NK y macrófagos.\n\n5. Bajo en calorías: Solo 33 kcal por 100g, ideal para dietas de control de peso.',
    'Pleurotus ostreatus mushrooms are much more than a delicious ingredient. They are a superfood with proven properties:\n\n1. High protein content: Up to 30% protein on dry basis, with essential amino acids.\n\n2. Cholesterol reduction: Beta-glucans present reduce LDL cholesterol by up to 20%.\n\n3. Antioxidant effect: Rich in ergothioneine, a unique antioxidant that protects cells.\n\n4. Immune system boost: Stimulate NK cell and macrophage production.\n\n5. Low calories: Only 33 kcal per 100g, ideal for weight control diets.',
    catHealth, researcher1Id, 1, '2024-07-10'
);

ins_art.run(
    'Risotto de Hongos Shiitake y Pleurotus',
    'Shiitake and Pleurotus Mushroom Risotto',
    'risotto-hongos',
    'Una receta gourmet fácil de preparar con hongos frescos de la Microgranja Seshi. Sabor umami incomparable.',
    'An easy gourmet recipe with fresh mushrooms from Seshi Microfarm. Incomparable umami flavor.',
    'Ingredientes (4 porciones):\n- 300g arroz arborio\n- 200g setas Pleurotus frescas, cortadas\n- 150g shiitake fresco, laminado\n- 1 cebolla picada\n- 2 dientes de ajo\n- 150 ml vino blanco\n- 1L caldo de verduras caliente\n- 50g parmesano rallado\n- Aceite de oliva, sal y pimienta\n\nPreparación:\n1. Saltea los hongos en aceite de oliva a fuego alto 5 minutos. Reserva.\n2. En la misma olla, sofríe la cebolla y ajo 3 minutos.\n3. Agrega el arroz y tuesta 2 minutos.\n4. Añade el vino y cocina hasta que evapore.\n5. Agrega el caldo caliente un cucharón a la vez, revolviendo constantemente.\n6. Cuando el arroz esté al dente (18-20 min), incorpora los hongos y el parmesano.\n7. Sirve inmediatamente con pimienta negra recién molida.',
    'Ingredients (4 servings):\n- 300g arborio rice\n- 200g fresh Pleurotus mushrooms, chopped\n- 150g fresh shiitake, sliced\n- 1 chopped onion\n- 2 garlic cloves\n- 150 ml white wine\n- 1L hot vegetable broth\n- 50g grated Parmesan\n- Olive oil, salt and pepper\n\nPreparation:\n1. Sauté mushrooms in olive oil over high heat 5 minutes. Set aside.\n2. In same pot, sauté onion and garlic 3 minutes.\n3. Add rice and toast 2 minutes.\n4. Add wine and cook until evaporated.\n5. Add hot broth one ladle at a time, stirring constantly.\n6. When rice is al dente (18-20 min), add mushrooms and Parmesan.\n7. Serve immediately with freshly ground black pepper.',
    catRecipes, adminId, 1, '2024-08-05'
);

ins_art.run(
    'Microgranja Seshi Obtiene Certificación Orgánica',
    'Seshi Microfarm Obtains Organic Certification',
    'certificacion-organica',
    'Nos enorgullece anunciar que la Microgranja Seshi ha obtenido la certificación orgánica nacional, avalando nuestras prácticas de cultivo sustentable.',
    'We are proud to announce that Seshi Microfarm has obtained national organic certification, endorsing our sustainable cultivation practices.',
    'Después de un riguroso proceso de evaluación que duró 18 meses, la Microgranja Seshi ha recibido la certificación orgánica otorgada por el Servicio Nacional de Sanidad, Inocuidad y Calidad Agroalimentaria (SENASICA).\n\nEsta certificación avala que todos nuestros procesos de cultivo cumplen con los estándares más exigentes:\n\n- Sustratos 100% orgánicos\n- Sin uso de pesticidas ni fungicidas sintéticos\n- Control biológico de plagas\n- Gestión responsable del agua\n- Trazabilidad completa del producto\n\nEste logro representa nuestro compromiso con la producción sustentable y la salud de nuestros consumidores.',
    'After a rigorous 18-month evaluation process, Seshi Microfarm has received organic certification from SENASICA.\n\nThis certification endorses that all our cultivation processes meet the most demanding standards:\n\n- 100% organic substrates\n- No synthetic pesticides or fungicides\n- Biological pest control\n- Responsible water management\n- Complete product traceability\n\nThis achievement represents our commitment to sustainable production and consumer health.',
    catNews, adminId, 1, '2024-10-01'
);

// --- Article Tags ---
const art1Id = db.prepare("SELECT id FROM articles WHERE slug='5-beneficios-pleurotus'").get().id;
const art2Id = db.prepare("SELECT id FROM articles WHERE slug='risotto-hongos'").get().id;
const art3Id = db.prepare("SELECT id FROM articles WHERE slug='certificacion-organica'").get().id;

db.prepare(`INSERT INTO article_tags (article_id, tag_id) VALUES (?,?)`).run(art1Id, tagPleurotus);
db.prepare(`INSERT INTO article_tags (article_id, tag_id) VALUES (?,?)`).run(art1Id, tagNutrition);
db.prepare(`INSERT INTO article_tags (article_id, tag_id) VALUES (?,?)`).run(art2Id, tagPleurotus);
db.prepare(`INSERT INTO article_tags (article_id, tag_id) VALUES (?,?)`).run(art2Id, tagRecipes);
db.prepare(`INSERT INTO article_tags (article_id, tag_id) VALUES (?,?)`).run(art3Id, tagPleurotus);

console.log('✅ Seed data inserted successfully!');
console.log('   Users: admin/admin1234, dra.martinez/researcher1, dr.lopez/researcher1, cliente1/client1234');
console.log('   Products: 6');
console.log('   Research Projects: 2, Studies: 3');
console.log('   Cultivation Methods: 3, Guides: 3');
console.log('   Articles: 3, Categories: 4, Tags: 6');
}

initDb().then(seed).catch(e => { console.error(e); process.exit(1); });
