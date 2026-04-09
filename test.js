const fetch = require("node-fetch");

async function runTests() {
    console.log("Running Jenkins automated tests...");

    const baseUrl = "http://localhost:4000";

    try {
    let res = await fetch(`${baseUrl}/`);
    if (!res.ok) throw new Error("Root endpoint failed");

    res = await fetch(`${baseUrl}/slots`);
    const slots = await res.json();
    if (!Array.isArray(slots)) throw new Error("/slots endpoint failed");

    console.log("✅ All parking API endpoints are working correctly.");
    process.exit(0);
    } catch (err) {
    console.error("❌ Test failed:", err.message);
    process.exit(1);
    }
}

runTests();