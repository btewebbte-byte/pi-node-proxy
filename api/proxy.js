import axios from 'axios';

const PI_NODES = [
  'https://mainnet-api.pi.nodestake.org',
  'https://mainnet-blockchain-api.pi.nodestake.org',
  'https://node.pi.nodestake.org'
];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 获取目标路径
  const { path } = req.query;
  if (!path) {
    return res.status(400).json({ error: 'Missing path parameter' });
  }

  // 尝试每个节点
  for (const node of PI_NODES) {
    try {
      const url = `${node}/${path}`;
      const response = await axios({
        method: req.method,
        url,
        data: req.method !== 'GET' ? req.body : undefined,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Pi-Transfer-App/1.0'
        },
        timeout: 15000
      });

      return res.status(response.status).json(response.data);
    } catch (error) {
      continue;
    }
  }

  return res.status(502).json({
    error: 'All Pi nodes are unreachable',
    tried: PI_NODES
  });
}