# Pi Node Proxy

Pi Network节点代理服务，部署在Vercel上，解决手机无法直连Pi节点的问题。

## API接口

- `GET /api/health` - 健康检查
- `GET /api/proxy?path=v2/me` - 代理请求到Pi节点
- `POST /api/pi?path=v2/me` - 测试所有节点

## 部署

1. Fork本仓库
2. 在Vercel中导入项目
3. 自动部署

## 使用

```bash
# 健康检查
curl https://your-project.vercel.app/api/health

# 代理请求
curl https://your-project.vercel.app/api/proxy?path=v2/me
```