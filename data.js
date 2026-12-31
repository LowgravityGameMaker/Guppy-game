const GUPPY_SPECIES = [
  // 일반 10종
  { id: 'red_tail', name: '붉은꼬리 구피', rarity: 'normal', bodyColor: '#d9c3b0', tailColor: '#e63946', pattern: 'none' },
  { id: 'yellow_tail', name: '노란꼬리 구피', rarity: 'normal', bodyColor: '#e9d8a6', tailColor: '#ffb703', pattern: 'none' },
  { id: 'black_tail', name: '검은꼬리 구피', rarity: 'normal', bodyColor: '#ced4da', tailColor: '#212529', pattern: 'none' },
  { id: 'brown_spot', name: '갈색 점박이 구피', rarity: 'normal', bodyColor: '#ddb892', tailColor: '#7f5539', pattern: 'spot' },
  { id: 'red_spot', name: '붉은 점박이 구피', rarity: 'normal', bodyColor: '#f4a261', tailColor: '#e63946', pattern: 'spot' },
  { id: 'plain', name: '민무늬 구피', rarity: 'normal', bodyColor: '#e5e5e5', tailColor: '#adb5bd', pattern: 'none' },
  { id: 'red', name: '붉은 구피', rarity: 'normal', bodyColor: '#e63946', tailColor: '#d62828', pattern: 'none' },
  { id: 'blue', name: '푸른 구피', rarity: 'normal', bodyColor: '#457b9d', tailColor: '#1d3557', pattern: 'none' },
  { id: 'green', name: '초록 구피', rarity: 'normal', bodyColor: '#52b788', tailColor: '#2d6a4f', pattern: 'none' },
  { id: 'purple', name: '보라 구피', rarity: 'normal', bodyColor: '#9d4edd', tailColor: '#5a189a', pattern: 'none' },
  // 희귀 4종
  { id: 'rainbow', name: '무지개 구피', rarity: 'rare', bodyColor: '#ffbe0b', tailColor: '#ff006e', pattern: 'rainbow' },
  { id: 'neon_blue', name: '네온 블루 구피', rarity: 'rare', bodyColor: '#00f5d4', tailColor: '#00bbf9', pattern: 'neon' },
  { id: 'neon_green', name: '네온 그린 구피', rarity: 'rare', bodyColor: '#ccff33', tailColor: '#38b000', pattern: 'neon' },
  { id: 'heart', name: '하트 구피', rarity: 'rare', bodyColor: '#ffccd5', tailColor: '#ff4d6d', pattern: 'heart' }
];

const SHRIMP_COLORS = [
  { id: 'red', name: '빨강', main: '#ef233c', dark: '#9b2226', light: '#ff758f' },
  { id: 'orange', name: '주황', main: '#f77f00', dark: '#bc4749', light: '#fcbf49' },
  { id: 'yellow', name: '노랑', main: '#ffd166', dark: '#ca6702', light: '#fff3b0' },
  { id: 'blue', name: '파랑', main: '#3a86ff', dark: '#1d3557', light: '#90e0ef' },
  { id: 'pink', name: '분홍', main: '#ff70a6', dark: '#c9184a', light: '#ffccd5' }
];

const SHOP_ITEMS = [
  // 생물 및 영구 시설
  { id: 'cherry_shrimp', name: '체리새우', price: 40, category: 'creature', desc: '랜덤 5색! 이끼 중간 이상 시 확률 청소 (최대 5마리)' },
  { id: 'baby_box', name: '새끼장', price: 100, category: 'facility', desc: '새끼 구피 보호 및 성체 진입 차단 (영구)' },
  // 소모품 (구매 시 가방 보관)
  { id: 'multi_birth_tonic', name: '다산 영양제', price: 40, category: 'supply', desc: '사용 시 다음 날 새끼 2~3마리 확률 상승' },
  { id: 'anti_parasite', name: '기생충 제거제', price: 70, category: 'supply', desc: '가방에서 사용 시 기생충 즉시 제거' },
  { id: 'anti_moss', name: '이끼 제거제', price: 50, category: 'supply', desc: '가방에서 사용 시 이끼 즉시 제거' },
  // 장식품 (구매 시 가방 보관, 최대 2개 배치)
  { id: 'fake_plant1', name: '인공수초', price: 50, category: 'decor', score: 3 },
  { id: 'fake_plant2', name: '풍성한 인공수초', price: 50, category: 'decor', score: 3 },
  { id: 'fake_coral', name: '붉은 산호초', price: 70, category: 'decor', score: 4 },
  { id: 'shell', name: '진주 조개', price: 50, category: 'decor', score: 3 },
  { id: 'starfish', name: '황금 불가사리', price: 70, category: 'decor', score: 4 },
  { id: 'rock', name: '이끼 바위탑', price: 100, category: 'decor', score: 6 },
  { id: 'sunken_ship', name: '침몰한 해적선', price: 150, category: 'decor', score: 10 },
  { id: 'real_plant1', name: '생수초 아누비아스', price: 200, category: 'decor', score: 12 },
  { id: 'real_plant2', name: '붉은 로탈라 수초', price: 200, category: 'decor', score: 12 },
  // 바닥재 (구매 시 가방 보관, 1개 배치)
  { id: 'sand_dark', name: '어두운 흑사 바닥재', price: 100, category: 'substrate', color: '#4a4e69', score: 5 },
  { id: 'sand_light', name: '밝은 금사 바닥재', price: 100, category: 'substrate', color: '#f4e285', score: 5 },
  { id: 'pebble_clear', name: '투명 조약돌 바닥재', price: 200, category: 'substrate', color: '#a8dadc', score: 10 }
];

