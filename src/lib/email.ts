import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = process.env.FROM_EMAIL || 'Secret Santa <noreply@yourdomain.com>';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

interface SendInviteParams {
  to: string;
  participantName: string;
  eventName: string;
  magicToken: string;
  locale: 'fr' | 'en';
}

/**
 * Envoie un email d'invitation à un participant
 */
export async function sendInviteEmail({
  to,
  participantName,
  eventName,
  magicToken,
  locale,
}: SendInviteParams) {
  const magicLink = `${APP_URL}/join/${magicToken}`;

  const subjects = {
    fr: `🎅 Vous êtes invité(e) au Secret Santa "${eventName}" !`,
    en: `🎅 You're invited to Secret Santa "${eventName}"!`,
  };

  const html = locale === 'fr' 
    ? getFrenchInviteHtml(participantName, eventName, magicLink)
    : getEnglishInviteHtml(participantName, eventName, magicLink);

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: subjects[locale],
      html,
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send invite email:', error);
    return { success: false, error };
  }
}

interface SendDrawNotificationParams {
  to: string;
  participantName: string;
  assignedToName: string;
  eventName: string;
  magicToken: string;
  locale: 'fr' | 'en';
}

/**
 * Envoie un email de notification après le tirage
 */
export async function sendDrawNotificationEmail({
  to,
  participantName,
  assignedToName,
  eventName,
  magicToken,
  locale,
}: SendDrawNotificationParams) {
  const magicLink = `${APP_URL}/join/${magicToken}`;

  const subjects = {
    fr: `🎁 Le tirage Secret Santa "${eventName}" est fait !`,
    en: `🎁 Secret Santa "${eventName}" draw is done!`,
  };

  const html = locale === 'fr'
    ? getFrenchDrawNotificationHtml(participantName, assignedToName, eventName, magicLink)
    : getEnglishDrawNotificationHtml(participantName, assignedToName, eventName, magicLink);

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: subjects[locale],
      html,
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send draw notification email:', error);
    return { success: false, error };
  }
}

interface SendMagicLinkParams {
  to: string;
  participantName: string;
  magicToken: string;
  locale: 'fr' | 'en';
}

/**
 * Envoie un email avec le magic link pour se connecter
 */
export async function sendMagicLinkEmail({
  to,
  participantName,
  magicToken,
  locale,
}: SendMagicLinkParams) {
  const magicLink = `${APP_URL}/join/${magicToken}`;

  const subjects = {
    fr: `🎅 Votre lien d'accès Secret Santa`,
    en: `🎅 Your Secret Santa access link`,
  };

  const html = locale === 'fr'
    ? getFrenchMagicLinkHtml(participantName, magicLink)
    : getEnglishMagicLinkHtml(participantName, magicLink);

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: subjects[locale],
      html,
    });
    return { success: true };
  } catch (error) {
    console.error('Failed to send magic link email:', error);
    return { success: false, error };
  }
}

// Templates HTML

