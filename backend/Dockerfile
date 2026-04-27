FROM php:8.4-cli
WORKDIR /app
RUN apt-get update \
  && apt-get install -y --no-install-recommends libpq-dev \
  && docker-php-ext-install pdo pdo_mysql pdo_pgsql \
  && rm -rf /var/lib/apt/lists/*
COPY app ./app
COPY public ./public
COPY config ./config
EXPOSE 3000
CMD ["php", "-S", "0.0.0.0:3000", "-t", "public", "public/index.php"]
