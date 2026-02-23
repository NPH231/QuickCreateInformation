// =====================
// DATA: NAMES
// =====================
const SURNAMES = [
  "Nguyễn","Trần","Lê","Phạm","Huỳnh","Hoàng","Võ","Vũ","Phan","Trương",
  "Bùi","Đặng","Đỗ","Ngô","Hồ","Dương","Đinh","Đoàn","Lâm","Mai","Trịnh","Đào"
];

const MALE_MIDDLE_1 = [
  "Văn","Minh","Đức","Thanh","Quốc","Hoàng","Ngọc","Quang","Anh","Xuân",
  "Thành","Tuấn","Đình","Hữu","Duy","Gia","Trung","Tiến","Công","Tấn"
];

const MALE_GIVEN = [
  "Huy","Anh","Tuấn","Hiếu","Đạt","Nam","Hoàng","Minh","Đức","Dũng",
  "Duy","Long","Sơn","Hùng","Bảo","Thành","Cường","Phúc","Trung","Hưng"
];

const FEMALE_MIDDLE_1 = [
  "Thị","Ngọc","Thu","Thanh","Phương","Kim","Hồng","Thùy","Minh","Mỹ",
  "Bảo","Quỳnh","Thúy","Khánh","Bích","Như","Thảo","Mai","Yến","Anh"
];

const FEMALE_GIVEN = [
  "Anh","Linh","Trang","Thảo","Ngọc","Phương","Huyền","Hương","Nhi","Hà",
  "Ngân","Hằng","Vy","Quỳnh","Hiền","Thư","Yến","Nhung","Mai","Dung"
];

// =====================
// ADDRESS PREFIX
// =====================
const ADDRESS_PREFIXES = [
  "Đầu hẻm", "Cuối hẻm", "Ngay miệng hẻm", "Trong hẻm vài căn", "Cách miệng hẻm 5m", "Cách miệng hẻm 10m", "Cách miệng hẻm 15m", 
  "Cách miệng hẻm 20m", "Hẻm rộng dễ đi", "Hẻm xe ba gác vào được", "Hẻm xe hơi vào được", "Hẻm cụt (đi tới cuối)", "Nhà mặt tiền", 
  "Không vào hẻm", "Ngay đầu đường", "Cuối đường", "Đoạn giữa đường", "Ngay khúc cua", "Ngay chỗ rẽ", "Sát giao lộ", "Cách ngã ba 5m", 
  "Cách ngã ba 10m", "Cách ngã ba 15m", "Cách ngã ba 20m", "Cách ngã tư 5m", "Cách ngã tư 10m", "Cách ngã tư 15m", "Cách ngã tư 20m", "Cách cột điện 2m", 
  "Cách cột điện 5m", "Cách trụ điện lớn 5m", "Cách trụ nước 2m", "Cách tủ điện 10m", "Cách gương cầu lồi 10m", "Cách tiệm tạp hoá 5m", "Cách tiệm tạp hoá 10m", 
  "Cách quán nước 5m", "Cách quán ăn 10m", "Cách tiệm sửa xe 10m", "Cách tiệm tóc 10m", "Cách nhà thuốc 10m", "Cách tiệm bánh 10m", "Trước nhà có cây bàng", 
  "Trước nhà có cây me", "Trước nhà có cây xoài", "Trước nhà có cây dừa", "Nhà có cửa cuốn màu đen", "Nhà có cửa sắt màu xanh", "Nhà có cổng màu trắng", 
  "Nhà có con chó", "Nhà có con chó vàng", "Nhà có con chó đen", "Nhà có con chó trắng", "Nhà có con mèo", "Nhà có con mèo trắng", "Nhà có con mèo đen", "Nhà có con mèo vàng", "Nhà có con mèo xám"
];

