// 우리반 보드 · 아바타 (교사 보드 index.html과 학생 화면 student.html이 같이 씀)
// 그림은 av/ 폴더의 PNG. 폭 258, 높이 386(516×832 판에 그린 것) 또는 420(516×900 판: 위로 34 더 큼). 아래끝을 맞춰 겹치면 제자리 (av/hairuser.py가 원본 그림에서 잘라 맞춤)
// 겹치는 순서: (날개 등 뒤 장신구 → 모자 뒷자락) → 몸(피부, 얼굴 없음) → 볼터치 → 눈 → 입 → 신발 → 하의 → 상의 → 머리 → 모자(헤어 위) → 장신구(맨 위) → 펫 (오른쪽 허공이나 왼쪽 발치)
// 장신구는 여러 개를 같이 함: wear.acc = ["acc-3", "acc-16"] (예전처럼 "acc-3" 하나여도 됨)
const AV_SKIN = [["#fff0f1"], ["#ffddd7"], ["#efc7b8"], ["#cea095"], ["#906a68"]]; // 몸 그림 av/base-0~4.png 색 (고르는 동그라미)
// 머리색: 0은 그림 원래 색. 나머지는 회색 머리(av/hair-N-g.png, av/hairuser.py로 만듦)에 색을 곱해서 칠함
const AV_HAIR = [["#6b4a3f"], ["#3a3a46"], ["#ffe066"], ["#ffb347"], ["#ff6b6b"], ["#ff9ccf"], ["#c39bff"], ["#6fa8ff"], ["#7fe3ff"], ["#6ee7b7"], ["#9be36b"], ["#eef1f6"]];
// 볼색: 볼터치 그림(av/cheek-N.png, av/cheek.py로 만듦)은 모양만 있어서 이 색을 곱해서 칠함. 주근깨(av/cheek-N-f.png)는 그림 색 그대로
const AV_CHEEK = [["#ff9aaa"], ["#ffa48e"], ["#f28a9e"], ["#ff8f80"], ["#ffb08a"], ["#e090a6"], ["#ffb2c0"], ["#f09a8c"], ["#d98a96"]]; // 자연스러운 볼색: 연분홍·피치·로즈·코랄·살구·말린 장미·아주 연한 분홍·누드 코랄·더스티 로즈
const AV_MOUTHF = ["", "", "", "filter:brightness(.72)", "filter:brightness(.5) saturate(1.2)"]; // 코·입·쌍꺼풀선: 밝은 피부는 그림 그대로, 어두운 피부는 진하게 (가장 어두운 피부는 두 번 겹쳐 더 진하게)
const AV_LID = new Set(Array.from({ length: 10 }, (_, i) => `eye-${40 + i}`)); // 쌍꺼풀선을 따로 그린 눈 (av/eye-N-l.png, eyesheet3.py)
const AV_IRIS = new Set([0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 14, 16, 17, 20, 22, 25, 26, 27, 28, 30, 31, 32, 33, 37, 40, 41, 42, 43, 44, 45, 46, 47, 48].map(k => `eye-${k}`)); // 눈색을 바꿀 수 있는 눈 (av/eye-N-i.png = 회색 눈동자, 고른 색을 곱해서 칠함. 맑은 눈은 eyesheet3.py, 예전 눈은 iris.py)
const AV_EYEC = [["#8a5a32"], ["#3b2a26"], ["#4a86e8"], ["#38a86a"], ["#8e6ad8"], ["#8f99a8"], ["#e0a030"], ["#e05a5a"], ["#ff8fc0"], ["#38b8c8"]]; // 눈색: 0은 그림 원래 색(갈색). 진갈·파랑·초록·보라·회색·금색·빨강·분홍·청록
const AV_FRECK = [2, 10]; // 색 그대로 겹치는 그림(주근깨·반짝이)이 있는 볼터치 번호
const AV_EAR = new Set([5, 6, 8, 9, 10, 11, 16, 19, 20, 23, 29]); // 귀를 머리 위에 다시 그리는 머리(짧은 머리). 옆 더듬이 머리가 귀 앞으로 내려오는 긴 머리는 안 올림 (머리카락이 잘려 보여서)
const AV_NAMES = {
  hair: ["앞머리 양 똥머리", "앞머리 똥머리", "어깨 웨이브", "양 갈래 머리", "앞머리 단발", "가르마 짧은 머리", "쉼표 머리", "앞머리 긴 웨이브", "삐죽 머리", "곱슬 머리", "올린 삐죽 머리", "옆 가르마 머리", "산타 모자", "상어 모자", "양 갈래 땋은 머리", "양 갈래 웨이브", "까까머리", "긴 생머리", "앞머리 웨이브", "부스스 머리", "번개 스포츠머리", "레게 머리", "울프컷", "모히칸", "왕자 티아라 머리", "곰돌이 모자", "면류관", "금발 왕관 머리", "왕비 티아라 머리", "은발 웨이브", "봉황 비녀 쪽머리", "진주 땋은 쪽머리", "복건", "황금 보석 관", "장군 투구", "갓", "검은 관모 머리", "떨잠 큰머리", "남바위", "조바위", "댕기 머리", "분홍 리본 웨이브", "은발 티아라 웨이브", "금발 티아라 웨이브", "빨강 브릿지 머리", "하늘 은발 레이어드", "보라 양 갈래", "민트 투톤 머리", "분홍 별핀 머리", "베이지 레이어드", "파라오 두건", "흑건", "익선관", "터번", "공룡 헬멧", "레이싱 헬멧", "닭 헬멧", "트리 헬멧", "눈사람 헬멧", "우주인 헬멧", "대수머리", "남보라 머리띠 머리", "검정 분홍 단발", "리본 포니테일", "피치 삐죽 머리"],
  top: ["세일러 블라우스", "크림 후드티", "검정 재킷", "분홍 가디건", "고양이 후드티", "흰 셔츠", "곰돌이 니트", "검정 프릴 블라우스", "줄무늬 티", "하얀 패딩", "빨간 망토", "카키 야상", "멜빵 원피스", "검정 후드티", "레이스 블라우스", "검정 도복", "가죽 재킷", "산타 옷", "산타 원피스", "요정 옷", "눈사람 옷", "진저브레드 옷", "루돌프 옷", "트리 스웨터 잠옷", "호두까기 인형 옷", "의사 가운 세트", "요리사 세트", "멜빵바지 세트", "승무원 세트", "기장 세트", "가디건 세트", "흰 가운 세트", "흰 도복 세트", "빨간 로봇 슈트", "소방관 옷", "우주인 점퍼", "군복 셔츠", "요리사 옷", "경찰 제복", "의사 가운", "야구 유니폼", "탐험가 셔츠", "승무원 재킷", "갈색 가디건", "컵케이크 앞치마", "검정 도복 세트", "농구 유니폼", "공룡 잠옷", "소방관 세트", "경찰 세트", "레이싱 슈트", "조종사 슈트", "우주복", "하트 꽈배기 가디건", "체크 교복 재킷", "민트 꽃 블라우스", "보라 별 가디건", "분홍 하트 재킷", "백설 공주 옷", "얼음 공주 옷", "세일러 교복", "흰 패딩", "곰돌이 스웨터", "하늘 줄무늬 티", "남색 야구 점퍼", "남색 세일러 블라우스", "분홍 리본 가디건", "자주 리본 케이프", "검정 보라 후드티", "멜빵 블라우스", "검정 가죽 크롭 재킷", "카키 항공 점퍼", "흑백 야구 점퍼", "청 재킷", "크림 니트 조끼", "남색 트랙 재킷", "갈색 스웨이드 재킷", "회색 후드 조끼", "남색 도령 한복", "연두 도령 한복", "자주 도포", "흰 저고리 한복", "하늘 저고리 한복", "빨간 용 한복", "분홍 치마 한복", "검정 용 한복", "와인 드레스", "하늘 공주 드레스", "크림 공주 드레스", "분홍 레이스 드레스", "남색 왕자 옷", "자주 왕자 옷", "검정 왕자 옷", "흰 왕자 옷", "곤룡포", "왕비 당의", "두정갑", "앞치마 한복", "민트 세일러 세트", "펑크 체인 세트", "라벤더 교복 세트", "금장 무대 의상", "분홍 아이돌 세트", "청청 세트", "흰 정장", "남색 교복 세트", "흑백 한복", "이집트 옷", "레더호젠", "쿠르타", "중국 당장", "기모노", "이캇 두루마기", "사라판", "디른들", "태국 전통 옷", "플라멩코 드레스", "킬트 세트", "몽골 델", "아오자이", "무지개 판초", "안데스 판초", "켄테 천 옷", "홍색 관복", "활옷", "바람막이 청반바지 세트", "빨간 셔츠 청반바지 세트", "주황 트레이닝복", "빨간 야구 티", "줄무늬 야구 유니폼", "빨간 축구 유니폼", "남색 농구 유니폼", "빨간 농구 유니폼", "하늘 줄무늬 축구 유니폼"],
  shoes: ["맨발", "검정 운동화", "카모 운동화", "파랑 하이탑", "빨강 농구화", "별 운동화", "공룡 발 슬리퍼", "체크 슬립온", "축구화", "검정 로퍼", "토끼 슬리퍼", "갈색 메리제인", "하늘 실내화", "민트 하이탑", "산타 부츠", "분홍 하이탑", "병아리 슬리퍼", "털 부츠", "곰돌이 슬리퍼", "흰 카우보이 부츠", "분홍 장화", "검정 워커", "분홍 캔버스화", "하늘 리본 구두", "보라 리본 구두", "흰 리본 운동화", "하늘 리본 운동화", "크림 고무 샌들", "흰 곰 슬리퍼", "검정 로우 캔버스화", "남색 슬립온", "노랑 샌들", "갈색 로퍼", "노랑 운동화", "민트 캔버스화", "와인 레이스 부츠", "유리 구두", "크림 진주 구두", "분홍 프릴 구두", "와인 금장 구두", "갈색 버클 구두", "흰 금장 부츠", "검정 금장 부츠", "파랑 꽃신", "빨강 봉황 꽃신", "왕의 목화", "검정 목화", "하늘 고무 샌들", "빨강 슬립온", "남색 꽃신", "검정 고무신", "흰 고무신", "버선 짚 샌들", "흑혜", "남색 미투리", "짚신", "나막신", "빨강 캔버스 하이탑", "남색 금색 운동화", "하늘 양말 축구화", "빨강 검정 운동화", "남색 슬리퍼", "갈색 엮은 샌들", "빨강 양말 축구화"],
  eye: ["기본 눈", "날렵한 눈", "졸린 눈", "웃는 눈", "윙크", "반짝 눈", "울먹 눈", "화난 눈", "옆 보는 눈", "걱정 눈", "놀란 눈", "시큰둥 눈", "하트 눈", "빙글빙글 눈", "속눈썹 눈", "점 눈", "초롱 눈", "울먹 초롱 눈", "질끈 눈", "웃는 초롱 눈", "초롱 윙크", "졸린 초롱 눈", "반짝 큰 눈", "꺄 눈", "방긋 감은 눈", "찡긋 윙크", "삐질 눈", "글썽 눈", "펑펑 눈물", "꾹 감은 눈", "눈물 윙크", "화난 큰 눈", "버럭 눈", "시큰둥 큰 눈", "수줍은 눈", "쿨쿨 눈", "하트 큰 눈", "별빛 눈", "뱅글 눈", "X 눈", "또렷한 눈", "동그란 눈", "글썽 맑은 눈", "맑은 윙크", "나른한 맑은 눈", "별 반짝 눈", "단호한 눈", "졸린 또렷한 눈", "시큰둥 맑은 눈", "웃는 맑은 눈"],
  cheek: ["볼터치 없음", "볼 정중앙", "콧잔등 + 주근깨", "콕콕 볼터치", "빗금 볼터치", "작은 동그라미", "콧잔등", "크게 발그레", "가로 볼터치", "사선 볼터치", "반짝 볼터치"],
  mouth: ["미소", "활짝 웃는 입", "고양이 입", "작은 입", "시무룩 입", "삐뚤 입", "씩 웃는 입", "메롱", "이 보이게 웃기", "놀란 입", "뽀뽀 입", "일자 입", "송곳니 웃음", "울먹 입", "크게 웃는 입", "쪽 입", "살짝 미소", "삐죽 입", "방긋 입", "활짝 입", "점 입", "냥 입", "오 입", "삐죽 작은 입", "물결 입", "엉엉 입", "뾰로통 입", "크게 웃는 입 2", "동그란 입", "촉촉 미소", "냥냥 입", "해맑은 입", "시무룩 입 2", "도톰 미소", "씨익 입", "오므린 입", "무표정 입"],
  bottom: ["하늘 주름치마", "검정 주름치마", "베이지 반바지", "청반바지", "검정 카고 바지", "회색 운동복 바지", "남색 트레이닝 바지", "분홍 체크 치마", "카키 반바지", "체인 치마", "체크 바지", "연청 반바지", "베이지 카고 반바지", "빨간 운동 반바지", "남색 치마", "체크무늬 반바지", "회색 반바지", "줄무늬 야구 반바지", "물감 청반바지", "갈색 리본 치마", "검정 하트 주름치마", "베이지 끈 반바지", "별 청반바지", "검정 카고 조거", "회색 트레이닝 바지", "크림 프릴 치마", "검정 체인 치마", "분홍 체크 리본 치마", "진청 반바지", "크림 카고 반바지", "올리브 카고 바지", "검정 카고 반바지", "남색 반바지", "모래색 카고 반바지", "빨간 끈 반바지", "빨간 달리기 반바지", "남색 농구 반바지", "회색 벨트 반바지", "흰 벌룬 반바지"],
};
AV_NAMES.acc = ["장신구 없음", "무지개 별 날개", "리본 망토", "공룡 꼬리", "버블티", "하트 풍선", "하트 가방", "별 요술봉", "분홍 카메라", "천사 날개", "나비 날개", "박쥐 날개", "용 날개", "게임기 가방", "불꽃 스케이트보드", "공룡 알", "위장 크로스백", "우주선 가방", "축구공", "빨간 자동차", "얼음 검", "금 외알 안경", "봉인 편지", "장미 꽃다발", "루비 초커", "레이피어", "꽃 부채", "왕관", "사파이어 티아라", "콧수염 턱수염", "인삼 보따리", "환도", "주황 고양이 안경", "픽셀 선글라스", "분홍 하트 안경", "토끼 귀", "강아지 귀", "물방울 귀걸이", "민트 헤드폰", "체크 목도리", "검정 선글라스", "딸기 아이스크림", "휴대폰", "꼬마 왕관", "고양이 귀 머리띠", "루돌프 코", "루돌프 머리띠", "발그레 스티커", "무지개 스티커", "번개 스티커", "금 별 안경", "검정 하트 안경", "동그란 안경", "체리 귀걸이", "링 귀걸이", "진주 귀걸이", "별 귀걸이", "하트 반창고", "하트 스티커", "별 반짝이", "분홍 반짝이", "응원 리본", "보라 하트 티아라", "분홍 별 안경", "헤드셋 마이크", "은색 마이크", "하트 마이크", "별 마이크", "태극기", "덥수룩 턱수염", "흰 긴 수염", "염소 수염", "산타 수염", "콧수염", "말린 콧수염", "여우 가면", "켄테 숄", "장미 머리 장식", "필름 카메라", "가죽 서류 가방", "회중시계", "금테 동그란 안경", "스노우볼", "지팡이 사탕", "선물 상자", "산타 선물 자루", "별 캡슐 공", "보물 상자", "구름 두루마리", "야구 방망이", "가죽 축구공", "야구 글러브"]; // acc-0은 그림 없음
AV_NAMES.cap = ["곰 귀 검정 모자", "체인 베레모", "티롤 모자", "솜브레로", "옛 터번 모자", "밀짚 삿갓", "도파 모자", "코코시니크", "켄테 모자", "레이스 보닛", "추요 털모자", "체크 베레모", "몽골 모자", "베일 모자", "리본 클로슈", "헌팅캡", "중절모", "산타 고깔모자", "논라 모자", "체크 귀마개 모자", "요정 모자", "진저브레드 비니", "보라 토끼 비니", "체크 뉴스보이 캡", "루돌프 뿔 비니", "체인 고양이 비니", "보라 별 베레모", "분홍 퍼 버킷햇", "분홍 야구 모자", "호랑가시 비니", "트리 모자", "야구 헬멧", "흰 머리띠", "하늘 별 야구 모자", "빨강 남색 야구 모자", "닌자 머리띠", "줄무늬 밀짚모자", "빨강 흰 야구 모자"]; // 모자: 헤어 위에 씀 (머리카락 없는 모자)
AV_NAMES.pet = ["펫 없음", "강아지", "삼색 고양이", "토끼", "햄스터", "아기 펭귄", "아기 공룡", "날개 고양이", "아기 드래곤", "천사 별", "달 고양이", "꼬마 로봇", "불새",
  "루돌프", "눈사람", "트리", "진저브레드", "산타 강아지", "북극곰", "천사 종", "스웨터 펭귄", "연두 아기 공룡", "꼬마 로봇 2"]; // pet-0은 그림 없음
