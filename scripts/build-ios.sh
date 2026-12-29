#!/usr/bin/env bash
# Builds an UNSIGNED iOS .ipa (no Apple developer account, no paid signing).
# Run on macOS with Xcode + xcodegen: bash scripts/build-ios.sh
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(node -p "require('./package.json').version")
WWW=platforms/ios/www
rm -rf "$WWW" && mkdir -p "$WWW"
cp -R index.html privacy.html manifest.webmanifest service-worker.js src content "$WWW/"
cd platforms/ios
export BARNAMALA_VERSION="$VERSION"
xcodegen generate
xcodebuild -project BarnamalaSikai.xcodeproj -scheme BarnamalaSikai -configuration Release \
  -sdk iphoneos -derivedDataPath build CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO \
  CODE_SIGN_IDENTITY="" BARNAMALA_VERSION="$VERSION" build
rm -rf Payload && mkdir Payload
cp -R build/Build/Products/Release-iphoneos/BarnamalaSikai.app Payload/
OUT="../../Barnamala-Sikai-$VERSION-ios-unsigned.ipa"
rm -f "$OUT" && zip -qry "$OUT" Payload
echo "Built $OUT"
