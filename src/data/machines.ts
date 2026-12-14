export type Machine = {
  slug: string; name: string; subtitle: string; category: "Wall-mounted" | "Freestanding" | "Outdoor" | "Accessories";
  description: string; features: string[]; specs: [string, string][]; sourceHandle: string;
};

export const machines: Machine[] = [
  {
    slug: "mini-wall", name: "Mini Wall", subtitle: "Compact Vape Vending Machine", category: "Wall-mounted",
    description: "A compact touchscreen vending machine with eight dispensing aisles and a shallow wall-mounted cabinet. A practical starting point when floor space is limited.",
    features: ["21.5-inch touchscreen", "Eight dispensing aisles", "Slide-out stocking trays", "Optional ID scanner"],
    specs: [["Display", '21.5-inch touchscreen'], ["Aisles", "8"], ["Dimensions (W × H × D)", '21.6 × 33.3 × 8.7 in'], ["Weight", "66 lb"], ["Card reader", "Nayax VPOS Touch"], ["Mounting", "Wall-mounted"]],
    sourceHandle: "mini-wall",
  },
  {
    slug: "slim-wall", name: "Slim Wall", subtitle: "Wall-Mounted Vape Vending Machine", category: "Wall-mounted",
    description: "A slim cabinet with a large touchscreen and ten individually driven dispensing aisles. Choose wall mounting or a compatible pedestal stand for a freestanding installation.",
    features: ["32-inch touchscreen", "Ten dispensing aisles", "Five slide-out trays", "Wall or pedestal mounting"],
    specs: [["Display", "32-inch touchscreen"], ["Aisles", "10"], ["Dimensions (W × H × D)", "23.6 × 40.5 × 10.2 in"], ["Weight", "121 lb"], ["Card reader", "Nayax VPOS Touch"], ["Mounting", "Wall or optional pedestal"]],
    sourceHandle: "vtm-slim-wall-vape-machine",
  },
  {
    slug: "mega-wall", name: "Mega Wall 2.0", subtitle: "Wall-Mounted Vape Vending Machine", category: "Wall-mounted",
    description: "A deeper wall-mounted cabinet with fifteen dispensing aisles, LED lighting, and electronic access. Its wider trays accommodate a broader range of package sizes.",
    features: ["32-inch touchscreen", "Fifteen dispensing aisles", "Electronic access lock", "LED cabinet lighting"],
    specs: [["Display", "32-inch touchscreen"], ["Aisles", "15"], ["Dimensions (W × H × D)", "23.6 × 40.5 × 14 in"], ["Weight", "149 lb"], ["Card reader", "Nayax VPOS Touch"], ["Access", "Key and electronic lock"]],
    sourceHandle: "mega-wall-2-0-high-capacity-wall-mounted-vending-kiosk",
  },
  {
    slug: "slim-tower", name: "Slim Tower 2.0", subtitle: "Touchscreen Vape Vending Machine", category: "Freestanding",
    description: "A full-height freestanding machine with a 43-inch touchscreen and twenty-four aisles. The integrated wheeled base and large display give this model its distinctive tower format.",
    features: ["43-inch touchscreen", "Twenty-four dispensing aisles", "Integrated base with casters", "Optional ID scanner"],
    specs: [["Display", "43-inch touchscreen"], ["Aisles", "24"], ["Dimensions (W × H × D)", "33.5 × 72.8 × 23.2 in"], ["Weight", "294 lb"], ["Card reader", "Nayax VPOS Touch"], ["Mounting", "Freestanding"]],
    sourceHandle: "slim-tower-2",
  },
  {
    slug: "weather-wall", name: "WeatherWall", subtitle: "Outdoor Vending Machine", category: "Outdoor",
    description: "An outdoor-oriented cabinet with a weather-resistant finish, twelve aisles, and a 32-inch touchscreen. Confirm the intended installation environment and operating limits before ordering.",
    features: ["32-inch touchscreen", "Twelve dispensing aisles", "Weather-resistant cabinet", "Cellular card reader"],
    specs: [["Display", "32-inch touchscreen"], ["Aisles", "12"], ["Dimensions (W × H × D)", "24.4 × 49.2 × 16.9 in"], ["Weight", "198 lb"], ["Card reader", "Nayax Cellular (e-SIM)"], ["Operating range", "41°F to 104°F"]],
    sourceHandle: "weather-wall-outdoor-waterproof-vending-machine",
  },
  {
    slug: "pouch-stacker", name: "The Pouch Stacker", subtitle: "Pouch-Only Vending Machine", category: "Wall-mounted",
    description: "A wall-mounted machine designed around round pouch tins. A conveyor dispensing system replaces traditional coils, with seven selections and a large touchscreen interface.",
    features: ["32-inch touchscreen", "Conveyor dispensing system", "Seven selections", "Optional ID scanner"],
    specs: [["Display", "32-inch touchscreen"], ["Selections", "7"], ["Nominal capacity", "7 × 24 tins; package dependent"], ["Dispensing", "Conveyor belt"], ["Card reader", "Nayax VPOS Touch"], ["Mounting", "Wall-mounted"]],
    sourceHandle: "pouch-stacker",
  },
  {
    slug: "pedestal-stand", name: "Pedestal Stand", subtitle: "Wall-Mount Machine Stand", category: "Accessories",
    description: "Turn a compatible wall-mounted machine into a freestanding setup. The pedestal supports a cabinet above a broad wheeled base; fit and anchoring requirements depend on the selected model.",
    features: ["Freestanding conversion", "Wheeled base", "Cabinet mounting platform", "Model-specific fit check"],
    specs: [["Accessory type", "Machine pedestal"], ["Application", "Compatible wall-mounted cabinets"], ["Base", "Casters"], ["Fit", "Confirm against machine model"]],
    sourceHandle: "pedestal-stand",
  },
  {
    slug: "machine-wrap", name: "Custom Machine Wrap", subtitle: "Make Your Machine Your Own", category: "Accessories",
    description: "Give the exterior of your machine a distinctive finish with a fitted graphic wrap. Discuss your logo, artwork, cabinet model, and preferred coverage when requesting a configuration.",
    features: ["Custom exterior artwork", "Model-specific template", "Brand and logo placement", "Coverage options"],
    specs: [["Accessory type", "Exterior graphic wrap"], ["Artwork", "Custom design"], ["Fit", "Selected cabinet model"], ["Pictured", "Example manufacturer designs"]],
    sourceHandle: "customize-and-brand-your-vending-machine",
  },
  {
    slug: "tin-lifter", name: "Tin Lifter", subtitle: "Pouch Adapter for Coil Vending Machines", category: "Accessories",
    description: "A small insert that raises round tins inside a dispensing coil. It is designed to improve the way compatible tins sit within an existing coil assembly.",
    features: ["Drop-in coil insert", "Designed for round tins", "35 mm coil pairing", "Compact accessory"],
    specs: [["Accessory type", "Coil insert"], ["Recommended coil", "35 mm"], ["Application", "Round pouch tins"], ["Fit", "Confirm coil and package dimensions"]],
    sourceHandle: "smart-lifter-for-nicotine-pouches-coil-vending-machine-insert",
  },
  {
    slug: "id-scanner", name: "ID Scanner", subtitle: "Age Verification Add-On", category: "Accessories",
    description: "A modular barcode scanner for compatible vending machines. This optional hardware adds an ID-scanning interface to supported machine configurations.",
    features: ["Front-facing scanner", "Modular mounting", "Barcode reading", "Compatible machine integration"],
    specs: [["Accessory type", "ID barcode scanner"], ["Mounting", "Modular front panel"], ["Format", "PDF417 barcode"], ["Fit", "Confirm selected machine compatibility"]],
    sourceHandle: "id-scanner-vending",
  },
];

