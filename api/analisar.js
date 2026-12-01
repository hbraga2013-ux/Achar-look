export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).json({ error: { message: "Use POST" } });
    try {
        const host = ["generativelanguage", "googleapis", "com"].join(".");
        const url = "https://" + host + "/v1beta/models/gemini-flash-latest:generateContent";
        const resp = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-goog-api-key": process.env.GEMINI_API_KEY
            },
            body: JSON.stringify(req.body)
        });
        const texto = await resp.text();
        if (!resp.ok) return res.status(resp.status).json({ error: { message: "Google " + resp.status + ": " + texto.slice(0, 120) } });
        res.setHeader("Content-Type", "application/json");
        return res.status(200).send(texto);
    } catch (e) {
        return res.status(500).json({ error: { message: e.message } });
    }
}