const CUSTOMER_NAMES = [
  '초보 집사 민수', '수초 매니아 지영', '카페 사장님', '어린이 손님 하늘',
  '아쿠아 수집가', '동네 수족관 단골', '유치원 선생님', '인테리어 디자이너'
];

const SHOP_RANKS = [
  { level: 1, title: '동네 어항', minRep: 0, bonusRate: 1.0 },
  { level: 2, title: '인기 수족관', minRep: 5, bonusRate: 1.2 },
  { level: 3, title: '명품 아쿠아 숍', minRep: 15, bonusRate: 1.5 }
];

const WATER_LEVELS = ['좋음', '보통', '나쁨'];
const MOSS_LEVELS = ['없음', '약간', '중간', '많음'];
const GUPPY_SPECIES = [
  // 일반 10종
  { id: 'red_tail', name: '붉은꼬리 구피', rarity: 'normal', bodyColor: '#d9c3b0', tailColor: '#e63946', pattern: 'none' },
  { id: 'yellow_tail', name: '노란꼬리 구피', rarity: 'normal', bodyColor: '#e9d8a6', tailColor: '#ffb703', pattern: 'none' },
  { id: 'black_tail', name: '검은꼬리 구피', rarity: 'normal', bodyColor: '#ced4da', tailColor: '#212529', pattern: 'none' },
  { id: 'brown_spot', name: '갈색 점박이 구피', rarity: 'normal', bodyColor: '#ddb892', tailColor: '#7f5539', pattern: 'spot' },
  { id: 'red_spot', name: '붉은 점박이 구피', rarity: 'normal', bodyColor: '#f4a261', tailColor: '#e63946', pattern: 'spot' },
  { id: 'plain', name: '민무늬 구피', rarity: 'normal', bodyColor: '#e5e5e5', tailColor: '#adb5bd', pattern: 'none' },
  { id: 'red', name: '붉은 구피', rarity: 'normal', bodyColor: '#e63946', tailColor: '#d62828', pattern: 'none' },
  { id: 'blue', name: '푸른 구피', rarity: 'normal', bodyColor: '#457b9d', tailColor: '#1d3557', pattern: 'none' },
  { id: 'green', name: '초록 구피', rarity: 'normal', bodyColor: '#52b788', tailColor: '#2d6a4f', pattern: 'none' },
  { id: 'purple', name: '보라 구피', rarity: 'normal', bodyColor: '#9d4edd', tailColor: '#5a189a', pattern: 'none' },
  // 희귀 4종
  { id: 'rainbow', name: '무지개 구피', rarity: 'rare', bodyColor: '#ffbe0b', tailColor: '#ff006e', pattern: 'rainbow' },
  { id: 'neon_blue', name: '네온 블루 구피', rarity: 'rare', bodyColor: '#00f5d4', tailColor: '#00bbf9', pattern: 'neon' },
  { id: 'neon_green', name: '네온 그린 구피', rarity: 'rare', bodyColor: '#ccff33', tailColor: '#38b000', pattern: 'neon' },
  { id: 'heart', name: '하트 구피', rarity: 'rare', bodyColor: '#ffccd5', tailColor: '#ff4d6d', pattern: 'heart' }
];

const SHRIMP_COLORS = [
  { id: 'red', name: '빨강', main: '#ef233c', dark: '#9b2226', light: '#ff758f' },
  { id: 'orange', name: '주황', main: '#f77f00', dark: '#bc4749', light: '#fcbf49' },
  { id: 'yellow', name: '노랑', main: '#ffd166', dark: '#ca6702', light: '#fff3b0' },
  { id: 'blue', name: '파랑', main: '#3a86ff', dark: '#1d3557', light: '#90e0ef' },
  { id: 'pink', name: '분홍', main: '#ff70a6', dark: '#c9184a', light: '#ffccd5' }
];

