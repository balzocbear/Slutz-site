/* =====================================================================
   SLUTZ · Bucket Signature : seau 360° (48 images), fiches cliquables,
   calques qu'on enlève / remet, petits sons. Textes en 5 langues ici.
   Pas d'IntersectionObserver, pas d'images lazy, pas d'ancres #.
   ===================================================================== */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sec = $('#bucket'); if (!sec) return;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fancy = s => esc(s).replace(/\*(.+?)\*/g, '<span class="g">$1</span>');

/* ---------- textes (le bar pourra corriger les descriptions ici) ---------- */
const TX = {
  en: { lock: 'Put everything back to spin it', btn: 'Bucket Signature', kicker: 'Signature', title: 'The Slutz *Signature Bucket*.',
    sub: 'Drag it to spin it 360°. Tap a dot to see what is inside, or tap the chips to take items out and put them back.',
    hint: 'Drag to spin', loading: 'Loading 360°…', reset: 'Put everything back', about: 'About the bucket', out: 'Take it out', back: 'Put it back',
    share: 'To share: 2 to 4 people', price: 'Price: ask our staff',
    n: { bucket: 'Slutz Signature Bucket', slush: 'Blue slush ice', bottle: 'Soju bottle', straws: 'Long straws', peacock: 'Peacock pick', umbrella: 'Paper umbrella', fan: 'Paper fan', candy: 'Gummy candy' },
    c: { bottle: 'Bottle', straws: 'Straws', peacock: 'Peacock', umbrella: 'Umbrella', fan: 'Fan', candy: 'Candy' },
    d: { bucket: 'Our house bucket: a clear neon bucket filled with blue slush ice, with one bottle of soju, two long straws, gummy candy and colorful decorations on top. Made to be shared at one table.',
      slush: 'Crushed blue ice that fills the whole bucket and keeps everything cold. It glows blue under the bar lights.',
      bottle: 'One bottle of soju, served chilled in the ice. Adults 20+ only.',
      straws: 'Two long red straws, so the bucket can be shared.',
      peacock: 'A decorative peacock pick. It is only there for the look.',
      umbrella: 'The classic paper cocktail umbrella, just for decoration.',
      fan: 'A folded green paper fan on the side, just for decoration.',
      candy: 'Gummy bears, a gummy number and fruit jelly slices on top of the ice.' } },
  th: { lock: 'ใส่กลับทั้งหมดก่อนจึงจะหมุนได้', btn: 'Bucket Signature', kicker: 'ซิกเนเจอร์', title: '*Signature Bucket* ของ Slutz',
    sub: 'ลากเพื่อหมุนดูรอบ 360° แตะจุดเพื่อดูว่ามีอะไรบ้าง หรือแตะปุ่มเพื่อเอาของออกแล้วใส่กลับ',
    hint: 'ลากเพื่อหมุน', loading: 'กำลังโหลด 360°…', reset: 'ใส่กลับทั้งหมด', about: 'เกี่ยวกับบัคเก็ต', out: 'เอาออก', back: 'ใส่กลับ',
    share: 'แชร์ได้ 2–4 คน', price: 'ราคา: สอบถามพนักงาน',
    n: { bucket: 'Slutz Signature Bucket', slush: 'น้ำแข็งเกล็ดสีฟ้า', bottle: 'ขวดโซจู', straws: 'หลอดยาว', peacock: 'ไม้ประดับนกยูง', umbrella: 'ร่มกระดาษ', fan: 'พัดกระดาษ', candy: 'เยลลี่กัมมี่' },
    c: { bottle: 'ขวด', straws: 'หลอด', peacock: 'นกยูง', umbrella: 'ร่ม', fan: 'พัด', candy: 'เยลลี่' },
    d: { bucket: 'บัคเก็ตประจำร้าน: ถังใสเรืองแสงใส่น้ำแข็งเกล็ดสีฟ้า พร้อมโซจู 1 ขวด หลอดยาว 2 อัน เยลลี่กัมมี่ และของตกแต่งสีสันด้านบน ทำมาเพื่อแชร์กันในโต๊ะเดียว',
      slush: 'น้ำแข็งเกล็ดสีฟ้าเต็มถัง ช่วยให้ทุกอย่างเย็นอยู่เสมอ และเรืองแสงสีฟ้าใต้ไฟในบาร์',
      bottle: 'โซจู 1 ขวด แช่เย็นในน้ำแข็ง เฉพาะผู้ที่มีอายุ 20 ปีขึ้นไป',
      straws: 'หลอดยาวสีแดง 2 อัน สำหรับแชร์กัน',
      peacock: 'ไม้ประดับรูปนกยูง ใส่ไว้เพื่อความสวยงามเท่านั้น',
      umbrella: 'ร่มกระดาษค็อกเทลแบบคลาสสิก ใช้ตกแต่ง',
      fan: 'พัดกระดาษพับสีเขียวด้านข้าง ใช้ตกแต่ง',
      candy: 'เยลลี่หมี เยลลี่รูปตัวเลข และเยลลี่ผลไม้ วางอยู่บนน้ำแข็ง' } },
  ko: { lock: '모두 다시 넣어야 돌릴 수 있어요', btn: 'Bucket Signature', kicker: '시그니처', title: 'Slutz *시그니처 버킷*.',
    sub: '드래그해서 360° 돌려 보세요. 점을 누르면 구성품을, 칩을 누르면 아이템을 빼고 다시 넣을 수 있어요.',
    hint: '드래그해서 회전', loading: '360° 불러오는 중…', reset: '모두 다시 넣기', about: '버킷 소개', out: '빼기', back: '다시 넣기',
    share: '공유: 2~4명', price: '가격: 직원에게 문의',
    n: { bucket: 'Slutz Signature Bucket', slush: '블루 슬러시 얼음', bottle: '소주병', straws: '롱 스트로', peacock: '공작 장식 픽', umbrella: '종이 우산', fan: '종이 부채', candy: '젤리' },
    c: { bottle: '소주병', straws: '스트로', peacock: '공작', umbrella: '우산', fan: '부채', candy: '젤리' },
    d: { bucket: '하우스 버킷: 파란 슬러시 얼음을 가득 채운 투명 네온 버킷에 소주 한 병, 긴 빨대 두 개, 젤리, 화려한 장식이 올라가요. 한 테이블에서 함께 나누도록 만들었어요.',
      slush: '버킷을 가득 채운 파란 슬러시 얼음으로 모든 것을 차갑게 유지해요. 바 조명 아래에서 파랗게 빛나요.',
      bottle: '얼음 속에 차갑게 담긴 소주 한 병. 20세 이상만 가능.',
      straws: '함께 나눌 수 있는 긴 빨간 빨대 두 개.',
      peacock: '장식용 공작 픽. 보기 좋으라고 꽂아 둔 거예요.',
      umbrella: '클래식한 종이 칵테일 우산, 장식용이에요.',
      fan: '옆에 꽂은 초록색 종이 부채, 장식용이에요.',
      candy: '곰젤리, 숫자 젤리, 과일 젤리 조각이 얼음 위에 올라가요.' } },
  ja: { lock: 'すべて戻すと回転できます', btn: 'Bucket Signature', kicker: 'シグネチャー', title: 'Slutzの*シグネチャーバケット*。',
    sub: 'ドラッグで360°回転。点をタップすると中身を、チップをタップするとアイテムを外したり戻したりできます。',
    hint: 'ドラッグで回転', loading: '360°を読み込み中…', reset: 'すべて戻す', about: 'バケットについて', out: '外す', back: '戻す',
    share: 'シェア：2〜4人', price: '価格：スタッフにお尋ねください',
    n: { bucket: 'Slutz Signature Bucket', slush: 'ブルーのクラッシュアイス', bottle: 'ソジュのボトル', straws: 'ロングストロー', peacock: '孔雀のピック', umbrella: '紙の傘', fan: '紙の扇子', candy: 'グミ' },
    c: { bottle: 'ボトル', straws: 'ストロー', peacock: '孔雀', umbrella: '傘', fan: '扇子', candy: 'グミ' },
    d: { bucket: 'ハウスバケット：ブルーのクラッシュアイスを詰めたクリアなネオンバケットに、ソジュ1本、ロングストロー2本、グミ、カラフルな飾りをのせています。ひとつのテーブルでシェアする用です。',
      slush: 'バケット全体を満たすブルーのクラッシュアイスで、中身を冷たく保ちます。バーの照明で青く光ります。',
      bottle: '氷で冷やしたソジュ1本。20歳以上の方のみ。',
      straws: 'シェア用の長い赤いストロー2本。',
      peacock: '孔雀の飾りピック。見た目のための飾りです。',
      umbrella: '定番の紙のカクテル傘。飾りです。',
      fan: '横に挿した緑の紙の扇子。飾りです。',
      candy: 'クマのグミ、数字のグミ、フルーツゼリーが氷の上にのっています。' } },
  zh: { lock: '全部放回后才能旋转', btn: 'Bucket Signature', kicker: '招牌', title: 'Slutz *招牌冰桶*。',
    sub: '拖动可360°旋转。点圆点看里面有什么，点按钮可以把物品拿出来再放回去。',
    hint: '拖动旋转', loading: '正在加载 360°…', reset: '全部放回', about: '关于冰桶', out: '拿出来', back: '放回去',
    share: '分享：2–4人', price: '价格：请询问店员',
    n: { bucket: 'Slutz Signature Bucket', slush: '蓝色碎冰', bottle: '烧酒瓶', straws: '长吸管', peacock: '孔雀装饰签', umbrella: '纸伞', fan: '纸扇', candy: '软糖' },
    c: { bottle: '酒瓶', straws: '吸管', peacock: '孔雀', umbrella: '纸伞', fan: '纸扇', candy: '软糖' },
    d: { bucket: '本店招牌冰桶：透明霓虹桶里装满蓝色碎冰，配一瓶烧酒、两根长吸管、软糖和彩色装饰。适合同桌一起分享。',
      slush: '装满整个桶的蓝色碎冰，让里面的东西保持冰凉，在酒吧灯光下发出蓝光。',
      bottle: '一瓶烧酒，冰镇在碎冰里。仅限20岁以上。',
      straws: '两根红色长吸管，方便一起分享。',
      peacock: '孔雀造型装饰签，只是为了好看。',
      umbrella: '经典纸质鸡尾酒小伞，用作装饰。',
      fan: '侧面的绿色折叠纸扇，用作装饰。',
      candy: '小熊软糖、数字软糖和水果软糖片，放在碎冰上面。' } }
};
const lang = () => TX[document.documentElement.lang] ? document.documentElement.lang : 'en';
const T = k => TX[lang()][k] ?? TX.en[k];

