import nodemailer from "nodemailer";

// POST porque el formulario ENVÍA datos (a diferencia de GET,
// que es para pedir/leer información)
export async function POST(request) {
  try {
    const { nombre, contacto, mensaje } = await request.json();

    // Transporter: la configuración de CÓMO se va a mandar el mail.
    // Usamos Gmail con una "contraseña de aplicación" (no tu
    // contraseña normal — Google la genera aparte, por seguridad).
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // te lo mandás a vos mismo
      replyTo: contacto, // si contestás el mail, le responde a ÉL/ELLA
      subject: `Nuevo contacto de ${nombre}`,
      text: `Nombre: ${nombre}\nContacto: ${contacto}\n\nMensaje:\n${mensaje}`,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return Response.json({ ok: false }, { status: 500 });
  }
}