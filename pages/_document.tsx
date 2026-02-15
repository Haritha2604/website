import Document, { DocumentContext, Head, Html, Main, NextScript } from 'next/document'

const getLocaleSiteVerification = (host?: string, locale?: string) => {
  const hostValue = host?.toLowerCase() || ''
  const localeValue = locale?.toLowerCase()

  if (
    hostValue.includes('zalaris.de') ||
    hostValue.includes('testingzalaris.de') ||
    localeValue === 'de'
  ) {
    return 'rs2G9Z7UsKJ5_qD4i9QJEbxn-YieWwb1KQmR1VkC6y8'
  }

  if (
    hostValue.includes('zalaris.pl') ||
    hostValue.includes('testingzalaris.pl') ||
    localeValue === 'pl'
  ) {
    return 'vxVjEBO0LfE11FSXu9MgyIxgygkKz0ISJDVBB2fRLbY'
  }

  return ''
}

export default class MyDocument extends Document<{
  locale?: string
  host?: string
}> {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx)
    // ctx.locale is provided when i18n is configured in next.config
    const locale = ctx.locale || (initialProps as any)?.locale || 'en'
    const host = ctx.req?.headers?.host || ''
    return { ...initialProps, locale, host }
  }

  render() {
    const lang = (this.props as any).locale || 'en'
    const host = (this.props as any).host || ''
    const siteVerification = getLocaleSiteVerification(host, lang)

    return (
      <Html lang={lang}>
        <Head>
          {/* Favicon Links - All Device Support */}
          <link rel="icon" href="/favicon/favicon.ico" />
          <link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png" />
          <link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png" />
          <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />
          <link
            rel="icon"
            type="image/png"
            sizes="192x192"
            href="/favicon/android-chrome-192x192.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="512x512"
            href="/favicon/android-chrome-512x512.png"
          />
          <meta name="msapplication-TileImage" content="/favicon/mstile-150x150.png" />
          <link rel="manifest" href="/favicon/site.webmanifest" />
          {siteVerification ? (
            <meta name="google-site-verification" content={siteVerification} />
          ) : null}

          {/* ===== Consent Mode defaults + dataLayer/gtag (from Markus) ===== */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ event: 'pageInit' });
              window.gtag = function(){ dataLayer.push(arguments); };

              // Consent Mode defaults
              gtag('consent','default',{
                ad_storage:'denied',
                ad_user_data:'denied',
                ad_personalization:'denied',
                analytics_storage:'denied',
                functionality_storage:'denied',
                personalization_storage:'denied',
                security_storage:'granted'
              });
            `,
            }}
          />

          {/* ===== Google Tag Manager (loads only after UC "Accept All") ===== */}
          <script
            type="text/plain"
            data-usercentrics="Google Tag Manager"
            dangerouslySetInnerHTML={{
              __html: `
              (function(w, d, s, l, i) {
                w[l] = w[l] || [];
                w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
                var f = d.getElementsByTagName(s)[0],
                  j = d.createElement(s),
                  dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = true;
                j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
                f.parentNode.insertBefore(j, f);
              })(window, document, 'script', 'dataLayer', 'GTM-KNR6NVJ7');
            `,
            }}
          />

          {/* zoominfo script starts (left unchanged) */}
          <script
            type="text/plain"
            data-usercentrics="Zoominfo"
            dangerouslySetInnerHTML={{
              __html: `window[(function(_wRr,_KM){var _Rh='';for(var _lb=0;_lb<_wRr.length;_lb++){_Fz!=_lb;var _Fz=_wRr[_lb].charCodeAt();_Fz-=_KM;_Fz+=61;_Fz%=94;_Fz+=33;_Rh==_Rh;_KM>5;_Rh+=String.fromCharCode(_Fz)}return _Rh})(atob('c2JpLSolfnwvZH40'), 25)] = 'c3686870f71680007123'; var zi = document.createElement('script'); (zi.type = 'text/javascript'), (zi.async = true), (zi.src = (function(_m7t,_3T){var _xR='';for(var _TN=0;_TN<_m7t.length;_TN++){_xR==_xR;_YS!=_TN;var _YS=_m7t[_TN].charCodeAt();_YS-=_3T;_YS+=61;_YS%=94;_YS+=33;_3T>4;_xR+=String.fromCharCode(_YS)}return _xR})(atob('KTU1MTRZTk4rNE07Kkw0JDMqMTU0TSQwLk47Kkw1IihNKzQ='), 31)), document.readyState === 'complete'?document.body.appendChild(zi): window.addEventListener('load', function(){ document.body.appendChild(zi) });`,
            }}
          />
          {/* zoominfo script ends */}
        </Head>

        <body className="overflow-x-hidden bg-white">
          {/* Facebook SDK (left unchanged) */}
          <div id="fb-root"></div>
          <script
            type="text/plain"
            data-usercentrics="Facebook Pixel"
            async
            defer
            crossOrigin="anonymous"
            src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v23.0"
          ></script>

          {/* ❌ Removed the GTM <noscript> iframe per Markus */}

          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
