window.MOCK_PRODUCTS = [
    { id: 1, name: 'Hybrid Wheat Seeds (10kg)', price: 1200, stock: 50, image: 'images/wheat_seeds.jpg', category: 'Seeds' },
    { id: 2, name: 'Organic Fertilizer (50kg)', price: 850, stock: 100, image: 'images/fertilizer.jpg', category: 'Fertilizers' },
    { id: 3, name: 'Pesticide Sprayer Pump', price: 2500, stock: 20, image: 'images/sprayer.jpg', category: 'Tools' },
    { id: 4, name: 'Solar Insect Trap', price: 1500, stock: 30, image: 'images/insect_trap.jpg', category: 'Tools' },
    { id: 5, name: 'Drip Irrigation Kit (1 Acre)', price: 15000, stock: 10, image: 'images/drip_irrigation.jpg', category: 'Tools' },
    { id: 6, name: 'Neem Oil Pesticide (1L)', price: 450, stock: 80, image: 'images/neem_oil.jpg', category: 'Pesticides' },
    { id: 7, name: 'Vermicompost (10kg)', price: 300, stock: 150, image: 'images/vermicompost.jpg', category: 'Fertilizers' },
    { id: 8, name: 'Bio-Fungicide (500g)', price: 600, stock: 40, image: 'images/bio_fungicide.jpg', category: 'Pesticides' },
    { id: 9, name: 'Vegetable Seed Kit (12 Varieties)', price: 550, stock: 200, image: 'images/veg_seeds.jpg', category: 'Seeds' },
    { id: 10, name: 'Mulching Sheet (400m)', price: 2200, stock: 25, image: 'images/drip_irrigation.jpg', category: 'Tools' },
    { id: 11, name: 'Growth Promoter (1L)', price: 750, stock: 60, image: 'images/fertilizer.jpg', category: 'Fertilizers' },
    { id: 12, name: 'Sticky Traps (Pack of 20)', price: 300, stock: 100, image: 'images/insect_trap.jpg', category: 'Tools' },
    { id: 13, name: 'Cotton Seeds (BG-II)', price: 1800, stock: 60, image: 'images/cotton_seeds.jpg', category: 'Seeds' },
    { id: 14, name: 'NPK 19:19:19 Fertilizer (1kg)', price: 120, stock: 200, image: 'images/fertilizer.jpg', category: 'Fertilizers' },
    { id: 15, name: 'Garden Tool Set (5 Pc)', price: 450, stock: 50, image: 'images/sprayer.jpg', category: 'Tools' },
    { id: 16, name: 'Coco Peat Block (5kg)', price: 250, stock: 120, image: 'images/vermicompost.jpg', category: 'Fertilizers' },
    { id: 17, name: 'Water Soluble Calcium Nitrate', price: 80, stock: 100, image: 'images/fertilizer.jpg', category: 'Fertilizers' },
    { id: 18, name: 'Tomato Seeds (Hybrid)', price: 450, stock: 80, image: 'images/tomato_seeds.jpg', category: 'Seeds' },
    { id: 19, name: 'Plant Protection Cover', price: 200, stock: 60, image: 'images/drip_irrigation.jpg', category: 'Tools' }
];

window.MOCK_EQUIPMENT = [
    { id: 101, name: 'John Deere 5310 Tractor', price: 850000, image: 'images/tractor.jpg', category: 'Tractors' },
    { id: 102, name: 'Rotavator 6 Feet', price: 95000, image: 'images/rotavator.jpg', category: 'Implements' },
    { id: 103, name: 'Drone Sprayer 10L', price: 450000, image: 'images/drone_sprayer.jpg', category: 'Modern Tech' },
    { id: 104, name: 'Power Tiller 12HP', price: 120000, image: 'images/rotavator.jpg', category: 'Implements' },
    { id: 105, name: 'Laser Land Leveler', price: 350000, image: 'images/rotavator.jpg', category: 'Modern Tech' },
    { id: 106, name: 'Combine Harvester', price: 2200000, image: 'images/harvester.jpg', category: 'Harvesters' },
    { id: 107, name: 'Seed Drill Machine', price: 55000, image: 'images/rotavator.jpg', category: 'Machinery' },
    { id: 108, name: 'Paddy Thresher', price: 85000, image: 'images/harvester.jpg', category: 'Harvesters' },
    { id: 109, name: 'Cultivator 9 Tyres', price: 45000, image: 'images/rotavator.jpg', category: 'Implements' },
    { id: 110, name: 'Chaff Cutter Electric', price: 18000, image: 'images/rotavator.jpg', category: 'Machinery' },
    { id: 111, name: 'Solar Water Pump 5HP', price: 220000, image: 'images/solar_pump.jpg', category: 'Modern Tech' },
    { id: 112, name: 'Brush Cutter', price: 12000, image: 'images/sprayer.jpg', category: 'Tools' },
    { id: 113, name: 'Mini Tractor 18HP', price: 250000, image: 'images/tractor.jpg', category: 'Tractors' },
    { id: 114, name: 'Potato Planter Automatic', price: 120000, image: 'images/rotavator.jpg', category: 'Machinery' },
    { id: 115, name: "Sugarcane Harvester", price: 8500000, image: "images/harvester.jpg", category: "Harvesters" },
    { id: 116, name: "Baler Machine", price: 450000, image: "images/harvester.jpg", category: "Machinery" },
    { id: 117, name: "Reaper Binder", price: 180000, image: "images/harvester.jpg", category: "Harvesters" },
    { id: 118, name: "Post Hole Digger", price: 35000, image: "images/rotavator.jpg", category: "Tools" }
];

