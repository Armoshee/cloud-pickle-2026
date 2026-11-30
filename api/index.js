"use strict";

const handleRequest = require("../server");

module.exports = async function (req, res) {
    const incoming = new URL(req.url || "/", "https://vercel.invalid");
    const route = incoming.searchParams.get("route");
    if (!route || !route.startsWith("/api/")) {
        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        return res.end(JSON.stringify({ ok: false, error: "Invalid API route." }));
    }
    incoming.searchParams.delete("route");
    req.url = route + (incoming.search ? incoming.search : "");
    return handleRequest(req, res);
};

