// ============================================================================
// DỮ LIỆU GỐC - HÀ NỘI TRAVEL PLANNER (Xuất từ Web App lúc 13:59:40 13/12/2026)
// Thay thế file data.js trên GitHub repository để cập nhật cho mọi thiết bị!
// ============================================================================

const DATA_VERSION = "2026-12-13-06:59:40";

const HANOI_DATA = {
  "tripMeta": {
    "badge": "HN",
    "title": "Hà Nội Travel Planner",
    "subtitle": "Lịch trình · Ẩm thực · Thuê xe & Xe khách · Khách sạn · Sửa trực tiếp & Đồng bộ GitHub",
    "destination": "Hà Nội"
  },
  "defaultTripDays": 3,
  "dayThemes": {
    "1": "Phố Cổ, Hồ Gươm & Di tích trung tâm",
    "2": "Di sản Ba Đình, Văn Miếu & Hoàng hôn Hồ Tây",
    "3": "Làng gốm Bát Tràng, Bảo tàng & Múa Rối Nước",
    "4": "Mua đặc sản, Cơm Bắc Michelin & Cà phê chill",
    "5": "Ngoại ô Hà Nội / Day-trip mở rộng"
  },
  "defaultItinerary": [
    {
      "id": "d1-1",
      "day": 1,
      "time": "08:00",
      "category": "food",
      "title": "Ăn sáng Phở Bò Gia Truyền",
      "area": "Hoàn Kiếm",
      "cost": 55000,
      "address": "49 Bát Đàn, Hoàn Kiếm, Hà Nội",
      "note": "Quán phở xếp hàng tự bưng trứ danh. Nên gọi tái nạm hoặc tái chín, thêm quẩy giòn.",
      "done": false
    },
    {
      "id": "d1-2",
      "day": 1,
      "time": "09:30",
      "title": "Hồ Hoàn Kiếm, Cầu Thê Húc & Đền Ngọc Sơn",
      "category": "sightseeing",
      "area": "Hoàn Kiếm",
      "address": "Phố Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội",
      "cost": 50000,
      "note": "Biểu tượng trái tim Thủ đô. Vé vào Đền Ngọc Sơn ~50.000đ/người lớn.",
      "done": false
    },
    {
      "id": "d1-3",
      "day": 1,
      "time": "11:00",
      "title": "Thưởng thức Cà phê Trứng Giảng",
      "category": "cafe",
      "area": "Hoàn Kiếm",
      "address": "39 Nguyễn Hữu Huân, Hoàn Kiếm, Hà Nội",
      "cost": 40000,
      "note": "Đi sâu vào con ngõ nhỏ cổ kính, gọi cà phê trứng nóng (hợp trời se lạnh) hoặc trứng đá.",
      "done": false
    },
    {
      "id": "d1-4",
      "day": 1,
      "time": "12:30",
      "title": "Ăn trưa Bún Chả Hương Liên (hoặc Đắc Kim)",
      "category": "food",
      "area": "Hai Bà Trưng",
      "address": "24 Lê Văn Hưu, Hai Bà Trưng, Hà Nội",
      "cost": 80000,
      "note": "Combo Bún chả + Nem cua bể giòn. Nếu ở gần Phố Cổ có thể chọn Bún chả Đắc Kim (1 Hàng Mành).",
      "done": false
    },
    {
      "id": "d1-5",
      "day": 1,
      "time": "14:30",
      "title": "Tham quan Di tích Nhà tù Hỏa Lò",
      "category": "sightseeing",
      "area": "Hoàn Kiếm",
      "address": "1 Hỏa Lò, Hoàn Kiếm, Hà Nội",
      "cost": 100000,
      "note": "Vé vào 50.000đ + rất nên thuê tai nghe thuyết minh tự động 50.000đ để nghe câu chuyện lịch sử cực cuốn.",
      "done": false
    },
    {
      "id": "d1-6",
      "day": 1,
      "time": "16:45",
      "title": "Nhà Thờ Lớn Hà Nội & Trà chanh phố Ấu Triệu",
      "category": "cafe",
      "area": "Hoàn Kiếm",
      "address": "40 Nhà Chung, Hoàn Kiếm, Hà Nội",
      "cost": 40000,
      "note": "Check-in kiến trúc Gothic cổ kính lúc chiều muộn, ngồi ghế nhựa uống trà chanh, ăn nem chua rán.",
      "done": false
    },
    {
      "id": "d1-7",
      "day": 1,
      "time": "19:00",
      "title": "Ăn tối Chả Cá Thăng Long",
      "category": "food",
      "area": "Hoàn Kiếm",
      "address": "6B Đường Thành, Hoàn Kiếm, Hà Nội",
      "cost": 200000,
      "note": "Cá lăng nướng nghệ xào cùng thì là, hành hoa tại bàn, ăn với bún, lạc rang và mắm tôm.",
      "done": false
    },
    {
      "id": "d1-8",
      "day": 1,
      "time": "20:45",
      "title": "Kem Tràng Tiền, Phố đi bộ Hồ Gươm & Phố bia Tạ Hiện",
      "category": "nightlife",
      "area": "Hoàn Kiếm",
      "address": "35 Tràng Tiền & Phố Tạ Hiện, Hoàn Kiếm",
      "cost": 120000,
      "note": "Thứ 6 – Chủ nhật có Phố đi bộ & Chợ đêm Hàng Đào. Trời lạnh ăn kem cốm Tràng Tiền cực đã!",
      "done": false
    },
    {
      "id": "d2-1",
      "day": 2,
      "time": "07:30",
      "title": "Viếng Lăng Bác, Quảng trường Ba Đình & Chùa Một Cột",
      "category": "sightseeing",
      "area": "Ba Đình",
      "address": "2 Hùng Vương, Ba Đình, Hà Nội",
      "cost": 40000,
      "note": "Lăng mở sáng T3, T4, T5, T7, CN (đóng T2 & T6). Trang phục lịch sự, qua Phủ Chủ tịch & Nhà sàn Bác Hồ.",
      "done": false
    },
    {
      "id": "d2-2",
      "day": 2,
      "time": "10:30",
      "title": "Hoàng Thành Thăng Long (Di sản UNESCO)",
      "category": "sightseeing",
      "area": "Ba Đình",
      "address": "19C Hoàng Diệu, Ba Đình, Hà Nội",
      "cost": 100000,
      "note": "Tham quan Đoan Môn, Điện Kính Thiên, Nhà và Hầm D67, khu khảo cổ 18 Hoàng Diệu.",
      "done": false
    },
    {
      "id": "d2-3",
      "day": 2,
      "time": "12:30",
      "title": "Ăn trưa Phở Cuốn & Phở Chiên Phồng Ngũ Xã",
      "category": "food",
      "area": "Ba Đình",
      "address": "118 Trấn Vũ (Hưng Bền) hoặc 25 Ngũ Xã, Ba Đình",
      "cost": 100000,
      "note": "Gọi phở cuốn thịt bò, phở chiên phồng và nộm bò khô/rau muống.",
      "done": false
    },
    {
      "id": "d2-4",
      "day": 2,
      "time": "14:30",
      "title": "Văn Miếu – Quốc Tử Giám",
      "category": "sightseeing",
      "area": "Đống Đa",
      "address": "58 Quốc Tử Giám, Đống Đa, Hà Nội",
      "cost": 70000,
      "note": "Trường đại học đầu tiên của Việt Nam, check-in Khuê Văn Các và 82 bia Tiến sĩ.",
      "done": false
    },
    {
      "id": "d2-5",
      "day": 2,
      "time": "16:30",
      "title": "Chùa Trấn Quốc & Đón hoàng hôn Hồ Tây",
      "category": "sightseeing",
      "area": "Tây Hồ",
      "address": "Đường Thanh Niên, Tây Hồ, Hà Nội",
      "cost": 80000,
      "note": "Ngôi chùa hơn 1.500 năm tuổi. Sau đó dạo đường Thanh Niên, thưởng thức Bánh Tôm Hồ Tây.",
      "done": false
    },
    {
      "id": "d2-6",
      "day": 2,
      "time": "19:00",
      "title": "Ăn tối Lẩu Riêu Cua Bắp Bò hoặc Bún Đậu Mắm Tôm",
      "category": "food",
      "area": "Hoàn Kiếm",
      "address": "Phố Phó Đức Chính hoặc Hàng Khay, Hà Nội",
      "cost": 180000,
      "note": "Buổi tối se lạnh ăn lẩu riêu cua bắp bò sườn sụn dọc phố Phó Đức Chính cực kỳ chuẩn vị.",
      "done": false
    },
    {
      "id": "d2-7",
      "day": 2,
      "time": "21:00",
      "title": "Check-in Phố Đường Tàu hoặc Tour Đêm Văn Miếu",
      "category": "nightlife",
      "area": "Hoàn Kiếm",
      "address": "Khu Phùng Hưng – Trần Phú hoặc 58 Quốc Tử Giám",
      "cost": 100000,
      "note": "Tuân thủ an toàn đường sắt khi ngồi cà phê phố đường tàu; hoặc đặt tour 3D Mapping đêm Văn Miếu (~199k).",
      "done": false
    },
    {
      "id": "d3-1",
      "day": 3,
      "time": "08:00",
      "title": "Ăn sáng Xôi Yến hoặc Bánh Cuốn Bà Hoành",
      "category": "food",
      "area": "Hoàn Kiếm",
      "address": "35B Nguyễn Hữu Huân (Xôi Yến) / 66 Tô Hiến Thành",
      "cost": 55000,
      "note": "Xôi xéo hành phi thịt kho trứng pate hoặc bánh cuốn tráng tay chả quế nóng hổi.",
      "done": false
    },
    {
      "id": "d3-2",
      "day": 3,
      "time": "09:30",
      "title": "Làng gốm Bát Tràng & Bảo tàng Gốm (Tinh hoa Làng nghề Việt)",
      "category": "sightseeing",
      "area": "Gia Lâm",
      "address": "Thôn 5, Xã Bát Tràng, Gia Lâm, Hà Nội",
      "cost": 150000,
      "note": "Cách trung tâm ~13km (đi xe máy hoặc Bus 47A từ Long Biên). Tự tay vuốt gốm, check-in kiến trúc 7 bàn xoay.",
      "done": false
    },
    {
      "id": "d3-3",
      "day": 3,
      "time": "13:00",
      "title": "Ăn trưa Bún Thang Bà Đức",
      "category": "food",
      "area": "Hoàn Kiếm",
      "address": "48 Cầu Gỗ, Hoàn Kiếm, Hà Nội",
      "cost": 70000,
      "note": "Món bún tinh tế nhất đất Hà Thành với nước dùng thanh ngọt, trứng tráng mỏng, giò lụa, thịt gà xé.",
      "done": false
    },
    {
      "id": "d3-4",
      "day": 3,
      "time": "15:00",
      "title": "Bảo tàng Dân tộc học Việt Nam (hoặc Bảo tàng Mỹ thuật)",
      "category": "sightseeing",
      "area": "Cầu Giấy",
      "address": "Đường Nguyễn Văn Huyên, Cầu Giấy, Hà Nội",
      "cost": 40000,
      "note": "Đóng cửa Thứ 2. Khu vườn kiến trúc ngoài trời với nhà Rông, nhà sàn Ê-đê cực rộng và đẹp.",
      "done": false
    },
    {
      "id": "d3-5",
      "day": 3,
      "time": "17:30",
      "title": "Ngắm hoàng hôn trên Cầu Long Biên lịch sử",
      "category": "sightseeing",
      "area": "Hoàn Kiếm",
      "address": "Cầu Long Biên, Hoàn Kiếm – Long Biên, Hà Nội",
      "cost": 0,
      "note": "Cây cầu hơn 120 năm tuổi bắc qua sông Hồng. Có thể ghé quán cà phê Serein nhìn thẳng ra cầu.",
      "done": false
    },
    {
      "id": "d3-6",
      "day": 3,
      "time": "19:30",
      "title": "Xem Múa Rối Nước Thăng Long",
      "category": "nightlife",
      "area": "Hoàn Kiếm",
      "address": "57B Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội",
      "cost": 150000,
      "note": "Nên đặt vé trước 1–2 ngày. Suất diễn kéo dài ~50 phút, nghệ thuật dân gian đặc sắc.",
      "done": false
    },
    {
      "id": "d3-7",
      "day": 3,
      "time": "21:00",
      "title": "Food tour đêm Phố Cổ (Đồng Xuân – Hàng Điếu – Tống Duy Tân)",
      "category": "food",
      "area": "Hoàn Kiếm",
      "address": "Ngõ Chợ Đồng Xuân & Phố Hàng Điếu, Hoàn Kiếm",
      "cost": 120000,
      "note": "Bánh gối, bún ốc, miến lươn trộn, chè 4 mùa (4 Hàng Cân) hoặc cháo sườn sụn Huyền Anh.",
      "done": false
    },
    {
      "id": "d4-1",
      "day": 4,
      "time": "08:00",
      "title": "Ăn sáng Phở Gà Nguyệt (Bib Gourmand Michelin) hoặc Bánh Mì 25",
      "category": "food",
      "area": "Hoàn Kiếm",
      "address": "5B Phủ Doãn / 25 Hàng Cá, Hoàn Kiếm, Hà Nội",
      "cost": 60000,
      "note": "Phở gà trộn đùi cánh siêu ngon. Hoặc chọn ngày 4 đi Day-trip Ninh Bình / Làng cổ Đường Lâm.",
      "done": false
    },
    {
      "id": "d4-2",
      "day": 4,
      "time": "09:30",
      "title": "Mua đặc sản Hà Nội làm quà",
      "category": "shopping",
      "area": "Hoàn Kiếm",
      "address": "Phố Hàng Đường (Ô mai) & Phố Cổ",
      "cost": 300000,
      "note": "Gợi ý: Ô mai Hồng Lam (11 Hàng Đường), Cốm Làng Vòng, Trà sen Tây Hồ, Bánh chả Bảo Phương.",
      "done": false
    },
    {
      "id": "d4-3",
      "day": 4,
      "time": "12:00",
      "title": "Ăn trưa Cơm Bắc tại Tầm Vị (1 sao Michelin) hoặc Quán Ăn Ngon",
      "category": "food",
      "area": "Ba Đình",
      "address": "4B Yên Thế (Tầm Vị) / 18 Phan Bội Châu (Quán Ăn Ngon)",
      "cost": 250000,
      "note": "Tầm Vị cần đặt bàn trước vài ngày. Quán Ăn Ngon không gian biệt thự cổ rộng rãi, dễ đi theo đoàn.",
      "done": false
    },
    {
      "id": "d4-4",
      "day": 4,
      "time": "14:30",
      "title": "Cà phê Đinh view Hồ Gươm & Di chuyển ra sân bay / bến xe",
      "category": "cafe",
      "area": "Hoàn Kiếm",
      "address": "13 Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội",
      "cost": 50000,
      "note": "Lên tầng 2 quán cà phê cổ ngắm Hồ Gươm lần cuối. Ra sân bay Nội Bài nên đi trước giờ bay 2.5–3 tiếng.",
      "done": false
    },
    {
      "id": "act-1797145144162",
      "day": 1,
      "time": "09:00",
      "category": "food",
      "title": "Test",
      "area": "Hoàn Kiếm",
      "cost": 50000,
      "address": "",
      "note": "",
      "done": false
    }
  ],
  "foods": [
    {
      "id": "f-1797145119247",
      "name": "Test",
      "category": "pho-bun",
      "dish": "Test",
      "badge": "",
      "area": "Hoàn Kiếm",
      "hours": "07:00 – 21:00",
      "address": "",
      "price": "50.000 – 80.000đ",
      "costNum": 65000,
      "desc": ""
    },
    {
      "id": "f1",
      "name": "Phở Bò Gia Truyền Bát Đàn",
      "dish": "Phở bò tái chín / tái nạm",
      "category": "pho-bun",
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
      "category": "pho-bun",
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
      "category": "michelin",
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
      "category": "pho-bun",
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
      "category": "pho-bun",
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
      "category": "michelin",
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
      "category": "pho-bun",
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
      "category": "specialty",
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
      "category": "specialty",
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
      "category": "specialty",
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
      "category": "michelin",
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
      "category": "michelin",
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
      "category": "specialty",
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
      "name": "Little Charm Hanoi Hostel",
      "tier": "budget",
      "tierLabel": "Tiết kiệm",
      "area": "Hoàn Kiếm",
      "address": "44 Hàng Bồ, Hoàn Kiếm",
      "distance": "Cách Hồ Gươm ~600m (7 phút đi bộ)",
      "pricePerNight": 650000,
      "priceRange": "500.000 – 850.000đ/đêm",
      "amenities": [
        "Hồ bơi mini trong nhà",
        "Bao gồm ăn sáng",
        "Ngay lõi Phố Cổ"
      ],
      "desc": "Phòng riêng & dorm sạch đẹp, thiết kế ấm cúng kiểu Đông Dương. Cực hợp cho bạn trẻ hoặc nhóm bạn muốn tiết kiệm mà vẫn ở ngay trung tâm."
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
