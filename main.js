/* ================================================================================
   📑 فهرس أقسام محاكي اليد ثلاثي الأبعاد
   ================================================================================
   01 - استيراد المكتبات
   02 - الترجمات وإعداد اللغة
   03 - عناصر الواجهة والإعدادات
   04 - القيم الافتراضية وحالة اليد
   05 - إعداد المشهد وتحميل النموذج ثلاثي الأبعاد
   06 - الخامات والألوان
   07 - أدوات النسخ والإشعارات
   08 - الحركة والانتقال بين أوضاع اليد
   09 - هيكل العظام والتحكم الاحترافي في الأصابع V3
   10 - أوضاع الإشارات الجاهزة
   11 - الإضاءة والكاميرا والتحكم في العرض
   12 - التصيير وتغيير حجم الشاشة
   13 - حفظ الصور
   14 - حلقة الحركة وتحديث المشهد
   15 - تبديل اللغة وإعادة بناء لوحة التحكم
   ================================================================================ */

/* ================================================================================
   🚀 MARO HAND SIMULATOR
   ================================================================================ */

import * as THREE from './libs/three/three.module.js';
import { OrbitControls }from './libs/three/OrbitControls.js';
import { GLTFLoader }from './libs/three/GLTFLoader.js';
import { OutlineEffect }from './libs/three/OutlineEffect.js';
import GSAP from './libs/gsap/index.js';
import { Pane }from './libs/tweakpane/tweakpane.js';

/* ================================================================================
   🌐 القسم 02 — الترجمات وإعداد اللغة
   ================================================================================ */
const TRANSLATIONS = {
  ar: {
    'app-title':     '🤚 محاكي إيماءات اليد',
    'raised-hand':   '✋ يد مرفوعة',
    'raised-finger': '☝️ إصبع مرفوع',
    'rock-on':       '🤘 شارة الروك',
    'peace':         '✌️ علامة السلام',
    'hang-loose':    '🤙 شاكا',
    'fu':            '✌️ إصبعان مرفوعان',
    'vulcan-salute': '🖖 تحية فولكان',
    'thumbs-up':     '👍 ممتاز',
    'thumbs-down':   '👎 سيئ',
    'ok-sign':       '👌 حسناً',
    'pointing':      '👉 إشارة',
    'fist':          '✊ قبضة',
    'open-palm':     '🖐️ كف مفتوح',
    'call-me':       '🤙 اتصل بي',
    'three-fingers': '🖖 ثلاثة',
    'i-love-you':    '🤟 أحبك',
    'crossed-fingers':'🤞 متقاطعة',
    'pinch':         '🤏 قرصة',
    'point-up':      '👆 للأعلى',
    'italian':       '🤌 إيطالية',
    'finger-heart':  '🫰 قلب',
    'screenshot':    '💾 حفظ الصورة',
    'lang-toggle':   '🌐 English',
    'settings-toggle': '⚙️ الإعدادات',
    'settings-close': '❌ إغلاق الإعدادات',
    'back-btn':      '↩️ رجوع',
    'created-by':    'صُنع بواسطة',
    'tab-hand':      'اليد 🤟',
    'tab-colors':    'الألوان 🎨',
    'folder-clench': 'قبض الأصابع',
    'folder-spread': 'فتح الأصابع والتحكم في الانتشار',
    'open-all': '✋ فتح جميع الأصابع',
    'close-all': '✊ قبض جميع الأصابع',
    'reset-fingers': '↺ إعادة ضبط الأصابع',
    'lbl-bg':        'الخلفية',
    'lbl-hand':      'اليد',
    'lbl-shirt':     'القميص',
    'lbl-vest':      'السترة',
    'lbl-wrist':     'الرسغ',
    'lbl-thumb':     'الإبهام',
    'lbl-index':     'السبابة',
    'lbl-middle':    'الوسطى',
    'lbl-ring':      'البنصر',
    'lbl-pinky':     'الخنصر',
    'lbl-thumbz':    'انتشار الإبهام',
    'lbl-indexz':    'انتشار السبابة',
    'lbl-middlez':   'انتشار الوسطى',
    'lbl-ringz':     'انتشار البنصر',
    'lbl-pinkyz':    'انتشار الخنصر',
    'loading':       '⏳ جاري تحميل النموذج...',
    'loading-error': '❌ فشل تحميل النموذج. تأكد من وجود hand.glb',
    'copy-params':   '📋 نسخ قيم PARAMS',
    'copy-spread':   '📋 نسخ قيم الانتشار',
    'copy-colors':   '📋 نسخ الألوان',
    'copy-pose':     '📦 نسخ Pose كامل',
    'copy-done-params': '✅ تم نسخ قيم PARAMS',
    'copy-done-spread': '✅ تم نسخ قيم الانتشار',
    'copy-done-colors': '✅ تم نسخ الألوان',
    'copy-done-pose':   '✅ تم نسخ الـ Pose الكامل',
    'copy-fail':     '❌ فشل النسخ',
  },
  en: {
    'app-title':     '🤚 Hand Pose Simulator',
    'raised-hand':   '✋ Raised Hand',
    'raised-finger': '☝️ Raised Finger',
    'rock-on':       '🤘 Rock On',
    'peace':         '✌️ Peace',
    'hang-loose':    '🤙 Hang Loose',
    'fu':            '✌️ Two Fingers Raised',
    'vulcan-salute': '🖖 Vulcan Salute',
    'thumbs-up':     '👍 Thumbs Up',
    'thumbs-down':   '👎 Thumbs Down',
    'ok-sign':       '👌 OK Sign',
    'pointing':      '👉 Pointing',
    'fist':          '✊ Fist',
    'open-palm':     '🖐️ Open Palm',
    'call-me':       '🤙 Call Me',
    'three-fingers': '🖖 Three Fingers',
    'i-love-you':    '🤟 I Love You',
    'crossed-fingers':'🤞 Crossed Fingers',
    'pinch':         '🤏 Pinch',
    'point-up':      '👆 Point Up',
    'italian':       '🤌 Italian',
    'finger-heart':  '🫰 Finger Heart',
    'screenshot':    '💾 Save Image',
    'lang-toggle':   '🌐 عربي',
    'settings-toggle': '⚙️ Settings',
    'settings-close': '❌ Close Settings',
    'back-btn':      '↩️ Back',
    'created-by':    'Created by',
    'tab-hand':      'Hand 🤟',
    'tab-colors':    'Colors 🎨',
    'folder-clench': 'Clench',
    'folder-spread': 'Finger Spread & Abduction',
    'open-all': '✋ Open All Fingers',
    'close-all': '✊ Close All Fingers',
    'reset-fingers': '↺ Reset Fingers',
    'lbl-bg':        'Background',
    'lbl-hand':      'Hand',
    'lbl-shirt':     'Shirt',
    'lbl-vest':      'Vest',
    'lbl-wrist':     'Wrist',
    'lbl-thumb':     'Thumb',
    'lbl-index':     'Index',
    'lbl-middle':    'Middle',
    'lbl-ring':      'Ring',
    'lbl-pinky':     'Pinky',
    'lbl-thumbz':    'Thumb spread',
    'lbl-indexz':    'Index spread',
    'lbl-middlez':   'Middle spread',
    'lbl-ringz':     'Ring spread',
    'lbl-pinkyz':    'Pinky spread',
    'loading':       '⏳ Loading 3D model...',
    'loading-error': '❌ Failed to load model. Make sure hand.glb exists.',
    'copy-params':   '📋 Copy PARAMS',
    'copy-spread':   '📋 Copy spread',
    'copy-colors':   '📋 Copy colors',
    'copy-pose':     '📦 Copy full pose',
    'copy-done-params': '✅ PARAMS copied',
    'copy-done-spread': '✅ Spread copied',
    'copy-done-colors': '✅ Colors copied',
    'copy-done-pose':   '✅ Full pose copied',
    'copy-fail':     '❌ Copy failed',
  }
};

