// 우리반 보드 · 아바타 (교사 보드 index.html과 학생 화면 student.html이 같이 씀)
// 그림은 av/ 폴더의 PNG. 폭 258, 높이 386(516×832 판에 그린 것) 또는 420(516×900 판: 위로 34 더 큼). 아래끝을 맞춰 겹치면 제자리 (av/hairuser.py가 원본 그림에서 잘라 맞춤)
// 겹치는 순서: (날개 등 뒤 장신구 → 모자 뒷자락) → 몸(피부, 얼굴 없음) → 볼터치 → 눈 → 입 → 신발 → 하의 → 상의 → 머리 → 장신구(맨 위) → 펫 (오른쪽 허공이나 왼쪽 발치)
// 장신구는 여러 개를 같이 함: wear.acc = ["acc-3", "acc-16"] (예전처럼 "acc-3" 하나여도 됨)
const AV_SKIN = [["#fff0f1"], ["#ffddd7"], ["#efc7b8"], ["#cea095"], ["#906a68"]]; // 몸 그림 av/base-0~4.png 색 (고르는 동그라미)
// 머리색: 0은 그림 원래 색. 나머지는 회색 머리(av/hair-N-g.png, av/hairuser.py로 만듦)에 색을 곱해서 칠함
const AV_HAIR = [["#6b4a3f"], ["#3a3a46"], ["#ffe066"], ["#ffb347"], ["#ff6b6b"], ["#ff9ccf"], ["#c39bff"], ["#6fa8ff"], ["#7fe3ff"], ["#6ee7b7"], ["#9be36b"], ["#eef1f6"]];
// 볼색: 볼터치 그림(av/cheek-N.png, av/cheek.py로 만듦)은 모양만 있어서 이 색을 곱해서 칠함. 주근깨(av/cheek-N-f.png)는 그림 색 그대로
const AV_CHEEK = [["#ff8fa3"], ["#ffab91"], ["#ff5c8a"], ["#ff6b6b"], ["#ffb36b"], ["#c9a0ff"]];
const AV_FRECK = [2, 3]; // 주근깨가 같이 있는 볼터치 번호
const AV_EAR = new Set([5, 6, 8, 9, 10, 11, 16, 19, 20, 23, 29]); // 귀를 머리 위에 다시 그리는 머리(짧은 머리). 옆 더듬이 머리가 귀 앞으로 내려오는 긴 머리는 안 올림 (머리카락이 잘려 보여서)
const AV_NAMES = {
  hair: ["앞머리 양 똥머리", "앞머리 똥머리", "어깨 웨이브", "양 갈래 머리", "앞머리 단발", "가르마 짧은 머리", "쉼표 머리", "앞머리 긴 웨이브", "삐죽 머리", "곱슬 머리", "올린 삐죽 머리", "옆 가르마 머리", "산타 모자", "상어 모자", "양 갈래 땋은 머리", "양 갈래 웨이브", "까까머리", "긴 생머리", "앞머리 웨이브", "부스스 머리", "번개 스포츠머리", "레게 머리", "울프컷", "모히칸", "왕자 티아라 머리", "곰돌이 모자", "면류관", "금발 왕관 머리", "왕비 티아라 머리", "은발 웨이브", "봉황 비녀 쪽머리", "진주 땋은 쪽머리", "복건", "황금 보석 관", "장군 투구", "갓"],
  top: ["세일러 블라우스", "크림 후드티", "검정 재킷", "분홍 가디건", "고양이 후드티", "흰 셔츠", "곰돌이 니트", "검정 프릴 블라우스", "줄무늬 티", "하얀 패딩", "빨간 망토", "카키 야상", "멜빵 원피스", "검정 후드티", "레이스 블라우스", "검정 도복", "가죽 재킷", "산타 옷", "산타 원피스", "요정 옷", "눈사람 옷", "진저브레드 옷", "루돌프 옷", "트리 스웨터 잠옷", "호두까기 인형 옷", "의사 가운 세트", "요리사 세트", "멜빵바지 세트", "승무원 세트", "기장 세트", "가디건 세트", "흰 가운 세트", "흰 도복 세트", "빨간 로봇 슈트", "소방관 옷", "우주인 점퍼", "군복 셔츠", "요리사 옷", "경찰 제복", "의사 가운", "야구 유니폼", "탐험가 셔츠", "승무원 재킷", "갈색 가디건", "컵케이크 앞치마", "검정 도복 세트", "농구 유니폼", "공룡 잠옷", "소방관 세트", "경찰 세트", "레이싱 슈트", "조종사 슈트", "우주복", "하트 꽈배기 가디건", "체크 교복 재킷", "민트 꽃 블라우스", "보라 별 가디건", "분홍 하트 재킷", "백설 공주 옷", "얼음 공주 옷", "세일러 교복", "흰 패딩", "곰돌이 스웨터", "하늘 줄무늬 티", "남색 야구 점퍼", "남색 세일러 블라우스", "분홍 리본 가디건", "자주 리본 케이프", "검정 보라 후드티", "멜빵 블라우스", "검정 가죽 크롭 재킷", "카키 항공 점퍼", "흑백 야구 점퍼", "청 재킷", "크림 니트 조끼", "남색 트랙 재킷", "갈색 스웨이드 재킷", "회색 후드 조끼", "남색 도령 한복", "연두 도령 한복", "자주 도포", "흰 저고리 한복", "하늘 저고리 한복", "빨간 용 한복", "분홍 치마 한복", "검정 용 한복", "와인 드레스", "하늘 공주 드레스", "크림 공주 드레스", "분홍 레이스 드레스", "남색 왕자 옷", "자주 왕자 옷", "검정 왕자 옷", "흰 왕자 옷", "곤룡포", "왕비 당의"],
  shoes: ["맨발", "검정 운동화", "카모 운동화", "파랑 하이탑", "빨강 농구화", "별 운동화", "공룡 발 슬리퍼", "체크 슬립온", "축구화", "검정 로퍼", "토끼 슬리퍼", "갈색 메리제인", "하늘 실내화", "민트 하이탑", "산타 부츠", "분홍 하이탑", "병아리 슬리퍼", "털 부츠", "곰돌이 슬리퍼", "흰 카우보이 부츠", "분홍 장화", "검정 워커", "분홍 캔버스화", "하늘 리본 구두", "보라 리본 구두", "흰 리본 운동화", "하늘 리본 운동화", "크림 고무 샌들", "흰 곰 슬리퍼", "검정 로우 캔버스화", "남색 슬립온", "노랑 샌들", "갈색 로퍼", "노랑 운동화", "민트 캔버스화", "와인 레이스 부츠", "유리 구두", "크림 진주 구두", "분홍 프릴 구두", "와인 금장 구두", "갈색 버클 구두", "흰 금장 부츠", "검정 금장 부츠", "파랑 꽃신", "빨강 봉황 꽃신", "왕의 목화", "검정 목화", "하늘 고무 샌들", "빨강 슬립온"],
  eye: ["기본 눈", "날렵한 눈", "졸린 눈", "웃는 눈", "윙크", "반짝 눈", "울먹 눈", "화난 눈", "옆 보는 눈", "걱정 눈", "놀란 눈", "시큰둥 눈", "하트 눈", "빙글빙글 눈", "속눈썹 눈", "점 눈", "초롱 눈", "울먹 초롱 눈", "질끈 눈", "웃는 초롱 눈", "초롱 윙크", "졸린 초롱 눈"],
  cheek: ["볼터치 없음", "볼 정중앙", "콧잔등 + 주근깨", "볼 정중앙 + 주근깨", "빗금 볼터치", "작은 동그라미", "콧잔등", "크게 발그레"],
  mouth: ["미소", "활짝 웃는 입", "고양이 입", "작은 입", "시무룩 입", "삐뚤 입", "씩 웃는 입", "메롱", "이 보이게 웃기", "놀란 입", "뽀뽀 입", "일자 입", "송곳니 웃음", "울먹 입", "크게 웃는 입", "쪽 입", "살짝 미소", "삐죽 입"],
  bottom: ["하늘 주름치마", "검정 주름치마", "베이지 반바지", "청반바지", "검정 카고 바지", "회색 운동복 바지", "남색 트레이닝 바지", "분홍 체크 치마", "카키 반바지", "체인 치마", "체크 바지", "연청 반바지", "베이지 카고 반바지", "빨간 운동 반바지", "남색 치마", "체크무늬 반바지", "회색 반바지", "줄무늬 야구 반바지", "물감 청반바지", "갈색 리본 치마", "검정 하트 주름치마", "베이지 끈 반바지", "별 청반바지", "검정 카고 조거", "회색 트레이닝 바지", "크림 프릴 치마", "검정 체인 치마", "분홍 체크 리본 치마", "진청 반바지", "크림 카고 반바지", "올리브 카고 바지", "검정 카고 반바지", "남색 반바지", "모래색 카고 반바지"],
};
AV_NAMES.acc = ["장신구 없음", "무지개 별 날개", "리본 망토", "공룡 꼬리", "딸기 버블티", "하트 풍선", "하트 가방", "별 요술봉", "분홍 카메라", "천사 날개", "나비 날개", "박쥐 날개", "용 날개", "게임기 가방", "불꽃 스케이트보드", "공룡 알", "위장 크로스백", "우주선 가방", "축구공", "빨간 자동차", "얼음 검", "금 외알 안경", "봉인 편지", "장미 꽃다발", "루비 초커", "레이피어", "꽃 부채", "왕관", "사파이어 티아라"]; // acc-0은 그림 없음
AV_NAMES.pet = ["펫 없음", "강아지", "삼색 고양이", "토끼", "햄스터", "아기 펭귄", "아기 공룡", "날개 고양이", "아기 드래곤", "천사 별", "달 고양이", "꼬마 로봇", "불새",
  "루돌프", "눈사람", "트리", "진저브레드", "산타 강아지", "북극곰", "천사 종", "스웨터 펭귄", "아기 공룡", "꼬마 로봇 2"]; // pet-0은 그림 없음
