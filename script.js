/* =========================
   SCROLL-BASED SCENE TRIGGER
========================= */
const scenes = document.querySelectorAll('.scene');

const sceneObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

scenes.forEach(scene => sceneObserver.observe(scene));


/* =========================
   PONGAL WISH GENERATOR
========================= */
const nameInput = document.getElementById('nameInput');
const generateBtn = document.getElementById('generateWish');
const wishCard = document.getElementById('wishCard');
const wishText = document.getElementById('wishText');
const copyBtn = document.getElementById('copyWish');

generateBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();

  if (!name) {
    alert('உங்கள் பெயரை உள்ளிடுங்கள் 🙏');
    return;
  }

const wishes = [
  `🌾 இனிய பொங்கல் நல்வாழ்த்துகள் ${name}!\nஉழைப்பும் சந்தோஷமும்\nபொங்கட்டும் உங்கள் வாழ்க்கையில் 🌞`,

  `${name},\n🌾 உழவன் விதைத்த நம்பிக்கை\nஉங்கள் வாழ்க்கையிலும்\nபொங்கட்டும்!\nஇனிய பொங்கல் நல்வாழ்த்துகள்🌞`,

  `🌞 ${name} அவர்களுக்கு\nஉழைப்பின் பலன்\nமகிழ்ச்சியாக மாறும்\nஇனிய பொங்கல் வாழ்த்துகள் 🌾`,

  `🌾 ${name}!\nநிலமும் நம்பிக்கையும்\nஒன்றாகும் நாளே\nபொங்கல்! இனிய பொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌞 இனிய பொங்கல் நல்வாழ்த்துகள் ${name}\nஉழைப்பின் வியர்வை\nவாழ்வின் இனிப்பாக\nமாறட்டும் 🌾`,

  `${name},\nமண்ணை மதித்தவன்\nவாழ்வை மதிப்பான்\nஇனிய பொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌾 உழைப்பை கொண்டாடும்\nஇந்த நாளில்\nஉங்கள் கனவுகளும்\nபொங்கட்டும் ${name}!`,

  `🌞 ${name}\nநன்றி சொல்லும் பண்பே\nநம் மரபு\nஇனிய பொங்கல் நல்வாழ்த்துகள் 🌾`,

  `🌾 பொங்கல் என்பது\nஒரு உணவு அல்ல\nஒரு உணர்வு\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}!`,

  `${name},\nஉழவன் வாழ்ந்தால்\nஉலகம் வாழும்\nஇனிய பொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌞 இனிய பொங்கல் நல்வாழ்த்துகள் ${name}\nஉங்கள் வீட்டில்\nமகிழ்ச்சி\nபொங்கட்டும் ${name}!`,

  `🌾 விதைத்த கனவுகள்\nவிளையும் காலம்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `${name},\nமண் – மனிதன் – மரபு\nஇணையும் திருநாள் பொங்கல் \nஇனிய பொங்கல் நல்வாழ்த்துகள்🌾`,

  `🌞 உழைப்புக்கு\nமரியாதை\nகொடுக்க கற்ற நாள்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `🌾 இனிய பொங்கல் நல்வாழ்த்துகள்\nஉங்கள் வாழ்க்கை\nநிறைவாக\nபொங்கட்டும் ${name}`,

  `${name},\nபசுமை போல\nவாழ்க்கையும்\nபசுமையாய்\nஇனிய பொங்கல் நல்வாழ்த்துகள் 🌾`,

  `🌞 உழவனின்\nவியர்வையில்\nநம் வாழ்வு\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `🌾 பொங்கட்டும்\nசோறு மட்டும் அல்ல\nசந்தோஷமும்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `${name},\nஉழைப்பை\nபோற்றும்\nதமிழர் திருநாள் பொங்கல்\nஇனிய பொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌞 இனிய பொங்கல்நல்வாழ்த்துகள்\nஉங்கள் இல்லத்தில்\nஅமைதி\nநிறையட்டும் ${name}`,

  `🌾 விதை ஒன்று\nவாழ்வு நூறு\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `${name},\nமண்ணோடு\nமனமும்\nஇணையும் நாள்\nபொங்கல் நல்வாழ்த்துகள்🌾`,

  `🌞 உழைப்பின்\nஉண்மை\nஉலகை காப்பது\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `🌾 இனிய பொங்கல் நல்வாழ்த்துகள்\nஉங்கள் கனவுகள்\nவிளையட்டும் ${name}`,

  `${name},\nமண் காக்க\nமரபு காக்க\nபொங்கல் நல்வாழ்த்துகள்🌞`,

  `🌞 வாழ்வில்\nஇனிமை\nநிறையட்டும்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `🌾 பொங்கல்\nநன்றி சொல்லும்\nஒரு அழகான வழி\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `${name},\nஉழைப்பின்\nபெருமை\nஉணரும் நாள்\nபொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌞 இனிய பொங்கல் நல்வாழ்த்துகள்\nஉங்கள் வாழ்க்கை\nஒளியுடன்\nபொங்கட்டும் ${name}`,

  `🌾 விதைத்த நன்மை\nவிளையும் நாள்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `${name},\nதமிழ் மண்\nதமிழ் மனம்\nதமிழ் மரபு\nபொங்கல் நல்வாழ்த்துகள்🌾`,

  `🌞 உழவனுக்கு\nநன்றி\nசொல்லும் திருநாள்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `🌾 இனிய பொங்கல் நல்வாழ்த்துகள்\nஉங்கள் பயணம்\nஇனிதாக\nஇருக்கட்டும் ${name}`,

  `${name},\nமண் வாழ்ந்தால்\nமனிதன் வாழ்வான்\nபொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌞 உழைப்பின்\nஉயிர்\nஉணரும் நாள்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `🌾 பொங்கட்டும்\nஉங்கள் வாழ்வில் நம்பிக்கை\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `${name},\nமண்ணின் வாசனை\nமனதில் நிறையும்\nபொங்கல் நல்வாழ்த்துகள்🌾`,

  `🌞 இனிய பொங்கல் நல்வாழ்த்துகள்\nஉங்கள் இல்லத்தில்\nசெழிப்பு\nநிறையட்டும் ${name}`,

  `🌾 விதை முதல்\nவாழ்வு வரை\nஉழைப்பே பாலம்\n இனிய பொங்கல் நல்வாழ்த்துகள்${name}`,

  `${name},\nஉழைப்பை\nவாழ்வாக்கும்\nதிருநாள்\nபொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌞 இனிய பொங்கல் நல்வாழ்த்துகள்\nஉங்கள் இதயத்தில்\nநன்றி\nபொங்கட்டும் ${name}`,

  `🌾 மண் – மனிதன் –\nமகிழ்ச்சி\nஇணையும் நாள்\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `${name},\nதமிழர் வாழ்வின்\nவேர்\nபொங்கல் நல்வாழ்த்துகள் 🌞`,

  `🌞 இனிய பொங்கல் நல்வாழ்த்துகள்\nஉங்கள் நாள்கள்\nஒளிரட்டும் ${name}`,

  `🌾 உழைப்பு\nஉண்மை\nஉலகின் அழகு\nஇனிய பொங்கல் நல்வாழ்த்துகள் ${name}`,

  `இனிய பொங்கல் நல்வாழ்த்துகள் ${name},\nமண்ணோடு\nமனிதன்\nஇணையும் நாள்\nபொங்கல் 🌾`
];

  const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
  wishText.innerText = randomWish;

  wishCard.classList.remove('hidden');
  wishCard.classList.add('show');
});


/* =========================
   COPY TO CLIPBOARD
========================= */
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(wishText.innerText)
    .then(() => {
      copyBtn.innerText = 'Copied ❤️';
      setTimeout(() => {
        copyBtn.innerText = 'Copy';
      }, 2000);
    })
    .catch(() => {
      alert('Copy செய்ய முடியவில்லை 😢');
    });
});


/* =========================
   POT GLOW ON SCROLL
========================= */
const potSection = document.querySelector('.pongal-pot');
const potSVG = document.querySelector('.pot-svg');

if (potSection && potSVG) {
  const potObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        potSVG.classList.add('glow');
      } else {
        potSVG.classList.remove('glow');
      }
    },
    { threshold: 0.6 }
  );

  potObserver.observe(potSection);
}


/* =========================
   TAMIL WORD DRAW TRIGGER
========================= */

const tamilSection = document.querySelector('.tamil-pride');
const tamilPath = document.getElementById('tamilPath');
const tamilBell = document.getElementById('tamilBell');

let tamilDrawn = false;

const tamilObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting && !tamilDrawn) {
      tamilDrawn = true;

      tamilPath.classList.add('draw');

      tamilPath.addEventListener(
        'animationend',
        () => {
          tamilBell.volume = 0.2;
          tamilBell.play().catch(() => {});
        },
        { once: true }
      );
    }
  },
  { threshold: 0.5 }
);

tamilObserver.observe(tamilSection);