let currentLang = localStorage.getItem('lang') || 'ar';
const t = (key) => TRANSLATIONS[currentLang][key] || key;

/* ================================================================================
   🧭 القسم 03 — عناصر الواجهة والإعدادات
   ================================================================================ */
const paneElement = document.getElementById('pane');
const settingsBtn = document.getElementById('settings-toggle');
const backBtn = document.getElementById('back-btn');

let isSettingsOpen = false;

if (paneElement) paneElement.classList.add('hidden');

function updateSettingsButton() {
  if (!settingsBtn) return;
  if (isSettingsOpen) {
    settingsBtn.textContent = t('settings-close');
    if (paneElement) paneElement.classList.remove('hidden');
  } else {
    settingsBtn.textContent = t('settings-toggle');
    if (paneElement) paneElement.classList.add('hidden');
  }
}
updateSettingsButton();

if (settingsBtn) {
  settingsBtn.addEventListener('click', () => {
    isSettingsOpen = !isSettingsOpen;
    updateSettingsButton();
  });
}

if (backBtn) {
  backBtn.addEventListener('click', () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'https://alostoura-official.github.io/';
    }
  });
}

/* ================================================================================
   🎛️ القسم 03.1 — لوحة التحكم Tweakpane
   ================================================================================ */
const pane = new Pane({ container: document.getElementById('pane') })
let paneState = { tab: null, clench: null, spread: null }

/* ================================================================================
   ⚙️ القسم 04 — القيم الافتراضية ومعلمات وضع اليد
   ================================================================================ */
const PARAMS = {
  bg: 0x4b46b2,
  hand: 0xe7a183,
  shirt: 0x303030,
  vest: 0xe7d55c,
  wrist: 0.1,
  thumb: 0.25,
  index: 0.25,
  middle: 1.1,
  ring: 1.1,
  pinky: 0.25,
  thumbz: -0.15,
  indexz: -0.3,
  middlez: -0.08,
  ringz: -0.22,
  pinkyz: -0.52
}

/* ================================================================================
   🎬 القسم 05 — إنشاء مشهد Three.js
   ================================================================================ */
const canvas = document.querySelector('canvas.webgl')
const scene = new THREE.Scene()
scene.background = new THREE.Color(PARAMS.bg)

/* ================================================================================
   🖐️ القسم 05.1 — تحميل نموذج اليد ثلاثي الأبعاد
   ================================================================================ */
const loadingOverlay = document.getElementById('loading-overlay')
const loadingText = document.getElementById('loading-text')
if (loadingText) loadingText.textContent = t('loading')

const gltfLoader = new GLTFLoader()
THREE.Cache.enabled = true

gltfLoader.load(
  './hand.glb',
  (gltf) => {
    scene.add(gltf.scene.children[0])
    setMaterials()
    setBones()
    setTimeout(() => {
      if (loadingOverlay) loadingOverlay.classList.add('hidden')
    }, 300)
  },
  (xhr) => {
    if (xhr.total > 0 && loadingText) {
      const percent = Math.round((xhr.loaded / xhr.total) * 100)
      loadingText.textContent = `${t('loading')} (${percent}%)`
    }
  },
  (error) => {
    console.error('❌ خطأ في تحميل النموذج:', error)
    if (loadingText) {
      loadingText.textContent = t('loading-error')
      loadingText.style.color = '#f87171'
      const retryBtn = document.createElement('button')
      retryBtn.textContent = '🔄 إعادة المحاولة'
      retryBtn.style.cssText = `margin-top: 1rem; padding: 0.5rem 1.5rem; background: #fff; color: #333; border: none; border-radius: 999px; cursor: pointer; font-family: 'Cairo', sans-serif; font-weight: bold;`
      retryBtn.onclick = () => location.reload()
      loadingText.appendChild(document.createElement('br'))
      loadingText.appendChild(retryBtn)
    }
  }
)

/* ================================================================================
   🎨 القسم 06 — الخامات والألوان
   ================================================================================ */
const handMaterial = new THREE.MeshToonMaterial()
const shirtMaterial = new THREE.MeshToonMaterial()
const vestMaterial = new THREE.MeshToonMaterial()

const setMaterials = () => {
  const textureLoader = new THREE.TextureLoader()
  const gradientTexture = textureLoader.load('3.jpg')
  gradientTexture.minFilter = THREE.NearestFilter
  gradientTexture.magFilter = THREE.NearestFilter
  gradientTexture.generateMipmaps = false

  handMaterial.color = new THREE.Color(PARAMS.hand)
  handMaterial.gradientMap = gradientTexture
  handMaterial.roughness = 0.7
  handMaterial.emissive = new THREE.Color(PARAMS.hand)
  handMaterial.emissiveIntensity = 0.2
  scene.getObjectByName('Hand').material = handMaterial

  shirtMaterial.color = new THREE.Color(PARAMS.shirt)
  shirtMaterial.gradientMap = gradientTexture
  scene.getObjectByName('Shirt').material = shirtMaterial

  vestMaterial.color = new THREE.Color(PARAMS.vest)
  vestMaterial.gradientMap = gradientTexture
  scene.getObjectByName('Vest').material = vestMaterial
}

