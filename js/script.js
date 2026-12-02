/* ===== HELPER FUNCTIONS ===== */
const $ = (selector) => document.querySelector(selector);
const wikiImg = (file) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=800`;

const fallbackImg = (title, color = "#445") => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <radialGradient id="g" cx=".35" cy=".35">
        <stop offset="0" stop-color="#fff"/>
        <stop offset="1" stop-color="${color}"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="#05081a"/>
    <circle cx="200" cy="200" r="120" fill="url(#g)"/>
    <text x="200" y="370" fill="#9aa6d6" font-size="22" text-anchor="middle" font-family="sans-serif">${title}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const createImage = (src, alt, color) => {
  const image = new Image();
  image.alt = alt;
  image.src = src;
  image.onerror = () => {
    image.onerror = null;
    image.src = fallbackImg(alt, color);
  };
  return image;
};

/* ===== DATA ===== */
const PLANETS = [
  {
    n: "Merkurius",
    c: "#b5a79b",
    r: 4,
    d: 4879,
    day: "59 hari Bumi",
    yr: 88,
    m: "0",
    g: 3.7,
    t: "rata-rata 167 °C",
    f: "Mercury_in_color_-_Prockter07-edit1.jpg",
    x: "Planet terkecil dan terdekat dengan Matahari. Permukaannya berkawah mirip Bulan, dan suhunya berubah drastis antara siang dan malam.",
  },
  {
    n: "Venus",
    c: "#e8c88a",
    r: 7,
    d: 12104,
    day: "243 hari Bumi",
    yr: 225,
    m: "0",
    g: 8.87,
    t: "464 °C",
    f: "Venus-real_color.jpg",
    x: "Planet terpanas karena atmosfer karbon dioksida yang tebal. Venus berputar berlawanan arah dengan kebanyakan planet.",
  },
  {
    n: "Bumi",
    c: "#4c9be8",
    r: 7,
    d: 12742,
    day: "24 jam",
    yr: 365,
    m: "1",
    g: 9.81,
    t: "rata-rata 15 °C",
    f: "The_Earth_seen_from_Apollo_17.jpg",
    x: "Satu-satunya tempat yang kita ketahui memiliki kehidupan. Sekitar 71% permukaannya tertutup air.",
  },
  {
    n: "Mars",
    c: "#d8643c",
    r: 5,
    d: 6779,
    day: "24,6 jam",
    yr: 687,
    m: "2",
    g: 3.71,
    t: "rata-rata -65 °C",
    f: "OSIRIS_Mars_true_color.jpg",
    x: "Planet merah dengan gunung berapi terbesar di Tata Surya, Olympus Mons. Banyak misi robotik sedang menjelajahinya.",
  },
  {
    n: "Jupiter",
    c: "#d9a876",
    r: 14,
    d: 139820,
    day: "9,9 jam",
    yr: 4333,
    m: "95+",
    g: 24.79,
    t: "sekitar -110 °C",
    f: "Jupiter_and_its_shrunken_Great_Red_Spot.jpg",
    x: "Planet terbesar, raksasa gas dengan badai Bintik Merah Raksasa yang sudah berlangsung berabad-abad.",
  },
  {
    n: "Saturnus",
    c: "#e6d29a",
    r: 12,
    d: 116460,
    day: "10,7 jam",
    yr: 10759,
    m: "140+",
    g: 10.44,
    t: "sekitar -140 °C",
    f: "Saturn_during_Equinox.jpg",
    x: "Terkenal karena cincinnya yang indah dari es dan batuan. Massa jenisnya lebih kecil daripada air.",
  },
  {
    n: "Uranus",
    c: "#8fe3e8",
    r: 9,
    d: 50724,
    day: "17,2 jam",
    yr: 30687,
    m: "28",
    g: 8.87,
    t: "sekitar -195 °C",
    f: "Uranus2.jpg",
    x: "Raksasa es yang berputar miring hampir 98 derajat, sehingga seolah menggelinding di orbitnya.",
  },
  {
    n: "Neptunus",
    c: "#4a6cf0",
    r: 9,
    d: 49244,
    day: "16,1 jam",
    yr: 60190,
    m: "16",
    g: 11.15,
    t: "sekitar -200 °C",
    f: "Neptune_Full.jpg",
    x: "Planet terjauh dengan angin tercepat di Tata Surya, melebihi 2.000 km/jam.",
  },
];

const MISSIONS = [
  {
    y: 1957,
    t: "r",
    h: "Sputnik 1",
    x: "Satelit buatan pertama, diluncurkan Uni Soviet.",
  },
  {
    y: 1961,
    t: "b",
    h: "Yuri Gagarin",
    x: "Manusia pertama yang mengorbit Bumi.",
  },
  {
    y: 1969,
    t: "b",
    h: "Apollo 11",
    x: "Neil Armstrong dan Buzz Aldrin mendarat di Bulan.",
  },
  {
    y: 1977,
    t: "r",
    h: "Voyager 1 dan 2",
    x: "Wahana kembar yang kini berada di luar Tata Surya.",
  },
  {
    y: 1990,
    t: "k",
    h: "Teleskop Hubble",
    x: "Mengamati alam semesta dari orbit Bumi selama puluhan tahun.",
  },
  {
    y: 1998,
    t: "b",
    h: "Stasiun Antariksa Internasional",
    x: "Modul pertama diluncurkan. Kini dihuni astronaut secara terus-menerus.",
  },
  {
    y: 2012,
    t: "r",
    h: "Curiosity di Mars",
    x: "Penjelajah seukuran mobil yang mencari tanda kelayakhunian Mars.",
  },
  {
    y: 2021,
    t: "k",
    h: "Teleskop James Webb",
    x: "Teleskop inframerah untuk melihat galaksi paling awal.",
  },
  {
    y: 2023,
    t: "r",
    h: "Chandrayaan-3",
    x: "India mendarat di dekat kutub selatan Bulan.",
  },
];

const GALLERY = [
  [
    "Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg",
    "Pilar Penciptaan",
  ],
  ["Hubble_ultra_deep_field.jpg", "Hubble Ultra Deep Field"],
  ["NASA-Apollo8-Dec24-Earthrise.jpg", "Earthrise, Apollo 8"],
  ["Buzz_salutes_the_U.S._Flag.jpg", "Buzz Aldrin di Bulan"],
  ["Crab_Nebula.jpg", "Nebula Kepiting"],
  ["Saturn_during_Equinox.jpg", "Saturnus saat ekuinoks"],
];

const QUIZ_DATA = [
  ["Planet apa yang paling besar?", ["Saturnus", "Jupiter", "Neptunus"], 1],
  [
    "Planet mana yang dijuluki planet merah?",
    ["Mars", "Venus", "Merkurius"],
    0,
  ],
  [
    "Siapa manusia pertama di Bulan?",
    ["Yuri Gagarin", "Buzz Aldrin", "Neil Armstrong"],
    2,
  ],
  ["Planet terpanas di Tata Surya adalah…", ["Merkurius", "Venus", "Mars"], 1],
  ["Berapa jumlah planet di Tata Surya?", ["8", "9", "7"], 0],
];

const FACTS = [
  "Satu hari di Venus lebih panjang daripada satu tahunnya.",
  "Cahaya Matahari butuh sekitar 8 menit untuk sampai ke Bumi.",
  "Jejak kaki astronaut di Bulan bisa bertahan jutaan tahun karena tidak ada angin.",
  "Di Mars matahari terbenam tampak kebiruan.",
  "Bintang Polaris tampak diam, sehingga dipakai pelaut sebagai penunjuk arah utara.",
];

const MEDIA_SOURCES = [
  {
    n: "Video NASA: Nancy Grace Roman Space Telescope",
    u: "nancy-grace.mp4",
    o: "nancy-grace.mp4",
  },
  {
    n: "Tata Surya 3D (NASA Eyes)",
    u: "https://eyes.nasa.gov/apps/solar-system/",
    o: "https://eyes.nasa.gov/apps/solar-system/",
  },
  {
    n: "Peta bintang (Stellarium)",
    u: "https://stellarium-web.org/",
    o: "https://stellarium-web.org/",
  },
];

/* ===== PLANET EXPLORER ===== */
let selectedPlanet = 2;

function showPlanet(index) {
  selectedPlanet = index;
  const p = PLANETS[index];

  document.querySelectorAll("#ptabs button").forEach((btn, i) => {
    btn.classList.toggle("on", i === index);
  });

  const card = $("#pcard");
  card.innerHTML = "";

  const leftCol = document.createElement("div");
  leftCol.appendChild(createImage(wikiImg(p.f), p.n, p.c));

  const rightCol = document.createElement("div");
  rightCol.innerHTML = `
    <h3>${p.n}</h3>
    <p style="margin:.6rem 0">${p.x}</p>
    <div class="stats">
      <div><small>Diameter</small>${p.d.toLocaleString("id-ID")} km</div>
      <div><small>Lama hari</small>${p.day}</div>
      <div><small>Lama tahun</small>${p.yr.toLocaleString("id-ID")} hari</div>
      <div><small>Bulan</small>${p.m}</div>
      <div><small>Gravitasi</small>${p.g} m/s²</div>
      <div><small>Suhu</small>${p.t}</div>
    </div>
    <small>Ukuran dibanding Jupiter</small>
    <div class="bar"><i style="width:0"></i></div>
    <small>Gravitasi dibanding Bumi</small>
    <div class="bar"><i style="width:0"></i></div>
  `;

  card.append(leftCol, rightCol);

  const bars = rightCol.querySelectorAll(".bar i");
  requestAnimationFrame(() => {
    bars[0].style.width = `${(p.d / 139820) * 100}%`;
    bars[1].style.width = `${Math.min((p.g / 24.79) * 100, 100)}%`;
  });

  calculateWeight();
}

function calculateWeight() {
  const weight = parseFloat($("#kg").value);
  const planet = PLANETS[selectedPlanet];
  $("#kgout").textContent =
    weight > 0
      ? `Di ${planet.n}, Anda terasa seperti ${((weight * planet.g) / 9.81).toFixed(1)} kg`
      : "Masukkan berat badan yang valid.";
}

PLANETS.forEach((planet, i) => {
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = planet.n;
  btn.onclick = () => showPlanet(i);
  $("#ptabs").appendChild(btn);
});

$("#kg").oninput = calculateWeight;

/* ===== GALERI & LIGHTBOX ===== */
let galleryIndex = 0;

GALLERY.forEach((item, i) => {
  const btn = document.createElement("button");
  btn.appendChild(createImage(wikiImg(item[0]), item[1]));

  const caption = document.createElement("span");
  caption.textContent = item[1];
  btn.appendChild(caption);

  btn.onclick = () => openLightbox(i);
  $("#gal").appendChild(btn);
});

function openLightbox(index) {
  galleryIndex = (index + GALLERY.length) % GALLERY.length;
  const imgEl = $("#lbimg");
  const [file, title] = GALLERY[galleryIndex];

  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = fallbackImg(title);
  };
  imgEl.src = wikiImg(file);
  imgEl.alt = title;

  $("#lbcap").textContent = title;
  $("#lb").classList.add("show");
}

$("#lbnext").onclick = () => openLightbox(galleryIndex + 1);
$("#lbprev").onclick = () => openLightbox(galleryIndex - 1);
$("#lbclose").onclick = () => $("#lb").classList.remove("show");

addEventListener("keydown", (e) => {
  if (!$("#lb").classList.contains("show")) return;
  if (e.key === "Escape") $("#lbclose").click();
  if (e.key === "ArrowRight") openLightbox(galleryIndex + 1);
  if (e.key === "ArrowLeft") openLightbox(galleryIndex - 1);
});

/* ===== TIMELINE MISI ===== */
const MISSION_FILTERS = [
  ["all", "Semua"],
  ["b", "Berawak"],
  ["r", "Robotik"],
  ["k", "Teleskop"],
];

function renderTimeline(filter) {
  document.querySelectorAll("#ftabs button").forEach((btn, i) => {
    btn.classList.toggle("on", MISSION_FILTERS[i][0] === filter);
  });

  $("#tl").innerHTML = MISSIONS.filter(
    (m) => filter === "all" || m.t === filter,
  )
    .map(
      (m) => `
      <article>
        <b>${m.y}</b>
        <h3 style="font-size:1.05rem;margin:.2rem 0">${m.h}</h3>
        <p style="color:var(--mut)">${m.x}</p>
      </article>
    `,
    )
    .join("");
}

MISSION_FILTERS.forEach(([key, label]) => {
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = label;
  btn.onclick = () => renderTimeline(key);
  $("#ftabs").appendChild(btn);
});

/* ===== MEDIA TABS (IFRAME) ===== */
function selectMedia(index) {
  document.querySelectorAll("#mtabs button").forEach((btn, i) => {
    btn.classList.toggle("on", i === index);
  });
  $("#frame").src = MEDIA_SOURCES[index].u;
  $("#fout").href = MEDIA_SOURCES[index].o;
}

MEDIA_SOURCES.forEach((media, i) => {
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = media.n;
  btn.onclick = () => selectMedia(i);
  $("#mtabs").appendChild(btn);
});

/* ===== KUIS ===== */
let quizIndex = 0;
let quizScore = 0;

function renderQuiz() {
  const container = $("#quiz");

  if (quizIndex >= QUIZ_DATA.length) {
    const message =
      quizScore === QUIZ_DATA.length
        ? "Sempurna, Anda siap jadi astronaut!"
        : quizScore >= 3
          ? "Bagus! Coba lagi untuk skor penuh."
          : "Pelajari bagian Planet, lalu coba lagi.";

    container.innerHTML = `
      <h3>Skor Anda: ${quizScore} dari ${QUIZ_DATA.length}</h3>
      <p style="margin:.8rem 0">${message}</p>
      <button class="btn pri" id="again">Main lagi</button>
    `;

    $("#again").onclick = () => {
      quizIndex = 0;
      quizScore = 0;
      renderQuiz();
    };
    return;
  }

  const [question, options, answerIdx] = QUIZ_DATA[quizIndex];
  container.innerHTML = `
    <small style="color:var(--mut)">Pertanyaan ${quizIndex + 1} dari ${QUIZ_DATA.length}</small>
    <h3 style="margin:.5rem 0 1rem;font-size:1.1rem">${question}</h3>
  `;

  options.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.textContent = optText;

    btn.onclick = () => {
      container.querySelectorAll(".opt").forEach((b, j) => {
        b.disabled = true;
        if (j === answerIdx) b.classList.add("ok");
      });

      if (i === answerIdx) quizScore++;
      else btn.classList.add("no");

      const nextBtn = document.createElement("button");
      nextBtn.className = "btn pri";
      nextBtn.style.marginTop = "1rem";
      nextBtn.textContent =
        quizIndex === QUIZ_DATA.length - 1
          ? "Lihat skor"
          : "Pertanyaan berikutnya";
      nextBtn.onclick = () => {
        quizIndex++;
        renderQuiz();
      };
      container.appendChild(nextBtn);
    };

    container.appendChild(btn);
  });
}

/* ===== FORM KONTAK, FAKTA & NAVIGASI ===== */
$("#form").onsubmit = (e) => {
  e.preventDefault();
  const name = $("#nm").value.trim();
  const email = $("#em").value.trim();
  const msg = $("#ms").value.trim();

  const isNameValid = name.length >= 2;
  const isEmailValid = /^\S+@\S+\.\S+$/.test(email);
  const isMsgValid = msg.length >= 10;

  $("#e1").textContent = isNameValid ? "" : "Nama minimal 2 huruf.";
  $("#e2").textContent = isEmailValid
    ? ""
    : "Masukkan email yang valid, contoh: nama@mail.com.";
  $("#e3").textContent = isMsgValid ? "" : "Pertanyaan minimal 10 karakter.";
  $("#ok").textContent = "";

  if (isNameValid && isEmailValid && isMsgValid) {
    $("#ok").textContent =
      `Terima kasih, ${name}. Pertanyaan Anda sudah terkirim.`;
    e.target.reset();
  }
};

let factIndex = 0;
$("#fact").textContent = FACTS[0];
$("#nf").onclick = () => {
  factIndex = (factIndex + 1) % FACTS.length;
  $("#fact").textContent = FACTS[factIndex];
};

$("#burger").onclick = () => $("#menu").classList.toggle("open");
document.querySelectorAll("#menu a").forEach((link) => {
  link.onclick = () => $("#menu").classList.remove("open");
});

const navLinks = [...document.querySelectorAll("#menu a")];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("act", link.hash === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);

document.querySelectorAll("section").forEach((sec) => observer.observe(sec));

addEventListener("scroll", () => {
  $("#top").style.display = scrollY > 600 ? "block" : "none";
});
$("#top").onclick = () => scrollTo({ top: 0 });

/* ===== MUSIK LATAR ===== */
(function initAudio() {
  const audio = document.getElementById("bgm");
  const toggleBtn = document.getElementById("snd");
  audio.volume = 0.5;
  audio.loop = true;

  let shouldPlay = true;
  const events = ["pointerdown", "keydown", "touchstart", "click"];

  const updateUI = () => {
    const isPlaying = !audio.paused;
    toggleBtn.innerHTML = isPlaying ? "&#128266;" : "&#128263;";
    toggleBtn.setAttribute("aria-pressed", isPlaying);
    toggleBtn.setAttribute(
      "aria-label",
      isPlaying ? "Matikan musik" : "Nyalakan musik",
    );
  };

  const removeListeners = () => {
    events.forEach((ev) => removeEventListener(ev, armAudio, true));
  };

  function armAudio(ev) {
    if (ev.target.closest && ev.target.closest("#snd")) return;
    if (!shouldPlay) {
      removeListeners();
      return;
    }
    audio
      .play()
      .then(removeListeners)
      .catch(() => {});
  }

  audio.addEventListener("play", updateUI);
  audio.addEventListener("pause", updateUI);
  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  });

  audio
    .play()
    .then(removeListeners)
    .catch(() => {});
  events.forEach((ev) => addEventListener(ev, armAudio, true));

  toggleBtn.onclick = () => {
    if (audio.paused) {
      shouldPlay = true;
      audio.play().catch(() => {});
    } else {
      shouldPlay = false;
      audio.pause();
    }
  };

  updateUI();
})();

/* ===== INISIALISASI HALAMAN ===== */
showPlanet(2);
renderTimeline("all");
selectMedia(0);
renderQuiz();
