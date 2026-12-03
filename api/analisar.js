export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).json({ error: { message: "Use POST" } });
    const host = ["generativelanguage", "googleapis", "com"].join(".");
    const url = "https://" + host + "/v1beta/models/gemini-flash-latest:generateContent";

    for (let tentativa = 1; tentativa <= 3; tentativa++) {
        try {
            const resp = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-goog-api-key": process.env.GEMINI_API_KEY
                },
                body: JSON.stringify(req.body)
            });
            const texto = await resp.text();
            if (resp.ok) {
                res.setHeader("Content-Type", "application/json");
                return res.status(200).send(texto);
            }
            if (resp.status !== 503 && resp.status !== 429) {
                return res.status(resp.status).json({ error: { message: "Google " + resp.status + ": " + texto.slice(0, 120) } });
            }
        } catch (e) {}
        await new Promise(r => setTimeout(r, 1200));
    }
    return res.status(503).json({ error: { message: "Servidor ocupado, clique no botão novamente." } });
}
