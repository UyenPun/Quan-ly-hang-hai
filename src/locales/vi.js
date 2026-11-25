export default {
  common: {
    themeLight: 'Sáng',
    themeDark: 'Tối',
    themeLightTitle: 'Chuyển sang giao diện Sáng',
    themeDarkTitle: 'Chuyển sang giao diện Tối',
    langAria: 'Ngôn ngữ',
    gitHubRepo: 'Mã nguồn GitHub',
    footer: {
      live: 'Live (42ms)',
      station: 'Trạm kiểm soát:',
      stationName: 'Vung Tau Station (10°20\'N 107°04\'E)',
      sync: 'Đồng bộ:',
      syncAgo: '2s trước',
      vesselsOnline: 'Tàu trực tuyến:',
      coord: 'Tọa độ:',
      quickSearch: 'Tìm nhanh'
    },
    header: {
      tracking: 'Đang theo dõi:',
      weatherAlert: 'Bão Cấp 7 (Khu vực Vũng Tàu)',
      weatherAlertShort: 'Bão Cấp 7',
      utcTitle: 'Giờ quốc tế phối hợp (UTC)',
      officerName: 'Trực ban Cảng',
      officerRole: 'Ca 1 (00:00 - 08:00)',
      openMenu: 'Mở thanh điều hướng',
      closeMenu: 'Đóng thanh điều hướng',
      selectVesselAria: 'Chọn tàu đang theo dõi',
      accountMenuAria: 'Tài khoản đang đăng nhập',
      goToIntro: 'Trang giới thiệu VTS',
      switchPortal: 'Đổi cổng / Tài khoản',
      logout: 'Đăng xuất'
    }
  },
  nav: {
    overview: 'Tổng quan',
    capabilities: 'Năng lực',
    features: 'Tính năng',
    designSystem: 'Design System',
    standards: 'Chuẩn S-57',
    liveMap: 'Hải đồ Live',
    twin3d: 'Mô hình 3D',
    more: 'Thêm',
    openMenu: 'Mở menu điều hướng',
    closeMenu: 'Đóng menu điều hướng',
    navigationTitle: 'Điều hướng',
    preferencesTitle: 'Tùy chọn',
    login: 'Đăng nhập',
    enterVts: 'Vào VTS Live',
    workspace: 'Khu làm việc'
  },
  hero: {
    kicker: 'SEAPULSE VTS · GIÁM SÁT & ĐIỀU PHỐI LUỒNG HÀNG HẢI QUỐC GIA',
    kickerNum: '01',
    kickerText: 'HỆ THỐNG VTS HÀNG HẢI QUỐC GIA',
    titleLine1: 'Từ tín hiệu radar AIS,',
    titleLine2: 'đến toàn cảnh luồng an toàn',
    desc: 'Nền tảng VTS thế hệ mới được thiết kế để số hoá hải đồ ECDIS, điều phối tàu cập bến và cảnh báo sớm nguy cơ đâm va CPA/TCPA cho toàn vùng nước cảng biển Vũng Tàu - Thị Vải - Sài Gòn.',
    exploreBtn: 'Khám phá hải trình',
    vtsLiveBtn: 'Vào Bảng Điều Hành VTS Live',
    cmdCopy: '$ vts connect --freq 161.975MHz',
    metric1Val: '100%',
    metric1Label: 'Bao phủ luồng lạch',
    metric2Val: '< 3s',
    metric2Label: 'Độ trễ cập nhật AIS',
    metric3Val: 'S-57/S-63',
    metric3Label: 'Chuẩn hải đồ quốc tế'
  },
  capabilities: {
    kickerNum: '03',
    kickerText: 'NĂNG LỰC CỐT LÕI ORBIT',
    title: 'Một nền tảng, nhiều năng lực làm việc như một khối.',
    desc: 'Mỗi chuyến hải trình cần dữ liệu AIS thời gian thực, hải đồ số ENC, radar bờ và hoa tiêu cập bến ăn khớp hoàn hảo với nhau. Các phân hệ kết nối chung một quy trình và đồng bộ từng giây, loại bỏ hoàn toàn điểm mù trên luồng hàng hải.',
    quoteText: '“Trên luồng hàng hải hẹp, một sai lệch 0.1 hải lý hay quyết định trễ 30 giây có thể trả giá bằng cả chuyến tàu. Dữ liệu chuẩn xác từng giây là sinh mệnh.”',
    quoteAuthor: 'Chỉ huy ca trực Đài VTS Vũng Tàu',
    hubTag: 'HỆ THỐNG VTS',
    hubLabel: 'Điều hành luồng an toàn',
    cards: {
      web: {
        title: 'Phần mềm web',
        desc: 'Ứng dụng quản lý thời gian thực, giao diện hải đồ số ECDIS, máy chủ VTS và cổng phân phối dữ liệu cho hoa tiêu.'
      },
      ais: {
        title: 'Định vị & Nhúng',
        desc: 'Thu phát sóng AIS 161.975MHz, driver giải mã bản tin NMEA, bám mục tiêu radar bờ và thuật toán bù trôi dạt.'
      },
      port: {
        title: 'Cầu bến & Hoa tiêu',
        desc: 'Nguyên lý luồng hàng hải, kiểm soát cầu bến Cát Lái - Cái Mép, bố trí tàu lai dắt và xếp dỡ hàng hóa tối ưu.'
      },
      safety: {
        title: 'Thử nghiệm & Hồ sơ',
        desc: 'Thử chức năng CPA/TCPA tránh va chạm, khoanh vùng áp thấp nhiệt đới, nghiệm thu an toàn hàng hải và cấp phép rời bến.'
      }
    }
  },
  features: {
    kickerNum: '04',
    kickerText: 'CÔNG CỤ ĐIỀU PHỐI VTS',
    title: '3 việc đài chỉ huy VTS hay dùng nhất',
    desc: 'Các công cụ đắc lực nhất được thiết kế riêng cho ca trực đài VTS, hoa tiêu và sĩ quan điều hành luồng hàng hải.',
    card1: {
      title: 'Điều phối luồng như hoa tiêu',
      desc: 'Cung cấp sẵn các kịch bản hải trình phân luồng nước lớn, triều rút và mùa bão để hoa tiêu lựa chọn trực tiếp.',
      planLabel: 'Phương án:',
      scenarioStorm: 'Mùa bão',
      noteA: 'Kịch bản A: Nước lớn Vũng Tàu - Cát Lái (Ưu tiên SOG > 12 kn)',
      noteB: 'Kịch bản B: Nước ròng Soài Rạp (Hạn chế mớn nước < 11m)',
      noteStorm: 'Kịch bản Bão: Cấm xuất bến Phao 0, neo chờ Vịnh Gành Rái'
    },
    card2: {
      title: 'Soi xung đột & va chạm',
      desc: 'Quét radar liên tục từ 375m đến 10 hải lý rồi xuất bảng cảnh báo sớm. Sĩ quan chỉ cần bấm lệnh xử lý.',
      colWarning: 'CẢNH BÁO LUỒNG',
      colLevel: 'MỨC',
      cpaWarning: 'CPA < 0.2 NM: Ever Given',
      urgent: 'Khẩn',
      speedWarning: 'Quá tốc độ eo luồng Thị Vải',
      warning: 'Cảnh báo',
      pilotLate: 'Trễ đón hoa tiêu Phao số 0',
      waiting: 'Chờ'
    },
    card3: {
      title: 'App hoa tiêu',
      badge: 'BETA',
      desc: 'Bản mẫu HTML nằm trong khung máy, bấm qua lại giữa các màn được. Dành cho hoa tiêu trên xuồng lai dắt.',
      pilotVoyage: 'Hải trình Pilot',
      vessel1Sub: 'Cầu B1 · 14 Knots',
      vessel2Sub: 'Phao 0 · Neo luồng'
    }
  },
  standards: {
    kickerNum: '06',
    kickerText: 'CHUẨN KỸ THUẬT QUỐC TẾ',
    title: 'Tuân thủ toàn diện các quy chuẩn IHO & IEC',
    desc: 'SeaPulse VTS được thiết kế bám sát các tiêu chuẩn khắt khe nhất của Tổ chức Thủy đạc Quốc tế (IHO) và Hiệp hội Hải đăng Quốc tế (IALA) cho hệ thống VTS bờ biển và hải đồ ECDIS.',
    s57: {
      name: 'Chuẩn Hải Đồ Số Hóa ENC',
      info: 'Định dạng véc-tơ chuẩn hóa lưu trữ độ sâu luồng, phao tiêu, chướng ngại vật và luồng hàng hải quốc gia.'
    },
    s63: {
      name: 'Bảo Mật & Xác Thực Khóa',
      info: 'Mã hoá dữ liệu hải đồ chống giả mạo toạ độ, quản lý bản quyền số OEM và xác thực chữ ký số thời gian thực.'
    },
    iec: {
      name: 'Ký Hiệu Biểu Tượng ECDIS',
      info: 'Quy định màu sắc, độ tương phản hiển thị ngày/đêm và hình họa AIS cho tàu hàng hải trên màn hình radar.'
    },
    iala: {
      name: 'Vận Hành Đài VTS Bờ Biển',
      info: 'Khung quy chuẩn giám sát tàu bè, hỗ trợ điều hướng luồng hẹp và cảnh báo sớm nguy cơ đâm va CPA/TCPA.'
    }
  },
  cta: {
    badge: 'SẴN SÀNG TRIỂN KHAI',
    title: 'Khởi động ca trực giám sát hải trình',
    desc: 'Truy cập bảng điều khiển VTS để theo dõi tàu thuyền thời gian thực trên luồng Vũng Tàu - Sài Gòn.',
    btn: 'Mở Bảng Điều Khiển VTS Live'
  },
  footer: {
    brandCopy: 'Hệ thống Quản lý & Giám sát Luồng Hàng hải Quốc gia · Chuẩn IHO S-57 / S-63',
    version: 'Phiên bản v1.0.4 Maritime Pro'
  },
  sidebar: {
    collapse: 'Thu gọn Menu',
    dockExpand: 'Mở rộng bảng danh mục',
    dockCollapse: 'Thu hẹp thành thanh Dock',
    menu: {
      intro: 'Trang Giới thiệu VTS',
      map: 'Hải đồ AIS Live',
      pilot: 'Trạm Dẫn Tàu Hoa Tiêu',
      twin3d: 'Mô hình 3D Cảng',
      fleet: 'Quản lý Đội tàu',
      voyage: 'Kế hoạch Hành trình',
      berths: 'Cầu bến & Cảng biển',
      cargo: 'Hàng hóa & Vận đơn',
      'design-system': 'Design System',
      crew: 'Thuyền viên & Ca trực',
      bunker: 'Nhiên liệu & Kỹ thuật',
      settings: 'Cài đặt hệ thống'
    }
  },
  auth: {
    backToIntro: 'Về trang giới thiệu',
    title: 'Đăng nhập hệ thống',
    portals: {
      groupLabel: 'Cổng truy cập',
      vts: 'Đài VTS',
      pilot: 'Hoa tiêu',
      agent: 'Đại lý'
    },
    portalRoles: {
      vts: 'Điều phối radar toàn vùng',
      pilot: 'Dẫn tàu luồng Phao 0 – Cái Mép',
      agent: 'Khai báo hàng hóa & vận đơn'
    },
    fields: {
      emailLabel: 'Email',
      emailPlaceholder: 'Nhập email',
      passwordLabel: 'Mật khẩu',
      passwordPlaceholder: 'Nhập mật khẩu'
    },
    actions: {
      submit: 'Đăng nhập',
      google: 'Đăng nhập bằng Google',
      forgotPassword: 'Quên mật khẩu?',
      showPassword: 'Hiện mật khẩu',
      hidePassword: 'Ẩn mật khẩu',
      backToWorkspace: 'Về khu làm việc'
    },
    divider: 'hoặc',
    footer: {
      noAccount: 'Chưa có tài khoản?',
      contactAdmin: 'Liên hệ quản trị VTS'
    },
    errors: {
      emailRequired: 'Chưa nhập email',
      emailFormat: 'Email phải có dấu @ và tên miền',
      passwordRequired: 'Chưa nhập mật khẩu',
      invalidCredentials: 'Email hoặc mật khẩu chưa đúng'
    },
    status: {
      successRedirect: 'Đã xác thực, đang chuyển tới phân hệ làm việc',
      redirectNotice: 'Vui lòng đăng nhập để mở phân hệ "{tab}". Sau khi đăng nhập sẽ tự động chuyển vào đúng màn hình.',
      workspaceNotice: 'Vui lòng đăng nhập và chọn cổng (Đài VTS / Hoa tiêu / Đại lý) để vào khu điều hành.',
      googlePending: 'Đăng nhập Google chưa khả dụng: cần cấu hình OAuth2 ở backend.',
      forgotSentWithEmail: 'Nếu {email} đã đăng ký, hướng dẫn đặt lại mật khẩu sẽ được gửi tới hộp thư đó.',
      forgotPrompt: 'Chưa thể gửi khôi phục: vui lòng nhập email vào ô Email phía trên trước.',
      requestAccessInfo: 'Liên hệ quản trị viên đài VTS (vts-admin@seapulse.vn) để được cấp tài khoản truy cập.'
    }
  },
  port3d: {
    kicker: 'SEAPULSE 3D DIGITAL TWIN',
    title: 'Cảng Cái Mép · Tàu VNS PACIFIC & Cẩu STS-01',
    canvasAria: 'Mô hình 3D tương tác cảng container và tàu biển',
    viewsAria: 'Các góc nhìn camera 3D',
    loading: 'Đang khởi tạo cảnh 3D & kết cấu PBR...',
    errorTitle: 'Không thể khởi tạo WebGL 3D',
    hint: 'Kéo chuột trái để xoay · Cuộn để thu phóng · Chuột phải để kéo · Bấm vào tàu/cẩu/container để soi chi tiết',
    status: {
      running: 'Đang mô phỏng',
      paused: 'Tạm dừng'
    },
    lighting: {
      dusk: 'Hoàng hôn',
      daylight: 'Ban ngày',
      night: 'Ca đêm'
    },
    renderMode: {
      pbr: 'PBR Thực tế',
      cutaway: 'Mặt cắt',
      wireframe: 'Wireframe'
    },
    views: {
      overview: 'Toàn cảnh',
      vessel: 'Tàu VNS Pacific',
      crane: 'Cẩu STS-01',
      quay: 'Cầu cảng & AGV',
      vts: 'Tháp VTS & Phao',
      top: 'Hải đồ Top'
    },
    controls: {
      title: 'Điều khiển 3D & Động học',
      subtitle: '3Dviz Pro Max · PBR + Rig Ánh sáng',
      locked: 'Twistlock: Đang khóa',
      unlocked: 'Twistlock: Mở',
      lightingLabel: 'Ánh sáng & Thời điểm',
      renderLabel: 'Chế độ hiển thị (Inspection)',
      cycleLabel: 'Chu trình bốc dỡ STS-01',
      speedLabel: 'Tốc độ mô phỏng',
      swell: 'Sóng biển & Phao'
    },
    inspector: {
      catalogTitle: 'Đối tượng trong cảnh 3D',
      catalogSubtitle: 'Bấm trực tiếp trên mô hình hoặc chọn bên dưới',
      objectsCount: 'đối tượng'
    },
    actions: {
      play: 'Chạy',
      pause: 'Tạm dừng',
      reset: 'Đặt lại',
      resetView: 'Về toàn cảnh',
      focusCamera: 'Lấy nét Camera',
      backToList: 'Danh sách'
    }
  }
}
