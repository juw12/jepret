// "Camera settings": the a6400 set up once for small files that still look good, as a list to tick
// off with the camera in the other hand. Setting names and values are the ones the camera's own menu
// shows (English menu), so they are the same in both languages; only the reasons are translated.
// Video sizes follow the bit-rate: GB per hour = Mbps x 3600 s / 8 bits / 1000 = Mbps x 0.45.

const STORE_KEY = "jepret-camera-done";
const CARD_KEY = "jepret-camera-card";
export const CARD_SIZES = [32, 64, 128, 256];
const DEFAULT_CARD = 128;
// Share of a card's nominal size that ends up as recording time (file system, audio, the camera's
// own reserve). 0.88 reproduces Sony's recording-time table for the a6400 to within a few minutes.
const USABLE_SHARE = 0.88;

/** Size of one hour of video at a bit-rate, in GB. */
export function gbPerHour(mbps) {
  return (mbps * 3600) / 8 / 1000;
}

/** Minutes of video a card holds at a bit-rate, rounded down to 5 minutes. */
export function minutesOnCard(cardGb, mbps) {
  const minutes = ((cardGb * USABLE_SHARE) / gbPerHour(mbps)) * 60;
  return Math.floor(minutes / 5) * 5;
}

// The settings, in the order of the camera's menu. `key` is what the tick is saved under.
const GROUPS = [
  {
    key: "photo",
    rows: [
      { key: "p-format", setting: "File Format", value: "JPEG" },
      { key: "p-quality", setting: "JPEG Quality", value: "Fine" },
      { key: "p-size", setting: "JPEG Image Size", value: "L: 24M" },
      { key: "p-aspect", setting: "Aspect Ratio", value: "3:2" },
      { key: "p-drive", setting: "Drive Mode", value: "Single Shooting" },
    ],
  },
  {
    key: "video",
    rows: [
      { key: "v-pal", setting: "NTSC/PAL Selector", value: "PAL" },
      { key: "v-format", setting: "File Format", value: "XAVC S 4K" },
      { key: "v-record", setting: "Record Setting", value: "25p 60M" },
      { key: "v-proxy", setting: "Proxy Recording", value: "Off" },
      { key: "v-profile", setting: "Picture Profile", value: "Off" },
      { key: "v-steady", setting: "SteadyShot", value: "On" },
    ],
  },
  {
    key: "daily",
    rows: [
      { key: "d-mode", setting: "Mode dial", value: "A (Aperture Priority)" },
      { key: "d-iso", setting: "ISO", value: "ISO AUTO, 100 - 6400" },
      { key: "d-minss", setting: "ISO AUTO Min. SS", value: "Fast" },
      { key: "d-focus", setting: "Focus Mode", value: "Continuous AF (AF-C)" },
      { key: "d-area", setting: "Focus Area", value: "Tracking: Flexible Spot M" },
      { key: "d-face", setting: "Face/Eye AF Set.", value: "Face/Eye Priority in AF: On" },
      { key: "d-style", setting: "Creative Style", value: "Standard" },
      { key: "d-dro", setting: "DRO/Auto HDR", value: "D-Range Opt.: Auto" },
      { key: "d-wb", setting: "White Balance", value: "Auto" },
      { key: "d-memory", setting: "Memory", value: "1 = photo, 2 = video" },
    ],
  },
];

// Video choices for the size list. `mbps` drives the numbers shown.
const SIZES = [
  { key: "default", setting: "XAVC S 4K · 25p 60M", mbps: 60 },
  { key: "casual", setting: "XAVC S HD · 50p 25M", mbps: 25 },
  { key: "smallest", setting: "XAVC S HD · 25p 16M", mbps: 16 },
  { key: "motion", setting: "XAVC S 4K · 25p 100M", mbps: 100 },
];