window.MOCK_SCHEMES = [
    {
        id: 201,
        name: 'PM Kisan Samman Nidhi',
        description: 'Financial benefit of ₹6000/- per year to eligible landholding farmer families.',
        eligibility: [
            'All landholding farmer families having cultivable landholding in their names.',
            'Institutional landholders are excluded.'
        ],
        benefits: [
            'Income support of ₹6,000 per year in three equal installments of ₹2,000 each.',
            'Funds transferred directly to bank accounts via DBT.'
        ],
        link: 'https://pmkisan.gov.in/'
    },
    {
        id: 202,
        name: 'Pradhan Mantri Fasal Bima Yojana',
        description: 'Comprehensive crop insurance against non-preventable natural risks.',
        eligibility: [
            'Farmers including sharecroppers and tenant farmers growing notified crops in notified areas.',
            'Voluntary for all farmers.'
        ],
        benefits: [
            'Insurance coverage against yield losses due to natural calamities, pests & diseases.',
            'Low premium rates (2% Kharif, 1.5% Rabi, 5% Commercial/Horticultural crops).'
        ],
        link: 'https://pmfby.gov.in/'
    },
    {
        id: 203,
        name: 'Kisan Credit Card (KCC)',
        description: 'Timely credit support from the banking system for agricultural needs.',
        eligibility: [
            'All farmers, tenant farmers, oral lessees, and sharecroppers.',
            'SHGs or Joint Liability Groups of farmers.'
        ],
        benefits: [
            'Credit for cultivation, post-harvest expenses, and working capital.',
            'Interest subvention available for prompt repayment.',
            'ATM/Debit card for easy withdrawals.'
        ],
        link: 'https://www.myscheme.gov.in/schemes/kcc'
    },
    {
        id: 204,
        name: 'Soil Health Card Scheme',
        description: 'Nutrient status information of soil along with fertilizer recommendations.',
        eligibility: [
            'All farmers with land holdings are eligible.'
        ],
        benefits: [
            'Soil Health Card providing nutrient status (N, P, K, pH, etc.).',
            'Dosage recommendations for fertilizers/nutrients.',
            'Cost reduction and higher yields through balanced nutrient use.'
        ],
        link: 'https://soilhealth.dac.gov.in/'
    },
    {
        id: 205,
        name: 'PM Krishi Sinchai Yojana',
        description: 'Focuses on "Har Khet Ko Pani" and "Per Drop More Crop".',
        eligibility: [
            'Farmers with cultivable land.',
            'Priority to small and marginal farmers for micro-irrigation components.'
        ],
        benefits: [
            'Subsidy for installing drip and sprinkler irrigation systems.',
            'Up to 55% subsidy for small/marginal farmers, 45% for others.'
        ],
        link: 'https://pmksy.gov.in/'
    },
    {
        id: 206,
        name: 'Paramparagat Krishi Vikas Yojana',
        description: 'Promotes organic farming through cluster approach.',
        eligibility: [
            'Farmers willing to practice organic farming in clusters of 20 hectares (approx 50 acres).',
            'Small and marginal farmers are given preference.'
        ],
        benefits: [
            'Financial assistance of ₹50,000 per hectare/3 years.',
            'Funds for organic inputs, certification, labeling, and marketing.'
        ],
        link: 'https://pgsindia-ncof.gov.in/'
    },
    {
        id: 207,
        name: 'National Livestock Mission',
        description: 'Sustainable development of livestock sector and entrepreneurship.',
        eligibility: [
            'Farmers, individual entrepreneurs, NGOs, Cooperatives, FPOs, and Section 8 companies.'
        ],
        benefits: [
            'Capital subsidy up to 50% for poultry, sheep, goat, and pig breeding farms.',
            'Assistance for fodder and feed development.'
        ],
        link: 'https://nlm.udyamimitra.in/'
    },
    {
        id: 208,
        name: 'Agri-Clinics & Agri-Business Centres',
        description: 'Self-employment for agri-graduates to provide expert services.',
        eligibility: [
            'Graduates/Diploma holders in agriculture and allied subjects (18-60 years).'
        ],
        benefits: [
            '45 days free residential training.',
            'Credit-linked composite subsidy (36-44%) on projects up to ₹20 lakh.'
        ],
        link: 'https://acabcmis.gov.in/'
    },
    {
        id: 209,
        name: 'PM Kisan Maan Dhan Yojana',
        description: 'Old age pension scheme for Small and Marginal Farmers.',
        eligibility: [
            'Small and Marginal Farmers (SMF) with land up to 2 hectares.',
            'Age between 18 to 40 years.'
        ],
        benefits: [
            'Assured monthly pension of ₹3,000 after attaining 60 years of age.',
            'Matching contribution by the Government of India.'
        ],
        link: 'https://pmkmy.gov.in/'
    },
    {
        id: 210,
        name: 'PM KUSUM Scheme',
        description: 'Solar energy security for farmers and de-dieselization of farm sector.',
        eligibility: [
            'Farmers, groups of farmers, cooperatives, Panchayats, FPOs.',
            'Land within 5km of substation (for Component A).'
        ],
        benefits: [
            'Subsidy (30-60%) for standalone solar pumps.',
            'Additional income by selling surplus solar power to the grid.',
            'Energy security and reduced irrigation costs.'
        ],
        link: 'https://pmkusum.mnre.gov.in/'
    },
    {
        id: 211,
        name: 'Svamitva Yojana',
        description: 'Property ownership solutions for rural India using drone technology.',
        eligibility: [
            'Households in inhabited rural areas (Abadi land).',
            'Possession of property in the village.'
        ],
        benefits: [
            'Property Cards (Title deeds) providing legal ownership.',
            'Use property as a financial asset for loans.',
            'Reduction in property related disputes.'
        ],
        link: 'https://svamitva.nic.in/'
    },
    {
        id: 212,
        name: 'National Agriculture Market (e-NAM)',
        description: 'Online trading platform for agricultural commodities in India.',
        eligibility: [
            'Farmers, traders, buyers, and commission agents.',
            'Must be registered with a local APMC mandi integrated with e-NAM.'
        ],
        benefits: [
            'Pan-India market access for farmers.',
            'Transparent auction process and better price discovery.',
            'Direct online payment to bank accounts.'
        ],
        link: 'https://enam.gov.in/'
    },
    {
        id: 213,
        name: 'Rashtriya Krishi Vikas Yojana (RKVY)',
        description: 'Holistic development of agriculture and allied sectors.',
        eligibility: [
            'Farmers, agri-entrepreneurs, and startups.',
            'States formulate plans based on local needs.'
        ],
        benefits: [
            'Funding for infrastructure, assets, and production projects.',
            'Support for agri-business incubation (R-ABI) and startups (up to ₹25 lakh).'
        ],
        link: 'https://rkvy.nic.in/'
    }
];