/* ---------- éléments (ordre des calques = ordre d'empilement) ---------- */
const LAYERS = ['fan', 'bottle', 'peacock', 'umbrella', 'straws', 'candy'];
const FILE = { fan: 'eventail', bottle: 'bouteille', peacock: 'paon', umbrella: 'ombrelle', straws: 'pailles', candy: 'bonbons' };
const DOTS = { peacock: [16, 21], umbrella: [34, 27], bottle: [55, 16], straws: [85, 19], fan: [89, 37], candy: [48, 47], slush: [50, 66] };
const SND_OUT = { bottle: 'clink', straws: 'out', peacock: 'out', umbrella: 'out', fan: 'out', candy: 'out' };
const N = 48, BASE = 'assets/bucket/';
const gone = new Set();
let open = 'bucket';

const stage = $('#bkStage'), cv = $('.bk-spin', stage), ctx = cv.getContext('2d'), hint = $('.bk-hint', stage);
$('.bk-layers', stage).innerHTML = `<img src="${BASE}layers/base.webp" alt="" draggable="false">` +
  LAYERS.map(k => `<img class="bk-l" data-k="${k}" src="${BASE}layers/${FILE[k]}.webp" alt="" draggable="false">`).join('');
$('.bk-dots', stage).innerHTML = Object.entries(DOTS).map(([k, [x, y]]) =>
  `<button class="bk-dot" type="button" data-k="${k}" style="left:${x}%;top:${y}%"><i aria-hidden="true"></i></button>`).join('');