export const CAMERA = {
  en: {
    title: "Camera settings: a6400, small files, good quality",
    intro: "Set the camera up once and it becomes a point-and-shoot you can just grab. Tick each line when it is set on the camera; the ticks stay on this phone. Names are the ones in the camera's English menu. Written for the Sony a6400 with the 16-50mm kit lens.",
    progress: (done, total) => `${done} of ${total} set on my camera`,
    reset: "Untick all",
    groups: {
      photo: { name: "Photos", where: "MENU › Camera Settings 1 (camera icon 1)" },
      video: { name: "Video", where: "MENU › Camera Settings 2 (camera icon 2); NTSC/PAL Selector is in Setup (toolbox)" },
      daily: { name: "Everyday setup", where: "Mode dial, then MENU › Camera Settings 1" },
    },
    why: {
      "p-format": "RAW is about 24 MB a shot. Switch to RAW & JPEG only for a shoot that matters.",
      "p-quality": "About 6-8 MB a shot. Extra fine is about double, for a difference you will not see.",
      "p-size": "Full resolution: room to crop, and far above Adobe Stock's 4 MP minimum.",
      "p-aspect": "The shape of the sensor, so nothing is cut off.",
      "p-drive": "Continuous shooting fills the card with near-identical frames.",
      "v-pal": "25p and 50p do not flicker under 50 Hz lights (Indonesia). If the camera already offers 25p, leave this alone: switching asks to format the card.",
      "v-format": "The sharpest video this camera makes.",
      "v-record": "About 27 GB an hour. 4K 25p uses the full width of the sensor; 4K 30p crops in about 1.2x.",
      "v-proxy": "Otherwise every clip gets a second file you will not use.",
      "v-profile": "S-Log and HLG only pay off if you colour grade afterwards.",
      "v-steady": "The camera body has no stabiliser; the kit lens (OSS) does.",
      "d-mode": "You choose the f-number, the camera does the rest.",
      "d-iso": "Above ISO 6400 the noise shows.",
      "d-minss": "Keeps the shutter fast enough for people who move.",
      "d-focus": "Focus keeps following while you half-press.",
      "d-area": "Half-press on the subject and focus sticks to it. The best thing about this camera.",
      "d-face": "Subject Detection: Human. Eyes are found by themselves.",
      "d-style": "Natural colour straight out of the camera.",
      "d-dro": "Lifts dark shadows in the JPEG.",
      "d-wb": "Right nearly always; nothing to remember.",
      "d-memory": "Save the photo setup as 1. Turn the dial to Movie, save that as 2. After that: dial to MR, pick 1 or 2, and everything is back.",
    },
    sizesTitle: "How much video fits",
    card: "Memory card",
    sizes: {
      default: "Default",
      casual: "Casual or long clips",
      smallest: "Smallest that still looks fine",
      motion: "Heavy motion only",
    },
    perHour: (gb) => `about ${gb} GB an hour`,
    fits: (time, card) => `about ${time} on ${card} GB`,
    hours: (hours, minutes) => (minutes ? `${hours} h ${minutes} min` : `${hours} h`),
    sizesNote: "An hour of video takes Mbps × 0.45 GB. Times are estimates; the camera shows the real time left on its screen.",
    tipsTitle: "With the kit lens (16-50mm f/3.5-5.6 OSS)",
    tips: [
      "Daylight and scenery: f/5.6 to f/8. The lens is sharpest there.",
      "Indoors and at night: stay at 16mm, where it opens to f/3.5, and walk closer. Zoomed in it drops to f/5.6, which means more noise.",
      "Blurry background: zoom to 50mm, go as close as you can, keep the background far behind the subject.",
      "Video: zoom with the slider on the lens, it moves smoothly. In S or M mode use 1/50 s at 25p.",
    ],
    keepTitle: "Card and phone",
    keep: [
      "Card: a 128 GB U3 / V30 UHS-I card is enough. 100M needs U3. The slot is UHS-I, so a UHS-II card gives nothing extra in the camera.",
      "To the phone (Imaging Edge Mobile or Creators' App): 2M copies for social media, Original for stock.",
      "Delete the rejects the same day. That saves more space than any setting, and Jepret finds them for you.",
    ],
  },
  id: {
    title: "Setelan kamera: a6400, file kecil, kualitas bagus",
    intro: "Atur kamera sekali saja, setelah itu tinggal ambil dan jepret. Centang tiap baris kalau sudah diatur di kamera; centangnya tersimpan di HP ini. Nama setelan sama dengan menu kamera (bahasa Inggris). Ditulis untuk Sony a6400 dengan lensa kit 16-50mm.",
    progress: (done, total) => `${done} dari ${total} sudah diatur di kamera`,
    reset: "Hapus semua centang",
    groups: {
      photo: { name: "Foto", where: "MENU › Camera Settings 1 (ikon kamera 1)" },
      video: { name: "Video", where: "MENU › Camera Settings 2 (ikon kamera 2); NTSC/PAL Selector ada di Setup (ikon kotak alat)" },
      daily: { name: "Setelan harian", where: "Putar mode dial, lalu MENU › Camera Settings 1" },
    },
    why: {
      "p-format": "RAW sekitar 24 MB per foto. Pakai RAW & JPEG hanya untuk pemotretan penting.",
      "p-quality": "Sekitar 6-8 MB per foto. Extra fine kira-kira dua kali lipat, bedanya tidak kelihatan.",
      "p-size": "Resolusi penuh: masih bisa di-crop, dan jauh di atas minimum Adobe Stock 4 MP.",
      "p-aspect": "Bentuk asli sensor, jadi tidak ada yang terpotong.",
      "p-drive": "Mode beruntun memenuhi kartu dengan foto yang hampir sama.",
      "v-pal": "25p dan 50p tidak berkedip di bawah lampu 50 Hz (Indonesia). Kalau kamera sudah menawarkan 25p, biarkan saja: menggantinya akan meminta format kartu.",
      "v-format": "Video paling tajam dari kamera ini.",
      "v-record": "Sekitar 27 GB per jam. 4K 25p memakai lebar sensor penuh; 4K 30p ter-crop sekitar 1,2x.",
      "v-proxy": "Kalau tidak, tiap klip dapat file kedua yang tidak kamu pakai.",
      "v-profile": "S-Log dan HLG hanya berguna kalau kamu mengoreksi warna sesudahnya.",
      "v-steady": "Bodi kamera tidak punya penstabil; lensa kit (OSS) punya.",
      "d-mode": "Kamu pilih angka f, sisanya diatur kamera.",
      "d-iso": "Di atas ISO 6400 noise mulai kelihatan.",
      "d-minss": "Menjaga shutter cukup cepat untuk orang yang bergerak.",
      "d-focus": "Fokus terus mengikuti selama tombol ditekan setengah.",
      "d-area": "Tekan setengah di subjek dan fokus menempel terus. Kelebihan utama kamera ini.",
      "d-face": "Subject Detection: Human. Mata ditemukan sendiri.",
      "d-style": "Warna natural langsung dari kamera.",
      "d-dro": "Mengangkat bayangan gelap di JPEG.",
      "d-wb": "Hampir selalu pas; tidak perlu diingat.",
      "d-memory": "Simpan setelan foto sebagai 1. Putar dial ke Movie, simpan sebagai 2. Setelah itu: dial ke MR, pilih 1 atau 2, semua setelan kembali.",
    },
    sizesTitle: "Berapa banyak video yang muat",
    card: "Kartu memori",
    sizes: {
      default: "Standar",
      casual: "Santai atau klip panjang",
      smallest: "Paling kecil yang masih bagus",
      motion: "Hanya untuk gerakan cepat",
    },
    perHour: (gb) => `sekitar ${String(gb).replace(".", ",")} GB per jam`,
    fits: (time, card) => `sekitar ${time} di ${card} GB`,
    hours: (hours, minutes) => (minutes ? `${hours} jam ${minutes} menit` : `${hours} jam`),
    sizesNote: "Satu jam video memakan Mbps × 0,45 GB. Waktunya perkiraan; kamera menampilkan sisa waktu yang sebenarnya di layar.",
    tipsTitle: "Dengan lensa kit (16-50mm f/3.5-5.6 OSS)",
    tips: [
      "Siang hari dan pemandangan: f/5.6 sampai f/8. Di situ lensa paling tajam.",
      "Dalam ruangan dan malam: tetap di 16mm, di situ bukaannya f/3.5, lalu mendekat. Kalau di-zoom turun ke f/5.6, noise bertambah.",
      "Latar belakang blur: zoom ke 50mm, sedekat mungkin ke subjek, latar belakang jauh di belakangnya.",
      "Video: zoom pakai tuas geser di lensa, gerakannya halus. Di mode S atau M pakai 1/50 detik untuk 25p.",
    ],
    keepTitle: "Kartu dan HP",
    keep: [
      "Kartu: 128 GB U3 / V30 UHS-I sudah cukup. 100M butuh U3. Slot kamera UHS-I, jadi kartu UHS-II tidak menambah apa-apa di kamera.",
      "Ke HP (Imaging Edge Mobile atau Creators' App): salinan 2M untuk media sosial, Original untuk stock.",
      "Hapus foto gagal di hari yang sama. Itu menghemat lebih banyak ruang daripada setelan apa pun, dan Jepret mencarikannya untukmu.",
    ],
  },
};

