// api/cron.js
export default async function handler(request, response) {
  // 1. Security check (Matches the secret you set in Step 4 earlier)
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return response.status(401).end('Unauthorized');
  }

  // 2. Use the Environment Variable instead of a hardcoded string
  const url = process.env.VOICEMONKEY_URL;

  if (!url) {
    return response.status(500).json({ error: "Missing VOICEMONKEY_URL" });
  }

  try {
    const res = await fetch(url);
    return response.status(200).json({ success: true });
  } catch (error) {
    return response.status(500).json({ error: error.message });
  }
}