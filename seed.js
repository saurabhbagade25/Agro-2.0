const db = require("./db");
const bcrypt = require("bcrypt");

const seed = async () => {
    console.log("Starting Migration and Seeding...");

    const runQuery = (query, params = []) => {
        return new Promise((resolve, reject) => {
            db.query(query, params, (err, results) => {
                if (err) return reject(err);
                resolve(results);
            });
        });
    };

    try {
        // 1. Alter Schema if needed
        console.log("Checking Schema...");
        try {
            await runQuery("ALTER TABLE products ADD COLUMN image VARCHAR(255)");
            console.log("Added image column to products");
        } catch (e) {
            if (e.code !== 'ER_DUP_FIELDNAME') console.error("Schema Note:", e.message);
        }

        try {
            await runQuery("ALTER TABLE equipment ADD COLUMN image VARCHAR(255)");
            console.log("Added image column to equipment");
        } catch (e) {
            if (e.code !== 'ER_DUP_FIELDNAME') console.error("Schema Note:", e.message);
        }

        // 2. Clear existing relevant data to avoid duplicates with missing images
        await runQuery("DELETE FROM products");
        await runQuery("DELETE FROM equipment");
        await runQuery("DELETE FROM schemes");
        console.log("Cleared old data.");

        // 3. Insert Data
        // USERS
        const hash = await bcrypt.hash("123456", 10);
        await runQuery("INSERT IGNORE INTO users(name, mobile, password, role) VALUES ? ", [[
            ['Ramesh Farmer', '9876543210', hash, 'farmer'],
            ['Admin User', '9999999999', hash, 'admin']
        ]]);

        // PRODUCTS
        const products = [
            ['Hybrid Wheat Seeds (10kg)', 1200, 50, 'images/wheat_seeds.jpg'],
            ['Organic Fertilizer (50kg)', 850, 100, 'images/fertilizer.jpg'],
            ['Pesticide Sprayer Pump', 2500, 20, 'images/sprayer.jpg'],
            ['Solar Insect Trap', 1500, 30, 'images/insect_trap.jpg'],
            ['Drip Irrigation Kit (1 Acre)', 15000, 10, 'images/drip_irrigation.jpg'],
            ['Neem Oil Pesticide (1L)', 450, 80, 'images/neem_oil.jpg'],
            ['Vermicompost (10kg)', 300, 150, 'images/vermicompost.jpg'],
            ['Bio-Fungicide (500g)', 600, 40, 'images/bio_fungicide.jpg'],
            ['Vegetable Seed Kit (12 Varieties)', 550, 200, 'images/veg_seeds.jpg'],
            ['Mulching Sheet (400m)', 2200, 25, 'images/mulching_sheet.jpg'],
            ['Growth Promoter (1L)', 750, 60, 'images/growth_promoter.jpg'],
            ['Sticky Traps (Pack of 20)', 300, 100, 'images/sticky_traps.jpg'],
            ['Cotton Seeds (BG-II)', 1800, 60, 'images/cotton_seeds.jpg'],
            ['NPK 19:19:19 Fertilizer (1kg)', 120, 200, 'images/npk_fertilizer.jpg'],
            ['Garden Tool Set (5 Pc)', 450, 50, 'images/garden_tools.jpg'],
            ['Coco Peat Block (5kg)', 250, 120, 'images/coco_peat.jpg'],
            ['Water Soluble Calcium Nitrate', 80, 100, 'images/calcium_nitrate.jpg'],
            ['Tomato Seeds (Hybrid)', 450, 80, 'images/tomato_seeds.jpg'],
            ['Plant Protection Cover', 200, 60, 'images/plant_cover.jpg']
        ];
        await runQuery("INSERT INTO products(name, price, stock, image) VALUES ?", [products]);

        // EQUIPMENT
        const equipment = [
            ['John Deere 5310 Tractor', 850000, 'images/tractor.jpg'],
            ['Rotavator 6 Feet', 95000, 'images/rotavator.jpg'],
            ['Drone Sprayer 10L', 450000, 'images/drone_sprayer.jpg'],
            ['Power Tiller 12HP', 120000, 'images/power_tiller.jpg'],
            ['Laser Land Leveler', 350000, 'images/land_leveler.jpg'],
            ['Combine Harvester', 2200000, 'images/harvester.jpg'],
            ['Seed Drill Machine', 55000, 'images/seed_drill.jpg'],
            ['Paddy Thresher', 85000, 'images/thresher.jpg'],
            ['Cultivator 9 Tyres', 45000, 'images/cultivator.jpg'],
            ['Chaff Cutter Electric', 18000, 'images/chaff_cutter.jpg'],
            ['Solar Water Pump 5HP', 220000, 'images/solar_pump.jpg'],
            ['Brush Cutter', 12000, 'images/brush_cutter.jpg'],
            ['Mini Tractor 18HP', 250000, 'images/mini_tractor.jpg'],
            ['Potato Planter Automatic', 120000, 'images/potato_planter.jpg'],
            ['Sugarcane Harvester', 8500000, 'images/sugarcane_harvester.jpg'],
            ['Baler Machine', 450000, 'images/baler.jpg'],
            ['Reaper Binder', 180000, 'images/reaper_binder.jpg'],
            ['Post Hole Digger', 35000, 'images/post_hole_digger.jpg']
        ];
        await runQuery("INSERT INTO equipment(name, price, image) VALUES ?", [equipment]);

        // SCHEMES
        const schemes = [
            ['PM Kisan Samman Nidhi', 'Financial benefit of Rs. 6000/- per year to eligible farmer families.'],
            ['Pradhan Mantri Fasal Bima Yojana', 'Crop insurance scheme providing financial support in case of crop failure due to natural calamities.'],
            ['Kisan Credit Card (KCC)', 'Provides farmers with timely access to credit for cultivation and other needs.'],
            ['Soil Health Card Scheme', 'Toprovide information to farmers on nutrient status of their soil along with recommendation on appropriate dosage of nutrients to be applied.'],
            ['PM Krishi Sinchai Yojana', 'Promotes water conservation and efficient water management practices.'],
            ['Paramparagat Krishi Vikas Yojana', 'Promotes organic farming and improvement of soil health.'],
            ['National Livestock Mission', 'Sustainable development of livestock sector and creating employment.'],
            ['Agri-Clinics & Agri-Business Centres', 'Provides training for agricultural graduates to set up their own agri-ventures.']
        ];
        await runQuery("INSERT INTO schemes(name, description) VALUES ?", [schemes]);

        console.log("Seeding Completed Successfully!");
        process.exit(0);

    } catch (error) {
        console.error("Seeding Failed:", error);
        process.exit(1);
    }
};

seed();
