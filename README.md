DEMO: https://do6r0.github.io/bitcoin-offline-wallet-generator/

# 🛡️ Offline Entropy Generator (Air-Gapped Local TRNG)

An autonomous cryptographic key and Bitcoin address generator that works **100% offline** (air-gapped). The application harvests physical and hardware entropy directly inside your browser, whitens it via SHA-256, and derives keys with zero external dependencies.

---

## ✨ Key Features

* **100% Offline & Zero Dependencies.** All cryptography (SHA-256, HMAC-SHA512, PBKDF2, RIPEMD-160, `secp256k1` elliptic curve math, Base58Check, and Bech32) is implemented in pure vanilla JavaScript alongside the native Web Crypto API.
* **4 Local Entropy Sources:**
  1. **Mouse / Touch Chaos** — Captures cursor/touch coordinates and microsecond timestamps on an interactive canvas (500 events required).
  2. **Screen & Environment Metrics** — Collects display resolution, color depth, `devicePixelRatio`, viewport dimensions, CPU core count, device memory, and timezone offset.
  3. **High-Resolution CPU Jitter** — Measures microsecond execution timing fluctuations (`performance.now()`) during floating-point math loops.
  4. **Hardware OS CSPRNG** — Uses the operating system's cryptographically secure random number generator (`crypto.getRandomValues`).
* **Cryptographic Whitening.** Least Significant Bytes (LSB) are extracted from raw sensor floats, combined with OS CSPRNG and CPU Jitter pools, and hashed with SHA-256 to produce a 256-bit key.
* **BIP39 Seed Phrase Generation.** Converts the 256-bit entropy into a **24-word** mnemonic phrase with a valid BIP39 checksum.
* **HD Wallet Derivation (BIP32 / BIP44 / BIP49 / BIP84).** Derives the first 3 addresses (depth 3) and WIF private keys across major Bitcoin standards:
  * **BIP44** — Legacy P2PKH (`m/44'/0'/0'/0/0..2`)
  * **BIP49** — Nested SegWit P2SH-P2WPKH (`m/49'/0'/0'/0/0..2`)
  * **BIP84** — Native SegWit Bech32 (`m/84'/0'/0'/0/0..2`)
* **Direct Mainnet P2PKH Keys.** Derives both Compressed and Uncompressed Bitcoin addresses and WIF private keys directly from the raw 256-bit HEX key.
* **Single-Page A4 Paper Wallet Print.** Dedicated `@media print` CSS rules strip away UI controls and format keys and addresses cleanly onto a single A4 sheet.
* **Bilingual UI.** Instant language toggle between English (`EN`) and Russian (`RU`).

---

## 📁 Project Structure

```text
├── index.html   # UI layout, entropy source selector, and result tables
├── style.css    # Dark theme styling, responsive grid, and A4 print layout
└── app.js       # Entropy harvesting, BIP39 wordlist, secp256k1 math, and key derivation
```

---

## 🚀 Getting Started

No build tools, Node.js, or local web server required.

1. Clone or download the repository:
   ```bash
   git clone
   ```
2. *(Recommended for maximum security)* Disconnect your device from the internet (Wi-Fi / Ethernet) or transfer the files to an air-gapped machine.
3. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge).

---

## 🛠 Usage

1. Select an entropy source from the dropdown menu (**`[Multi-Stream]`** is selected by default to combine all 4 sources for maximum entropy).
2. If Mouse/Touch entropy is active, move your cursor or swipe inside the dashed pad until the counter reaches `500 / 500 events` — key generation triggers automatically.
3. Copy individual keys or addresses using the **Copy** buttons, or click **🖨️ Print HEX & Addresses** to print a clean A4 paper backup.

---

## ⚠️ Security Disclaimer

* This tool is built for educational purposes and offline key generation.
* When generating keys for real funds, use a clean, malware-free OS, stay completely offline, and clear your clipboard after copying sensitive data.
* Zero data is ever stored in `localStorage`, `cookies`, or transmitted over the network.

_____________________________________________________________________

# 🛡️ Offline Entropy Generator (Air-Gapped Local TRNG)

Автономный криптографический генератор ключей и Bitcoin-адресов, работающий **100% без подключения к интернету** (Air-Gapped). Приложение собирает физическую и аппаратную энтропию непосредственно в браузере, «отбеливает» её через SHA-256 и генерирует ключи без использования сторонних библиотек.

