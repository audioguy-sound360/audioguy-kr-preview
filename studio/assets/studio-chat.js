/* ============================================================
   AUDIOGUY STUDIO — AI concierge engine
   Used by /studio/ (floating widget) and /studio/chat/ (full screen)
   Knowledge base: work/audioguy-studio-ai-cs-kb.md
                   work/audioguy-studio-2yr-archive.md
   Rule: never invent a price or a confirmed date. Hold items that
   need a person (discount, final quote, calendar confirmation).
   ============================================================ */
(function (global) {
  'use strict';

  /* ----------------------------------------------------------
     1. UI strings
     ---------------------------------------------------------- */
  var UI = {
    ko: {
      title: 'AUDIOGUY AI 상담', sub: 'STUDIO · 통의동',
      ph: '질문을 입력하세요', send: '보내기', close: '상담 닫기',
      introK: 'AI CONCIERGE · 통의동 스튜디오',
      introH: '무엇을 도와드릴까요?',
      introP: '위치·주차·요금·조율·실황 녹음·유통까지 바로 안내해 드립니다. 예약은 녹음 용도와 희망 일시를 여쭌 뒤, 예약·견적 문의로 연결해 드립니다.',
      facts: ['경복궁역 3-1번 출구 도보 3~4분', '콩쿨 촬영 1시간 27만원 (VAT 포함)', '음반 1프로 45만원부터 (VAT 별도)'],
      quickLabel: '빠른 질문',
      switched: '한국어로 안내드릴게요.',
      slotHead: '기준으로 비어 있는 시간입니다. 원하시는 시간을 눌러 주세요.',
      closedDay: '은(는) 종일 일정이 있어 예약을 받기 어렵습니다.',
      fullDay: '은(는) 남은 빈 시간이 없습니다.',
      altDays: '가까운 빈 날짜입니다.',
      calNote: '캘린더상 비어 있는 시간이며 최종 확정은 아닙니다.'
    },
    en: {
      title: 'AUDIOGUY AI Concierge', sub: 'STUDIO · Seoul',
      ph: 'Type your question', send: 'Send', close: 'Close',
      introK: 'AI CONCIERGE · TONGUI-DONG STUDIO',
      introH: 'How can I help you?',
      introP: 'I can answer questions about location, parking, rates, piano tuning, live recording and release. For a booking I ask what the session is for and when you would like to come, then take you to the booking form.',
      facts: ['3–4 min from Gyeongbokgung Stn. Exit 3-1', 'Audition video KRW 270,000 / hour (VAT incl.)', 'Album recording from KRW 450,000 per 3-hour pro'],
      quickLabel: 'Quick questions',
      switched: 'I will continue in English.',
      slotHead: 'is free on the calendar. Tap a time to use it.',
      closedDay: 'is blocked by an all-day schedule, so a booking is not possible.',
      fullDay: 'has no free slot left.',
      altDays: 'The nearest open dates:',
      calNote: 'Calendar-free times only — not yet confirmed.'
    },
    ja: {
      title: 'AUDIOGUY AI コンシェルジュ', sub: 'STUDIO · 通義洞',
      ph: 'ご質問を入力してください', send: '送信', close: '閉じる',
      introK: 'AI CONCIERGE · 通義洞スタジオ',
      introH: 'どのようなご用件でしょうか。',
      introP: '場所・駐車場・料金・調律・ライブ録音・リリースについてご案内します。ご予約は録音の用途とご希望日時を伺い、予約・見積フォームへご案内します。',
      facts: ['景福宮駅3-1番出口から徒歩3〜4分', 'コンクール収録 1時間270,000ウォン（VAT込）', 'アルバム録音 1プロ450,000ウォンから（VAT別）'],
      quickLabel: 'よくある質問',
      switched: '日本語でご案内します。',
      slotHead: 'はカレンダー上空いています。ご希望の時間をお選びください。',
      closedDay: 'は終日予定が入っており、ご予約を承ることができません。',
      fullDay: 'は空き時間がありません。',
      altDays: '直近の空き日です。',
      calNote: 'カレンダー上の空き時間で、確定ではありません。'
    }
  };

  /* ----------------------------------------------------------
     2. Knowledge base
     ---------------------------------------------------------- */
  var KB = [
    {
      id: 'greet',
      kw: ['안녕하세요', '안녕', '반가', 'hello', 'good morning', 'good afternoon', 'こんにちは', 'はじめまして'],
      a: {
        ko: '안녕하세요. 오디오가이 통의동 스튜디오 AI 상담입니다.\n위치·주차·요금·조율·실황 녹음·유통까지 바로 안내해 드리고, 예약은 녹음 용도와 희망 일시를 여쭌 뒤 예약·견적 문의로 연결해 드립니다.\n아래 버튼을 누르시거나 궁금한 점을 입력해 주세요.',
        en: 'Hello — this is the AI concierge for AUDIOGUY STUDIO in Tongui-dong, Seoul.\nI can help with location, parking, rates, piano tuning, live recording and release, and I can start a booking by asking what the session is for and when you would like to come.\nTap a button below or type your question.',
        ja: 'こんにちは。オーディオガイ通義洞スタジオのAIコンシェルジュです。\n場所・駐車場・料金・調律・ライブ録音・リリースについてご案内します。ご予約は用途とご希望日時を伺ってから予約・見積フォームへご案内します。\n下のボタンか、ご質問をご入力ください。'
      }
    },
    {
      id: 'location',
      kw: ['위치', '주소', '어디', '오시는 길', '찾아', '경복궁역', '효자로', '지하철', 'location', 'address', 'where', 'subway', '場所', '住所', 'アクセス', '最寄'],
      link: {
        ko: ['네이버 지도에서 보기', 'https://map.naver.com/p/search/%EC%98%A4%EB%94%94%EC%98%A4%EA%B0%80%EC%9D%B4%20%ED%9A%A8%EC%9E%90%EB%A1%9C%2023'],
        en: ['Open in Google Maps', 'https://www.google.com/maps/search/?api=1&query=AUDIOGUY+23+Hyojaro+Jongno-gu+Seoul'],
        ja: ['Google マップで開く', 'https://www.google.com/maps/search/?api=1&query=AUDIOGUY+23+Hyojaro+Jongno-gu+Seoul']
      },
      a: {
        ko: '서울 종로구 효자로 23, 국제항운 빌딩 지하 1층입니다.\n3호선 경복궁역 3-1번 출구에서 청와대 방향으로 200m, 도보 3~4분입니다. 건물 간판이 작으니 ‘국제항운’ 표지를 확인하시고, 지하 입구 인터폰으로 오디오가이를 눌러 주세요.\n주말·공휴일에는 광화문·경복궁 인근 집회로 교통이 혼잡할 수 있어 이동 전 확인을 권합니다.',
        en: 'B1, Gukje Hangun Building, 23 Hyojaro, Jongno-gu, Seoul.\nFrom Gyeongbokgung Station (Line 3), Exit 3-1, walk 200 m toward the Blue House — 3–4 minutes. The building sign is small: look for “Gukje Hangun” and press AUDIOGUY on the basement intercom.\nOn weekends and public holidays protests near Gwanghwamun and Gyeongbokgung can slow traffic, so please check before you travel.',
        ja: 'ソウル市鍾路区孝子路23、国際ハンウン建物の地下1階です。\n3号線・景福宮駅3-1番出口から青瓦台方向へ200m、徒歩3〜4分です。建物の看板が小さいので「国際ハンウン」の表示をご確認のうえ、地下入口のインターホンでオーディオガイをお呼び出しください。\n週末・祝日は光化門・景福宮周辺のデモで交通が混み合うことがあります。お出かけ前にご確認ください。'
      }
    },
    {
      id: 'parking',
      kw: ['주차', '주차장', '차단문', '차 가져', 'parking', 'car', '駐車', '駐車場'],
      a: {
        ko: '주차는 평일 18시 이전까지 2대 가능합니다. 오디오가이 전용 1대와 건물 공용 1대이고, 공용 자리는 빈자리가 있을 때만 쓸 수 있습니다.\n주말에는 지하 주차장 차단문이 내려가 있습니다. 완전히 열린 뒤 진입해 주세요. 개방 후 약 20초 뒤 자동으로 닫히고 주차 관리인은 없습니다.\n관객 차량은 건물 주차가 어려워 경복궁 공영주차장 등 인근 유료주차장을 이용해 주세요. 공연 관계자 차량은 사전에 협의해 주시면 안내드립니다.',
        en: 'Parking is available for up to two cars on weekdays before 18:00 — one dedicated AUDIOGUY space and one shared building space when free.\nAt weekends the basement barrier is down: enter only after it is fully open. It closes automatically about 20 seconds later and there is no attendant.\nAudience cars cannot use the building; please use a nearby paid car park such as the Gyeongbokgung public parking. Vehicles for performers can be arranged in advance.',
        ja: '駐車場は平日18時まで2台までご利用いただけます（オーディオガイ専用1台＋建物共用1台、共用は空きがある場合）。\n週末は地下駐車場の遮断機が下りています。完全に開いてからご進入ください。開いて約20秒で自動的に閉まり、管理人はいません。\nお客様のお車は建物に駐車できませんので、景福宮公営駐車場など近隣の有料駐車場をご利用ください。出演関係者のお車は事前にご相談ください。'
      }
    },
    {
      id: 'hours',
      kw: ['영업시간', '몇 시까지', '운영시간', '상담 시간', 'hours', 'open', '営業時間', '何時まで'],
      a: {
        ko: '예약제로 운영하며 상담은 10:00–19:00입니다.\n녹음은 예약하신 시간에 맞춰 진행되고, 대관자·공연 관계자는 대관 시작 30분 전부터 입장하실 수 있습니다. 그 이전에는 입장이나 대기가 어렵습니다.',
        en: 'We work by appointment; office hours for enquiries are 10:00–19:00.\nSessions run at the booked time, and performers may enter 30 minutes before a hall booking — earlier entry or waiting is not possible.',
        ja: '完全予約制で、お問い合わせ対応は10:00〜19:00です。\n録音はご予約の時間に合わせて行い、ホール利用の方は開始30分前から入場いただけます。それ以前の入場・待機はご遠慮いただいています。'
      }
    },
    {
      id: 'audition',
      kw: ['콩쿨', '입시', '제출용', '오디션', 'audition', 'competition', 'コンクール', '入試', 'オーディション'],
      a: {
        ko: '콩쿨·입시 제출용 촬영녹음은 1시간 270,000원(VAT 포함), 추가 1시간 250,000원입니다.\n마이킹 녹음과 고정 카메라 1대 촬영을 함께 진행하고, 여러 번 녹음·촬영한 뒤 고르신 OK 테이크 1건을 음원+영상 합본 1건으로 납품합니다. 영상이나 편집본을 더 원하시면 사전 협의 후 추가금이 있습니다.\n결과물을 받고 싶은 날짜가 있으면 예약 시 함께 알려 주세요. 당일 납품도 협의해 진행합니다.',
        en: 'Audition and competition video recording is KRW 270,000 for the first hour (VAT included) and 250,000 for each additional hour.\nWe record through microphones and film with one fixed camera at the same time. After several takes you choose one OK take, delivered as a single file with audio and video combined. Extra videos or edited versions are quoted in advance.\nIf you have a deadline, tell us when you book — same-day delivery can be arranged.',
        ja: 'コンクール・入試用の収録は1時間270,000ウォン（VAT込）、延長1時間は250,000ウォンです。\nマイク録音と固定カメラ1台での撮影を同時に行い、複数テイクから選んでいただいたOKテイク1本を、音源と映像をまとめた1ファイルで納品します。映像や編集版の追加は事前にお見積りします。\nお受け取りのご希望日があればご予約時にお知らせください。当日納品もご相談いただけます。'
      }
    },
    {
      id: 'album',
      kw: ['음반', '음원 녹음', '앨범', '레코딩', 'album', 'recording session', 'cd 녹음', 'アルバム', '音源録音', 'レコーディング'],
      a: {
        ko: '음반·음원 녹음은 1프로(3시간) 기준으로 솔로·듀엣 450,000원, 트리오·콰르텟 500,000원, 5~15인 550,000원, 15인 이상 합창 650,000원입니다(VAT 별도).\n1시간 추가는 150,000원, 1일(10시간)은 1,200,000원입니다. 편집·믹싱·마스터링은 별도 견적입니다.\nMR·악보·클릭 파일은 예약 후 메일로 미리 보내 주세요.',
        en: 'Album and audio recording is quoted per “1 pro” (3 hours): KRW 450,000 for solo/duet, 500,000 for trio/quartet, 550,000 for 5–15 players and 650,000 for a choir of 15 or more (VAT excluded).\nEach additional hour is 150,000 and a full day (10 hours) is 1,200,000. Editing, mixing and mastering are quoted separately.\nPlease send MR, scores and click files by email before the session.',
        ja: 'アルバム・音源録音は1プロ（3時間）単位で、ソロ・デュオ450,000ウォン、トリオ・カルテット500,000ウォン、5〜15名550,000ウォン、15名以上の合唱650,000ウォン（VAT別）です。\n延長1時間は150,000ウォン、1日（10時間）は1,200,000ウォンです。編集・ミックス・マスタリングは別途お見積りです。\nMR・スコア・クリックは事前にメールでお送りください。'
      }
    },
    {
      id: 'quartet',
      kw: ['4중주', '사중주', '현악', '스트링', 'quartet', 'string', '四重奏', '弦楽'],
      a: {
        ko: '현악 4중주는 1프로(3시간) 500,000원에 VAT 50,000원을 더해 550,000원입니다. 2시간으로 진행하시면 400,000원에 VAT 포함 440,000원입니다.\n세팅비와 악기비는 별도로 받지 않습니다. 조율은 단원들이 직접 하시고 별도 청구가 없습니다.',
        en: 'For a string quartet, 1 pro (3 hours) is KRW 500,000 plus 10% VAT — 550,000 in total. Two hours is 400,000 plus VAT, 440,000.\nThere is no separate set-up or instrument fee, and the players tune among themselves at no extra charge.',
        ja: '弦楽四重奏は1プロ（3時間）500,000ウォン＋VAT50,000ウォンで合計550,000ウォンです。2時間の場合は400,000ウォン＋VATで440,000ウォンです。\nセッティング費・楽器費は別途いただきません。調弦は演奏者の皆さまで行っていただき、追加料金はありません。'
      }
    },
    {
      id: 'hall',
      kw: ['대관', '홀 대여', '공연장', '리허설', 'hall rental', 'venue', 'ホール利用', '貸切', 'リハーサル'],
      a: {
        ko: '공연·리허설 대관은 3시간 600,000원부터, 1시간 추가 200,000원입니다(VAT 별도). 리허설만 하시면 1시간 150,000원, 조명 대여는 1일 50,000원입니다.\n대관자와 관계자는 시작 30분 전부터 입장할 수 있고, 준비·리허설·관객 입장·정리까지 대관 시간 안에 마쳐 주셔야 합니다. 홀 안에서는 음식물·음료 반입이 어렵고 라운지에서 취식해 주세요.\n기물 파손 시에는 배상 책임이 있습니다.',
        en: 'Hall rental for concerts and rehearsals starts at KRW 600,000 for 3 hours, with each additional hour 200,000 (VAT excluded). Rehearsal only is 150,000 per hour and lighting rental is 50,000 per day.\nPerformers may enter 30 minutes before the booking; set-up, rehearsal, audience entry and clean-up must finish within the booked time. Food and drink are not allowed in the hall — please use the lounge.\nDamage to the facility or equipment is charged to the hirer.',
        ja: 'コンサート・リハーサルでのホール利用は3時間600,000ウォンから、延長1時間200,000ウォン（VAT別）です。リハーサルのみは1時間150,000ウォン、照明レンタルは1日50,000ウォンです。\n利用者・関係者は開始30分前から入場でき、セッティング・リハーサル・入場・後片付けまで利用時間内にお願いしています。ホール内での飲食はご遠慮いただき、ラウンジをご利用ください。\n施設・備品の破損はご負担いただきます。'
      }
    },
    {
      id: 'live',
      kw: ['실황', '로케이션', '출장', '라이브', 'live recording', 'location recording', 'on location', 'ライブ録音', 'ロケーション', '出張'],
      a: {
        ko: '공연 실황·로케이션 녹음은 톤마이스터와 엔지니어 2명이 팀으로 출장합니다. 리허설과 본 공연을 함께 녹음한 뒤 좋은 부분을 패치해 완성하고, 공연장 울림에 맞춰 마이크를 현장에서 설계합니다.\n로케이션은 1일 3,100,000원부터이고 규모와 후반 범위에 따라 달라집니다. 공연음향(PA)은 1일 1,100,000원입니다.\n스튜디오 공연과 함께 하시면 실황녹음·영상촬영(고정 카메라 1대) 400,000원이 추가됩니다.',
        en: 'For live and location recording a tonmeister and two engineers travel as a team. We record the rehearsal and the concert, patch the best passages and design the microphone set-up for the hall on site.\nLocation recording starts at KRW 3,100,000 per day, depending on scale and post-production; concert PA is 1,100,000 per day.\nCombined with a concert in our hall, live audio and one fixed-camera video add KRW 400,000.',
        ja: 'ライブ・ロケーション録音は、トーンマイスターとエンジニア2名のチームで伺います。リハーサルと本番を録音し、良い部分をパッチして仕上げ、ホールの響きに合わせてマイクを現地で設計します。\nロケーションは1日3,100,000ウォンからで、規模と後処理の範囲により変わります。コンサートPAは1日1,100,000ウォンです。\n当スタジオでの公演と合わせる場合、ライブ録音＋固定カメラ1台の映像撮影を400,000ウォンで追加できます。'
      }
    },
    {
      id: 'post',
      kw: ['믹싱', '마스터링', '편집', '후반', '보컬튠', 'mixing', 'mastering', 'editing', 'post-production', 'ミックス', 'マスタリング', '編集', '後処理'],
      a: {
        ko: '후반 작업은 1곡 기준으로 유튜브 업로드용 편집·믹싱·마스터링이 250,000원, 음원·음반용이 350,000원입니다(VAT 별도).\n음반 단위는 피아노 솔로·듀오 이상 믹싱 1,500,000원, 마스터링 1,200,000원이고, 보컬 튠은 1곡 100,000원, Dolby Atmos 믹싱은 1곡 1,200,000원입니다.\n엔지니어와 함께 들으며 수정하는 방문 믹싱도 일정을 협의해 진행합니다.',
        en: 'Post-production per song: editing, mixing and mastering for YouTube is KRW 250,000; for album or streaming release 350,000 (VAT excluded).\nAt album level, mixing is 1,500,000 and mastering 1,200,000; vocal tuning is 100,000 per song and Dolby Atmos mixing 1,200,000 per song.\nAn attended mixing session, listening together with the engineer, can be arranged.',
        ja: '後処理は1曲単位で、YouTube用の編集・ミックス・マスタリングが250,000ウォン、音源・アルバム用が350,000ウォン（VAT別）です。\nアルバム単位ではミックス1,500,000ウォン、マスタリング1,200,000ウォン、ボーカルチューンは1曲100,000ウォン、Dolby Atmosミックスは1曲1,200,000ウォンです。\nエンジニアと一緒に聴きながら仕上げる訪問ミックスも承ります。'
      }
    },
    {
      id: 'piano',
      kw: ['조율', '피아노', '뵈젠', '건반', 'tuning', 'piano', 'bösendorfer', 'bosendorfer', '調律', 'ピアノ', 'ベーゼンドルファー'],
      a: {
        ko: '스튜디오 피아노는 뵈젠도르퍼 225이고, 정기 조율을 상시 유지하므로 기본 녹음에서는 별도 조율 비용이 없습니다.\n녹음 전 지정 조율을 원하시면 전속 조율사가 200,000원에 진행합니다.\n연 1회 이틀간 전체 조정 기간에는 스튜디오 사용이 제한되니, 일정을 잡을 때 함께 확인해 드립니다.',
        en: 'Our piano is a Bösendorfer 225, kept under regular tuning, so a standard session has no extra tuning cost.\nFor a tuning dedicated to your recording, our resident technician does it for KRW 200,000.\nOnce a year the piano is adjusted over two days and the studio is unavailable — we check this with you when you book.',
        ja: 'スタジオのピアノはベーゼンドルファー225で、定期調律を常時維持しているため通常の録音では調律費はかかりません。\n録音前の指定調律をご希望の場合は、専属調律者が200,000ウォンで承ります。\n年に一度2日間の全体調整期間はスタジオをご利用いただけませんので、日程調整の際にご案内します。'
      }
    },
    {
      id: 'takes',
      kw: ['테이크', '추가금', '추가 영상', '영상 추가', '편집본', '수정', 'take', 'extra video', 'revision', 'テイク', '追加料金', '修正'],
      a: {
        ko: '기본 제공은 고르신 OK 테이크 1건을 음원+영상으로 합본해 1건 납품하는 것입니다.\n추가 영상이나 편집본은 유상이고, 금액은 건별로 사전 협의해 안내드립니다. 현장에서 임의로 정하지 않습니다.\n사운드(음원) 수정은 3회까지 무상으로 진행합니다.',
        en: 'By default you receive one OK take of your choice, delivered as one file with audio and video combined.\nAdditional videos or edited versions are chargeable and quoted in advance — we do not set those fees on the day.\nSound (audio) revisions are included free of charge up to three times.',
        ja: '基本は、お選びいただいたOKテイク1本を音源＋映像の1ファイルにまとめて納品します。\n映像や編集版の追加は有料で、事前にお見積りします（当日その場で金額を決めることはありません）。\n音源の修正は3回まで無償で対応します。'
      }
    },
    {
      id: 'delivery',
      kw: ['납품', '결과물', '언제 받', '피드백', '보관', '수정 몇', 'delivery', 'deadline', 'feedback', 'storage', '納品', '成果物', 'フィードバック', '保管'],
      a: {
        ko: '녹음이 끝나면 1영업일 이내에 담당 엔지니어가 감사 인사와 후반 일정을 메일로 안내드리고, 일정이 바뀌면 먼저 알려드립니다.\n모니터 음원을 받으신 뒤 48시간 안에 타임코드나 마디와 함께 수정을 요청해 주세요. 편집·믹싱 수정은 최대 3회이고, 음반 후반은 녹음 후 2개월 안에 마스터링까지 마칩니다.\n녹음 데이터는 작업 완료 후 6개월 보관하며 이후 보관은 보장되지 않습니다. 최종 파일은 별도로 백업해 주세요.',
        en: 'Within one business day after the session, the engineer in charge sends a thank-you note with the post-production schedule; if anything changes we tell you before you ask.\nAfter you receive the monitor mix, send revision requests within 48 hours with timecodes or bar numbers. Editing and mixing revisions are up to three, and album post-production is completed, mastering included, within two months of recording.\nRecording data is kept for six months after completion and not guaranteed afterwards — please back up final files.',
        ja: '録音終了後1営業日以内に、担当エンジニアがお礼と後処理の予定をメールでご案内します。日程が変わる場合はこちらから先にお知らせします。\nモニター音源を受け取られてから48時間以内に、タイムコードや小節番号とあわせて修正をご依頼ください。編集・ミックスの修正は最大3回、アルバムの後処理は録音から2か月以内にマスタリングまで仕上げます。\n録音データは作業完了後6か月保管し、それ以降は保証いたしかねます。最終ファイルは別途バックアップをお願いします。'
      }
    },
    {
      id: 'payment',
      kw: ['예약금', '입금', '계좌', '세금계산서', '현금영수증', '카드', '결제', 'deposit', 'payment', 'account', 'invoice', 'card', '予約金', '振込', '税金計算書', '領収書', 'カード', '支払'],
      a: {
        ko: '예약금은 총액의 50%이고, 입금 확인 후 일정이 확정됩니다. 잔금은 당일 또는 그 이전에 결제합니다.\n계좌는 하나은행 292-910014-07004, 예금주 오디오가이(주)입니다.\n세금계산서는 사업자등록증과 받으실 이메일, 현금영수증은 휴대전화번호나 사업자번호를 주시면 발행합니다. 카드 결제는 현장 카드기를 준비하고 있으니 예약 시 담당자에게 한 번 확인해 주세요.',
        en: 'A 50% deposit confirms the booking and the balance is paid on or before the session day.\nAccount: Hana Bank 292-910014-07004, holder AUDIOGUY Inc.\nFor a tax invoice send your business registration certificate and receiving email; for a cash receipt, your mobile or business number. A card terminal is available on site — please confirm with the manager when booking.',
        ja: '予約金は総額の50％で、ご入金の確認をもって日程が確定します。残金は当日またはそれ以前にお支払いください。\n口座：ハナ銀行 292-910014-07004／名義 オーディオガイ(株)\n税金計算書は事業者登録証と受信メール、現金領収書は携帯番号または事業者番号をお知らせいただければ発行します。カード端末は現場に用意していますので、ご予約時に担当者にご確認ください。'
      }
    },
    {
      id: 'cancel',
      kw: ['환불', '취소', '변경', '연기', 'refund', 'cancellation', 'reschedule', 'change date', '返金', 'キャンセル', '変更', '延期'],
      a: {
        ko: '공연 대관 기준으로 공연일 7일 전까지 100% 환불, 6~2일 전 50%, 하루 전~당일은 환불이 어렵습니다.\n예약 변경은 공연일 7일 전까지 1회 가능하고, 변경하실 날짜의 예약 현황에 따라 어려울 수 있습니다.\n일반 녹음·촬영 건의 취소·환불은 담당자가 일정과 준비 상황을 확인해 안내드립니다.',
        en: 'For hall rentals: full refund up to 7 days before, 50% for 6–2 days before, and no refund from the day before. A booking can be moved once up to 7 days before, subject to availability.\nFor recording and filming bookings the manager reviews the schedule and preparation status and confirms the cancellation terms with you.',
        ja: 'ホール利用の場合、7日前まで100％返金、6〜2日前は50％、前日〜当日は返金いたしかねます。日程変更は7日前まで1回可能で、空き状況により難しい場合があります。\n録音・撮影のキャンセル規定は、担当者が日程と準備状況を確認してご案内します。'
      }
    },
    {
      id: 'surcharge',
      kw: ['할증', '심야', '야간', '주말 할증', 'surcharge', 'night', 'evening rate', '割増', '深夜', '夜間'],
      a: {
        ko: '평일 21시 이후와 주말에는 25~30% 수준의 할증이 적용됩니다. 최종 적용은 건별로 확정됩니다.\n콩쿨·입시 제출용이 할증에서 제외되는지, 공휴일을 어떻게 보는지는 담당자가 예약 시 함께 확인해 안내드립니다.\n저희 사정으로 일정을 옮긴 경우에는 할증을 면제해 드린 사례도 있습니다.',
        en: 'Evening sessions after 21:00 on weekdays and weekend sessions carry a surcharge of roughly 25–30%, confirmed case by case.\nWhether audition recordings are exempt, and how public holidays are treated, is confirmed by the manager when you book. If we move the schedule for our own reasons, the surcharge is waived.',
        ja: '平日21時以降と週末は25〜30％程度の割増をいただいています（案件ごとに確定）。\nコンクール用が対象外かどうか、祝日の扱いは、ご予約時に担当者が確認してご案内します。こちら都合で日程を変更した場合は割増を免除しています。'
      }
    },
    {
      id: 'team',
      kw: ['엔지니어', '톤마이스터', '누가 녹음', '실장', '팀', '안범현', '박시현', 'engineer', 'tonmeister', 'who records', 'エンジニア', 'トーンマイスター', '担当'],
      a: {
        ko: '세션은 클래식 전문 톤마이스터가 직접 맡습니다. 안범현 톤마이스터는 NYU 톤마이스터 석사로, 2025–2026년 국립오페라단·인천시립교향악단·한경아르떼필하모닉 등 39건의 클래식 무대를 녹음했습니다.\n언어는 안범현 톤마이스터가 한국어·English, 박시현 엔지니어가 한국어·日本語·English로 소통합니다. 장혜진·오정석·황수찬 엔지니어는 한국어로 진행합니다.\n해외 문의는 sunha@audioguyrecords.com 으로 보내 주세요.',
        en: 'Sessions are led by a classical tonmeister. Beomhyun Ahn studied tonmeister at NYU and recorded 39 classical productions in 2025–2026, including the National Opera, Incheon Philharmonic and Hankyung Arte Philharmonic.\nLanguages: Beomhyun Ahn — Korean and English; Sihyun Park — Korean, Japanese and English; Hyejin Jang, Jeongseok Oh and Suchan Hwang work in Korean.\nFor English or Japanese enquiries, write to sunha@audioguyrecords.com.',
        ja: 'セッションはクラシック専門のトーンマイスターが担当します。アン・ボムヒョンはNYUトーンマイスター修士で、2025〜2026年に国立オペラ団・仁川市立交響楽団・ハンギョンアルテフィルハーモニックなど39件のクラシック公演を録音しました。\n言語はアン・ボムヒョンが韓国語・英語、パク・シヒョンが韓国語・日本語・英語で対応します。チャン・ヘジン、オ・ジョンソク、ファン・スチャンは韓国語での進行です。\n英語・日本語のお問い合わせは sunha@audioguyrecords.com までお願いします。'
      }
    },
    {
      id: 'specs',
      kw: ['장비', '마이크', '사양', '스피커', 'pyramix', 'atmos', '돌비', '바이노럴', 'equipment', 'microphone', 'spec', 'dolby', '機材', 'マイク', '仕様', 'ドルビー'],
      a: {
        ko: '메인 홀은 274㎡로 최대 30인 오케스트라를 수용하며, 홀의 자연 잔향을 그대로 담습니다.\n7.1.4 Dolby Atmos와 바이노럴 모니터링, Pyramix 레코딩 시스템을 운영하며 DPA·Neumann·Schoeps 등 클래식 전용 마이크를 현장에 맞춰 배치합니다.',
        en: 'The main hall is 274 m² and holds up to a 30-piece orchestra, recorded with the hall’s natural reverb.\nWe run 7.1.4 Dolby Atmos, binaural monitoring and a Pyramix recording system, with classical microphones from DPA, Neumann and Schoeps placed for each session.',
        ja: 'メインホールは274㎡、最大30名のオーケストラを収容し、ホールの自然な残響をそのまま収録します。\n7.1.4 Dolby Atmosとバイノーラルモニタリング、Pyramix録音システムを運用し、DPA・Neumann・Schoepsなどクラシック用マイクを現場に合わせて配置します。'
      }
    },
    {
      id: 'release',
      kw: ['유통', '발매', '낙소스', 'naxos', '피지컬', '디지털 유통', 'distribution', 'release', 'physical', 'streaming', '流通', 'リリース', '配信', 'フィジカル'],
      a: {
        ko: '녹음 이후 유통·발매도 연결합니다.\n① 글로벌 디지털 유통(Spotify·Apple Music·Melon 등) ② 국내·일본 피지컬(CD/LP) ③ 해외 피지컬 유통은 유통사와 제공 범위를 확인한 뒤 상담으로 안내합니다.\n앨범 단위 별도 견적이고, 수수료율·제작비·정산 주기는 앨범별로 협의합니다. 녹음 견적과 함께 원하시는 범위를 알려 주세요.',
        en: 'We can also connect the release after recording:\n① global digital distribution (Spotify, Apple Music, Melon and others) ② physical release in Korea and Japan (CD/LP) ③ overseas physical release, where we confirm the distributor and scope first and then advise.\nDistribution is quoted per album, with fees and settlement terms agreed album by album. Tell us the scope along with the recording quote.',
        ja: '録音後のリリース・流通もお手伝いします。\n① グローバル配信（Spotify・Apple Music・Melonなど）② 韓国・日本のフィジカル（CD/LP）③ 海外フィジカルの流通は、流通会社と提供範囲を確認したうえでご案内します。\nアルバム単位の別途お見積りで、手数料率・制作費・精算サイクルはアルバムごとにご相談します。録音のお見積りとあわせてご希望の範囲をお知らせください。'
      }
    },
    {
      id: 'procedure',
      kw: ['절차', '예약 절차', '순서', '어떻게 진행', '진행 방식', 'process', 'procedure', 'how does it work', '手順', '流れ', '進め方'],
      a: {
        ko: '예약은 ① 희망 일시 2~3개 후보 접수 → ② 담당자 확인·견적 → ③ 예약금(총액 50%) 입금 → ④ 일정 확정 순서입니다. 견적 유효기간은 견적일로부터 2주입니다.\n녹음 당일에는 담당 엔지니어가 직접 맞이해 인사하고, 원하시는 사운드와 음악적 방향을 확인한 뒤 시작합니다. 끝나면 후반 진행 방식과 예상 일정을 안내드립니다.',
        en: 'Booking runs in four steps: send 2–3 possible dates → the manager checks the schedule and sends a quote → a 50% deposit → the date is confirmed. Quotes are valid for two weeks.\nOn the day, the engineer in charge greets you, confirms the sound and musical direction, and then starts. At the end we explain how post-production will proceed and when to expect it.',
        ja: 'ご予約は、①ご希望日時を2〜3候補お知らせ → ②担当者が確認しお見積り → ③予約金（総額50％）のお振込み → ④日程確定、の順です。お見積りの有効期限は発行日から2週間です。\n当日は担当エンジニアがお迎えし、サウンドと音楽的な方向性を確認してから開始します。終了時に後処理の進め方と予定をご案内します。'
      }
    },
    {
      id: 'prepare',
      kw: ['준비', '악보', '클릭', 'mr', '사전 준비', 'prepare', 'score', 'click track', '準備', 'スコア', 'クリック'],
      a: {
        ko: '음반·음원 녹음은 MR·악보·클릭(메트로놈) 파일을 미리 메일로 보내 주시고, 전자악기 트랙이 있으면 후반에 반영합니다.\n편집·믹싱·마스터링 진행 여부, 피아노 지정 조율 여부, 결과물 희망일을 함께 알려 주시면 견적에 반영합니다.',
        en: 'For album recording, send MR, scores and click tracks by email in advance; electronic tracks are included in post-production.\nPlease also tell us whether you need editing, mixing and mastering, whether you want a dedicated piano tuning, and when you need the result.',
        ja: 'アルバム録音では、MR・スコア・クリックを事前にメールでお送りください。電子楽器のトラックは後処理で反映します。\n編集・ミックス・マスタリングのご希望、ピアノの指定調律の有無、成果物のご希望日もお知らせください。'
      }
    },
    {
      id: 'video',
      kw: ['영상 촬영', '뮤직비디오', '카메라', 'video', 'camera', 'music video', '映像撮影', 'カメラ', 'ミュージックビデオ'],
      a: {
        ko: '공연 대관과 함께 하는 실황녹음·영상촬영은 고정 카메라 1대로 400,000원입니다(대관료·VAT 별도). 공연 시작부터 종료까지 촬영하고 불필요한 구간을 정리한 기본 편집본을 음원과 합본해 하나의 영상으로 드립니다.\n뮤직비디오 형태는 외부 영상감독, 카메라 3~4대·무빙 기준 곡당 600,000원부터이고 레퍼런스에 따라 달라집니다.',
        en: 'Live recording with video in the hall is KRW 400,000 with one fixed camera (hall rental and VAT separate). We film from start to finish, trim the unnecessary parts and deliver one combined video with the audio.\nMusic-video style filming with an outside director and 3–4 moving cameras starts at 600,000 per song, depending on the reference.',
        ja: 'ホール利用と合わせたライブ録音＋映像撮影は固定カメラ1台で400,000ウォン（ホール利用料・VAT別）です。開演から終演まで撮影し、不要な部分を整えた基本編集を音源と合わせて1本の映像でお渡しします。\nミュージックビデオ形式は外部ディレクター、カメラ3〜4台・ムービングで1曲600,000ウォンから、リファレンスにより変わります。'
      }
    },
    {
      id: 'consent',
      kw: ['동의서', '초상권', '개인정보', 'consent', 'release form', '同意書', '肖像権'],
      a: {
        ko: '촬영 고객께는 테이크를 고르실 때 정보활용동의서를 안내드리고, 작성본을 받아 내부에 보관합니다.\n제출용 영상의 활용 범위가 정해져 있으면 예약 시 말씀해 주세요. 필요한 내용을 담아 안내드립니다.',
        en: 'For filmed sessions we ask you to sign a consent form for use of the footage when you choose your take, and keep a copy on file.\nIf the permitted use of your audition video is limited, tell us when you book and we will note it.',
        ja: '撮影のお客様には、テイクをお選びいただく際に映像利用の同意書をご案内し、ご記入いただいたものを社内で保管します。\n提出用映像の利用範囲にご希望があれば、ご予約時にお知らせください。'
      }
    },
    {
      id: 'discount',
      kw: ['할인', '조정', '깎', 'discount', 'negotiable', '割引', '調整'],
      a: {
        ko: '할인과 금액 조정, 협력사·기관 단가는 담당자가 작업 범위를 확인한 뒤 안내드립니다. 제가 임의로 약속드리지 않습니다.\n원하시는 조건과 사정을 말씀해 주시면 담당자에게 그대로 전달하겠습니다. 전화 02-734-3348, 메일 sunha@audioguyrecords.com 입니다.',
        en: 'Discounts, price adjustments and partner or institutional rates are confirmed by the manager after reviewing the scope — I do not commit to those myself.\nTell me what you have in mind and I will pass it on: T +82 2 734 3348, sunha@audioguyrecords.com.',
        ja: '割引・金額調整・協力社や機関の料金は、担当者が作業範囲を確認したうえでご案内します。私からはお約束できません。\nご希望の条件をお知らせいただければ、そのまま担当者へお伝えします。T +82 2 734 3348、sunha@audioguyrecords.com です。'
      }
    },
    {
      id: 'price',
      kw: ['가격', '요금', '얼마', '비용', '단가', 'price', 'cost', 'rate', 'how much', '料金', 'いくら', '価格'],
      a: {
        ko: '대표 단가만 먼저 정리하면 이렇습니다.\n· 콩쿨·입시 영상 1시간 270,000원(VAT 포함), 추가 1시간 250,000원\n· 음반 녹음 1프로(3시간) 솔로·듀엣 450,000원 / 트리오·콰르텟 500,000원(VAT 별도)\n· 공연 대관 3시간 600,000원부터(VAT 별도)\n· 로케이션 실황 1일 3,100,000원부터 / 후반 1곡 250,000~350,000원\n· 피아노 지정 조율 200,000원\n용도와 편성을 알려 주시면 해당 항목만 골라 정확히 계산해 드립니다.',
        en: 'Main rates: audition/competition video KRW 270,000 per hour (VAT included); album recording 450,000 per 3-hour pro for solo/duet, 500,000 for trio/quartet (VAT excluded); hall rental 600,000 for 3 hours (VAT excluded); location recording from 3,100,000 per day; post-production 250,000–350,000 per song; dedicated piano tuning 200,000.\nTell me the purpose and ensemble and I will price only the items you need.',
        ja: '主な料金です。\n・コンクール・入試映像 1時間270,000ウォン（VAT込）、延長1時間250,000ウォン\n・アルバム録音 1プロ（3時間）ソロ・デュオ450,000ウォン／トリオ・カルテット500,000ウォン（VAT別）\n・ホール利用 3時間600,000ウォンから（VAT別）\n・ロケーション 1日3,100,000ウォンから／後処理1曲250,000〜350,000ウォン\n・ピアノ指定調律200,000ウォン\n用途と編成をお知らせいただければ、必要な項目だけを正確に計算します。'
      }
    },
    {
      id: 'contact',
      kw: ['상담원', '사람', '담당자', '연락처', '전화', '이메일', '문의', 'contact', 'phone', 'email', 'human', '担当者', '連絡先', '電話', 'メール'],
      a: {
        ko: '예약·견적은 담당자 박선하 실장이 확인해 영업일 기준 1일 이내에 1차 회신드립니다. 바로 답이 어려우면 ‘확인 후 회신드리겠습니다’를 먼저 보내드립니다.\nT 02-734-3348 · sunha@audioguyrecords.com\n스튜디오 페이지 아래 예약·견적 문의에 일정과 용도를 적어 주셔도 됩니다.',
        en: 'Park Sunha, our COO, handles bookings and quotes and replies within one business day. If an answer needs time we send “we will check and come back to you” first.\nT +82 2 734 3348 · sunha@audioguyrecords.com\nYou can also use the booking form at the bottom of the studio page.',
        ja: 'ご予約・お見積りは担当のパク・ソンハ（COO）が確認し、1営業日以内に一次返信いたします。すぐにお答えできない場合も、確認のうえ折り返す旨を先にお送りします。\nT +82 2 734 3348 · sunha@audioguyrecords.com\nスタジオページ下部の予約・見積フォームもご利用いただけます。'
      }
    },
    {
      id: 'why',
      kw: ['차이', '왜', '강점', '크레딧', '실적', '경력', 'why', 'difference', 'credit', 'experience', '特徴', '違い', '実績'],
      a: {
        ko: '오디오가이는 2000년부터 어쿠스틱 음악을 기록해 온 스튜디오입니다. 최근에는 국립오페라단 오페라 실황, 인천시립교향악단·한경아르떼필하모닉 정기연주회, 야나첵 스트링 콰르텟, KUNIKO 프로젝트 등을 녹음했습니다.\n악보와 연주 해석을 이해하는 톤마이스터가 테이크와 마이킹을 음악적으로 디렉팅하는 점이 저희의 차이입니다.',
        en: 'AUDIOGUY has recorded acoustic music since 2000. Recent work includes live opera for the National Opera of Korea, concerts with the Incheon Philharmonic and Hankyung Arte Philharmonic, the Janáček String Quartet and the KUNIKO project.\nWhat sets us apart is a tonmeister who reads the score and directs takes and microphone placement musically.',
        ja: 'オーディオガイは2000年からアコースティック音楽を記録してきたスタジオです。近年は国立オペラ団のオペラ公演、仁川市立交響楽団・ハンギョンアルテフィルハーモニックの定期演奏会、ヤナーチェク弦楽四重奏団、KUNIKOプロジェクトなどを録音しました。\nスコアと演奏解釈を理解するトーンマイスターが、テイクとマイキングを音楽的にディレクションする点が私たちの違いです。'
      }
    }
  ];

  var KB_BY_ID = {};
  KB.forEach(function (it) { KB_BY_ID[it.id] = it; });

  /* ----------------------------------------------------------
     3. Multi-turn booking flow copy
     ---------------------------------------------------------- */
  var P = {
    audition: {
      label: { ko: '콩쿨·입시 제출용 영상', en: 'audition / competition video', ja: 'コンクール・入試用映像' },
      setup: { ko: '30분', en: '30 minutes', ja: '30分' },
      min: { ko: '', en: '', ja: '' },
      form: '콩쿨·입시 제출용 촬영과 녹음',
      kw: ['콩쿨', '입시', '제출', '오디션', 'audition', 'competition', 'コンクール', '入試', 'オーディション']
    },
    album: {
      label: { ko: '음반·음원 녹음', en: 'album recording', ja: 'アルバム録音' },
      setup: { ko: '1시간', en: '1 hour', ja: '1時間' },
      min: { ko: ' (최소 3시간 권장)', en: ' (3 hours minimum recommended)', ja: '（最低3時間を推奨）' },
      form: '음반·음원 녹음',
      kw: ['음반', '음원', '앨범', '헤드폰', '멀티', 'album', 'record', 'cd', 'アルバム', '音源', 'レコーディング']
    },
    live: {
      label: { ko: '공연 실황·로케이션', en: 'live / location recording', ja: 'ライブ・ロケーション録音' },
      setup: { ko: '1시간 이상', en: '1 hour or more', ja: '1時間以上' },
      min: { ko: '', en: '', ja: '' },
      form: '공연 실황 · 현장 녹음',
      kw: ['실황', '로케이션', '출장', 'live', 'location', 'ライブ', 'ロケーション', '出張']
    },
    hall: {
      label: { ko: '공연·리허설 대관', en: 'hall rental', ja: 'ホール利用' },
      setup: { ko: '현장 협의', en: 'agreed on site', ja: '現地で相談' },
      min: { ko: '', en: '', ja: '' },
      form: '공연·리허설 대관',
      kw: ['대관', '홀', '공연장', 'hall', 'rent', 'ホール', '貸切']
    }
  };

  var FLOW = {
    purpose: {
      q: {
        ko: '예약을 도와드릴게요. 먼저 녹음 용도를 골라 주세요. 용도에 따라 세팅에 필요한 시간이 달라집니다.\n· 콩쿨·입시·간단한 영상 → 세팅 30분\n· 음반·헤드폰 큐·멀티 세팅 → 세팅 1시간, 최소 3시간 권장',
        en: 'I can start a booking. First, what is the session for? The set-up time depends on it.\n· Audition or competition video → 30 minutes of set-up\n· Album, headphone cue or multi-mic set-up → 1 hour of set-up, 3 hours minimum recommended',
        ja: 'ご予約をお手伝いします。まず録音の用途をお選びください。用途によってセッティングにかかる時間が変わります。\n・コンクール・入試・簡単な映像 → セッティング30分\n・アルバム・ヘッドフォンキュー・マルチセッティング → セッティング1時間、最低3時間を推奨'
      },
      choices: [
        { key: 'audition', ko: '콩쿨·입시·간단한 영상', en: 'Audition / simple video', ja: 'コンクール・入試・簡単な映像' },
        { key: 'album', ko: '음반·헤드폰 큐·멀티', en: 'Album / headphone cue / multi', ja: 'アルバム・ヘッドフォンキュー・マルチ' },
        { key: 'live', ko: '공연 실황·로케이션', en: 'Live / location recording', ja: 'ライブ・ロケーション録音' },
        { key: 'hall', ko: '공연·리허설 대관', en: 'Hall rental', ja: 'ホール利用' }
      ],
      retry: {
        ko: '아래 버튼에서 용도를 골라 주세요. 콩쿨·입시, 음반·음원, 공연 실황, 대관 중 하나입니다.',
        en: 'Please choose the purpose below: audition, album, live recording or hall rental.',
        ja: '下のボタンから用途をお選びください（コンクール・アルバム・ライブ録音・ホール利用）。'
      }
    },
    date: {
      q: {
        ko: '네, {purpose} 기준으로 세팅 {setup} 텀을 잡겠습니다.\n희망 날짜가 언제쯤이세요? ‘이번 주말’, ‘다음 주 화요일’, ‘12월 20일’처럼 말씀하셔도 됩니다.\n(오디오가이 일정의 실제 빈 시간을 바로 확인해 드립니다.)',
        en: 'Understood — for {purpose} I will allow {setup} of set-up time.\nWhat date would you like? You can say “this weekend”, “next Tuesday” or “20 December”.\n(I check the AUDIOGUY calendar and show the times that are actually free.)',
        ja: '承知しました。{purpose}としてセッティング{setup}を見込みます。\nご希望の日はいつ頃でしょうか。「今週末」「来週の火曜日」「12月20日」のようにお伝えください。\n（オーディオガイのカレンダーから実際の空き時間をお示しします。）'
      },
      choices: [
        { key: 'thisweekend', ko: '이번 주말', en: 'This weekend', ja: '今週末' },
        { key: 'nextweek', ko: '다음 주 평일', en: 'Next week (weekday)', ja: '来週の平日' },
        { key: 'nextweekend', ko: '다음 주 주말', en: 'Next weekend', ja: '来週末' },
        { key: 'calendar', ko: '달력에서 고르기', en: 'Pick from calendar', ja: 'カレンダーから選ぶ' }
      ],
      retry: {
        ko: '날짜를 이해하지 못했습니다. ‘12월 20일’, ‘다음 주 금요일’처럼 다시 말씀해 주시거나 아래 버튼을 눌러 주세요.',
        en: 'I could not read that date. Try “20 December” or “next Friday”, or use the buttons below.',
        ja: '日付を読み取れませんでした。「12月20日」「来週の金曜日」のようにお伝えいただくか、下のボタンをお使いください。'
      }
    },
    time: {
      q: {
        ko: '희망 시간대를 알려 주세요. 오전(10–13시), 오후(14–17시), 저녁(18–21시) 중에서 고르시거나 ‘오후 3시’처럼 적어 주세요.',
        en: 'What time of day would you like? Morning (10:00–13:00), afternoon (14:00–17:00) or evening (18:00–21:00) — or give a time such as “3 pm”.',
        ja: 'ご希望の時間帯をお知らせください。午前（10〜13時）、午後（14〜17時）、夜（18〜21時）からお選びいただくか、「午後3時」のようにご記入ください。'
      },
      choices: [
        { key: 'am', ko: '오전 10시', en: '10:00 am', ja: '午前10時' },
        { key: 'pm', ko: '오후 2시', en: '2:00 pm', ja: '午後2時' },
        { key: 'ev', ko: '저녁 7시', en: '7:00 pm', ja: '午後7時' }
      ],
      retry: {
        ko: '시간을 이해하지 못했습니다. ‘오후 3시’처럼 적어 주시거나 아래 버튼을 눌러 주세요.',
        en: 'I could not read that time. Try “3 pm”, or use the buttons below.',
        ja: '時間を読み取れませんでした。「午後3時」のようにお伝えいただくか、下のボタンをお使いください。'
      }
    },
    cancel: {
      ko: '알겠습니다. 예약은 언제든 다시 시작할 수 있습니다. 다른 궁금한 점이 있으면 물어봐 주세요.',
      en: 'No problem — you can start a booking at any time. Ask me anything else in the meantime.',
      ja: '承知しました。ご予約はいつでもやり直せます。ほかにご質問があればお知らせください。'
    },
    done: {
      ko: '예약·견적 문의에 용도와 희망 일시를 입력했습니다. 이름과 연락처를 채워 접수해 주세요.\n접수번호가 발급되고, 담당자가 영업일 1일 이내에 가능한 시간과 견적을 회신드립니다.',
      en: 'I have filled the purpose and preferred time into the booking form — please add your name and contact number and send it.\nYou will get a receipt number, and the manager replies within one business day with availability and a quote.',
      ja: '予約・見積フォームに用途とご希望日時を入力しました。お名前とご連絡先をご記入のうえ送信してください。\n受付番号が発行され、担当者が1営業日以内に空き状況とお見積りをご連絡します。'
    },
    formBtn: { ko: '예약·견적 문의로 이동', en: 'Open the booking form', ja: '予約・見積フォームへ' },
    redate: { ko: '날짜 다시 고르기', en: 'Change the date', ja: '日付を選び直す' }
  };

  var QUICK = {
    ko: ['예약 잡기', '콩쿨 촬영 요금', '음반 녹음 요금', '피아노 조율', '주차·위치', '공연 실황', '유통·발매', '환불 규정'],
    en: ['Book a session', 'Audition recording', 'Album recording', 'Piano tuning', 'Parking & location', 'Live recording', 'Release & distribution', 'Cancellation policy'],
    ja: ['予約する', 'コンクール収録', 'アルバム録音', 'ピアノ調律', '駐車場・場所', 'ライブ録音', 'リリース・流通', 'キャンセル規定']
  };

  /* ----------------------------------------------------------
     4. Helpers
     ---------------------------------------------------------- */
  var lang = 'ko';
  var opts = {};
  var state = { step: null, purpose: null, date: null, time: null };
  var dom = {};
  var introEl = null;

  /* Backend (Cloudflare Worker) — see assets/studio-bot-client.js.
     Live calendar slots, AI replies, inquiry receipt. When it is absent or
     fails, every path falls back to the local rule engine below. */
  var backend = null;

  function botReady() { return !!(backend && backend.url && global.StudioBot); }

  /* 세션 상담(short)과 음반(long)의 세팅 텀 차이는 서버가 계산한다 */
  function availType() {
    return (state.purpose === 'album' || state.purpose === 'hall') ? 'long' : 'short';
  }

  function fetchAvailability(type, cb) {
    if (!botReady()) { cb(null); return; }
    var t = type || availType();
    global.StudioBot.availability(t, 30).then(function (d) {
      if (!d || !d.ok || !d.types) { cb(null); return; }
      cb(d.types[t] || d.types.short || d.types.long || null);
    }).catch(function () { cb(null); });
  }

  function parseISO(str) {
    var p = String(str).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function slotTime(s) {
    var p = String(s || '').split(':');
    return { h: +p[0] || 0, mi: +p[1] || 0 };
  }
  function dayOf(days, iso) {
    for (var i = 0; i < days.length; i++) { if (days[i].date === iso) return days[i]; }
    return null;
  }
  function openDays(days, n) {
    var out = [];
    for (var i = 0; i < (days || []).length && out.length < (n || 4); i++) {
      if (days[i].slots && days[i].slots.length) out.push(days[i]);
    }
    return out;
  }
  function dayLabel(day) {
    return day.date.slice(5).replace('-', '/') + '(' + day.dow + ') ' +
      (day.slots && day.slots[0] ? day.slots[0].label : '');
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var x = startOfDay(d); x.setDate(x.getDate() + n); return x; }
  function mondayOf(d) { var x = startOfDay(d); return addDays(x, -((x.getDay() + 6) % 7)); }
  function isoDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

  function detectLang(s) {
    if (/[\u3040-\u30ff]/.test(s)) return 'ja';
    if (/[\uac00-\ud7a3]/.test(s)) return 'ko';
    if (/[A-Za-z]/.test(s)) return 'en';
    if (/[\u4e00-\u9fff]/.test(s)) return 'ja';
    return lang;
  }

  function isLatin(k) { return /^[A-Za-z0-9\s'’\-]+$/.test(k); }
  function kwHit(text, k) {
    if (isLatin(k)) {
      var re = new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)', 'i');
      return re.test(text);
    }
    return text.indexOf(k) !== -1;
  }

  function matchIntents(text) {
    var t = text.toLowerCase();
    var scored = [];
    KB.forEach(function (it) {
      var sc = 0;
      it.kw.forEach(function (k) {
        if (kwHit(t, k.toLowerCase())) sc += (k.length >= 4 ? 3 : 2);
      });
      if (sc) scored.push({ it: it, sc: sc });
    });
    scored.sort(function (a, b) { return b.sc - a.sc; });
    var ids = scored.map(function (x) { return x.it.id; });
    // a specific priced item already carries the price: drop the generic overview
    var specific = ['audition', 'album', 'quartet', 'hall', 'live', 'post', 'piano', 'release'];
    var hasSpecific = ids.some(function (id) { return specific.indexOf(id) !== -1; });
    if (hasSpecific) scored = scored.filter(function (x) { return x.it.id !== 'price'; });
    return scored.slice(0, 3).map(function (x) { return x.it; });
  }

  /* ---- date parsing ---- */
  var MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  var DOW = [
    { i: 0, ko: '일요일', en: 'sunday', ja: '日曜' },
    { i: 1, ko: '월요일', en: 'monday', ja: '月曜' },
    { i: 2, ko: '화요일', en: 'tuesday', ja: '火曜' },
    { i: 3, ko: '수요일', en: 'wednesday', ja: '水曜' },
    { i: 4, ko: '목요일', en: 'thursday', ja: '木曜' },
    { i: 5, ko: '금요일', en: 'friday', ja: '金曜' },
    { i: 6, ko: '토요일', en: 'saturday', ja: '土曜' }
  ];

  function nextDow(idx, from) {
    var d = startOfDay(from);
    var diff = (idx - d.getDay() + 7) % 7;
    return addDays(d, diff);
  }

  function parseDate(input) {
    var today = startOfDay(new Date());
    var t = String(input).toLowerCase().replace(/\s+/g, ' ');
    var m, d;

    if (/오늘|today|今日/.test(t)) return today;
    if (/내일|tomorrow|明日/.test(t)) return addDays(today, 1);
    if (/모레|明後日/.test(t)) return addDays(today, 2);

    // explicit: 2026-12-20 / 2026.12.20 / 2026년 12월 20일
    m = t.match(/(20\d{2})\s*[.\-\/년]\s*(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})/);
    if (m) { d = new Date(+m[1], +m[2] - 1, +m[3]); if (!isNaN(d)) return d < today ? new Date(d.getFullYear() + 1, d.getMonth(), d.getDate()) : d; }

    // 12월 20일 / 12月20日
    m = t.match(/(\d{1,2})\s*(?:월|月)\s*(\d{1,2})\s*(?:일|日)?/);
    if (m) { d = new Date(today.getFullYear(), +m[1] - 1, +m[2]); if (!isNaN(d)) return d < today ? new Date(d.getFullYear() + 1, d.getMonth(), d.getDate()) : d; }

    // 12/20 or 12.20
    m = t.match(/(?:^|[^\d])(\d{1,2})[\/.](\d{1,2})(?:[^\d]|$)/);
    if (m) { d = new Date(today.getFullYear(), +m[1] - 1, +m[2]); if (!isNaN(d) && +m[1] <= 12) return d < today ? new Date(d.getFullYear() + 1, d.getMonth(), d.getDate()) : d; }

    // "Dec 20" / "20 December" / "December 20th"
    var monKey = (t.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/) || [])[1];
    if (monKey) {
      m = t.match(/\b(\d{1,2})(?:st|nd|rd|th)?\b/);
      if (m) { d = new Date(today.getFullYear(), MONTHS[monKey] - 1, +m[1]); if (!isNaN(d)) return d < today ? new Date(d.getFullYear() + 1, d.getMonth(), d.getDate()) : d; }
    }

    // day of month alone: "20일" / "20日"
    m = t.match(/(\d{1,2})\s*(?:일|日)(?!\s*(?:전|後|뒤|후))/);
    if (m && +m[1] <= 31) {
      d = new Date(today.getFullYear(), today.getMonth(), +m[1]);
      if (d < today) d = new Date(today.getFullYear(), today.getMonth() + 1, +m[1]);
      return d;
    }

    // weekend
    if (/주말|weekend|週末/.test(t)) {
      if (/다음\s*주|next\s*week|来週/.test(t)) return addDays(mondayOf(today), 12);
      if (today.getDay() === 0 || today.getDay() === 6) return today;
      return addDays(mondayOf(today), 5);
    }

    // weekday, optionally this/next week
    for (var i = 0; i < DOW.length; i++) {
      var w = DOW[i];
      var hit = t.indexOf(w.ko) !== -1 || new RegExp('\\b' + w.en + '\\b', 'i').test(t) || t.indexOf(w.ja) !== -1 ||
        (w.i === 6 && /saturday|\bsat\b/i.test(t)) || (w.i === 5 && /\bfri\b/i.test(t)) ||
        (w.i === 4 && /\bthu/.test(t)) || (w.i === 3 && /\bwed/.test(t)) ||
        (w.i === 2 && /\btue/.test(t)) || (w.i === 1 && /\bmon/.test(t)) || (w.i === 0 && /\bsun/.test(t));
      if (!hit) continue;
      var base = null;
      if (/다음\s*주|next\s*week|来週/.test(t)) base = addDays(mondayOf(today), 7);
      else if (/이번\s*주|this\s*week|今週/.test(t)) base = mondayOf(today);
      if (base) {
        var dd = addDays(base, (w.i + 6) % 7);
        if (dd < today) dd = addDays(dd, 7);
        return dd;
      }
      return nextDow(w.i, today);
    }

    if (/다음\s*주|next\s*week|来週/.test(t)) return addDays(mondayOf(today), 7);
    if (/이번\s*주|this\s*week|今週/.test(t)) {
      var fr = addDays(mondayOf(today), 4);
      return fr < today ? today : fr;
    }
    return null;
  }

  function parseTime(input) {
    var t = String(input).toLowerCase();
    var pm = /오후|저녁|밤|pm|afternoon|evening|午後|夜/.test(t);
    var am = /오전|아침|am|morning|午前/.test(t);
    var m = t.match(/(\d{1,2})\s*(?::|시|時|h|点)\s*(\d{1,2})?/);
    if (!m) m = t.match(/\b(\d{1,2})\s*(am|pm)\b/);
    var h = null, mi = 0;
    if (m) {
      h = +m[1];
      if (m[2] && /^\d+(\.\d+)?$/.test(m[2])) mi = +m[2];
      else if (/am|pm/.test(m[2] || '')) { if (m[2] === 'pm' && h < 12) h += 12; if (m[2] === 'am' && h === 12) h = 0; }
    }
    if (h === null) {
      if (pm) return { h: 14, mi: 0 };
      if (am) return { h: 10, mi: 0 };
      return null;
    }
    if (pm && h < 12) h += 12;
    if (am && h === 12) h = 0;
    if (!pm && !am && h >= 1 && h <= 7) h += 12;
    if (h < 6 || h > 23 || mi > 59) return null;
    return { h: h, mi: mi };
  }

  function fmtDate(d) {
    if (!d) return '';
    if (lang === 'en') {
      var mn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      var dn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return mn[d.getMonth()] + ' ' + d.getDate() + ' (' + dn[d.getDay()] + ')';
    }
    if (lang === 'ja') {
      return (d.getMonth() + 1) + '月' + d.getDate() + '日(' + '日月火水木金土'[d.getDay()] + ')';
    }
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일(' + '일월화수목금토'[d.getDay()] + ')';
  }

  function fmtTime(tm) {
    var h12 = tm.h % 12 || 12;
    if (lang === 'en') return h12 + ':' + pad2(tm.mi) + ' ' + (tm.h < 12 ? 'AM' : 'PM');
    if (lang === 'ja') return (tm.h < 12 ? '午前' : '午後') + h12 + '時' + (tm.mi ? ' ' + tm.mi + '分' : '');
    return (tm.h < 12 ? '오전' : '오후') + ' ' + h12 + '시' + (tm.mi ? ' ' + tm.mi + '분' : '');
  }

  /* ----------------------------------------------------------
     5. Rendering
     ---------------------------------------------------------- */
  function scrollLog() { if (dom.log) dom.log.scrollTop = dom.log.scrollHeight; }

  function markStarted() {
    if (dom.log) dom.log.classList.remove('is-empty');
  }

  function say(text, extra) {
    markStarted();
    var msg = el('div', 'sc-msg is-bot');
    msg.textContent = text;
    if (extra && extra.link) {
      var a = el('a', 'sc-link', extra.link[0]);
      a.href = extra.link[1];
      if (/^https?:/.test(extra.link[1])) { a.target = '_blank'; a.rel = 'noopener'; }
      msg.appendChild(document.createElement('br'));
      msg.appendChild(a);
    }
    if (extra && extra.note) msg.appendChild(el('span', 'sc-note', extra.note));
    dom.log.appendChild(msg);
    scrollLog();
    return msg;
  }

  function typingThen(fn) {
    var t = el('div', 'sc-typing');
    t.appendChild(el('i')); t.appendChild(el('i')); t.appendChild(el('i'));
    dom.log.appendChild(t); scrollLog();
    setTimeout(function () {
      if (t.parentNode) t.parentNode.removeChild(t);
      fn();
    }, 200);
  }

  function me(text) {
    markStarted();
    var msg = el('div', 'sc-msg is-me', text);
    dom.log.appendChild(msg); scrollLog();
  }

  function chips(items) {
    dom.chipBox.innerHTML = '';
    (items || []).forEach(function (it) {
      var b = el('button', 'sc-chip' + (it.primary ? ' sc-chip--primary' : ''), it.label);
      b.type = 'button';
      b.addEventListener('click', function () { onChip(it); });
      dom.chipBox.appendChild(b);
    });
  }

  function defaultChips() {
    chips(QUICK[lang].map(function (q) { return { label: q, send: q }; }));
  }

  function onChip(it) {
    if (it.action === 'form') { fillForm(); return; }
    if (it.action === 'redate') { state.step = 'date'; state.date = null; askDate(); return; }
    if (it.action === 'datepick') { showDatePicker(); return; }
    if (it.action === 'day' && it.day) {
      me(fmtDate(parseISO(it.day.date)));
      setDate(parseISO(it.day.date));
      return;
    }
    if (it.action === 'slot' && it.slot) {
      me(it.slot.label);
      setTime(slotTime(it.slot.start));
      return;
    }
    if (it.action === 'reserve' && it.day) { reserveSlot(it.day, it.slot); return; }
    if (it.send) handle(it.send);
  }

  function showDatePicker() {
    dom.chipBox.innerHTML = '';
    var inp = el('input', 'sc-date');
    inp.type = 'date';
    inp.min = isoDate(new Date());
    inp.setAttribute('aria-label', 'date');
    dom.chipBox.appendChild(inp);
    inp.addEventListener('change', function () {
      if (!inp.value) return;
      var parts = inp.value.split('-');
      var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
      me(fmtDate(d));
      setDate(d);
    });
    try { inp.focus(); } catch (e) {}
  }

  /* ----------------------------------------------------------
     6. Answers
     ---------------------------------------------------------- */
  function answerIntents(list) {
    list.forEach(function (it) {
      var msg = it.a[lang] || it.a.ko;
      var extra = null;
      if (it.link) extra = { link: it.link[lang] || it.link.ko };
      say(msg, extra);
    });
    defaultChips();
  }

  function fallback() {
    var s = {
      ko: '말씀하신 내용은 제가 바로 확정해 드리기 어렵습니다. 위치·주차·요금·조율·실황·유통 중에서 물어봐 주시거나, 담당자에게 확인해 주세요.\nT 02-734-3348 · sunha@audioguyrecords.com',
      en: 'I cannot confirm that one directly. Try asking about location, parking, rates, tuning, live recording or release — or reach the manager.\nT +82 2 734 3348 · sunha@audioguyrecords.com',
      ja: 'その内容は私では確定できかねます。場所・駐車場・料金・調律・ライブ録音・リリースについてお尋ねいただくか、担当者までご連絡ください。\nT +82 2 734 3348 · sunha@audioguyrecords.com'
    };
    say(s[lang]);
    defaultChips();
  }

  /* ----------------------------------------------------------
     7. Booking flow
     ---------------------------------------------------------- */
  var STRONG = [/예약\s*하/, /예약\s*하고/, /예약\s*좀/, /예약\s*잡/, /예약\s*가능/, /예약\s*원/, /\bbook\b/i, /\bbooking\b/i, /\breserve\b/i, /予約/];
  var MEDIUM = [/언제/, /이번\s*주/, /다음\s*주/, /주말/, /가능한\s*(날|시간|일시)/, /\bwhen\b/i, /\bavailab/i, /\bweekend\b/i, /空い/, /空き/, /いつ/, /来週/, /今週/, /週末/];

  function schedSignal(text) {
    var strong = STRONG.some(function (r) { return r.test(text); });
    var medium = MEDIUM.some(function (r) { return r.test(text); });
    return { strong: strong, medium: medium };
  }

  function purposeFrom(text) {
    var t = text.toLowerCase();
    var best = null, bestSc = 0;
    Object.keys(P).forEach(function (k) {
      var sc = 0;
      P[k].kw.forEach(function (w) { if (kwHit(t, w.toLowerCase())) sc += (w.length >= 4 ? 3 : 2); });
      if (sc > bestSc) { bestSc = sc; best = k; }
    });
    return best;
  }

  function startFlow() {
    state = { step: 'purpose', purpose: null, date: null, time: null };
    say(FLOW.purpose.q[lang]);
    chips(FLOW.purpose.choices.map(function (c) { return { label: c[lang], send: c[lang] }; }));
  }

  function setPurpose(key) {
    state.purpose = key;
    state.step = 'date';
    var p = P[key];
    say(FLOW.date.q[lang]
      .replace('{purpose}', p.label[lang])
      .replace('{setup}', p.setup[lang]));
    askDate();
  }

  function askDate() {
    var base = FLOW.date.choices.map(function (c) {
      if (c.key === 'calendar') return { label: c[lang], action: 'datepick' };
      return { label: c[lang], send: c[lang] };
    });
    chips(base);
    if (!botReady()) return;
    var p = state.purpose;
    fetchAvailability(availType(), function (days) {
      if (!days || state.step !== 'date' || state.purpose !== p) return;
      var open = openDays(days, 4);
      if (!open.length) return;
      chips(base.concat(open.map(function (x) { return { label: dayLabel(x), action: 'day', day: x }; })));
    });
  }

  function timeChoiceChips() {
    return FLOW.time.choices.map(function (c) { return { label: c[lang], send: c[lang] }; });
  }

  function timeSlotChips(day) {
    var items = day.slots.slice(0, 4).map(function (s) {
      return { label: s.label, action: 'slot', slot: s };
    });
    items.push({ label: FLOW.redate[lang], action: 'redate' });
    return items;
  }

  /* 날짜를 정하면 서버 캘린더(30분·1시간 세팅 텀)에서 실제 빈 시간을 가져온다 */
  function setDate(d) {
    state.date = d;
    state.step = 'time';
    var iso = isoDate(d);
    if (!botReady()) { say(FLOW.time.q[lang]); chips(timeChoiceChips()); return; }
    fetchAvailability(availType(), function (days) {
      if (state.step !== 'time' || !state.date || isoDate(state.date) !== iso) return;
      var day = days ? dayOf(days, iso) : null;
      if (day && day.slots && day.slots.length) {
        say(fmtDate(d) + ' ' + UI[lang].slotHead);
        chips(timeSlotChips(day));
        return;
      }
      if (day && day.status !== 'past') {
        var alt = openDays(days, 3).filter(function (x) { return x.date >= iso; });
        say(fmtDate(d) + (day.status === 'closed' ? UI[lang].closedDay : UI[lang].fullDay) +
          (alt.length ? '\n' + UI[lang].altDays : ''));
        chips(alt.length
          ? alt.map(function (x) { return { label: dayLabel(x), action: 'day', day: x }; })
            .concat([{ label: FLOW.redate[lang], action: 'redate' }])
          : FLOW.date.choices.map(function (c) { return { label: c[lang], send: c[lang] }; }));
        return;
      }
      say(FLOW.time.q[lang]);
      chips(timeChoiceChips());
    });
  }

  function setTime(tm) {
    state.time = tm;
    state.step = 'confirm';
    confirmMessage();
  }

  function confirmMessage() {
    var p = P[state.purpose];
    var head = {
      ko: '정리했습니다.',
      en: 'Here is what I have.',
      ja: 'こちらで整理しました。'
    }[lang];
    var lines = {
      ko: '· 용도: ' + p.label.ko + '\n· 세팅: ' + p.setup.ko + ' 텀' + p.min.ko + '\n· 희망 일시: ' + fmtDate(state.date) + ' ' + fmtTime(state.time),
      en: '· Purpose: ' + p.label.en + '\n· Set-up: ' + p.setup.en + p.min.en + '\n· Preferred: ' + fmtDate(state.date) + ', ' + fmtTime(state.time),
      ja: '・用途：' + p.label.ja + '\n・セッティング：' + p.setup.ja + p.min.ja + '\n・ご希望日時：' + fmtDate(state.date) + ' ' + fmtTime(state.time)
    }[lang];
    var note = {
      ko: '표시된 시간은 캘린더상 비어 있는 시간이며 최종 확정은 아닙니다. 접수 후 담당자가 일정을 확인해 확정해 드립니다.',
      en: 'The times shown are free on the calendar but not yet confirmed — the manager confirms the date after you send the form.',
      ja: '表示された時間はカレンダー上の空き時間で、確定ではありません。送信後、担当者が日程を確認して確定します。'
    }[lang];
    var tail = {
      ko: '아래 버튼을 누르면 예약·견적 문의에 용도와 희망 일시가 입력됩니다. 담당자가 영업일 1일 이내에 가능한 시간과 견적을 회신드립니다.',
      en: 'Press the button below and the booking form opens with the purpose and preferred time filled in. The manager replies within one business day with availability and a quote.',
      ja: '下のボタンを押すと、用途とご希望日時が入力された予約・見積フォームが開きます。担当者が1営業日以内に空き状況とお見積りをご連絡します。'
    }[lang];
    say(head + '\n' + lines + '\n\n' + note + '\n' + tail);
    chips([
      { label: FLOW.formBtn[lang], action: 'form', primary: true },
      { label: FLOW.redate[lang], action: 'redate' }
    ]);
  }

  function emitForm(payload) {
    var ev;
    try { ev = new CustomEvent('studio-chat:form', { detail: payload }); }
    catch (e) { ev = document.createEvent('CustomEvent'); ev.initCustomEvent('studio-chat:form', true, true, payload); }
    document.dispatchEvent(ev);
    state = { step: null, purpose: null, date: null, time: null };
    if (typeof opts.onForm === 'function') { opts.onForm(payload); return; }
    say(FLOW.done[lang]);
    defaultChips();
  }

  function fillForm() {
    var p = P[state.purpose];
    emitForm({
      type: p.form,
      date: isoDate(state.date),
      time: pad2(state.time.h) + ':' + pad2(state.time.mi),
      note: 'AI 상담 — ' + p.form + ' / 세팅 ' + p.setup.ko + ' 텀 / 희망 ' + fmtDate(state.date) + ' ' + fmtTime(state.time),
      purpose: state.purpose,
      lang: lang
    });
  }

  /* 백엔드가 준 실제 빈 시간 칩 → 폼에 그대로 입력 */
  function reserveSlot(day, slot) {
    var p = state.purpose && P[state.purpose] ? P[state.purpose] : null;
    emitForm({
      type: p ? p.form : '',
      date: day.date,
      time: slot ? slot.start : '',
      note: 'AI 상담 — 희망 일시: ' + day.date + '(' + day.dow + ') ' + (slot ? slot.label : '') +
        ' / 캘린더상 빈 시간, 담당자 확인 필요',
      purpose: state.purpose || '',
      lang: lang
    });
  }

  function flowInput(text) {
    if (/^(취소|cancel|그만|처음|초기화|やめ|リセット)/i.test(text.trim())) {
      state = { step: null, purpose: null, date: null, time: null };
      say(FLOW.cancel[lang]);
      defaultChips();
      return;
    }
    if (state.step === 'purpose') {
      var k = purposeFrom(text);
      if (k) { setPurpose(k); return; }
    }
    if (state.step === 'date') {
      var d = parseDate(text);
      if (d) { setDate(d); return; }
    }
    if (state.step === 'time') {
      var tm = parseTime(text);
      if (tm) { setTime(tm); return; }
    }
    var hits = matchIntents(text);
    if (hits.length) {
      answerIntents(hits.slice(0, 2));
      reprompt();
      return;
    }
    if (!FLOW[state.step] || !FLOW[state.step].retry) { confirmMessage(); return; }
    say(FLOW[state.step].retry[lang]);
    if (state.step === 'date') askDate();
    else if (state.step === 'time') chips(FLOW.time.choices.map(function (c) { return { label: c[lang], send: c[lang] }; }));
    else chips(FLOW.purpose.choices.map(function (c) { return { label: c[lang], send: c[lang] }; }));
  }

  function reprompt() {
    if (state.step === 'purpose') {
      say(FLOW.purpose.q[lang].split('\n')[0]);
      chips(FLOW.purpose.choices.map(function (c) { return { label: c[lang], send: c[lang] }; }));
    } else if (state.step === 'date') {
      say(FLOW.date.retry[lang]);
      askDate();
    } else if (state.step === 'time') {
      say(FLOW.time.retry[lang]);
      chips(FLOW.time.choices.map(function (c) { return { label: c[lang], send: c[lang] }; }));
    }
  }

  /* ----------------------------------------------------------
     8. Router
     ---------------------------------------------------------- */
  function handle(raw) {
    if (busy) return;
    var text = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    if (!text) return;
    me(text);
    dom.input.value = '';

    var lg = detectLang(text);
    if (lg !== lang) {
      lang = lg;
      syncLangButtons();
      if (!botReady()) say(UI[lang].switched);
    }

    /* 예약 멀티턴이 진행 중이면 그 흐름을 먼저 처리한다 */
    if (state.step) { flowInput(text); return; }

    /* 「예약 잡기」는 실시간 캘린더 흐름으로 */
    if (schedSignal(text).strong) { startFlow(); return; }

    /* 그 밖의 상담은 백엔드(AI·FAQ·가용 시간)로 */
    if (botReady()) { askBackend(text); return; }

    localAnswer(text);
  }

  /* 백엔드가 없거나 응답하지 않을 때의 기존 규칙 엔진 */
  function localAnswer(text) {
    var sig = schedSignal(text);
    var hits = matchIntents(text);
    if (sig.strong || (sig.medium && hits.length === 0)) {
      if (hits.length && sig.medium && !sig.strong) answerIntents([hits[0]]);
      startFlow();
      return;
    }
    if (hits.length) { answerIntents(hits); return; }
    fallback();
  }

  var busy = false;

  function askBackend(text) {
    busy = true;
    var t = el('div', 'sc-typing');
    t.appendChild(el('i')); t.appendChild(el('i')); t.appendChild(el('i'));
    dom.log.appendChild(t); scrollLog();

    function done() {
      if (t.parentNode) t.parentNode.removeChild(t);
      busy = false;
    }

    global.StudioBot.chat(text, { locale: lang, page: location.pathname }).then(function (d) {
      if (!d || !d.ok) { done(); localAnswer(text); return; }
      if (d.lang && UI[d.lang] && d.lang !== lang) { lang = d.lang; syncLangButtons(); }
      var open = openDays(d.availability, 5);
      say(d.reply, open.length ? { note: UI[lang].calNote } : null);

      var items = open.map(function (day) {
        return { label: dayLabel(day), action: 'reserve', day: day, slot: day.slots[0] };
      });
      (d.quickReplies || []).forEach(function (q) { items.push({ label: q, send: q }); });
      if (items.length) chips(items); else defaultChips();
      done();
    }).catch(function () {
      done();
      localAnswer(text);
    });
  }

  /* ----------------------------------------------------------
     9. Language
     ---------------------------------------------------------- */
  function syncLangButtons() {
    var btns = document.querySelectorAll('.sc-lang button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('on', btns[i].getAttribute('data-lang') === lang);
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    if (dom.input) { dom.input.placeholder = UI[lang].ph; dom.input.setAttribute('aria-label', UI[lang].ph); }
    if (dom.send) dom.send.textContent = UI[lang].send;
    if (dom.quickLbl) dom.quickLbl.textContent = UI[lang].quickLabel;
    if (dom.closeBtn) dom.closeBtn.setAttribute('aria-label', UI[lang].close);
    if (opts.mode === 'full') renderIntro();
    else if (dom.title) { dom.title.textContent = UI[lang].title; dom.sub.textContent = UI[lang].sub; }
    try {
      document.dispatchEvent(new CustomEvent('studio-chat:lang', { detail: { lang: lang } }));
    } catch (e) {}
  }

  function setLang(next, silent) {
    if (UI[next] == null) return;
    lang = next;
    syncLangButtons();
    if (!silent) {
      say(UI[lang].switched);
      defaultChips();
    }
  }

  function buildLangSwitch(host) {
    var wrap = el('div', 'sc-lang');
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language');
    ['ko', 'en', 'ja'].forEach(function (code) {
      var b = el('button', null, code === 'ko' ? 'KO' : code === 'en' ? 'EN' : 'JA');
      b.type = 'button';
      b.setAttribute('data-lang', code);
      b.addEventListener('click', function () { setLang(code); });
      wrap.appendChild(b);
    });
    host.appendChild(wrap);
    return wrap;
  }

  /* ----------------------------------------------------------
     10. Intro (full screen)
     ---------------------------------------------------------- */
  function renderIntro() {
    if (!introEl) return;
    var u = UI[lang];
    introEl.innerHTML = '';
    introEl.appendChild(el('div', 'k', u.introK));
    introEl.appendChild(el('h1', null, u.introH));
    introEl.appendChild(el('p', null, u.introP));
    var f = el('div', 'facts');
    u.facts.forEach(function (x) { f.appendChild(el('span', null, x)); });
    introEl.appendChild(f);

    var meta = el('div', 'meta');
    [['TEL', '02-734-3348'], ['EMAIL', 'sunha@audioguyrecords.com'], ['SEOUL', '종로구 효자로 23, 국제항운 B1']].forEach(function (row) {
      var d = el('div');
      d.appendChild(el('b', null, row[0]));
      d.appendChild(el('span', null, row[1]));
      meta.appendChild(d);
    });
    introEl.appendChild(meta);
  }

  /* ----------------------------------------------------------
     11. Init
     ---------------------------------------------------------- */
  function init(options) {
    opts = options || {};
    opts.mode = opts.mode || 'widget';
    lang = opts.lang && UI[opts.lang] ? opts.lang : 'ko';

    backend = (opts.backend && opts.backend.url) ? { url: String(opts.backend.url).replace(/\/+$/, '') } : null;
    if (botReady() && global.StudioBot.configure) global.StudioBot.configure({ baseUrl: backend.url });

    var root = el('div', 'sc' + (opts.mode === 'full' ? ' sc--full' : ''));
    root.setAttribute('role', 'region');
    root.setAttribute('aria-label', 'AUDIOGUY AI 상담');

    if (opts.mode !== 'full') {
      var head = el('div', 'sc-head');
      head.appendChild(el('span', 'sc-av', 'AG'));
      var id = el('div', 'sc-id');
      dom.title = el('b', null, UI[lang].title);
      dom.sub = el('small', null, UI[lang].sub);
      id.appendChild(dom.title); id.appendChild(dom.sub);
      head.appendChild(id);
      buildLangSwitch(head);
      if (opts.closeable) {
        var x = el('button', 'sc-x', '×');
        x.type = 'button';
        x.setAttribute('aria-label', UI[lang].close);
        dom.closeBtn = x;
        x.addEventListener('click', function () { if (typeof opts.onClose === 'function') opts.onClose(); });
        head.appendChild(x);
      }
      root.appendChild(head);
    } else if (opts.langHost) {
      buildLangSwitch(opts.langHost);
    }

    dom.log = el('div', 'sc-log');
    dom.log.setAttribute('aria-live', 'polite');
    dom.log.setAttribute('role', 'log');
    root.appendChild(dom.log);

    if (opts.mode === 'full') {
      dom.log.classList.add('is-empty');
      introEl = el('div', 'sc-intro');
      dom.log.appendChild(introEl);
      renderIntro();
    }

    dom.quick = el('div', 'sc-quick');
    if (opts.mode === 'full') {
      dom.quickLbl = el('span', 'sc-quick-lbl', UI[lang].quickLabel);
      dom.quick.appendChild(dom.quickLbl);
    }
    dom.chipBox = el('span', 'sc-chipbox');
    dom.quick.appendChild(dom.chipBox);
    root.appendChild(dom.quick);

    var form = el('form', 'sc-form');
    dom.input = el('input');
    dom.input.type = 'text';
    dom.input.autocomplete = 'off';
    dom.input.setAttribute('aria-label', UI[lang].ph);
    dom.input.placeholder = UI[lang].ph;
    dom.send = el('button', null, UI[lang].send);
    dom.send.type = 'submit';
    form.appendChild(dom.input); form.appendChild(dom.send);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handle(dom.input.value);
    });
    root.appendChild(form);

    opts.mount.innerHTML = '';
    opts.mount.appendChild(root);

    syncLangButtons();

    if (opts.mode === 'full') {
      /* the intro block already carries the greeting */
    } else {
      say(KB_BY_ID.greet.a[lang]);
    }
    defaultChips();

    var api = {
      open: function () { if (typeof opts.onOpen === 'function') opts.onOpen(); setTimeout(function () { try { dom.input.focus(); } catch (e) {} }, 120); },
      close: function () { if (typeof opts.onClose === 'function') opts.onClose(); },
      reset: function () {
        state = { step: null, purpose: null, date: null, time: null };
        if (botReady() && global.StudioBot.reset) global.StudioBot.reset();
        dom.log.innerHTML = '';
        if (opts.mode === 'full') {
          dom.log.classList.add('is-empty');
          introEl = el('div', 'sc-intro'); dom.log.appendChild(introEl); renderIntro();
        }
        else { say(KB_BY_ID.greet.a[lang]); }
        defaultChips();
      },
      setLang: function (l) { setLang(l, true); defaultChips(); },
      handle: handle
    };
    instances.push(api);
    return api;
  }

  var instances = [];
  global.StudioChat = {
    init: init,
    setLang: function (l) { instances.forEach(function (i) { i.setLang(l); }); }
  };

  /* expose for tests */
  global.__studioChatInternals = { parseDate: parseDate, parseTime: parseTime, detectLang: detectLang, matchIntents: matchIntents, purposeFrom: purposeFrom };
})(window);
