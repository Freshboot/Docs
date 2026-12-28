---
title: "HTTPS"
---

# HTTPS

At the end of this page Freshboot answers at `https://freshboot.example.com`, with sound, smooth video and the clipboard.

Browsers only allow these on HTTPS or on `localhost`. Over plain HTTP the machines still show their screen and take mouse and keyboard, but there is no sound, the video is less smooth, and copy and paste between your computer and a machine does not work.

Pick one of the four ways below. Freshboot itself always speaks plain HTTP on port 8400, so the proxy does the HTTPS.

## Tell Freshboot about the proxy

Set `FRESHBOOT_TRUST_PROXY` to the address or range that the proxy connects from. Freshboot then believes what the proxy says about the visitor, so the session cookie is marked as HTTPS only and the audit log has the real addresses. Without it, sign in still works, but the cookie is not protected like that.

The examples give the Compose network a fixed range, so you know the value. Change the range if your network already uses it.

When a proxy is in place, remove the `ports` lines of Freshboot, so nobody reaches it without the proxy.

## Caddy

Caddy gets a certificate by itself. Your name has to point to the server, and ports 80 and 443 have to be open to it.

`compose.yaml`:

```yaml
services:
  freshboot:
    image: ghcr.io/freshboot/freshboot:latest
    container_name: freshboot
    restart: unless-stopped
    volumes:
      - freshboot-data:/data
    devices:
      - /dev/kvm
    stop_grace_period: 15s
    environment:
      FRESHBOOT_TRUST_PROXY: 172.30.84.0/24

  caddy:
    image: caddy:2
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
      - "443:443/udp"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy-data:/data

networks:
  default:
    ipam:
      config:
        - subnet: 172.30.84.0/24

volumes:
  freshboot-data:
  caddy-data:
```

`Caddyfile`:

```txt
freshboot.example.com {
	reverse_proxy freshboot:8400
}
```

## nginx

You bring the certificate. Put it in a folder named `certs` as `fullchain.pem` and `privkey.pem`.

`compose.yaml`:

```yaml
services:
  freshboot:
    image: ghcr.io/freshboot/freshboot:latest
    container_name: freshboot
    restart: unless-stopped
    volumes:
      - freshboot-data:/data
    devices:
      - /dev/kvm
    stop_grace_period: 15s
    environment:
      FRESHBOOT_TRUST_PROXY: 172.30.84.0/24

  nginx:
    image: nginx:alpine
    restart: unless-stopped
    depends_on:
      - freshboot
    ports:
      - "443:443"
    volumes:
      - ./freshboot.conf:/etc/nginx/conf.d/default.conf:ro
      - ./certs:/etc/nginx/certs:ro

networks:
  default:
    ipam:
      config:
        - subnet: 172.30.84.0/24

volumes:
  freshboot-data:
```

`freshboot.conf`:

```nginx
map $http_upgrade $connection_upgrade {
  default upgrade;
  ""      close;
}

server {
  listen 443 ssl;
  http2 on;
  server_name freshboot.example.com;
  ssl_certificate     /etc/nginx/certs/fullchain.pem;
  ssl_certificate_key /etc/nginx/certs/privkey.pem;

  # App files and Windows ISOs are large
  client_max_body_size    0;
  proxy_request_buffering off;

  location / {
    proxy_pass         http://freshboot:8400;
    proxy_http_version 1.1;
    proxy_set_header   Host              $http_host;
    proxy_set_header   X-Forwarded-For   $remote_addr;
    proxy_set_header   X-Forwarded-Proto $scheme;
    proxy_set_header   Upgrade           $http_upgrade;
    proxy_set_header   Connection        $connection_upgrade;
    proxy_read_timeout 1h;
    proxy_send_timeout 1h;
  }
}
```

## Traefik

Traefik gets a certificate by itself. Your name has to point to the server, and port 443 has to be open to it. Change the name and the email address.

`compose.yaml`:

```yaml
services:
  freshboot:
    image: ghcr.io/freshboot/freshboot:latest
    container_name: freshboot
    restart: unless-stopped
    volumes:
      - freshboot-data:/data
    devices:
      - /dev/kvm
    stop_grace_period: 15s
    environment:
      FRESHBOOT_TRUST_PROXY: 172.30.84.0/24
    labels:
      - traefik.enable=true
      - traefik.http.routers.freshboot.rule=Host(`freshboot.example.com`)
      - traefik.http.routers.freshboot.entrypoints=websecure
      - traefik.http.routers.freshboot.tls.certresolver=le
      - traefik.http.services.freshboot.loadbalancer.server.port=8400

  traefik:
    image: traefik:v3
    restart: unless-stopped
    command:
      - --providers.docker=true
      - --providers.docker.exposedbydefault=false
      - --entrypoints.websecure.address=:443
      # Without this a large upload is cut off after a minute
      - --entrypoints.websecure.transport.respondingtimeouts.readtimeout=0
      - --certificatesresolvers.le.acme.tlschallenge=true
      - --certificatesresolvers.le.acme.email=you@example.com
      - --certificatesresolvers.le.acme.storage=/letsencrypt/acme.json
    ports:
      - "443:443"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock:ro
      - traefik-certs:/letsencrypt

networks:
  default:
    ipam:
      config:
        - subnet: 172.30.84.0/24

volumes:
  freshboot-data:
  traefik-certs:
```

## Tailscale serve

This gives your server a name and a certificate inside your tailnet, with nothing open to the internet. Turn on HTTPS certificates in the Tailscale admin console first.

Use this `compose.yaml`. The port is only open on the server itself.

```yaml
services:
  freshboot:
    image: ghcr.io/freshboot/freshboot:latest
    container_name: freshboot
    restart: unless-stopped
    ports:
      - "127.0.0.1:8400:8400"
    volumes:
      - freshboot-data:/data
    devices:
      - /dev/kvm
    stop_grace_period: 15s
    environment:
      FRESHBOOT_TRUST_PROXY: 172.30.84.1

networks:
  default:
    ipam:
      config:
        - subnet: 172.30.84.0/24

volumes:
  freshboot-data:
```

Then, on the server:

```bash
docker compose up -d
sudo tailscale serve --bg --https=443 http://localhost:8400
```

`tailscale serve status` shows the address. `sudo tailscale serve --https=443 off` turns it off again.

## Set the public address

Sign in as an admin, open Settings, then Server, and set the public address to `https://freshboot.example.com`. Links you share and links in pull request comments use it.

## When something does not work

- The page loads but no screen shows: the proxy does not pass WebSockets. Compare your config with the one above.
- "Another website may not do this": the proxy changes the `Host` header. Pass it on unchanged, or set the public address.
- A large upload stops half way: the proxy has a size or time limit. See the comments in the configs above.
