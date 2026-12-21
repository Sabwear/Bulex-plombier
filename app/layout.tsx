import GoogleTag from '@/components/bulex/GoogleTag';
import {
  GOOGLE_ADS_PHONE_CLICK_CONVERSION,
  GOOGLE_ADS_PHONE_CONVERSION,
  GOOGLE_ADS_PHONE_NUMBER,
  GOOGLE_ADS_SCRIPT_ID,
  GOOGLE_ADS_TAG_ID,
} from '@/lib/google-tag';
import { headers } from 'next/headers';
import {getBulexOrigin} from '@/config/bulex/request-origin';
import type { Metadata } from "next";
import "./globals.css";

const googleAdsBootstrapScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'denied',
  'wait_for_update': 500
});
gtag('set', 'ads_data_redaction', true);
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_TAG_ID}');
gtag('config', '${GOOGLE_ADS_PHONE_CONVERSION}', {
  'phone_conversion_number': '${GOOGLE_ADS_PHONE_NUMBER}'
});
(function(){
  if (document.getElementById('${GOOGLE_ADS_SCRIPT_ID}')) return;
  var s = document.createElement('script');
  s.id = '${GOOGLE_ADS_SCRIPT_ID}';
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_TAG_ID}';
  document.head.appendChild(s);
})();
`;

const phoneClickConversionScript = `
document.addEventListener('click', function (e) {
  if (e.target && e.target.closest && e.target.closest('a[href^="tel:"]') && typeof gtag === 'function') {
    gtag('event', 'conversion', {'send_to': '${GOOGLE_ADS_PHONE_CLICK_CONVERSION}'});
  }
});
`;

const siteVerificationGoogle =
  process.env.BULEX_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export async function generateMetadata():Promise<Metadata>{return {
  metadataBase: new URL(await getBulexOrigin()),
  ...(siteVerificationGoogle
    ? { verification: { google: siteVerificationGoogle } }
    : {}),
};}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = (await headers()).get("x-bulex-locale") || "nl";
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script id="bulex-google-ads-bootstrap" dangerouslySetInnerHTML={{ __html: googleAdsBootstrapScript }} />
        <script id="bulex-google-ads-phone-click" dangerouslySetInnerHTML={{ __html: phoneClickConversionScript }} />
        <GoogleTag />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
