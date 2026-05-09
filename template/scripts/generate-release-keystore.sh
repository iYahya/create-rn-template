#!/usr/bin/env bash
set -euo pipefail

# Generates android/keystores/rntemplate-release.keystore and android/keystore.properties.
# Back up the keystore and passwords; loss means you cannot ship updates with the same Play signing key.

ANDROID_DIR="$(cd "$(dirname "$0")/../android" && pwd)"
KEYSTORE_DIR="${ANDROID_DIR}/keystores"
KEYSTORE_FILE="${KEYSTORE_DIR}/rntemplate-release.keystore"
PROPS_FILE="${ANDROID_DIR}/keystore.properties"
ALIAS="rntemplateRelease"

if [[ -f "${KEYSTORE_FILE}" ]]; then
  echo "Already exists: ${KEYSTORE_FILE}"
  echo "Remove it first if you really want a new keystore (you normally should not)."
  exit 1
fi

mkdir -p "${KEYSTORE_DIR}"
PASS="$(openssl rand -hex 24)"

keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore "${KEYSTORE_FILE}" \
  -alias "${ALIAS}" \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -storepass "${PASS}" \
  -keypass "${PASS}" \
  -dname "CN=RN Template, OU=Mobile, O=com.rntemplate.app, L=Unknown, ST=Unknown, C=US"

cat > "${PROPS_FILE}" <<EOF
storeFile=keystores/rntemplate-release.keystore
storePassword=${PASS}
keyPassword=${PASS}
keyAlias=${ALIAS}
EOF

chmod 600 "${PROPS_FILE}" 2>/dev/null || true

echo "Created:"
echo "  ${KEYSTORE_FILE}"
echo "  ${PROPS_FILE} (passwords inside — keep private, back up both files)"
echo ""
echo "Gradle release builds will use this keystore automatically."