AV_NAMES.deco = ["소품 없음", "강아지 족자", "고양이 족자", "사랑해 족자", "응원해 족자", "우리반 족자", "화이팅 족자", "최고야 족자", "고마워 족자", "힘내자 족자", "행복해 족자", "화이팅 네온사인", "사랑해 네온사인", "최고야 네온사인", "우리반 네온사인", "응원해 네온사인", "힘내자 네온사인", "고마워 네온사인", "눈", "벚꽃 날림", "비", "반짝이", "하트", "단풍"]; // 소품 (av/deco.py로 그림, 756×852 = 펫 칸 2배): 1~10 족자·11~17 네온사인(벽, 아바타 왼쪽 위) · 18~23 날씨(칸 전체에 내림). deco-0은 그림 없음
AV_NAMES.bg = ["배경 없음", "교실", "공항", "동물원", "우주", "바닷가", "궁궐", "콘서트", "비행기 안", "운동장", "파리", "피라미드", "노을 피라미드", "밤 도시", "기차 안", "캠핑", "바닷속", "열대어 바다", "놀이공원", "성", "해적선", "벚꽃 거리", "무도회장", "전통 혼례", "유럽 마을", "서울 야경", "눈 내린 한옥", "서재", "장미 정원", "무대", "등불 거리", "레이싱 경기장", "체육관", "야구장", "궁전 홀", "소방서", "과학실", "크리스마스 마을"]; // 배경: 펫 칸(378×426) 전체에 맨 뒤로 (av/bg-N.png 770×868). bg-0은 그림 없음
const AV_PRICE = { // 0이면 무료 (기본으로 입는 것). 2026-12-01 모두 2씩 내림 (가장 싼 것도 1)
  acc: [0, 12, 10, 8, 4, 5, 6, 8, 6, 12, 12, 12, 12, 7, 8, 6, 7, 8, 4, 6, 10, 6, 4, 7, 7, 10, 7, 12, 11, 4, 6, 8, 5, 5, 5, 6, 6, 3, 6, 5, 5, 4, 5, 7, 5, 3, 5, 3, 3, 3, 5, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 5, 8, 5, 6, 5, 5, 5, 4, 4, 4, 4, 4, 3, 3, 7, 6, 6, 6, 6, 5, 5, 5, 4, 5, 6, 5, 7, 5, 5, 4, 5],
  cap: [7, 7, 7, 8, 8, 6, 6, 9, 6, 7, 7, 6, 8, 8, 7, 6, 7, 7, 6, 7, 6, 7, 7, 7, 7, 7, 7, 7, 6, 7, 8, 8, 6, 7, 7, 7, 7, 7],
  deco: [0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
  bg: [0, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13],
  pet: [0, 10, 10, 10, 10, 10, 12, 14, 16, 14, 14, 16, 18, 12, 12, 12, 12, 13, 13, 14, 13, 12, 12],
  hair: [7, 6, 6, 6, 0, 4, 4, 6, 0, 6, 5, 4, 8, 8, 7, 7, 3, 6, 7, 5, 6, 7, 6, 6, 10, 7, 8, 10, 10, 7, 10, 10, 8, 12, 11, 9, 9, 10, 8, 8, 7, 8, 10, 10, 8, 8, 8, 8, 8, 8, 10, 8, 7, 8, 8, 8, 8, 8, 8, 8, 14, 8, 8, 8, 8],
  top: [6, 5, 7, 5, 7, 0, 6, 7, 0, 7, 8, 7, 7, 6, 8, 8, 9, 12, 12, 12, 11, 11, 11, 10, 12, 10, 10, 9, 10, 10, 8, 10, 9, 10, 8, 10, 7, 8, 8, 9, 8, 7, 8, 6, 7, 9, 7, 11, 10, 10, 11, 10, 12, 7, 9, 8, 7, 9, 10, 10, 8, 9, 7, 5, 8, 7, 6, 8, 7, 8, 8, 8, 8, 8, 7, 7, 8, 7, 11, 11, 12, 11, 11, 12, 11, 12, 14, 14, 14, 14, 13, 13, 13, 13, 14, 14, 12, 10, 10, 11, 10, 12, 11, 10, 11, 10, 10, 10, 10, 10, 10, 11, 11, 10, 10, 11, 11, 10, 10, 10, 7, 7, 10, 14, 16, 11, 11, 12, 8, 9, 8, 8, 8, 8],
  shoes: [0, 0, 4, 4, 5, 4, 6, 4, 5, 4, 6, 5, 3, 4, 6, 4, 6, 7, 6, 7, 5, 7, 4, 5, 5, 4, 4, 4, 6, 4, 4, 4, 5, 4, 4, 7, 8, 6, 6, 6, 5, 7, 7, 6, 6, 8, 6, 4, 4, 6, 4, 4, 5, 6, 6, 4, 6, 5, 5, 6, 5, 4, 4, 6],
  eye: Array(50).fill(0),
  mouth: Array(37).fill(0),
  cheek: Array(11).fill(0),
  bottom: [4, 4, 0, 0, 5, 4, 5, 5, 0, 6, 5, 4, 4, 4, 5, 6, 4, 6, 7, 5, 6, 4, 5, 6, 5, 6, 6, 6, 5, 5, 5, 5, 4, 5, 5, 5, 5, 5, 5],
};
const AV_ITEMS = Object.entries(AV_NAMES).flatMap(([slot, names]) => names.map((name, i) => ({ id: `${slot}-${i}`, slot, name, price: AV_PRICE[slot][i], img: `av/${slot}-${i}.png` })));
const AV_REQ = { acc: "acc-0", bg: "bg-0", shoes: "shoes-1", eye: "eye-40", mouth: "mouth-0", cheek: "cheek-1", hair: "hair-8", top: "top-5", bottom: "bottom-8" }; // 기본 옷 (흰 셔츠(선생님이 그린 것)·카키 반바지·민트 운동화). 이 칸들은 벗을 수 없어 늘 입고 있음
const AV_ACC = ["acc"]; // 장신구 칸 (여러 개 같이)
const AV_MULTI = ["acc", "pet", "deco"]; // 여러 개 같이 입는 칸: wear.acc·wear.pet·wear.deco = [id, …] (예전처럼 id 하나여도 됨)
const AV_PETAIR = new Set(["pet-7", "pet-8", "pet-9", "pet-10", "pet-11", "pet-12", "pet-19"]); // 오른쪽 위 허공에 뜬 펫. 나머지는 왼쪽 발치 → 펫은 자리마다 하나씩 (허공 하나 + 발치 하나)
const avPetPos = id => AV_PETAIR.has(id) ? "air" : "ground";
const avDecoN = id => +id.split("-")[1]; // 소품 번호: 1~17 벽(족자·네온), 18~ 날씨
// 장신구 부위: 수염·귀걸이·목걸이·얼굴에 쓴 안경(머리 위 안경은 빼고)·한 손에 하나. 같은 부위엔 하나만 (나머지 장신구는 자기 자리)
const avAccPos = id => { const n = avItem(id)?.name || "", b = AV_BOX[id], cx = b && (b[0] + b[2]) / 2; if (!b) return id;
  if (/수염/.test(n)) return "beard"; if (/귀걸이/.test(n)) return "ear"; if (/초커|목도리|숄|목걸이/.test(n)) return "neck";
  if (/안경|선글라스/.test(n)) return b[1] >= 120 ? "eyes" : id;
  if (avCol(avItem(id)) === "손에 드는 것" && b[1] < 300 && Math.abs(cx - 129) > 22) return cx < 129 ? "handR" : "handL"; // 그림 왼쪽 = 아바타 오른손 (발치에 두는 공·자동차, 몸 가운데 크로스백은 빼고)
  return id; };
const avPos = id => id.startsWith("pet-") ? avPetPos(id) : id.startsWith("deco-") ? (avDecoN(id) >= 18 ? "sky" : "wall") : id.startsWith("acc-") ? avAccPos(id) : id; // 같은 자리엔 하나씩 (펫: 허공·발치, 소품: 벽·날씨, 장신구: 부위)
const AV_FALL = { 18: 9, 19: 10, 20: 1.4, 21: 14, 22: 11, 23: 9 }; // 날씨가 한 번 내려오는 시간(초)
const AV_BACK = new Set(["acc-1", "acc-3", "acc-9", "acc-10", "acc-11", "acc-12"]); // 몸보다 뒤에 그리는 장신구 (날개·꼬리). 나머지는 머리카락보다도 위 (맨 위)
const AV_TABS = [["eye", "눈"], ["mouth", "입"], ["cheek", "볼터치"], ["hair", "헤어"], ["cap", "모자"], ["top", "상의"], ["bottom", "하의"], ["full", "한벌"], ["shoes", "신발"], ["acc", "장신구"], ["pet", "펫"], ["deco", "소품"], ["bg", "배경"]];
const AV_FULL = new Set(["top-125", "top-126", "top-127", "top-124", "top-123", "top-78", "top-79", "top-80", "top-81", "top-82", "top-83", "top-84", "top-85", "top-86", "top-87", "top-88", "top-89", "top-90", "top-91", "top-92", "top-93", "top-94", "top-95", "top-50","top-51","top-52","top-45","top-47","top-48","top-49","top-17","top-18","top-19","top-20","top-21","top-22","top-23","top-24","top-25","top-26","top-27","top-28","top-29","top-30","top-31","top-32", "top-96", "top-97", "top-98", "top-99", "top-100", "top-101", "top-102", "top-103", "top-104", "top-105", "top-106", "top-107", "top-108", "top-109", "top-110", "top-111", "top-112", "top-113", "top-114", "top-115", "top-116", "top-117", "top-118", "top-122"]); // 위아래 한 벌 옷: 입으면 하의를 안 그림. 가게에서는 '한벌' 칸
const AV_V = "?v=123"; // 그림 주소 뒤에 붙는 숫자: 이미 있는 그림을 고쳤을 때만 올림 (올리면 모든 학생이 그림 700여 장을 다시 받아서 느려짐. 새 그림만 더할 땐 그대로)
const avVer = s => /\/mouth-\d+\.png$/.test(s) ? "?v=m2" : AV_V; // 입 그림만 새로 받음 (2026-12: 원래 입을 더 쨍하게). 다른 그림은 저장해 둔 그대로
const AV_CODE = "125"; // 물건 목록·코드가 바뀌면 올림 → 켜 둔 보드·학생 화면에 '새로고침' 알림
const AV_HAT = new Set(["hair-60", "hair-12", "hair-13", "hair-24", "hair-29", "hair-25", "hair-26", "hair-27", "hair-28", "hair-30", "hair-31", "hair-32", "hair-33", "hair-34", "hair-35", "hair-36", "hair-37", "hair-38", "hair-39", "hair-40", "hair-41", "hair-42", "hair-43", "hair-44", "hair-45", "hair-46", "hair-47", "hair-48", "hair-49", "hair-50", "hair-51", "hair-52", "hair-53", "hair-54", "hair-55", "hair-56", "hair-57", "hair-58", "hair-59", "hair-61", "hair-62", "hair-63", "hair-64"]); // 36~: 머리카락이 같이 그려진 새 그림 (머리색 안 칠함) // 모자·헬멧 (헤어 칸): 머리색을 안 칠함, 귀도 안 올림
const AV_HATBACK = new Set(["hair-32"]); // 뒷자락(av/hair-N-b.png)이 있어 몸 뒤에 까는 모자 (복건)
const AV_CAPMASK = new Set(AV_NAMES.cap.map((_, i) => `cap-${i}`).filter(id => !["cap-0", "cap-13", "cap-32", "cap-35"].includes(id))); // 머리띠(32·35)도 빼서 위로 머리카락이 보이게 // 쓰면 챙 위로 머리카락이 안 보이게 가리는 모자 (av/cap-N-m.png). 베일 모자처럼 작게 얹는 건 빼고
const AV_NOARM = new Set(["top-124"]); // 입으면 몸 그림의 팔을 가림 (소매 속에 손을 넣은 활옷: 팔이 옷 밖으로 안 나오게, av/base-noarm-m.png)
const AV_HIDE = new Set(["eye-19", "eye-22", "eye-24", "eye-25", "eye-27", "eye-33", "shoes-0", "acc-0", "pet-0", "bg-0", "deco-0", "top-4", "top-7", "cap-0", "cap-4", "acc-76", "pet-21"]); // 가게에 안 보이는 것 (연두 아기 공룡·옛 터번 모자: 뺌, 맨발: 그림 없음, 장신구 없음: 왼쪽 입은 것 목록에서 뺌, 고양이 후드티·검정 프릴 블라우스: 뺌. 이미 산 학생은 그대로 입음)
const avInTab = (it, k) => !AV_HIDE.has(it.id) && (k === "acc" ? AV_ACC.includes(it.slot) : k === "full" ? AV_FULL.has(it.id) : k === "top" ? it.slot === "top" && !AV_FULL.has(it.id) : it.slot === k); // 가게 칸에 보일 물건
// 가게 묶음(컬렉션): 칸 안에서 묶음별로 모아 보여 주고, 위 단추로 그 묶음으로 바로 감. 목록에 없는 머리·옷·모자는 "일상복", 펫은 "동물"
const avR = (slot, ...ns) => ns.flatMap(n => { const [a, b = a] = String(n).split("-").map(Number); return Array.from({ length: b - a + 1 }, (_, i) => `${slot}-${a + i}`); });
const AV_COLOF = Object.fromEntries(Object.entries({
  한복: [...avR("hair", 25, 26, "30-32", "34-40", 51, 52, 60), ...avR("top", "78-85", "94-97", 106, "123-124")],
  세계: [...avR("hair", 33, 50, 53), ...avR("top", "107-122"), ...avR("cap", "2-10", 12, 18)],
  아이돌: [...avR("hair", "44-49"), ...avR("top", "98-105"), ...avR("cap", 1)],
  "직업·운동": [...avR("top", 15, "25-29", "31-32", "34-42", "44-46", "48-52", "128-133"), ...avR("cap", 31)],
  헬멧: avR("hair", 13, "54-56", 59),
  "학교·일상": avR("bg", 1, 7, 9, 13, 18, 27, 29, 31, 32, 33, 35, 36), 여행: avR("bg", 2, 8, 10, 11, 12, 14, 21, 24, 25, 30), 자연: avR("bg", 3, 4, 5, 15, 16, 17), 한국: avR("bg", 6, 23, 26),
  판타지: [...avR("hair", 24, 27, 28, 29, 41, 42, 43), ...avR("bg", 19, 20, 22, 28, 34), ...avR("top", 33, 47, 58, 59, "86-93"), ...avR("pet", "7-12", 22)],
  크리스마스: [...avR("hair", 12, 57, 58), ...avR("bg", 37), ...avR("top", "17-24"), ...avR("cap", 17, "19-21", 24, 29, 30), ...avR("pet", "13-21")],
}).flatMap(([c, ids]) => ids.map(id => [id, c])));
const AV_COLS = ["맑은 눈", "반짝 큰 눈", "초롱 눈", "도트 눈", "짧은 머리", "긴 머리", "일상복", "동물", "운동화", "구두·부츠", "슬리퍼·샌들", "치마", "반바지", "긴바지", "수염", "안경", "머리 장식", "귀걸이·목걸이", "얼굴 장식", "날개·망토", "손에 드는 것", "한복", "세계", "아이돌", "직업·운동", "헬멧", "족자", "네온사인", "날씨", "학교·일상", "여행", "자연", "한국", "판타지", "크리스마스"]; // 보여 주는 순서
const avCol = it => { const n = it.name; // 장신구·하의·신발은 이름으로 종류를 나눔
  if (it.slot === "eye") { const k = +it.id.split("-")[1]; return k >= 40 ? "맑은 눈" : k >= 16 && k <= 21 || k === 23 ? "초롱 눈" : k >= 22 && k <= 37 ? "반짝 큰 눈" : "도트 눈"; } // 눈: 표정보다 그림체로
  if (it.slot === "deco") return avDecoN(it.id) >= 18 ? "날씨" : avDecoN(it.id) >= 11 ? "네온사인" : "족자";
  if (it.slot === "acc") return /수염/.test(n) ? "수염" : /안경|선글라스/.test(n) ? "안경" : AV_BACK.has(it.id) || /망토/.test(n) ? "날개·망토" : /귀$|머리띠|왕관|티아라|헤드폰|헤드셋|머리 장식/.test(n) ? "머리 장식" : /귀걸이|초커|목도리|숄/.test(n) ? "귀걸이·목걸이" : /스티커|반짝이|반창고|코$|가면/.test(n) ? "얼굴 장식" : "손에 드는 것";
  if (it.slot === "bottom") return /치마/.test(n) ? "치마" : [2, 3, 8, 12, 13, 21, 22, 33, 34, 35, 36, 37, 38].includes(+it.id.split("-")[1]) ? "반바지" : "긴바지"; // 그림 길이로 (이름이 반바지여도 종아리까지 오면 긴바지)
  if (it.slot === "shoes") return /꽃신|목화|고무신|짚|흑혜|미투리|나막신/.test(n) ? "한복" : /산타/.test(n) ? "크리스마스" : /슬리퍼|샌들|실내화|장화/.test(n) ? "슬리퍼·샌들" : /구두|부츠|로퍼|워커|메리제인/.test(n) ? "구두·부츠" : "운동화";
  return AV_COLOF[it.id] || (it.slot === "pet" ? "동물" : it.slot === "hair" ? ([5, 6, 8, 9, 10, 11, 16, 19, 20, 21, 22, 23, 61, 64].includes(+it.id.split("-")[1]) ? "짧은 머리" : "긴 머리") : "일상복"); // 머리: 짧은 머리(보통 남자 머리) / 긴 머리(보통 여자 머리)
};
// 묶음 단추 줄(bar)과 묶음 제목(heads): 누르면 그 묶음으로 가고, 내려 보는 동안 지금 보이는 묶음 단추에 표시 (sc: 스크롤되는 것, window도 됨)
let avSpyOff = null;
function avSpy(sc, bar, heads) {
  avSpyOff?.(); avSpyOff = null;
  if (!bar || !heads.length) return;
  let hold = 0; const mark = k => [...bar.children].forEach((b, i) => b.classList.toggle("on", i === k));
  const f = () => { if (Date.now() < hold) return; const lim = bar.getBoundingClientRect().bottom + 12; let k = 0; heads.forEach((h, i) => { if (h.getBoundingClientRect().top <= lim) k = i; }); mark(k); };
  [...bar.children].forEach((b, i) => b.onclick = () => { hold = Date.now() + 900; mark(i); heads[i].scrollIntoView({ behavior: "smooth", block: "start" }); }); // 끝 쪽 짧은 묶음은 맨 위까지 못 올라가도 누른 단추에 표시
  sc.addEventListener("scroll", f, { passive: true }); avSpyOff = () => sc.removeEventListener("scroll", f); f();
}
// 내 아이템함: 산 물건(own)을 칸별로. sel = 칸 이름(빈 값이면 전체). 전체는 칸 이름으로 묶고, 한 칸만 볼 때는 가게처럼 묶음(한복·세계…)으로 → [[제목, 물건들]]
const avTabOf = it => it.slot === "top" && AV_FULL.has(it.id) ? "full" : it.slot;
// 칸을 옮긴 물건: 예전 것을 산 사람은 새 자리의 것도 가진 것으로 (예전 것은 가게에서 숨김)
const AV_MOVED = { "eye-19": "eye-49", "eye-24": "eye-49", "eye-22": "eye-45", "eye-25": "eye-43", "eye-27": "eye-42", "eye-33": "eye-48", "acc-76": "top-122", "cap-0": "hair-52", "cap-4": "hair-53" }; // 켄테 숄→켄테 천 옷(한벌), 곰 귀 검정 모자→익선관(헤어), 터번(모자)→터번(헤어)
const avOwned = own => { const o = [...(own || [])]; for (const [a, b] of Object.entries(AV_MOVED)) if (o.includes(a) && !o.includes(b)) o.push(b); return o; };
const avMine = (own, sel) => { const l = AV_ITEMS.filter(it => (own || []).includes(it.id) && (!sel || avTabOf(it) === sel)); return sel ? avGroups(l) : AV_TABS.map(([k, t]) => [t, l.filter(it => avTabOf(it) === k)]).filter(g => g[1].length); };
const avMineTabs = own => AV_TABS.filter(([k]) => (own || []).some(id => avItem(id) && avTabOf(avItem(id)) === k)); // 산 물건이 있는 칸만
const avGroups = items => { const m = new Map(); items.forEach(it => { const c = ["mouth", "cheek"].includes(it.slot) ? "" : avCol(it); if (!m.has(c)) m.set(c, []); m.get(c).push(it); }); return [...m].sort((a, b) => AV_COLS.indexOf(a[0]) - AV_COLS.indexOf(b[0])); }; // [[묶음 이름, 물건들]] (값 순서 그대로)
// 단위에 맞춘 글: "3 으쓱이 모자라요", "3으쓱으로 바꾸기" (이/가, 으로/로)
const avBat = w => { const c = w.charCodeAt(w.length - 1) - 0xac00; return c >= 0 && c < 11172 ? c % 28 : 0; }; // 받침 (0 없음, 8 ㄹ)
const avShort = (n, unit) => `${n} ${unit}${avBat(unit) ? "이" : "가"} 모자라요`;
const avPay = (n, unit) => `${n}${unit}${[0, 8].includes(avBat(unit)) ? "로" : "으로"} 바꾸기`;
const avItem = id => AV_ITEMS.find(x => x.id === id);
// 입은 것 중 지금 있는 물건만 (예전 픽셀 그림 물건 id는 버리고 기본으로). 장신구는 늘 목록으로
const avList = (w, sl) => [...new Set([].concat(w?.[sl] ?? []))].filter(id => id !== `${sl}-0` && avItem(id)?.slot === sl);
const avAccs = w => avList(w, "acc");
const avClean = (wear = {}) => { const o = Object.fromEntries(Object.entries(wear).filter(([sl, id]) => !AV_MULTI.includes(sl) && avItem(id)?.slot === sl)); AV_MULTI.forEach(sl => { const l = avList(wear, sl); if (l.length) o[sl] = l; }); return o; };
const avWear = (wear = {}) => ({ ...AV_REQ, acc: [], pet: [], deco: [], ...avClean(wear) });
const avIds = w => Object.values(w).flat(); // 입은 물건 id 모두 (장신구 목록은 펼침)
const avHas = (w, it) => AV_MULTI.includes(it.slot) ? avList(w, it.slot).includes(it.id) : (w[it.slot] || AV_REQ[it.slot]) === it.id;
// 원래대로: 입은 것 다 벗고 기본 옷만 (얼굴(눈·입·볼)은 그대로, 머리는 기본 머리 hair0 = 명단 성별에 따른 머리)
const avBare = (w, hair0) => ({ eye: w.eye, mouth: w.mouth, cheek: w.cheek, hair: hair0 || AV_REQ.hair });
const avSame = (a, b) => JSON.stringify(avWear(a)) === JSON.stringify(avWear(b));
// 입은 것 하나 벗기: 장신구·모자·펫·배경은 빼고, 머리·옷·신발은 기본으로
const avOff = (w, it, hair0) => AV_MULTI.includes(it.slot) ? avPut(w, it, false) : it.slot === "hair" ? { ...w, hair: hair0 || AV_REQ.hair } : (({ [it.slot]: _, ...r }) => r)(w);
const avPut = (w, it, on = true) => AV_MULTI.includes(it.slot) ? { ...w, [it.slot]: [...avList(w, it.slot).filter(id => id !== it.id && !(on && avPos(id) === avPos(it.id))), ...(on ? [it.id] : [])] } : { ...w, [it.slot]: it.id }; // 장신구·펫은 더하기·빼기 (같은 자리·부위에 있던 것과 바꿈), 나머지는 바꿔 입기
const avMulti = it => AV_MULTI.includes(it.slot);
// 입고 있는 것 목록 (왼쪽에 작은 그림으로): 머리·모자·상의·하의(한 벌이면 빼고)·신발·장신구들·펫
const avWorn = wear => { const w = avWear(wear); return [w.hair, w.cap, w.top, AV_FULL.has(w.top) ? null : w.bottom, w.shoes === "shoes-0" ? null : w.shoes, ...w.acc, ...w.pet, ...w.deco, w.bg === "bg-0" ? null : w.bg].map(avItem).filter(Boolean); };
// 작은 그림: 물건이 있는 자리만 잘라 크게. 장신구·펫은 그림마다 자리(AV_BOX), 나머지는 칸마다 (아바타 칸 258×386 기준, 펫은 펫 칸 378×426)
const AV_BOX = {"acc-86":[43,249,90,297],"acc-87":[34,331,104,386],"acc-88":[157,235,215,304],"acc-89":[170,197,226,299],"acc-90":[41,324,105,386],"acc-91":[149,244,227,312],"acc-1":[17,187,236,307],"acc-2":[51,208,212,287],"acc-3":[132,203,233,292],"acc-4":[171,239,209,297],"acc-5":[29,200,82,256],"acc-6":[44,278,87,326],"acc-7":[167,214,243,296],"acc-8":[38,254,90,296],"acc-9":[15,179,245,304],"acc-10":[33,172,226,315],"acc-11":[17,166,239,286],"acc-12":[10,147,247,284],"acc-13":[101,213,167,283],"acc-14":[43,321,95,385],"acc-15":[42,329,86,384],"acc-16":[100,213,178,303],"acc-17":[101,212,150,290],"acc-18":[37,333,87,384],"acc-19":[8,341,85,386],"acc-20":[9,182,95,293],"acc-21":[173,255,233,316],"acc-22":[39,248,90,301],"acc-23":[24,219,91,298],"acc-24":[113,208,147,232],"acc-25":[87,259,211,382],"acc-26":[21,225,101,288],"acc-27":[62,4,199,92],"acc-28":[78,8,185,83],"pet-1":[64,330,145,426],"pet-2":[65,332,137,426],"pet-3":[56,334,152,426],"pet-4":[68,330,140,426],"pet-5":[67,332,141,424],"pet-6":[68,330,140,426],"pet-7":[283,13,373,101],"pet-8":[284,12,371,100],"pet-9":[283,16,373,96],"pet-10":[286,12,371,100],"pet-11":[286,11,367,101],"pet-12":[286,11,371,101],"pet-13":[66,331,142,424],"pet-14":[73,330,136,426],"pet-15":[71,330,137,426],"pet-16":[65,330,143,426],"pet-17":[62,330,147,426],"pet-18":[65,330,143,426],"pet-19":[284,14,372,99],"pet-20":[67,332,142,426],"pet-21":[96,356,154,422],"pet-22":[101,351,149,422],"acc-29":[99,180,157,227],"acc-30":[40,275,95,344],"acc-31":[54,247,80,386],"acc-32":[53,135,205,195],"acc-33":[52,153,204,189],"acc-34":[54,144,203,205],"acc-35":[8,45,253,204],"acc-36":[4,58,253,209],"acc-37":[49,167,208,190],"acc-38":[18,57,239,211],"acc-39":[97,205,168,280],"acc-40":[58,148,196,197],"acc-41":[56,234,93,296],"acc-42":[43,246,90,304],"acc-43":[87,28,168,89],"acc-44":[51,46,207,143],"acc-45":[118,167,138,188],"acc-46":[80,23,176,104],"acc-47":[88,187,168,201],"acc-48":[89,189,171,205],"acc-49":[94,190,162,206],"acc-50":[62,137,196,195],"acc-51":[68,147,189,198],"acc-52":[63,145,195,198],"acc-53":[52,185,205,217],"acc-54":[52,187,205,213],"acc-55":[56,185,200,211],"acc-56":[58,187,200,200],"acc-57":[116,174,141,186],"acc-58":[92,190,168,204],"acc-59":[81,140,192,212],"acc-60":[88,190,172,207],"acc-61":[105,210,155,267],"acc-62":[79,16,177,96],"acc-63":[59,44,195,110],"acc-64":[34,57,224,247],"acc-65":[40,237,89,294],"acc-66":[34,230,87,290],"acc-67":[34,226,86,289],"acc-68":[178,210,257,303],"acc-69":[100,182,155,224],"acc-70":[102,188,156,258],"acc-71":[102,184,154,231],"acc-72":[97,176,159,234],"acc-73":[100,174,157,195],"acc-74":[98,179,162,198],"acc-75":[51,31,208,221],"acc-76":[85,209,188,348],"acc-77":[142,51,209,114],"acc-78":[41,252,89,300],"acc-79":[41,282,101,337],"acc-80":[47,260,92,306],"acc-81":[61,146,198,200],"acc-82":[30,306,95,386],"acc-83":[160,226,210,304],"acc-84":[30,317,94,384],"acc-85":[19,303,91,386]};
const AV_SLOTBOX = { hair: [14, -30, 244, 230], cap: [10, -34, 248, 200], top: [36, 168, 222, 338], bottom: [56, 248, 202, 386], shoes: [58, 318, 200, 400], eye: [50, 120, 208, 200], mouth: [90, 170, 168, 230] };
function avThumb(it, T = 44) {
  const [x0, y0, x1, y1] = AV_BOX[it.id] || AV_SLOTBOX[it.slot] || [0, -34, 258, 386], k = T / (Math.max(x1 - x0, y1 - y0) + 10);
  const l = T / 2 - (x0 + x1) / 2 * k, t = T / 2 - (y0 + y1) / 2 * k, src = it.img + avVer(it.img);
  if (it.slot === "deco" && avDecoN(it.id) < 18) { const k = T / 250; return `<span class="avthumb" style="width:${T}px;height:${T}px"><img src="${src}" alt="" draggable="false" style="left:${T / 2 - 39 * k}px;top:${4 - 4 * k}px;width:${378 * k}px"></span>`; } // 족자·네온: 왼쪽 위만 크게
  if (it.slot === "bg" || it.slot === "deco") return `<span class="avthumb" style="width:${T}px;height:${T}px"><img src="${src}" alt="" draggable="false" style="left:0;top:0;width:100%;height:100%;object-fit:cover"></span>`; // 배경: 칸에 꽉 채워
  return `<span class="avthumb" style="width:${T}px;height:${T}px">` + (it.slot === "pet" ? `<img src="${src}" alt="" draggable="false" style="left:${l}px;top:${t}px;width:${378 * k}px">`
    : `<span class="avb" style="left:${l}px;top:${t}px;width:${258 * k}px;height:${386 * k}px"><img src="${src}" alt="" draggable="false"${it.slot === "shoes" ? ' class="low"' : ""}></span>`) + "</span>";
}
// av = { skin, hc(머리색 번호), cc(볼색 번호) }, wear = { pet, cheek, eye, mouth, hair, top, bottom } → 겹친 그림 (div 하나)
// 처음 그릴 때 모든 그림을 미리 받아 풀어 둠: 색·옷을 바꿀 때 새 <img>가 잠깐 비었다가 뜨지 않게 (Image를 잡아 둬야 풀린 채로 남음)
let avPre = null;
const avPreload = () => avPre ||= [...AV_SKIN.map((_, i) => `av/base-${i}.png`), ...AV_ITEMS.filter(it => it.id !== "pet-0" && it.id !== "shoes-0" && it.id !== "acc-0" && it.id !== "deco-0" && it.slot !== "bg").map(it => it.img), ...AV_ITEMS.filter(it => it.slot === "hair" && !AV_HAT.has(it.id)).map(it => it.img.replace(".png", "-g.png")), ...AV_FRECK.map(i => `av/cheek-${i}-f.png`), ...[...AV_LID].map(id => `av/${id}-l.png`), ...[...AV_IRIS].map(id => `av/${id}-i.png`), ...AV_SKIN.map((_, i) => `av/ear-${i}.png`), ...[...AV_HATBACK].map(id => `av/${id}-b.png`), ...[...AV_CAPMASK].map(id => `av/${id}-m.png`)]
  .map(s => { const im = new Image(); im.src = s + avVer(s); im.decode?.().catch(() => {}); return im; });
// 소품 움직임 (네온 반짝임·날씨 내림): 처음 그릴 때 한 번 <style>을 붙임. 컴퓨터가 '움직임 줄이기'면 네온은 안 깜빡이고 날씨는 3배 느리게
let avCssOn = false;
function avCss() {
  if (avCssOn || typeof document === "undefined") return; avCssOn = true;
  const st = document.createElement("style"); st.textContent = `.avp img.avneon{animation:avneon 3.2s infinite}@keyframes avneon{0%,100%{filter:brightness(1)}45%{filter:brightness(1.18)}48%{filter:brightness(.7)}50%{filter:brightness(1.15)}53%{filter:brightness(.8)}56%{filter:brightness(1.1)}}
.avp .avw{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}.avp .avw b{position:absolute;left:0;top:-100%;width:100%;height:200%;background-size:100% 50%;background-repeat:repeat-y;animation:avfall var(--d) linear infinite}@keyframes avfall{to{transform:translateY(50%)}}
.avp.avwait .avb{visibility:hidden;animation:avshow 0s 1.5s forwards}@keyframes avshow{to{visibility:visible}}
@media (prefers-reduced-motion:reduce){.avp img.avneon{animation:none}.avp .avw b{animation-duration:calc(var(--d) * 3)}}`;
  document.head.append(st);
}
// 옛 버전 감지: 화면을 오래 켜 둔 사이 새 버전(AV_V)이 올라오면 한 번 알림 (옛 코드는 새 물건을 몰라서 저장하면 지워 버림)
function avStaleWatch(onStale) {
  let done = false;
  let last = 0;
  const check = async () => {
    if (done || document.hidden || Date.now() - last < 4 * 60 * 1000) return; last = Date.now(); // 창을 오갈 때마다 받지 않게 (4분에 한 번까지)
    try { const t = await (await fetch("avatar.js?t=" + Date.now(), { cache: "no-store" })).text(), v = t.match(/AV_CODE = "([^"]+)"/)?.[1]; if (v && v !== AV_CODE) { done = true; onStale(); } } catch (e) {}
  };
  setInterval(check, 5 * 60 * 1000); document.addEventListener("visibilitychange", check); setTimeout(check, 20 * 1000);
}
const avStaleBar = (msg = "새 버전이 나왔어요. 새로고침해 주세요.") => { // 화면 위 알림 줄 + 새로고침 단추
  if (document.getElementById("avstale")) return;
  const b = document.createElement("div"); b.id = "avstale"; b.style.cssText = "position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99999;background:#2b1d14;color:#fff;padding:10px 14px;border-radius:12px;font:15px sans-serif;display:flex;gap:10px;align-items:center;box-shadow:0 4px 16px rgba(0,0,0,.25)";
  b.append(msg); const r = document.createElement("button"); r.textContent = "새로고침"; r.style.cssText = "border:0;border-radius:8px;padding:5px 12px;font:inherit;font-weight:700;background:#ffd43b;color:#2b1d14;cursor:pointer"; r.onclick = () => location.reload(); b.append(r); document.body.append(b);
};
// 처음 그릴 때 몸(속옷)만 먼저 보이지 않게: 아바타 칸 그림이 다 오면 한꺼번에 보임 (안 와도 1.5초 뒤엔 보임 = CSS)
const avSeen = new Set(); // 한 번 받은 그림: 다시 그릴 때는 기다리지 않음 (다시 그릴 때마다 깜빡이지 않게)
function avLoaded(im) { avSeen.add(im.getAttribute("src")); const p = im.closest(".avp"); if (p && [...p.querySelectorAll(".avb img")].every(x => x.complete)) p.classList.remove("avwait"); }
function avPic(av, wear = {}) { // 그림을 한꺼번에 미리 받지 않음(avPreload 안 씀): 반 전체가 같은 학교 IP라 수백 장씩 받으면 GitHub Pages가 막음(Rate limit exceeded)
  const w = avWear(wear), skin = AV_SKIN[av?.skin] ? av.skin : 0, hc = AV_HAIR[av?.hc] && av.hc, cc = AV_CHEEK[av?.cc] ? av.cc : 0, ec = AV_EYEC[av?.ec] ? av.ec : 0;
  const img = s => `<img src="${s}${avVer(s)}" alt="" draggable="false" onload="avLoaded(this)" onerror="avLoaded(this)">`, hair = avItem(w.hair).img;
  const hairL0 = !hc || AV_HAT.has(w.hair) ? img(hair) : (g => img(g) + `<i style="background:${AV_HAIR[hc][0]};-webkit-mask-image:url(${g}${AV_V});mask-image:url(${g}${AV_V})"></i>`)(hair.replace(".png", "-g.png"));
  // 모자를 쓰면 챙 위로 튀어나온 머리카락은 가림 (가리개 그림은 258×420, 아래끝 맞춤)
  const hm = AV_CAPMASK.has(w.cap) && `url(av/${w.cap}-m.png${AV_V}) 0 0/100% 100% no-repeat`;
  const hairL = hm ? `<b style="position:absolute;left:0;bottom:0;width:100%;height:108.81%;-webkit-mask:${hm};mask:${hm}">${hairL0.replace("<i style=\"", "<i style=\"height:100%;")}</b>` : hairL0;
  const ck = avItem(w.cheek).img, cn = +w.cheek.split("-")[1];
  const cheekL = !cn ? "" : `<i style="background:${AV_CHEEK[cc][0]};-webkit-mask-image:url(${ck}${AV_V});mask-image:url(${ck}${AV_V})"></i>` + (AV_FRECK.includes(cn) ? img(ck.replace(".png", "-f.png")) : "");
  // .avp = 펫 칸(378×426), 그 안의 .avb = 아바타 칸(258×386을 98% 크기로, 발밑 14·위 34 여백). 신발 그림은 258×400(아래 14가 발밑 여백까지 내려감, class="low"). 펫 그림은 펫 칸 크기. 아바타 칸 그림은 아래끝에 맞춰 놓아 키 큰 그림(420)은 위 여백으로 올라감
  const accs = w.acc.map(id => avItem(id).img), back = w.acc.filter(id => AV_BACK.has(id)).map(id => avItem(id).img), front = accs.filter(s => !back.includes(s));
  const wall = w.deco.filter(id => avPos(id) === "wall").map(id => avDecoN(id) >= 11 ? img(avItem(id).img).replace("<img", '<img class="avneon"') : img(avItem(id).img)).join(""); // 족자·네온: 배경 위, 아바타 뒤
  const sky = w.deco.filter(id => avPos(id) === "sky").map(id => `<b class="avw" style="--d:${AV_FALL[avDecoN(id)] || 9}s"><b style="background-image:url(${avItem(id).img}${AV_V})"></b></b>`).join(""); // 날씨: 맨 앞에서 내림
  avCss();
  const html = `<div class="avp avwait" aria-hidden="true">${w.bg !== "bg-0" ? img(avItem(w.bg).img) : ""}${wall}<div class="avb">${back.map(img).join("")}${[w.hair, w.cap].filter(id => AV_HATBACK.has(id)).map(id => img(`av/${id}-b.png`)).join("")}${img(`av/base-${skin}.png`).replace("<img", `<img style="${w.shoes !== "shoes-0" ? "clip-path:inset(0 0 2.6% 0);" : ""}${AV_NOARM.has(w.top) ? `-webkit-mask:url(av/base-noarm-m.png${AV_V}) 0 0/100% 100%;mask:url(av/base-noarm-m.png${AV_V}) 0 0/100% 100%` : ""}"`)}${cheekL}${w.shoes !== "shoes-0" ? img(avItem(w.shoes).img).replace("<img", '<img class="low"') : ""}${img(avItem(w.eye).img)}${ec && AV_IRIS.has(w.eye) ? img(`av/${w.eye}-i.png`) + `<i style="background:${AV_EYEC[ec][0]};-webkit-mask-image:url(av/${w.eye}-i.png${AV_V});mask-image:url(av/${w.eye}-i.png${AV_V})"></i>` : ""}${[...(AV_LID.has(w.eye) ? [`av/${w.eye}-l.png`] : []), avItem(w.mouth).img].map(s => img(s).replace("<img", `<img style="${AV_MOUTHF[skin]}"`).repeat(skin === 4 ? 2 : 1)).join("")}${[!AV_FULL.has(w.top) && avItem(w.bottom).img, avItem(w.top).img].filter(Boolean).map(img).join("")}${hairL}${AV_EAR.has(+w.hair.split("-")[1]) ? img(`av/ear-${skin}.png`) : ""}${w.cap ? img(avItem(w.cap).img) : ""}${front.map(img).join("")}</div>${w.pet.map(id => img(avItem(id).img)).join("")}${sky}</div>`;
  return [...html.matchAll(/<img src="([^"]+)"/g)].every(m => avSeen.has(m[1])) ? html.replace("avp avwait", "avp") : html;
}
