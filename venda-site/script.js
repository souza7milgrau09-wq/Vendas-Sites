function comprar(preco) {
    const numeroWhatsApp = "5547997135174"; // Coloque seu número com DDD, ex: 5511999999999
    const mensagem = `Comprei e quero liberar meu acesso! Plano: R$${preco}`;

    // Link universal
    let link = "";

    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        // Dispositivo móvel → abre direto no app
        link = `whatsapp://send?phone=${numeroWhatsApp}&text=${encodeURIComponent(mensagem)}`;
    } else {
        // Desktop → abre WhatsApp Web
        link = `https://web.whatsapp.com/send?phone=${numeroWhatsApp}&text=${encodeURIComponent(mensagem)}`;
    }

    window.open(link, "_blank");
}
