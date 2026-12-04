/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "gnu",
 "short": [
  "경상국립대",
  "GNU"
 ],
 "full": [
  "경상국립대학교",
  "Gyeongsang National University"
 ],
 "campus": [
  "가좌캠퍼스",
  "Gajwa campus"
 ],
 "start": [
  395,
  269
 ],
 "yaw": -1.955,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "가좌동 산책러",
   "Gajwa-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "느티나무 그늘 단골",
   "Zelkova Shade Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "공룡 발자국 탐정",
   "Dinosaur Track Detective"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "진주성 원정대",
   "Jinju Fortress Squad"
  ],
  [
   30,
   "경상국립대 전설",
   "GNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "rx": "^중앙도서관$",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "eng",
   "t": [
    "공과대학 40X호관 네 곳",
    "Four engineering halls (40X)"
   ],
   "rx": "^공과대학 40[0-9]호관$",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "agri",
   "t": [
    "농업생명과학대학 건물 세 곳",
    "Three agriculture and life science buildings"
   ],
   "rx": "^농생[0-9]호관$|농업생명과학",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "hum",
   "t": [
    "인문 1호관, 2호관, 사회과학대학, 법과대학",
    "Humanities 1 and 2, Social Science and Law"
   ],
   "rx": "^인문[12]호관$|^사회과학대학$|^법과대학$",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "dorm",
   "t": [
    "기숙사 네 곳 둘러보기",
    "Tour four dorms"
   ],
   "kind": "dorm",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "office",
   "t": [
    "본부와 행정 건물 2곳",
    "2 admin buildings"
   ],
   "kind": "admin",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "meals",
   "t": [
    "밥 먹는 곳 3곳 찾기",
    "Find 3 places to eat"
   ],
   "kind": "food",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 3곳",
    "3 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "qarts",
   "t": [
    "예술, 체육 건물 3곳",
    "3 arts and sports buildings"
   ],
   "rx": "예술|음악|미술|디자인|체육관",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#0a3d91");
document.documentElement.style.setProperty("--c2", "#1b7fd1");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#0a3d91",
  "accent": "#5fd3c4"
 },
 "mascot": {
  "kind": "dino",
  "body": "#1fa39a",
  "accent": "#0a3d91",
  "name": [
   "지누",
   "Jinu"
  ],
  "about": [
   "경상국립대 마스코트 지누는 진주에서 발자국이 나온 작은 공룡 마이크로랩터예요. 머리 위엔 아기 공룡 누누를 얹고 다녀요.",
   "Jinu, GNU's mascot, is a little Microraptor whose tracks were found in Jinju, carrying baby dinosaur Nunu on its head."
  ],
  "source": "https://www.gnu.ac.kr/main/cm/cntnts/cntntsView.do?mi=13278&cntntsId=6225",
  "emoji": "🦖"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [440, 233], "name": ["경상국립대학교 정문", "GNU Main Gate"], "plate": ["경상국립대학교", "GYEONGSANG NATIONAL UNIVERSITY"], "about": ["뾰족한 아치 세 개로 된 정문이에요. 가운데 큰 아치가 찻길을 넘고 양쪽 작은 아치는 보도 위에 있어요. 위로 갈수록 가늘어지는 연한 분홍빛 돌이에요.", "Three pointed arches form the gate. The big middle one spans the road and two smaller ones cover the sidewalks, all in pale pinkish stone that tapers toward the top."], "w": 26, "parts": [{"t": "lancet", "s": [15, 18, 1.6, 1.5], "p": [0, 0, 0], "c": "#d9c2b0"}, {"t": "lancet", "s": [7, 10, 1.1, 1.3], "p": [11.6, 0, 0], "c": "#d9c2b0", "m": 1}, {"t": "box", "s": [2.2, 0.6, 2], "p": [7.4, 0.3, 0], "c": "#c4ac99", "m": 1}, {"t": "box", "s": [1.6, 0.5, 1.8], "p": [15.2, 0.25, 0], "c": "#c4ac99", "m": 1}, {"t": "box", "s": [0.08, 0.04, 1.52], "p": [0, 4, 0], "c": "#b9a291", "rep": [6, 0, 2.2, 0]}, {"t": "plate", "s": [5, 0.85], "p": [0, 12.2, 0.77], "bg": "#d9c2b0", "fg": "#2a2f3a"}]},
 {"id": "mascot", "kind": "animal", "at": [230, 110]}
];