// =====================
// ADDRESS RULES
// =====================
const ADDRESS_RULES = [
  { street: "Phạm Thế Hiển", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "even", min: 1396, max: 1476 },
  { street: "Phạm Thế Hiển", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "odd",  min: 1145, max: 1333 },

  { street: "Bùi Minh Trực", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "even", min: 74, max: 230 },
  { street: "Bùi Minh Trực", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "odd",  min: 65, max: 181 },

  { street: "Tạ Quang Bửu", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "even", min: 874, max: 932 },
  { street: "Tạ Quang Bửu", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "odd",  min: 885, max: 933, exclude: [909] },

  { street: "Bông Sao", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "even", min: 112, max: 312 },
  { street: "Bông Sao", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "odd",  min: 111, max: 305 },

  // QUỐC LỘ 50 (CHUẨN THEO YÊU CẦU)
  { street: "Quốc lộ 50", ward: "phường 5", district: "quận 8", city: "Hồ Chí Minh", parity: "odd", min: 55, max: 255 }
];

// =====================
// HELPERS
// =====================
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function randomNumberByParity(min, max, parity, exclude = []) {
  const list = [];

  for (let i = min; i <= max; i++) {
    if (parity === "odd" && i % 2 === 0) continue;
    if (parity === "even" && i % 2 !== 0) continue;
    if (exclude.includes(i)) continue;
    list.push(i);
  }

  return list.length ? pick(list) : min;
}

// =====================
// GENERATOR
// =====================
function buildName(sex) {
  const surname = pick(SURNAMES);

  if (sex === "male") {
    return `${surname} ${pick(MALE_MIDDLE_1)} ${pick(MALE_GIVEN)}`;
  }
  return `${surname} ${pick(FEMALE_MIDDLE_1)} ${pick(FEMALE_GIVEN)}`;
}

function buildAddress() {
  const rule = pick(ADDRESS_RULES);
  const number = randomNumberByParity(rule.min, rule.max, rule.parity, rule.exclude || []);

  const prefix = pick(ADDRESS_PREFIXES);

  // tránh lặp vô nghĩa kiểu "Nhà mặt tiền Nhà mặt tiền"
  return `${prefix} ${number} ${rule.street}, ${rule.ward}, ${rule.district}, ${rule.city}`;
}

// =====================
// UI
// =====================
const elResultName = document.getElementById("resultName");
const elResultAddress = document.getElementById("resultAddress");
const elBatchList  = document.getElementById("batchList");
const elBatchCount = document.getElementById("batchCount");
const elWithAddress = document.getElementById("withAddress");

let lastList = [];

function renderList(list) {
  elBatchList.innerHTML = list.map((n, i) => `${i+1}. ${n}`).join("<br>");
}

function generate(sex) {
  const count = Number(elBatchCount.value) || 10;
  const withAddr = elWithAddress.checked;

  const name = buildName(sex);
  const addr = withAddr ? buildAddress() : "";

  elResultName.textContent = name;
  elResultAddress.textContent = addr;

  lastList = [];

  for (let i = 0; i < count; i++) {
    const n = buildName(sex);
    const a = withAddr ? buildAddress() : "";
    lastList.push(a ? `${n} — ${a}` : n);
  }

  renderList(lastList);
}

function generateMixed() {
  const count = Number(elBatchCount.value) || 10;
  const withAddr = elWithAddress.checked;

  lastList = [];

  for (let i = 0; i < count; i++) {
    const sex = Math.random() < 0.5 ? "male" : "female";
    const n = buildName(sex);
    const a = withAddr ? buildAddress() : "";
    lastList.push(a ? `${n} — ${a}` : n);
  }

  renderList(lastList);
}

// =====================
// BUTTONS
// =====================
document.getElementById("btnMale").onclick = () => generate("male");
document.getElementById("btnFemale").onclick = () => generate("female");
document.getElementById("btnMix").onclick = generateMixed;

document.getElementById("btnCopyAll").onclick = () => {
  navigator.clipboard.writeText(lastList.join("\n"));
};