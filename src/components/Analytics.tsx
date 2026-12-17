import Script from 'next/script'

// Optional extra GA4 destination. Set NEXT_PUBLIC_GA_MEASUREMENT_ID
// (format G-XXXXXXXXXX) only if that property is not already inside the
// Google tag container. The container itself is loaded once, below.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

// Google tag shared from the Ads account, installed on every page.
// AW-18595436310 is the conversion ID from that same tag.
const GOOGLE_TAG_ID = 'GTM-WVMKJTSF'
const GOOGLE_ADS_ID = 'AW-18595436310'
const CALL_CONVERSION_SEND_TO = 'AW-18595436310/fdgFCML9_swdEJau_6JF'

export default function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
        strategy="beforeInteractive"
      />
      <Script id="google-tag-init" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GOOGLE_TAG_ID}');
          gtag('config', '${GOOGLE_ADS_ID}');
          ${GA_ID ? `gtag('config', '${GA_ID}');` : ''}
          function gtag_report_conversion(url) {
            var done = false;
            var callback = function () {
              if (done) return;
              done = true;
              if (typeof url != 'undefined') {
                window.location = url;
              }
            };
            gtag('event', 'conversion', {
              'send_to': '${CALL_CONVERSION_SEND_TO}',
              'value': 1.0,
              'currency': 'INR',
              'event_callback': callback
            });
            setTimeout(callback, 1000);
            return false;
          }
          window.gtag_report_conversion = gtag_report_conversion;
        `}
      </Script>
    </>
  )
}
