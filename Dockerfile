FROM oven/bun:1.4.0-alpine AS builder
ARG COMMIT_HASH=unknown
ARG BRANCH=container
ENV COMMIT_HASH=${COMMIT_HASH}
ENV BRANCH=${BRANCH}
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM nginx:alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html
COPY <<'EOF' /etc/nginx/conf.d/default.conf
server {
    listen 4500;
    root /usr/share/nginx/html;

    location /assets/ {
        try_files $uri =404;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
EOF
EXPOSE 4500