/* ================================================================================
   📋 القسم 07 — أدوات نسخ القيم والإشعارات
   ================================================================================ */
function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text)
  }
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      resolve()
    } catch (e) {
      reject(e)
    }
  })
}

function showToast(msg, isError = false) {
  let toast = document.getElementById('copy-toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'copy-toast'
    toast.style.cssText = `
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(10px);
      background: #22c55e; color: #fff; padding: 10px 22px; border-radius: 999px;
      font-family: 'Cairo', sans-serif; font-weight: bold; font-size: 14px;
      z-index: 99999; pointer-events: none; opacity: 0;
      transition: opacity 0.3s, transform 0.3s;
      box-shadow: 0 8px 20px rgba(0,0,0,0.25);
    `
    document.body.appendChild(toast)
  }
  toast.style.background = isError ? '#ef4444' : '#22c55e'
  toast.textContent = msg
  toast.style.opacity = '1'
  toast.style.transform = 'translateX(-50%) translateY(0)'
  clearTimeout(toast._t)
  toast._t = setTimeout(() => {
    toast.style.opacity = '0'
    toast.style.transform = 'translateX(-50%) translateY(10px)'
  }, 1800)
}

const hex = (n) => '0x' + n.toString(16).padStart(6, '0')
const fmt = (n) => n.toFixed(2)

function buildParamsCode() {
  const p = PARAMS
  return `bg: ${hex(p.bg)},
hand: ${hex(p.hand)},
shirt: ${hex(p.shirt)},
vest: ${hex(p.vest)},
wrist: ${fmt(p.wrist)},
thumb: ${fmt(p.thumb)},
index: ${fmt(p.index)},
middle: ${fmt(p.middle)},
ring: ${fmt(p.ring)},
pinky: ${fmt(p.pinky)},
thumbz: ${fmt(p.thumbz)},
indexz: ${fmt(p.indexz)},
middlez: ${fmt(p.middlez)},
ringz: ${fmt(p.ringz)},
pinkyz: ${fmt(p.pinkyz)}`
}

function buildSpreadCode() {
  const p = PARAMS
  return `thumbz: ${fmt(p.thumbz)},
indexz: ${fmt(p.indexz)},
middlez: ${fmt(p.middlez)},
ringz: ${fmt(p.ringz)},
pinkyz: ${fmt(p.pinkyz)}`
}

function buildColorsCode() {
  const p = PARAMS
  return `bg: ${hex(p.bg)},
hand: ${hex(p.hand)},
shirt: ${hex(p.shirt)},
vest: ${hex(p.vest)}`
}

// ينتج الكتلة كاملة جاهزة للاستبدال المباشر داخل POSES
function buildPoseCode(keyName) {
  const p = PARAMS
  const k = keyName || 'rock-on'
  return `    '${k}': {
      params: { bg: ${hex(p.bg)}, hand: ${hex(p.hand)}, shirt: ${hex(p.shirt)}, vest: ${hex(p.vest)}, wrist: ${fmt(p.wrist)}, thumb: ${fmt(p.thumb)}, index: ${fmt(p.index)}, middle: ${fmt(p.middle)}, ring: ${fmt(p.ring)}, pinky: ${fmt(p.pinky)}, thumbz: ${fmt(p.thumbz)}, indexz: ${fmt(p.indexz)}, middlez: ${fmt(p.middlez)}, ringz: ${fmt(p.ringz)}, pinkyz: ${fmt(p.pinkyz)} },
      pose: { wrist: ${fmt(p.wrist)}, thumb: ${fmt(p.thumb)}, index: ${fmt(p.index)}, middle: ${fmt(p.middle)}, ring: ${fmt(p.ring)}, pinky: ${fmt(p.pinky)}, thumbz: ${fmt(p.thumbz)}, indexz: ${fmt(p.indexz)}, middlez: ${fmt(p.middlez)}, ringz: ${fmt(-p.ringz)}, pinkyz: ${fmt(-p.pinkyz)} },
      bg: new THREE.Color(${hex(p.bg)}), hand: new THREE.Color(${hex(p.hand)}), shirt: new THREE.Color(${hex(p.shirt)}), vest: new THREE.Color(${hex(p.vest)}),
    },`
}

// ربط زر نسخ + إضافة class للون المخصص
function bindCopyButton(btn, buildFn, doneKey) {
  const el = btn.element.querySelector('button')
  if (el) el.classList.add('copy-btn')

  btn.on('click', () => {
    copyToClipboard(buildFn())
      .then(() => showToast(t(doneKey)))
      .catch(() => showToast(t('copy-fail'), true))
  })
}

/* ================================================================================
   🎞️ القسم 08 — حركة أوضاع اليد والانتقال بينها
   ================================================================================ */
let activePoseTimeline = null

