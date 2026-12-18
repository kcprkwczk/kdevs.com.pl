# Wdrożenie kdevs.com.pl

Przewodnik od zera do działającej strony na VPS-ie. Strona działa jako kontener Docker
(serwer Astro w trybie standalone), a Caddy stoi przed nim jako reverse proxy z automatycznym HTTPS.

Na dziś strona NIE jest wdrożona. Poniższe kroki wykonujesz, gdy będziesz gotów postawić serwer.

## 1. DNS w OVH

W panelu OVH, w strefie DNS domeny `kdevs.com.pl`, ustaw rekordy A na adres IP Twojego VPS-a:

| Typ | Subdomena | Wartość          |
| --- | --------- | ---------------- |
| A   | `@`       | `IP_TWOJEGO_VPS` |
| A   | `www`     | `IP_TWOJEGO_VPS` |

Propagacja DNS trwa od kilku minut do kilku godzin.

## 2. Serwer od zera

Zaloguj się na VPS jako root i przygotuj środowisko:

```bash
# Użytkownik bez roota do wdrożeń
adduser --disabled-password --gecos "" deploy
usermod -aG sudo deploy

# Klucz SSH (skopiuj swój klucz publiczny)
mkdir -p /home/deploy/.ssh
echo "TWOJ_KLUCZ_PUBLICZNY_SSH" >> /home/deploy/.ssh/authorized_keys
chmod 700 /home/deploy/.ssh && chmod 600 /home/deploy/.ssh/authorized_keys
chown -R deploy:deploy /home/deploy/.ssh

# Firewall: tylko SSH, HTTP, HTTPS
ufw allow 22/tcp && ufw allow 80/tcp && ufw allow 443/tcp
ufw --force enable

# Docker + Compose
curl -fsSL https://get.docker.com | sh
usermod -aG docker deploy

# Caddy (reverse proxy z automatycznym HTTPS)
apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | tee /etc/apt/sources.list.d/caddy-stable.list
apt update && apt install -y caddy
```

## 3. Kod i konfiguracja

Jako użytkownik `deploy`:

```bash
sudo mkdir -p /opt/kdevs-com-pl && sudo chown deploy:deploy /opt/kdevs-com-pl
git clone git@github.com:kcprkwczk/kdevs.com.pl.git /opt/kdevs-com-pl
cd /opt/kdevs-com-pl
cp .env.example .env
# Uzupełnij .env: dane SMTP, adres odbiorcy formularza, Umami.
```

## 4. Caddy

Wklej zawartość `deploy/Caddyfile` do `/etc/caddy/Caddyfile` (albo dołącz przez `import`), a potem:

```bash
sudo systemctl reload caddy
```

Caddy sam pobierze certyfikat Let's Encrypt dla `kdevs.com.pl` i `www.kdevs.com.pl`.

## 5. Uruchomienie

```bash
cd /opt/kdevs-com-pl
docker compose up -d --build
curl -fsS http://127.0.0.1:4321/   # powinno zwrócić stronę
```

Po chwili `https://kdevs.com.pl` powinno działać.

## 6. Sekrety w GitHubie (dla automatycznego deployu)

W repozytorium: **Settings → Secrets and variables → Actions** dodaj:

| Sekret         | Wartość                                           |
| -------------- | ------------------------------------------------- |
| `VPS_HOST`     | adres IP lub domena VPS-a                         |
| `VPS_USER`     | `deploy`                                          |
| `VPS_SSH_KEY`  | prywatny klucz SSH użytkownika `deploy` (cały PEM) |

## 7. Włączenie automatycznego deployu

W `.github/workflows/deploy.yml` odkomentuj / dodaj wyzwalacz:

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:
```

Od tej pory każdy push na `main` zbuduje i wdroży stronę (z healthcheckiem i wycofaniem przy błędzie).
Do czasu pierwszego pushu możesz wdrożyć ręcznie: **Actions → Deploy → Run workflow**.

## Zmienne środowiskowe

Patrz `.env.example` w katalogu głównym. Formularz działa bez SMTP (loguje zgłoszenie), ale żeby
realnie wysyłał maile, uzupełnij `SMTP_*` oraz `CONTACT_TO`.