export const machineFAQs = [
  { q: "What does Rockstar Vending sell?", a: "Rockstar Vending sells vending machines and related equipment. The machines can be configured to dispense vape pods, nicotine pouches, and pod refills, depending on the model and package dimensions." },
  { q: "How do I order a vending machine?", a: "Choose a model, open its details, and select Enquire about this machine. Contact Rockstar Vending with the model, quantity, and delivery location to discuss your order and configuration." },
  { q: "Which machine fits my space?", a: "Compare the cabinet dimensions on each product page. Mini Wall is the most compact model in this collection; Slim Tower 2.0 is freestanding. Some wall-mounted models can also use a compatible pedestal." },
  { q: "Can one machine handle different package types?", a: "Coil-based models offer different coil sizes. Package dimensions, weight, and the selected dispensing configuration determine compatibility. The Pouch Stacker uses a conveyor system designed for tins." },
  { q: "Is an ID scanner available?", a: "An optional scanner is available for compatible models. Confirm the exact hardware and software configuration with your machine enquiry. An ID scanner alone does not establish that a particular installation is permitted." },
  { q: "Do the machines support card payments?", a: "The machines shown feature Nayax card-reader hardware. Payment activation, supported services, and any provider arrangements should be confirmed for your order." },
  { q: "Can I add my own branding?", a: "Custom exterior wraps are available for selected cabinet models. Include your preferred model and artwork requirements when you contact Rockstar Vending." },
  { q: "What should I confirm before ordering?", a: "Confirm the model, configuration, stock availability, delivery arrangements, installation requirements, and applicable warranty terms directly with Rockstar Vending before placing an order." },
  { q: "Are the contents shown in the photos included?", a: "The photos illustrate the equipment and example screen layouts. Confirm the exact hardware, accessories, and configuration included in your machine order." },
  { q: "Where can I get help with an existing machine?", a: "Use Customer support in the footer to report an existing machine or transaction issue. Include the machine identifier and location so the right equipment can be identified." },
];

export const coilSizes = [
  { size: 22, slots: ["14", "15", "18"] }, { size: 35, slots: ["9", "10", "12"] },
  { size: 45, slots: ["7", "8", "9"] }, { size: 50, slots: ["6", "7", "8"] },
  { size: 55, slots: ["5", "6", "7"] }, { size: 70, slots: ["—", "5", "6"] },
];