function animatePose(config, buttonId) {
  // إيقاف أي انتقال سابق قبل بدء وضع جديد
  if (activePoseTimeline) activePoseTimeline.kill()
  GSAP.killTweensOf(PARAMS)

  document.querySelectorAll('.poses button').forEach(b => b.classList.remove('active'))
  const activeBtn = document.getElementById(buttonId)
  if (activeBtn) {
    activeBtn.classList.add('active')
    setTimeout(() => activeBtn.classList.remove('active'), 1000)
  }

  const tl = GSAP.timeline()
  activePoseTimeline = tl
  const curlRatios = [0.35, 1.00, 0.78, 0.58]
  const thumbRatios = [0.45, 1.00, 0.82, 0.66]

  const animateCurl = (finger, value, ratios = curlRatios) => {
    config.rot[finger].forEach((rotation, index) => {
      tl.to(rotation, {
        duration: 0.5,
        x: value * (ratios[index] ?? ratios[ratios.length - 1])
      }, 'same')
    })
  }

  tl.to(PARAMS, { duration: 0, ...config.params }, 'same')
    .to(config.rot.wrist[0], { duration: 0.5, x: config.pose.wrist }, 'same')

  animateCurl('thumb', config.pose.thumb, thumbRatios)
  animateCurl('index', config.pose.index)
  animateCurl('middle', config.pose.middle)
  animateCurl('ring', config.pose.ring)
  animateCurl('pinky', config.pose.pinky)

  // الانتشار الجانبي يتحكم فيه مفصل قاعدة كل إصبع
  tl.to(config.rot.thumb[0], { duration: 0.5, z: config.pose.thumbz }, 'same')
    .to(config.rot.index[0], { duration: 0.5, z: config.pose.indexz }, 'same')
    .to(config.rot.middle[0], { duration: 0.5, z: config.pose.middlez }, 'same')
    .to(config.rot.ring[0], { duration: 0.5, z: config.pose.ringz }, 'same')
    .to(config.rot.pinky[0], { duration: 0.5, z: config.pose.pinkyz }, 'same')
    .to(scene.background, { duration: 0.5, r: config.bg.r, g: config.bg.g, b: config.bg.b }, 'same')
    .to(handMaterial.color, { duration: 0.5, r: config.hand.r, g: config.hand.g, b: config.hand.b }, 'same')
    .to(handMaterial.emissive, { duration: 0.5, r: config.hand.r, g: config.hand.g, b: config.hand.b }, 'same')
    .to(shirtMaterial.color, { duration: 0.5, r: config.shirt.r, g: config.shirt.g, b: config.shirt.b }, 'same')
    .to(vestMaterial.color, { duration: 0.5, r: config.vest.r, g: config.vest.g, b: config.vest.b }, 'same')
    .call(() => pane.refresh())
    .play()
}

/* ================================================================================
   🦴 القسم 09 — هيكل العظام والتحكم الاحترافي في الأصابع V3
   ================================================================================ */
let lastPoseKey = 'rock-on'

