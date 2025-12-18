# OpenEMR image configured via env vars. Requires an external MySQL/MariaDB instance.
FROM openemr/openemr:7.0.3

ENV MYSQL_HOST=mariadb.datasalud2.internal \
    MYSQL_ROOT_PASS=root \
    MYSQL_USER=openemr \
    MYSQL_PASS=openemr \
    OE_USER=admin \
    OE_PASS=pass

EXPOSE 80 443

HEALTHCHECK --start-period=3m --interval=1m --timeout=5s --retries=3 \
  CMD curl --fail --insecure --location --silent --show-error https://localhost/ || exit 1
