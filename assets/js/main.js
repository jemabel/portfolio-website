/**
 * ==========================================================
 * PORTFOLIO ABEL - MAIN SCRIPT
 * Tactile Button Press Effects, Web Audio Synthesizer,
 * Slide Transitions & Interactive About Me Section
 * ==========================================================
 */

// Web Audio API Synthesizer (Zero external dependencies)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Tactile button click sound (crisp organic tap)
  playPressSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.07);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.07);
    } catch (e) {}
  }

  // 1. Education sound: Inspiring bright two-tone chime (C5 -> E5)
  playEducationSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [
        { freq: 523.25, time: 0, dur: 0.28 },     // C5
        { freq: 659.25, time: 0.09, dur: 0.38 }   // E5
      ];

      notes.forEach(note => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, now + note.time);

        gain.gain.setValueAtTime(0.2, now + note.time);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.time + note.dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + note.time);
        osc.stop(now + note.time + note.dur);
      });
    } catch (e) {}
  }

  // 2. Experience sound: Crisp tactile wooden marimba tap
  playExperienceSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [
        { freq: 349.23, time: 0, dur: 0.15 },     // F4
        { freq: 440.00, time: 0.06, dur: 0.22 },   // A4
        { freq: 523.25, time: 0.12, dur: 0.30 }   // C5
      ];

      notes.forEach(note => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.freq, now + note.time);

        gain.gain.setValueAtTime(0.18, now + note.time);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.time + note.dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + note.time);
        osc.stop(now + note.time + note.dur);
      });
    } catch (e) {}
  }

  // 3. Skills sound: Sparkling magical star chime arpeggio
  playSkillsSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [
        { freq: 587.33, time: 0, dur: 0.20 },     // D5
        { freq: 739.99, time: 0.06, dur: 0.22 },   // F#5
        { freq: 880.00, time: 0.12, dur: 0.28 },   // A5
        { freq: 1174.66, time: 0.18, dur: 0.40 }  // D6
      ];

      notes.forEach(note => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, now + note.time);

        gain.gain.setValueAtTime(0.15, now + note.time);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + note.time + note.dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + note.time);
        osc.stop(now + note.time + note.dur);
      });
    } catch (e) {}
  }

  // Polka dot pop sound
  playPopSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      const startFreq = 650 + Math.random() * 250;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.6, now + 0.06);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) {}
  }

  // 4. Project hover sound: gentle crystal bubble pop
  playProjectHoverSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.05);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {}
  }

  // 5. Project click sound: bright cheerful three-tone chime
  playProjectClickSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [
        { freq: 440.00, time: 0, dur: 0.15 },    // A4
        { freq: 554.37, time: 0.05, dur: 0.18 },  // C#5
        { freq: 659.25, time: 0.10, dur: 0.28 }   // E5
      ];

      notes.forEach(note => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.freq, now + note.time);

        gain.gain.setValueAtTime(0.18, now + note.time);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.time + note.dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + note.time);
        osc.stop(now + note.time + note.dur);
      });
    } catch (e) {}
  }

  // 6. Camera shutter sound
  playCameraShutterSound() {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Click 1 (Mirror up)
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(320, now);
      osc1.frequency.exponentialRampToValueAtTime(120, now + 0.04);
      gain1.gain.setValueAtTime(0.3, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.04);

      // Click 2 (Shutter curtain)
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(680, now + 0.05);
      osc2.frequency.exponentialRampToValueAtTime(180, now + 0.12);
      gain2.gain.setValueAtTime(0.25, now + 0.05);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start(now + 0.05);
      osc2.stop(now + 0.12);
    } catch (e) {}
  }

  // 7. Countdown beep
  playCountdownBeep(isFinal = false) {
    if (!this.enabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isFinal ? 880 : 587.33, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {}
  }
}

// Global Audio Engine Instance
window.AudioEngine = new SoundEngine();

// Global Tab Selection for About Me (Education, Experience, Skills)
window.selectAboutTab = function(category, playSound = true) {
  const categories = ['education', 'experience', 'skills'];

  // 1. Update Buttons
  categories.forEach(cat => {
    const btn = document.getElementById('btn-' + cat);
    const panel = document.getElementById('panel-' + cat);
    const isSelected = (cat === category);

    if (btn) {
      btn.classList.toggle('is-active', isSelected);
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-expanded', isSelected ? 'true' : 'false');
    }

    if (panel) {
      if (isSelected) {
        panel.classList.add('is-active');
        panel.style.display = 'block';
      } else {
        panel.classList.remove('is-active');
        panel.style.display = 'none';
      }
    }
  });

  // 2. Play sound effects
  if (playSound && window.AudioEngine) {
    if (category === 'education') {
      window.AudioEngine.playEducationSound();
    } else if (category === 'experience') {
      window.AudioEngine.playExperienceSound();
    } else if (category === 'skills') {
      window.AudioEngine.playSkillsSound();
    } else {
      window.AudioEngine.playPressSound();
    }
  }

  // 3. Reset scroll position and update indicator
  const cardScroll = document.getElementById('about-card-scroll');
  if (cardScroll) {
    cardScroll.scrollTop = 0;
  }
  if (typeof window.updateScrollIndicator === 'function') {
    window.updateScrollIndicator();
  }
};

// Data for About Me Detail Cards (Identik dengan isi education.png & pencet education.png)
const ABOUT_DATA = {
  education: {
    html: `
      <div class="timeline-wrap">
        <div class="timeline-line"></div>
        
        <!-- 1. Elementary School -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">Elementary School</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-year">2012-2013</span>
              <span class="timeline-desc">Smart school | Kendari, Indonesia</span>
            </div>
            <div class="timeline-entry">
              <span class="timeline-year">2013-2014</span>
              <span class="timeline-desc">Marsudirini | Jakarta, Indonesia</span>
            </div>
            <div class="timeline-entry">
              <span class="timeline-year">2014-2017</span>
              <span class="timeline-desc">Kalam Kudus | Batam, Indonesia</span>
            </div>
            <div class="timeline-entry">
              <span class="timeline-year">2017-2018</span>
              <span class="timeline-desc">Xaverius | Kuala tungkal, Jambi, Indonesia</span>
            </div>
          </div>
        </div>

        <!-- 2. Middle School -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">Middle School</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-year">2018-2019</span>
              <span class="timeline-desc">Xaverius | Kuala tungkal, Jambi, Indonesia</span>
            </div>
            <div class="timeline-entry">
              <span class="timeline-year">2019-2021</span>
              <span class="timeline-desc">Xaverius 1 | Jambi, Indonesia</span>
            </div>
          </div>
        </div>

        <!-- 3. High School -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">High School</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-year">2021-2024</span>
              <span class="timeline-desc">UPH College | Tangerang, Indonesia</span>
            </div>
          </div>
        </div>

        <!-- 4. University -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">University</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-year">2024-Now</span>
              <span class="timeline-desc">Universitas Pelita Harapan | Tangerang, Indonesia</span>
            </div>
          </div>
        </div>

      </div>
    `
  },
  experience: {
    html: `
      <div class="timeline-wrap">
        <div class="timeline-line"></div>
        
        <!-- 1. High School -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">High School</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-year">2023</span>
              <span class="timeline-desc">Internship - Two Rubber, Graphic Designer</span>
            </div>
            <div class="timeline-entry">
              <span class="timeline-year">2024</span>
              <span class="timeline-desc">Internship - Social Bread, Graphic Designer</span>
            </div>
          </div>
        </div>

        <!-- 2. University -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">University</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-year">2025</span>
              <span class="timeline-desc">Reforma 2025 - Publication</span>
              <span class="timeline-desc">DKV Craft, Welcoming New Students '25 - Design</span>
              <span class="timeline-desc">DKV Play - Design</span>
            </div>
            <div class="timeline-entry">
              <span class="timeline-year">2026</span>
              <span class="timeline-desc">Reforma 2026 - Design & Publication</span>
              <span class="timeline-desc">DKV Story, Welcoming new students '26 - Design</span>
              <span class="timeline-desc">DKV Awards 2026 - Decor</span>
            </div>
          </div>
        </div>

      </div>
    `
  },
  skills: {
    html: `
      <div class="timeline-wrap">
        <div class="timeline-line"></div>
        
        <!-- 1. Design Skills -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">Design Skills</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-year">Graphic Design</span>
              <span class="timeline-desc">- Brand Identity Design</span>
              <span class="timeline-desc">- Packaging Design</span>
              <span class="timeline-desc">- Illustration</span>
            </div>
          </div>
        </div>

        <!-- 2. Soft Skills -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">Soft Skills</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-desc">- Creative Thinking</span>
              <span class="timeline-desc">- Teamwork</span>
              <span class="timeline-desc">- Adaptability</span>
              <span class="timeline-desc">- Open-mindedness</span>
            </div>
          </div>
        </div>

        <!-- 3. Software Skills -->
        <div class="timeline-group">
          <div class="timeline-dot"></div>
          <h4 class="timeline-category">Software Skills</h4>
          <div class="timeline-entries">
            <div class="timeline-entry">
              <span class="timeline-desc">- Adobe Illustrator</span>
              <span class="timeline-desc">- Adobe Photoshop</span>
              <span class="timeline-desc">- Adobe InDesign</span>
            </div>
          </div>
        </div>

      </div>
    `
  }
};