$('#bkChips').innerHTML = LAYERS.slice().sort((a, b) => Object.keys(DOTS).indexOf(a) - Object.keys(DOTS).indexOf(b))
  .map(k => `<button class="bk-chip" type="button" data-k="${k}" aria-pressed="true"></button>`).join('') +
  `<button class="bk-chip bk-reset" type="button" data-bk="reset"></button>`;

/* ---------- fiches techniques (fenêtre) : [libellé, valeur] par langue ---------- */
const SPEC = {
  en: { bucket: [['Format','Clear neon bucket'],['For','2 to 4 people'],['Price','Ask our staff']],
    slush: [['Type','Crushed ice'],['Color','Neon blue'],['Role','Keeps it cold']],
    bottle: [['Type','Soju'],['Quantity','1 bottle'],['Age','20+ only']],
    straws: [['Type','Bendy straws'],['Quantity','2'],['Color','Red']],
    peacock: [['Type','Decor pick'],['Role','Decoration']],
    umbrella: [['Type','Paper umbrella'],['Role','Decoration']],
    fan: [['Type','Paper fan'],['Role','Decoration']],
    candy: [['Type','Gummy candy'],['Mix','Bears, number, fruit slices']] },
  th: { bucket: [['รูปแบบ','ถังใสเรืองแสง'],['สำหรับ','2–4 คน'],['ราคา','สอบถามพนักงาน']],
    slush: [['ประเภท','น้ำแข็งเกล็ด'],['สี','ฟ้านีออน'],['หน้าที่','ให้ความเย็น']],
    bottle: [['ประเภท','โซจู'],['จำนวน','1 ขวด'],['อายุ','20 ปีขึ้นไป']],
    straws: [['ประเภท','หลอดงอ'],['จำนวน','2'],['สี','แดง']],
    peacock: [['ประเภท','ไม้ประดับ'],['หน้าที่','ตกแต่ง']],
    umbrella: [['ประเภท','ร่มกระดาษ'],['หน้าที่','ตกแต่ง']],
    fan: [['ประเภท','พัดกระดาษ'],['หน้าที่','ตกแต่ง']],
    candy: [['ประเภท','เยลลี่กัมมี่'],['รวม','หมี ตัวเลข ผลไม้']] },
  ko: { bucket: [['형태','투명 네온 버킷'],['인원','2~4명'],['가격','직원에게 문의']],
    slush: [['종류','슬러시 얼음'],['색','네온 블루'],['역할','차갑게 유지']],
    bottle: [['종류','소주'],['수량','1병'],['나이','20세 이상']],
    straws: [['종류','주름 빨대'],['수량','2'],['색','빨강']],
    peacock: [['종류','장식 픽'],['역할','장식']],
    umbrella: [['종류','종이 우산'],['역할','장식']],
    fan: [['종류','종이 부채'],['역할','장식']],
    candy: [['종류','젤리'],['구성','곰, 숫자, 과일']] },
  ja: { bucket: [['形','クリアなネオンバケット'],['人数','2〜4人'],['価格','スタッフにお尋ねください']],
    slush: [['種類','クラッシュアイス'],['色','ネオンブルー'],['役割','冷たさをキープ']],
    bottle: [['種類','ソジュ'],['数量','1本'],['年齢','20歳以上']],
    straws: [['種類','曲がるストロー'],['数量','2'],['色','赤']],
    peacock: [['種類','飾りピック'],['役割','飾り']],
    umbrella: [['種類','紙の傘'],['役割','飾り']],
    fan: [['種類','紙の扇子'],['役割','飾り']],
    candy: [['種類','グミ'],['内容','クマ、数字、フルーツ']] },
  zh: { bucket: [['款式','透明霓虹桶'],['人数','2–4人'],['价格','请询问店员']],
    slush: [['类型','碎冰'],['颜色','霓虹蓝'],['作用','保持冰凉']],
    bottle: [['类型','烧酒'],['数量','1瓶'],['年龄','仅限20岁以上']],
    straws: [['类型','弯头吸管'],['数量','2'],['颜色','红色']],
    peacock: [['类型','装饰签'],['作用','装饰']],
    umbrella: [['类型','纸伞'],['作用','装饰']],
    fan: [['类型','纸扇'],['作用','装饰']],
    candy: [['类型','软糖'],['组合','小熊、数字、水果']] }
};
const MODAL_TX = { en: ['Tech sheet','Close'], th: ['ข้อมูล','ปิด'], ko: ['상세 정보','닫기'], ja: ['詳細シート','閉じる'], zh: ['详细资料','关闭'] };
const modal = document.createElement('div');
modal.className = 'bk-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.hidden = true;
document.body.appendChild(modal);
let mk = null;
function sheet(k){
  mk = k; const lg = lang(), sp = (SPEC[lg] || SPEC.en)[k] || [], mt = MODAL_TX[lg] || MODAL_TX.en, rem = LAYERS.includes(k);
  modal.innerHTML = `<div class="bk-m-panel"><button class="bk-m-x" type="button" aria-label="${esc(mt[1])}">✕</button>
    <div class="bk-m-img"><img src="${BASE}thumb/${k}.webp" alt=""></div>
    <p class="bk-m-k">${esc(mt[0])} · ${esc(T('n').bucket)}</p><h3>${esc(T('n')[k])}</h3><p class="bk-m-d">${esc(T('d')[k])}</p>
    <dl class="bk-m-spec">${sp.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
    ${rem ? `<button class="bk-m-tg" type="button">${esc(gone.has(k) ? T('back') : T('out'))}</button>` : ''}</div>`;
  modal.hidden = false; document.body.style.overflow = 'hidden'; requestAnimationFrame(() => modal.classList.add('on'));
  if (window.SLZ_BACK) SLZ_BACK.open(closeSheet);
}
function closeSheet(){ modal.classList.remove('on'); mk = null; document.body.style.overflow = ''; setTimeout(() => { if (!mk) modal.hidden = true; }, 220); if (window.SLZ_BACK) SLZ_BACK.done(); }
modal.addEventListener('click', e => {
  if (e.target === modal || e.target.closest('.bk-m-x')) return closeSheet();
  if (e.target.closest('.bk-m-tg') && mk){ const k = mk; setGone(k, !gone.has(k)); sheet(k); }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeSheet(); });