const AV_PRICE = { // 0이면 무료 (기본으로 입는 것)
  acc: [0, 14, 12, 10, 6, 7, 8, 10, 8, 14, 14, 14, 14, 9, 10, 8, 9, 10, 6, 8, 12, 8, 6, 9, 9, 12, 9, 14, 13],
  pet: [0, 12, 12, 12, 12, 12, 14, 16, 18, 16, 16, 18, 20, 14, 14, 14, 14, 15, 15, 16, 15, 14, 14],
  hair: [9, 8, 8, 8, 0, 6, 6, 8, 0, 8, 7, 6, 10, 10, 9, 9, 5, 8, 9, 7, 8, 9, 8, 8, 12, 9, 10, 12, 12, 9, 12, 12, 10, 14, 13, 11],
  top: [8, 7, 9, 7, 9, 0, 8, 9, 0, 9, 10, 9, 9, 8, 10, 10, 11, 14, 14, 14, 13, 13, 13, 12, 14, 12, 12, 11, 12, 12, 10, 12, 11, 12, 10, 12, 9, 10, 10, 11, 10, 9, 10, 8, 9, 11, 9, 13, 12, 12, 13, 12, 14, 9, 11, 10, 9, 11, 12, 12, 10, 11, 9, 7, 10, 9, 8, 10, 9, 10, 10, 10, 10, 10, 9, 9, 10, 9, 13, 13, 14, 13, 13, 14, 13, 14, 16, 16, 16, 16, 15, 15, 15, 15, 16, 16],
  shoes: [0, 0, 6, 6, 7, 6, 8, 6, 7, 6, 8, 7, 5, 6, 8, 6, 8, 9, 8, 9, 7, 9, 6, 7, 7, 6, 6, 6, 8, 6, 6, 6, 7, 6, 6, 9, 10, 8, 8, 8, 7, 9, 9, 8, 8, 10, 8, 6, 6],
  eye: Array(22).fill(0),
  mouth: Array(18).fill(0),
  cheek: Array(8).fill(0),
  bottom: [6, 6, 0, 0, 7, 6, 7, 7, 0, 8, 7, 6, 6, 6, 7, 8, 6, 8, 9, 7, 8, 6, 7, 8, 7, 8, 8, 8, 7, 7, 7, 7, 6, 7],
};
const AV_ITEMS = Object.entries(AV_NAMES).flatMap(([slot, names]) => names.map((name, i) => ({ id: `${slot}-${i}`, slot, name, price: AV_PRICE[slot][i], img: `av/${slot}-${i}.png` })));
const AV_REQ = { acc: "acc-0", pet: "pet-0", shoes: "shoes-1", eye: "eye-0", mouth: "mouth-0", cheek: "cheek-1", hair: "hair-8", top: "top-5", bottom: "bottom-8" }; // 기본 옷 (흰 셔츠(선생님이 그린 것)·카키 반바지·민트 운동화). 이 칸들은 벗을 수 없어 늘 입고 있음
const AV_ACC = ["acc"]; // 장신구 칸 (여러 개 같이)
const AV_BACK = new Set(["acc-1", "acc-3", "acc-9", "acc-10", "acc-11", "acc-12"]); // 몸보다 뒤에 그리는 장신구 (날개·꼬리). 나머지는 머리카락보다도 위 (맨 위)
const AV_TABS = [["eye", "눈"], ["mouth", "입"], ["cheek", "볼터치"], ["hair", "헤어"], ["top", "상의"], ["bottom", "하의"], ["full", "한벌"], ["shoes", "신발"], ["acc", "장신구"], ["pet", "펫"]];
const AV_FULL = new Set(["top-78", "top-79", "top-80", "top-81", "top-82", "top-83", "top-84", "top-85", "top-86", "top-87", "top-88", "top-89", "top-90", "top-91", "top-92", "top-93", "top-94", "top-95", "top-50","top-51","top-52","top-45","top-47","top-48","top-49","top-17","top-18","top-19","top-20","top-21","top-22","top-23","top-24","top-25","top-26","top-27","top-28","top-29","top-30","top-31","top-32"]); // 위아래 한 벌 옷: 입으면 하의를 안 그림. 가게에서는 '한벌' 칸
const AV_V = "?v=57"; // 그림을 고치면 숫자를 올림 (브라우저에 남은 옛 그림 대신 새로 받게)
const AV_HAT = new Set(["hair-12", "hair-13", "hair-24", "hair-25", "hair-26", "hair-27", "hair-28", "hair-30", "hair-31", "hair-32", "hair-33", "hair-34", "hair-35"]); // 모자·헬멧 (헤어 칸): 머리색을 안 칠함, 귀도 안 올림
const AV_HATBACK = new Set(["hair-32"]); // 뒷자락(av/hair-N-b.png)이 있어 몸 뒤에 까는 모자 (복건)
const AV_HIDE = new Set(["shoes-0", "acc-0", "top-4", "top-7"]); // 가게에 안 보이는 것 (맨발: 그림 없음, 장신구 없음: 왼쪽 입은 것 목록에서 뺌, 고양이 후드티·검정 프릴 블라우스: 뺌. 이미 산 학생은 그대로 입음)
const avInTab = (it, k) => !AV_HIDE.has(it.id) && (k === "acc" ? AV_ACC.includes(it.slot) : k === "full" ? AV_FULL.has(it.id) : k === "top" ? it.slot === "top" && !AV_FULL.has(it.id) : it.slot === k); // 가게 칸에 보일 물건
// 단위에 맞춘 글: "3 으쓱이 모자라요", "3으쓱으로 바꾸기" (이/가, 으로/로)
const avBat = w => { const c = w.charCodeAt(w.length - 1) - 0xac00; return c >= 0 && c < 11172 ? c % 28 : 0; }; // 받침 (0 없음, 8 ㄹ)
const avShort = (n, unit) => `${n} ${unit}${avBat(unit) ? "이" : "가"} 모자라요`;
const avPay = (n, unit) => `${n}${unit}${[0, 8].includes(avBat(unit)) ? "로" : "으로"} 바꾸기`;
const avItem = id => AV_ITEMS.find(x => x.id === id);
// 입은 것 중 지금 있는 물건만 (예전 픽셀 그림 물건 id는 버리고 기본으로). 장신구는 늘 목록으로
const avAccs = w => [...new Set([].concat(w?.acc ?? []))].filter(id => id !== "acc-0" && avItem(id)?.slot === "acc");
const avClean = (wear = {}) => { const o = Object.fromEntries(Object.entries(wear).filter(([sl, id]) => sl !== "acc" && avItem(id)?.slot === sl)), a = avAccs(wear); if (a.length) o.acc = a; return o; };
const avWear = (wear = {}) => ({ ...AV_REQ, acc: [], ...avClean(wear) });
const avIds = w => Object.values(w).flat(); // 입은 물건 id 모두 (장신구 목록은 펼침)
const avHas = (w, it) => it.slot === "acc" ? avAccs(w).includes(it.id) : (w[it.slot] || AV_REQ[it.slot]) === it.id;
const avPut = (w, it, on = true) => it.slot === "acc" ? { ...w, acc: [...avAccs(w).filter(id => id !== it.id), ...(on ? [it.id] : [])] } : { ...w, [it.slot]: it.id }; // 장신구는 더하기·빼기, 나머지는 바꿔 입기
// 입고 있는 것 목록 (왼쪽에 작은 그림으로): 머리·상의·하의(한 벌이면 빼고)·신발·장신구들·펫
const avWorn = wear => { const w = avWear(wear); return [w.hair, w.top, AV_FULL.has(w.top) ? null : w.bottom, w.shoes === "shoes-0" ? null : w.shoes, ...w.acc, w.pet === "pet-0" ? null : w.pet].map(avItem).filter(Boolean); };
// 작은 그림: 물건이 있는 자리만 잘라 크게. 장신구·펫은 그림마다 자리(AV_BOX), 나머지는 칸마다 (아바타 칸 258×386 기준, 펫은 펫 칸 378×426)
const AV_BOX = {"acc-1":[17,187,236,307],"acc-2":[51,208,212,287],"acc-3":[132,203,233,292],"acc-4":[53,236,86,293],"acc-5":[29,200,82,256],"acc-6":[44,278,87,326],"acc-7":[167,214,243,296],"acc-8":[38,254,90,296],"acc-9":[15,179,245,304],"acc-10":[33,172,226,315],"acc-11":[17,166,239,286],"acc-12":[10,147,247,284],"acc-13":[101,213,167,283],"acc-14":[43,321,95,385],"acc-15":[42,329,86,384],"acc-16":[100,213,178,303],"acc-17":[101,212,150,290],"acc-18":[37,333,87,384],"acc-19":[8,341,85,386],"acc-20":[13,187,93,290],"acc-21":[173,255,233,316],"acc-22":[39,248,90,301],"acc-23":[24,219,91,298],"acc-24":[113,208,147,232],"acc-25":[87,259,211,382],"acc-26":[21,225,101,288],"acc-27":[62,4,199,92],"acc-28":[78,8,185,83],"pet-1":[64,330,145,426],"pet-2":[65,332,137,426],"pet-3":[56,334,152,426],"pet-4":[68,330,140,426],"pet-5":[67,332,141,424],"pet-6":[68,330,140,426],"pet-7":[283,13,373,101],"pet-8":[284,12,371,100],"pet-9":[283,16,373,96],"pet-10":[286,12,371,100],"pet-11":[286,11,367,101],"pet-12":[286,11,371,101],"pet-13":[66,331,142,424],"pet-14":[73,330,136,426],"pet-15":[71,330,137,426],"pet-16":[65,330,143,426],"pet-17":[62,330,147,426],"pet-18":[65,330,143,426],"pet-19":[284,14,372,99],"pet-20":[67,332,142,426],"pet-21":[96,356,154,422],"pet-22":[101,351,149,422]};
const AV_SLOTBOX = { hair: [14, -30, 244, 230], top: [36, 168, 222, 338], bottom: [56, 248, 202, 386], shoes: [58, 318, 200, 400], eye: [50, 120, 208, 200], mouth: [90, 170, 168, 230] };
function avThumb(it, T = 44) {
  const [x0, y0, x1, y1] = AV_BOX[it.id] || AV_SLOTBOX[it.slot] || [0, -34, 258, 386], k = T / (Math.max(x1 - x0, y1 - y0) + 10);
  const l = T / 2 - (x0 + x1) / 2 * k, t = T / 2 - (y0 + y1) / 2 * k, src = it.img + AV_V;
  return `<span class="avthumb" style="width:${T}px;height:${T}px">` + (it.slot === "pet" ? `<img src="${src}" alt="" draggable="false" style="left:${l}px;top:${t}px;width:${378 * k}px">`
    : `<span class="avb" style="left:${l}px;top:${t}px;width:${258 * k}px;height:${386 * k}px"><img src="${src}" alt="" draggable="false"${it.slot === "shoes" ? ' class="low"' : ""}></span>`) + "</span>";
}
// av = { skin, hc(머리색 번호), cc(볼색 번호) }, wear = { pet, cheek, eye, mouth, hair, top, bottom } → 겹친 그림 (div 하나)
// 처음 그릴 때 모든 그림을 미리 받아 풀어 둠: 색·옷을 바꿀 때 새 <img>가 잠깐 비었다가 뜨지 않게 (Image를 잡아 둬야 풀린 채로 남음)
let avPre = null;
const avPreload = () => avPre ||= [...AV_SKIN.map((_, i) => `av/base-${i}.png`), ...AV_ITEMS.filter(it => it.id !== "pet-0" && it.id !== "shoes-0" && it.id !== "acc-0").map(it => it.img), ...AV_ITEMS.filter(it => it.slot === "hair" && !AV_HAT.has(it.id)).map(it => it.img.replace(".png", "-g.png")), ...AV_FRECK.map(i => `av/cheek-${i}-f.png`), ...AV_SKIN.map((_, i) => `av/ear-${i}.png`), ...[...AV_HATBACK].map(id => `av/${id}-b.png`)]
  .map(s => { const im = new Image(); im.src = s + AV_V; im.decode?.().catch(() => {}); return im; });