// DOM Controller
document.addEventListener('DOMContentLoaded', () => {
  const navButtons = document.querySelectorAll('.nav-btn');
  const logoLink = document.getElementById('brand-logo');
  const slideHome = document.getElementById('slide-home');
  const slideAbout = document.getElementById('slide-about');
  const slideProject = document.getElementById('slide-project');
  const slideGraphicDesign = document.getElementById('slide-graphic-design');
  const slideIllustration = document.getElementById('slide-illustration');
  const slide3dModelling = document.getElementById('slide-3d-modelling');
  const slideGroupWorks = document.getElementById('slide-group-works');
  const slidePlayground = document.getElementById('slide-playground');
  const slideContact = document.getElementById('slide-contact');
  const btnHome = document.getElementById('btn-home');
  const btnAbout = document.getElementById('btn-about');
  const btnProject = document.getElementById('btn-project');
  const btnPlayground = document.getElementById('btn-playground');
  const btnContact = document.getElementById('btn-contact');

  let currentPage = 'home';
  const pageOrder = ['home', 'about', 'project', 'graphic-design', 'illustration', '3d-modelling', 'group-works', 'playground', 'contact'];

  // ==========================================================
  // GOOGLE ANALYTICS 4 (GA4) PAGE_VIEW TRACKER (Measurement ID: G-CQXCT2996J)
  // Memantau perpindahan seluruh halaman utama, kategori project, dan detail karya
  // ==========================================================
  const GA_MEASUREMENT_ID = 'G-CQXCT2996J';
  const gaPageTitles = {
    home: 'Portfolio Abel - Home',
    about: 'Portfolio Abel - About Me',
    project: 'Portfolio Abel - Project',
    'graphic-design': 'Portfolio Abel - Project / Graphic Design',
    illustration: 'Portfolio Abel - Project / Illustration',
    '3d-modelling': 'Portfolio Abel - Project / 3D Modelling',
    'group-works': 'Portfolio Abel - Project / Group Works',
    playground: 'Portfolio Abel - Playground Photobooth',
    contact: 'Portfolio Abel - Contact Me'
  };

  function trackGA4PageView(virtualPath, pageTitle) {
    if (typeof window.gtag !== 'function') return;
    const basePath = (window.location.pathname || '/').replace(/\/index\.html$/i, '').replace(/\/$/, '');
    const cleanVirtual = virtualPath.startsWith('/') ? virtualPath : `/${virtualPath}`;
    const fullPath = `${basePath}${cleanVirtual}` || '/';
    const fullLocation = `${window.location.origin}${fullPath}`;

    window.gtag('event', 'page_view', {
      send_to: GA_MEASUREMENT_ID,
      page_title: pageTitle || document.title,
      page_path: fullPath,
      page_location: fullLocation
    });
  }

  const polkaCanvas = document.getElementById('polka-canvas');

  // Background Blur Control: rada blur saat membuka menu, jernih saat di beranda
  function setBackgroundBlur(enable) {
    if (enable) {
      document.body.classList.add('has-blurred-bg');
      if (polkaCanvas) polkaCanvas.classList.add('is-blurred');
    } else {
      document.body.classList.remove('has-blurred-bg');
      if (polkaCanvas) polkaCanvas.classList.remove('is-blurred');
    }
  }

  // Function to switch slides with smooth transitions
  function switchPage(targetPage) {
    if (currentPage === targetPage) return;
    const oldIdx = pageOrder.indexOf(currentPage);
    const newIdx = pageOrder.indexOf(targetPage);
    const isMovingForward = newIdx > oldIdx;
    
    currentPage = targetPage;

    // Background blur: blur saat membuka menu (about, project, illustration, playground, contact), jernih saat di home
    setBackgroundBlur(targetPage !== 'home');

    // Toggle home button: filled icon when home, outline icon when other page
    if (btnHome) {
      if (targetPage === 'home') {
        btnHome.classList.remove('is-inactive');
      } else {
        btnHome.classList.add('is-inactive');
      }
    }

    // 1. Update Navigation Buttons Active State
    const isProjectSection = (targetPage === 'project' || targetPage === 'graphic-design' || targetPage === 'illustration' || targetPage === '3d-modelling' || targetPage === 'group-works');
    document.body.classList.toggle('is-project-page', isProjectSection);

    navButtons.forEach(btn => btn.classList.remove('is-active'));
    if (targetPage === 'home' && btnHome) btnHome.classList.add('is-active');
    if (targetPage === 'about' && btnAbout) btnAbout.classList.add('is-active');
    if (isProjectSection && btnProject) {
      btnProject.classList.add('is-active');
    }
    if (targetPage === 'playground' && btnPlayground) {
      btnPlayground.classList.add('is-active');
    }
    if (targetPage === 'contact' && btnContact) {
      btnContact.classList.add('is-active');
    }

    // 2. Animate all slides
    const allSlides = {
      home: slideHome,
      about: slideAbout,
      project: slideProject,
      'graphic-design': slideGraphicDesign,
      illustration: slideIllustration,
      '3d-modelling': slide3dModelling,
      'group-works': slideGroupWorks,
      playground: slidePlayground,
      contact: slideContact
    };

    Object.keys(allSlides).forEach(pageKey => {
      const slide = allSlides[pageKey];
      if (!slide) return;

      if (pageKey === targetPage) {
        slide.classList.remove('slide-exit', 'slide-exit-left', 'slide-exit-right');
        slide.classList.add('is-active');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.classList.remove('is-active');
        slide.classList.remove('slide-exit', 'slide-exit-left', 'slide-exit-right');
        if (isMovingForward) {
          slide.classList.add('slide-exit-left');
        } else {
          slide.classList.add('slide-exit-right');
        }
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    if (targetPage === 'about') {
      window.selectAboutTab('education', false);
    } else if (targetPage === 'graphic-design') {
      if (typeof window.showGraphicDesignGrid === 'function') {
        window.showGraphicDesignGrid();
      }
    } else if (targetPage === 'illustration') {
      if (typeof window.showIllustrationGrid === 'function') {
        window.showIllustrationGrid();
      }
    } else if (targetPage === '3d-modelling') {
      if (typeof window.showModelingGrid === 'function') {
        window.showModelingGrid();
      }
    } else if (targetPage === 'group-works') {
      if (typeof window.showGroupWorksGrid === 'function') {
        window.showGroupWorksGrid();
      }
    } else if (targetPage === 'playground') {
      if (typeof window.startPhotoboothCamera === 'function') {
        window.startPhotoboothCamera();
      }
    }

    // Matikan kamera photobooth jika berpindah dari playground ke halaman lain untuk hemat daya & privasi
    if (oldIdx !== -1 && pageOrder[oldIdx] === 'playground' && targetPage !== 'playground') {
      if (typeof window.stopPhotoboothCamera === 'function') {
        window.stopPhotoboothCamera();
      }
    }

    // Kirim event page_view ke Google Analytics 4 saat pengunjung berpindah halaman
    const virtualPathMap = {
      home: '/',
      about: '/about-me',
      project: '/project',
      'graphic-design': '/project/graphic-design',
      illustration: '/project/illustration',
      '3d-modelling': '/project/3d-modelling',
      'group-works': '/project/group-works',
      playground: '/playground',
      contact: '/contact-me'
    };
    trackGA4PageView(
      virtualPathMap[targetPage] || `/${targetPage}`,
      gaPageTitles[targetPage] || `Portfolio Abel - ${targetPage}`
    );
  }

  // Handle Logo Click (Go to Home)
  if (logoLink) {
    logoLink.addEventListener('pointerdown', () => {
      window.AudioEngine.playPressSound();
    });
    logoLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchPage('home');
    });
  }

  // Handle All Navigation Buttons
  navButtons.forEach(btn => {
    // Tactile Pointer Down
    btn.addEventListener('pointerdown', () => {
      btn.classList.add('pressed');
      window.AudioEngine.playPressSound();
    });

    const releasePress = () => btn.classList.remove('pressed');
    btn.addEventListener('pointerup', releasePress);
    btn.addEventListener('pointerleave', releasePress);
    btn.addEventListener('pointercancel', releasePress);

    // Click handler
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.getAttribute('data-target');
      if (target === 'about') {
        switchPage('about');
      } else if (target === 'home') {
        switchPage('home');
      } else if (target === 'project') {
        switchPage('project');
      } else if (target === 'playground') {
        switchPage('playground');
      } else if (target === 'contact') {
        switchPage('contact');
      } else {
        navButtons.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (btnHome) btnHome.classList.add('is-inactive');
        setBackgroundBlur(true);
      }
    });
  });

  // Set initial active state to Home
  if (btnHome) {
    btnHome.classList.add('is-active');
    // Home starts active, so show filled house (remove is-inactive)
    btnHome.classList.remove('is-inactive');
  }

  // ==========================================================
  // INTERACTIVE CONTACT ME FOLDER & SLIDING YELLOW CARD
  // ==========================================================
  const contactFolder = document.getElementById('contact-folder-wrapper');
  const contactCard = document.getElementById('contact-yellow-card');

  if (contactFolder && contactCard) {
    let leaveTimer = null;

    const openCard = () => {
      if (leaveTimer) {
        clearTimeout(leaveTimer);
        leaveTimer = null;
      }
      contactFolder.classList.add('is-open');
    };

    const scheduleClose = (e) => {
      const nextTarget = e.relatedTarget;
      // Jangan tutup jika kursor masih di dalam area folder ataupun kertas kuning
      if (nextTarget && (contactFolder.contains(nextTarget) || contactCard.contains(nextTarget))) {
        return;
      }
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        contactFolder.classList.remove('is-open');
      }, 80);
    };

    contactFolder.addEventListener('mouseenter', openCard);
    contactFolder.addEventListener('mouseleave', scheduleClose);
    contactCard.addEventListener('mouseenter', openCard);
    contactCard.addEventListener('mouseleave', scheduleClose);

    // Support touch devices (klik / sentuh folder untuk mengeluarkan kertas)
    contactFolder.addEventListener('click', (e) => {
      // Jika pengguna menekan link (Instagram/Email), biarkan link bekerja tanpa toggle
      if (e.target.closest('a')) return;
      contactFolder.classList.toggle('is-open');
    });
  }

  // ==========================================================
  // ABOUT ME 3 ACTION BUTTONS (Education, Experience, Skills)
  // ==========================================================
  const actionButtons = document.querySelectorAll('.about-pill-btn');
  const cardScroll = document.getElementById('about-card-scroll');
  const scrollIndicator = document.getElementById('scroll-indicator');

  window.updateScrollIndicator = function() {
    if (!cardScroll || !scrollIndicator) return;
    const canScroll = cardScroll.scrollHeight > cardScroll.clientHeight + 10;
    const isAtBottom = cardScroll.scrollTop + cardScroll.clientHeight >= cardScroll.scrollHeight - 16;
    
    if (canScroll && !isAtBottom) {
      scrollIndicator.classList.remove('is-hidden');
    } else {
      scrollIndicator.classList.add('is-hidden');
    }
  };

  if (cardScroll) {
    cardScroll.addEventListener('scroll', window.updateScrollIndicator);
  }

  // Backwards compatibility alias
  window.selectCategory = window.selectAboutTab;

  actionButtons.forEach(btn => {
    btn.addEventListener('pointerdown', (e) => {
      btn.classList.add('is-pressed');
      createButtonRipple(e, btn);
    });

    const release = () => btn.classList.remove('is-pressed');
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointerleave', release);
    btn.addEventListener('pointercancel', release);

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const category = btn.getAttribute('data-category');
      window.selectAboutTab(category, true);
    });
  });

  // Initial render for Education tab
  window.selectAboutTab('education', false);

  // ==========================================================
  // ABOUT ME INTERACTIVE AVATAR TOGGLE (Ilustrasi <-> Foto Asli + Magical Sparkle Transition)
  // ==========================================================
  const avatarFrame = document.getElementById('about-avatar-frame') || document.querySelector('.about-avatar-frame');
  const avatarIllusImg = document.getElementById('about-avatar-illus');
  const avatarRealImg = document.getElementById('about-avatar-real');
  const avatarSparkleLayer = document.getElementById('about-sparkle-layer');
  let isShowingRealPhoto = false;

  // Preload kedua gambar agar pergantian selalu instan dan halus
  ['assets/image/foto abel.png', 'assets/image/foto-abel.png'].forEach(src => {
    const preload = new Image();
    preload.src = src;
  });

  function spawnAvatarSparkles() {
    if (!avatarSparkleLayer) return;

    // Bersihkan sisa elemen sparkle lama sebelum memunculkan kilauan baru
    avatarSparkleLayer.innerHTML = '';

    // Palet warna bintang kecil: putih, kuning muda, dan pink sesuai identitas visual website
    const palette = [
      { color: '#ffffff', glow: 'rgba(255, 255, 255, 0.95)' },
      { color: '#ffeb97', glow: 'rgba(255, 235, 151, 0.92)' },
      { color: '#ec008c', glow: 'rgba(236, 0, 140, 0.78)' },
      { color: '#ff85c8', glow: 'rgba(255, 133, 200, 0.88)' },
      { color: '#fff6cc', glow: 'rgba(255, 246, 204, 0.95)' }
    ];

    // Posisi melingkar di sekitar bingkai oval foto (agar meriah dan magical namun tidak menutupi wajah di tengah)
    const count = 14;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'about-sparkle-star';

      const baseAngle = (i / count) * Math.PI * 2;
      const jitterAngle = baseAngle + (Math.random() - 0.5) * 0.28;
      // Radius antara 35% s/d 47% dari tengah bingkai sehingga berada di sekeliling foto & frame
      const radiusX = 35 + Math.random() * 12;
      const radiusY = 36 + Math.random() * 12;

      const sx = 50 + Math.cos(jitterAngle) * radiusX;
      const sy = 50 + Math.sin(jitterAngle) * radiusY;

      const driftDist = 14 + Math.random() * 20;
      const sdx = Math.cos(jitterAngle) * driftDist;
      const sdy = Math.sin(jitterAngle) * driftDist - (4 + Math.random() * 6);

      const size = Math.round(16 + Math.random() * 15);
      const delay = Math.round(Math.random() * 120);
      const duration = Math.round(560 + Math.random() * 200);
      const theme = palette[i % palette.length];

      star.style.setProperty('--sx', `${sx.toFixed(1)}%`);
      star.style.setProperty('--sy', `${sy.toFixed(1)}%`);
      star.style.setProperty('--sdx', `${sdx.toFixed(1)}px`);
      star.style.setProperty('--sdy', `${sdy.toFixed(1)}px`);
      star.style.setProperty('--ssize', `${size}px`);
      star.style.setProperty('--sdelay', `${delay}ms`);
      star.style.setProperty('--sdur', `${duration}ms`);
      star.style.setProperty('--scolor', theme.color);
      star.style.setProperty('--sglow', theme.glow);

      star.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 1 C13.1 7.4 16.6 10.9 23 12 C16.6 13.1 13.1 16.6 12 23 C10.9 16.6 7.4 13.1 1 12 C7.4 10.9 10.9 7.4 12 1 Z"/>
        </svg>
      `;

      avatarSparkleLayer.appendChild(star);
    }
  }

  function toggleAboutAvatarPhoto() {
    if (!avatarFrame) return;

    isShowingRealPhoto = !isShowingRealPhoto;

    // 1. Munculkan animasi sparkle di sekitar foto setiap kali diklik
    spawnAvatarSparkles();

    // 2. Efek suara playful & sedikit gerak membal
    if (window.AudioEngine) {
      window.AudioEngine.playSkillsSound();
    }
    avatarFrame.style.transform = 'scale(1.035) rotate(-1.2deg)';
    setTimeout(() => {
      avatarFrame.style.transform = '';
    }, 280);

    // 3. Ganti gambar antara Ilustrasi (foto abel.png) dan Foto Asli (foto-abel.png) dengan transisi halus
    if (avatarIllusImg && avatarRealImg) {
      avatarIllusImg.classList.toggle('is-visible', !isShowingRealPhoto);
      avatarRealImg.classList.toggle('is-visible', isShowingRealPhoto);
    }
    avatarFrame.setAttribute('aria-pressed', isShowingRealPhoto ? 'true' : 'false');
  }

  if (avatarFrame) {
    avatarFrame.addEventListener('click', (e) => {
      e.preventDefault();
      toggleAboutAvatarPhoto();
    });

    avatarFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAboutAvatarPhoto();
      }
    });
  }

  // Tactile Ink Ripple Effect
  function createButtonRipple(e, element) {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 1.4;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.position = 'absolute';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.borderRadius = '50%';
    ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.opacity = '1';
    ripple.style.pointerEvents = 'none';
    ripple.style.transition = 'transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.35s ease-out';

    // Jangan ubah posisi elemen yang sudah absolute/fixed (mis. tombol X & hati) agar tidak pindah tempat
    if (getComputedStyle(element).position === 'static') {
      element.style.position = 'relative';
    }
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    requestAnimationFrame(() => {
      ripple.style.transform = 'scale(1)';
      ripple.style.opacity = '0';
    });

    setTimeout(() => {
      ripple.remove();
    }, 380);
  }

  // Sound Toggle Control (Ikon Speaker Sound On / Sound Off)
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  if (soundToggleBtn) {
    const syncSoundIconState = () => {
      const isEnabled = Boolean(window.AudioEngine && window.AudioEngine.enabled);
      soundToggleBtn.classList.toggle('is-muted', !isEnabled);
      soundToggleBtn.setAttribute('aria-pressed', isEnabled ? 'true' : 'false');
      soundToggleBtn.setAttribute('aria-label', isEnabled ? 'Matikan Suara (Sound On)' : 'Nyalakan Suara (Sound Off)');
    };

    syncSoundIconState();

    soundToggleBtn.addEventListener('click', () => {
      window.AudioEngine.enabled = !window.AudioEngine.enabled;
      if (window.AudioEngine.enabled) {
        window.AudioEngine.playPressSound();
      }
      syncSoundIconState();
    });
  }

  // ==========================================================
  // PROJECT PAGE 4 INTERACTIVE BUTTONS
  // (Graphic design, Illustration, 3D Modelling, Group Works)
  // Blur / Sharp Hover effect & Audio feedback
  // ==========================================================
  const projectGrid = document.getElementById('project-grid');
  const projectCards = document.querySelectorAll('.project-card');

  let lastHoverSoundTime = 0;

  projectCards.forEach(card => {
    // Sound & focus on mouseenter
    card.addEventListener('mouseenter', () => {
      const now = Date.now();
      if (now - lastHoverSoundTime > 110 && window.AudioEngine) {
        window.AudioEngine.playProjectHoverSound();
        lastHoverSoundTime = now;
      }
      if (projectGrid) projectGrid.classList.add('has-focused-card');
      card.classList.add('is-focused');
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-focused');
      if (projectGrid) projectGrid.classList.remove('has-focused-card');
    });

    // Keyboard focus & blur
    card.addEventListener('focus', () => {
      if (projectGrid) projectGrid.classList.add('has-focused-card');
      card.classList.add('is-focused');
      if (window.AudioEngine) window.AudioEngine.playProjectHoverSound();
    });

    card.addEventListener('blur', () => {
      card.classList.remove('is-focused');
      if (projectGrid) projectGrid.classList.remove('has-focused-card');
    });

    // Touch interaction for mobile/tablet
    card.addEventListener('touchstart', () => {
      projectCards.forEach(c => c.classList.remove('is-focused'));
      if (projectGrid) projectGrid.classList.add('has-focused-card');
      card.classList.add('is-focused');
    }, { passive: true });

    // Tactile Pointer Down & Click
    card.addEventListener('pointerdown', (e) => {
      card.classList.add('is-pressed');
      createButtonRipple(e, card);
    });

    const releaseCard = () => card.classList.remove('is-pressed');
    card.addEventListener('pointerup', releaseCard);
    card.addEventListener('pointercancel', releaseCard);

    card.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) {
        window.AudioEngine.playProjectClickSound();
      }
      const projName = card.getAttribute('data-project');
      if (projName === 'graphic-design') {
        switchPage('graphic-design');
      } else if (projName === 'illustration') {
        switchPage('illustration');
      } else if (projName === '3d-modelling') {
        switchPage('3d-modelling');
      } else if (projName === 'group-works') {
        switchPage('group-works');
      }
    });
  });

  // Tombol Navigasi ke Contact Me pada Halaman Utama Project & Seluruh Halaman/Detail Karya Project
  const projectContactButtons = document.querySelectorAll('.btn-project-contact');
  projectContactButtons.forEach(btn => {
    btn.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      switchPage('contact');
    });
  });

  // ==========================================================
  // ILLUSTRATION DETAIL & GALLERY PAGE
  // Sub-views: 'grid' (4 karya) & 'detail' (tampilan poster & deskripsi)
  // Urutan terjaga persis:
  // 0: Byurger (tombol 14)
  // 1: Pecel Lele (tombol 15)
  // 2: Komisi Orang & Anjing (tombol 16)
  // 3: Mitos Nasi (tombol 17)
  // ==========================================================
  const illustrationData = [
    {
      id: 'byurger',
      title: 'Illustrasi poster Byurger',
      desc: 'Pada pertengahan tahun 2023, saat masa kenaikan kelas dari kelas 11 ke kelas 12, saya berkesempatan untuk menjalani magang di sebuah agensi bernama Two Rubber. Salah satu proyek yang saya kerjakan selama magang adalah proyek untuk restoran Byurger, di mana saya bertanggung jawab membuat ilustrasi burger yang digunakan sebagai elemen visual utama dalam poster promosi restoran tersebut.',
      image: 'assets/image/byurger_poster_detail.png',
      alt: 'Illustrasi poster Byurger',
      instagramUrl: 'https://www.instagram.com/byurgerjkt?psln=MXYwcWd4enptbHZlYg==',
      instagramLabel: 'Visit Instagram'
    },
    {
      id: 'pecel-lele',
      title: 'Illustrasi Makan Pecel Lele',
      desc: 'Dalam ilustrasi ini, saya mengangkat salah satu kebiasaan masyarakat Indonesia, yaitu menikmati pecel lele di tenda pinggir jalan. Ilustrasi ini menggambarkan seseorang yang sedang menyantap pecel lele menggunakan tangan, ditemani dengan Teh Botol, untuk merepresentasikan suasana makan sederhana yang akrab dengan kehidupan sehari-hari masyarakat Indonesia.',
      image: 'assets/image/pecel-lele.PNG',
      alt: 'Illustrasi Makan Pecel Lele'
    },
    {
      id: 'komisi',
      title: 'Illustrasi Orang & Anjing',
      desc: 'Ilustrasi ini merupakan karya ilustrasi komisi pertama saya, yang menggambarkan momen ketika seseorang pertama kali bertemu dengan anjing yang kemudian menjadi hewan peliharaannya setelah diadopsi. Ilustrasi ini dibuat dengan gaya visual whimsical, serta dipadukan dengan penggunaan warna-warna pastel cerah untuk menciptakan suasana yang menyenangkan.',
      image: 'assets/image/ka-bella.PNG',
      alt: 'Illustrasi Orang & Anjing'
    },
    {
      id: 'nasi',
      title: 'Illustrasi Mitos',
      desc: 'Ilustrasi ini merupakan salah satu karya yang saya buat untuk mata kuliah Desain Narasi Visual dengan tema mitos. Karya ini menggambarkan seorang anak laki-laki yang memiliki sifat cukup bandel karena tidak menghabiskan makanannya dan justru membuang sisa makanan tersebut ke tempat sampah, dan nasinya pun menangis. Ilustrasi ini menggunakan teknik freeze frame untuk menangkap momen tertentu dalam sebuah adegan, serta ditampilkan melalui berbagai sudut pandang (point of view) untuk memperkuat penyampaian cerita.',
      image: 'assets/image/IMG_4237.PNG',
      alt: 'Illustrasi Mitos'
    }
  ];

  const illusGridView = document.getElementById('illustration-stage-card');
  const illusDetailView = document.getElementById('illustration-detail-view');
  const btnBackHeart = document.getElementById('btn-back-to-project');
  const btnDetailClose = document.getElementById('btn-detail-close');
  const btnDetailPrev = document.getElementById('btn-detail-prev');
  const btnDetailNext = document.getElementById('btn-detail-next');
  const carouselTrack = document.getElementById('illus-carousel-track');
  const artworkCards = document.querySelectorAll('#illustration-grid .artwork-card');

  let illustrationSubView = 'grid'; // 'grid' | 'detail'
  let currentIllustrationIndex = 0;

  // ==========================================================
  // CAROUSEL MANUAL (tidak bergerak otomatis)
  // Struktur track: [klon Mitos] Byurger, Pecel Lele, Komisi, Mitos [klon Byurger]
  // Klon di kedua ujung membuat perpindahan Mitos -> Byurger (dan sebaliknya) tetap mulus.
  // ==========================================================
  const SLIDE_COUNT = illustrationData.length;
  const SLIDE_TRANSITION = 'transform 0.55s cubic-bezier(0.65, 0, 0.35, 1)';
  let carouselBuilt = false;
  let carouselPos = 1; // posisi di track (termasuk klon)
  let carouselAnimating = false;
  let carouselSafetyTimer = null;

  function createSlide(data) {
    const slide = document.createElement('div');
    slide.className = 'illustration-detail-content';

    const media = document.createElement('div');
    media.className = 'illustration-detail-media';
    const img = document.createElement('img');
    img.className = 'poster-detail-img';
    img.src = data.image;
    img.alt = data.alt;
    img.draggable = false;
    media.appendChild(img);

    const info = document.createElement('div');
    info.className = 'illustration-detail-info';
    const title = document.createElement('h3');
    title.className = 'illustration-detail-title';
    title.textContent = data.title;
    const desc = document.createElement('p');
    desc.className = 'illustration-detail-desc';
    desc.textContent = data.desc;
    info.appendChild(title);
    info.appendChild(desc);

    // Khusus untuk project Byurger: tambahkan tombol external link ke Instagram resmi Byurger
    if (data.id === 'byurger' && data.instagramUrl) {
      const igLink = document.createElement('a');
      igLink.href = data.instagramUrl;
      igLink.target = '_blank';
      igLink.rel = 'noopener noreferrer';
      igLink.className = 'byurger-ig-btn';
      igLink.setAttribute('aria-label', 'Kunjungi akun Instagram resmi Byurger di tab baru');
      igLink.innerHTML = `
        <svg class="byurger-ig-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
        <span>${data.instagramLabel || 'Visit Instagram'}</span>
      `;
      igLink.addEventListener('pointerdown', (e) => {
        if (window.AudioEngine) window.AudioEngine.playPressSound();
        createButtonRipple(e, igLink);
      });
      info.appendChild(igLink);
    }

    slide.appendChild(media);
    slide.appendChild(info);
    return slide;
  }

  function buildCarousel() {
    if (carouselBuilt || !carouselTrack) return;
    const slides = [illustrationData[SLIDE_COUNT - 1], ...illustrationData, illustrationData[0]];
    slides.forEach((data, i) => {
      const slide = createSlide(data);
      if (i === 0 || i === slides.length - 1) slide.setAttribute('aria-hidden', 'true');
      carouselTrack.appendChild(slide);
    });
    carouselTrack.addEventListener('transitionend', (e) => {
      if (e.target === carouselTrack && e.propertyName === 'transform') finishSlide();
    });
    carouselBuilt = true;
  }

  function setCarouselPosition(pos, animate) {
    if (!carouselTrack) return;
    carouselPos = pos;
    carouselTrack.style.transition = animate ? SLIDE_TRANSITION : 'none';
    carouselTrack.style.transform = `translateX(-${pos * 100}%)`;
    if (!animate) void carouselTrack.offsetWidth; // terapkan langsung tanpa animasi
  }

  function finishSlide() {
    clearTimeout(carouselSafetyTimer);
    // Jika mendarat di klon, lompat diam-diam ke slide asli
    if (carouselPos === 0) setCarouselPosition(SLIDE_COUNT, false);
    else if (carouselPos === SLIDE_COUNT + 1) setCarouselPosition(1, false);
    carouselAnimating = false;
  }

  function slideCarousel(direction) {
    if (illustrationSubView !== 'detail' || carouselAnimating) return;
    carouselAnimating = true;
    currentIllustrationIndex = (currentIllustrationIndex + direction + SLIDE_COUNT) % SLIDE_COUNT;
    setCarouselPosition(carouselPos + direction, true);
    const activeItem = illustrationData[currentIllustrationIndex];
    if (activeItem) {
      trackGA4PageView(`/project/illustration/${activeItem.id}`, `Portfolio Abel - Illustration: ${activeItem.title}`);
    }
    // Cadangan bila event transitionend tidak terpanggil
    clearTimeout(carouselSafetyTimer);
    carouselSafetyTimer = setTimeout(finishSlide, 700);
  }

  function showIllustrationGrid() {
    illustrationSubView = 'grid';
    if (illusGridView) illusGridView.style.display = 'flex';
    if (illusDetailView) illusDetailView.style.display = 'none';
    if (btnBackHeart) btnBackHeart.style.display = 'inline-flex';
  }

  function openIllustrationDetail(index) {
    if (index < 0) index = 0;
    if (index >= SLIDE_COUNT) index = SLIDE_COUNT - 1;
    currentIllustrationIndex = index;

    buildCarousel();
    clearTimeout(carouselSafetyTimer);
    carouselAnimating = false;

    illustrationSubView = 'detail';
    if (illusGridView) illusGridView.style.display = 'none';
    if (illusDetailView) illusDetailView.style.display = 'flex';
    if (btnBackHeart) btnBackHeart.style.display = 'none';

    // Langsung tampilkan karya yang diklik (tanpa animasi geser)
    setCarouselPosition(index + 1, false);
    const activeItem = illustrationData[currentIllustrationIndex];
    if (activeItem) {
      trackGA4PageView(`/project/illustration/${activeItem.id}`, `Portfolio Abel - Illustration: ${activeItem.title}`);
    }
  }

  // 1. Klik masing-masing dari 4 kartu karya untuk membuka detail (tanpa ripple agar overflow: visible & shadow asli terjaga)
  artworkCards.forEach(card => {
    card.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });

    card.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      const idx = parseInt(card.getAttribute('data-index') || '0', 10);
      openIllustrationDetail(idx);
    });
  });

  // 2. Tombol Close (X) di pojok kanan atas tampilan detail (posisi tetap, tanpa ripple)
  if (btnDetailClose) {
    btnDetailClose.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      showIllustrationGrid();
    });
  }

  // 3. Tombol Panah Hati Previous - geser carousel ke kiri (melingkar)
  if (btnDetailPrev) {
    btnDetailPrev.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideCarousel(-1);
    });
  }

  // 4. Tombol Panah Hati Next - geser carousel ke kanan (melingkar)
  if (btnDetailNext) {
    btnDetailNext.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideCarousel(1);
    });
  }

  // 5. Tombol Hati di Bawah Kiri (Balik ke page sebelumnya)
  if (btnBackHeart) {
    btnBackHeart.addEventListener('pointerdown', (e) => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      createButtonRipple(e, btnBackHeart);
    });

    btnBackHeart.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      if (illustrationSubView === 'detail') {
        // Balik dari tampilan detail ke grid 4 karya
        showIllustrationGrid();
      } else {
        // Balik dari grid 4 karya ke menu Project utama
        switchPage('project');
      }
    });
  }

  // Expose untuk pemanggilan saat tab berubah
  window.showIllustrationGrid = showIllustrationGrid;

  // ==========================================================
  // 3D MODELLING DETAIL & GALLERY PAGE
  // Sistem, alur, dan tata letak identik dengan halaman Illustration:
  // 0: Topi 3d (assets/image/3d-topi.png - 1 gambar square crop)
  // 1: 3d Cheesecake (3 angle + 3 titik indikator di bawah gambar)
  // 2: Dapur 3d Modelling (5 angle + 5 titik indikator di bawah gambar)
  // 3: Botol 3d (2 angle + 2 titik indikator di bawah gambar)
  // ==========================================================
  const modelingData = [
    {
      id: 'topi',
      title: 'Topi 3d',
      desc: 'Saat duduk di kelas 11 SMA, saya berkesempatan untuk mempelajari dasar-dasar 3D modelling. Karya topi ini merupakan hasil 3D modelling pertama yang saya buat menggunakan software Blender sebagai bagian dari proses pembelajaran tersebut.',
      images: [
        'assets/image/3d-topi.png'
      ],
      aspectClass: 'is-square-crop',
      alt: 'Topi 3d'
    },
    {
      id: 'cheesecake',
      title: '3d Cheesecake',
      desc: 'Karya ini merupakan salah satu tugas saya dalam mata pelajaran 3D Modelling. Pada karya ini, saya membuat model 3D berupa sepotong cheesecake yang disajikan di atas piring lengkap dengan garpu. Seluruh proses pembuatan dilakukan menggunakan software Blender.',
      images: [
        'assets/image/cheese-cake-(angle-1).png',
        'assets/image/cheese-cake-(angle-2).png',
        'assets/image/cheese-cake-(angle-3).png'
      ],
      aspectClass: 'is-landscape',
      alt: '3d Cheesecake'
    },
    {
      id: 'dapur',
      title: 'Dapur 3d Modelling',
      desc: 'Pada ujian akhir mata pelajaran 3D Modelling di kelas 11 SMA, kami diberikan tugas untuk membuat sebuah desain dapur dalam bentuk 3D. Gambar di samping merupakan hasil akhir dari karya 3D modelling yang saya buat menggunakan software Blender.',
      images: [
        'assets/image/3d-Modelling-kitchen-1.png',
        'assets/image/3d-Modelling-kitchen-2.png',
        'assets/image/3d-Modelling-kitchen-3.png',
        'assets/image/3d-Modelling-kitchen-4.png',
        'assets/image/3d-Modelling-kitchen-5.png'
      ],
      aspectClass: 'is-landscape',
      alt: 'Dapur 3d Modelling'
    },
    {
      id: 'botol',
      title: 'Botol 3d',
      desc: 'Karya ini merupakan salah satu tugas 3D modelling saya, yaitu membuat empat desain botol yang kemudian dimodelkan dan dirender menggunakan software Blender.',
      images: [
        'assets/image/bottle-3d-modelling.png',
        'assets/image/bottle-3d-modelling-2.png'
      ],
      aspectClass: 'is-landscape',
      alt: 'Botol 3d'
    }
  ];

  const modelingGridView = document.getElementById('modeling-stage-card');
  const modelingDetailView = document.getElementById('modeling-detail-view');
  const btnModelingBackHeart = document.getElementById('btn-modeling-back-to-project');
  const btnModelingDetailClose = document.getElementById('btn-modeling-detail-close');
  const btnModelingDetailPrev = document.getElementById('btn-modeling-detail-prev');
  const btnModelingDetailNext = document.getElementById('btn-modeling-detail-next');
  const modelingCarouselTrack = document.getElementById('modeling-carousel-track');
  const modelingArtworkCards = document.querySelectorAll('#modeling-grid .modeling-artwork-card');

  let modelingSubView = 'grid'; // 'grid' | 'detail'
  let currentModelingIndex = 0;

  const MODELING_SLIDE_COUNT = modelingData.length;
  let modelingCarouselBuilt = false;
  let modelingCarouselPos = 1;
  let modelingCarouselAnimating = false;
  let modelingCarouselSafetyTimer = null;

  function createModelingSlide(data) {
    const slide = document.createElement('div');
    slide.className = 'illustration-detail-content modeling-detail-content';
    slide.setAttribute('data-modeling-id', data.id);

    const media = document.createElement('div');
    media.className = 'illustration-detail-media modeling-detail-media';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'modeling-detail-img-wrap';

    const img = document.createElement('img');
    img.className = `modeling-detail-img ${data.aspectClass}`;
    img.src = data.images[0];
    img.alt = data.alt;
    img.draggable = false;
    imgWrap.appendChild(img);
    media.appendChild(imgWrap);

    // Jika karya memiliki lebih dari 1 angle, tampilkan titik indikator pink sesuai gambar referensi
    if (data.images.length > 1) {
      const dotsContainer = document.createElement('div');
      dotsContainer.className = 'modeling-angle-dots';
      dotsContainer.setAttribute('role', 'tablist');
      dotsContainer.setAttribute('aria-label', `Sudut pandang ${data.title}`);

      data.images.forEach((imgSrc, angleIdx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `modeling-angle-dot${angleIdx === 0 ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `${data.title} - Angle ${angleIdx + 1}`);
        dot.setAttribute('data-angle-index', String(angleIdx));

        dot.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.AudioEngine) window.AudioEngine.playPressSound();
          // Sinkronkan gambar dan titik aktif pada semua slide (termasuk klon) dengan ID karya yang sama
          if (modelingCarouselTrack) {
            const matchingSlides = modelingCarouselTrack.querySelectorAll(`[data-modeling-id="${data.id}"]`);
            matchingSlides.forEach(s => {
              const sImg = s.querySelector('.modeling-detail-img');
              if (sImg) sImg.src = imgSrc;
              const sDots = s.querySelectorAll('.modeling-angle-dot');
              sDots.forEach((d, dIdx) => {
                d.classList.toggle('is-active', dIdx === angleIdx);
              });
            });
          }
        });

        dotsContainer.appendChild(dot);
      });

      // Klik pada gambar juga dapat mengganti angle secara berurutan untuk kemudahan pengguna
      img.style.cursor = 'pointer';
      img.addEventListener('click', (e) => {
        e.preventDefault();
        const dots = dotsContainer.querySelectorAll('.modeling-angle-dot');
        let activeIdx = 0;
        dots.forEach((d, idx) => {
          if (d.classList.contains('is-active')) activeIdx = idx;
        });
        const nextIdx = (activeIdx + 1) % data.images.length;
        if (dots[nextIdx]) dots[nextIdx].click();
      });

      media.appendChild(dotsContainer);
    }

    const info = document.createElement('div');
    info.className = 'illustration-detail-info';
    const title = document.createElement('h3');
    title.className = 'illustration-detail-title';
    title.textContent = data.title;
    const desc = document.createElement('p');
    desc.className = 'illustration-detail-desc';
    desc.textContent = data.desc;
    info.appendChild(title);
    info.appendChild(desc);

    slide.appendChild(media);
    slide.appendChild(info);
    return slide;
  }

  function resetModelingSlideAngles() {
    if (!modelingCarouselTrack) return;
    modelingData.forEach(data => {
      const matchingSlides = modelingCarouselTrack.querySelectorAll(`[data-modeling-id="${data.id}"]`);
      matchingSlides.forEach(s => {
        const sImg = s.querySelector('.modeling-detail-img');
        if (sImg) sImg.src = data.images[0];
        const sDots = s.querySelectorAll('.modeling-angle-dot');
        sDots.forEach((d, dIdx) => {
          d.classList.toggle('is-active', dIdx === 0);
        });
      });
    });
  }

  function buildModelingCarousel() {
    if (modelingCarouselBuilt || !modelingCarouselTrack) return;
    const slides = [modelingData[MODELING_SLIDE_COUNT - 1], ...modelingData, modelingData[0]];
    slides.forEach((data, i) => {
      const slide = createModelingSlide(data);
      if (i === 0 || i === slides.length - 1) slide.setAttribute('aria-hidden', 'true');
      modelingCarouselTrack.appendChild(slide);
    });
    modelingCarouselTrack.addEventListener('transitionend', (e) => {
      if (e.target === modelingCarouselTrack && e.propertyName === 'transform') finishModelingSlide();
    });
    modelingCarouselBuilt = true;
  }

  function setModelingCarouselPosition(pos, animate) {
    if (!modelingCarouselTrack) return;
    modelingCarouselPos = pos;
    modelingCarouselTrack.style.transition = animate ? SLIDE_TRANSITION : 'none';
    modelingCarouselTrack.style.transform = `translateX(-${pos * 100}%)`;
    if (!animate) void modelingCarouselTrack.offsetWidth;
  }

  function finishModelingSlide() {
    clearTimeout(modelingCarouselSafetyTimer);
    if (modelingCarouselPos === 0) setModelingCarouselPosition(MODELING_SLIDE_COUNT, false);
    else if (modelingCarouselPos === MODELING_SLIDE_COUNT + 1) setModelingCarouselPosition(1, false);
    modelingCarouselAnimating = false;
  }

  function slideModelingCarousel(direction) {
    if (modelingSubView !== 'detail' || modelingCarouselAnimating) return;
    modelingCarouselAnimating = true;
    currentModelingIndex = (currentModelingIndex + direction + MODELING_SLIDE_COUNT) % MODELING_SLIDE_COUNT;
    setModelingCarouselPosition(modelingCarouselPos + direction, true);
    const activeItem = modelingData[currentModelingIndex];
    if (activeItem) {
      trackGA4PageView(`/project/3d-modelling/${activeItem.id}`, `Portfolio Abel - 3D Modelling: ${activeItem.title}`);
    }
    clearTimeout(modelingCarouselSafetyTimer);
    modelingCarouselSafetyTimer = setTimeout(finishModelingSlide, 700);
  }

  function showModelingGrid() {
    modelingSubView = 'grid';
    if (modelingGridView) modelingGridView.style.display = 'flex';
    if (modelingDetailView) modelingDetailView.style.display = 'none';
    if (btnModelingBackHeart) btnModelingBackHeart.style.display = 'inline-flex';
  }

  function openModelingDetail(index) {
    if (index < 0) index = 0;
    if (index >= MODELING_SLIDE_COUNT) index = MODELING_SLIDE_COUNT - 1;
    currentModelingIndex = index;

    buildModelingCarousel();
    resetModelingSlideAngles();
    clearTimeout(modelingCarouselSafetyTimer);
    modelingCarouselAnimating = false;

    modelingSubView = 'detail';
    if (modelingGridView) modelingGridView.style.display = 'none';
    if (modelingDetailView) modelingDetailView.style.display = 'flex';
    if (btnModelingBackHeart) btnModelingBackHeart.style.display = 'none';

    setModelingCarouselPosition(index + 1, false);
    const activeItem = modelingData[currentModelingIndex];
    if (activeItem) {
      trackGA4PageView(`/project/3d-modelling/${activeItem.id}`, `Portfolio Abel - 3D Modelling: ${activeItem.title}`);
    }
  }

  // 1. Klik masing-masing dari 4 kartu 3D Modelling (tanpa ripple agar overflow: visible & shadow asli terjaga)
  modelingArtworkCards.forEach(card => {
    card.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });

    card.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      const idx = parseInt(card.getAttribute('data-index') || '0', 10);
      openModelingDetail(idx);
    });
  });

  // 2. Tombol Close (X) di pojok kanan atas tampilan detail 3D Modelling
  if (btnModelingDetailClose) {
    btnModelingDetailClose.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      showModelingGrid();
    });
  }

  // 3. Tombol Panah Hati Previous
  if (btnModelingDetailPrev) {
    btnModelingDetailPrev.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideModelingCarousel(-1);
    });
  }

  // 4. Tombol Panah Hati Next
  if (btnModelingDetailNext) {
    btnModelingDetailNext.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideModelingCarousel(1);
    });
  }

  // 5. Tombol Hati di Bawah Kiri (Balik ke halaman Project utama)
  if (btnModelingBackHeart) {
    btnModelingBackHeart.addEventListener('pointerdown', (e) => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      createButtonRipple(e, btnModelingBackHeart);
    });

    btnModelingBackHeart.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      if (modelingSubView === 'detail') {
        showModelingGrid();
      } else {
        switchPage('project');
      }
    });
  }

  window.showModelingGrid = showModelingGrid;

  // ==========================================================
  // GRAPHIC DESIGN DETAIL & GALLERY PAGE
  // Sistem, alur, dan tata letak identik dengan halaman Illustration & 3D Modelling:
  // 0: Personal Branding (5 gambar: halaman-pb-1.png s/d halaman-pb-5.png)
  // 1: Rebranding Taman Safari (5 gambar: halaman-TSI-1.png s/d halaman-TSI-5.png)
  // 2: Spookie! (7 gambar: halaman-DCC-1.png s/d halaman-DCC-7.png)
  // ==========================================================
  const graphicDesignData = [
    {
      id: 'personal-branding',
      title: 'Personal Branding',
      desc: 'Tugas pertama dalam mata kuliah Studio Desain 1 adalah membuat personal branding. Pada proyek ini, saya merancang identitas visual untuk merepresentasikan diri sendiri melalui empat alternatif logo dengan penggunaan warna-warna cerah untuk menciptakan kesan yang menarik dan mencerminkan karakter personal saya yang ceria.',
      images: [
        'assets/image/halaman-pb-1.png',
        'assets/image/halaman-pb-2.png',
        'assets/image/halaman-pb-3.png',
        'assets/image/halaman-pb-4.png',
        'assets/image/halaman-pb-5.png'
      ],
      alt: 'Personal Branding'
    },
    {
      id: 'taman-safari',
      title: 'Rebranding Taman Safari',
      desc: 'Pada tugas mata kuliah Studio Desain 2, kami diminta untuk melakukan rebranding terhadap sebuah brand, dan saya mendapatkan kesempatan untuk mengembangkan identitas visual baru bagi Taman Safari. Dalam proyek ini, saya merancang logo yang menggabungkan elemen pohon dan singa sebagai representasi dari alam, satwa, serta upaya konservasi yang menjadi bagian dari identitas Taman Safari. Secara keseluruhan, saya menggunakan warna-warna cerah dan ilustrasi berbagai hewan untuk menciptakan visual yang lebih menarik, ceria, dan menyenangkan, sehingga dapat memberikan kesan yang ramah dan lebih dekat dengan pengunjung.',
      images: [
        'assets/image/halaman-TSI-1.png',
        'assets/image/halaman-TSI-2.png',
        'assets/image/halaman-TSI-3.png',
        'assets/image/halaman-TSI-4.png',
        'assets/image/halaman-TSI-5.png'
      ],
      alt: 'Rebranding Taman Safari',
      websiteUrl: 'https://tamansafari.com',
      websiteLabel: 'Visit Website'
    },
    {
      id: 'spookie',
      title: 'Spookie!',
      desc: 'Proyek ini merupakan hasil dari mata kuliah Studio Desain Integratif 1 yang dikerjakan melalui kolaborasi dengan mahasiswa Teknologi Pangan. Produk yang saya dapatkan adalah Dubai Chewy Cookie dengan nama brand Spookie! (Seed Pumpkin Pistachio Oat Cookie). Dalam proyek ini, saya mengembangkan identitas visual dengan menghadirkan maskot monster berwarna-warni yang memiliki karakter ramah dan merepresentasikan masing-masing varian rasa produk, sehingga menciptakan kesan yang ceria, unik, dan menyenangkan.',
      images: [
        'assets/image/halaman-DCC-1.png',
        'assets/image/halaman-DCC-2.png',
        'assets/image/halaman-DCC-3.png',
        'assets/image/halaman-DCC-4.png',
        'assets/image/halaman-DCC-5.png',
        'assets/image/halaman-DCC-6.png',
        'assets/image/halaman-DCC-7.png'
      ],
      alt: 'Spookie!',
      instagramUrl: 'https://www.instagram.com/reel/DfQ-FGuh6Zv/?cnvx=cXN0eDVvbnJuYTRi',
      instagramLabel: 'Visit Instagram'
    }
  ];

  const graphicDesignGridView = document.getElementById('graphic-design-stage-card');
  const graphicDesignDetailView = document.getElementById('graphic-design-detail-view');
  const btnGraphicDesignBackHeart = document.getElementById('btn-graphic-design-back-to-project');
  const btnGraphicDesignDetailClose = document.getElementById('btn-graphic-design-detail-close');
  const btnGraphicDesignDetailPrev = document.getElementById('btn-graphic-design-detail-prev');
  const btnGraphicDesignDetailNext = document.getElementById('btn-graphic-design-detail-next');
  const graphicDesignCarouselTrack = document.getElementById('graphic-design-carousel-track');
  const graphicDesignArtworkCards = document.querySelectorAll('#graphic-design-grid .graphic-design-artwork-card');

  let graphicDesignSubView = 'grid'; // 'grid' | 'detail'
  let currentGraphicDesignIndex = 0;

  const GRAPHIC_DESIGN_SLIDE_COUNT = graphicDesignData.length;
  let graphicDesignCarouselBuilt = false;
  let graphicDesignCarouselPos = 1;
  let graphicDesignCarouselAnimating = false;
  let graphicDesignCarouselSafetyTimer = null;

  function createGraphicDesignSlide(data) {
    const slide = document.createElement('div');
    slide.className = 'illustration-detail-content graphic-design-detail-content';
    slide.setAttribute('data-graphic-id', data.id);

    const media = document.createElement('div');
    media.className = 'illustration-detail-media modeling-detail-media graphic-design-detail-media';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'modeling-detail-img-wrap graphic-design-detail-img-wrap';

    const img = document.createElement('img');
    img.className = 'graphic-design-detail-img';
    img.src = data.images[0];
    img.alt = data.alt;
    img.draggable = false;
    imgWrap.appendChild(img);
    media.appendChild(imgWrap);

    if (data.images.length > 1) {
      const dotsContainer = document.createElement('div');
      dotsContainer.className = 'modeling-angle-dots';
      dotsContainer.setAttribute('role', 'tablist');
      dotsContainer.setAttribute('aria-label', `Galeri gambar ${data.title}`);

      data.images.forEach((imgSrc, imgIdx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `modeling-angle-dot${imgIdx === 0 ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `${data.title} - Gambar ${imgIdx + 1}`);
        dot.setAttribute('data-image-index', String(imgIdx));

        dot.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.AudioEngine) window.AudioEngine.playPressSound();
          if (graphicDesignCarouselTrack) {
            const matchingSlides = graphicDesignCarouselTrack.querySelectorAll(`[data-graphic-id="${data.id}"]`);
            matchingSlides.forEach(s => {
              const sImg = s.querySelector('.graphic-design-detail-img');
              if (sImg) sImg.src = imgSrc;
              const sDots = s.querySelectorAll('.modeling-angle-dot');
              sDots.forEach((d, dIdx) => {
                d.classList.toggle('is-active', dIdx === imgIdx);
              });
            });
          }
        });

        dotsContainer.appendChild(dot);
      });

      img.style.cursor = 'pointer';
      img.addEventListener('click', (e) => {
        e.preventDefault();
        const dots = dotsContainer.querySelectorAll('.modeling-angle-dot');
        let activeIdx = 0;
        dots.forEach((d, idx) => {
          if (d.classList.contains('is-active')) activeIdx = idx;
        });
        const nextIdx = (activeIdx + 1) % data.images.length;
        if (dots[nextIdx]) dots[nextIdx].click();
      });

      media.appendChild(dotsContainer);
    }

    const info = document.createElement('div');
    info.className = 'illustration-detail-info';
    const title = document.createElement('h3');
    title.className = 'illustration-detail-title';
    title.textContent = data.title;
    const desc = document.createElement('p');
    desc.className = 'illustration-detail-desc';
    desc.textContent = data.desc;
    info.appendChild(title);
    info.appendChild(desc);

    // Khusus untuk project Rebranding Taman Safari: tambahkan tombol external link "Visit Website" ke website resmi Taman Safari
    if (data.id === 'taman-safari' && data.websiteUrl) {
      const webLink = document.createElement('a');
      webLink.href = data.websiteUrl;
      webLink.target = '_blank';
      webLink.rel = 'noopener noreferrer';
      webLink.className = 'byurger-ig-btn';
      webLink.setAttribute('aria-label', 'Kunjungi website resmi Taman Safari di tab baru');
      webLink.innerHTML = `
        <svg class="byurger-ig-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
        <span>${data.websiteLabel || 'Visit Website'}</span>
      `;
      webLink.addEventListener('pointerdown', (e) => {
        if (window.AudioEngine) window.AudioEngine.playPressSound();
        createButtonRipple(e, webLink);
      });
      info.appendChild(webLink);
    }

    // Khusus untuk project Spookie!: tambahkan tombol external link "Visit Instagram" ke reel Instagram Spookie!
    if (data.id === 'spookie' && data.instagramUrl) {
      const igLink = document.createElement('a');
      igLink.href = data.instagramUrl;
      igLink.target = '_blank';
      igLink.rel = 'noopener noreferrer';
      igLink.className = 'byurger-ig-btn';
      igLink.setAttribute('aria-label', 'Kunjungi Instagram Spookie! di tab baru');
      igLink.innerHTML = `
        <svg class="byurger-ig-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
        <span>${data.instagramLabel || 'Visit Instagram'}</span>
      `;
      igLink.addEventListener('pointerdown', (e) => {
        if (window.AudioEngine) window.AudioEngine.playPressSound();
        createButtonRipple(e, igLink);
      });
      info.appendChild(igLink);
    }

    slide.appendChild(media);
    slide.appendChild(info);
    return slide;
  }

  function resetGraphicDesignSlideImages() {
    if (!graphicDesignCarouselTrack) return;
    graphicDesignData.forEach(data => {
      const matchingSlides = graphicDesignCarouselTrack.querySelectorAll(`[data-graphic-id="${data.id}"]`);
      matchingSlides.forEach(s => {
        const sImg = s.querySelector('.graphic-design-detail-img');
        if (sImg) sImg.src = data.images[0];
        const sDots = s.querySelectorAll('.modeling-angle-dot');
        sDots.forEach((d, dIdx) => {
          d.classList.toggle('is-active', dIdx === 0);
        });
      });
    });
  }

  function buildGraphicDesignCarousel() {
    if (graphicDesignCarouselBuilt || !graphicDesignCarouselTrack) return;
    const slides = [graphicDesignData[GRAPHIC_DESIGN_SLIDE_COUNT - 1], ...graphicDesignData, graphicDesignData[0]];
    slides.forEach((data, i) => {
      const slide = createGraphicDesignSlide(data);
      if (i === 0 || i === slides.length - 1) slide.setAttribute('aria-hidden', 'true');
      graphicDesignCarouselTrack.appendChild(slide);
    });
    graphicDesignCarouselTrack.addEventListener('transitionend', (e) => {
      if (e.target === graphicDesignCarouselTrack && e.propertyName === 'transform') finishGraphicDesignSlide();
    });
    graphicDesignCarouselBuilt = true;
  }

  function setGraphicDesignCarouselPosition(pos, animate) {
    if (!graphicDesignCarouselTrack) return;
    graphicDesignCarouselPos = pos;
    graphicDesignCarouselTrack.style.transition = animate ? SLIDE_TRANSITION : 'none';
    graphicDesignCarouselTrack.style.transform = `translateX(-${pos * 100}%)`;
    if (!animate) void graphicDesignCarouselTrack.offsetWidth;
  }

  function finishGraphicDesignSlide() {
    clearTimeout(graphicDesignCarouselSafetyTimer);
    if (graphicDesignCarouselPos === 0) setGraphicDesignCarouselPosition(GRAPHIC_DESIGN_SLIDE_COUNT, false);
    else if (graphicDesignCarouselPos === GRAPHIC_DESIGN_SLIDE_COUNT + 1) setGraphicDesignCarouselPosition(1, false);
    graphicDesignCarouselAnimating = false;
  }

  function slideGraphicDesignCarousel(direction) {
    if (graphicDesignSubView !== 'detail' || graphicDesignCarouselAnimating) return;
    graphicDesignCarouselAnimating = true;
    currentGraphicDesignIndex = (currentGraphicDesignIndex + direction + GRAPHIC_DESIGN_SLIDE_COUNT) % GRAPHIC_DESIGN_SLIDE_COUNT;
    setGraphicDesignCarouselPosition(graphicDesignCarouselPos + direction, true);
    const activeItem = graphicDesignData[currentGraphicDesignIndex];
    if (activeItem) {
      trackGA4PageView(`/project/graphic-design/${activeItem.id}`, `Portfolio Abel - Graphic Design: ${activeItem.title}`);
    }
    clearTimeout(graphicDesignCarouselSafetyTimer);
    graphicDesignCarouselSafetyTimer = setTimeout(finishGraphicDesignSlide, 700);
  }

  function showGraphicDesignGrid() {
    graphicDesignSubView = 'grid';
    if (graphicDesignGridView) graphicDesignGridView.style.display = 'flex';
    if (graphicDesignDetailView) graphicDesignDetailView.style.display = 'none';
    if (btnGraphicDesignBackHeart) btnGraphicDesignBackHeart.style.display = 'inline-flex';
  }

  function openGraphicDesignDetail(index) {
    if (index < 0) index = 0;
    if (index >= GRAPHIC_DESIGN_SLIDE_COUNT) index = GRAPHIC_DESIGN_SLIDE_COUNT - 1;
    currentGraphicDesignIndex = index;

    buildGraphicDesignCarousel();
    resetGraphicDesignSlideImages();
    clearTimeout(graphicDesignCarouselSafetyTimer);
    graphicDesignCarouselAnimating = false;

    graphicDesignSubView = 'detail';
    if (graphicDesignGridView) graphicDesignGridView.style.display = 'none';
    if (graphicDesignDetailView) graphicDesignDetailView.style.display = 'flex';
    if (btnGraphicDesignBackHeart) btnGraphicDesignBackHeart.style.display = 'none';

    setGraphicDesignCarouselPosition(index + 1, false);
    const activeItem = graphicDesignData[currentGraphicDesignIndex];
    if (activeItem) {
      trackGA4PageView(`/project/graphic-design/${activeItem.id}`, `Portfolio Abel - Graphic Design: ${activeItem.title}`);
    }
  }

  // 1. Klik masing-masing dari 3 kartu Graphic Design (tanpa ripple agar overflow: visible & shadow asli terjaga)
  graphicDesignArtworkCards.forEach(card => {
    card.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });

    card.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      const idx = parseInt(card.getAttribute('data-index') || '0', 10);
      openGraphicDesignDetail(idx);
    });
  });

  // 2. Tombol Close (X) di pojok kanan atas tampilan detail Graphic Design
  if (btnGraphicDesignDetailClose) {
    btnGraphicDesignDetailClose.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      showGraphicDesignGrid();
    });
  }

  // 3. Tombol Panah Hati Previous
  if (btnGraphicDesignDetailPrev) {
    btnGraphicDesignDetailPrev.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideGraphicDesignCarousel(-1);
    });
  }

  // 4. Tombol Panah Hati Next
  if (btnGraphicDesignDetailNext) {
    btnGraphicDesignDetailNext.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideGraphicDesignCarousel(1);
    });
  }

  // 5. Tombol Hati di Bawah Kiri (Balik ke halaman Project utama)
  if (btnGraphicDesignBackHeart) {
    btnGraphicDesignBackHeart.addEventListener('pointerdown', (e) => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      createButtonRipple(e, btnGraphicDesignBackHeart);
    });

    btnGraphicDesignBackHeart.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      if (graphicDesignSubView === 'detail') {
        showGraphicDesignGrid();
      } else {
        switchPage('project');
      }
    });
  }

  window.showGraphicDesignGrid = showGraphicDesignGrid;

  // ==========================================================
  // GROUP WORKS DETAIL & GALLERY PAGE
  // Sistem, alur, dan tata letak identik dengan halaman Graphic Design, Illustration & 3D Modelling:
  // 0: Eagle Store (4 gambar: render-eagle-store-4.png, render-eagle-store-1.png, render-eagle-store-2.png, render-eagle-store-3.png)
  // 1: Double T (3 gambar: asset-double-t-1.png, asset-double-t-2.png, asset-double-t-3.png)
  // 2: Kantor Mamee Monster (3 gambar: J.DISCUSSION_ROOM-Mamee-Monster.png, E.HR_ROOM-Mamee-Monster.png, G.SALES-Mamee-Monster.png)
  // ==========================================================
  const groupWorksData = [
    {
      id: 'eagle-store',
      title: 'Eagle Store',
      desc: 'Dalam project ini, saya dan teman saya, Jane mendapatkan tugas rebranding saat kami kelas 12 SMA. Dan kami memilih untuk merebranding salah satu toko yang dikelola oleh anak osis disekolah, bernama Eagle Store. maka dari itu kami desain mulai dari logo sampai interiornya.',
      images: [
        'assets/image/render-eagle-store-4.png',
        'assets/image/render-eagle-store-1.png',
        'assets/image/render-eagle-store-2.png',
        'assets/image/render-eagle-store-3.png'
      ],
      alt: 'Eagle Store'
    },
    {
      id: 'double-t',
      title: 'Double T',
      desc: 'Double T merupakan project rebranding yang dikerjakan dalam mata kuliah Manajemen Desain. Melalui mata kuliah ini, kami mempelajari bagaimana mengelola dan mengatur proses desain secara terstruktur dalam sebuah kelompok. Dalam project ini, Double T merupakan brand es krim yang berlokasi di Food Junction UPH, yang dikenal dengan berbagai pilihan varian rasa serta produknya yang menawarkan alternatif es krim dengan kualitas yang lebih sehat.',
      images: [
        'assets/image/asset-double-t-1.png',
        'assets/image/asset-double-t-2.png',
        'assets/image/asset-double-t-3.png'
      ],
      alt: 'Double T'
    },
    {
      id: 'mamee-monster',
      title: 'Kantor Mamee Monster',
      desc: 'Project ini merupakan proyek kolaborasi di luar mata kuliah. Saya bersama tiga teman lainnya mendapat kesempatan untuk merancang mural pada kaca-kaca kantor Mamee Monster dengan tema Mamee Monster Adventure. Dalam pengerjaannya, kami membagi tugas sesuai bagian masing-masing. Saya bertanggung jawab dalam proses pewarnaan dasar pada ilustrasi mural.',
      images: [
        'assets/image/J.DISCUSSION_ROOM-Mamee-Monster.png',
        'assets/image/E.HR_ROOM-Mamee-Monster.png',
        'assets/image/G.SALES-Mamee-Monster.png'
      ],
      alt: 'Kantor Mamee Monster'
    }
  ];

  const groupWorksGridView = document.getElementById('group-works-stage-card');
  const groupWorksDetailView = document.getElementById('group-works-detail-view');
  const btnGroupWorksBackHeart = document.getElementById('btn-group-works-back-to-project');
  const btnGroupWorksDetailClose = document.getElementById('btn-group-works-detail-close');
  const btnGroupWorksDetailPrev = document.getElementById('btn-group-works-detail-prev');
  const btnGroupWorksDetailNext = document.getElementById('btn-group-works-detail-next');
  const groupWorksCarouselTrack = document.getElementById('group-works-carousel-track');
  const groupWorksArtworkCards = document.querySelectorAll('#group-works-grid .group-works-artwork-card');

  let groupWorksSubView = 'grid'; // 'grid' | 'detail'
  let currentGroupWorksIndex = 0;

  const GROUP_WORKS_SLIDE_COUNT = groupWorksData.length;
  let groupWorksCarouselBuilt = false;
  let groupWorksCarouselPos = 1;
  let groupWorksCarouselAnimating = false;
  let groupWorksCarouselSafetyTimer = null;

  function createGroupWorksSlide(data) {
    const slide = document.createElement('div');
    slide.className = 'illustration-detail-content group-works-detail-content';
    slide.setAttribute('data-group-works-id', data.id);

    const media = document.createElement('div');
    media.className = 'illustration-detail-media modeling-detail-media group-works-detail-media';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'modeling-detail-img-wrap group-works-detail-img-wrap';

    const img = document.createElement('img');
    img.className = 'group-works-detail-img';
    img.src = data.images[0];
    img.alt = data.alt;
    img.draggable = false;
    imgWrap.appendChild(img);
    media.appendChild(imgWrap);

    if (data.images.length > 1) {
      const dotsContainer = document.createElement('div');
      dotsContainer.className = 'modeling-angle-dots';
      dotsContainer.setAttribute('role', 'tablist');
      dotsContainer.setAttribute('aria-label', `Galeri gambar ${data.title}`);

      data.images.forEach((imgSrc, imgIdx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `modeling-angle-dot${imgIdx === 0 ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `${data.title} - Gambar ${imgIdx + 1}`);
        dot.setAttribute('data-image-index', String(imgIdx));

        dot.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (window.AudioEngine) window.AudioEngine.playPressSound();
          if (groupWorksCarouselTrack) {
            const matchingSlides = groupWorksCarouselTrack.querySelectorAll(`[data-group-works-id="${data.id}"]`);
            matchingSlides.forEach(s => {
              const sImg = s.querySelector('.group-works-detail-img');
              if (sImg) {
                sImg.src = imgSrc;
                sImg.classList.toggle('is-double-t-img-2', data.id === 'double-t' && imgIdx === 1);
              }
              const sDots = s.querySelectorAll('.modeling-angle-dot');
              sDots.forEach((d, dIdx) => {
                d.classList.toggle('is-active', dIdx === imgIdx);
              });
            });
          }
        });

        dotsContainer.appendChild(dot);
      });

      img.style.cursor = 'pointer';
      img.addEventListener('click', (e) => {
        e.preventDefault();
        const dots = dotsContainer.querySelectorAll('.modeling-angle-dot');
        let activeIdx = 0;
        dots.forEach((d, idx) => {
          if (d.classList.contains('is-active')) activeIdx = idx;
        });
        const nextIdx = (activeIdx + 1) % data.images.length;
        if (dots[nextIdx]) dots[nextIdx].click();
      });

      media.appendChild(dotsContainer);
    }

    const info = document.createElement('div');
    info.className = 'illustration-detail-info';
    const title = document.createElement('h3');
    title.className = 'illustration-detail-title';
    title.textContent = data.title;
    const desc = document.createElement('p');
    desc.className = 'illustration-detail-desc';
    desc.textContent = data.desc;
    info.appendChild(title);
    info.appendChild(desc);

    slide.appendChild(media);
    slide.appendChild(info);
    return slide;
  }

  function resetGroupWorksSlideImages() {
    if (!groupWorksCarouselTrack) return;
    groupWorksData.forEach(data => {
      const matchingSlides = groupWorksCarouselTrack.querySelectorAll(`[data-group-works-id="${data.id}"]`);
      matchingSlides.forEach(s => {
        const sImg = s.querySelector('.group-works-detail-img');
        if (sImg) {
          sImg.src = data.images[0];
          sImg.classList.remove('is-double-t-img-2');
        }
        const sDots = s.querySelectorAll('.modeling-angle-dot');
        sDots.forEach((d, dIdx) => {
          d.classList.toggle('is-active', dIdx === 0);
        });
      });
    });
  }

  function buildGroupWorksCarousel() {
    if (groupWorksCarouselBuilt || !groupWorksCarouselTrack) return;
    const slides = [groupWorksData[GROUP_WORKS_SLIDE_COUNT - 1], ...groupWorksData, groupWorksData[0]];
    slides.forEach((data, i) => {
      const slide = createGroupWorksSlide(data);
      if (i === 0 || i === slides.length - 1) slide.setAttribute('aria-hidden', 'true');
      groupWorksCarouselTrack.appendChild(slide);
    });
    groupWorksCarouselTrack.addEventListener('transitionend', (e) => {
      if (e.target === groupWorksCarouselTrack && e.propertyName === 'transform') finishGroupWorksSlide();
    });
    groupWorksCarouselBuilt = true;
  }

  function setGroupWorksCarouselPosition(pos, animate) {
    if (!groupWorksCarouselTrack) return;
    groupWorksCarouselPos = pos;
    groupWorksCarouselTrack.style.transition = animate ? SLIDE_TRANSITION : 'none';
    groupWorksCarouselTrack.style.transform = `translateX(-${pos * 100}%)`;
    if (!animate) void groupWorksCarouselTrack.offsetWidth;
  }

  function finishGroupWorksSlide() {
    clearTimeout(groupWorksCarouselSafetyTimer);
    if (groupWorksCarouselPos === 0) setGroupWorksCarouselPosition(GROUP_WORKS_SLIDE_COUNT, false);
    else if (groupWorksCarouselPos === GROUP_WORKS_SLIDE_COUNT + 1) setGroupWorksCarouselPosition(1, false);
    groupWorksCarouselAnimating = false;
  }

  function slideGroupWorksCarousel(direction) {
    if (groupWorksSubView !== 'detail' || groupWorksCarouselAnimating) return;
    groupWorksCarouselAnimating = true;
    currentGroupWorksIndex = (currentGroupWorksIndex + direction + GROUP_WORKS_SLIDE_COUNT) % GROUP_WORKS_SLIDE_COUNT;
    setGroupWorksCarouselPosition(groupWorksCarouselPos + direction, true);
    const activeItem = groupWorksData[currentGroupWorksIndex];
    if (activeItem) {
      trackGA4PageView(`/project/group-works/${activeItem.id}`, `Portfolio Abel - Group Works: ${activeItem.title}`);
    }
    clearTimeout(groupWorksCarouselSafetyTimer);
    groupWorksCarouselSafetyTimer = setTimeout(finishGroupWorksSlide, 700);
  }

  function showGroupWorksGrid() {
    groupWorksSubView = 'grid';
    if (groupWorksGridView) groupWorksGridView.style.display = 'flex';
    if (groupWorksDetailView) groupWorksDetailView.style.display = 'none';
    if (btnGroupWorksBackHeart) btnGroupWorksBackHeart.style.display = 'inline-flex';
  }

  function openGroupWorksDetail(index) {
    if (index < 0) index = 0;
    if (index >= GROUP_WORKS_SLIDE_COUNT) index = GROUP_WORKS_SLIDE_COUNT - 1;
    currentGroupWorksIndex = index;

    buildGroupWorksCarousel();
    resetGroupWorksSlideImages();
    clearTimeout(groupWorksCarouselSafetyTimer);
    groupWorksCarouselAnimating = false;

    groupWorksSubView = 'detail';
    if (groupWorksGridView) groupWorksGridView.style.display = 'none';
    if (groupWorksDetailView) groupWorksDetailView.style.display = 'flex';
    if (btnGroupWorksBackHeart) btnGroupWorksBackHeart.style.display = 'none';

    setGroupWorksCarouselPosition(index + 1, false);
    const activeItem = groupWorksData[currentGroupWorksIndex];
    if (activeItem) {
      trackGA4PageView(`/project/group-works/${activeItem.id}`, `Portfolio Abel - Group Works: ${activeItem.title}`);
    }
  }

  // 1. Klik masing-masing dari 3 kartu Group Works (tanpa ripple agar overflow: visible & shadow asli terjaga)
  groupWorksArtworkCards.forEach(card => {
    card.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });

    card.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      const idx = parseInt(card.getAttribute('data-index') || '0', 10);
      openGroupWorksDetail(idx);
    });
  });

  // 2. Tombol Close (X) di pojok kanan atas tampilan detail Group Works
  if (btnGroupWorksDetailClose) {
    btnGroupWorksDetailClose.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      showGroupWorksGrid();
    });
  }

  // 3. Tombol Panah Hati Previous
  if (btnGroupWorksDetailPrev) {
    btnGroupWorksDetailPrev.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideGroupWorksCarousel(-1);
    });
  }

  // 4. Tombol Panah Hati Next
  if (btnGroupWorksDetailNext) {
    btnGroupWorksDetailNext.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playProjectClickSound();
      slideGroupWorksCarousel(1);
    });
  }

  // 5. Tombol Hati di Bawah Kiri (Balik ke halaman Project utama)
  if (btnGroupWorksBackHeart) {
    btnGroupWorksBackHeart.addEventListener('pointerdown', (e) => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      createButtonRipple(e, btnGroupWorksBackHeart);
    });

    btnGroupWorksBackHeart.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.AudioEngine) window.AudioEngine.playPressSound();
      if (groupWorksSubView === 'detail') {
        showGroupWorksGrid();
      } else {
        switchPage('project');
      }
    });
  }

  window.showGroupWorksGrid = showGroupWorksGrid;

  // ==========================================================
  // PLAYGROUND PHOTOBOOTH MODULE (TAHAP 1 & TAHAP 2 — FOTO BERSAMA ABEL)
  // ==========================================================
  const photoboothVideo = document.getElementById('photobooth-video');
  const photoboothPlaceholder = document.getElementById('photobooth-placeholder');
  const cameraStatusText = document.getElementById('camera-status-text');
  const photoboothShutterBtn = document.getElementById('photobooth-shutter-btn');
  const btnStartFotbar = document.getElementById('btn-start-fotbar');
  const photoboothAbelOverlay = document.getElementById('photobooth-abel-overlay');
  const photoboothAbelImg = document.getElementById('photobooth-abel-img');
  const photoboothFlash = document.getElementById('photobooth-flash');
  const countdownOverlay = document.getElementById('photobooth-countdown-overlay');
  const countdownImg = document.getElementById('photobooth-countdown-img');
  const counterBadge = document.getElementById('photobooth-counter-badge');
  const proceedBtn = document.getElementById('photobooth-proceed-btn');
  const resetBtn = document.getElementById('photobooth-reset-btn');
  const cancelBtn = document.getElementById('photobooth-cancel-btn');
  const snapshotCanvas = document.getElementById('photobooth-snapshot-canvas');

  // Screen 1 (Kamera) & Screen 2 (Hasil Frame & Download)
  const screenCamera = document.getElementById('photobooth-screen-camera');
  const screenResult = document.getElementById('photobooth-screen-result');
  const previewPhoto1 = document.getElementById('preview-photo-1');
  const previewPhoto2 = document.getElementById('preview-photo-2');
  const previewPhoto3 = document.getElementById('preview-photo-3');
  const previewFrame = document.getElementById('photostrip-preview-frame');
  const frameChoiceBtns = document.querySelectorAll('.frame-choice-btn');
  const shelfFrameItems = document.querySelectorAll('.photostrip-item[data-frame-select]');
  const btnSavePhoto = document.getElementById('btn-save-photo');
  const btnRetakePhoto = document.getElementById('btn-retake-photo');
  const photoboothToast = document.getElementById('photobooth-toast');

  let photoboothStream = null;
  let isCountingDown = false;
  let activeCountdownTimer = null;
  let nextPhotoTimer = null;
  let isFotbarSessionActive = false;
  let capturedPhotos = [];
  let selectedFrameIndex = 1; // Default: Frame 1 (Polkadot)
  const MAX_PHOTOS = 3;

  // 3 Pose Karakter Abel sesuai urutan referensi:
  // Foto 1: Abel menunjuk ke arah pengunjung (pose-1.png, sisi kanan)
  // Foto 2: Abel berpose tangan tanda metal 🤘 (pose-2.png, sisi kiri)
  // Foto 3: Abel berpose tanda peace ✌️ (pose-3.png, sisi kanan)
  const abelPoses = [
    {
      src: 'assets/image/pose-1.png',
      dataUrl: (window.PHOTOBOOTH_POSES && window.PHOTOBOOTH_POSES[0]) ? window.PHOTOBOOTH_POSES[0] : 'assets/image/pose-1.png',
      className: 'is-pose-1',
      align: 'right',
      heightRatio: 1.38,
      bottomOffsetRatio: 0.25,
      xOffsetRatio: 0.155
    },
    {
      src: 'assets/image/pose-2.png',
      dataUrl: (window.PHOTOBOOTH_POSES && window.PHOTOBOOTH_POSES[1]) ? window.PHOTOBOOTH_POSES[1] : 'assets/image/pose-2.png',
      className: 'is-pose-2',
      align: 'left',
      heightRatio: 1.22,
      bottomOffsetRatio: 0.145,
      xOffsetRatio: -0.018
    },
    {
      src: 'assets/image/pose-3.png',
      dataUrl: (window.PHOTOBOOTH_POSES && window.PHOTOBOOTH_POSES[2]) ? window.PHOTOBOOTH_POSES[2] : 'assets/image/pose-3.png',
      className: 'is-pose-3',
      align: 'right',
      heightRatio: 1.242,
      bottomOffsetRatio: 0.187,
      xOffsetRatio: 0.166
    }
  ];

  const preloadedPoseElements = {};
  abelPoses.forEach((pose, idx) => {
    const img = new Image();
    img.src = pose.dataUrl || pose.src;
    preloadedPoseElements[idx] = img;
  });

  const countdownImages = {
    3: 'assets/image/countdown-num-3.png?v=2',
    2: 'assets/image/countdown-num-2.png?v=2',
    1: 'assets/image/countdown-num-1.png?v=2'
  };

  // Preload gambar countdown dan frame agar tidak kedip
  Object.values(countdownImages).forEach(src => {
    const img = new Image();
    img.src = src;
  });
  [1, 2, 3, 4].forEach(idx => {
    const img = new Image();
    img.src = `assets/image/frame-photobooth-${idx}.png`;
  });

  function cancelActiveCountdown() {
    if (activeCountdownTimer) {
      clearInterval(activeCountdownTimer);
      activeCountdownTimer = null;
    }
    if (nextPhotoTimer) {
      clearTimeout(nextPhotoTimer);
      nextPhotoTimer = null;
    }
    isCountingDown = false;
    if (countdownOverlay) {
      countdownOverlay.style.display = 'none';
    }
    if (photoboothShutterBtn) {
      photoboothShutterBtn.disabled = (capturedPhotos.length >= MAX_PHOTOS);
    }
  }

  // Update tampilan pose Abel di dalam area kamera sesuai urutan foto saat ini (0 -> Pose 1, 1 -> Pose 2, 2 -> Pose 3)
  function updateAbelPoseOverlay(explicitPoseIndex) {
    if (btnStartFotbar) {
      btnStartFotbar.setAttribute('aria-pressed', isFotbarSessionActive ? 'true' : 'false');
      btnStartFotbar.classList.toggle('is-active', isFotbarSessionActive);
    }
    if (!photoboothAbelOverlay || !photoboothAbelImg) return;

    if (!isFotbarSessionActive || capturedPhotos.length >= MAX_PHOTOS) {
      photoboothAbelOverlay.style.display = 'none';
      return;
    }

    const poseIdx = (typeof explicitPoseIndex === 'number')
      ? Math.max(0, Math.min(explicitPoseIndex, abelPoses.length - 1))
      : Math.min(capturedPhotos.length, abelPoses.length - 1);
    const poseConfig = abelPoses[poseIdx];

    photoboothAbelImg.src = poseConfig.src;
    photoboothAbelImg.className = `photobooth-abel-img ${poseConfig.className}`;
    photoboothAbelOverlay.style.display = 'block';
  }

  // Start Front Camera with getUserMedia
  window.startPhotoboothCamera = async function() {
    if (screenResult && screenResult.style.display !== 'none') return; // sedang di screen hasil

    updateAbelPoseOverlay();
    updatePhotoCountUI();

    if (photoboothStream) {
      if (photoboothPlaceholder) photoboothPlaceholder.style.opacity = '0';
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (cameraStatusText) {
        cameraStatusText.textContent = 'Peramban Anda belum mendukung akses kamera langsung.';
      }
      if (photoboothPlaceholder) photoboothPlaceholder.style.opacity = '1';
      return;
    }

    if (cameraStatusText) {
      cameraStatusText.textContent = 'Mengaktifkan kamera... Mohon izinkan akses kamera pada peramban Anda.';
    }
    if (photoboothPlaceholder) photoboothPlaceholder.style.opacity = '1';

    try {
      const constraints = {
        video: {
          facingMode: 'user', // Kamera depan agar pengguna bisa melihat dirinya langsung bersama Abel
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      photoboothStream = stream;

      if (photoboothVideo) {
        photoboothVideo.srcObject = stream;
        photoboothVideo.onloadedmetadata = () => {
          photoboothVideo.play().catch(() => {});
          if (photoboothPlaceholder) photoboothPlaceholder.style.opacity = '0';
          updateAbelPoseOverlay();
        };
      }
    } catch (err) {
      console.warn('Photobooth Camera Error:', err);
      if (cameraStatusText) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          cameraStatusText.textContent = 'Izin kamera belum diberikan. Mohon izinkan akses kamera di peramban Anda untuk berfoto bersama Abel.';
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          cameraStatusText.textContent = 'Kamera tidak ditemukan pada perangkat Anda.';
        } else {
          cameraStatusText.textContent = 'Tidak dapat mengakses kamera: ' + (err.message || 'Error');
        }
      }
      if (photoboothPlaceholder) photoboothPlaceholder.style.opacity = '1';
    }
  };

  // Stop Camera Tracks when leaving Playground, cancelling session, or viewing Result
  window.stopPhotoboothCamera = function() {
    cancelActiveCountdown();
    if (photoboothStream) {
      photoboothStream.getTracks().forEach(track => track.stop());
      photoboothStream = null;
    }
    if (photoboothVideo) {
      photoboothVideo.srcObject = null;
    }
    if (photoboothPlaceholder) {
      photoboothPlaceholder.style.opacity = '1';
    }
    if (cameraStatusText) {
      cameraStatusText.textContent = 'Klik "Snap some picture with me!" untuk mulai berfoto bersama Abel!';
    }
  };

  // Helper untuk menggambar gambar/video ke dalam slot canvas dengan teknik 'cover' (proporsi wajah tidak gepeng/rusak)
  function drawImageCover(ctx, img, targetX, targetY, targetW, targetH) {
    const imgW = img.videoWidth || img.naturalWidth || img.width;
    const imgH = img.videoHeight || img.naturalHeight || img.height;
    if (!imgW || !imgH) return;
    const targetRatio = targetW / targetH;
    const imgRatio = imgW / imgH;
    
    let sX = 0, sY = 0, sW = imgW, sH = imgH;
    if (imgRatio > targetRatio) {
      sW = imgH * targetRatio;
      sX = (imgW - sW) / 2;
    } else {
      sH = imgW / targetRatio;
      sY = (imgH - sH) / 2;
    }
    
    ctx.drawImage(img, sX, sY, sW, sH, targetX, targetY, targetW, targetH);
  }

  // Beralih ke Tampilan Hasil & Pemilihan Frame (Tahap 2)
  function showPhotoboothResult() {
    if (capturedPhotos.length < 3) return;

    // Matikan stream kamera saat di halaman hasil
    window.stopPhotoboothCamera();

    if (screenCamera) screenCamera.style.display = 'none';
    if (screenResult) screenResult.style.display = 'flex';

    // Masukkan ketiga foto (Pengunjung + Abel Pose 1, 2, 3) ke dalam 3 slot kotak foto sesuai urutan pengambilan
    if (previewPhoto1) previewPhoto1.src = capturedPhotos[0];
    if (previewPhoto2) previewPhoto2.src = capturedPhotos[1];
    if (previewPhoto3) previewPhoto3.src = capturedPhotos[2];

    // Atur tampilan frame terpilih
    setPhotoboothFrame(selectedFrameIndex, false);
  }

  // Kembali ke Tampilan Pengambilan Foto (Kamera)
  function showPhotoboothCamera() {
    if (screenResult) screenResult.style.display = 'none';
    if (screenCamera) screenCamera.style.display = 'flex';

    if (currentPage === 'playground') {
      window.startPhotoboothCamera();
    }
  }

  // Ganti Pilihan Frame
  function setPhotoboothFrame(frameIdx, playSound = true) {
    selectedFrameIndex = frameIdx;
    if (previewFrame) {
      previewFrame.src = `assets/image/frame-photobooth-${frameIdx}.png`;
    }

    frameChoiceBtns.forEach(btn => {
      const isCurrent = parseInt(btn.getAttribute('data-frame'), 10) === frameIdx;
      btn.classList.toggle('is-selected', isCurrent);
      btn.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
    });

    if (playSound && window.AudioEngine) {
      window.AudioEngine.playPopSound();
    }
  }

  // Capture Photo (Kamera Pengunjung + Karakter Abel Pose 1/2/3 sesuai urutan) ke Canvas
  async function capturePhoto(explicitPhotoIndex) {
    if (!photoboothVideo || !snapshotCanvas) return;

    const currentIdx = (typeof explicitPhotoIndex === 'number')
      ? explicitPhotoIndex
      : capturedPhotos.length;
    if (currentIdx >= MAX_PHOTOS) return;

    const ctx = snapshotCanvas.getContext('2d');
    // Gunakan dimensi slot photostrip (947 x 631) agar hasil foto & proporsi karakter Abel 100% pas tanpa terpotong
    const slotW = 947;
    const slotH = 631;
    
    snapshotCanvas.width = slotW;
    snapshotCanvas.height = slotH;

    ctx.clearRect(0, 0, slotW, slotH);

    // 1. Gambar kamera pengunjung (dicerminkan secara horizontal & dipotong proporsional 'cover' tanpa merusak proporsi wajah)
    const hasLiveVideo = Boolean(photoboothStream && photoboothVideo.readyState >= 2 && (photoboothVideo.videoWidth > 0));
    if (hasLiveVideo) {
      ctx.save();
      ctx.translate(slotW, 0);
      ctx.scale(-1, 1);
      drawImageCover(ctx, photoboothVideo, 0, 0, slotW, slotH);
      ctx.restore();
    } else {
      ctx.fillStyle = '#f4f0e6';
      ctx.fillRect(0, 0, slotW, slotH);
    }

    // 2. Gambar ilustrasi karakter Abel HANYA jika sesi fotbar aktif (tombol "Snap some picture with me!" sudah diklik).
    // Jika tombol tersebut tidak diklik, maka hanya foto kamera pengunjung seperti biasa tanpa ilustrasi.
    if (isFotbarSessionActive) {
      const poseConfig = abelPoses[currentIdx];
      const poseSource = poseConfig.dataUrl || poseConfig.src;
      let poseImgEl = preloadedPoseElements[currentIdx];
      if (!poseImgEl || !poseImgEl.complete || poseImgEl.naturalWidth === 0) {
        try {
          poseImgEl = await loadImage(poseSource, `Pose Abel ${currentIdx + 1}`);
          preloadedPoseElements[currentIdx] = poseImgEl;
        } catch (err) {
          console.warn('Gagal memuat gambar pose Abel:', err);
        }
      }

      if (poseImgEl && (poseImgEl.naturalWidth > 0 || poseImgEl.width > 0)) {
        const pW = poseImgEl.naturalWidth || poseImgEl.width;
        const pH = poseImgEl.naturalHeight || poseImgEl.height;
        const drawH = slotH * poseConfig.heightRatio;
        const drawW = drawH * (pW / pH);
        const drawX = (poseConfig.align === 'left')
          ? (slotW * poseConfig.xOffsetRatio)
          : (slotW - drawW + (slotW * poseConfig.xOffsetRatio));
        const drawY = slotH - drawH + (slotH * poseConfig.bottomOffsetRatio);
        ctx.drawImage(poseImgEl, drawX, drawY, drawW, drawH);
      }
    }

    let dataUrl = '';
    try {
      dataUrl = snapshotCanvas.toDataURL('image/png');
    } catch (e) {
      console.warn('Canvas export failed:', e);
    }

    if (dataUrl) {
      capturedPhotos.push(dataUrl);
    }

    // Efek Flash Putih
    if (photoboothFlash) {
      photoboothFlash.classList.add('is-flashing');
      setTimeout(() => {
        photoboothFlash.classList.remove('is-flashing');
      }, 160);
    }

    // Suara Jepretan Kamera
    if (window.AudioEngine) {
      window.AudioEngine.playCameraShutterSound();
    }

    // Update Counter UI (1/3, 2/3, 3/3) dan LANGSUNG ganti pose Abel ke pose berikutnya
    updatePhotoCountUI();
    updateAbelPoseOverlay();
  }

  // Update photo counter UI (0/3, 1/3, 2/3, 3/3) & tombol kontrol sesi
  function updatePhotoCountUI() {
    const count = capturedPhotos.length;
    if (counterBadge) {
      counterBadge.textContent = `${count}/${MAX_PHOTOS}`;
    }

    if (count >= MAX_PHOTOS) {
      if (photoboothShutterBtn) {
        photoboothShutterBtn.disabled = true;
      }
      if (resetBtn) {
        resetBtn.style.display = 'inline-flex';
      }
      if (proceedBtn) {
        proceedBtn.style.display = 'inline-flex';
      }
      if (cancelBtn) {
        cancelBtn.style.display = 'none';
      }
    } else {
      if (photoboothShutterBtn) {
        photoboothShutterBtn.disabled = isCountingDown;
      }
      if (resetBtn) {
        resetBtn.style.display = (count > 0) ? 'inline-flex' : 'none';
      }
      if (proceedBtn) {
        proceedBtn.style.display = 'none';
      }
      if (cancelBtn) {
        cancelBtn.style.display = (isFotbarSessionActive || count > 0) ? 'inline-flex' : 'none';
      }
    }
  }

  // Run Countdown 3, 2, 1 sebelum foto diambil & otomatis lanjut ke pose berikutnya hingga 3 foto selesai
  function runCountdown() {
    if (isCountingDown) return;
    if (capturedPhotos.length >= MAX_PHOTOS) return;

    if (nextPhotoTimer) {
      clearTimeout(nextPhotoTimer);
      nextPhotoTimer = null;
    }

    const currentPhotoIndex = capturedPhotos.length;
    // Pastikan pose Abel yang ditampilkan di layar kamera sesuai dengan foto yang sedang diambil (0 -> Pose 1, 1 -> Pose 2, 2 -> Pose 3)
    updateAbelPoseOverlay(currentPhotoIndex);

    isCountingDown = true;
    if (photoboothShutterBtn) photoboothShutterBtn.disabled = true;

    let step = 3;

    function showStep(num) {
      if (!countdownOverlay || !countdownImg) return;
      countdownImg.src = countdownImages[num];
      countdownOverlay.style.display = 'flex';
      if (window.AudioEngine) {
        window.AudioEngine.playCountdownBeep(num === 1);
      }
    }

    showStep(3);

    activeCountdownTimer = setInterval(async () => {
      step--;
      if (step >= 1) {
        showStep(step);
      } else {
        clearInterval(activeCountdownTimer);
        activeCountdownTimer = null;
        if (countdownOverlay) {
          countdownOverlay.style.display = 'none';
        }
        isCountingDown = false;

        // Ambil foto untuk index saat ini, lalu capturePhoto() langsung mengganti ilustrasi Abel ke pose berikutnya
        await capturePhoto(currentPhotoIndex);

        // Jika sudah mencapai 3 foto (Pose 1, Pose 2, Pose 3), tampilkan hasil akhir dalam frame photostrip.
        // Jika belum 3 foto (baru 1/3 atau 2/3), ilustrasi Abel sudah berganti ke pose berikutnya dan menunggu pengunjung menekan tombol foto lagi.
        if (capturedPhotos.length >= MAX_PHOTOS) {
          nextPhotoTimer = setTimeout(() => {
            nextPhotoTimer = null;
            showPhotoboothResult();
          }, 650);
        }
      }
    }, 1000);
  }

  // Mulai / Mulai Ulang Sesi Foto dari Awal (Tidak mencampur foto dari sesi sebelumnya)
  async function startFreshFotbarSession(autoStartSequence = false) {
    cancelActiveCountdown();
    capturedPhotos = [];
    isFotbarSessionActive = true;

    if (screenResult && screenResult.style.display !== 'none') {
      screenResult.style.display = 'none';
      if (screenCamera) screenCamera.style.display = 'flex';
    }

    updatePhotoCountUI();
    updateAbelPoseOverlay(0);
    await window.startPhotoboothCamera();

    if (autoStartSequence) {
      runCountdown();
    }
  }

  // Batalkan Sesi Foto & kembali ke tampilan foto biasa tanpa ilustrasi Abel
  function cancelFotbarSession() {
    cancelActiveCountdown();
    capturedPhotos = [];
    isFotbarSessionActive = false;
    if (screenResult && screenResult.style.display !== 'none') {
      screenResult.style.display = 'none';
      if (screenCamera) screenCamera.style.display = 'flex';
    }
    updateAbelPoseOverlay();
    updatePhotoCountUI();
  }

  window.preparePhotoboothIdleView = function() {
    if (capturedPhotos.length === 0) {
      updateAbelPoseOverlay();
      updatePhotoCountUI();
    }
  };

  // Handle Shutter Button Merah Click (Jika "Snap some picture with me!" tidak diklik, foto biasa tanpa ilustrasi; jika sudah diklik, foto bersama ilustrasi Pose 1, 2, 3)
  if (photoboothShutterBtn) {
    photoboothShutterBtn.addEventListener('pointerdown', () => {
      if (isCountingDown || capturedPhotos.length >= MAX_PHOTOS) return;
      photoboothShutterBtn.classList.add('pressed');
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });

    const releaseShutterPress = () => {
      if (photoboothShutterBtn) photoboothShutterBtn.classList.remove('pressed');
    };
    photoboothShutterBtn.addEventListener('pointerup', releaseShutterPress);
    photoboothShutterBtn.addEventListener('pointerleave', releaseShutterPress);
    photoboothShutterBtn.addEventListener('pointercancel', releaseShutterPress);

    photoboothShutterBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      if (isCountingDown) return;
      if (capturedPhotos.length >= MAX_PHOTOS) return;

      if (nextPhotoTimer) {
        clearTimeout(nextPhotoTimer);
        nextPhotoTimer = null;
      }

      updateAbelPoseOverlay();
      updatePhotoCountUI();

      if (!photoboothStream && typeof window.startPhotoboothCamera === 'function') {
        await window.startPhotoboothCamera();
      }
      runCountdown();
    });
  }

  // Handle "Snap some picture with me!" Button Click (Toggle On / Off Ilustrasi Abel):
  // - Saat sedang Off (false) -> diklik menjadi On (true): memunculkan ilustrasi Abel (Pose 1) & siap berfoto bersama Abel
  // - Saat sedang On (true) -> diklik menjadi Off (false): menyembunyikan (turn off) ilustrasi Abel & kembali ke mode foto biasa
  // - Jika diklik kembali -> memunculkan (turn on) kembali ilustrasi Abel
  if (btnStartFotbar) {
    btnStartFotbar.addEventListener('pointerdown', () => {
      btnStartFotbar.classList.add('pressed');
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });

    const releaseFotbarPress = () => {
      btnStartFotbar.classList.remove('pressed');
    };
    btnStartFotbar.addEventListener('pointerup', releaseFotbarPress);
    btnStartFotbar.addEventListener('pointerleave', releaseFotbarPress);
    btnStartFotbar.addEventListener('pointercancel', releaseFotbarPress);

    btnStartFotbar.addEventListener('click', async (e) => {
      e.preventDefault();
      if (isFotbarSessionActive) {
        // Turn OFF ilustrasi Abel & kembali ke mode foto biasa
        cancelFotbarSession();
      } else {
        // Turn ON ilustrasi Abel & mulai dari Pose 1
        await startFreshFotbarSession(false);
      }
    });
  }

  // Reset / Ulangi Pengambilan Ketiga Foto dari Awal (kembali ke mode foto biasa kecuali "Snap some picture with me!" diklik)
  async function resetPhotoSession() {
    cancelActiveCountdown();
    capturedPhotos = [];
    isFotbarSessionActive = false;

    if (screenResult && screenResult.style.display !== 'none') {
      screenResult.style.display = 'none';
      if (screenCamera) screenCamera.style.display = 'flex';
    }

    updatePhotoCountUI();
    updateAbelPoseOverlay();
    await window.startPhotoboothCamera();
  }

  if (resetBtn) {
    resetBtn.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      resetPhotoSession();
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });
    cancelBtn.addEventListener('click', (e) => {
      e.preventDefault();
      cancelFotbarSession();
    });
  }

  if (proceedBtn) {
    proceedBtn.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });
    proceedBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showPhotoboothResult();
    });
  }

  // Frame selector button clicks (Screen 2)
  frameChoiceBtns.forEach(btn => {
    btn.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const fIdx = parseInt(btn.getAttribute('data-frame'), 10);
      setPhotoboothFrame(fIdx, true);
    });
  });

  // Shelf frame item clicks (Screen 1)
  shelfFrameItems.forEach(item => {
    item.addEventListener('click', () => {
      const fIdx = parseInt(item.getAttribute('data-frame-select'), 10);
      setPhotoboothFrame(fIdx, true);
      // Jika sudah ada 3 foto, langsung buka hasil
      if (capturedPhotos.length >= MAX_PHOTOS) {
        showPhotoboothResult();
      }
    });
  });

  // Tombol Ambil Ulang di Screen 2
  if (btnRetakePhoto) {
    btnRetakePhoto.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });
    btnRetakePhoto.addEventListener('click', (e) => {
      e.preventDefault();
      resetPhotoSession();
    });
  }

  // Helper mendeteksi apakah URL mengarah ke domain eksternal (memerlukan CORS)
  function isExternalUrl(url) {
    if (!url || typeof url !== 'string') return false;
    // Data URLs, Blob URLs, dan relative paths lokal bukan domain eksternal
    if (url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('/') || url.startsWith('./') || url.startsWith('../') || url.startsWith('assets/')) {
      return false;
    }
    try {
      const parsed = new URL(url, window.location.href);
      return parsed.origin !== window.location.origin;
    } catch (e) {
      return false;
    }
  }

  // Helper memuat gambar dengan Promise dan penanganan error yang spesifik
  function loadImage(source, label = 'gambar') {
    return new Promise((resolve, reject) => {
      if (!source) {
        return reject(new Error(`Sumber ${label} tidak ditemukan atau kosong.`));
      }

      // Jika source berupa elemen HTMLImageElement yang sudah selesai dimuat di DOM
      if (source instanceof HTMLImageElement) {
        if (source.complete && source.naturalWidth > 0) {
          return resolve(source);
        }
        source = source.src;
      }

      if (typeof source !== 'string' || !source.trim()) {
        return reject(new Error(`Format sumber ${label} tidak valid.`));
      }

      const img = new Image();

      // PENTING: Hanya set crossOrigin jika URL benar-benar berasal dari domain eksternal.
      // JANGAN set crossOrigin untuk data:, blob:, file://, atau relative path lokal!
      if (isExternalUrl(source)) {
        img.crossOrigin = 'anonymous';
      }

      img.onload = () => {
        if (img.naturalWidth === 0 || img.naturalHeight === 0) {
          reject(new Error(`Dimensi ${label} tidak valid atau gambar rusak.`));
        } else {
          resolve(img);
        }
      };

      img.onerror = () => {
        const previewText = source.startsWith('data:')
          ? 'data:image (base64)'
          : (source.length > 50 ? source.slice(0, 47) + '...' : source);
        reject(new Error(`Gagal memuat ${label} [${previewText}]`));
      };

      img.src = source;

      // Jika gambar sudah selesai dimuat dari cache peramban
      if (img.complete && img.naturalWidth !== 0) {
        resolve(img);
      }
    });
  }

  // Tampilkan notifikasi toast photobooth
  let photoboothToastTimer = null;
  function showPhotoboothToast(message, isError = false) {
    if (!photoboothToast) return;
    photoboothToast.textContent = message;
    photoboothToast.classList.toggle('is-error', isError);
    photoboothToast.style.display = 'inline-flex';

    if (photoboothToastTimer) {
      clearTimeout(photoboothToastTimer);
    }
    photoboothToastTimer = setTimeout(() => {
      photoboothToast.style.display = 'none';
      photoboothToast.classList.remove('is-error');
    }, 4500);
  }

  // ==========================================================
  // GENERATE & DOWNLOAD HASIL PHOTOBOOTH (1196 x 2884 px)
  // ==========================================================
  async function downloadPhotoboothResult() {
    // 1. Ambil 3 foto dari state atau dari elemen preview di DOM
    let photos = [];
    if (capturedPhotos && capturedPhotos.length >= 3) {
      photos = [capturedPhotos[0], capturedPhotos[1], capturedPhotos[2]];
    } else {
      const p1 = previewPhoto1 && previewPhoto1.src;
      const p2 = previewPhoto2 && previewPhoto2.src;
      const p3 = previewPhoto3 && previewPhoto3.src;
      if (p1 && p2 && p3 && !p1.endsWith('#') && !p1.endsWith('/')) {
        photos = [p1, p2, p3];
      }
    }

    if (photos.length < 3 || !photos[0] || !photos[1] || !photos[2]) {
      showPhotoboothToast('Foto belum berhasil disimpan: Silakan ambil 3 foto terlebih dahulu.', true);
      return;
    }

    // 2. Tampilkan indikator proses pada tombol
    if (btnSavePhoto) {
      btnSavePhoto.disabled = true;
      const span = btnSavePhoto.querySelector('span');
      if (span) span.textContent = 'Menyimpan...';
    }

    try {
      // 3. Inisialisasi Canvas resolusi tinggi (1196 x 2884 px)
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = 1196;
      exportCanvas.height = 2884;
      const ctx = exportCanvas.getContext('2d');
      if (!ctx) {
        throw new Error('Canvas 2D context tidak dapat diinisialisasi.');
      }

      // Latar belakang putih bersih
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1196, 2884);

      // Koordinat slot foto pada frame (Presisi 100% dari pixel asli)
      const slots = [
        { x: 124, y: 179, w: 947, h: 631 },
        { x: 124, y: 939, w: 947, h: 632 },
        { x: 124, y: 1700, w: 947, h: 631 }
      ];

      // 4. Tunggu seluruh 3 foto berhasil dimuat sepenuhnya dengan label deskriptif
      const loadedPhotos = await Promise.all([
        loadImage(photos[0], 'Foto 1'),
        loadImage(photos[1], 'Foto 2'),
        loadImage(photos[2], 'Foto 3')
      ]);

      // 5. Gambar 3 foto ke dalam masing-masing slot dengan proporsi cover
      loadedPhotos.forEach((img, i) => {
        drawImageCover(ctx, img, slots[i].x, slots[i].y, slots[i].w, slots[i].h);
      });

      // 6. Muat desain frame asli yang sedang dipilih (Gunakan cache base64 jika tersedia agar bebas CORS & tainting)
      const frameSource = (window.PHOTOBOOTH_FRAMES && window.PHOTOBOOTH_FRAMES[selectedFrameIndex])
        ? window.PHOTOBOOTH_FRAMES[selectedFrameIndex]
        : `assets/image/frame-photobooth-${selectedFrameIndex}.png`;
      const frameImg = await loadImage(frameSource, `Desain Frame ${selectedFrameIndex}`);

      // 7. Gambar frame di lapisan paling depan (seluruh ilustrasi & tulisan masuk ke hasil)
      ctx.drawImage(frameImg, 0, 0, 1196, 2884);

      // 8. Konversi Canvas menjadi Blob PNG menggunakan canvas.toBlob() (Kompatibel Chrome & Safari)
      const blob = await new Promise((resolve, reject) => {
        if (typeof exportCanvas.toBlob === 'function') {
          exportCanvas.toBlob((b) => {
            if (b) {
              resolve(b);
            } else {
              // Fallback jika toBlob menghasilkan null pada lingkungan tertentu
              try {
                const dataUrl = exportCanvas.toDataURL('image/png');
                const binStr = atob(dataUrl.split(',')[1]);
                const len = binStr.length;
                const arr = new Uint8Array(len);
                for (let i = 0; i < len; i++) {
                  arr[i] = binStr.charCodeAt(i);
                }
                resolve(new Blob([arr], { type: 'image/png' }));
              } catch (err) {
                reject(new Error('Gagal menghasilkan file PNG dari Canvas: ' + err.message));
              }
            }
          }, 'image/png');
        } else {
          try {
            const dataUrl = exportCanvas.toDataURL('image/png');
            const binStr = atob(dataUrl.split(',')[1]);
            const len = binStr.length;
            const arr = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
              arr[i] = binStr.charCodeAt(i);
            }
            resolve(new Blob([arr], { type: 'image/png' }));
          } catch (err) {
            reject(new Error('Canvas export tidak didukung oleh browser ini: ' + err.message));
          }
        }
      });

      if (!blob || blob.size === 0) {
        throw new Error('Hasil pembuatan gambar kosong.');
      }

      // 9. Buat Blob URL dan unduh menggunakan anchor element
      const blobUrl = URL.createObjectURL(blob);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.style.display = 'none';
      downloadAnchor.href = blobUrl;
      downloadAnchor.download = 'Jemabel-Photobooth.png';
      downloadAnchor.rel = 'noopener';
      document.body.appendChild(downloadAnchor);

      // Pemicu klik yang kompatibel dengan Safari dan Chrome
      downloadAnchor.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));

      // Bersihkan elemen anchor dan Blob URL setelah peramban mengunduh file
      setTimeout(() => {
        if (downloadAnchor.parentNode) {
          downloadAnchor.parentNode.removeChild(downloadAnchor);
        }
        URL.revokeObjectURL(blobUrl);
      }, 2500);

      // Audio feedback saat unduhan berhasil
      if (window.AudioEngine) {
        window.AudioEngine.playProjectClickSound();
      }

      // Tampilkan notifikasi sukses
      showPhotoboothToast('✨ Foto berhasil diunduh! Silakan periksa folder Downloads Anda.', false);

    } catch (err) {
      console.error('Error saat menyimpan photobooth:', err);
      showPhotoboothToast('Foto belum berhasil disimpan: ' + (err.message || 'Terjadi kesalahan sistem'), true);
    } finally {
      if (btnSavePhoto) {
        btnSavePhoto.disabled = false;
        const span = btnSavePhoto.querySelector('span');
        if (span) span.textContent = 'Save Photo';
      }
    }
  }

  if (btnSavePhoto) {
    btnSavePhoto.addEventListener('pointerdown', () => {
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    });
    btnSavePhoto.addEventListener('click', (e) => {
      e.preventDefault();
      downloadPhotoboothResult();
    });
  }

  // Keyboard navigation support
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      if (currentPage === 'home') switchPage('about');
      else if (currentPage === 'about') switchPage('project');
      else if (currentPage === 'project') switchPage('illustration');
      else if (currentPage === 'illustration') {
        if (illustrationSubView === 'detail') {
          slideCarousel(1);
        } else {
          switchPage('playground');
        }
      } else if (currentPage === 'playground') {
        switchPage('contact');
      }
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    } else if (e.key === 'ArrowLeft') {
      if (currentPage === 'contact') {
        switchPage('playground');
      } else if (currentPage === 'playground') {
        switchPage('illustration');
      } else if (currentPage === 'illustration') {
        if (illustrationSubView === 'detail') {
          slideCarousel(-1);
        } else {
          switchPage('project');
        }
      } else if (currentPage === 'project') {
        switchPage('about');
      } else if (currentPage === 'about') {
        switchPage('home');
      }
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    } else if (e.key === 'Escape') {
      if (currentPage === 'illustration') {
        if (illustrationSubView === 'detail') showIllustrationGrid();
        else switchPage('project');
      } else if (currentPage === 'graphic-design') {
        if (graphicDesignSubView === 'detail') showGraphicDesignGrid();
        else switchPage('project');
      } else if (currentPage === '3d-modelling') {
        if (modelingSubView === 'detail') showModelingGrid();
        else switchPage('project');
      } else if (currentPage === 'group-works') {
        if (groupWorksSubView === 'detail') showGroupWorksGrid();
        else switchPage('project');
      } else if (currentPage !== 'home') {
        switchPage('home');
      }
      if (window.AudioEngine) window.AudioEngine.playPressSound();
    }
  });
});