/** Every tickable setting key, in menu order. */
export function settingKeys() {
  return GROUPS.flatMap((group) => group.rows.map((row) => row.key));
}

function readDone() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    const known = new Set(settingKeys());
    return new Set(Array.isArray(saved) ? saved.filter((key) => known.has(key)) : []);
  } catch {
    return new Set();
  }
}

function readCard() {
  const saved = Number(localStorage.getItem(CARD_KEY));
  return CARD_SIZES.includes(saved) ? saved : DEFAULT_CARD;
}

function element(tag, className, textContent) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

function list(items) {
  const node = element("ul", "cam-list");
  items.forEach((item) => node.appendChild(element("li", "", item)));
  return node;
}

function formatTime(text, totalMinutes) {
  return text.hours(Math.floor(totalMinutes / 60), totalMinutes % 60);
}

/** Render the settings checklist, the video size list and the lens tips; the language is passed in. */
export function renderCamera(container, lang) {
  const text = CAMERA[lang] || CAMERA.en;
  const done = readDone();
  const total = settingKeys().length;
  container.replaceChildren();
  container.className = "camera";

  container.appendChild(element("p", "muted", text.intro));

  const status = element("div", "cam-status");
  const count = element("p", "cam-count");
  count.setAttribute("role", "status");
  const reset = element("button", "secondary", text.reset);
  reset.type = "button";
  status.append(count, reset);
  container.appendChild(status);

  const boxes = [];
  const showCount = () => {
    count.textContent = text.progress(done.size, total);
    reset.hidden = done.size === 0;
  };
  const save = () => {
    localStorage.setItem(STORE_KEY, JSON.stringify([...done]));
    showCount();
  };

  GROUPS.forEach((group) => {
    const labels = text.groups[group.key];
    const section = element("section", "cam-group");
    section.append(element("h4", "", labels.name), element("p", "muted cam-where", labels.where));
    group.rows.forEach((row) => {
      const line = element("label", "cam-row");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = done.has(row.key);
      box.dataset.key = row.key;
      box.addEventListener("change", () => {
        if (box.checked) done.add(row.key);
        else done.delete(row.key);
        save();
      });
      boxes.push(box);
      const body = element("span", "cam-body");
      const head = element("span", "cam-head");
      head.append(element("span", "cam-setting", row.setting), element("strong", "cam-value", row.value));
      body.append(head, element("span", "cam-why", text.why[row.key]));
      line.append(box, body);
      section.appendChild(line);
    });
    container.appendChild(section);
  });

  reset.addEventListener("click", () => {
    done.clear();
    boxes.forEach((box) => {
      box.checked = false;
    });
    save();
  });
  showCount();

  // How much video fits: sizes follow the bit-rate, the card size is the reader's own.
  const sizes = element("section", "cam-group");
  sizes.appendChild(element("h4", "", text.sizesTitle));
  const cardRow = element("div", "cam-card");
  cardRow.setAttribute("role", "group");
  cardRow.setAttribute("aria-label", text.card);
  cardRow.appendChild(element("span", "cam-card-label", text.card));
  let card = readCard();
  const cardButtons = CARD_SIZES.map((size) => {
    const button = element("button", "secondary", `${size} GB`);
    button.type = "button";
    button.dataset.card = String(size);
    button.addEventListener("click", () => {
      card = size;
      localStorage.setItem(CARD_KEY, String(size));
      showSizes();
    });
    cardRow.appendChild(button);
    return button;
  });
  const sizeList = element("ul", "cam-sizes");
  const showSizes = () => {
    cardButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(Number(button.dataset.card) === card));
    });
    sizeList.replaceChildren();
    SIZES.forEach((size) => {
      const item = element("li", "");
      const gb = Math.round(gbPerHour(size.mbps) * 10) / 10;
      const time = formatTime(text, minutesOnCard(card, size.mbps));
      item.append(
        element("span", "cam-use", text.sizes[size.key]),
        element("strong", "cam-value", size.setting),
        element("span", "cam-why", `${text.perHour(gb)} · ${text.fits(time, card)}`)
      );
      sizeList.appendChild(item);
    });
  };
  showSizes();
  sizes.append(cardRow, sizeList, element("p", "muted", text.sizesNote));
  container.appendChild(sizes);

  const tips = element("section", "cam-group");
  tips.append(element("h4", "", text.tipsTitle), list(text.tips));
  const keep = element("section", "cam-group");
  keep.append(element("h4", "", text.keepTitle), list(text.keep));
  container.append(tips, keep);
}
