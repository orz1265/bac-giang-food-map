// =============================================================
//  北江美食地圖｜餐廳資料
//  資料來源：越南北江 Zen Hotel 周邊導覽
//  -------------------------------------------------------------
//  ✏️ 新增店家方式：
//    1. 複製下方任一個 { ... } 區塊，貼到 restaurants 陣列最後面
//    2. 修改 id（不可重複）、店名、address（完整地址）等欄位
//    3. 座標有兩種寫法：
//       ・lat: null, lng: null → 網頁載入時自動用 address 查詢座標
//         （OpenStreetMap Nominatim，查到後會存在瀏覽器快取，下次秒開）
//       ・lat: 21.28, lng: 106.20 → 手動指定座標，優先使用、不會再查詢
//         （Google 地圖對店家按右鍵 → 點第一行數字即可複製「緯度, 經度」）
//    4. 修改 address 後會自動重新查詢（快取是依地址文字儲存的）
// =============================================================

// 分類標籤（一間店可以同時屬於多個分類）
export type Category = '正餐' | '咖啡甜點' | '高CP值' | '生活機能'

// 價位：$ = 人均 ≤ 80K 越南盾、$$ = 80K~200K、$$$ = 200K 以上
export type Price = '$' | '$$' | '$$$'

export type Restaurant = {
  id: string // 唯一代號（英文或數字，不可重複）
  name: string // 店名（越南原文，方便現場對照招牌）
  nameZh: string // 中文說明（料理類型）
  emoji: string // 卡片與地圖圖釘顯示的 Emoji
  area: string // 地區標籤
  address: string // 完整地址（越南文，用來自動查詢地圖座標）
  price: Price // 價位
  avgCost: string // 人均消費（越南盾 K = 千）
  categories: Category[] // 分類，可多選
  mustOrder: string[] // 必點推薦
  review: string // 脆友短評
  lat: number | null // 緯度（null = 依地址自動查詢）
  lng: number | null // 經度（null = 依地址自動查詢）
  mapsQuery?: string // （選填）Google 導航搜尋關鍵字，沒填就用店名 + Bắc Giang
}

export type Coords = { lat: number; lng: number }

export const CATEGORIES = ['全部', '正餐', '咖啡甜點', '高CP值', '生活機能'] as const
export type CategoryFilter = (typeof CATEGORIES)[number]

// 住宿飯店（地圖上的出發點，不會出現在美食清單中）
export const HOTEL = {
  name: 'Zen Central Hotel Bac Giang',
  address: 'No. 205 Nguyễn Thị Minh Khai, Bắc Giang',
  lat: 21.281698, 
  lng: 106.209394,
}

