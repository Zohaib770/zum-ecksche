require('dotenv').config();
const nodemailer = require("nodemailer");

// Hostinger SMTP settings
const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: 465,
    secure: true,
    auth: {
        user: process.env.SENDER_MAIL,
        pass: process.env.SENDER_MAIL_PASS,
    },
});

// Function to send order confirmation
const sendOrderConfirmation = async (order, userEmail) => {
    try {
        await transporter.sendMail({
            from: `"Zum Eck'sche" <${process.env.SENDER_MAIL}>`,
            to: userEmail,
            subject: `Zum Ecksche Bestellbestätigung`,
            html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .logo { max-width: 150px; }
                    h1 { color: #d97706; font-size: 24px; }
                    h2 { color: #d97706; font-size: 20px; border-bottom: 2px solid #d97706; padding-bottom: 5px; }
                    .order-summary { background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0; }
                    .item { display: flex; justify-content: space-between; margin-bottom: 8px; }
                    .total { font-weight: bold; font-size: 18px; text-align: right; margin-top: 15px; }
                    .contact-info { margin-top: 30px; font-size: 14px; }
                    .footer { margin-top: 30px; font-size: 12px; text-align: center; color: #777; }
                    .section { margin-bottom: 20px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Zum Eck'sche Kaiserslautern</h1>
                    <p>Medicusstraße 26, 67655 Kaiserslautern</p>
                </div>

                <p>Vielen Dank für Ihre Bestellung! Hier sind die Details:</p>

                <div class="order-summary">
                    <h3>Bestellübersicht</h3>
                    ${order.cartItem.map(item => `
                    <div class="item">
                        <span>${item.quantity}x ${item.name}&nbsp;</span>
                        <span>${item.price} €</span>
                    </div>
                    ${item.options ? item.options.map(opt => `
                        <div style="margin-left: 20px; color: #666;">
                            • ${opt.name}: ${opt.values.map(v => v.value).join(', ')}
                        </div>
                    `).join('') : ''}
                    ${item.comment ? `<div style="margin-left: 20px; color: #666; font-style: italic;">Hinweis: ${item.comment}</div>` : ''}
                    `).join('')}
                    
                    <div class="total">
                        Gesamtbetrag: ${order.price} €
                    </div>
                </div>

                <div class="section">
                    <h3>Öffnungszeiten</h3>
                    <p>Dienstag: Ruhetag</p>
                    <p>Mo, Mi, Do: 17:00 - 23:00 Uhr</p>
                    <p>Fr, Sa: 16:30 - 23:00 Uhr</p>
                    <p>So & Feiertage: 16:30 - 23:00 Uhr</p>
                </div>

                <div class="footer">
                    <p>Zum Eck'sche Kaiserslautern • Medicusstraße 26 • 67655 Kaiserslautern</p>
                    <p>© ${new Date().getFullYear()} Alle Rechte vorbehalten</p>
                </div>
            </body>
            </html>
            `,
        });
        console.log("Email sent successfully!");
    } catch (error) {
        console.error("Email error:", error);
    }
};

module.exports = { sendOrderConfirmation };