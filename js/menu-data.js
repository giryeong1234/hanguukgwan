/* ==========================================================================
   Han Guuk Kwan (한국관 · 韓國館) — Melbourne CBD
   Trilingual Menu Data (KO / EN / ZH) & Store Configuration
   --------------------------------------------------------------------------
   가격이나 메뉴를 수정하려면 아래 `items` 배열의 `price` 또는 `sizes` 값을
   편집하면 웹사이트 전체와 장바구니 계산에 즉시 반영됩니다.
   ========================================================================== */

window.HGK_DATA = {
  restaurant: {
    nameEn: "Han Guuk Kwan",
    nameKo: "한국관",
    nameZh: "韓國館",
    address: "13A Victoria Street, Melbourne VIC 3000",
    phoneDisplay: "+61 3 9639 1747",
    phoneHref: "tel:+61396391747",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Han+Guuk+Kwan+13A+Victoria+St+Melbourne+VIC+3000",
    currency: "AUD",
    timezone: "Australia/Melbourne",
    hours: {
      lunchStart: 11.5, // 11:30
      lunchEnd: 15.0,   // 15:00
      dinnerStart: 17.0,// 17:00
      dinnerEnd: 22.0   // 22:00
    }
  },

  ui: {
    ko: {
      brandName: "한국관",
      brandSub: "Han Guuk Kwan · 멜버른 중화요리",
      navSignatures: "대표 요리",
      navCombos: "반반 · 세트",
      navMenu: "전체 메뉴",
      navStory: "한국관 이야기",
      navVisit: "매장 · 예약",
      bagLabel: "주문서",
      heroEyebrow: "13A Victoria St · 멜버른 시티",
      heroTitle: "불맛으로 빚어낸\n멜버른의 정통 중식",
      heroLead: "깊게 볶아낸 춘장의 진한 짜장면, 얼큰한 해물 짬뽕, 겉바속촉 등심 탕수육까지. 주문 즉시 센 불로 볶아내는 한국관의 따뜻한 한 상을 만나보세요.",
      heroCtaMenu: "전체 메뉴 보기",
      heroCtaReserve: "테이블 예약하기",
      statusOpenLunch: "현재 점심 영업 중",
      statusOpenDinner: "현재 저녁 영업 중",
      statusBreak: "브레이크 타임 · 오후 5시 재오픈",
      statusClosed: "영업 종료 · 매일 오전 11:30 오픈",
      melbourneTimePrefix: "멜버른 현지 시각",

      sigEyebrow: "HOUSE SIGNATURES",
      sigTitle: "멜버른 단골들이 가장 먼저 찾는 네 가지 시그니처",
      sigSubtitle: "한국관 주방의 화력과 정성이 가장 잘 담긴 대표 메뉴입니다.",

      comboEyebrow: "HALF & HALF · SHARING SETS",
      comboTitle: "고민될 땐 반반 메뉴 & 실속 세트",
      comboSubtitle: "짜장 vs 짬뽕 고민 끝! 혼자서도, 둘이서도 알차게 즐기는 한국관 인기 조합.",

      menuEyebrow: "FULL DINING MENU",
      menuTitle: "주문 즉시 강한 불로 볶아내는 전체 메뉴",
      searchPlaceholder: "메뉴 검색 (예: 짜장, 짬뽕, 탕수육, 새우, 볶음밥...)",
      filterAll: "전체",
      filterSignature: "대표 메뉴",
      filterSpicy: "매운맛",
      filterVeg: "채식 옵션",
      filterShare: "요리 · 쉐어",
      badgeSignature: "대표",
      badgeSpicy: "매움",
      badgeVeg: "채식 가능",
      badgeShare: "요리",
      addBtn: "담기",
      chooseOptionBtn: "옵션 선택",
      emptyStateTitle: "조건에 맞는 메뉴를 찾지 못했습니다",
      emptyStateDesc: "검색어를 지우거나 다른 필터를 선택해 보세요.",
      resetFiltersBtn: "필터 초기화",
      priceFootnote: "* 표시된 가격은 멜버른 매장 기준 AUD(호주 달러)이며, 시즌 및 재료 수급에 따라 변동될 수 있습니다. 알레르기(견과류, 갑각류, 글루텐 등)가 있으시면 주문 시 직원에게 꼭 알려주세요.",

      storyEyebrow: "OUR CRAFT",
      storyTitle: "한 그릇에 담은 세 가지 원칙",
      storyCard1Title: "직화 웍의 깊은 불맛",
      storyCard1Desc: "모든 면과 요리는 미리 만들어 두지 않고, 주문이 들어오는 순간 고화력 중식 웍에서 빠르게 볶아내 아삭한 식감과 불향을 살립니다.",
      storyCard2Title: "매일 볶는 수제 춘장",
      storyCard2Desc: "느끼하지 않고 담백하면서도 깊은 감칠맛이 나도록 양파와 돼지고기, 춘장을 정성껏 볶아 한국관만의 황금 비율 소스를 완성합니다.",
      storyCard3Title: "멜버른 도심의 따뜻한 환대",
      storyCard3Desc: "점심의 든든한 짜장면 한 그릇부터 저녁의 푸짐한 코스 요리, 칭따오와 연태고량주 한 잔까지 누구나 편안히 머물 수 있는 공간입니다.",

      visitEyebrow: "VISIT & RESERVATIONS",
      visitTitle: "멜버른 빅토리아 스트리트에서 기다립니다",
      visitAddressLabel: "매장 주소",
      visitAddressSub: "멜버른 CBD · 빅토리아 스트리트 & 맥켄지 스트리트 인근",
      copyAddressBtn: "주소 복사",
      copiedText: "복사됨!",
      visitHoursLabel: "영업 시간",
      visitHoursMain: "연중무휴 · 매일 영업",
      visitHoursLunch: "점심 11:30 – 15:00 (라스트 오더 14:30)",
      visitHoursDinner: "저녁 17:00 – 22:00 (라스트 오더 21:30)",
      visitPhoneLabel: "전화 문의 및 포장 주문",
      visitCallBtn: "전화 걸기",
      visitMapBtn: "구글 지도 열기",

      reserveCardTitle: "테이블 예약 요청",
      reserveCardDesc: "단체 회식이나 주말 저녁 방문은 미리 예약하시면 더욱 쾌적하게 모시겠습니다.",
      reserveNameLabel: "예약자 성함",
      reserveNamePh: "홍길동 / John Kim",
      reservePhoneLabel: "연락처 (호주 번호)",
      reservePhonePh: "0412 345 678",
      reserveDateLabel: "방문 날짜",
      reserveTimeLabel: "방문 시간",
      reserveGuestsLabel: "인원 수",
      reserveNoteLabel: "요청 사항 (선택)",
      reserveNotePh: "아기 의자 필요, 창가 자리 희망, 알레르기 안내 등",
      reserveSubmitBtn: "예약 요청 보내기",
      reserveSuccessTitle: "예약 요청이 접수되었습니다",
      reserveSuccessDesc: "매장 확인 후 입력하신 연락처로 안내해 드립니다. 당일 급한 예약은 매장으로 바로 전화해 주세요.",

      modalSizeLabel: "사이즈 선택",
      modalExtrasLabel: "추가 옵션 (선택)",
      modalAllergenLabel: "알레르기 참고",
      modalQtyLabel: "수량",
      modalAddOrder: "주문서에 담기",

      bagTitle: "나의 주문서",
      bagSubtitle: "테이블에서 직원에게 보여주거나 포장 주문 시 활용하세요",
      bagModeDineIn: "매장 식사",
      bagModeTakeaway: "포장 주문",
      bagEmptyTitle: "아직 담은 메뉴가 없습니다",
      bagEmptyDesc: "메뉴에서 드시고 싶은 요리를 선택해 담아보세요.",
      bagNoteLabel: "주방 요청 메모 (예: 탕수육 소스 따로, 덜 맵게)",
      bagNotePh: "예: 탕수육은 찍먹(소스 따로)으로 주세요!",
      bagSubtotalLabel: "예상 합계 (AUD)",
      bagClearBtn: "비우기",
      bagCopyBtn: "주문서 텍스트 복사",
      bagCopiedToast: "주문서가 클립보드에 복사되었습니다!",
      bagCallOrderBtn: "전화로 주문하기",

      footerRights: "한국관 (Han Guuk Kwan) · Melbourne CBD. All rights reserved.",
      backToTop: "맨 위로"
    },

    en: {
      brandName: "Han Guuk Kwan",
      brandSub: "한국관 · Korean-Chinese Dining, Melbourne",
      navSignatures: "Signatures",
      navCombos: "Half & Sets",
      navMenu: "Full Menu",
      navStory: "Our Craft",
      navVisit: "Visit & Book",
      bagLabel: "Order List",
      heroEyebrow: "13A Victoria St · Melbourne CBD",
      heroTitle: "Wok-Fired Heritage,\nServed in Melbourne",
      heroLead: "From deeply roasted black-bean Jajangmyeon and fiery seafood Jjamppong to crisp double-fried Deungsim Tangsuyuk — freshly seared over high flame to order.",
      heroCtaMenu: "Explore Full Menu",
      heroCtaReserve: "Reserve a Table",
      statusOpenLunch: "Open Now · Lunch Service",
      statusOpenDinner: "Open Now · Dinner Service",
      statusBreak: "Afternoon Break · Reopens at 5:00 PM",
      statusClosed: "Closed Now · Opens Daily at 11:30 AM",
      melbourneTimePrefix: "Melbourne Time",

      sigEyebrow: "HOUSE SIGNATURES",
      sigTitle: "Four icons Melbourne regulars return for",
      sigSubtitle: "Our signature dishes showcasing true wok hei, hand-balanced sauces, and generous sharing portions.",

      comboEyebrow: "HALF & HALF · SHARING SETS",
      comboTitle: "Can’t Decide? Half-and-Half & Feast Sets",
      comboSubtitle: "Enjoy both Jajangmyeon and Jjamppong in one bowl, or share our signature crispy pork combos.",

      menuEyebrow: "FULL DINING MENU",
      menuTitle: "Cooked to order over blazing woks",
      searchPlaceholder: "Search dishes (e.g. Jajang, Spicy, Prawn, Tofu, Rice...)",
      filterAll: "All",
      filterSignature: "Signature",
      filterSpicy: "Spicy",
      filterVeg: "Veg Friendly",
      filterShare: "Sharing Plates",
      badgeSignature: "Signature",
      badgeSpicy: "Spicy",
      badgeVeg: "Veg Option",
      badgeShare: "Sharing",
      addBtn: "Add",
      chooseOptionBtn: "Options",
      emptyStateTitle: "No dishes match your filter",
      emptyStateDesc: "Try clearing your search keyword or switching categories.",
      resetFiltersBtn: "Reset Filters",
      priceFootnote: "* All prices are in AUD (incl. GST) and subject to seasonal adjustments. Please inform our staff of any food allergies (shellfish, peanuts, soy, gluten) before ordering.",

      storyEyebrow: "OUR CRAFT",
      storyTitle: "Three pillars behind every bowl",
      storyCard1Title: "Blazing Wok Hei",
      storyCard1Desc: "Nothing sits under heat lamps. Every noodle stir-fry and glazed dish is flash-seared to order for smoky depth and crisp vegetables.",
      storyCard2Title: "Slow-Roasted Chunjang",
      storyCard2Desc: "Our black bean sauce is patiently fried with sweet onions and pork daily — rich, glossy, and deeply savoury without heaviness.",
      storyCard3Title: "Melbourne CBD Hospitality",
      storyCard3Desc: "Whether it is a comforting weekday lunch bowl or a celebratory dinner with Tsingtao and Yantai Baijiu, everyone eats well here.",

      visitEyebrow: "VISIT & RESERVATIONS",
      visitTitle: "Find us off Victoria Street in Melbourne CBD",
      visitAddressLabel: "Address",
      visitAddressSub: "Near the corner of Victoria St & Mackenzie St, Melbourne CBD",
      copyAddressBtn: "Copy Address",
      copiedText: "Copied!",
      visitHoursLabel: "Opening Hours",
      visitHoursMain: "Open 7 Days a Week",
      visitHoursLunch: "Lunch 11:30 AM – 3:00 PM (Last order 2:30 PM)",
      visitHoursDinner: "Dinner 5:00 PM – 10:00 PM (Last order 9:30 PM)",
      visitPhoneLabel: "Phone & Takeaway",
      visitCallBtn: "Call Restaurant",
      visitMapBtn: "Open Google Maps",

      reserveCardTitle: "Table Reservation Inquiry",
      reserveCardDesc: "Booking ahead is recommended for Friday–Sunday dinners and groups of 5 or more.",
      reserveNameLabel: "Your Name",
      reserveNamePh: "e.g. Sarah Chen",
      reservePhoneLabel: "Australian Mobile",
      reservePhonePh: "0412 345 678",
      reserveDateLabel: "Date",
      reserveTimeLabel: "Time",
      reserveGuestsLabel: "Party Size",
      reserveNoteLabel: "Special Requests (Optional)",
      reserveNotePh: "High chair, dietary requirements, birthday table...",
      reserveSubmitBtn: "Request Reservation",
      reserveSuccessTitle: "Reservation Request Received",
      reserveSuccessDesc: "Our team will confirm shortly via phone/SMS. For same-day urgent bookings, please call us directly.",

      modalSizeLabel: "Choose Size",
      modalExtrasLabel: "Optional Add-ons",
      modalAllergenLabel: "Allergen Notes",
      modalQtyLabel: "Quantity",
      modalAddOrder: "Add to Order List",

      bagTitle: "Your Order List",
      bagSubtitle: "Show at your table or copy for quick phone takeaway",
      bagModeDineIn: "Dine-in",
      bagModeTakeaway: "Takeaway",
      bagEmptyTitle: "Your order list is empty",
      bagEmptyDesc: "Browse our menu and tap Add on any dish you’d like.",
      bagNoteLabel: "Kitchen Notes (e.g. Sauce on the side, Mild spice)",
      bagNotePh: "e.g. Tangsuyuk sauce on the side please!",
      bagSubtotalLabel: "Estimated Total (AUD)",
      bagClearBtn: "Clear",
      bagCopyBtn: "Copy Order Summary",
      bagCopiedToast: "Order summary copied to clipboard!",
      bagCallOrderBtn: "Call to Order",

      footerRights: "Han Guuk Kwan (한국관) · Melbourne CBD. All rights reserved.",
      backToTop: "Top"
    },

    zh: {
      brandName: "韓國館",
      brandSub: "Han Guuk Kwan · 墨尔本韩式中餐",
      navSignatures: "镇店招牌",
      navCombos: "双拼 · 套餐",
      navMenu: "全部菜单",
      navStory: "匠心工艺",
      navVisit: "门店 · 预订",
      bagLabel: "点菜单",
      heroEyebrow: "13A Victoria St · 墨尔本市中心",
      heroTitle: "猛火锅气，\n墨尔本经典韩式中餐",
      heroLead: "慢火炒香的黑豆炸酱面、鲜辣浓郁的海鲜炒码面、外酥里嫩的里脊糖醋肉。每道菜皆现点现炒，呈现地道的韩国馆风味。",
      heroCtaMenu: "浏览全部菜单",
      heroCtaReserve: "在线预订座位",
      statusOpenLunch: "午市营业中",
      statusOpenDinner: "晚市营业中",
      statusBreak: "午间休息 · 17:00 晚市开餐",
      statusClosed: "已打烊 · 每日 11:30 营业",
      melbourneTimePrefix: "墨尔本时间",

      sigEyebrow: "HOUSE SIGNATURES",
      sigTitle: "食客念念不忘的四道镇店招牌",
      sigSubtitle: "凝聚韩国馆大厨火候与秘制酱汁的必点代表作。",

      comboEyebrow: "HALF & HALF · SHARING SETS",
      comboTitle: "选择困难？双拼面与超值套餐",
      comboSubtitle: "一碗同享炸酱面与海鲜辣汤面，或与亲友共享经典糖醋肉双人套餐。",

      menuEyebrow: "FULL DINING MENU",
      menuTitle: "猛火现炒 · 完整堂食菜单",
      searchPlaceholder: "搜索菜品（如：炸酱面、海鲜、糖醋肉、炒饭...）",
      filterAll: "全部",
      filterSignature: "招牌必点",
      filterSpicy: "香辣",
      filterVeg: "可选素食",
      filterShare: "共享热菜",
      badgeSignature: "招牌",
      badgeSpicy: "辣",
      badgeVeg: "可选素",
      badgeShare: "例牌",
      addBtn: "加入",
      chooseOptionBtn: "选规格",
      emptyStateTitle: "未找到符合条件的菜品",
      emptyStateDesc: "请尝试清除搜索词或切换其他分类标签。",
      resetFiltersBtn: "重置筛选",
      priceFootnote: "* 所有价格均为澳元 AUD（含 GST），可能随季节微调。如对海鲜、坚果、麸质或大豆过敏，请点餐时告知店员。",

      storyEyebrow: "OUR CRAFT",
      storyTitle: "每一碗背后的三道坚持",
      storyCard1Title: "猛火现炒的醇厚锅气",
      storyCard1Desc: "拒绝预制保温。所有面点与热菜均在下单瞬间猛火爆炒，锁住蔬菜脆爽与焦香锅气。",
      storyCard2Title: "每日慢炒秘制黑豆春酱",
      storyCard2Desc: "以鲜甜洋葱与猪肉丁每日慢火炒制春酱，酱香浓郁、油亮顺滑而不腻口。",
      storyCard3Title: "墨尔本市中心的温暖餐桌",
      storyCard3Desc: "无论是工作日的一碗热腾腾炸酱面，还是晚间配青岛啤酒与烟台高粱酒的聚餐，都自在惬意。",

      visitEyebrow: "VISIT & RESERVATIONS",
      visitTitle: "墨尔本 Victoria Street 静候光临",
      visitAddressLabel: "餐厅地址",
      visitAddressSub: "墨尔本 CBD · Victoria St 与 Mackenzie St 交界处附近",
      copyAddressBtn: "复制地址",
      copiedText: "已复制！",
      visitHoursLabel: "营业时间",
      visitHoursMain: "每周七天营业",
      visitHoursLunch: "午市 11:30 – 15:00（最后点单 14:30）",
      visitHoursDinner: "晚市 17:00 – 22:00（最后点单 21:30）",
      visitPhoneLabel: "电话咨询与外带自提",
      visitCallBtn: "致电餐厅",
      visitMapBtn: "打开 Google 地图",

      reserveCardTitle: "在线订座申请",
      reserveCardDesc: "周五至周日晚市及 5 人以上聚餐建议提前预约座位。",
      reserveNameLabel: "联系人姓名",
      reserveNamePh: "例如：林先生 / Alex Lin",
      reservePhoneLabel: "联系电话（澳洲号码）",
      reservePhonePh: "0412 345 678",
      reserveDateLabel: "用餐日期",
      reserveTimeLabel: "用餐时间",
      reserveGuestsLabel: "用餐人数",
      reserveNoteLabel: "特殊备注（选填）",
      reserveNotePh: "需要儿童座椅、忌口说明或庆生安排等",
      reserveSubmitBtn: "提交订座请求",
      reserveSuccessTitle: "订座请求已提交",
      reserveSuccessDesc: "门店确认后将短信或电话联系您。当日急订请直接致电门店。",

      modalSizeLabel: "选择份量",
      modalExtrasLabel: "可选加料",
      modalAllergenLabel: "过敏原提示",
      modalQtyLabel: "数量",
      modalAddOrder: "加入点菜单",

      bagTitle: "我的点菜单",
      bagSubtitle: "堂食时可直接向店员展示，或复制用于电话外带点单",
      bagModeDineIn: "堂食",
      bagModeTakeaway: "外带自提",
      bagEmptyTitle: "点菜单还是空的",
      bagEmptyDesc: "浏览菜单，点击喜欢的菜品即可加入。",
      bagNoteLabel: "厨房备注（如：糖醋肉酱汁分装、微辣）",
      bagNotePh: "例如：糖醋肉酱汁请分开装！",
      bagSubtotalLabel: "预估总计 (AUD)",
      bagClearBtn: "清空",
      bagCopyBtn: "复制点单内容",
      bagCopiedToast: "点单内容已复制到剪贴板！",
      bagCallOrderBtn: "致电下单",

      footerRights: "韓國館 (Han Guuk Kwan) · Melbourne CBD. All rights reserved.",
      backToTop: "返回顶部"
    }
  },

  categories: [
    { id: "all", ko: "전체 메뉴", en: "All Menu", zh: "全部菜品" },
    { id: "noodles", ko: "면류", en: "Noodles", zh: "经典面食" },
    { id: "rice", ko: "밥류", en: "Rice", zh: "炒饭盖饭" },
    { id: "wok", ko: "중화 요리", en: "Wok Dishes", zh: "经典热菜" },
    { id: "korean", ko: "전골 · 한식", en: "Hotpots & Korean", zh: "火锅与韩式" },
    { id: "combos", ko: "반반 · 만두 · 세트", en: "Half & Sets", zh: "双拼 · 煎饺 · 套餐" },
    { id: "drinks", ko: "주류 · 음료", en: "Drinks", zh: "酒水饮料" }
  ],

  extrasCatalog: {
    noodleExtra: { id: "noodleExtra", price: 3.5, ko: "곱빼기 (면 추가)", en: "Large Noodle Upgrade", zh: "加面（大份）" },
    friedEgg: { id: "friedEgg", price: 2.5, ko: "계란 후라이 추가", en: "Add Crispy Fried Egg", zh: "加荷包蛋" },
    sauceSide: { id: "sauceSide", price: 0, ko: "소스 따로 (찍먹)", en: "Sauce on the Side", zh: "酱汁分装" },
    steamedRice: { id: "steamedRice", price: 3.5, ko: "공기밥 추가", en: "Steamed Rice Bowl", zh: "加白米饭" },
    extraSpicy: { id: "extraSpicy", price: 1.0, ko: "청양고추 매운맛 업", en: "Extra Spicy Kick", zh: "加辣（青阳椒）" }
  },

  items: [
    // ==================== NOODLES ====================
    {
      id: "jajangmyeon",
      category: "noodles",
      signature: true,
      featuredPhoto: "./assets/images/dish-jajangmyeon.jpg",
      spicy: 0,
      vegOption: true,
      sharing: false,
      price: 18.5,
      extras: ["noodleExtra", "friedEgg"],
      allergens: { ko: "밀, 대두, 돼지고기 (채식 변경 가능)", en: "Wheat, Soy, Pork (Veg option available)", zh: "小麦、大豆、猪肉（可改素食）" },
      subLabel: "짜장면 · 炸醬麵",
      ko: {
        name: "옛날 짜장면",
        desc: "매일 아침 정성껏 볶아낸 고소한 춘장 소스에 큼직한 돼지고기와 달큰한 양파를 듬뿍 얹은 한국관의 기본 대표 메뉴."
      },
      en: {
        name: "Classic Jajangmyeon",
        desc: "Springy house wheat noodles generously draped in slow-roasted chunjang black bean sauce with diced pork, sweet onion, and crisp cucumber."
      },
      zh: {
        name: "经典韩式炸酱面",
        desc: "劲道面条淋上每日慢火炒香的黑豆春酱，配鲜嫩猪肉丁、甘甜洋葱与清爽黄瓜丝。"
      }
    },
    {
      id: "gan-jajang",
      category: "noodles",
      signature: false,
      spicy: 0,
      vegOption: true,
      sharing: false,
      price: 21.0,
      extras: ["noodleExtra", "friedEgg"],
      allergens: { ko: "밀, 대두, 돼지고기", en: "Wheat, Soy, Pork", zh: "小麦、大豆、猪肉" },
      subLabel: "간짜장 · 乾炸醬麵",
      ko: {
        name: "불향 간짜장",
        desc: "물을 넣지 않고 주문 즉시 강한 화력으로 볶아내어 양파의 아삭함과 진한 춘장의 불맛이 살아있는 별미 짜장."
      },
      en: {
        name: "Wok-Seared Gan-Jajang",
        desc: "Freshly stir-fried to order without water or starch, served separately so every bite retains crisp caramelized onions and smoky wok aroma."
      },
      zh: {
        name: "现炒干炸酱面",
        desc: "不加水勾芡，下单现炒的浓郁春酱与清脆洋葱，酱面分装，锅气十足。"
      }
    },
    {
      id: "jjamppong",
      category: "noodles",
      signature: true,
      featuredPhoto: "./assets/images/dish-jjamppong.jpg",
      spicy: 2,
      vegOption: false,
      sharing: false,
      price: 22.5,
      extras: ["noodleExtra", "extraSpicy", "steamedRice"],
      allergens: { ko: "밀, 갑각류(새우), 연체류(오징어·홍합), 대두", en: "Wheat, Crustaceans, Molluscs, Soy", zh: "小麦、甲壳类、贝类、大豆" },
      subLabel: "해물 짬뽕 · 海鮮炒碼麵",
      ko: {
        name: "직화 해물 짬뽕",
        desc: "싱싱한 왕새우, 홍합, 오징어와 배추를 고추기름에 센 불로 볶아내어 칼칼하고 깊은 국물 맛이 일품인 시그니처 짬뽕."
      },
      en: {
        name: "Smoky Seafood Jjamppong",
        desc: "Fiery crimson broth built over blazing woks with tiger prawns, black mussels, scored calamari, cabbage, and chewy noodles."
      },
      zh: {
        name: "直火海鲜辣汤面",
        desc: "猛火爆炒大虾、青口、鱿鱼与时蔬，注入鲜辣浓郁红油高汤，汤鲜味浓。"
      }
    },
    {
      id: "chadol-jjamppong",
      category: "noodles",
      signature: false,
      spicy: 2,
      vegOption: false,
      sharing: false,
      price: 24.5,
      extras: ["noodleExtra", "extraSpicy", "steamedRice"],
      allergens: { ko: "밀, 소고기, 대두", en: "Wheat, Beef, Soy", zh: "小麦、牛肉、大豆" },
      subLabel: "차돌 짬뽕 · 肥牛炒碼麵",
      ko: {
        name: "고소한 차돌 짬뽕",
        desc: "고소하게 구워낸 소고기 차돌박이와 아삭한 숙주, 진한 불향 육수가 어우러져 묵직한 풍미를 자랑하는 프리미엄 짬뽕."
      },
      en: {
        name: "Beef Brisket Jjamppong",
        desc: "Rich spicy broth enriched with wok-seared thin beef brisket slices, crunchy bean sprouts, and smoky chili oil."
      },
      zh: {
        name: "香辣肥牛炒码面",
        desc: "猛火炙香的肥牛片与爽脆豆芽融入醇厚香辣汤底，肉香浓郁。"
      }
    },
    {
      id: "baek-jjamppong",
      category: "noodles",
      signature: false,
      spicy: 0,
      vegOption: false,
      sharing: false,
      price: 22.5,
      extras: ["noodleExtra"],
      allergens: { ko: "밀, 갑각류, 연체류", en: "Wheat, Shellfish", zh: "小麦、海鲜" },
      subLabel: "백짬뽕 · 清湯海鮮麵",
      ko: {
        name: "맑은 해물 백짬뽕",
        desc: "고춧가루 없이 신선한 해산물과 채소만으로 시원하고 담백하게 끓여낸 하얀 짬뽕. 매운 음식을 못 드시는 분께 추천합니다."
      },
      en: {
        name: "White Seafood Jjamppong",
        desc: "A clean, comforting non-spicy savoury broth brimming with prawns, calamari, mussels, and tender wok-tossed vegetables."
      },
      zh: {
        name: "清汤海鲜白炒码面",
        desc: "不加辣椒粉，以鲜虾、鱿鱼、贝类与蔬菜熬出清甜鲜美高汤，老少皆宜。"
      }
    },
    {
      id: "jaengban-jajang",
      category: "noodles",
      signature: false,
      spicy: 1,
      vegOption: false,
      sharing: true,
      price: 38.0,
      extras: ["friedEgg"],
      allergens: { ko: "밀, 갑각류, 연체류, 대두", en: "Wheat, Shellfish, Soy", zh: "小麦、海鲜、大豆" },
      subLabel: "해물 쟁반짜장 (2인) · 海鮮鐵盤炸醬麵",
      ko: {
        name: "해물 쟁반짜장 (2인분)",
        desc: "새우, 오징어, 각종 채소와 면을 진한 춘장 소스에 함께 볶아 큼직한 쟁반에 담아내는 살짝 매콤한 2인 공유 메뉴."
      },
      en: {
        name: "Seafood Jaengban Jajang (For 2)",
        desc: "Generous sharing platter of noodles stir-fried directly with prawns, calamari, crisp vegetables, roasted black bean sauce, and a gentle chili kick."
      },
      zh: {
        name: "海鲜铁盘炒炸酱面（2人份）",
        desc: "鲜虾、鱿鱼与劲道面条同入锅中与春酱大火翻炒，微辣咸香，适合双人分享。"
      }
    },

    // ==================== RICE ====================
    {
      id: "bokkeumbap",
      category: "rice",
      signature: false,
      spicy: 0,
      vegOption: true,
      sharing: false,
      price: 20.0,
      extras: ["friedEgg"],
      allergens: { ko: "계란, 대두, 밀 (짜장소스)", en: "Egg, Soy, Wheat", zh: "鸡蛋、大豆、小麦" },
      subLabel: "중화 볶음밥 · 蛋炒飯",
      ko: {
        name: "황금 중화 볶음밥",
        desc: "고슬고슬하게 볶아낸 파기름 계란 볶음밥에 진한 짜장 소스와 따뜻한 짬뽕 국물을 곁들여내는 정통 한 그릇."
      },
      en: {
        name: "Golden Wok Fried Rice",
        desc: "Fluffy scallion-oil egg fried rice tossed over high flame, paired with glossy black bean sauce and a bowl of warm house soup."
      },
      zh: {
        name: "中式黄金蛋炒饭",
        desc: "葱油猛火炒出粒粒分明的蛋炒饭，搭配特制炸酱与热汤，经典饱腹。"
      }
    },
    {
      id: "shrimp-fried-rice",
      category: "rice",
      signature: false,
      spicy: 0,
      vegOption: false,
      sharing: false,
      price: 22.5,
      extras: ["friedEgg"],
      allergens: { ko: "갑각류(새우), 계란, 대두", en: "Prawns, Egg, Soy", zh: "虾、鸡蛋、大豆" },
      subLabel: "새우 볶음밥 · 鮮蝦炒飯",
      ko: {
        name: "통새우 볶음밥",
        desc: "탱글한 통새우와 고소한 계란을 센 불로 볶아내어 짜장 소스·국물과 함께 즐기는 인기 식사 메뉴."
      },
      en: {
        name: "King Prawn Fried Rice",
        desc: "Plump king prawns and golden egg wok-fried with fragrant spring onions, accompanied by black bean sauce and soup."
      },
      zh: {
        name: "鲜虾蛋炒饭",
        desc: "弹牙大虾与鸡蛋大火快炒，配浓郁黑豆炸酱与清汤。"
      }
    },
    {
      id: "japchaebap",
      category: "rice",
      signature: false,
      spicy: 0,
      vegOption: true,
      sharing: false,
      price: 22.0,
      extras: ["friedEgg"],
      allergens: { ko: "대두, 참깨, 밀", en: "Soy, Sesame, Wheat", zh: "大豆、芝麻、小麦" },
      subLabel: "잡채밥 · 雜菜蓋飯",
      ko: {
        name: "불향 잡채밥",
        desc: "고추기름에 볶은 탱글한 당면과 돼지고기, 목이버섯, 부추를 따끈한 밥 위에 올리고 짜장 소스를 곁들인 별미."
      },
      en: {
        name: "Wok-Tossed Japchae Rice",
        desc: "Chewy sweet-potato glass noodles stir-fried with pork, wood ear mushrooms, chives, and aromatics over steamed rice with soup."
      },
      zh: {
        name: "中式杂菜盖饭",
        desc: "红薯粉条与肉丝、木耳、韭菜大火翻炒盖于热饭之上，配清汤与炸酱。"
      }
    },
    {
      id: "mapo-tofu-rice",
      category: "rice",
      signature: false,
      spicy: 2,
      vegOption: true,
      sharing: false,
      price: 21.5,
      extras: ["friedEgg", "extraSpicy"],
      allergens: { ko: "대두, 밀, 돼지고기 (채식 가능)", en: "Soy, Wheat, Pork (Veg option)", zh: "大豆、小麦、猪肉（可素）" },
      subLabel: "마파두부밥 · 麻婆豆腐蓋飯",
      ko: {
        name: "사천 마파두부밥",
        desc: "부드러운 연두부에 매콤하고 감칠맛 나는 두반장 소스와 다진 고기를 볶아 밥과 함께 즐기는 든든한 덮밥."
      },
      en: {
        name: "Mapo Tofu Rice Bowl",
        desc: "Silky tofu braised in a savoury, gently spicy minced-pork and fermented chili bean sauce over steamed jasmine rice."
      },
      zh: {
        name: "麻婆豆腐盖饭",
        desc: "嫩滑豆腐裹满香辣咸鲜的肉末豆瓣酱汁，浇在热米饭上格外下饭。"
      }
    },
    {
      id: "jjamppong-bap",
      category: "rice",
      signature: false,
      spicy: 2,
      vegOption: false,
      sharing: false,
      price: 22.5,
      extras: ["extraSpicy"],
      allergens: { ko: "갑각류, 연체류, 대두", en: "Shellfish, Soy", zh: "海鲜、大豆" },
      subLabel: "짬뽕밥 · 炒碼湯飯",
      ko: {
        name: "얼큰 해물 짬뽕밥",
        desc: "면 대신 따끈한 공기밥과 당면을 곁들여 진한 해물 짬뽕 국물을 끝까지 시원하게 즐기는 해장 추천 메뉴."
      },
      en: {
        name: "Seafood Jjamppong Soup & Rice",
        desc: "Our smoky spicy seafood broth studded with prawns, mussels, calamari, and glass noodles, served with steamed rice."
      },
      zh: {
        name: "海鲜炒码汤饭",
        desc: "浓郁鲜辣海鲜炒码汤搭配爽滑粉条与热白米饭，暖胃解腻。"
      }
    },

    // ==================== SIGNATURE WOK DISHES ====================
    {
      id: "tangsuyuk",
      category: "wok",
      signature: true,
      featuredPhoto: "./assets/images/dish-tangsuyuk.jpg",
      spicy: 0,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "S", labelKo: "소 (S)", labelEn: "Small", labelZh: "小份", price: 32.0 },
        { code: "M", labelKo: "중 (M)", labelEn: "Medium", labelZh: "中份", price: 44.0 },
        { code: "L", labelKo: "대 (L)", labelEn: "Large", labelZh: "大份", price: 56.0 }
      ],
      extras: ["sauceSide"],
      allergens: { ko: "밀, 돼지고기, 계란", en: "Wheat, Pork, Egg", zh: "小麦、猪肉、鸡蛋" },
      subLabel: "등심 탕수육 · 里脊糖醋肉",
      ko: {
        name: "등심 탕수육",
        desc: "신선한 돼지 등심을 두 번 튀겨 겉은 바삭하고 속은 촉촉하게 완성한 뒤, 과일 향 감도는 새콤달콤 특제 소스를 곁들인 한국관 최고 인기 요리."
      },
      en: {
        name: "Deungsim Tangsuyuk",
        desc: "Crisp double-fried pork sirloin strips paired with our bright, house-simmered amber sweet-and-sour glaze with wood ear mushrooms and pineapple."
      },
      zh: {
        name: "韩式里脊糖醋肉",
        desc: "精选猪里脊二次酥炸至金黄酥脆，搭配清甜酸香的秘制糖醋汁与木耳鲜果，外酥里嫩。"
      }
    },
    {
      id: "kkanpunggi",
      category: "wok",
      signature: true,
      featuredPhoto: "./assets/images/dish-kkanpunggi.jpg",
      spicy: 2,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "S", labelKo: "소 (S)", labelEn: "Small", labelZh: "小份", price: 34.0 },
        { code: "M", labelKo: "중 (M)", labelEn: "Medium", labelZh: "中份", price: 46.0 },
        { code: "L", labelKo: "대 (L)", labelEn: "Large", labelZh: "大份", price: 58.0 }
      ],
      extras: ["extraSpicy"],
      allergens: { ko: "밀, 대두, 닭고기, 땅콩(토핑 제거 가능)", en: "Wheat, Soy, Chicken, Peanuts (optional)", zh: "小麦、大豆、鸡肉、花生（可去）" },
      subLabel: "깐풍기 · 乾烹雞",
      ko: {
        name: "매콤달콤 깐풍기",
        desc: "바삭하게 튀긴 닭다리살을 다진 마늘, 건고추, 파와 함께 특제 간장 소스에 빠르게 볶아내어 맥주 안주로도 완벽한 시그니처 요리."
      },
      en: {
        name: "Crispy Garlic Kkanpunggi",
        desc: "Golden crunchy chicken thigh pieces flash-tossed with garlic, dried red chilies, scallions, and an aromatic tangy sweet-spicy glaze."
      },
      zh: {
        name: "招牌干烹鸡",
        desc: "酥脆鸡腿块配蒜末、干辣椒与葱段，以酸甜微辣酱汁大火快炒收汁，香气扑鼻。"
      }
    },
    {
      id: "kkanpung-prawns",
      category: "wok",
      signature: false,
      spicy: 2,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "M", labelKo: "중 (M)", labelEn: "Medium", labelZh: "中份", price: 45.0 },
        { code: "L", labelKo: "대 (L)", labelEn: "Large", labelZh: "大份", price: 59.0 }
      ],
      extras: ["extraSpicy"],
      allergens: { ko: "갑각류(새우), 밀, 대두", en: "Prawns, Wheat, Soy", zh: "虾、小麦、大豆" },
      subLabel: "깐풍새우 · 乾烹大蝦",
      ko: {
        name: "깐풍 왕새우",
        desc: "통통한 왕새우를 얇게 튀겨내어 향긋한 마늘과 매콤달콤한 깐풍 소스에 윤기 있게 버무려낸 해산물 인기 요리."
      },
      en: {
        name: "Kkanpung King Prawns",
        desc: "Lightly battered whole king prawns wok-glazed in fragrant garlic, ginger, spring onion, and sweet-chili reduction."
      },
      zh: {
        name: "干烹大虾",
        desc: "饱满大虾裹薄粉炸至酥脆，以葱姜蒜与香辣甜酸汁大火翻炒而成。"
      }
    },
    {
      id: "chili-prawns",
      category: "wok",
      signature: false,
      spicy: 1,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "M", labelKo: "중 (M)", labelEn: "Medium", labelZh: "中份", price: 45.0 },
        { code: "L", labelKo: "대 (L)", labelEn: "Large", labelZh: "大份", price: 59.0 }
      ],
      extras: [],
      allergens: { ko: "갑각류(새우), 밀, 계란", en: "Prawns, Wheat, Egg", zh: "虾、小麦、鸡蛋" },
      subLabel: "칠리새우 · 乾燒明蝦",
      ko: {
        name: "크리스피 칠리새우",
        desc: "바삭한 왕새우 튀김에 감칠맛 나는 달콤매콤 중화 칠리 소스를 듬뿍 입혀 남녀노소 모두 즐기는 일품 요리."
      },
      en: {
        name: "Sweet Chili King Prawns",
        desc: "Crisp king prawns coated in a velvety, sweet-tangy tomato chili glaze with aromatic garlic and shallots."
      },
      zh: {
        name: "干烧辣椒大虾",
        desc: "酥脆大虾裹以酸甜微辣的中式干烧汁，老少皆宜。"
      }
    },
    {
      id: "palbochae",
      category: "wok",
      signature: false,
      spicy: 1,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "M", labelKo: "중 (M)", labelEn: "Medium", labelZh: "中份", price: 48.0 },
        { code: "L", labelKo: "대 (L)", labelEn: "Large", labelZh: "大份", price: 64.0 }
      ],
      extras: ["steamedRice"],
      allergens: { ko: "갑각류, 연체류, 굴소스, 대두", en: "Shellfish, Oyster Sauce, Soy", zh: "海鲜、蚝油、大豆" },
      subLabel: "팔보채 · 八寶菜",
      ko: {
        name: "일품 팔보채",
        desc: "새우, 오징어, 관자, 해삼, 표고버섯, 청경채 등 여덟 가지 귀한 식재료를 고추기름과 특제 굴소스에 볶아낸 정통 중화 요리."
      },
      en: {
        name: "Palbochae (Eight Treasures)",
        desc: "A prized medley of prawns, calamari, scallops, mushrooms, and crisp greens wok-tossed in glossy chili-oil oyster glaze."
      },
      zh: {
        name: "一品八宝菜",
        desc: "鲜虾、鱿鱼、干贝、菌菇与时蔬猛火翻炒，裹以微辣红油芡汁，鲜香丰盛。"
      }
    },
    {
      id: "yangjangpi",
      category: "wok",
      signature: false,
      spicy: 1,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "M", labelKo: "중 (M)", labelEn: "Medium", labelZh: "中份", price: 46.0 },
        { code: "L", labelKo: "대 (L)", labelEn: "Large", labelZh: "大份", price: 62.0 }
      ],
      extras: [],
      allergens: { ko: "갑각류, 연체류, 겨자, 대두", en: "Shellfish, Mustard, Soy", zh: "海鲜、芥末、大豆" },
      subLabel: "양장피 · 兩張皮",
      ko: {
        name: "오색 양장피",
        desc: "쫄깃한 양장피 위에 해산물, 오이, 목이버섯, 고기볶음을 정갈히 둘러 담고 코끝이 찡한 특제 겨자 소스에 비벼 먹는 고급 냉채."
      },
      en: {
        name: "Yangjangpi Mustard Platter",
        desc: "Silky mung-bean starch sheets ringed by seafood, shredded pork, and crisp colourful vegetables, tossed tableside with punchy house mustard."
      },
      zh: {
        name: "五彩韩式两张皮",
        desc: "爽滑粉皮配海鲜、肉丝与五彩鲜蔬，拌入特调辛香芥末汁，清爽开胃。"
      }
    },
    {
      id: "gochu-japchae",
      category: "wok",
      signature: false,
      spicy: 1,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "M", labelKo: "중 (M)", labelEn: "Medium", labelZh: "中份", price: 44.0 },
        { code: "L", labelKo: "대 (L)", labelEn: "Large", labelZh: "大份", price: 58.0 }
      ],
      extras: [],
      allergens: { ko: "밀(꽃빵), 대두, 돼지고기", en: "Wheat (Buns), Soy, Pork", zh: "小麦（荷叶饼）、大豆、猪肉" },
      subLabel: "고추잡채와 꽃빵 · 青椒肉絲配花捲",
      ko: {
        name: "고추잡채 & 꽃빵",
        desc: "아삭한 피망, 죽순, 채 썬 돼지고기를 센 불로 볶아내어 따끈하고 폭신한 꽃빵에 싸 먹는 정통 모임 요리."
      },
      en: {
        name: "Gochu Japchae & Steamed Buns",
        desc: "Shredded pork, crisp green peppers, bamboo shoots, and chives stir-fried in savoury wok sauce, served with fluffy steamed flower buns."
      },
      zh: {
        name: "青椒肉丝配花卷",
        desc: "青椒丝、冬笋与嫩肉丝大火快炒，搭配松软热腾腾的白花卷，聚餐必点。"
      }
    },

    // ==================== KOREAN CLASSICS & HOTPOTS ====================
    {
      id: "haemul-jeongol",
      category: "korean",
      signature: false,
      spicy: 2,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "M", labelKo: "중 (2-3인)", labelEn: "Medium (2-3)", labelZh: "中锅 (2-3人)", price: 52.0 },
        { code: "L", labelKo: "대 (3-4인)", labelEn: "Large (3-4)", labelZh: "大锅 (3-4人)", price: 68.0 }
      ],
      extras: ["steamedRice"],
      allergens: { ko: "갑각류, 연체류, 대두", en: "Shellfish, Soy", zh: "海鲜、大豆" },
      subLabel: "해물전골 · 海鮮火鍋",
      ko: {
        name: "얼큰 해물전골",
        desc: "신선한 각종 해산물과 두부, 버섯, 야채를 얼큰하고 시원한 육수에 끓여 여럿이 나눠 먹는 푸짐한 전골 요리."
      },
      en: {
        name: "Spicy Seafood Jeongol Hotpot",
        desc: "Bubbling table-side hotpot overflowing with assorted seafood, tofu, mushrooms, and greens in a deeply savoury spicy broth."
      },
      zh: {
        name: "韩式海鲜杂锦火锅",
        desc: "汇聚多种海鲜、豆腐、菌菇与时蔬，在香辣鲜美的汤底中慢煮共享。"
      }
    },
    {
      id: "gamjatang",
      category: "korean",
      signature: false,
      spicy: 2,
      vegOption: false,
      sharing: true,
      sizes: [
        { code: "M", labelKo: "중 (2-3인)", labelEn: "Medium (2-3)", labelZh: "中锅 (2-3人)", price: 48.0 },
        { code: "L", labelKo: "대 (3-4인)", labelEn: "Large (3-4)", labelZh: "大锅 (3-4人)", price: 64.0 }
      ],
      extras: ["steamedRice"],
      allergens: { ko: "돼지고기, 대두, 들깨", en: "Pork, Soy, Perilla Seed", zh: "猪肉、大豆、紫苏籽" },
      subLabel: "감자탕 · 豬骨馬鈴薯湯",
      ko: {
        name: "구수한 뼈 감자탕",
        desc: "오랜 시간 푹 고아낸 돼지 등뼈와 포슬포슬한 감자, 우거지, 고소한 들깨가루가 어우러진 깊은 맛의 전골."
      },
      en: {
        name: "Traditional Gamjatang",
        desc: "Slow-simmered spicy pork neck-bone stew with tender potatoes, napa cabbage, aromatic perilla seeds, and herbs."
      },
      zh: {
        name: "传统韩式土豆脊骨汤",
        desc: "慢火熬煮的浓郁猪脊骨辣汤，配软糯土豆、白菜干与紫苏籽粉，暖身解馋。"
      }
    },
    {
      id: "haemul-pajeon",
      category: "korean",
      signature: false,
      spicy: 0,
      vegOption: false,
      sharing: true,
      price: 25.0,
      extras: [],
      allergens: { ko: "밀, 계란, 갑각류, 연체류", en: "Wheat, Egg, Shellfish", zh: "小麦、鸡蛋、海鲜" },
      subLabel: "해물파전 · 海鮮蔥餅",
      ko: {
        name: "바삭 해물파전",
        desc: "향긋한 쪽파와 오징어, 새우를 듬뿍 올려 가장자리까지 노릇하고 바삭하게 부쳐낸 정통 해물파전."
      },
      en: {
        name: "Crispy Haemul Pajeon",
        desc: "Golden crisp-edged Korean savoury pancake packed with prawns, calamari, and fresh scallions, served with soy-vinegar dip."
      },
      zh: {
        name: "酥脆海鲜葱饼",
        desc: "外焦里嫩的韩式煎饼，铺满鲜虾、鱿鱼与香葱，配特调酱油醋蘸汁。"
      }
    },
    {
      id: "jeyuk-bokkeum",
      category: "korean",
      signature: false,
      spicy: 2,
      vegOption: false,
      sharing: true,
      price: 29.0,
      extras: ["steamedRice"],
      allergens: { ko: "돼지고기, 대두, 밀, 참깨", en: "Pork, Soy, Wheat, Sesame", zh: "猪肉、大豆、小麦、芝麻" },
      subLabel: "제육볶음 · 辣炒豬肉",
      ko: {
        name: "불향 제육볶음",
        desc: "특제 고추장 양념에 재운 돼지고기를 양파, 대파와 함께 센 불에 볶아내어 밥도둑이자 훌륭한 술안주가 되는 메뉴."
      },
      en: {
        name: "Smoky Jeyuk Bokkeum",
        desc: "Succulent sliced pork stir-fried in smoky gochujang chili glaze with sweet onions, cabbage, and toasted sesame."
      },
      zh: {
        name: "韩式辣炒猪肉",
        desc: "秘制韩式辣椒酱腌制的猪肉片与洋葱大火快炒，微甜香辣、极富锅气。"
      }
    },

    // ==================== HALF & HALF, DUMPLINGS & COMBOS ====================
    {
      id: "jjam-jja-myeon",
      category: "combos",
      signature: true,
      featuredCombo: true,
      spicy: 1,
      vegOption: false,
      sharing: false,
      price: 23.0,
      extras: [],
      allergens: { ko: "밀, 갑각류, 연체류, 돼지고기, 대두", en: "Wheat, Shellfish, Pork, Soy", zh: "小麦、海鲜、猪肉、大豆" },
      subLabel: "짬짜면 · 炸醬炒碼雙拼麵",
      ko: {
        name: "반반 짬짜면",
        desc: "짜장면과 해물 짬뽕을 한 그릇에 반반씩! 무엇을 먹을지 고민되는 날 가장 현명한 한국식 중화의 클래식."
      },
      en: {
        name: "Jjam-Jja-Myeon (Half & Half)",
        desc: "Why choose? Enjoy both Classic Jajangmyeon and Smoky Seafood Jjamppong side by side in our iconic split bowl."
      },
      zh: {
        name: "双拼面（炸酱面+海鲜辣汤面）",
        desc: "一碗尽享经典黑豆炸酱面与香辣海鲜炒码面，专治选择困难症。"
      }
    },
    {
      id: "tang-jja-myeon",
      category: "combos",
      signature: false,
      featuredCombo: true,
      spicy: 0,
      vegOption: false,
      sharing: false,
      price: 26.0,
      extras: ["sauceSide"],
      allergens: { ko: "밀, 돼지고기, 계란, 대두", en: "Wheat, Pork, Egg, Soy", zh: "小麦、猪肉、鸡蛋、大豆" },
      subLabel: "탕짜면 · 糖醋肉炸醬雙拼",
      ko: {
        name: "혼밥 추천 탕짜면",
        desc: "바삭한 등심 탕수육과 진한 짜장면을 혼자서도 부담 없이 즐기는 실속 반반 그릇."
      },
      en: {
        name: "Tang-Jja-Myeon (Pork & Jajang)",
        desc: "Crispy sweet-and-sour pork sirloin paired with Classic Jajangmyeon in one divided bowl — ideal for solo diners."
      },
      zh: {
        name: "一人食双拼（糖醋肉+炸酱面）",
        desc: "外酥里嫩的里脊糖醋肉搭配招牌炸酱面，一人也能畅享双倍满足。"
      }
    },
    {
      id: "gun-mandu",
      category: "combos",
      signature: false,
      spicy: 0,
      vegOption: false,
      sharing: true,
      price: 14.5,
      extras: [],
      allergens: { ko: "밀, 돼지고기, 대두", en: "Wheat, Pork, Soy", zh: "小麦、猪肉、大豆" },
      subLabel: "군만두 (8pcs) · 黃金煎餃",
      ko: {
        name: "수제 스타일 군만두 (8개)",
        desc: "겉면이 바삭하게 부서질 듯 노릇하게 튀겨내어 짜장면·짬뽕과 최고의 궁합을 자랑하는 중식당 필수 사이드."
      },
      en: {
        name: "Crispy Gun-Mandu (8 pcs)",
        desc: "Golden pan-crisped pork and chive dumplings with shattering crunch, served with tangy soy-vinegar dipping sauce."
      },
      zh: {
        name: "黄金脆皮煎饺（8只）",
        desc: "外皮焦香酥脆、内馅多汁，是搭配炸酱面与辣汤面的黄金拍档。"
      }
    },
    {
      id: "combo-a",
      category: "combos",
      signature: true,
      featuredCombo: true,
      spicy: 0,
      vegOption: false,
      sharing: true,
      price: 62.0,
      extras: ["sauceSide"],
      allergens: { ko: "밀, 돼지고기, 갑각류(짬뽕 선택 시), 대두", en: "Wheat, Pork, Shellfish (if Jjamppong), Soy", zh: "小麦、猪肉、海鲜（若选炒码面）、大豆" },
      subLabel: "커플 세트 A · 糖醋肉雙人套餐",
      ko: {
        name: "탕수육 + 면 2그릇 세트 (2인)",
        desc: "등심 탕수육(소) + 짜장면 또는 해물 짬뽕 중 택 2 + 군만두(4개). 멜버른 한국관의 부동의 베스트셀러 세트."
      },
      en: {
        name: "Couple Set A · Tangsuyuk Feast",
        desc: "Small Deungsim Tangsuyuk + any 2 bowls of Jajangmyeon or Seafood Jjamppong + 4 crispy Gun-Mandu dumplings."
      },
      zh: {
        name: "人气双人套餐 A（糖醋肉+双面）",
        desc: "含小份里脊糖醋肉 + 任选2碗炸酱面/海鲜辣汤面 + 4只黄金煎饺，招牌必点组合。"
      }
    },
    {
      id: "combo-b",
      category: "combos",
      signature: false,
      featuredCombo: true,
      spicy: 2,
      vegOption: false,
      sharing: true,
      price: 66.0,
      extras: [],
      allergens: { ko: "밀, 닭고기, 갑각류(짬뽕 선택 시), 대두", en: "Wheat, Chicken, Shellfish (if Jjamppong), Soy", zh: "小麦、鸡肉、海鲜（若选炒码面）、大豆" },
      subLabel: "커플 세트 B · 乾烹雞雙人套餐",
      ko: {
        name: "깐풍기 + 면 2그릇 세트 (2인)",
        desc: "매콤달콤 깐풍기(소) + 짜장면 또는 해물 짬뽕 중 택 2 + 군만두(4개). 불맛과 바삭함을 함께 즐기는 추천 조합."
      },
      en: {
        name: "Couple Set B · Kkanpunggi Feast",
        desc: "Small Crispy Garlic Kkanpunggi + any 2 bowls of Jajangmyeon or Seafood Jjamppong + 4 crispy Gun-Mandu dumplings."
      },
      zh: {
        name: "人气双人套餐 B（干烹鸡+双面）",
        desc: "含小份招牌干烹鸡 + 任选2碗炸酱面/海鲜辣汤面 + 4只黄金煎饺，香辣过瘾。"
      }
    },

    // ==================== DRINKS ====================
    {
      id: "tsingtao",
      category: "drinks",
      signature: false,
      spicy: 0,
      vegOption: true,
      sharing: false,
      price: 9.5,
      extras: [],
      allergens: { ko: "보리 맥아 (글루텐)", en: "Barley Malt (Gluten)", zh: "大麦芽（麸质）" },
      subLabel: "칭따오 맥주 · 青島啤酒",
      ko: {
        name: "칭따오 라거 (330ml)",
        desc: "기름진 중화요리의 뒷맛을 깔끔하게 잡아주는 청량하고 가벼운 라거 맥주."
      },
      en: {
        name: "Tsingtao Lager (330ml)",
        desc: "Crisp, refreshing Chinese lager brewed with pure spring water — the classic companion to Tangsuyuk and Kkanpunggi."
      },
      zh: {
        name: "青岛啤酒（330ml）",
        desc: "清爽顺口的经典拉格啤酒，配热炒与糖醋肉解腻绝佳。"
      }
    },
    {
      id: "soju",
      category: "drinks",
      signature: false,
      spicy: 0,
      vegOption: true,
      sharing: true,
      price: 16.0,
      extras: [],
      allergens: { ko: "해당 없음", en: "None", zh: "无常见过敏原" },
      subLabel: "소주 · 韓國燒酒",
      ko: {
        name: "참이슬 / 진로 소주 (360ml)",
        desc: "얼큰한 짬뽕 국물이나 해물전골에 곁들이기 좋은 깔끔한 한국 소주 (오리지널 / 프레쉬 / 과일맛)."
      },
      en: {
        name: "Korean Soju (360ml)",
        desc: "Chilled Korean soju — choose Classic, Fresh, or Fruit-infused (Peach, Green Grape, Plum) to pair with spicy hotpots."
      },
      zh: {
        name: "韩国真露烧酒（360ml）",
        desc: "冰镇清爽的韩国烧酒（原味/清香/青提/水蜜桃），配海鲜火锅绝配。"
      }
    },
    {
      id: "yantai-baijiu",
      category: "drinks",
      signature: false,
      spicy: 0,
      vegOption: true,
      sharing: true,
      price: 26.0,
      extras: [],
      allergens: { ko: "해당 없음", en: "None", zh: "无常见过敏原" },
      subLabel: "연태고량주 · 煙台古釀",
      ko: {
        name: "연태고량주 (250ml)",
        desc: "은은한 파인애플과 배 향기가 감돌며 목 넘김이 부드러운 정통 중식 백주. 팔보채·양장피와 환상의 궁합."
      },
      en: {
        name: "Yantai Baijiu (250ml)",
        desc: "Fragrant traditional Chinese sorghum spirit with delicate pear and pineapple notes — pairs wonderfully with Palbochae."
      },
      zh: {
        name: "烟台古酿高粱酒（250ml）",
        desc: "果香幽雅、入口绵柔，搭配八宝菜与两张皮回味悠长。"
      }
    },
    {
      id: "roasted-barley-tea",
      category: "drinks",
      signature: false,
      spicy: 0,
      vegOption: true,
      sharing: false,
      price: 4.5,
      extras: [],
      allergens: { ko: "보리", en: "Barley", zh: "大麦" },
      subLabel: "구수한 보리차 / 탄산음료 · 大麥茶 / 軟飲",
      ko: {
        name: "아이스 보리차 · 자스민차 · 탄산음료",
        desc: "구수하게 우려낸 보리차, 향긋한 자스민차 또는 코카콜라·스프라이트·배음료 중 선택하실 수 있습니다."
      },
      en: {
        name: "Iced Barley Tea / Jasmine / Soft Drinks",
        desc: "House-brewed roasted barley tea, fragrant jasmine tea, Korean pear juice, or chilled Coke / Sprite."
      },
      zh: {
        name: "冰大麦茶 / 茉莉花茶 / 软饮",
        desc: "店内现泡大麦茶、清香茉莉花茶、韩国梨汁或冰镇可乐/雪碧。"
      }
    }
  ]
};
