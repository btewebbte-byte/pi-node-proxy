export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json({
    status: 'ok',
    service: 'Pi Node Proxy',
    timestamp: new Date().toISOString(),
    nodes: [
      'https://mainnet-api.pi.nodestake.org',
      'https://mainnet-blockchain-api.pi.nodestake.org',
      'https://node.pi.nodestake.org',
      'https://api.minepi.com'
    ]
  });
}