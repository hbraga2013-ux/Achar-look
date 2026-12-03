export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).json({ error: { message: "Use POST" } });
    const host = ["generativelanguage", "googleapis", "com"].join(".");
    const modelos = ["gemini-2.5-flash", "gemini-flash-latest", "gemini-3-flash-preview", "gemini-2.5-pro"];
    let ultimoErro = "";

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
            ultimoErro = modelo + " (" + resp.status + "): " + texto.slice(0, 90);
        } catch (e) {
            ultimoErro = modelo + " erro: " + e.message;
        }
    }
    return res.status(503).json({ error: { message: ultimoErro } });
}
