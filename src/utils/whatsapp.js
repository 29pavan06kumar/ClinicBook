
import clinic from "../config/clinic";

export function sendWhatsAppBooking(data) {
  const message = `
Hello ${clinic.name},

I would like to book an appointment.

Name: ${data.name}
Phone: ${data.phone}
Treatment: ${data.service}
Preferred Date: ${data.date}
Preferred Time: ${data.time}

Please confirm the availability.

Thank you!
  `;

  const url = `https://wa.me/${clinic.contact.whatsapp}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}
