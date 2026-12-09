// Daily ping so the free Supabase project is never paused for inactivity.
// Called by the Vercel cron defined in vercel.json.
module.exports = async (req, res) => {
  const url = "https://ytqbxiqpirvogvfbbgmu.supabase.co/rest/v1/news?select=id&limit=1";
  const key = "sb_publishable_txkFE0Q3DxnRgYhlo5Ed4g_mubwssb3";
  try {
    const r = await fetch(url, { headers: { apikey: key } });
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, at: new Date().toISOString() });
  } catch (e) {
    res.status(502).json({ ok: false, error: String(e) });
  }
};