const SHOP_ITEMS = [
  // 생물 및 영구 시설
  { id: 'cherry_shrimp', name: '체리새우', price: 40, category: 'creature', desc: '랜덤 5색! 이끼 중간 이상 시 확률 청소 (최대 5마리)' },
  { id: 'baby_box', name: '새끼장', price: 100, category: 'facility', desc: '새끼 구피 보호 및 성체 진입 차단 (영구)' },
  // 소모품 (구매 시 가방 보관)
  { id: 'multi_birth_tonic', name: '다산 영양제', price: 40, category: 'supply', desc: '사용 시 다음 날 새끼 2~3마리 확률 상승' },
  { id: 'anti_parasite', name: '기생충 제거제', price: 70, category: 'supply', desc: '가방에서 사용 시 기생충 즉시 제거' },
  { id: 'anti_moss', name: '이끼 제거제', price: 50, category: 'supply', desc: '가방에서 사용 시 이끼 즉시 제거' },
  // 장식품 (구매 시 가방 보관, 최대 2개 배치)
  { id: 'fake_plant1', name: '인공수초', price: 50, category: 'decor', score: 3 },
  { id: 'fake_plant2', name: '풍성한 인공수초', price: 50, category: 'decor', score: 3 },
  { id: 'fake_coral', name: '붉은 산호초', price: 70, category: 'decor', score: 4 },
  { id: 'shell', name: '진주 조개', price: 50, category: 'decor', score: 3 },
  { id: 'starfish', name: '황금 불가사리', price: 70, category: 'decor', score: 4 },
  { id: 'rock', name: '이끼 바위탑', price: 100, category: 'decor', score: 6 },
  { id: 'sunken_ship', name: '침몰한 해적선', price: 150, category: 'decor', score: 10 },
  { id: 'real_plant1', name: '생수초 아누비아스', price: 200, category: 'decor', score: 12 },
  { id: 'real_plant2', name: '붉은 로탈라 수초', price: 200, category: 'decor', score: 12 },
  // 바닥재 (구매 시 가방 보관, 1개 배치)
  { id: 'sand_dark', name: '어두운 흑사 바닥재', price: 100, category: 'substrate', color: '#4a4e69', score: 5 },
  { id: 'sand_light', name: '밝은 금사 바닥재', price: 100, category: 'substrate', color: '#f4e285', score: 5 },
  { id: 'pebble_clear', name: '투명 조약돌 바닥재', price: 200, category: 'substrate', color: '#a8dadc', score: 10 }
];

const CUSTOMER_NAMES = [
  '초보 집사 민수', '수초 매니아 지영', '카페 사장님', '어린이 손님 하늘',
  '아쿠아 수집가', '동네 수족관 단골', '유치원 선생님', '인테리어 디자이너'
];

const SHOP_RANKS = [
  { level: 1, title: '동네 어항', minRep: 0, bonusRate: 1.0 },
  { level: 2, title: '인기 수족관', minRep: 5, bonusRate: 1.2 },
  { level: 3, title: '명품 아쿠아 숍', minRep: 15, bonusRate: 1.5 }
];

const WATER_LEVELS = ['좋음', '보통', '나쁨'];
const MOSS_LEVELS = ['없음', '약간', '중간', '많음'];
const GUPPY_SPECIES = [
  // 일반 10종
  { id: 'red_tail', name: '붉은꼬리 구피', rarity: 'normal', bodyColor: '#d9c3b0', tailColor: '#e63946', pattern: 'none' },
  { id: 'yellow_tail', name: '노란꼬리 구피', rarity: 'normal', bodyColor: '#e9d8a6', tailColor: '#ffb703', pattern: 'none' },
  { id: 'black_tail', name: '검은꼬리 구피', rarity: 'normal', bodyColor: '#ced4da', tailColor: '#212529', pattern: 'none' },
  { id: 'brown_spot', name: '갈색 점박이 구피', rarity: 'normal', bodyColor: '#ddb892', tailColor: '#7f5539', pattern: 'spot' },
  { id: 'red_spot', name: '붉은 점박이 구피', rarity: 'normal', bodyColor: '#f4a261', tailColor: '#e63946', pattern: 'spot' },
  { id: 'plain', name: '민무늬 구피', rarity: 'normal', bodyColor: '#e5e5e5', tailColor: '#adb5bd', pattern: 'none' },
  { id: 'red', name: '붉은 구피', rarity: 'normal', bodyColor: '#e63946', tailColor: '#d62828', pattern: 'none' },
  { id: 'blue', name: '푸른 구피', rarity: 'normal', bodyColor: '#457b9d', tailColor: '#1d3557', pattern: 'none' },
  { id: 'green', name: '초록 구피', rarity: 'normal', bodyColor: '#52b788', tailColor: '#2d6a4f', pattern: 'none' },
  { id: 'purple', name: '보라 구피', rarity: 'normal', bodyColor: '#9d4edd', tailColor: '#5a189a', pattern: 'none' },
  // 희귀 4종
  { id: 'rainbow', name: '무지개 구피', rarity: 'rare', bodyColor: '#ffbe0b', tailColor: '#ff006e', pattern: 'rainbow' },
  { id: 'neon_blue', name: '네온 블루 구피', rarity: 'rare', bodyColor: '#00f5d4', tailColor: '#00bbf9', pattern: 'neon' },
  { id: 'neon_green', name: '네온 그린 구피', rarity: 'rare', bodyColor: '#ccff33', tailColor: '#38b000', pattern: 'neon' },
  { id: 'heart', name: '하트 구피', rarity: 'rare', bodyColor: '#ffccd5', tailColor: '#ff4d6d', pattern: 'heart' }
];

