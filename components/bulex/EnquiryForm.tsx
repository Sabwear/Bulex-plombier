'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from '@/components/bulex/BulexLink';
import { Send, CheckCircle, Phone } from 'lucide-react';
import { type BulexLocale, href } from '@/config/bulex/routes';
import { getServices } from '@/config/bulex/content';
import { getPublicPhoneDisplay, getPublicPhoneTelHref } from '@/config/public-phone';
import { submitEnquiry, EnquiryTimeoutError } from '@/lib/mail/submit-request';
import { trackFormSubmitConversion } from '@/lib/gtagConversions';

const translations: Record<
  BulexLocale,
  {
    name: string;
    email: string;
    phone: string;
    address: string;
    service: string;
    select: string;
    message: string;
    photos: string;
    files: string;
    urgent: string;
    consent: string;
    privacy: string;
    submit: string;
    sending: string;
    success: string;
    follow: string;
    another: string;
    error: string;
    invalid: string;
    fileError: string;
    note: string;
  }
> = {
  en: {
    name: 'Full name',
    email: 'Email address',
    phone: 'Telephone',
    address: 'Address and postcode',
    service: 'Service',
    select: 'Select a service',
    message: 'How can we help?',
    photos: 'Photos or documents (optional)',
    files: 'JPG, PNG, GIF, WebP or PDF. Up to 5 files, 5 MB each, 10 MB total.',
    urgent: 'This is an urgent request',
    consent: 'I have read how my details will be used to handle this request.',
    privacy: 'Privacy policy',
    submit: 'Send my request',
    sending: 'Sending…',
    success: 'Your request has been received.',
    follow: 'Our team will contact you to discuss the next step. Your appointment is not yet confirmed.',
    another: 'Send another request',
    error: 'We could not send your request. Please try again or call our team.',
    invalid: 'Please check the required fields.',
    fileError: 'Choose up to 5 images or PDF files, no larger than 5 MB each or 10 MB together.',
    note: 'Required fields are marked with *. Please do not include sensitive information in attachments.',
  },
  nl: {
    name: 'Volledige naam',
    email: 'E-mailadres',
    phone: 'Telefoon',
    address: 'Adres en postcode',
    service: 'Dienst',
    select: 'Kies een dienst',
    message: 'Hoe kunnen we u helpen?',
    photos: 'Foto’s of documenten (optioneel)',
    files: 'JPG, PNG, GIF, WebP of PDF. Maximaal 5 bestanden van elk 5 MB, samen maximaal 10 MB.',
    urgent: 'Dit is een dringende aanvraag',
    consent: 'Ik heb gelezen hoe mijn gegevens voor deze aanvraag worden gebruikt.',
    privacy: 'Privacybeleid',
    submit: 'Verstuur mijn aanvraag',
    sending: 'Bezig met verzenden…',
    success: 'Uw aanvraag is ontvangen.',
    follow: 'Ons team neemt contact op om de volgende stap te bespreken. Uw afspraak is nog niet bevestigd.',
    another: 'Een nieuwe aanvraag versturen',
    error: 'Uw aanvraag kon niet worden verzonden. Probeer opnieuw of bel ons team.',
    invalid: 'Controleer de verplichte velden.',
    fileError: 'Kies maximaal 5 afbeeldingen of PDF-bestanden van elk maximaal 5 MB en samen maximaal 10 MB.',
    note: 'Verplichte velden zijn aangeduid met *. Voeg geen gevoelige gegevens toe aan bijlagen.',
  },
  fr: {
    name: 'Nom complet',
    email: 'Adresse e-mail',
    phone: 'Téléphone',
    address: 'Adresse et code postal',
    service: 'Service',
    select: 'Choisir un service',
    message: 'Comment pouvons-nous vous aider ?',
    photos: 'Photos ou documents (facultatif)',
    files: 'JPG, PNG, GIF, WebP ou PDF. Maximum 5 fichiers de 5 Mo chacun, 10 Mo au total.',
    urgent: 'Ceci est une demande urgente',
    consent: 'J’ai lu comment mes données sont utilisées pour traiter cette demande.',
    privacy: 'Politique de confidentialité',
    submit: 'Envoyer ma demande',
    sending: 'Envoi en cours…',
    success: 'Votre demande a bien été reçue.',
    follow: 'Notre équipe vous recontacte pour convenir de la suite. Votre rendez-vous n’est pas encore confirmé.',
    another: 'Envoyer une autre demande',
    error: 'Nous n’avons pas pu envoyer votre demande. Réessayez ou appelez notre équipe.',
    invalid: 'Veuillez vérifier les champs obligatoires.',
    fileError: 'Choisissez jusqu’à 5 images ou PDF de 5 Mo maximum chacun et 10 Mo au total.',
    note: 'Les champs obligatoires sont marqués *. N’incluez pas d’informations sensibles en pièce jointe.',
  },
};