function getFrenchInviteHtml(name: string, eventName: string, link: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #1D3C34; margin: 0; padding: 40px 20px; }
    .container { max-width: 500px; margin: 0 auto; background: linear-gradient(165deg, #C41E3A 0%, #8B1538 100%); border-radius: 12px; padding: 40px; }
    h1 { color: #FDF8F0; font-size: 28px; text-align: center; margin-bottom: 10px; }
    .subtitle { color: #D4AF37; text-align: center; font-size: 14px; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 30px; }
    p { color: #FDF8F0; line-height: 1.8; font-size: 16px; }
    .button { display: block; background: #D4AF37; color: #4A0A1D !important; text-decoration: none; padding: 16px 32px; border-radius: 6px; text-align: center; font-weight: bold; margin: 30px 0; }
    .footer { color: #F4E4BA; font-size: 14px; text-align: center; margin-top: 30px; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎅 Secret Santa</h1>
    <div class="subtitle">Amis Invisibles</div>
    <p>Bonjour ${name},</p>
    <p>Vous êtes invité(e) à participer au Secret Santa <strong>"${eventName}"</strong> !</p>
    <p>Cliquez sur le bouton ci-dessous pour accéder à l'application, découvrir à qui vous offrirez un cadeau et remplir votre liste de souhaits.</p>
    <a href="${link}" class="button">🎁 Accéder au Secret Santa</a>
    <p class="footer">Ce lien est personnel et confidentiel.<br>Il expirera dans 30 jours.</p>
  </div>
</body>
</html>
  `;
}

function getEnglishInviteHtml(name: string, eventName: string, link: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #1D3C34; margin: 0; padding: 40px 20px; }
    .container { max-width: 500px; margin: 0 auto; background: linear-gradient(165deg, #C41E3A 0%, #8B1538 100%); border-radius: 12px; padding: 40px; }
    h1 { color: #FDF8F0; font-size: 28px; text-align: center; margin-bottom: 10px; }
    .subtitle { color: #D4AF37; text-align: center; font-size: 14px; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 30px; }
    p { color: #FDF8F0; line-height: 1.8; font-size: 16px; }
    .button { display: block; background: #D4AF37; color: #4A0A1D !important; text-decoration: none; padding: 16px 32px; border-radius: 6px; text-align: center; font-weight: bold; margin: 30px 0; }
    .footer { color: #F4E4BA; font-size: 14px; text-align: center; margin-top: 30px; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎅 Secret Santa</h1>
    <div class="subtitle">Gift Exchange</div>
    <p>Hello ${name},</p>
    <p>You're invited to participate in Secret Santa <strong>"${eventName}"</strong>!</p>
    <p>Click the button below to access the app, discover who you'll be giving a gift to, and fill in your wishlist.</p>
    <a href="${link}" class="button">🎁 Access Secret Santa</a>
    <p class="footer">This link is personal and confidential.<br>It will expire in 30 days.</p>
  </div>
</body>
</html>
  `;
}

function getFrenchDrawNotificationHtml(name: string, assignedTo: string, eventName: string, link: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #1D3C34; margin: 0; padding: 40px 20px; }
    .container { max-width: 500px; margin: 0 auto; background: linear-gradient(165deg, #C41E3A 0%, #8B1538 100%); border-radius: 12px; padding: 40px; }
    h1 { color: #FDF8F0; font-size: 28px; text-align: center; margin-bottom: 10px; }
    p { color: #FDF8F0; line-height: 1.8; font-size: 16px; }
    .reveal { background: rgba(0,0,0,0.3); border-radius: 8px; padding: 25px; text-align: center; margin: 25px 0; }
    .reveal-label { color: #D4AF37; font-size: 14px; margin-bottom: 10px; }
    .reveal-name { color: #FDF8F0; font-size: 24px; font-weight: bold; }
    .button { display: block; background: #D4AF37; color: #4A0A1D !important; text-decoration: none; padding: 16px 32px; border-radius: 6px; text-align: center; font-weight: bold; margin: 30px 0; }
    .footer { color: #F4E4BA; font-size: 14px; text-align: center; margin-top: 30px; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎁 Le tirage est fait !</h1>
    <p>Bonjour ${name},</p>
    <p>Le tirage au sort pour <strong>"${eventName}"</strong> vient d'être effectué !</p>
    <div class="reveal">
      <div class="reveal-label">Vous offrez un cadeau à</div>
      <div class="reveal-name">✨ ${assignedTo} ✨</div>
    </div>
    <p>Rendez-vous sur l'application pour découvrir sa liste de souhaits et trouver l'inspiration !</p>
    <a href="${link}" class="button">Voir sa liste de souhaits</a>
    <p class="footer">🤫 Gardez le secret !</p>
  </div>
</body>
</html>
  `;
}

function getEnglishDrawNotificationHtml(name: string, assignedTo: string, eventName: string, link: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #1D3C34; margin: 0; padding: 40px 20px; }
    .container { max-width: 500px; margin: 0 auto; background: linear-gradient(165deg, #C41E3A 0%, #8B1538 100%); border-radius: 12px; padding: 40px; }
    h1 { color: #FDF8F0; font-size: 28px; text-align: center; margin-bottom: 10px; }
    p { color: #FDF8F0; line-height: 1.8; font-size: 16px; }
    .reveal { background: rgba(0,0,0,0.3); border-radius: 8px; padding: 25px; text-align: center; margin: 25px 0; }
    .reveal-label { color: #D4AF37; font-size: 14px; margin-bottom: 10px; }
    .reveal-name { color: #FDF8F0; font-size: 24px; font-weight: bold; }
    .button { display: block; background: #D4AF37; color: #4A0A1D !important; text-decoration: none; padding: 16px 32px; border-radius: 6px; text-align: center; font-weight: bold; margin: 30px 0; }
    .footer { color: #F4E4BA; font-size: 14px; text-align: center; margin-top: 30px; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎁 The draw is done!</h1>
    <p>Hello ${name},</p>
    <p>The Secret Santa draw for <strong>"${eventName}"</strong> has just been completed!</p>
    <div class="reveal">
      <div class="reveal-label">You're giving a gift to</div>
      <div class="reveal-name">✨ ${assignedTo} ✨</div>
    </div>
    <p>Head to the app to check out their wishlist and find some inspiration!</p>
    <a href="${link}" class="button">View their wishlist</a>
    <p class="footer">🤫 Keep it secret!</p>
  </div>
</body>
</html>
  `;
}

function getFrenchMagicLinkHtml(name: string, link: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #1D3C34; margin: 0; padding: 40px 20px; }
    .container { max-width: 500px; margin: 0 auto; background: linear-gradient(165deg, #C41E3A 0%, #8B1538 100%); border-radius: 12px; padding: 40px; }
    h1 { color: #FDF8F0; font-size: 28px; text-align: center; margin-bottom: 30px; }
    p { color: #FDF8F0; line-height: 1.8; font-size: 16px; }
    .button { display: block; background: #D4AF37; color: #4A0A1D !important; text-decoration: none; padding: 16px 32px; border-radius: 6px; text-align: center; font-weight: bold; margin: 30px 0; }
    .footer { color: #F4E4BA; font-size: 14px; text-align: center; margin-top: 30px; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎅 Secret Santa</h1>
    <p>Bonjour ${name},</p>
    <p>Voici votre lien d'accès à l'application Secret Santa.</p>
    <a href="${link}" class="button">🔐 Accéder à mon compte</a>
    <p class="footer">Ce lien est personnel et confidentiel.<br>Il expirera dans 30 jours.</p>
  </div>
</body>
</html>
  `;
}

function getEnglishMagicLinkHtml(name: string, link: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #1D3C34; margin: 0; padding: 40px 20px; }
    .container { max-width: 500px; margin: 0 auto; background: linear-gradient(165deg, #C41E3A 0%, #8B1538 100%); border-radius: 12px; padding: 40px; }
    h1 { color: #FDF8F0; font-size: 28px; text-align: center; margin-bottom: 30px; }
    p { color: #FDF8F0; line-height: 1.8; font-size: 16px; }
    .button { display: block; background: #D4AF37; color: #4A0A1D !important; text-decoration: none; padding: 16px 32px; border-radius: 6px; text-align: center; font-weight: bold; margin: 30px 0; }
    .footer { color: #F4E4BA; font-size: 14px; text-align: center; margin-top: 30px; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎅 Secret Santa</h1>
    <p>Hello ${name},</p>
    <p>Here's your access link to the Secret Santa app.</p>
    <a href="${link}" class="button">🔐 Access my account</a>
    <p class="footer">This link is personal and confidential.<br>It will expire in 30 days.</p>
  </div>
</body>
</html>
  `;
}