const setBones = () => {
  const handMesh = scene.getObjectByName('Hand')

  // التحقق من النموذج قبل الوصول إلى العظام
  if (!handMesh || !handMesh.isSkinnedMesh || !handMesh.skeleton) {
    console.error('MARO V3: لم يتم العثور على SkinnedMesh باسم Hand أو على الهيكل العظمي')
    return
  }

  const b = handMesh.skeleton.bones
  if (b.length !== 22) {
    console.error(`MARO V3: عدد العظام غير مطابق. المتوقع 22 والعثور على ${b.length}`)
    return
  }

  /*
   * هيكل hand.glb الفعلي:
   * b[0]  = جذر اليد
   * b[1]  = عظمة راحة اليد
   * b[2..5]   = الإبهام (4 عظام)
   * b[6..9]   = السبابة (4 عظام)
   * b[10..13] = الوسطى (4 عظام)
   * b[14..17] = البنصر (4 عظام)
   * b[18..21] = الخنصر (4 عظام)
   *
   * عظام قواعد الأصابع منفصلة عن التحكم في الرسغ
   */
  const wrist = b[0]
  const thumbRotations  = b.slice(2, 6).map(bone => bone.rotation)
  const indexRotations  = b.slice(6, 10).map(bone => bone.rotation)
  const middleRotations = b.slice(10, 14).map(bone => bone.rotation)
  const ringRotations   = b.slice(14, 18).map(bone => bone.rotation)
  const pinkyRotations  = b.slice(18, 22).map(bone => bone.rotation)
  const wristRotations = [wrist.rotation]

  // نسب الثني لأربع عظام في كل إصبع
  const CURL_RATIOS = [0.35, 1.00, 0.78, 0.58]
  const THUMB_CURL_RATIOS = [0.45, 1.00, 0.82, 0.66]

  const applyCurl = (rotations, value, ratios = CURL_RATIOS) => {
    rotations.forEach((rotation, index) => {
      rotation.x = value * (ratios[index] ?? ratios[ratios.length - 1])
    })
  }

  // الانتشار الجانبي يبدأ من قاعدة الإصبع ويتناقص باتجاه الطرف
  const applyThumbSpread = value => {
    thumbRotations[0].z = value
    thumbRotations[1].z = value * 0.35
    thumbRotations[2].z = value * 0.15
    thumbRotations[3].z = value * 0.08
  }

  const applyFingerSpread = (rotations, value, direction = 1) => {
    rotations[0].z = value * direction
    rotations[1].z = value * direction * 0.12
  }

  // تطبيق الوضع الافتراضي على النموذج فور تحميله
  wrist.rotation.x = PARAMS.wrist
  applyCurl(thumbRotations, PARAMS.thumb, THUMB_CURL_RATIOS)
  applyCurl(indexRotations, PARAMS.index)
  applyCurl(middleRotations, PARAMS.middle)
  applyCurl(ringRotations, PARAMS.ring)
  applyCurl(pinkyRotations, PARAMS.pinky)
  applyThumbSpread(PARAMS.thumbz)
  applyFingerSpread(indexRotations, PARAMS.indexz)
  applyFingerSpread(middleRotations, PARAMS.middlez)
  applyFingerSpread(ringRotations, PARAMS.ringz, -1)
  applyFingerSpread(pinkyRotations, PARAMS.pinkyz, -1)

  // بناء Tweakpane
  paneState.tab = pane.addTab({ pages: [{ title: t('tab-hand') }, { title: t('tab-colors') }] })
  paneState.clench = paneState.tab.pages[0].addFolder({ title: t('folder-clench'), expanded: true })
  paneState.spread = paneState.tab.pages[0].addFolder({ title: t('folder-spread'), expanded: true })

  // الألوان
  paneState.tab.pages[1].addInput(PARAMS, 'bg', { label: t('lbl-bg'), view: 'color', picker: 'inline', expanded: false })
    .on('change', (ev) => { scene.background = new THREE.Color(ev.value); document.body.style.backgroundColor = ev.value })
  paneState.tab.pages[1].addInput(PARAMS, 'hand', { label: t('lbl-hand'), view: 'color', picker: 'inline', expanded: false })
    .on('change', (ev) => { handMaterial.color = new THREE.Color(ev.value); handMaterial.emissive = new THREE.Color(PARAMS.hand) })
  paneState.tab.pages[1].addInput(PARAMS, 'shirt', { label: t('lbl-shirt'), view: 'color', picker: 'inline', expanded: false })
    .on('change', (ev) => { shirtMaterial.color = new THREE.Color(ev.value) })
  paneState.tab.pages[1].addInput(PARAMS, 'vest', { label: t('lbl-vest'), view: 'color', picker: 'inline', expanded: false })
    .on('change', (ev) => { vestMaterial.color = new THREE.Color(ev.value) })

  // ------------------------------------------------------------------------------
  // 🎯 محرك ثني الأصابع: توزيع الانحناء على مفاصل الإصبع الثلاثة بشكل تدريجي
  // ------------------------------------------------------------------------------
  const CURL_RATIOS = [1.00, 0.78, 0.58]
  const THUMB_CURL_RATIOS = [1.00, 0.82, 0.66]

  const applyCurl = (rotations, value, ratios = CURL_RATIOS) => {
    rotations.forEach((rotation, index) => {
      rotation.x = value * (ratios[index] ?? ratios[ratios.length - 1])
    })
  }

  // الانتشار الجانبي يبدأ من مفصل قاعدة الإصبع، مع متابعة خفيفة للإبهام
  const applyThumbSpread = (value) => {
    thumbRotations.forEach((rotation, index) => {
      rotation.z = value * [1.00, 0.35, 0.15][index]
    })
  }
  const applyFingerSpread = (rotations, value, direction = 1) => {
    rotations[0].z = value * direction
  }

  // ------------------------------------------------------------------------------
  // 🎚️ أدوات التحكم الفردي في القبض والفتح
  // ------------------------------------------------------------------------------
  paneState.clench.addInput(PARAMS, 'wrist', { label: t('lbl-wrist'), min: -0.4, max: 0.4, step: 0.01 })
    .on('change', (ev) => wristRotations.forEach(r => r.x = ev.value))

  paneState.clench.addInput(PARAMS, 'thumb', { label: t('lbl-thumb'), min: 0, max: 0.9, step: 0.01 })
    .on('change', (ev) => applyCurl(thumbRotations, ev.value, THUMB_CURL_RATIOS))
  paneState.clench.addInput(PARAMS, 'index', { label: t('lbl-index'), min: 0, max: 1.1, step: 0.01 })
    .on('change', (ev) => applyCurl(indexRotations, ev.value))
  paneState.clench.addInput(PARAMS, 'middle', { label: t('lbl-middle'), min: 0, max: 1.25, step: 0.01 })
    .on('change', (ev) => applyCurl(middleRotations, ev.value))
  paneState.clench.addInput(PARAMS, 'ring', { label: t('lbl-ring'), min: 0, max: 1.25, step: 0.01 })
    .on('change', (ev) => applyCurl(ringRotations, ev.value))
  paneState.clench.addInput(PARAMS, 'pinky', { label: t('lbl-pinky'), min: 0, max: 1.15, step: 0.01 })
    .on('change', (ev) => applyCurl(pinkyRotations, ev.value))

  // ------------------------------------------------------------------------------
  // ↔️ أدوات التحكم في إبعاد الأصابع وتقريبها
  // ------------------------------------------------------------------------------
  paneState.spread.addInput(PARAMS, 'thumbz', { label: t('lbl-thumbz'), min: -0.4, max: 0.3, step: 0.01 })
    .on('change', (ev) => applyThumbSpread(ev.value))
  paneState.spread.addInput(PARAMS, 'indexz', { label: t('lbl-indexz'), min: -0.5, max: 0, step: 0.01 })
    .on('change', (ev) => applyFingerSpread(indexRotations, ev.value))
  paneState.spread.addInput(PARAMS, 'middlez', { label: t('lbl-middlez'), min: -0.35, max: 0.25, step: 0.01 })
    .on('change', (ev) => applyFingerSpread(middleRotations, ev.value))
  paneState.spread.addInput(PARAMS, 'ringz', { label: t('lbl-ringz'), min: -0.4, max: 0.2, step: 0.01 })
    .on('change', (ev) => applyFingerSpread(ringRotations, ev.value, -1))
  paneState.spread.addInput(PARAMS, 'pinkyz', { label: t('lbl-pinkyz'), min: -0.52, max: -0.25, step: 0.01 })
    .on('change', (ev) => applyFingerSpread(pinkyRotations, ev.value, -1))

  // ------------------------------------------------------------------------------
  // ✋ أوامر سريعة لفتح اليد بالكامل أو قبضها أو إعادة الضبط
  // ------------------------------------------------------------------------------
  const animateFingerPreset = (mode) => {
    if (activePoseTimeline) activePoseTimeline.kill()
    GSAP.killTweensOf(PARAMS)

    const presets = {
      open: {
        wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0,
        thumbz: -0.30, indexz: -0.40, middlez: -0.10, ringz: -0.15, pinkyz: -0.45
      },
      closed: {
        wrist: 0, thumb: 0.90, index: 1.10, middle: 1.25, ring: 1.25, pinky: 1.15,
        thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52
      },
      reset: {
        wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0,
        thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52
      }
    }
    const target = presets[mode]
    if (!target) return

    GSAP.to(PARAMS, { ...target, duration: 0.45, ease: 'power2.inOut', onUpdate: () => {
      wristRotations.forEach(r => { r.x = PARAMS.wrist })
      applyCurl(thumbRotations, PARAMS.thumb, THUMB_CURL_RATIOS)
      applyCurl(indexRotations, PARAMS.index)
      applyCurl(middleRotations, PARAMS.middle)
      applyCurl(ringRotations, PARAMS.ring)
      applyCurl(pinkyRotations, PARAMS.pinky)
      applyThumbSpread(PARAMS.thumbz)
      applyFingerSpread(indexRotations, PARAMS.indexz)
      applyFingerSpread(middleRotations, PARAMS.middlez)
      applyFingerSpread(ringRotations, PARAMS.ringz, -1)
      applyFingerSpread(pinkyRotations, PARAMS.pinkyz, -1)
    }, onComplete: () => pane.refresh() })
  }

  paneState.clench.addButton({ title: '✋', label: t('open-all') })
    .on('click', () => animateFingerPreset('open'))
  paneState.clench.addButton({ title: '✊', label: t('close-all') })
    .on('click', () => animateFingerPreset('closed'))
  paneState.clench.addButton({ title: '↺', label: t('reset-fingers') })
    .on('click', () => animateFingerPreset('reset'))

  // أزرار النسخ
  bindCopyButton(
    paneState.clench.addButton({ title: '📋', label: t('copy-params') }),
    buildParamsCode, 'copy-done-params'
  )
  bindCopyButton(
    paneState.spread.addButton({ title: '📋', label: t('copy-spread') }),
    buildSpreadCode, 'copy-done-spread'
  )
  bindCopyButton(
    paneState.tab.pages[1].addButton({ title: '📋', label: t('copy-colors') }),
    buildColorsCode, 'copy-done-colors'
  )

  const poseBtn = paneState.tab.pages[1].addButton({ title: '📦', label: t('copy-pose') })
  const poseEl = poseBtn.element.querySelector('button')
  if (poseEl) poseEl.classList.add('copy-btn')
  poseBtn.on('click', () => {
    copyToClipboard(buildPoseCode(lastPoseKey))
      .then(() => showToast(t('copy-done-pose')))
      .catch(() => showToast(t('copy-fail'), true))
  })

  const rot = { wrist: wristRotations, thumb: thumbRotations, index: indexRotations, middle: middleRotations, ring: ringRotations, pinky: pinkyRotations }

  // ------------------------------------------------------------------------------
  // 💾 حفظ واستعادة الأوضاع المخصصة محليا
  // ------------------------------------------------------------------------------
  const CUSTOM_POSES_KEY = 'MARO_HAND_CUSTOM_POSES_V3'

  const readCustomPoses = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_POSES_KEY) || '{}')
      return saved && typeof saved === 'object' ? saved : {}
    } catch (error) {
      console.warn('MARO V3: تعذر قراءة الأوضاع المحفوظة', error)
      return {}
    }
  }

  paneState.clench.addButton({
    title: '💾',
    label: currentLang === 'ar' ? 'حفظ الوضع الحالي' : 'Save Current Pose'
  }).on('click', () => {
    const name = window.prompt(currentLang === 'ar' ? 'اكتب اسما للوضع الحالي' : 'Enter a name for this pose')
    if (!name || !name.trim()) return

    const saved = readCustomPoses()
    saved[name.trim()] = { ...PARAMS }
    try {
      localStorage.setItem(CUSTOM_POSES_KEY, JSON.stringify(saved))
      showToast(currentLang === 'ar' ? '✅ تم حفظ وضع اليد' : '✅ Hand pose saved')
    } catch (error) {
      showToast(currentLang === 'ar' ? '❌ تعذر حفظ الوضع' : '❌ Could not save pose', true)
    }
  })

  paneState.clench.addButton({
    title: '📂',
    label: currentLang === 'ar' ? 'استعادة وضع محفوظ' : 'Load Saved Pose'
  }).on('click', () => {
    const saved = readCustomPoses()
    const names = Object.keys(saved)
    if (!names.length) {
      showToast(currentLang === 'ar' ? 'لا توجد أوضاع محفوظة' : 'No saved poses', true)
      return
    }

    const selected = window.prompt(
      (currentLang === 'ar' ? 'اكتب رقم الوضع المطلوب:\n' : 'Enter the pose number:\n') +
      names.map((name, index) => `${index + 1}. ${name}`).join('\n'),
      '1'
    )
    const index = Number(selected) - 1
    if (!Number.isInteger(index) || index < 0 || index >= names.length) return

    const values = saved[names[index]]
    const customConfig = {
      params: { ...values },
      pose: { ...values, ringz: -values.ringz, pinkyz: -values.pinkyz },
      bg: new THREE.Color(values.bg),
      hand: new THREE.Color(values.hand),
      shirt: new THREE.Color(values.shirt),
      vest: new THREE.Color(values.vest),
      rot
    }
    lastPoseKey = names[index]
    animatePose(customConfig, '')
    showToast(currentLang === 'ar' ? '✅ تم استعادة الوضع' : '✅ Pose restored')
  })

  // ------------------------------------------------------------------------------
  // 🧩 القسم 10 — مكتبة أوضاع الإشارات الجاهزة
  // ------------------------------------------------------------------------------
  const POSES = {
    'raised-hand': {
      params: { bg: 0xbcbcbc, hand: 0xc5c5c5, shirt: 0x666666, vest: 0x191919, wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0, thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0, thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0xbcbcbc), hand: new THREE.Color(0xc5c5c5), shirt: new THREE.Color(0x666666), vest: new THREE.Color(0x191919),
    },
    'raised-finger': {
      params: { bg: 0xaf5f54, hand: 0xe7a183, shirt: 0xc7d2eb, vest: 0x274479, wrist: 0, thumb: 0.9, index: 0, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 0, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0xaf5f54), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0xc7d2eb), vest: new THREE.Color(0x274479),
    },
    'rock-on': {
      params: { bg: 0x4b46b2, hand: 0xe7a183, shirt: 0x303030, vest: 0xe7d55c, wrist: 0.1, thumb: 0.25, index: 0.25, middle: 1.1, ring: 1.1, pinky: 0.25, thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0.1, thumb: 0.25, index: 0.25, middle: 1.1, ring: 1.1, pinky: 0.25, thumbz: -0.15, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0x4b46b2), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x303030), vest: new THREE.Color(0xe7d55c),
    },
    'peace': {
      params: { bg: 0xe2ceab, hand: 0x624122, shirt: 0xccb4a2, vest: 0xbf6f30, wrist: 0, thumb: 0.9, index: 0, middle: 0, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.03, middlez: -0.23, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 0, middle: 0, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.03, middlez: -0.23, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0xe2ceab), hand: new THREE.Color(0x624122), shirt: new THREE.Color(0xccb4a2), vest: new THREE.Color(0xbf6f30),
    },
    'hang-loose': {
      params: { bg: 0x1389d8, hand: 0xb69621, shirt: 0xbbdae8, vest: 0xbf3131, wrist: 0, thumb: 0, index: 1.1, middle: 1.25, ring: 1.25, pinky: 0, thumbz: -0.04, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.25 },
      pose: { wrist: 0, thumb: 0, index: 1.1, middle: 1.25, ring: 1.25, pinky: 0, thumbz: -0.04, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.25 },
      bg: new THREE.Color(0x1389d8), hand: new THREE.Color(0xb69621), shirt: new THREE.Color(0xbbdae8), vest: new THREE.Color(0xbf3131),
    },
        'fu': {
      params: { bg: 0x8b5cf6, hand: 0xe7a183, shirt: 0x1f2937, vest: 0x6d28d9, wrist: 0, thumb: 0.9, index: 0, middle: 0, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.15, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 0, middle: 0, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.15, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0x8b5cf6), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0x6d28d9),
    },
    'vulcan-salute': {
      params: { bg: 0x000000, hand: 0x1c7f56, shirt: 0x922323, vest: 0xb1c8c2, wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0, thumbz: 0.08, indexz: -0.05, middlez: 0.22, ringz: 0.04, pinkyz: -0.34 },
      pose: { wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0, thumbz: 0.08, indexz: -0.05, middlez: 0.22, ringz: -0.04, pinkyz: 0.34 },
      bg: new THREE.Color(0x000000), hand: new THREE.Color(0x1c7f56), shirt: new THREE.Color(0x922323), vest: new THREE.Color(0xb1c8c2),
    },
    'thumbs-up': {
      params: { bg: 0x22c55e, hand: 0xe7a183, shirt: 0x303030, vest: 0x10b981, wrist: 0, thumb: 0, index: 1.1, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: 0.1, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0, index: 1.1, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: 0.1, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0x22c55e), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x303030), vest: new THREE.Color(0x10b981),
    },
    'thumbs-down': {
      params: { bg: 0xdc2626, hand: 0xe7a183, shirt: 0x303030, vest: 0x7f1d1d, wrist: 0, thumb: 0.9, index: 1.1, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: -0.3, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 1.1, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: -0.3, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0xdc2626), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x303030), vest: new THREE.Color(0x7f1d1d),
    },
    'ok-sign': {
      params: { bg: 0xeab308, hand: 0xe7a183, shirt: 0x1f2937, vest: 0xfbbf24, wrist: 0, thumb: 0.7, index: 0.7, middle: 0, ring: 0, pinky: 0, thumbz: 0.05, indexz: -0.4, middlez: -0.1, ringz: -0.2, pinkyz: -0.5 },
      pose: { wrist: 0, thumb: 0.7, index: 0.7, middle: 0, ring: 0, pinky: 0, thumbz: 0.05, indexz: -0.4, middlez: -0.1, ringz: 0.2, pinkyz: 0.5 },
      bg: new THREE.Color(0xeab308), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0xfbbf24),
    },
    'pointing': {
      params: { bg: 0x0ea5e9, hand: 0xe7a183, shirt: 0x1f2937, vest: 0x0891b2, wrist: 0, thumb: 0.9, index: 0, middle: 1.1, ring: 1.25, pinky: 1.15, thumbz: -0.2, indexz: -0.15, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 0, middle: 1.1, ring: 1.25, pinky: 1.15, thumbz: -0.2, indexz: -0.15, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0x0ea5e9), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0x0891b2),
    },
    'fist': {
      params: { bg: 0x64748b, hand: 0xe7a183, shirt: 0x1f2937, vest: 0x334155, wrist: 0, thumb: 0.9, index: 1.1, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: -0.1, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 1.1, middle: 1.25, ring: 1.25, pinky: 1.15, thumbz: -0.1, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0x64748b), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0x334155),
    },
    'open-palm': {
      params: { bg: 0x14b8a6, hand: 0xe7a183, shirt: 0x1f2937, vest: 0x0d9488, wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0, thumbz: -0.3, indexz: -0.4, middlez: -0.1, ringz: -0.15, pinkyz: -0.45 },
      pose: { wrist: 0, thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0, thumbz: -0.3, indexz: -0.4, middlez: -0.1, ringz: 0.15, pinkyz: 0.45 },
      bg: new THREE.Color(0x14b8a6), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0x0d9488),
    },
    'call-me': {
      params: { bg: 0xa855f7, hand: 0xe7a183, shirt: 0x1f2937, vest: 0x7e22ce, wrist: 0, thumb: 0, index: 1.1, middle: 1.25, ring: 1.25, pinky: 0, thumbz: -0.4, indexz: -0.30, middlez: -0.08, ringz: -0.22, pinkyz: -0.3 },
      pose: { wrist: 0, thumb: 0, index: 1.1, middle: 1.25, ring: 1.25, pinky: 0, thumbz: -0.4, indexz: -0.30, middlez: -0.08, ringz: 0.22, pinkyz: 0.3 },
      bg: new THREE.Color(0xa855f7), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0x7e22ce),
    },
    'three-fingers': {
      params: { bg: 0xf97316, hand: 0xe7a183, shirt: 0x1f2937, vest: 0xc2410c, wrist: 0, thumb: 0.9, index: 0, middle: 0, ring: 0, pinky: 1.15, thumbz: -0.15, indexz: -0.15, middlez: -0.05, ringz: -0.1, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 0, middle: 0, ring: 0, pinky: 1.15, thumbz: -0.15, indexz: -0.15, middlez: -0.05, ringz: 0.1, pinkyz: 0.52 },
      bg: new THREE.Color(0xf97316), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0xc2410c),
    },
    'i-love-you': {
      params: { bg: 0xf43f5e, hand: 0xe7a183, shirt: 0x1f2937, vest: 0xbe123c, wrist: 0, thumb: 0, index: 0, middle: 1.25, ring: 1.25, pinky: 0, thumbz: -0.3, indexz: -0.2, middlez: -0.08, ringz: -0.22, pinkyz: -0.4 },
      pose: { wrist: 0, thumb: 0, index: 0, middle: 1.25, ring: 1.25, pinky: 0, thumbz: -0.3, indexz: -0.2, middlez: -0.08, ringz: 0.22, pinkyz: 0.4 },
      bg: new THREE.Color(0xf43f5e), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0xbe123c),
    },
    'crossed-fingers': {
      params: { bg: 0x84cc16, hand: 0xe7a183, shirt: 0x1f2937, vest: 0x4d7c0f, wrist: 0.00, thumb: 0.90, index: 0.16, middle: 0.00, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.50, middlez: 0.25, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0.00, thumb: 0.90, index: 0.16, middle: 0.00, ring: 1.25, pinky: 1.15, thumbz: -0.15, indexz: -0.50, middlez: 0.25, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0x84cc16), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0x4d7c0f),
    },
    'pinch': {
      params: { bg: 0xd946ef, hand: 0xe7a183, shirt: 0x1f2937, vest: 0xa21caf, wrist: 0, thumb: 0.85, index: 0.85, middle: 0.3, ring: 0.3, pinky: 0.3, thumbz: 0.05, indexz: -0.4, middlez: -0.1, ringz: -0.15, pinkyz: -0.4 },
      pose: { wrist: 0, thumb: 0.85, index: 0.85, middle: 0.3, ring: 0.3, pinky: 0.3, thumbz: 0.05, indexz: -0.4, middlez: -0.1, ringz: 0.15, pinkyz: 0.4 },
      bg: new THREE.Color(0xd946ef), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0xa21caf),
    },
    'point-up': {
      params: { bg: 0x0d9488, hand: 0xe7a183, shirt: 0x1f2937, vest: 0x115e59, wrist: 0, thumb: 0.9, index: 0, middle: 1.1, ring: 1.25, pinky: 1.15, thumbz: -0.2, indexz: -0.1, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.9, index: 0, middle: 1.1, ring: 1.25, pinky: 1.15, thumbz: -0.2, indexz: -0.1, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0x0d9488), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0x115e59),
    },
    'italian': {
      params: { bg: 0xfbbf24, hand: 0xe7a183, shirt: 0x1f2937, vest: 0xd97706, wrist: 0, thumb: 0.7, index: 0.7, middle: 0.7, ring: 0.7, pinky: 0.7, thumbz: 0.0, indexz: -0.25, middlez: -0.1, ringz: -0.15, pinkyz: -0.35 },
      pose: { wrist: 0, thumb: 0.7, index: 0.7, middle: 0.7, ring: 0.7, pinky: 0.7, thumbz: 0.0, indexz: -0.25, middlez: -0.1, ringz: 0.15, pinkyz: 0.35 },
      bg: new THREE.Color(0xfbbf24), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0xd97706),
    },
    'finger-heart': {
      params: { bg: 0xfb7185, hand: 0xe7a183, shirt: 0x1f2937, vest: 0xe11d48, wrist: 0, thumb: 0.6, index: 0.6, middle: 1.1, ring: 1.25, pinky: 1.15, thumbz: 0.0, indexz: -0.35, middlez: -0.08, ringz: -0.22, pinkyz: -0.52 },
      pose: { wrist: 0, thumb: 0.6, index: 0.6, middle: 1.1, ring: 1.25, pinky: 1.15, thumbz: 0.0, indexz: -0.35, middlez: -0.08, ringz: 0.22, pinkyz: 0.52 },
      bg: new THREE.Color(0xfb7185), hand: new THREE.Color(0xe7a183), shirt: new THREE.Color(0x1f2937), vest: new THREE.Color(0xe11d48),
    },
  }

  Object.entries(POSES).forEach(([key, config]) => {
    const btn = document.getElementById(key)
    if (!btn) return
    btn.addEventListener('click', () => {
      lastPoseKey = key
      animatePose({ ...config, rot }, key)
    })
  })

  // ضمان أن lastPoseKey يشير لوضع موجود فعلاً
  if (!POSES[lastPoseKey]) lastPoseKey = 'rock-on'
  
  // تمييز الزر الافتراضي (اختياري)
  const defaultBtn = document.getElementById(lastPoseKey)
  if (defaultBtn) defaultBtn.classList.add('active')
}

