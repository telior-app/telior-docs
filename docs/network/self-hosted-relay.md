# 一键自建中继

你可以在自己的 Linux 服务器上用一行命令部署轻量级 Telior 私有中继（约 3 MB），完全独享带宽且不限时长。

## 部署前准备

- 一台拥有公网 IPv4（可选 IPv6）的 Linux 服务器。
- 从 Telior 账号或客户端获取你的节点公钥 `<PUBKEY_B64>`。
- 在云厂商安全组 / 防火墙放行脚本提示的 UDP 与 TCP 端口。

## Docker 一键部署（推荐）

```bash
curl -fsSL https://remote.telior.app/relay.sh | sudo bash -s -- -d -- '<PUBKEY_B64>'
```

## Systemd 原生部署

```bash
curl -fsSL https://remote.telior.app/relay.sh | sudo bash -s -- -- '<PUBKEY_B64>'
```

## 卸载私有中继

```bash
curl -fsSL https://remote.telior.app/relay.sh | sudo bash -s -- --uninstall
```

## 安全与加密说明

- 所有经过私有中继的会话均采用 **X25519 + ML-KEM-768** 后量子混合端到端加密。
- 中继仅负责加密数据包转发与 NAT 打洞协调，不会保存屏幕画面、按键或文件内容。
- 请妥善保管服务器访问凭据，不要将真实公网 IP 或私钥提交到公开仓库。
