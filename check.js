export default async function handler(req, res) {
  const { username, platform } = req.query;
  if (!username || !platform) {
    return res.status(400).json({ error: 'username and platform required' });
  }

  const platforms = {
    instagram: `https://www.instagram.com/${username}/`,
    twitter: `https://twitter.com/${username}`,
    youtube: `https://www.youtube.com/@${username}`,
    facebook: `https://www.facebook.com/${username}`,
    tiktok: `https://www.tiktok.com/@${username}`
  };

  const url = platforms[platform.toLowerCase()];
  if (!url) return res.status(400).json({ error: 'unsupported platform' });

  try {
    const resp = await fetch(url, { method: 'GET', redirect: 'follow' });
    if (resp.status === 200) {
      return res.status(200).json({ platform, username, available: false });
    } else if (resp.status === 404) {
      return res.status(200).json({ platform, username, available: true });
    } else {
      return res.status(200).json({ platform, username, available: false, status: resp.status });
    }
  } catch (err) {
    return res.status(200).json({ platform, username, available: null, error: 'fetch_error' });
  }
}