export default function EnquiryForm({ locale, booking = false }: { locale: BulexLocale; booking?: boolean }) {
  const successRef = useRef<HTMLDivElement>(null);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const t = translations[locale];
  const [confirmationSent, setConfirmationSent] = useState(true);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'uncertain'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (status !== 'success') return;
    const panel = successRef.current;
    if (!panel) return;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }, [status]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    setError('');
    if (!form.checkValidity()) {
      setError(t.invalid);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }
    const fd = new FormData(form);
    const files = fd.getAll('attachments').filter((f) => f instanceof File && f.size > 0) as File[];
    if (
      files.length > 5 ||
      files.reduce((sum, f) => sum + f.size, 0) > 10 * 1024 * 1024 ||
      files.some(
        (f) =>
          f.size > 5 * 1024 * 1024 ||
          !['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'].includes(f.type),
      )
    ) {
      setError(t.fileError);
      return;
    }
    fd.set('formType', 'bulex');
    fd.set('locale', locale);
    fd.set('requestType', booking ? 'booking' : 'contact');
    setStatus('sending');
    try {
      const { response, result } = await submitEnquiry(fd);
      if (!response.ok) {
        setError(
          (result.code === 'FORM_VERIFICATION_FAILED'
            ? locale === 'nl'
              ? 'De aanvraag kon niet worden gecontroleerd. Herlaad de pagina en vul uw gegevens opnieuw in, of bel ons team.'
              : locale === 'fr'
                ? 'La demande n’a pas pu être vérifiée. Rechargez la page et réessayez, ou appelez notre équipe.'
                : 'We could not verify this submission. Please reload the page and enter your details again, or call our team.'
            : result.code === 'ATTACHMENT_INVALID' || response.status === 413
              ? t.fileError
              : response.status === 429
                ? locale === 'nl'
                  ? 'Te veel aanvragen. Bel ons team of probeer later opnieuw.'
                  : locale === 'fr'
                    ? 'Trop de demandes. Appelez notre équipe ou réessayez plus tard.'
                    : 'Too many requests. Please call our team or try again later.'
                : response.status === 400
                  ? t.invalid
                  : t.error) +
            (typeof result.requestId === 'string'
              ? ` (${locale === 'nl' ? 'Referentie' : locale === 'fr' ? 'Référence' : 'Reference'}: ${result.requestId})`
              : ''),
        );
        setStatus('idle');
        return;
      }
      if (result.ok !== true || typeof result.requestId !== 'string') {
        setError(t.error);
        setStatus('idle');
        return;
      }
      setSubmittedEmail(String(fd.get('email') || '').trim());
      setConfirmationSent(result.confirmationSent === true);
      setStatus('success');
      try {
        trackFormSubmitConversion();
      } catch {}
      form.reset();
    } catch (err) {
      if (err instanceof EnquiryTimeoutError) {
        setStatus('uncertain');
        return;
      }
      setError(t.error);
      setStatus('idle');
    }
  }

  if (status === 'uncertain') {
    return (
      <div className="bx-form" role="alert">
        <h2>
          {locale === 'nl'
            ? 'Verzending niet bevestigd'
            : locale === 'fr'
              ? 'Envoi non confirmé'
              : 'Delivery not confirmed'}
        </h2>
        <p>
          {locale === 'nl'
            ? 'De verbinding duurde te lang. Uw aanvraag kan nog aankomen. Bel ons team voordat u opnieuw verstuurt, zodat we een dubbele aanvraag vermijden.'
            : locale === 'fr'
              ? 'La connexion a pris trop de temps. Votre demande peut tout de même arriver. Appelez notre équipe avant de renvoyer le formulaire.'
              : 'The connection took too long. Your request may still arrive. Please call our team before submitting again to avoid a duplicate request.'}
        </p>
        {getPublicPhoneTelHref() && (
          <a className="bx-button" href={getPublicPhoneTelHref()}>
            <Phone size={18} />
            {getPublicPhoneDisplay()}
          </a>
        )}
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div ref={successRef} className="bx-form bx-form-success" role="status" tabIndex={-1}>
        <CheckCircle size={36} />
        <h2>{t.success}</h2>
        <p>{t.follow}</p>
        {confirmationSent && (
          <p>
            {locale === 'nl'
              ? 'We hebben een bevestigingsmail met een kopie van uw aanvraag verstuurd naar '
              : locale === 'fr'
                ? 'Nous avons envoyé un e-mail de confirmation avec une copie de votre demande à '
                : 'We have sent a confirmation email with a copy of your request to '}
            <strong>{submittedEmail}</strong>.{' '}
            {locale === 'nl'
              ? 'Controleer ook uw spammap.'
              : locale === 'fr'
                ? 'Vérifiez également vos courriers indésirables.'
                : 'Please also check your spam folder.'}
          </p>
        )}
        {!confirmationSent && (
          <p>
            {locale === 'nl'
              ? 'Uw aanvraag is naar ons team verzonden, maar de bevestigingsmail kon niet worden verzonden. U hoeft de aanvraag niet opnieuw te versturen.'
              : locale === 'fr'
                ? 'Votre demande a bien été transmise à notre équipe, mais l’e-mail de confirmation n’a pas pu être envoyé. Inutile de renvoyer le formulaire.'
                : 'Your request was sent to our team, but the confirmation email could not be sent. You do not need to submit it again.'}
          </p>
        )}
        <button className="bx-button" onClick={() => setStatus('idle')}>
          {t.another}
        </button>
      </div>
    );
  }

  return (
    <form className="bx-form" noValidate onSubmit={submit} aria-busy={status === 'sending'}>
      <div className="bx-form-grid">
        {[
          ['nom', t.name, 'text', 'name'],
          ['email', t.email, 'email', 'email'],
          ['telephone', t.phone, 'tel', 'tel'],
          ['adresse', t.address, 'text', 'street-address'],
        ].map(([name, label, type, autoComplete]) => (
          <label className="bx-field" key={name} htmlFor={`bx-${name}`}>
            {label} *
            <input
              id={`bx-${name}`}
              name={name}
              type={type}
              autoComplete={autoComplete}
              required
              minLength={name === 'telephone' ? 5 : name === 'nom' ? 2 : name === 'adresse' ? 3 : undefined}
              maxLength={200}
            />
          </label>
        ))}
      </div>
      <label className="bx-field" htmlFor="bx-service">
        {t.service} *
        <select id="bx-service" name="service" required defaultValue="">
          <option disabled value="">
            {t.select}
          </option>
          {getServices(locale).map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      <label className="bx-field" htmlFor="bx-message">
        {t.message} *
        <textarea id="bx-message" name="message" required minLength={9} maxLength={5000} rows={5} />
      </label>
      <label className="bx-field" htmlFor="bx-files">
        {t.photos}
        <input
          id="bx-files"
          name="attachments"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/gif,image/webp,application/pdf"
          aria-describedby="bx-file-help"
        />
        <small id="bx-file-help">{t.files}</small>
      </label>
      <label className="bx-checkbox">
        <input type="checkbox" name="urgence" value="true" />
        {t.urgent}
      </label>
      <label className="bx-checkbox">
        <input type="checkbox" name="consent" required value="true" />
        <span>
          {t.consent} <Link href={href(locale, 'privacy')}>{t.privacy}</Link>
        </span>
      </label>
      {error && (
        <p className="bx-feedback bx-error" role="alert">
          {error}
        </p>
      )}
      <button className="bx-button" disabled={status === 'sending'} type="submit">
        <Send size={18} />
        {status === 'sending' ? t.sending : t.submit}
      </button>
      <small>{t.note}</small>
    </form>
  );
}