window.MOCK_MARKET_DATA = [
    // WHEAT
    { crop: 'Wheat', mandi: 'Nagpur APMC', price: 2150, trend: 'up' },
    { crop: 'Wheat', mandi: 'Bhopal Mandi', price: 2100, trend: 'down' },
    { crop: 'Wheat', mandi: 'Indore Mandi', price: 2180, trend: 'stable' },
    { crop: 'Wheat', mandi: 'Amravati APMC', price: 2120, trend: 'up' },

    // RICE
    { crop: 'Rice (Basmati)', mandi: 'Gondia APMC', price: 2850, trend: 'stable' },
    { crop: 'Rice (Basmati)', mandi: 'Karnal Mandi', price: 3200, trend: 'up' },
    { crop: 'Rice (Basmati)', mandi: 'Raipur Mandi', price: 2750, trend: 'down' },

    // COTTON
    { crop: 'Cotton', mandi: 'Akola APMC', price: 6200, trend: 'down' },
    { crop: 'Cotton', mandi: 'Yavatmal APMC', price: 6150, trend: 'stable' },
    { crop: 'Cotton', mandi: 'Wardha APMC', price: 6250, trend: 'up' },

    // SOYBEAN
    { crop: 'Soybean', mandi: 'Amravati APMC', price: 4100, trend: 'up' },
    { crop: 'Soybean', mandi: 'Latur APMC', price: 4200, trend: 'up' },
    { crop: 'Soybean', mandi: 'Ujjain Mandi', price: 4050, trend: 'stable' },

    // ONION
    { crop: 'Onion', mandi: 'Nashik APMC', price: 1250, trend: 'down' },
    { crop: 'Onion', mandi: 'Lasalgaon Mandi', price: 1300, trend: 'down' },
    { crop: 'Onion', mandi: 'Pune APMC', price: 1400, trend: 'up' },

    // TUR DAL
    { crop: 'Tur Dal', mandi: 'Latur APMC', price: 7100, trend: 'up' },
    { crop: 'Tur Dal', mandi: 'Gulbarga Mandi', price: 7000, trend: 'stable' },

    // MAIZE
    { crop: 'Maize', mandi: 'Pune APMC', price: 1500, trend: 'stable' },
    { crop: 'Maize', mandi: 'Chhindwara Mandi', price: 1450, trend: 'up' },

    // VEGETABLES
    { crop: 'Potato', mandi: 'Nagpur APMC', price: 900, trend: 'up' },
    { crop: 'Potato', mandi: 'Agra Mandi', price: 850, trend: 'down' },
    { crop: 'Tomato', mandi: 'Nashik APMC', price: 800, trend: 'down' },
    { crop: 'Tomato', mandi: 'Kolar Mandi', price: 1100, trend: 'up' }
];
