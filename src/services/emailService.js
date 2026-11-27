// src/services/emailService.js
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false, // true para puerto 465, false para 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/**
 * Envía notificación al registrar o actualizar una solicitud
 */
const enviarNotificacionSolicitud = async ({ destinatario, asunto, solicitud, nombreEstablecimiento, esActualizacion = false }) => {
  // Si no hay credenciales configuradas en .env, simulamos en consola para no detener el flujo
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_USER === 'tu_correo@gmail.com') {
    console.log('\n--- [SIMULACIÓN DE CORREO ENVIADO] ---');
    console.log(`Para: ${destinatario}`);
    console.log(`Asunto: ${asunto}`);
    console.log(`Solicitud: ${solicitud.id} | Estado: ${solicitud.estado}`);
    console.log('--------------------------------------\n');
    return { enviado: true, simulado: true };
  }

  const tituloBanner = esActualizacion
    ? 'Actualización de Estado de Solicitud'
    : 'Confirmación de Registro de Solicitud';

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #003366; color: #ffffff; padding: 20px; text-align: center;">
        <h2 style="margin: 0;">SEM-DH | Gestión Distrital</h2>
        <p style="margin: 5px 0 0; color: #00A3E0; font-size: 14px;">${tituloBanner}</p>
      </div>
      <div style="padding: 25px; color: #222222; line-height: 1.6;">
        <p>Estimado usuario,</p>
        <p>${esActualizacion 
          ? 'Le informamos que el estado de su requerimiento de mantenimiento ha sido actualizado por el área de gestión:' 
          : 'Su solicitud de mantenimiento distrital ha sido registrada exitosamente en nuestro sistema con los siguientes detalles:'}</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; background-color: #f8f9fa;">
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold; width: 35%;">Código:</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${solicitud.id}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Establecimiento:</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${nombreEstablecimiento}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Tipo de Servicio:</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${solicitud.tipoServicio}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Descripción:</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${solicitud.descripcion}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Estado Actual:</td>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold; color: #003366;">${solicitud.estado.toUpperCase()}</td>
          </tr>
        </table>

        <p style="font-size: 13px; color: #666666;">Este es un mensaje automático generado por el Sistema Integral de Entregas y Solicitudes de Mantenimiento Distrital (SEM-DH).</p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"SEM-DH Notificaciones" <${process.env.EMAIL_USER}>`,
      to: destinatario,
      subject: asunto,
      html: htmlContent
    });
    return { enviado: true, simulado: false };
  } catch (error) {
    console.error('Error enviando correo:', error.message);
    return { enviado: false, error: error.message };
  }
};

module.exports = { enviarNotificacionSolicitud };