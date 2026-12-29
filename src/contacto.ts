export const MAPS_URL = "https://maps.app.goo.gl/6bduruNiHUwTR8Ue6";

const WHATSAPP = "541138427614";

export const whatsappUrl = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
