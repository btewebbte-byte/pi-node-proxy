import axios from 'axios';

const PI_NODES = [
  'https://mainnet-api.pi.nodestake.org',
  'https://mainnet-blockchain-api.pi.nodestake.org',
  'https://node.pi.nodestake.org',
  'https://api.minepi.com'
];

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const { path } = req.query;
    const targetPath = path || 'v2/me';

    const results = [];
    for (const node of PI_NODES) {
      try {
        const url = `${node}/${targetPath}`;
        const response = await axios({
          method: req.method,
          url,
          data: req.body,
          headers: {
            'Content-Type': 'application/json',
            ...req.headers
          },
          timeout: 10000
        });
        results.push({
          node,
          status: response.status,
          data: response.data
        });
      } catch (error) {
        results.push({
          node,
          status: error.response?.status || 500,
          error: error.message
        });
      }
    }

    return res.status(200).json({
      success: true,
      results
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}