#!/bin/sh
# Beri tahu Bing/Yandex lewat IndexNow setelah situs terbit: sh kabari-indexnow.sh
curl -s -o /dev/null -w "IndexNow: %{http_code}\n" -H "Content-Type: application/json" https://api.indexnow.org/indexnow -d '{
  "host": "kebun-radjo.vercel.app",
  "key": "be7ab82180a7bdd273d1759af9bef55a",
  "keyLocation": "https://kebun-radjo.vercel.app/be7ab82180a7bdd273d1759af9bef55a.txt",
  "urlList": [
    "https://kebun-radjo.vercel.app/",
    "https://kebun-radjo.vercel.app/en",
    "https://kebun-radjo.vercel.app/alternatif",
    "https://kebun-radjo.vercel.app/en/alternatives",
    "https://kebun-radjo.vercel.app/privasi",
    "https://kebun-radjo.vercel.app/en/privacy"
  ]
}'