const SHRIMP_COLORS = [
  { id: 'red', name: '빨강', main: '#ef233c', dark: '#9b2226', light: '#ff758f' },
  { id: 'orange', name: '주황', main: '#f77f00', dark: '#bc4749', light: '#fcbf49' },
  { id: 'yellow', name: '노랑', main: '#ffd166', dark: '#ca6702', light: '#fff3b0' },
  { id: 'blue', name: '파랑', main: '#3a86ff', dark: '#1d3557', light: '#90e0ef' },
  { id: 'pink', name: '분홍', main: '#ff70a6', dark: '#c9184a', light: '#ffccd5' }
];

const SHOP_ITEMS = [
  // 생물 및 영구 시설
  { id: 'cherry_shrimp', name: '체리새우', price: 40, category: 'creature', desc: '랜덤 5색! 이끼 중간 이상 시 확률 청소 (최대 5마리)' },
  { id: 'baby_box', name: '새끼장', price: 100, category: 'facility', desc: '새끼 구피 보호 및 성체 진입 차단 (영구)' },
  // 소모품 (구매 시 가방 보관)
  { id: 'multi_birth_tonic', name: '다산 영양제', price: 40, category: 'supply', desc: '사용 시 다음 날 새끼 2~3마리 확률 상승' },
  { id: 'anti_parasite', name: '기생충 제거제', price: 70, category: 'supply', desc: '가방에서 사용 시 기생충 즉시 제거' },
  { id: 'anti_moss', name: '이끼 제거제', price: 50, category: 'supply', desc: '가방에서 사용 시 이끼 즉시 제거' },
  // 장식품 (구매 시 가방 보관, 최대 2개 배치)
  { id: 'fake_plant1', name: '인공수초', price: 50, category: 'decor', score: 3 },
  { id: 'fake_plant2', name: '풍성한 인공수초', price: 50, category: 'decor', score: 3 },
  { id: 'fake_coral', name: '붉은 산호초', price: 70, category: 'decor', score: 4 },
  { id: 'shell', name: '진주 조개', price: 50, category: 'decor', score: 3 },
  { id: 'starfish', name: '황금 불가사리', price: 70, category: 'decor', score: 4 },
  { id: 'rock', name: '이끼 바위탑', price: 100, category: 'decor', score: 6 },
  { id: 'sunken_ship', name: '침몰한 해적선', price: 150, category: 'decor', score: 10 },
  { id: 'real_plant1', name: '생수초 아누비아스', price: 200, category: 'decor', score: 12 },
  { id: 'real_plant2', name: '붉은 로탈라 수초', price: 200, category: 'decor', score: 12 },
  // 바닥재 (구매 시 가방 보관, 1개 배치)
  { id: 'sand_dark', name: '어두운 흑사 바닥재', price: 100, category: 'substrate', color: '#4a4e69', score: 5 },
  { id: 'sand_light', name: '밝은 금사 바닥재', price: 100, category: 'substrate', color: '#f4e285', score: 5 },
  { id: 'pebble_clear', name: '투명 조약돌 바닥재', price: 200, category: 'substrate', color: '#a8dadc', score: 10 }
];

const CUSTOMER_NAMES = [
  '초보 집사 민수', '수초 매니아 지영', '카페 사장님', '어린이 손님 하늘',
  '아쿠아 수집가', '동네 수족관 단골', '유치원 선생님', '인테리어 디자이너'
];

const SHOP_RANKS = [
  { level: 1, title: '동네 어항', minRep: 0, bonusRate: 1.0 },
  { level: 2, title: '인기 수족관', minRep: 5, bonusRate: 1.2 },
  { level: 3, title: '명품 아쿠아 숍', minRep: 15, bonusRate: 1.5 }
];

const WATER_LEVELS = ['좋음', '보통', '나쁨'];
const MOSS_LEVELS = ['없음', '약간', '중간', '많음'];
