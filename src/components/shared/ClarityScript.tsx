import Script from "next/script";

/**
 * Microsoft Clarity loader. Renders nothing when NEXT_PUBLIC_CLARITY_ID is
 * unset (or not a plain alphanumeric project id), same pattern as GA.
 */
export default function ClarityScript() {
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
  if (!clarityId || !/^[a-z0-9]+$/i.test(clarityId)) return null;
  return (
    <Script id="clarity-init" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
    </Script>
  );
}