//🍜、🍲、🍕、🍔、🍣、🍦、🍺、🥐、🌮、🥟、🍰、🍢
export const restaurants: Restaurant[] = [
  // ───────── 正餐 ─────────
  {
    id: 'moan-thai',
    name: 'Moan Thái - Quán Thái bình dân',
    nameZh: '平價泰式料理',
    emoji: '🍛',
    area: '北江・飯店周邊',
    address: '191 Đ. Nguyên Hồng, Bắc Giang, Bắc Ninh, 越南',  
    price: '$$',
    avgCost: '人均 80K~200K',
    categories: ['正餐', '高CP值'],
    mustOrder: ['蛋包飯'],
    review: '一個人也能吃！還送免費蝦餅，蛋包飯不太泰式但味道很不錯。',
    lat: 21.282117, 
    lng: 106.208235,
    mapsUrl: 'https://maps.app.goo.gl/4kDUhUaUHUxTjZRt5', // 👈 直接貼上分享連結！
  },
  {
    id: 'pho-co',
    name: 'Phở cồ',
    nameZh: '在地河粉小吃店',
    emoji: '🍜',
    area: '北江・飯店周邊',
    address: '91 Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh, 越南', 
    price: '$',
    avgCost: '人均 45K~60K',
    categories: ['正餐', '高CP值'],
    mustOrder: ['河粉', '炒麵', '炒河粉'],
    review: '道地 Local 小吃店，便宜又大碗，懶得想吃什麼就來這。',
    lat: 21.284316, 
    lng: 106.207634,
    mapsUrl: 'https://maps.app.goo.gl/4S5kNKHVWCK2P3T16', // 👈 直接貼上分享連結！
  },
    {
    id: 'Tiem_com',
    name: 'Tiệm cơm Nhà Mình',
    nameZh: '在地家常菜',
    emoji: '🍜',
    area: '北江・飯店周邊',
    address: '160-162 Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh, 越南', 
    price: '$$',
    avgCost: '人均 65K~120K',
    categories: ['正餐', '高CP值'],
    mustOrder: ['每日例餐','豆漿'],
    review: '每天更換菜單(三菜一湯)，便宜又大碗，懶得想吃什麼就來這。',
    lat: 21.282908,  
    lng: 106.208063,
    mapsUrl: 'https://maps.app.goo.gl/MzH2yosSZ6MKFJJc8', // 👈 直接貼上分享連結！
  },
  {
    id: 'banh-canh-ut95',
    name: 'BÁNH CANH CÁ LÓC NIÊU ĐẤT ÚT95',
    nameZh: '砂鍋海鮮米苔目',
    emoji: '🐟',
    area: '北江・飯店周邊',
    address: '220 Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh, 越南', // 
    price: '$',
    avgCost: '人均 45K~55K',
    categories: ['正餐', '高CP值'],
    mustOrder: ['炸魚米苔目'],
    review: '砂鍋上桌熱騰騰，湯頭鮮甜；份量偏小，食量大的建議加點。',
    lat: 21.281452, 
    lng: 106.209099,
    mapsUrl: 'https://maps.app.goo.gl/PSBFkEGSQgoNf8566', // 👈 直接貼上分享連結！
  },
  {
    id: 'pho-thin',
    name: 'PHỞ THÌN & Phở Gà Quảng Trường',
    nameZh: '連鎖河粉店',
    emoji: '🍲',
    area: '北江・3/2 廣場',
    address: '39 Thân Cảnh Vân, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 40K~120K',
    categories: ['正餐'],
    mustOrder: ['牛肉河粉', '大骨河粉'],
    review: '知名連鎖河粉，品質穩定不踩雷，大骨河粉湯頭超濃。',
    lat: 21.280482, 
    lng: 106.205810,
    mapsUrl: 'https://maps.app.goo.gl/kWyNFb3oxTNpr4rD6', // 👈 直接貼上分享連結！
  },
    {
    id: 'Noi_that',
    name: 'Nói Thất Cao Cấp Trường Phát',
    nameZh: '河粉店',
    emoji: '🍲',
    area: '北江・飯店周邊',
    address: 'Bac Giang, 北寧越南',
    price: '$',
    avgCost: '人均 40K~80K',
    categories: ['正餐'],
    mustOrder: ['牛肉河粉', '牛肉炒飯'],
    review: '便宜好吃的河粉不踩雷，炒飯粒粒分明。',
    lat: 21.279979,  
    lng: 106.209919,
    mapsUrl: 'https://maps.app.goo.gl/mP21MibwyLYmxGQM8', // 👈 直接貼上分享連結！
  },
      {
    id: 'Pho_ga',
    name: 'Phở gà Linh Anh',
    nameZh: '河粉店',
    emoji: '🍲',
    area: '北江・北邊',
    address: '328 Nguyễn Thị Lưu, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 35K~80K',
    categories: ['正餐'],
    mustOrder: ['招牌鴨肉河粉'],
    review: '週末生意興隆，加了「豆芽」香料的越南河粉味道更佳。',
    lat: 21.283824,   
    lng: 106.203608,
    mapsUrl: 'https://maps.app.goo.gl/GDrsT22xQUhmX6xt9', // 👈 直接貼上分享連結！
  },
        {
    id: 'Pho_thin',
    name: 'Phở Thìn Bắc Giang',
    nameZh: '河粉店',
    emoji: '🍲',
    area: '北江・大公園旁',
    address: '365 Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh 越南',
    price: '$',
    avgCost: '人均 35K~80K',
    categories: ['正餐'],
    mustOrder: ['炒牛肉河粉','湯河粉'],
    review: 'Fii美食家覺得這家河粉比橘色招牌更好吃，味道濃郁。',
    lat: 21.278653,    
    lng: 106.210574,
    mapsUrl: 'https://maps.app.goo.gl/GsXCpCYAkrqE1vzq6', // 👈 直接貼上分享連結！
  },
          {
    id: 'Bun_cha',
    name: 'Bún chả Kính Nhàn - Dĩnh Kế',
    nameZh: '河粉店',
    emoji: '🍲',
    area: '北江・醫院附近',
    address: '876 Lê Lợi, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 35K~80K',
    categories: ['正餐','河粉'],
    mustOrder: ['烤肉河粉'],
    review: '現烤的一盤，還可以沾一碗酸辣醬👍，營業到AM10:30。',
    lat: 21.280597,     
    lng: 106.215107,
    mapsUrl: 'https://maps.app.goo.gl/ziBxuarYb2nV8XG76', // 👈 直接貼上分享連結！
  },
          {
    id: '225',
    name: 'Cơm ngon 225 Hoàng Văn Thụ',
    nameZh: '排骨飯',
    emoji: '🍲',
    area: '北江・飯店東邊',
    address: '225 Hoàng Văn Thụ, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 35K~80K',
    categories: ['正餐'],
    mustOrder: ['越式排骨飯'],
    review: 'Fii美食家推薦的越式排骨飯。',
    lat: 21.283316,     
    lng: 106.211325,
    mapsUrl: 'https://maps.app.goo.gl/UYwUnZsjX5cPKUUJ7', // 👈 直接貼上分享連結！
  },
      {
    id: 'Vietnamese_cuisine',
    name: 'Cơm Niêu Vị Xưa - Vietnamese cuisine - Trọn vị cơm nhà',
    nameZh: '越南菜',
    emoji: '🍲',
    area: '北江・飯店周圍',
    address: '382 Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh 230000越南',
    price: '$$',
    avgCost: '人均 100K~200K',
    categories: ['正餐'],
    mustOrder: ['合菜'],
    review: '適合3~4人合菜，越南家常菜。',
    lat: 21.277661,    
    lng: 106.211574,
    mapsUrl: 'https://maps.app.goo.gl/wdNPhbFtqgb3UoZc6', // 👈 直接貼上分享連結！
  },
        {
    id: 'Roasted_Chicken',
    name: 'Gà Lu Quán',
    nameZh: '烤雞',
    emoji: '🐔',
    area: '北江・飯店周圍',
    address: '238 Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh, 越南',
    price: '$$',
    avgCost: '人均 80K~200K',
    categories: ['正餐'],
    mustOrder: ['烤雞','番茄豆腐'],
    review: '飯店對面的烤雞店, 有烤雞便當可以外帶',
    lat: 21.280847,     
    lng: 106.209453,
    mapsUrl: 'https://maps.app.goo.gl/zd4BUQxwU1XkNba87', // 👈 直接貼上分享連結！
  },
  {
    id: 'yokozuna',
    name: 'Nhà hàng Nhật bản Yokozuna',
    nameZh: '日式料理',
    emoji: '🍱',
    area: '北江・市中心',
    address: '110 Hoàng Văn Thụ, Bắc Giang, Bắc Ninh, 越南',
    price: '$$',
    avgCost: '人均 150K~250K',
    categories: ['正餐'],
    mustOrder: ['玉子燒', '豬排定食', '蕎麥麵', '海鮮茶碗蒸'],
    review: '想家時的救星！以定食計價很實惠，單點生食或壽司會比較貴，FII同仁分享此家為特約商店可打9折。',
    lat: 21.278921, 
    lng: 106.203946,
    mapsUrl: 'https://maps.app.goo.gl/W1Y9UPZbAYgjtUQs8', // 👈 直接貼上分享連結！
  },
  {
    id: 'com-nieu-37',
    name: 'Cơm Niêu 37',
    nameZh: '越式家常菜',
    emoji: '🍚',
    area: '北江・飯店周邊',
    address: '52 Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh, 越南',
    price: '$$',
    avgCost: '人均 150K~220K',
    categories: ['正餐'],
    mustOrder: ['花椰菜炒牛肉', '筍絲炒牛肉', '煎蛋', '番茄豆腐', '蒜蓉空心菜'],
    review: '像在家吃飯的感覺，菜色多樣，建議兩人以上一起點菜分食。',
    lat: 21.284895, 
    lng: 106.206733,
    mapsUrl: 'https://maps.app.goo.gl/Vs9o4Uzc2iR6nggg9', // 👈 直接貼上分享連結！
  },
  {
    id: 'bo-an-nam',
    name: 'Bò An Nam - Tươi Ngon Tròn Vị',
    nameZh: '牛肉料理・越式火鍋',
    emoji: '🥩',
    area: '北江・市中心',
    address: '6 Giáp Lễ, Bắc Giang, Bắc Ninh, 越南',
    price: '$$$',
    avgCost: '人均 200K~250K',
    categories: ['正餐'],
    mustOrder: ['黑胡椒鐵板牛柳（附炸饅頭）', '炸玉米', '炒飯', '牛肉火鍋（小份就夠）'],
    review: '鐵板牛柳配炸饅頭是靈魂！建議兩人以上用餐，火鍋點小份就很夠。',
    lat: 21.279999, 
    lng: 106.209388,
    mapsUrl: 'https://maps.app.goo.gl/DNGUNocTssM8F6fy7', // 👈 直接貼上分享連結！
  },
  {
    id: 'lau-nuong-kinh-bac',
    name: 'Lẩu Nướng Kinh Bắc',
    nameZh: '單點燒烤',
    emoji: '🍢',
    area: '北江・市中心',
    address: '265 Nguyễn Thị Lưu, Bắc Giang, Bắc Ninh, 越南',
    price: '$$$',
    avgCost: '人均 250K~350K',
    categories: ['正餐'],
    mustOrder: ['各式烤肉', '法國麵包', '炸肉捲'],
    review: '適合三人以上聚餐。想吃更好的燒烤可以去北寧（500 串燒、Meat Plus）。',
    lat: 21.282961, 
    lng: 106.202039,
    mapsUrl: 'https://maps.app.goo.gl/JMfZ2ChLUkCr8jsK6', // 👈 直接貼上分享連結！
  },
  {
    id: 'eco-korea',
    name: 'ECO KOREA 1980s BBQ - TP Bắc Giang',
    nameZh: '韓式燒肉吃到飽',
    emoji: '🥓',
    area: '北江・市中心',
    address: '211 Nguyễn Thị Lưu, Bắc Giang, Bắc Ninh, 越南',
    price: '$$$',
    avgCost: '人均 300K~400K',
    categories: ['正餐'],
    mustOrder: ['石鍋拌飯', '起司玉米', '各式烤肉'],
    review: '吃到飽很適合團體聚餐，起司玉米必點！建議三人以上一起去。',
    lat: 21.281850, 
    lng: 106.200465,
    mapsUrl: 'https://maps.app.goo.gl/Ae7BqWMKVu76aaZ66', // 👈 直接貼上分享連結！
  },
    {
    id: 'lotte_bacgiang',
    name: 'LOTTE MART Bắc Giang',
    nameZh: 'LOTTE超市',
    emoji: '🛒',
    area: '北江・市中心',
    address: 'Lô TM Trung tâm VHTTDV TP, Hoàng Văn Thụ, Bắc Giang, Bắc Ninh, 越南',
    price: '$$$',
    avgCost: '人均 300K~400K',
    categories: ['購物'],
    mustOrder: ['生活用品', '餅乾零食', '伴手禮'],
    review: '購買生活用品及各項零食伴手禮的好地方。',
    lat: 21.278908,  
    lng: 106.202484,
    mapsUrl: 'https://maps.app.goo.gl/K6hN7vLLP6Vkjbcg9', // 👈 直接貼上分享連結！
  },

  // ───────── 咖啡甜點・飲料 ─────────
  {
    id: 'limba',
    name: 'Cà Phê Limba',
    nameZh: '咖啡廳（也有河粉）',
    emoji: '☕',
    area: '北江・飯店周邊',
    address: 'Nhà 5B Chung cư Quang Minh, 268 Hoàng Văn Thụ, Bắc Giang, Bắc Ninh, 越南', //
    price: '$',
    avgCost: '人均 45K~110K',
    categories: ['咖啡甜點', '正餐', '高CP值'],
    mustOrder: ['椰子咖啡', '優格奶昔', '冰沙', '牛肉河粉', '雞肉河粉'],
    review: '門口有鯉魚池, 喝飲料或吃河粉都可以，一店兩用！',
    lat: 21.281347, 
    lng: 106.208417,
    mapsUrl: 'https://maps.app.goo.gl/jHKjvQtDN6Fyj12R8', // 👈 直接貼上分享連結！
  },
  {
    id: 'mt-86',
    name: 'MT 86',
    nameZh: '精緻咖啡廳',
    emoji: '🍑',
    area: '北江・飯店周邊',
    address: '76J4+7X2, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 45K~55K',
    categories: ['咖啡甜點'],
    mustOrder: ['蜜桃果茶', '椰子咖啡', 'Oreo 冰沙'],
    review: '離飯店很近，飲料比 Limba 更精緻，蜜桃果茶很好喝。',
    lat: 21.281347, 
    lng: 106.208417,
    mapsUrl: 'https://maps.app.goo.gl/RzREimoRMSfPpiN98', // 👈 直接貼上分享連結！

  },
  {
    id: 'dingtea',
    name: 'DingTea',
    nameZh: '台式手搖飲',
    emoji: '🧋',
    area: '北江・市中心',
    address: '171 Hoàng Văn Thụ, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 45K~60K',
    categories: ['咖啡甜點', '高CP值'],
    mustOrder: ['無糖綠茶 + 珍珠仙草'],
    review: '有純茶、可無糖！加珍珠仙草味道超正宗，台灣胃的解藥。',
    lat: 21.280538, 
    lng: 106.206363,
    mapsUrl: 'https://maps.app.goo.gl/mw8Q5xpqZLB2AFZu5', // 👈 直接貼上分享連結！
  },
  {
    id: 'la-tra',
    name: 'Là Trà Bắc Giang',
    nameZh: '越式奶茶店',
    emoji: '🥤',
    area: '北江・市中心',
    address: '76M6+X2P, Hoàng Quốc Việt, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 45K~60K',
    categories: ['咖啡甜點'],
    mustOrder: ['奶茶（加小芋圓配料）'],
    review: '沒有純茶，主打奶茶、水果茶和冰滴茶，配料像小芋圓很特別。',
    lat: 21.285003, 
    lng: 106.210075,
    mapsUrl: 'https://maps.app.goo.gl/FFfx5pcrPMc6VLg9A', // 👈 直接貼上分享連結！
  },
  {
    id: 'dallas_coffe',
    name: 'Đallas coffe',
    nameZh: '網紅咖啡店',
    emoji: '🥤',
    area: '北江・市中心',
    address: '18 Chu Danh Tể, Bắc Giang, Bắc Ninh, 越南',
    price: '$',
    avgCost: '人均 45K~60K',
    categories: ['咖啡甜點'],
    mustOrder: ['咖啡甜點'],
    review: '網紅咖啡店, 在地人的最愛, 有戶外及室內區',
    lat: 21.283652, 
    lng: 106.210249,
    mapsUrl: 'https://maps.app.goo.gl/WmhsCU7tvotjf9Q2A', // 👈 直接貼上分享連結！
  },
    // ───────── 生活機能 ─────────
    {
    id: 'queen_spa',
    name: 'Queen Healing Spa',
    nameZh: '越式洗頭',
    emoji: '💆‍♂️',
    area: '北江・市中心',
    address: 'Nguyễn Thị Minh Khai, Bắc Giang, Bắc Ninh, 越南',
    price: '$$$',
    avgCost: '人均 200K以上',
    categories: ['生活機能'],
    mustOrder: ['基礎面部護理/全身按摩'],
    review: '洗頭/按摩/護膚一次到位,櫃台會說中文',
    lat: 21.283776,  
    lng: 106.207473,
    mapsUrl: 'https://maps.app.goo.gl/WRHnHoTaDoR7t8EC8', // 👈 直接貼上分享連結！
  },
      {
    id: 'Soil',
    name: 'Soil studio Nails & Spa',
    nameZh: '美甲&SPA',
    emoji: '💅',
    area: '北江・市中心',
    address: '37 Thân Cảnh Vân, Bắc Giang, Bắc Ninh 260000越南',
    price: '$$$',
    avgCost: '人均 200K以上',
    categories: ['生活機能','美甲'],
    mustOrder: ['美甲','按摩'],
    review: '手部光療美甲 210K',
    lat: 21.280665,   
    lng: 106.205733,
    mapsUrl: 'https://maps.app.goo.gl/HTjjHqM5Z8fez8Nk7', // 👈 直接貼上分享連結！
  },
        {
    id: 'Med.Nha',
    name: 'Nhà thuốc Ngọc Đông Số 11',
    nameZh: '藥局',
    emoji: '💊',
    area: '北江・飯店周圍',
    address: '794 Lê Lợi, Bắc Giang, Bắc Ninh, 越南',
    price: '$$$',
    avgCost: '人均 100K以上',
    categories: ['生活機能','藥局'],
    mustOrder: ['感冒藥','腸胃藥'],
    review: '此間藥局售價較為合理且品類眾多,如有推保健食品可拒絕',
    lat: 21.277803,    
    lng: 106.211515,
    mapsUrl: 'https://maps.app.goo.gl/u88914wvwyLST68r7', // 👈 直接貼上分享連結！
  },
          {
    id: 'Med.Pharmacity',
    name: 'Nhà thuốc Pharmacity',
    nameZh: '藥局',
    emoji: '💊',
    area: '北江・飯店周圍',
    address: '135 Hoàng Văn Thụ, Phường, Bắc Giang, Bắc Ninh 26107越南',
    price: '$$$',
    avgCost: '人均 100K以上',
    categories: ['生活機能','藥局'],
    mustOrder: ['感冒藥','腸胃藥'],
    review: '連鎖藥局種類較多價格比另一間高一點,如有推保健食品可拒絕',
    lat: 21.277166,     
    lng: 106.200349,
    mapsUrl: 'https://maps.app.goo.gl/AeA38pxSFzQ9m4JZ8', // 👈 直接貼上分享連結！
  },
]

// 產生 Google 地圖導航連結
export function getMapsUrl(r: Restaurant) {
  if (r.mapsUrl) {
    return r.mapsUrl
  }
  const query = r.mapsQuery ? r.mapsQuery : r.name + ' Bắc Giang'
  const baseUrl = 'https://google.com'
  return baseUrl + '?api=1&query=' + encodeURIComponent(query)
}




// 計算與飯店的直線距離（公尺）
export function distanceFromHotel({ lat, lng }: Coords) {
  const toRad = (d: number) => (d * Math.PI) / 180
  const R = 6371000
  const dLat = toRad(lat - HOTEL.lat)
  const dLng = toRad(lng - HOTEL.lng)
  const a =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(HOTEL.lat)) * Math.cos(toRad(lat)) * Math.sin(dLng / 2) ** 2
  return Math.round(2 * R * Math.asin(Math.sqrt(a)))
}

export function formatDistance(m: number) {
  return m < 1000 ? `${Math.round(m / 10) * 10}m` : `${(m / 1000).toFixed(1)}km`
}
