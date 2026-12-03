export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).json({ error: { message: "Use POST" } });
    const host = ["generativelanguage", "googleapis", "com"].join(".");
    const modelos = ["gemini-flash-latest", "gemini-2.5-flash-lite", "gemini-2.5-flash"];

    for (const modelo of modelos) {
        try {
            const url = "https://" + host + "/v1beta/models/" + modelo + ":generateContent";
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
    }
    return res.status(503).json({ error: { message: "Servidores ocupados no momento, tente novamente em 5 segundos." } });
}