---

## ✨ Ключевые возможности

* **Полная автономность и Zero-Dependencies.** Вся криптография (SHA-256, HMAC-SHA512, PBKDF2, RIPEMD-160, эллиптическая кривая `secp256k1`, Base58Check и Bech32) реализована на чистом JavaScript с использованием встроенного Web Crypto API.
* **4 локальных источника энтропии:**
  1. **Mouse / Touch Chaos** — сбор координат и микросекундных интервалов движения курсора или свайпов на интерактивном холсте (требуется 500 событий).
  2. **Screen & Environment Metrics** — параметры дисплея, глубина цвета, `devicePixelRatio`, размеры окна, количество ядер CPU, объём памяти и часовой пояс.
  3. **High-Resolution CPU Jitter** — замер микросекундных флуктуаций времени выполнения математических вычислений (`performance.now()`).
  4. **Hardware OS CSPRNG** — аппаратный криптографически стойкий генератор случайных чисел ОС (`crypto.getRandomValues`).
* **Криптографическое отбеливание (Whitening).** Из сырых замеров датчиков извлекаются младшие значащие байты (LSB), объединяются в общий пул с CSPRNG и CPU Jitter и хэшируются через SHA-256 в 256-битный ключ.
* **Генерация BIP39 Seed-фразы.** Автоматическое преобразование 256-битной энтропии в мнемоническую фразу из **24 слов** с контрольной суммой по стандарту BIP39.
* **Деривация HD-кошельков (BIP32 / BIP44 / BIP49 / BIP84).** Генерация первых 3 аккаунтов (глубина 3) с приватными ключами в формате WIF для стандартов:
  * **BIP44** — Legacy P2PKH (`m/44'/0'/0'/0/0..2`)
  * **BIP49** — Nested SegWit P2SH-P2WPKH (`m/49'/0'/0'/0/0..2`)
  * **BIP84** — Native SegWit Bech32 (`m/84'/0'/0'/0/0..2`)
* **Прямые ключи Mainnet P2PKH.** Генерация сжатого (Compressed) и несжатого (Uncompressed) адресов и WIF-ключей напрямую из сырого 256-битного HEX.
* **Печать на 1 лист A4.** Встроенные `@media print` стили скрывают интерфейс управления и компактно форматируют ключи и адреса для создания бумажного кошелька на одной странице A4.
* **Двуязычный интерфейс.** Мгновенное переключение между английским (`EN`) и русским (`RU`) языками.

---

## 📁 Структура проекта

```text
├── index.html   # Разметка интерфейса, селектор источников и таблицы результатов
├── style.css    # Тёмная тема оформления, адаптивная сетка и стили печати A4
└── app.js       # Сбор энтропии, словарь BIP39, математика secp256k1 и деривация ключей
```

---

## 🚀 Установка и запуск

Проект не требует сборки, Node.js или локального веб-сервера.

1. Скачайте или клонируйте репозиторий:
   ```bash
   git clone
   ```
2. *(Рекомендуется для безопасности)* Отключите устройство от сети Интернет (Wi-Fi / Ethernet) или перенесите файлы на изолированную (air-gapped) машину.
3. Откройте файл `index.html` в любом современном браузере (Chrome, Firefox, Safari, Edge).

---

## 🛠 Как пользоваться

1. Выберите источник энтропии в выпадающем списке (по умолчанию выбран режим **`[Multi-Stream]`**, объединяющий все 4 источника для максимальной энтропии).
2. Если выбран режим сбора с мыши/тачскрина, хаотично поводите курсором или пальцем внутри пунктирной области до заполнения счётчика (`500 / 500 events`) — генерация запустится автоматически.
3. Скопируйте нужные значения кнопками **Copy / Копировать** или нажмите **🖨️ Print HEX & Addresses** для печати бумажного кошелька на листе A4.

---

## ⚠️ Дисклеймер безопасности

* Инструмент предназначен для образовательных целей и автономной генерации ключей.
* При работе с реальными средствами используйте чистую ОС без вредоносного ПО, отключайте сеть перед генерацией и очищайте буфер обмена после копирования приватных ключей.
* Никакие данные не сохраняются в `localStorage`, `cookies` и не передаются по сети.
