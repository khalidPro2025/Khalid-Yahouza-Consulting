export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return Response.json(
          { success: false, message: "Méthode non autorisée." },
          { status: 405 }
        );
      }

      if (!request.headers.get("content-type")?.includes("application/json")) {
        return Response.json(
          { success: false, message: "Format de données invalide." },
          { status: 415 }
        );
      }

      if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
        return Response.json(
          { success: false, message: "Service temporairement indisponible." },
          { status: 503 }
        );
      }

      try {
        const data = await request.json();

        const name = String(data.name || "").trim();
        const company = String(data.company || "").trim();
        const email = String(data.email || "").trim();
        const phone = String(data.phone || "").trim();
        const service = String(data.service || "").trim();
        const message = String(data.message || "").trim();

        if (!name || !email || !service || !message) {
          return Response.json(
            { success: false, message: "Veuillez remplir les champs obligatoires." },
            { status: 400 }
          );
        }

        if (
          name.length > 120 ||
          company.length > 120 ||
          email.length > 254 ||
          phone.length > 40 ||
          service.length > 120 ||
          message.length > 3000
        ) {
          return Response.json(
            { success: false, message: "Certains champs sont trop longs." },
            { status: 400 }
          );
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          return Response.json(
            { success: false, message: "Adresse e-mail invalide." },
            { status: 400 }
          );
        }

        const text = [
          "🔔 NOUVELLE DEMANDE DE DEVIS",
          "",
          `👤 Nom : ${name}`,
          `🏢 Entreprise : ${company || "Non renseignée"}`,
          `📧 E-mail : ${email}`,
          `📞 Téléphone : ${phone || "Non renseigné"}`,
          `🛠 Service : ${service}`,
          "",
          "📝 MESSAGE :",
          message,
          "",
          `📅 Date : ${new Date().toLocaleString("fr-FR", { timeZone: "Africa/Dakar" })}`,
          "🌐 Site : KHALID YAHOUZA CONSULTING"
        ].join("\n");

        const telegramResponse = await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: env.TELEGRAM_CHAT_ID,
              text
            })
          }
        );

        const telegramResult = await telegramResponse.json();

        if (!telegramResponse.ok || !telegramResult.ok) {
          console.error("Échec de l'envoi Telegram :", telegramResult.description || "Erreur API");
          return Response.json(
            { success: false, message: "Impossible d'envoyer la demande. Réessayez plus tard." },
            { status: 502 }
          );
        }

        return Response.json({
          success: true,
          message: "Votre demande a bien été envoyée."
        });

      } catch (error) {
        console.error("Erreur API contact :", error);
        return Response.json(
          { success: false, message: "Une erreur est survenue." },
          { status: 500 }
        );
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { success: false, message: "Route API introuvable." },
        { status: 404 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
