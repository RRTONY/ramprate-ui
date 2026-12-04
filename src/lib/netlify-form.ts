// Netlify Forms only records a JavaScript post sent to the static file that declares the form
// (public/netlify-forms.html). A post to "/" goes to Next.js instead and comes back 200 with the
// homepage, so the visitor saw "sent" while nothing was stored. That lost every contact,
// newsletter and attorney RFI submission until 2026-12-03 (0 submissions recorded since April).
export const NETLIFY_FORMS_PATH = "/netlify-forms.html";

export async function submitNetlifyForm(
  data: FormData,
  fetcher: typeof fetch = fetch,
): Promise<void> {
  if (!data.get("form-name")) throw new Error("Missing form-name");
  const res = await fetcher(NETLIFY_FORMS_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(
      data as unknown as Record<string, string>,
    ).toString(),
  });
  if (!res.ok) throw new Error(`Form post failed: ${res.status}`);
}
