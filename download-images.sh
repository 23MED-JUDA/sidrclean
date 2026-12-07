#!/usr/bin/env bash
set -euo pipefail

# Run this script from the SIDRCLEAN project root.
# It downloads each required image once into assets/images.

if ! command -v curl >/dev/null 2>&1; then
  echo "خطأ: curl غير مثبت. ثبّته أولاً بالأمر: sudo apt install curl"
  exit 1
fi

mkdir -p assets/images

download_image() {
  local filename="$1"
  local url="$2"
  echo "Downloading: $filename"
  curl --fail --location --silent --show-error --retry 2 "$url" -o "assets/images/$filename"
  test -s "assets/images/$filename"
}

download_image "hero-cleaning.jpg" "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1500&q=88"
download_image "service-home.jpg" "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
download_image "service-sofa.jpg" "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1100&q=85"
download_image "service-carpet.jpg" "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
download_image "feature-home.jpg" "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=88"
download_image "detail-home.jpg" "https://images.unsplash.com/photo-1581578731912-7d5f4f4a5a3a?auto=format&fit=crop&w=1100&q=85"

echo
 echo "تم تنزيل الصور في assets/images بنجاح."
 echo "افتح الموقع من جديد للتأكد من ظهورها."
