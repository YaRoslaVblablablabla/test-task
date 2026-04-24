FROM php:8.4-fpm

RUN apt-get update && apt-get install -y  \
      libmagickwand-dev --no-install-recommends \
      apt-utils \
      libpq-dev \
      libpng-dev \
      libzip-dev \
      zip unzip \
      libxml2-dev \
      git && \
      docker-php-ext-install pdo_pgsql pgsql && \
      docker-php-ext-install bcmath && \
      docker-php-ext-install gd && \
      docker-php-ext-install zip && \
      docker-php-ext-install xml && \
      apt-get clean && \
      rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*

# Install composer
ENV COMPOSER_ALLOW_SUPERUSER=1

# Вот эта штука исправляет момент со скачиванием Composer на сервере
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

#устанавливаем московское время на сервере, но вообще это необязательно, можно просто в ларавел сменить таймзону
RUN apt-get install tzdata
ENV TZ="Europe/Moscow"

WORKDIR /var/www