/* ---------- sons (fichiers de quelques Ko, seulement si le son du site est allumé) ---------- */
const AUD = {};
function snd(k){
  const b = $('[data-snd]'); if (!b || b.getAttribute('aria-pressed') !== 'true') return;
  try { const a = (AUD[k] = AUD[k] || new Audio(`${BASE}sfx/${k}.mp3`)); const p = a.paused ? a : a.cloneNode(); p.volume = .7; p.currentTime = 0; p.play().catch(() => {}); } catch (e) {}
}

/* ---------- textes + fiche ---------- */
function card(){
  const k = open, rem = LAYERS.includes(k);
  $('#bkCard').innerHTML = `<p class="bk-c-k">${esc(k === 'bucket' ? T('kicker') : T('n').bucket)}</p><h3>${esc(T('n')[k])}</h3><p>${esc(T('d')[k])}</p>` +
    (k === 'bucket' ? `<p class="bk-facts"><span>${esc(T('share'))}</span><span>${esc(T('price'))}</span></p>` : '') +
    (rem ? `<button class="bk-tg" type="button" data-k="${k}">${esc(gone.has(k) ? T('back') : T('out'))}</button>` : '');
  $$('.bk-dot').forEach(d => d.classList.toggle('act', d.dataset.k === open));
}
function render(){
  $$('[data-bk]').forEach(el => { const v = T(el.dataset.bk); if (el.dataset.bk === 'title') el.innerHTML = fancy(v); else el.textContent = v; });
  $$('.bk-chip[data-k]').forEach(c => c.textContent = T('c')[c.dataset.k]);
  $$('.bk-dot').forEach(d => d.setAttribute('aria-label', T('n')[d.dataset.k]));
  hint.textContent = ready ? T('hint') : (loading ? T('loading') : T('hint'));
  card();
}
function front(){ stopT = true; cancelAnimationFrame(anim); clearTimeout(back); draw(0); spinMode(false); }
let lockT = 0;
function locked(){ hint.textContent = T('lock'); hint.classList.add('warn'); clearTimeout(lockT); lockT = setTimeout(() => { hint.textContent = T('hint'); hint.classList.remove('warn'); }, 2200); }
function setGone(k, out){
  front();
  out ? gone.add(k) : gone.delete(k);
  $$(`.bk-l[data-k="${k}"]`).forEach(l => l.classList.toggle('off', out));
  $$(`.bk-chip[data-k="${k}"]`).forEach(c => c.setAttribute('aria-pressed', !out));
  $$(`.bk-dot[data-k="${k}"]`).forEach(d => d.classList.toggle('off', out));
  snd(out ? SND_OUT[k] : (k === 'bottle' ? 'clink' : 'put'));
  card();
}
sec.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t || !sec.contains(t)) return;
  if (t.classList.contains('bk-dot')){ if (dragged) return; front(); open = t.dataset.k; card(); sheet(open); }
  else if (t.classList.contains('bk-reset')){ front(); if (!gone.size) return; [...gone].forEach(k => { gone.delete(k); $$(`[data-k="${k}"]`).forEach(x => x.classList.remove('off')); $$(`.bk-chip[data-k="${k}"]`).forEach(c => c.setAttribute('aria-pressed', true)); }); snd('reset'); card(); }
  else if (t.classList.contains('bk-chip') || t.classList.contains('bk-tg')){ const k = t.dataset.k; if (t.classList.contains('bk-chip')) open = k; setGone(k, !gone.has(k)); }
  else if (t.id === 'bkAbout'){ open = 'bucket'; card(); sheet('bucket'); }
});

