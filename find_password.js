const mysql = require("mysql2/promise");

const possiblePasswords = [
    "",
    "root",
    "password",
    "admin",
    "1234",
    "123456",
    "agro2",
    "mysql",
    "welcome",
    "root123"
];

(async () => {
    console.log("🔍 Attempting to find correct MySQL password for user 'root'...");

    for (const pass of possiblePasswords) {
        try {
            const connection = await mysql.createConnection({
                host: "localhost",
                user: "root",
                password: pass
            });
            console.log(`\n✅ SUCCESS! The correct password is: "${pass}"`);
            await connection.end();
            process.exit(0);
        } catch (err) {
            process.stdout.write(`.`); // minimal output for failures
        }
    }

    console.log("\n\n❌ Could not find the password among common defaults.");
    process.exit(1);
})();
