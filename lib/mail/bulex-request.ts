import { validMailAddress } from './smtp-config';

export function validateBulexRequest(data: FormData): { error: string } | { subject: string; body: string } {
  const get = (key: string) => (typeof data.get(key) === 'string' ? String(data.get(key)) : '').trim();
  const locale = get('locale');
  const nl = locale === 'nl';
  const fr = locale === 'fr';
  if (
    !['nl', 'en', 'fr'].includes(locale) ||
    get('nom').length < 2 ||
    get('nom').length > 200 ||
    !validMailAddress(get('email')) ||
    get('telephone').length < 5 ||
    get('adresse').length < 3 ||
    get('message').length < 9 ||
    get('message').length > 5000 ||
    !get('service') ||
    get('consent') !== 'true'
  ) {
    return {
      error: nl
        ? 'Controleer de verplichte velden.'
        : fr
          ? 'Veuillez vérifier les champs obligatoires.'
          : 'Please check the required fields.',
    };
  }
  const urgent = get('urgence') === 'true';
  const tag = nl ? 'NL' : fr ? 'FR' : 'EN';
  return {
    subject: `${urgent ? '[URGENT] ' : ''}[Bulex ${get('requestType') === 'booking' ? 'Booking' : 'Contact'} ${tag}] ${get('nom').replace(/[\r\n]/g, ' ')}`,
    body: [
      nl ? 'Bulex-aanvraag' : fr ? 'Demande Bulex' : 'Bulex enquiry',
      '',
      `${nl ? 'Naam' : fr ? 'Nom' : 'Name'}: ${get('nom')}`,
      `Email: ${get('email')}`,
      `${nl ? 'Telefoon' : fr ? 'Téléphone' : 'Telephone'}: ${get('telephone')}`,
      `${nl ? 'Adres' : fr ? 'Adresse' : 'Address'}: ${get('adresse')}`,
      `${nl ? 'Dienst' : 'Service'}: ${get('service')}`,
      `${nl ? 'Dringend' : fr ? 'Urgent' : 'Urgent'}: ${urgent ? (nl ? 'Ja' : fr ? 'Oui' : 'Yes') : nl ? 'Nee' : fr ? 'Non' : 'No'}`,
      '',
      get('message'),
    ].join('\n'),
  };
}

export function bulexConfirmation(locale: string, name: string, body: string) {
  const nl = locale === 'nl';
  const fr = locale === 'fr';
  return {
    subject: nl
      ? 'Uw aanvraag is ontvangen | Bulex Plombier'
      : fr
        ? 'Votre demande a bien été reçue | Bulex Plombier'
        : 'Your request has been received | Bulex Plombier',
    text: [
      nl ? `Beste ${name},` : fr ? `Bonjour ${name},` : `Hello ${name},`,
      '',
      nl
        ? 'Bedankt voor uw aanvraag bij Bulex Plombier. Ons team neemt contact op om uw aanvraag te bespreken. Uw afspraak is nog niet bevestigd.'
        : fr
          ? 'Merci pour votre demande auprès de Bulex Plombier. Notre équipe vous recontacte pour convenir de la suite. Votre rendez-vous n’est pas encore confirmé.'
          : 'Thank you for contacting Bulex Plombier. Our team will contact you to discuss your request. Your appointment is not yet confirmed.',
      '',
      body,
      '',
      'Bulex Plombier',
    ].join('\n'),
  };
}