function avPic(av, wear = {}) {
  avPreload();
  const w = avWear(wear), skin = AV_SKIN[av?.skin] ? av.skin : 0, hc = AV_HAIR[av?.hc] && av.hc, cc = AV_CHEEK[av?.cc] ? av.cc : 0;
  const img = s => `<img src="${s}${AV_V}" alt="" draggable="false">`, hair = avItem(w.hair).img;
  const hairL = !hc || AV_HAT.has(w.hair) ? img(hair) : (g => img(g) + `<i style="background:${AV_HAIR[hc][0]};-webkit-mask-image:url(${g}${AV_V});mask-image:url(${g}${AV_V})"></i>`)(hair.replace(".png", "-g.png"));
  const ck = avItem(w.cheek).img, cn = +w.cheek.split("-")[1];
  const cheekL = !cn ? "" : `<i style="background:${AV_CHEEK[cc][0]};-webkit-mask-image:url(${ck}${AV_V});mask-image:url(${ck}${AV_V})"></i>` + (AV_FRECK.includes(cn) ? img(ck.replace(".png", "-f.png")) : "");
  // .avp = 펫 칸(378×426), 그 안의 .avb = 아바타 칸(258×386을 98% 크기로, 발밑 14·위 34 여백). 신발 그림은 258×400(아래 14가 발밑 여백까지 내려감, class="low"). 펫 그림은 펫 칸 크기. 아바타 칸 그림은 아래끝에 맞춰 놓아 키 큰 그림(420)은 위 여백으로 올라감
  const accs = w.acc.map(id => avItem(id).img), back = w.acc.filter(id => AV_BACK.has(id)).map(id => avItem(id).img), front = accs.filter(s => !back.includes(s));
  return `<div class="avp" aria-hidden="true"><div class="avb">${back.map(img).join("")}${AV_HATBACK.has(w.hair) ? img(hair.replace(".png", "-b.png")) : ""}${w.shoes !== "shoes-0" ? img(`av/base-${skin}.png`).replace("<img", '<img style="clip-path:inset(0 0 2.6% 0)"') : img(`av/base-${skin}.png`)}${cheekL}${w.shoes !== "shoes-0" ? img(avItem(w.shoes).img).replace("<img", '<img class="low"') : ""}${[avItem(w.eye).img, avItem(w.mouth).img, !AV_FULL.has(w.top) && avItem(w.bottom).img, avItem(w.top).img].filter(Boolean).map(img).join("")}${hairL}${AV_EAR.has(+w.hair.split("-")[1]) ? img(`av/ear-${skin}.png`) : ""}${front.map(img).join("")}</div>${w.pet !== "pet-0" ? img(avItem(w.pet).img) : ""}</div>`;
}
