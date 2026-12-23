// DỮ LIỆU GỐC - Đà Lạt - Phan  Thiết (Xuất lúc 21:38:32 23/12/2026)
const DATA_VERSION = "2026-12-23-14:38:32";

const HANOI_DATA = {
  "tripMeta": {
    "title": "Đà Lạt - Phan  Thiết",
    "badge": "ĐLPT",
    "destination": "Đà Lạt, Việt Nam",
    "subtitle": "",
    "coverImage": "./hero-hanoi.jpg",
    "weatherTemp": "19°C",
    "weatherCondition": "Se lạnh · Nắng nhẹ",
    "weatherRange": "Cao 22° / Thấp 15°"
  },
  "defaultTripDays": 4,
  "dayThemes": {
    "1": "Bắt đầu di chuyển",
    "2": "Di sản Ba Đình, Văn Miếu & Hoàng hôn Hồ Tây",
    "3": "Làng gốm Bát Tràng, Bảo tàng & Múa Rối Nước",
    "4": "Mua đặc sản, Cơm Bắc Michelin & Cà phê chill",
    "5": "Ngoại ô Hà Nội / Day-trip mở rộng"
  },
  "defaultItinerary": [
    {
      "id": "d1-2",
      "day": 1,
      "time": "23:05",
      "category": "nightlife",
      "title": "Lên xe đi Đà Lạt",
      "area": "Bến xe miền tây",
      "cost": 653500,
      "address": "Bến xe miền tây",
      "note": "Tới trc 30p",
      "done": false
    },
    {
      "id": "d1-8",
      "day": 1,
      "time": "18:00",
      "category": "nightlife",
      "title": "Lên xe Toàn Thắng",
      "area": "Vũng Tàu",
      "cost": 180000,
      "address": "",
      "note": "",
      "done": false
    },
    {
      "id": "act-1797746436589",
      "day": 1,
      "time": "20:00",
      "category": "food",
      "title": "Ăn uống",
      "area": "HCM",
      "cost": 50000,
      "address": "",
      "note": "",
      "done": false
    },
    {
      "id": "act-1797756383881",
      "day": 2,
      "time": "14:00",
      "category": "sightseeing",
      "title": "Nhận phòng",
      "area": "Đà Lạt",
      "cost": 0,
      "address": "No. 26, Tran Le Street, Đà Lạt, Việt Nam",
      "note": "",
      "done": false
    },
    {
      "id": "act-1797756445641",
      "day": 4,
      "time": "12:00",
      "category": "sightseeing",
      "title": "Trả phòng",
      "area": "Đà Lạt",
      "cost": 0,
      "address": "No. 26, Tran Le Street, Đà Lạt, Việt Nam",
      "note": "Trả phòng ks",
      "done": false
    },
    {
      "id": "act-1797950332793",
      "day": 2,
      "time": "05:00",
      "category": "sightseeing",
      "title": "Thuê xe",
      "area": "Lâm Viên - Đà Lạt",
      "cost": 500000,
      "address": "76/2/7, Nguyễn Đình Chiểu, Lâm Viên - Đà Lạt, Lâm Đồng",
      "note": "thuê xe",
      "done": false
    },
    {
      "id": "act-1797951091149",
      "day": 1,
      "time": "21:00",
      "category": "sightseeing",
      "title": "Mua đồ",
      "area": "",
      "cost": 500000,
      "address": "275 Tô Hiến Thành, Hòa Hưng, Hồ Chí Minh",
      "note": "9.00-22.00",
      "done": false
    }
  ],
  "foodCategories": [
    {
      "id": "breakfast",
      "label": "🌅 Ăn sáng"
    },
    {
      "id": "lunch",
      "label": "☀️ Ăn trưa"
    },
    {
      "id": "dinner",
      "label": "🌙 Ăn tối"
    },
    {
      "id": "cafe",
      "label": "☕ Cà phê & Trà"
    },
    {
      "id": "snack",
      "label": "🍡 Ăn vặt & Đêm"
    },
    {
      "id": "cat-1798021938386",
      "label": "Khu vui chơi"
    }
  ],
  "foods": [
    {
      "id": "f-1798024164574",
      "name": "Lạc Hư Cổ Trấn hoặc Miền Du Mục",
      "category": "cat-1798021938386",
      "dish": "Chụp ảnh",
      "badge": "",
      "area": "",
      "hours": "05:00 – 20:00",
      "address": "Đường Lâm Văn Thạnh, Đà Lạt",
      "price": "150.000 – 200.000đ",
      "costNum": 200000,
      "desc": "0886 843 460. 150 vé 1 khu kèm nước 200 kèm xiên với bắn cung với nước 2 khu"
    },
    {
      "id": "f-1798023935284",
      "name": "Đồi yumonang",
      "category": "cat-1798021938386",
      "dish": "Săn mây",
      "badge": "",
      "area": "",
      "hours": "05:00 – 21:00",
      "address": "Lạc Dương, Lâm Đồng, Việt Nam",
      "price": "0đ",
      "costNum": 0,
      "desc": ""
    },
    {
      "id": "f-1798023768695",
      "name": "Mì Sườn Xá Xíu",
      "category": "lunch",
      "dish": "Mì sườn xá xíu",
      "badge": "",
      "area": "",
      "hours": "11:00 – 15:00",
      "address": "71 yersin, p.10, đà lạt",
      "price": "38.000 – 90.000đ",
      "costNum": 90000,
      "desc": "menu quán có Mì sườn xá xíu cay/cay vừa/ko cay 90k/tô, bánh nướng phô mai 38k, nước suối 10k. 71 yersin, p.10, đà lạt (trong bánh căn Phương)"
    },
    {
      "id": "f-1798023338238",
      "name": "Langbiang Land",
      "category": "cat-1798021938386",
      "dish": "Vui chơi",
      "badge": "",
      "area": "",
      "hours": "07:00 – 17:00",
      "address": "93A Bidoup, Đà Lạt, Lâm Đồng",
      "price": "155.000đ",
      "costNum": 155000,
      "desc": "0923 519 519"
    },
    {
      "id": "f-1798023250162",
      "name": "MONGO LAND",
      "category": "cat-1798021938386",
      "dish": "Vui chơi",
      "badge": "",
      "area": "",
      "hours": "07:00 – 17:00",
      "address": "Tổ 16 Thôn 1 Tà Nung - Đà Lạt",
      "price": "120.000đ",
      "costNum": 120000,
      "desc": "CB vé + trò chơi : 120k/ng\nCB vé + trò chơi + nước: 140k/ng"
    },
    {
      "id": "f-1797947916337",
      "name": "Sau Nhà Nướng & Chill",
      "category": "breakfast",
      "dish": "nướng order",
      "badge": "",
      "area": "Xuân  Hương",
      "hours": "16:00 – 23:00",
      "address": "90 Hoàng Hoa Thám, Xuân  Hương, Đà Lạt",
      "price": "100.000 – 500.000đ",
      "costNum": 500000,
      "desc": "0988.831.480"
    },
    {
      "id": "f-1797947771976",
      "name": "BBQ Garden Đà Lạt",
      "category": "breakfast",
      "dish": "Buffet nướng",
      "badge": "",
      "area": "Cam Ly",
      "hours": "12:00 – 22:00",
      "address": "21 Hoàng Diệu phường Cam Ly thành phố Đà Lạt",
      "price": "269.000 – 339.000đ",
      "costNum": 65000,
      "desc": "Liên hệ đặt bàn: 0372179379 (zallo)"
    },
    {
      "id": "f-1797946689418",
      "name": "Nướng này nọ",
      "category": "dinner",
      "dish": "nướng bò, heo, sụn",
      "badge": "",
      "area": "",
      "hours": "07:00 – 21:00",
      "address": "hẻm 8 đường nguyễn du",
      "price": "299.000 – 899.000đ",
      "costNum": 65000,
      "desc": "combo từ 299.000 – 899.000đ"
    },
    {
      "id": "f-1797945716939",
      "name": "Mọ Tề BBQ",
      "category": "breakfast",
      "dish": "nướng",
      "badge": "",
      "area": "phường 4",
      "hours": "13:00 – 23:00",
      "address": "Số 1 Lê Hồng Phong, phường 4, Đà Lạt, Lâm Đồng",
      "price": "50.000 – 300.000đ",
      "costNum": 65000,
      "desc": ""
    },
    {
      "id": "f-1797937210540",
      "name": "KALACÁ  Đà Lạt",
      "category": "lunch",
      "dish": "Lẩu cá tầm",
      "badge": "",
      "area": "",
      "hours": "09:00 – 22:00",
      "address": "7A, Huỳnh Thúc Kháng Đà Lạt",
      "price": "300.000 – 500.000đ",
      "costNum": 400000,
      "desc": "bắt cá cân kí, chọn cách nấu"
    },
    {
      "id": "f-1797936775777",
      "name": "Lẩu tôm bầu đà lạt",
      "category": "dinner",
      "dish": "Lẩu bò, tôm, chạo tôm",
      "badge": "",
      "area": "Xuân Hương",
      "hours": "11:00 - 13h:30 // 16:00 - 23:00",
      "address": "287/35 Phan Đình Phùng, Phường Xuân Hương, Đà Lạt",
      "price": "39.000 – 399.000đ",
      "costNum": 500,
      "desc": "0868.75.57.94 - 07722.77723"
    },
    {
      "id": "f-1797779623322",
      "name": "Bánh căn cô chín",
      "category": "breakfast",
      "dish": "trứng cút, trứng gà, trứng vịt",
      "badge": "",
      "area": "",
      "hours": "07:00 – 21:00",
      "address": "2/35 phạm ngũ lão,p3 đà lạt",
      "price": "25.000 – 30.000đ",
      "costNum": 60000,
      "desc": "2/35 phạm ngũ lão/ lô 15 hẻm 36,p3 đà lạt"
    },
    {
      "id": "f-1797779141738",
      "name": "Tiệm gà tuktuk",
      "category": "lunch",
      "dish": "gà nướng xốt tiêu xanh 259-349k , gà nướng cơm lam 349-555k, set bbq 599k,",
      "badge": "",
      "area": "",
      "hours": "07:00 – 21:00",
      "address": "39 trần đại nghĩa, đà lạt",
      "price": "250.000 – 600.000đ",
      "costNum": 650000,
      "desc": "https://www.tiktok.com/@anhbangatuktukdalat/video/7651927590474648852?lang=en&q=ti%E1%BB%87m%20g%C3%A0%20tuktuk&t=1797778835219"
    },
    {
      "id": "f-1797778674678",
      "name": "Sữa cô lan",
      "category": "snack",
      "dish": "Sữa, hột gà, cacao",
      "badge": "",
      "area": "xuân hương",
      "hours": "17:00 – 24:00",
      "address": "82a nguyễn chí thanh, xuân hương",
      "price": "10.000 – 20.000đ",
      "costNum": 60000,
      "desc": ""
    },
    {
      "id": "f-1797778582611",
      "name": "Chè Long Nga",
      "category": "snack",
      "dish": "chè",
      "badge": "",
      "area": "lâm viên",
      "hours": "12:00 – 22:00",
      "address": "209  bùi thị xuân, lâm viên",
      "price": "50.000 – 80.000đ",
      "costNum": 65000,
      "desc": ""
    },
    {
      "id": "f-1797778473438",
      "name": "Bánh tráng nướng cô hiệp",
      "category": "snack",
      "dish": "Bánh tráng nướng, thịt nướng",
      "badge": "",
      "area": "cam ly",
      "hours": "14:30 – 23:00",
      "address": "337 hai bà trưng, cam ly",
      "price": "100.000đ",
      "costNum": 0,
      "desc": ""
    },
    {
      "id": "f-1797777003001",
      "name": "Lẩu mực lá é nẫu ơi",
      "category": "lunch",
      "dish": "Lẩu mực lá é",
      "badge": "",
      "area": "",
      "hours": "11:00 – 21:00",
      "address": "91 đường hai bà trưng, cam ly",
      "price": "50.000 – 80.000đ",
      "costNum": 65000,
      "desc": ""
    },
    {
      "id": "f-1797776700134",
      "name": "Cà ri  chà  2",
      "category": "dinner",
      "dish": "Cà ri",
      "badge": "",
      "area": "",
      "hours": "16:00 – 21:00",
      "address": "3/3 bà triệu, xuân hương",
      "price": "50.000 – 80.000đ",
      "costNum": 65000,
      "desc": ""
    },
    {
      "id": "f-1797775286736",
      "name": "Sữa chua Quyên",
      "category": "snack",
      "dish": "flan, rau câu",
      "badge": "",
      "area": "75 ngô quyền, cam ly",
      "hours": "08:00 – 21:00",
      "address": "75 ngô quyền, cam ly",
      "price": "5.000 – 10.000đ",
      "costNum": 5,
      "desc": ""
    },
    {
      "id": "f-1797774431288",
      "name": "Kem Phụng",
      "category": "snack",
      "dish": "kem bơ",
      "badge": "",
      "area": "Xuân hương",
      "hours": "09:00 – 23:00",
      "address": "97A nguyễn văn trỗi, xuân hương",
      "price": "30.000 – 50.000đ",
      "costNum": 40,
      "desc": "CN1: Lầu 2 chợ đà lạt\nCN2: 97A nguyễn văn trỗi, xuân hương"
    },
    {
      "id": "f-1797774250043",
      "name": "Bánh đúc -  chè mè đen",
      "category": "snack",
      "dish": "Bánh đúc -  chè mè đen",
      "badge": "",
      "area": "215 phan đình phùng, xuân hương",
      "hours": "14:00 – 19:00",
      "address": "215 phan đình phùng, xuân hương",
      "price": "10.000 – 20.000đ",
      "costNum": 20,
      "desc": ""
    },
    {
      "id": "f1",
      "name": "Phở Bò Gia Truyền Bát Đàn",
      "dish": "Phở bò tái chín / tái nạm",
      "category": "breakfast",
      "area": "Hoàn Kiếm",
      "address": "49 Bát Đàn, Hoàn Kiếm",
      "hours": "06:00 – 10:00 | 18:00 – 20:30",
      "price": "55.000 – 75.000đ",
      "costNum": 65000,
      "badge": "Huyền thoại Phố Cổ",
      "desc": "Nước dùng ninh xương ngọt thanh, thịt bò mềm thơm. Trải nghiệm xếp hàng tự phục vụ rất đặc trưng Hà Nội."
    },
    {
      "id": "f2",
      "name": "Phở Thìn 13 Lò Đúc",
      "dish": "Phở bò tái lăn nhiều hành",
      "category": "breakfast",
      "area": "Hai Bà Trưng",
      "address": "13 Lò Đúc, Hai Bà Trưng",
      "hours": "06:00 – 20:30",
      "price": "70.000 – 90.000đ",
      "costNum": 80000,
      "badge": "Đậm vị đặc trưng",
      "desc": "Thịt bò xào tỏi gừng trên lửa lớn cho mùi thơm ngậy, phủ ngập hành lá xanh mướt. Chỉ bán duy nhất món tái lăn."
    },
    {
      "id": "f3",
      "name": "Phở Gà Nguyệt",
      "dish": "Phở gà trộn / phở gà nước đùi",
      "category": "dinner",
      "area": "Hoàn Kiếm",
      "address": "5B Phủ Doãn, Hoàn Kiếm",
      "hours": "06:30 – 13:00 | 17:00 – 00:00",
      "price": "50.000 – 85.000đ",
      "costNum": 65000,
      "badge": "Michelin Bib Gourmand",
      "desc": "Thịt gà ta da giòn béo ngậy, đặc biệt món phở gà trộn xì dầu đậm đà cực kỳ được lòng thực khách."
    },
    {
      "id": "f4",
      "name": "Bún Chả Hương Liên",
      "dish": "Bún chả Obama & Nem cua bể",
      "category": "breakfast",
      "area": "Hai Bà Trưng",
      "address": "24 Lê Văn Hưu, Hai Bà Trưng",
      "hours": "08:00 – 20:00",
      "price": "50.000 – 90.000đ",
      "costNum": 80000,
      "badge": "Nổi tiếng quốc tế",
      "desc": "Quán bún chả cựu Tổng thống Obama từng ghé. Chả miếng và chả băm nướng than thơm, nem hải sản giòn tan."
    },
    {
      "id": "f5",
      "name": "Bún Chả Đắc Kim",
      "dish": "Bún chả truyền thống Phố Cổ",
      "category": "breakfast",
      "area": "Hoàn Kiếm",
      "address": "1 Hàng Mành, Hoàn Kiếm",
      "hours": "09:00 – 21:00",
      "price": "60.000 – 100.000đ",
      "costNum": 80000,
      "badge": "Michelin Bib Gourmand",
      "desc": "Suất bún chả siêu đầy đặn, thịt nướng mềm thấm vị, nước mắm chua ngọt vừa miệng ngay trung tâm phố cổ."
    },
    {
      "id": "f6",
      "name": "Chả Cá Thăng Long",
      "dish": "Chả cá Lăng Lã Vọng",
      "category": "dinner",
      "area": "Hoàn Kiếm",
      "address": "6B Đường Thành, Hoàn Kiếm",
      "hours": "10:30 – 14:00 | 17:00 – 21:00",
      "price": "175.000 – 220.000đ",
      "costNum": 200000,
      "badge": "Michelin Selected",
      "desc": "Cá lăng tươi ướp riềng mẻ nướng vàng, đảo nóng trên chảo cùng thì là, hành hoa; ăn kèm bún, lạc rang và mắm tôm đánh bông."
    },
    {
      "id": "f7",
      "name": "Bún Thang Bà Đức",
      "dish": "Bún thang cổ truyền",
      "category": "breakfast",
      "area": "Hoàn Kiếm",
      "address": "48 Cầu Gỗ, Hoàn Kiếm",
      "hours": "18:00 – 22:00",
      "price": "55.000 – 75.000đ",
      "costNum": 65000,
      "badge": "Tinh hoa Hà Thành",
      "desc": "Bát bún cầu kỳ với trứng tráng mỏng, giò lụa, thịt gà, nấm hương, củ cải dầm và chút mắm tôm tạo vị ngọt sâu."
    },
    {
      "id": "f8",
      "name": "Phở Cuốn Hưng Bền / Hương Mai",
      "dish": "Phở cuốn & Phở chiên phồng",
      "category": "lunch",
      "area": "Ba Đình",
      "address": "118 Trấn Vũ & 25 Ngũ Xã, Ba Đình",
      "hours": "09:00 – 22:30",
      "price": "70.000 – 120.000đ",
      "costNum": 95000,
      "badge": "Đặc sản Hồ Trúc Bạch",
      "desc": "Bánh phở tươi cuộn thịt bò xào và rau thơm chấm mắm chua ngọt; phở chiên phồng giòn rụm sốt bò cải ngọt."
    },
    {
      "id": "f9",
      "name": "Xôi Yến",
      "dish": "Xôi xéo thập cẩm (thịt kho, pate, gà xé)",
      "category": "lunch",
      "area": "Hoàn Kiếm",
      "address": "35B Nguyễn Hữu Huân, Hoàn Kiếm",
      "hours": "06:00 – 23:00",
      "price": "40.000 – 70.000đ",
      "costNum": 55000,
      "badge": "Đông khách cả ngày",
      "desc": "Hạt xôi dẻo tơi phủ đỗ xanh nghiền mịn, hành phi vàng ruộm tự làm, kết hợp đa dạng topping nóng hổi."
    },
    {
      "id": "f10",
      "name": "Bánh Cuốn Bà Hoành",
      "dish": "Bánh cuốn Thanh Trì chả quế",
      "category": "lunch",
      "area": "Hai Bà Trưng",
      "address": "66 Tô Hiến Thành, Hai Bà Trưng",
      "hours": "06:00 – 20:00",
      "price": "40.000 – 65.000đ",
      "costNum": 50000,
      "badge": "Gia truyền 70+ năm",
      "desc": "Bánh cuốn tráng mỏng mướt, không nhân hoặc nhân thịt mộc nhĩ, ăn kèm chả quế thơm và nước chấm có tinh dầu cà cuống."
    },
    {
      "id": "f11",
      "name": "Nhà hàng Tầm Vị",
      "dish": "Mâm cơm gia đình Bắc Bộ",
      "category": "dinner",
      "area": "Ba Đình",
      "address": "4B Yên Thế, Ba Đình",
      "hours": "11:00 – 14:30 | 17:00 – 21:00",
      "price": "250.000 – 400.000đ/người",
      "costNum": 300000,
      "badge": "1 Sao Michelin",
      "desc": "Không gian nhà gỗ cổ kính hoài niệm. Thực đơn hơn 100 món cơm Bắc: chả ốc, cá kho tộ, canh cua cà pháo, trứng rán."
    },
    {
      "id": "f12",
      "name": "Quán Ăn Ngon",
      "dish": "Ẩm thực truyền thống 3 miền",
      "category": "dinner",
      "area": "Hoàn Kiếm",
      "address": "18 Phan Bội Châu, Hoàn Kiếm",
      "hours": "06:30 – 22:00",
      "price": "150.000 – 280.000đ/người",
      "costNum": 200000,
      "badge": "Michelin Bib Gourmand",
      "desc": "Rất phù hợp gia đình/nhóm đông muốn thử nhiều đặc sản Việt Nam trong biệt thự Pháp cổ thoáng đẹp."
    },
    {
      "id": "f13",
      "name": "Bún Đậu Mắm Tôm Cô Tuyến",
      "dish": "Bún đậu chả cốm, dồi sụn, thịt chân giò",
      "category": "lunch",
      "area": "Hoàn Kiếm",
      "address": "Ngõ 31 Hàng Khay, Hoàn Kiếm",
      "hours": "10:00 – 21:00",
      "price": "55.000 – 85.000đ",
      "costNum": 70000,
      "badge": "Chuẩn vị ngõ cổ",
      "desc": "Đậu Mơ rán vàng giòn ngoài mềm trong, chả cốm dẻo thơm, mắm tôm pha quất ớt đánh sủi bọt."
    },
    {
      "id": "f14",
      "name": "Cà phê Giảng & Cà phê Đinh",
      "dish": "Cà phê trứng huyền thoại",
      "category": "cafe",
      "area": "Hoàn Kiếm",
      "address": "39 Nguyễn Hữu Huân / 13 Đinh Tiên Hoàng",
      "hours": "07:00 – 22:00",
      "price": "35.000 – 50.000đ",
      "costNum": 40000,
      "badge": "Must-try Hà Nội",
      "desc": "Lớp kem trứng đánh bông mịn béo ngậy không tanh, hòa quyện cà phê phin đậm đà. Cà phê Đinh có ban công nhìn thẳng Hồ Gươm."
    },
    {
      "id": "f15",
      "name": "Kem Tràng Tiền & Chè 4 Mùa",
      "dish": "Kem cốm, kem đậu xanh & Chè sen nhãn",
      "category": "snack",
      "area": "Hoàn Kiếm",
      "address": "35 Tràng Tiền / 4 Hàng Cân, Hoàn Kiếm",
      "hours": "08:00 – 22:30",
      "price": "15.000 – 35.000đ",
      "costNum": 30000,
      "badge": "Ăn vặt biểu tượng",
      "desc": "Đứng ăn kem cốm ngay sân Tràng Tiền là nét văn hóa thú vị. Chè 4 Mùa nổi tiếng chè sen, bánh trôi tàu nóng mùa đông."
    },
    {
      "id": "f16",
      "name": "Cháo Sườn Sụn Huyền Anh & Nộm Long Vi Dung",
      "dish": "Cháo sườn quẩy ruốc & Nộm bò khô",
      "category": "snack",
      "area": "Hoàn Kiếm",
      "address": "14 Đồng Xuân / 23 Hồ Hoàn Kiếm",
      "hours": "11:00 – 23:00",
      "price": "35.000 – 55.000đ",
      "costNum": 45000,
      "badge": "Ăn đêm Phố Cổ",
      "desc": "Cháo bột gạo xay nhuyễn ninh sườn sụn nóng hổi cho đêm đông; nộm đu đủ bò khô gân giòn chua cay cực cuốn."
    }
  ],
  "transport": {
    "motorbike": [
      {
        "id": "tr-1797758057442",
        "name": "Thuê xe Trí An",
        "area": "38 triệu việt vương,p3, đà lạt",
        "types": "Xe số, xe ga",
        "priceLabel": "80.000-120.000",
        "dailyCost": 150000,
        "deposit": "0903191216",
        "highlights": [
          "giao tận nơi, 24/7"
        ],
        "tip": ""
      },
      {
        "id": "m1",
        "name": "MOTOGO Hà Nội",
        "area": "Phố Cổ (Hoàn Kiếm) & Gần Sân bay Nội Bài",
        "types": "Honda Wave, Vision, Air Blade, Winner X",
        "priceLabel": "130.000 – 200.000đ / ngày",
        "dailyCost": 150000,
        "deposit": "Miễn cọc nếu có vé máy bay khứ hồi (hoặc cọc 1–3 triệu)",
        "highlights": [
          "Xe đời mới, bảo dưỡng định kỳ theo hệ thống chuyên nghiệp",
          "Hỗ trợ giao & nhận xe tận khách sạn Phố Cổ (phí nhẹ ~20–40k)",
          "Tặng kèm 2 mũ bảo hiểm chuẩn, áo mưa, giá đỡ điện thoại"
        ],
        "tip": "Đặt trước 1–2 ngày vào dịp cuối tuần/lễ để giữ dòng xe tay ga mới."
      },
      {
        "id": "m2",
        "name": "13535 Motorbike Rental",
        "area": "32 Ngõ Huyện, Hoàn Kiếm (ngay gần Nhà Thờ Lớn)",
        "types": "Xe số Wave/Sirius, Xe ga Vision/Lead/NVX, Xe côn tay",
        "priceLabel": "120.000 – 180.000đ / ngày",
        "dailyCost": 140000,
        "deposit": "CCCD/Hộ chiếu + cọc thỏa thuận linh hoạt",
        "highlights": [
          "Vị trí siêu thuận tiện ngay trung tâm Phố Cổ",
          "Đánh giá rất cao từ cả khách Việt lẫn khách quốc tế",
          "Hỗ trợ đổi xe nhanh nếu gặp sự cố trên đường"
        ],
        "tip": "Thuê từ 3 ngày trở lên thường được giảm 10–15% giá thuê."
      },
      {
        "id": "m3",
        "name": "Gia Hưng / Tigit Motorbikes",
        "area": "Hoàn Kiếm & Cầu Giấy",
        "types": "Xe ga đi phố, Honda CB150X / XR150 đi phượt ngoại thành",
        "priceLabel": "130.000 – 350.000đ / ngày",
        "dailyCost": 160000,
        "deposit": "CCCD + GPLX A1/A2",
        "highlights": [
          "Rất phù hợp nếu kết hợp đi Ba Vì, Tam Đảo, Đường Lâm, Ninh Bình",
          "Có sẵn dây buộc hành lý, hộp đồ cho khách đi phượt",
          "Hợp đồng rõ ràng, minh bạch phụ phí"
        ],
        "tip": "Nhớ quay video 360° tình trạng vỏ xe và kiểm tra phanh, đèn trước khi ký nhận."
      }
    ],
    "car": [
      {
        "id": "c1",
        "name": "Mioto (App thuê ô tô tự lái)",
        "area": "Phủ khắp các quận Hà Nội & giao tận Sân bay Nội Bài",
        "types": "4–5 chỗ (VF5, Accent, Mazda 3) & 7 chỗ (Xpander, Veloz, Carnival)",
        "priceLabel": "700.000 – 1.500.000đ / ngày",
        "dailyCost": 900000,
        "deposit": "CCCD gắn chip + GPLX B1/B2 + cọc 10–15 triệu (hoặc xe máy)",
        "highlights": [
          "Xem trước ảnh xe thật, đánh giá chủ xe và giá niêm yết rõ ràng",
          "Có gói bảo hiểm chuyến đi giúp yên tâm hơn khi tự lái",
          "Tiện nhất cho gia đình đi ngoại thành (Bát Tràng, Ba Vì, Ninh Bình)"
        ],
        "tip": "Trong khu Phố Cổ đường nhỏ và ít chỗ đỗ ô tô, chỉ nên thuê tự lái vào những ngày đi xa."
      },
      {
        "id": "c2",
        "name": "BonbonCar / Chungxe Tự lái",
        "area": "Trung tâm Hà Nội & Sân bay Nội Bài",
        "types": "Sedan, SUV 5–7 chỗ đời 2022–2025",
        "priceLabel": "750.000 – 1.400.000đ / ngày",
        "dailyCost": 950000,
        "deposit": "Thủ tục online nhanh gọn, có bảo hiểm thân vỏ",
        "highlights": [
          "Giao nhận xe tận khách sạn hoặc sảnh sân bay",
          "Phù hợp thuê theo gói cuối tuần hoặc 3–4 ngày",
          "Hỗ trợ kỹ thuật 24/7"
        ],
        "tip": "Kiểm tra giới hạn số km/ngày (thường 250–300km/ngày) trước khi chốt hợp đồng."
      },
      {
        "id": "c3",
        "name": "Đưa đón Sân bay Nội Bài & Nội đô (Xanh SM / Grab / Bus 86)",
        "area": "Sân bay Nội Bài ↔ Phố Cổ (~30km, 40–50 phút)",
        "types": "Xe điện Xanh SM, GrabCar, Xe ghép sân bay, Bus Express 86",
        "priceLabel": "45.000đ (Bus 86) | 250.000 – 350.000đ (Xe riêng 4 chỗ)",
        "dailyCost": 300000,
        "deposit": "Không cần cọc",
        "highlights": [
          "Bus 86 (màu cam): 45.000đ/vé, có wifi & chỗ để vali to, chạy thẳng Bờ Hồ & Ga Hà Nội",
          "Taxi Xanh SM / Xe đưa đón đặt trước: ~250k chiều đi sân bay, ~320k chiều đón về phố cổ",
          "Di chuyển quanh Phố Cổ bằng Xanh SM Bike/Car cực tiện, không lo tìm bãi đỗ"
        ],
        "tip": "Đi nhóm 3–4 người thì đặt xe riêng 4 chỗ (~300k) vừa nhanh vừa kinh tế."
      }
    ],
    "coach": [
      {
        "id": "b1",
        "name": "Thuê xe hợp đồng du lịch 16 – 45 chỗ & Limousine (Ngọc Minh / Đông A)",
        "area": "Phục vụ đoàn du lịch, công ty, gia đình lớn tại Hà Nội",
        "types": "Limousine Dcar 9–11 chỗ, Ford Transit/Solati 16 chỗ, Hyundai County 29 chỗ, Universe 45 chỗ",
        "priceLabel": "1.600.000 – 4.000.000đ / ngày (đã gồm tài xế & xăng)",
        "dailyCost": 1800000,
        "deposit": "Đặt cọc 20–30% giữ xe, xuất hóa đơn VAT nếu cần",
        "highlights": [
          "Xe 16 chỗ City Tour Hà Nội (100km/ngày): ~1.5 – 1.8 triệu/ngày",
          "Xe 29 chỗ: ~2.2 – 2.8 triệu/ngày | Xe 45 chỗ: ~3.2 – 4.0 triệu/ngày",
          "Limousine Dcar 9 chỗ ghế massage: ~2.0 – 2.5 triệu/ngày",
          "Tài xế thông thạo điểm đỗ xe khách gần Lăng Bác, Văn Miếu, Phố Cổ"
        ],
        "tip": "Xác nhận rõ giá đã bao gồm phí cao tốc, bến bãi đỗ xe và ăn nghỉ tài xế (nếu đi qua đêm) chưa."
      },
      {
        "id": "b2",
        "name": "Tuyến Hà Nội ↔ Ninh Bình / Hạ Long / Hải Phòng (Limousine đón Phố Cổ)",
        "area": "Đón trả tận khách sạn quận Hoàn Kiếm hoặc Nhà Hát Lớn",
        "types": "Tràng An Limousine, X.E Việt Nam (Ninh Bình) | Phúc Xuyên, Vân Đồn Xanh (Hạ Long) | Hải Phòng Travel",
        "priceLabel": "150.000 – 300.000đ / khách / lượt",
        "dailyCost": 300000,
        "deposit": "Đặt vé trực tuyến qua Vexere hoặc tổng đài nhà xe",
        "highlights": [
          "Hà Nội ↔ Ninh Bình: 1.5 – 2 tiếng (~150k – 200k/lượt), tần suất 1 tiếng/chuyến",
          "Hà Nội ↔ Hạ Long: 2.5 tiếng cao tốc (~240k – 300k/lượt), ghế ngả rộng rãi",
          "Hà Nội ↔ Hải Phòng: 1.5 tiếng (~230k – 260k/lượt)"
        ],
        "tip": "Chọn chuyến có dịch vụ trung chuyển trong Phố Cổ để đỡ tốn tiền taxi ra bến."
      },
      {
        "id": "b3",
        "name": "Tuyến Hà Nội ↔ Sapa / Hà Giang / Miền Trung (Giường nằm & Cabin VIP)",
        "area": "Bến xe Mỹ Đình, Nước Ngầm, Giáp Bát & Văn phòng Trần Quang Khải",
        "types": "Sao Việt, G8 Open Tour, HK Buslines (Sapa) | Bằng Phấn (Hà Giang) | Văn Minh (Nghệ An – Hà Tĩnh – Đà Nẵng)",
        "priceLabel": "280.000 – 550.000đ / khách / lượt",
        "dailyCost": 400000,
        "deposit": "Đặt sớm dịp cuối tuần/mùa du lịch",
        "highlights": [
          "Hà Nội ↔ Sapa: ~5.5 tiếng, xe Cabin đơn/đôi có rèm riêng, sạc USB, màn hình",
          "Nhà xe Văn Minh (tuyến Miền Trung): cực nổi tiếng về sạch sẽ, đúng giờ, không bắt khách dọc đường",
          "Gần khu vực Phố Cổ có nhiều văn phòng xe đón thẳng không cần ra tận bến Mỹ Đình"
        ],
        "tip": "Nếu đi xe đêm (22h00), nên chọn Cabin riêng hoặc giường tầng 1 giữa xe để êm và đỡ say."
      }
    ]
  },
  "hotels": [
    {
      "id": "h1",
      "name": "TTR Vincent Hotel",
      "tier": "budget",
      "tierLabel": "Tiết kiệm",
      "area": "Đà Lạt",
      "pricePerNight": 326000,
      "priceRange": "326.000đ/đêm",
      "address": "No. 26, Tran Le Street, Đà Lạt, Việt Nam",
      "distance": "",
      "amenities": [],
      "desc": ""
    },
    {
      "id": "h2",
      "name": "Solaria Hanoi Hotel",
      "tier": "mid",
      "tierLabel": "Tầm trung 4★",
      "area": "Hoàn Kiếm",
      "address": "22 Báo Khánh, Hoàn Kiếm",
      "distance": "Cách Hồ Gươm chỉ 150m (2 phút đi bộ)",
      "pricePerNight": 1550000,
      "priceRange": "1.300.000 – 1.850.000đ/đêm",
      "amenities": [
        "Sát Hồ Gươm",
        "Buffet sáng ngon",
        "Sky Bar tầng thượng"
      ],
      "desc": "Vị trí kim cương đi bộ vài bước ra Bờ Hồ và Nhà Thờ Lớn. Phòng mới, sạch sẽ, nhân viên nhiệt tình."
    },
    {
      "id": "h3",
      "name": "La Siesta Classic Mã Mây",
      "tier": "mid",
      "tierLabel": "Boutique 4★+",
      "area": "Hoàn Kiếm",
      "address": "94 Mã Mây, Hoàn Kiếm",
      "distance": "Cách Hồ Gươm ~500m, sát Tạ Hiện",
      "pricePerNight": 1950000,
      "priceRange": "1.700.000 – 2.300.000đ/đêm",
      "amenities": [
        "Dịch vụ Top Hà Nội",
        "Spa & Nhà hàng Red Bean",
        "Phòng cách âm tốt"
      ],
      "desc": "Thương hiệu boutique hotel cực kỳ nổi tiếng tại Hà Nội về độ chỉn chu, phòng sang trọng mang hơi thở cổ điển."
    },
    {
      "id": "h4",
      "name": "Tirant Hotel Hanoi",
      "tier": "mid",
      "tierLabel": "Tầm trung 4★",
      "area": "Hoàn Kiếm",
      "address": "38 Gia Ngư, Hoàn Kiếm",
      "distance": "Cách Hồ Gươm ~300m, gần Múa Rối Nước",
      "pricePerNight": 1400000,
      "priceRange": "1.200.000 – 1.700.000đ/đêm",
      "amenities": [
        "Hồ bơi sân thượng",
        "Phòng gia đình",
        "Gần chợ đêm"
      ],
      "desc": "Rất tiện cho gia đình có trẻ nhỏ nhờ có hồ bơi trên cao và gần Nhà hát Múa Rối Nước Thăng Long."
    },
    {
      "id": "h5",
      "name": "The Oriental Jade Hotel",
      "tier": "upscale",
      "tierLabel": "Cao cấp 5★ Boutique",
      "area": "Hoàn Kiếm",
      "address": "92–94 Hàng Trống, Hoàn Kiếm",
      "distance": "Cách Hồ Gươm & Nhà Thờ Lớn 200m",
      "pricePerNight": 3100000,
      "priceRange": "2.800.000 – 3.800.000đ/đêm",
      "amenities": [
        "Bể bơi vô cực view Nhà Thờ",
        "Sixteen Sky Bar",
        "Spa 5 sao"
      ],
      "desc": "Khách sạn 5 sao boutique đẹp mê ly với bể bơi tầng thượng nhìn toàn cảnh Phố Cổ và Nhà Thờ Lớn."
    },
    {
      "id": "h6",
      "name": "InterContinental Hanoi Westlake",
      "tier": "luxury",
      "tierLabel": "Sang trọng 5★",
      "area": "Tây Hồ",
      "address": "5 Từ Hoa, Tây Hồ",
      "distance": "Trên mặt nước Hồ Tây, cách Phố Cổ ~4km",
      "pricePerNight": 4200000,
      "priceRange": "3.800.000 – 5.200.000đ/đêm",
      "amenities": [
        "Biệt thự nổi trên Hồ Tây",
        "Sunset Bar cực chill",
        "Yên tĩnh nghỉ dưỡng"
      ],
      "desc": "Trải nghiệm nghỉ dưỡng đẳng cấp ngay giữa lòng Hà Nội, đón hoàng hôn Hồ Tây đẹp bậc nhất tại Sunset Bar."
    },
    {
      "id": "h7",
      "name": "Sofitel Legend Metropole Hanoi",
      "tier": "luxury",
      "tierLabel": "Di sản 5★+",
      "area": "Hoàn Kiếm",
      "address": "15 Ngô Quyền, Hoàn Kiếm",
      "distance": "Cách Hồ Gươm & Nhà Hát Lớn 300m",
      "pricePerNight": 7200000,
      "priceRange": "6.500.000 – 9.000.000đ/đêm",
      "amenities": [
        "Di sản Pháp hơn 120 năm",
        "Hầm tránh bom lịch sử",
        "Ẩm thực tinh hoa"
      ],
      "desc": "Biểu tượng khách sạn sang trọng bậc nhất Việt Nam, nơi từng đón tiếp nhiều nguyên thủ và danh nhân thế giới."
    },
    {
      "id": "h8",
      "name": "Lotte Hotel Hanoi",
      "tier": "upscale",
      "tierLabel": "Cao cấp 5★",
      "area": "Ba Đình",
      "address": "54 Liễu Giai, Ba Đình",
      "distance": "Gần Lăng Bác & Hồ Tây (~3km tới Hồ Gươm)",
      "pricePerNight": 3400000,
      "priceRange": "3.000.000 – 4.200.000đ/đêm",
      "amenities": [
        "View toàn cảnh từ tầng 38–65",
        "Đài quan sát Sky Walk",
        "TTTM bên dưới"
      ],
      "desc": "Lựa chọn lý tưởng nếu thích khách sạn cao tầng hiện đại, tầm nhìn toàn thành phố và gần trung tâm mua sắm."
    },
    {
      "id": "h9",
      "name": "Homestay / Căn hộ Studio Hồ Tây (Khu Quảng An – Trích Sài)",
      "tier": "homestay",
      "tierLabel": "Homestay / Căn hộ",
      "area": "Tây Hồ",
      "address": "Đường Trích Sài / Quảng An, Tây Hồ",
      "distance": "Sát bờ Hồ Tây, cách Phố Cổ ~4.5km",
      "pricePerNight": 950000,
      "priceRange": "750.000 – 1.300.000đ/đêm",
      "amenities": [
        "Bếp tự nấu & ban công",
        "View hồ thoáng đãng",
        "Hợp cặp đôi / nhóm bạn"
      ],
      "desc": "Không gian riêng tư, nhiều quán cà phê đẹp và nhà hàng quốc tế xung quanh, buổi sáng đạp xe quanh hồ cực thích."
    }
  ],
  "packingChecklist": [
    {
      "id": "p1",
      "text": "CCCD gắn chip / Hộ chiếu & Bằng lái xe (nếu thuê xe máy/ô tô)",
      "done": false
    },
    {
      "id": "p2",
      "text": "Giày thể thao đi bộ êm chân (Phố Cổ & Lăng Bác đi bộ khá nhiều)",
      "done": false
    },
    {
      "id": "p3",
      "text": "Áo khoác ấm / áo len mỏng & khăn choàng (Mùa đông tháng 12 Hà Nội ~14–22°C)",
      "done": false
    },
    {
      "id": "p4",
      "text": "Trang phục lịch sự, kín đáo để viếng Lăng Bác & vào chùa/Văn Miếu",
      "done": false
    },
    {
      "id": "p5",
      "text": "Sạc dự phòng, ô gấp nhỏ (đề phòng mưa phùn nhẹ)",
      "done": false
    },
    {
      "id": "p6",
      "text": "Tiền mặt lẻ (~500k–1tr) cho quán ăn vỉa hè, trà chanh, gửi xe (quán lớn có QR)",
      "done": false
    },
    {
      "id": "p7",
      "text": "Đặt trước vé Múa Rối Nước, bàn Tầm Vị & xe Limousine nếu đi cuối tuần",
      "done": false
    }
  ],
  "localTips": [
    {
      "id": "tip-1",
      "title": "Lịch mở cửa cần nhớ",
      "text": "Lăng Bác đóng cửa Thứ 2 & Thứ 6 (chỉ mở buổi sáng). Các bảo tàng lớn (Dân tộc học, Mỹ thuật) thường đóng cửa Thứ 2."
    },
    {
      "id": "tip-2",
      "title": "Phố đi bộ cuối tuần",
      "text": "Từ 19:00 Thứ 6 đến 24:00 Chủ nhật, khu quanh Hồ Gươm cấm xe máy/ô tô. Nếu ở khách sạn trong lõi phố đi bộ, nhớ báo xe thả ở rìa ngoài."
    },
    {
      "id": "tip-3",
      "title": "Thời tiết tháng 12 ở Hà Nội",
      "text": "Đang là mùa đông se lạnh (15–22°C), khô ráo hoặc có gió mùa nhẹ — thời điểm đẹp nhất trong năm để ăn phở nóng, lẩu riêu cua, uống cà phê trứng!"
    },
    {
      "id": "tip-4",
      "title": "Mẹo đi lại thông minh",
      "text": "Đi trong Phố Cổ nên đi bộ hoặc đặt Xanh SM/Grab để khỏi lo tìm chỗ gửi xe. Đi Bát Tràng, Hồ Tây, Cầu Giấy thì thuê xe máy cực linh hoạt."
    }
  ]
};