/* ================================================================================
   💡 القسم 11 — إضاءة المشهد
   ================================================================================ */
scene.add(new THREE.AmbientLight(0xffffff, 0.3))
const dirLight = new THREE.DirectionalLight(0xffffff, 2)
dirLight.position.set(-5, 5, 5)
scene.add(dirLight)

/* ================================================================================
   📷 القسم 11.1 — أبعاد العرض والكاميرا
   ================================================================================ */
const sizes = { width: window.innerWidth, height: window.innerHeight }

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(0, 0, 5)
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.target.set(0, 0, 0)
controls.enableDamping = true
controls.maxPolarAngle = Math.PI / 2
controls.minDistance = 3
controls.maxDistance = 10

/* ================================================================================
   🖥️ القسم 12 — إعداد المصيّر WebGL وتغيير الحجم
   ================================================================================ */
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true })
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

const outlineEffect = new OutlineEffect(renderer, {
  defaultThickness: 0.0035,
  defaultColor: [0, 0, 0],
  defaultAlpha: 0.8,
  defaultKeepAlive: true
})

window.addEventListener('resize', () => {
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight
  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()
  outlineEffect.setSize(sizes.width, sizes.height)
  outlineEffect.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/* ================================================================================
   💾 القسم 13 — حفظ لقطة من اليد
   ================================================================================ */
document.querySelector('#screenshot').addEventListener('click', () => {
  outlineEffect.render(scene, camera)
  canvas.toBlob((blob) => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `screencapture-${canvas.width}x${canvas.height}.png`
    a.click()
  })
})

/* ================================================================================
   🔄 القسم 14 — حلقة الرسم وتحديث المشهد
   ================================================================================ */
const clock = new THREE.Clock()
const tick = () => {
  clock.getElapsedTime()
  controls.update()
  outlineEffect.render(scene, camera)
  requestAnimationFrame(tick)
}
tick()

/* ================================================================================
   🌍 القسم 15 — تبديل اللغة وإعادة بناء لوحة التحكم
   ================================================================================ */
function applyLanguage(lang) {
  currentLang = lang
  localStorage.setItem('lang', lang)
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'

  const appTitle = document.getElementById('app-title')
  if (appTitle) appTitle.textContent = t('app-title')

  const ids = [
    'raised-hand', 'raised-finger', 'rock-on', 'peace', 'hang-loose', 'fu', 'vulcan-salute',
    'thumbs-up', 'thumbs-down', 'ok-sign', 'pointing', 'fist', 'open-palm', 'call-me', 'three-fingers',
    'i-love-you', 'crossed-fingers', 'pinch', 'point-up', 'italian', 'finger-heart',
    'screenshot', 'lang-toggle', 'back-btn'
  ]
  ids.forEach(id => {
    const el = document.getElementById(id)
    if (el) el.textContent = t(id)
  })

  const createdBy = document.getElementById('created-by')
  if (createdBy) createdBy.textContent = t('created-by')

  if (loadingText && loadingOverlay && !loadingOverlay.classList.contains('hidden')) {
    loadingText.textContent = t('loading')
  }

  try {
    while (pane.children.length > 0) pane.children[0].dispose()
  } catch (e) {}

  if (scene.getObjectByName('Hand')) {
    setMaterials()
    setBones()
  }

  updateSettingsButton()
}

document.getElementById('lang-toggle').addEventListener('click', () => {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar')
})

applyLanguage(currentLang)


/* ================================================================================
   ✅ نهاية ملف محاكي اليد المنظم
   ================================================================================ */