/* ---------- 48 images : préchargées quand la section approche (simple test de scroll) ---------- */
const IM = []; let loaded = 0, loading = false, ready = false;
function preload(){
  if (loading) return; loading = true; hint.textContent = T('loading');
  for (let i = 0; i < N; i++){ const im = new Image(); im.decoding = 'async';
    im.onload = im.onerror = () => { if (++loaded === N){ ready = true; hint.textContent = T('hint'); stage.classList.add('ready'); draw(0); teaser(); } };
    im.src = `${BASE}f/${String(i).padStart(2, '0')}.webp`; IM[i] = im; }
}
function near(){ const r = sec.getBoundingClientRect(); return r.top < innerHeight * 2.5 && r.bottom > -innerHeight; }
function onScroll(){ if (near()){ preload(); removeEventListener('scroll', onScroll); } }
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- rotation ---------- */
let fr = 0, back = 0, anim = 0, stopT = false;
function draw(i){
  fr = ((Math.round(i) % N) + N) % N; const im = IM[fr];
  if (im && im.complete && im.naturalWidth){ if (cv.width !== im.naturalWidth){ cv.width = im.naturalWidth; cv.height = im.naturalHeight; } ctx.drawImage(im, 0, 0); }
}
function spinMode(on){ stage.classList.toggle('spin', on); }
function goFront(){
  cancelAnimationFrame(anim); clearTimeout(back);
  const step = () => { if (fr === 0){ spinMode(false); return; } draw(fr + (fr > N / 2 ? 1 : -1)); anim = requestAnimationFrame(step); };
  anim = requestAnimationFrame(step);
}
function later(){ clearTimeout(back); back = setTimeout(goFront, 1600); }
function teaser(){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const go = () => { if (gone.size || stopT) return true; const r = sec.getBoundingClientRect(); if (r.top > innerHeight * .7 || r.bottom < innerHeight * .3) return false;
    spinMode(true); let n = 0; const step = () => { if (stopT){ if (!dragged) goFront(); return; } draw(++n); if (n < N) anim = requestAnimationFrame(() => setTimeout(step, 22)); else spinMode(false); }; step(); return true; };
  if (go()) return;
  const t = () => { if (go()) removeEventListener('scroll', t); }; addEventListener('scroll', t, { passive: true });
}
let down = null, dragged = false;
stage.addEventListener('pointerdown', e => {
  if (e.button > 0) return; preload(); stopT = true; cancelAnimationFrame(anim); clearTimeout(back);
  down = { x: e.clientX, y: e.clientY, f: stage.classList.contains('spin') ? fr : 0, id: e.pointerId }; dragged = false;
});
stage.addEventListener('pointermove', e => {
  if (!down || e.pointerId !== down.id || !ready) return;
  const dx = e.clientX - down.x;
  if (!dragged){ if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - down.y)) return; if (gone.size){ locked(); down = null; return; } dragged = true; spinMode(true); try { stage.setPointerCapture(e.pointerId); } catch (er) {} }
  draw(down.f - dx / stage.clientWidth * N * .9);
});
const up = e => { if (!down || (e && e.pointerId !== down.id)) return; down = null; if (!dragged && stage.classList.contains('spin')) goFront(); if (dragged){ later(); setTimeout(() => { dragged = false; }, 50); } };
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up); stage.addEventListener('lostpointercapture', up);
/* pavé tactile / molette horizontale (ou Maj + molette) : ne bloque jamais le défilement normal de la page */
stage.addEventListener('wheel', e => {
  const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0); if (!d || !ready) return; if (gone.size){ e.preventDefault(); locked(); return; }
  e.preventDefault(); stopT = true; cancelAnimationFrame(anim); if (!stage.classList.contains('spin')){ spinMode(true); draw(0); } draw(fr + d / 25); later();
}, { passive: false });
stage.addEventListener('dragstart', e => e.preventDefault());

/* ---------- bouton du haut : défile jusqu'au seau (sans ancre #) ---------- */
$$('.bk-btn').forEach(b => b.addEventListener('click', () => { preload(); sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));

/* langue : suit le sélecteur du site */
document.addEventListener('click', e => { if (e.target.closest('[data-lang]')) setTimeout(render, 0); });
render();
})();