/* shuttle-route: 교내 셔틀 노선(실제 교내 순환버스가 없어 게임에서 고른 정류장). shuttle 고리는 campus.json 차길 마디를 이은 것(school-routes.js가 CampusTraffic[loop]로 읽는다) */
window.CampusTraffic = Object.assign(window.CampusTraffic || {}, { shuttle: [[442.2,230.3],[314.8,207.6],[276.7,177.2],[267.9,162.7],[255.5,156.3],[264,112.3],[273,61.2],[257.1,58.3],[236.4,54.5],[197.1,47.3],[177,43.7],[167,94.3],[154,91.9],[145.9,135.3],[-17.1,105.1],[-156.1,79.2],[-150.1,49],[-137.1,51.3],[-131.9,23.3],[-131,17.9],[-122.1,-30.1],[-20.8,-94.2],[61.2,-126.6],[64.4,-127.1],[89.2,-123.7],[95.7,-156.9],[101.2,-186.4],[106,-213.8],[107.2,-220.6],[108.4,-227.4],[120.5,-290.8],[108.4,-227.4],[107.2,-220.6],[106,-213.8],[101.2,-186.4],[124.4,-185.9],[119,-151.7],[154.5,-141.1],[153.3,-134],[149.3,-111.9],[150.3,-111.7],[189,-104.1],[178.9,-48],[216.1,-41.2],[290.5,-27.9],[292.8,-41.2],[365.7,-27.9],[292.8,-41.2],[290.5,-27.9],[282.6,62.7],[273.4,111.8],[267.9,162.7],[276.7,177.2],[268.7,221.2],[314.8,207.6],[442.2,230.3]] });
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "shuttle", stops: [
  ["gate", "정문", "Main Gate", null, [395, 269], 3.5],
  ["hq", "대학본부", "Administration Building", "대학본부", null, 3.5],
  ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
  ["union", "학생회관", "Student Union", "학생회관", null, 3.5],
  ["dorm", "기숙사", "Dormitories", "제1기숙사", null, 3.5],
  ["museum", "박물관", "University Museum", "경상국립대학교박물관", null, 3.5]
] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["진주식 비빔밥", "Jinju-style bibimbap", "🥗", 1.15, 170], ["진주냉면", "Jinju cold noodles", "🍜", 1.18, 100]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 학교 캠퍼스맵과 위키미디어 공용 가좌캠퍼스 사진 목록, 2023년 중앙도서관 리모델링 기사. 80년대 이전한 캠퍼스라 옅은 콘크리트와 벽돌 강의동이 많고, 컨벤션센터와 산학협력관 같은 새 건물은 유리로 둠(재질 서술 자료는 적음) 로드뷰(2026-12-04): 공학2호관은 짙은 회갈색 벽돌 5층, 창마다 콘크리트 창턱.
window.SCHOOL.facades = { mix: {brick:.55, ribbon:.25, stone:.1, glass:.1}, names: [["대학본부", "stone"], ["중앙도서관", "glass"], ["컨벤션센터|항공우주산학협력관|ICT융합센터|창업보육센터", "glass"], ["약학대학|법과대학|동물의료원", "stone"], ["박물관", "stone"], ["행복주택|기숙사|생활관|게스트하우스", "dorm"], ["학생회관|아람관|가배헌", "ribbon"]], tint: {brick:"#ffffff"}, brick: "#6c5c56" };
