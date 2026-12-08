/** Client side: throws unless the API answered 2xx with a body that is not {ok:false}. */
export async function assertSaved(res: Response): Promise<void> {
  if (!res.ok) throw new Error(`save failed (${res.status})`);
  const data = await res.json().catch(() => null);
  if (data && data.ok === false) throw new Error("save failed (ok:false)");
}
