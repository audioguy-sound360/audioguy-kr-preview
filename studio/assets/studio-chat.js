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
      introP: '위치·주차·요금·조율·실황 녹음·유통까지 바로 안내해 드립니다. 예약은 녹음 용도와 희망 일시를 여쭌 뒤, 예약·견적 문의로 연결해 드립니다.\nAI 상담과 예약 접수는 24시간 열려 있습니다. 녹음·촬영 운영은 매일 10:00~22:00입니다.',
      facts: ['경복궁역 3-1번 출구 도보 3~4분', '콩쿨 촬영 1시간 27만원 (VAT 포함)', '음반 1세션 45만원부터 (VAT 별도)', 'AI 상담·예약 접수 24시간'],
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
      introP: 'I can answer questions about location, parking, rates, piano tuning, live recording and release. For a booking I ask what the session is for and when you would like to come, then take you to the booking form.\nThe concierge and booking intake are open 24 hours; sessions run 10:00–22:00 daily.',
      facts: ['3–4 min from Gyeongbokgung Stn. Exit 3-1', 'Audition video KRW 270,000 / hour (VAT incl.)', 'Album recording from KRW 450,000 per session', 'Concierge 24 hours'],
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
      introP: '場所・駐車場・料金・調律・ライブ録音・リリースについてご案内します。ご予約は録音の用途とご希望日時を伺い、予約・見積フォームへご案内します。\nAIコンシェルジュとご予約の受付は24時間開いています。録音・撮影の運用は毎日10:00〜22:00です。',
      facts: ['景福宮駅3-1番出口から徒歩3〜4分', 'コンクール収録 1時間270,000ウォン（VAT込）', 'アルバム録音 1セッション450,000ウォンから（VAT別）', 'AI相談・予約受付 24時間'],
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
     1b. Inline contact card — 첫 실질 답변 아래 [성함 / 연락처 / 메모] 폼 (2026-12-30)
     ---------------------------------------------------------- */
  var CARD = {
    ko: {
      title: '견적·시간 안내',
      lead: '가능한 시간과 상세 견적서를 바로 문자·메일로 보내드려요.',
      namePh: '성함',
      contactPh: '휴대폰 또는 이메일',
      notePh: '메모 (선택) — 원하시는 날짜·용도',
      submit: '견적·시간 안내 받기',
      sending: '보내는 중…',
      done: '접수되었어요! 확인 후 빠르게 연락드릴게요.',
      receipt: '접수번호',
      close: '닫기',
      needName: '성함을 입력해 주세요.',
      needContact: '휴대폰 번호나 이메일을 입력해 주세요.',
      badContact: '휴대폰 번호나 이메일 형식을 확인해 주세요.',
      fail: '전송하지 못했습니다. 잠시 후 다시 시도해 주시거나 02-734-3348로 전화 주세요.',
      rate: '잠시 후 다시 시도해 주세요.',
      priv: '남겨 주신 정보는 상담·견적 안내에만 사용합니다.'
    },
    en: {
      title: 'Times & quote',
      lead: 'We’ll send you available times and a detailed quote by text or email.',
      namePh: 'Name',
      contactPh: 'Phone or email',
      notePh: 'Note (optional) — preferred date or purpose',
      submit: 'Get times & quote',
      sending: 'Sending…',
      done: 'Received! We’ll get back to you shortly.',
      receipt: 'Ref.',
      close: 'Close',
      needName: 'Please enter your name.',
      needContact: 'Please enter a phone number or email.',
      badContact: 'Please check your phone number or email format.',
      fail: 'Could not send. Please try again in a moment or call 02-734-3348.',
      rate: 'Please try again in a moment.',
      priv: 'Your details are used only for this enquiry and quote.'
    },
    ja: {
      title: '空き時間・お見積り',
      lead: '空き時間と詳細なお見積りを、SMS・メールですぐにお送りします。',
      namePh: 'お名前',
      contactPh: '電話番号またはメールアドレス',
      notePh: 'メモ（任意）— ご希望の日時・用途など',
      submit: '空き時間・見積りを受け取る',
      sending: '送信中…',
      done: '受付しました！確認のうえ、すぐにご連絡いたします。',
      receipt: '受付番号',
      close: '閉じる',
      needName: 'お名前をご入力ください。',
      needContact: '電話番号またはメールアドレスをご入力ください。',
      badContact: '電話番号またはメールアドレスの形式をご確認ください。',
      fail: '送信できませんでした。しばらくしてからお試しいただくか、02-734-3348 までお電話ください。',
      rate: 'しばらくしてから再度お試しください。',
      priv: 'ご入力いただいた情報は、お問い合わせ・お見積りのご案内にのみ使用します。'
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
        ko: '안녕하세요. 오디오가이 통의동 스튜디오 AI 상담입니다. AI 상담과 예약 접수는 24시간 열려 있고, 녹음·촬영 운영은 매일 10:00~22:00입니다.\n위치·주차·요금·조율·실황 녹음·유통까지 바로 안내해 드리고, 예약은 녹음 용도와 희망 일시를 여쭌 뒤 예약·견적 문의로 연결해 드립니다.\n아래 버튼을 누르시거나 궁금한 점을 입력해 주세요.',
        en: 'Hello — this is the AI concierge for AUDIOGUY STUDIO in Tongui-dong, Seoul. The concierge and booking intake are open 24 hours; sessions run 10:00–22:00 daily.\nI can help with location, parking, rates, piano tuning, live recording and release, and I can start a booking by asking what the session is for and when you would like to come.\nTap a button below or type your question.',
        ja: 'こんにちは。オーディオガイ通義洞スタジオのAIコンシェルジュです。AI相談とご予約の受付は24時間開いており、録音・撮影の運用は毎日10:00〜22:00です。\n場所・駐車場・料金・調律・ライブ録音・リリースについてご案内します。ご予約は用途とご希望日時を伺ってから予約・見積フォームへご案内します。\n下のボタンか、ご質問をご入力ください。'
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
      kw: ["주차", "주차장", "차단문", "차 가져", "parking", "car", "駐車", "駐車場"],
      a: {
        ko: "주차는 평일 18시 이전 1~2대(오디오가이 전용 1대 + 건물 공용 빈자리 1대)입니다. 평일 18시 이후에는 6~7대, 주말에는 5~6대까지 가능합니다.\n18시 이후와 주말에는 지하 주차장 차단문이 내려가 있습니다. 도착 직전에 전화 주시면 열어 드리니, 문이 완전히 열린 뒤 진입해 주세요. 열린 뒤 약 20초 뒤 자동으로 닫히고 주차 관리인은 없습니다.\n자리가 없으면 경복궁 공영주차장 등 인근 유료주차장을 이용해 주세요. 공연 관객 차량은 건물 주차가 어렵고, 녹음하시는 분과 동행 차량만 받습니다.",
        en: "Parking: up to two cars on weekdays before 18:00 (one dedicated AUDIOGUY space plus one shared building space when free), six to seven cars after 18:00 on weekdays, and five to six at weekends.\nAfter 18:00 and at weekends the basement barrier is down — call just before you arrive and we open it. Enter only once it is fully open; it closes automatically about 20 seconds later and there is no attendant.\nIf the car park is full, use a nearby paid car park such as the Gyeongbokgung public parking. Audience cars cannot use the building; only the client recording and one accompanying vehicle.",
        ja: "駐車場は平日18時まで1〜2台（オーディオガイ専用1台＋建物共用の空き1台）、平日18時以降は6〜7台、週末は5〜6台までご利用いただけます。\n18時以降と週末は地下駐車場の遮断機が下りています。到着直前に電話をいただければ開けますので、完全に開いてからご進入ください。開いて約20秒で自動的に閉まり、管理人はいません。\n満車の場合は景福宮公営駐車場など近隣の有料駐車場をご利用ください。ご観客のお車は建物に駐車できず、録音される方と同乗のお車のみとなります。"
      }
    },
    {
      id: 'hours',
      kw: ["영업시간", "몇 시까지", "운영시간", "상담 시간", "24시간", "야간", "새벽", "hours", "open", "24 hours", "営業時間", "何時まで", "24時間"],
      a: {
        ko: "상담과 예약 접수는 AI 상담이라 24시간 연중무휴로 받습니다. 밤이나 새벽에 남기신 문의도 다음 영업시간에 스튜디오 매니저가 확인해 연락드립니다.\n녹음·촬영 운영은 매일 10:00~22:00이고 주말·공휴일도 같습니다. 당일 예약은 녹음 시작 2시간 전까지 받습니다.\n심야·조조처럼 운영 시간 밖의 녹음은 일정과 인력에 따라 협의로 진행하니, 원하시는 시간을 남겨 주시면 매니저가 확인해 드립니다.",
        en: "Consultation and booking requests run 24 hours a day, every day, because the concierge is an AI. A message left at night or early in the morning is picked up by the studio manager at the next working hours.\nRecording and filming sessions run 10:00–22:00 daily, weekends and public holidays included. Same-day bookings are accepted up to two hours before the start.\nSessions outside those hours (late night or early morning) are arranged case by case; leave the time you want and the manager will confirm.",
        ja: "ご相談・ご予約の受付はAIコンシェルジュが24時間年中無休で承ります。夜間・早朝にお寄せいただいたご質問も、次の営業時間にスタジオマネージャーが確認してご連絡します。\n録音・撮影の運用は毎日10:00〜22:00（週末・祝日も同じ）です。当日予約は録音開始2時間前まで承ります。\n深夜・早朝など運用時間外の録音は、日程と人員により個別にご相談となります。ご希望の時間をお知らせください。"
      }
    },
    {
      id: 'audition',
      kw: ["콩쿨", "입시", "제출용", "오디션", "audition", "competition", "コンクール", "入試", "オーディション"],
      a: {
        ko: "콩쿨·입시 제출용 촬영녹음은 첫 1시간 270,000원(부가세 포함)이고 1시간에 3곡까지입니다. 같은 날 1시간 추가는 250,000원, 30분 추가는 130,000원입니다(30분 단독은 어렵고 1시간 30분은 400,000원). 3곡을 넘으면 곡당 50,000원이 더해집니다.\n고정 카메라 1대 영상과 마이크 녹음을 함께 하고, 곡별로 나눈 영상이 기본입니다. 같은 곡의 추가 테이크 영상은 1건당 50,000원, 전체를 한 파일로 합치는 것은 50,000원입니다. 제출용에는 리버브를 넣지 않고 스튜디오 울림을 앰비언스 마이크로 넉넉히 담습니다.\n합창·앙상블 제출용은 첫 1시간 440,000원, 1시간 추가 350,000원, 30분 추가 200,000원이고 튠·후보정은 곡당 150,000원(부가세 별도)입니다.\n녹음 뒤 2시간 안에 전체 테이크 음원을 보내 드리고, 고르신 테이크는 24시간 안에 영상과 합쳐 납품합니다. 제출 마감이 5일 안이면 말씀해 주세요.",
        en: "Audition and competition recording starts at KRW 270,000 for the first hour (VAT included) and covers up to three pieces in that hour. Each additional hour the same day is 250,000 and 30 minutes is 130,000 (30 minutes alone is not possible; 1 hour 30 minutes is 400,000). Beyond three pieces, 50,000 is added per piece.\nWe record through microphones and film with one fixed camera; the default delivery is one video per piece. An extra take of the same piece is 50,000 per video, and joining everything into one file is 50,000. Submission videos carry no reverb — the hall's natural sound is captured with ambience microphones.\nFor choirs and ensembles the first hour is 440,000, each extra hour 350,000, 30 minutes 200,000, and tuning/correction is 150,000 per piece (VAT excluded).\nAll takes are sent within two hours of the session, and the take you choose is delivered as a combined audio and video file within 24 hours. If your deadline is within five days, tell us when you book.",
        ja: "コンクール・入試用の収録は最初の1時間270,000ウォン（VAT込）で、1時間に3曲までです。同日の延長1時間は250,000ウォン、30分延長は130,000ウォン（30分のみは不可、1時間30分は400,000ウォン）。3曲を超える場合は1曲につき50,000ウォンです。\n固定カメラ1台の映像とマイク録音を同時に行い、曲ごとに分けた映像が基本です。同じ曲の追加テイク映像は1本50,000ウォン、全体を1ファイルにまとめる場合は50,000ウォンです。提出用にはリバーブをかけず、ホールの響きをアンビエンスマイクで十分に収録します。\n合唱・アンサンブルの場合は最初の1時間440,000ウォン、延長1時間350,000ウォン、30分延長200,000ウォン、チューン・補正は1曲150,000ウォン（VAT別）です。\n録音後2時間以内に全テイクの音源をお送りし、お選びいただいたテイクは24時間以内に映像と合わせて納品します。提出締切が5日以内の場合はご予約時にお知らせください。"
      }
    },
    {
      id: 'album',
      kw: ["음반", "음원 녹음", "앨범", "레코딩", "album", "recording session", "cd 녹음", "アルバム", "音源録音", "レコーディング", "콰르텟", "사중주", "현악"],
      a: {
        ko: "스튜디오 음반·음원 녹음은 1세션(녹음 3시간, 세팅 30분 별도) 기준으로 솔로·듀오 450,000원, 트리오 이상 앙상블 500,000원, 합창 600,000원입니다(부가세 별도).\n1일(10시간, 세팅 포함)은 1,500,000원이라 세션을 여러 개 쓰시면 1일과 비교해 더 싼 쪽을 권해 드립니다. 1시간 단위로는 받지 않고 기본이 3시간이며, 꼭 2시간만 필요하시면 매니저가 안내드립니다.\n피아노 지정 조율은 200,000원(부가세 별도)입니다.\nMR·악보·클릭 파일은 예약 후 메일로 미리 보내 주세요.",
        en: "Studio album and audio recording is quoted per session (three hours of recording; 30 minutes of set-up is separate): KRW 450,000 for solo/duet, 500,000 for a trio or larger ensemble, 600,000 for a choir (VAT excluded).\nA full day (10 hours, set-up included) is 1,500,000, so if you need several sessions we compare it with the day rate and recommend the cheaper one. We do not book by the single hour — three hours is the minimum — and if you really need only two hours the manager will advise.\nA dedicated piano tuning is 200,000 (VAT excluded).\nPlease send MR, scores and click files by email before the session.",
        ja: "スタジオのアルバム・音源録音は1セッション（録音3時間、セッティング30分は別）単位で、ソロ・デュオ450,000ウォン、トリオ以上のアンサンブル500,000ウォン、合唱600,000ウォン（VAT別）です。\n1日（10時間、セッティング込）は1,500,000ウォンですので、セッションを複数お使いの場合は1日料金と比べて安い方をご案内します。1時間単位の受付はなく基本は3時間ですが、どうしても2時間のみの場合はマネージャーがご案内します。\nピアノの指定調律は200,000ウォン（VAT別）です。\nMR・スコア・クリックはご予約後にメールでお送りください。"
      }
    },
    {
      id: 'hall',
      kw: ["대관", "홀 대여", "공연장", "리허설", "hall rental", "venue", "ホール利用", "貸切", "リハーサル"],
      a: {
        ko: "공연·리허설 대관은 최소 3시간 600,000원(부가세 별도)이고 1시간 추가 200,000원, 1일(10시간) 1,200,000원입니다. 평일·주말 요금이 같고, 6시간 이상이면 1일 대관이 같거나 더 쌉니다.\n피아노 1대(뵈젠도르퍼 225) 사용이 포함됩니다. 실황녹음 + 고정 카메라 1대는 400,000원, 사회자·멘트 마이크는 50,000원(엔지니어 상주), 지정 조율은 200,000원입니다.\n대관 시간에 설치·리허설·관객 입장·공연·철수까지 모두 포함되고, 입장은 30분 전부터입니다. 의자는 최대 100석, 권장 60석입니다.\n홀 안에는 음식물·음료를 반입할 수 없고 라운지에서 드셔야 하며, 시설·기물 파손은 배상 책임이 있습니다.",
        en: "Hall rental for concerts and rehearsals starts at KRW 600,000 for three hours (VAT excluded), with each additional hour 200,000 and a full day (10 hours) 1,200,000. Weekday and weekend rates are the same, and from six hours the day rate is equal or cheaper.\nOne piano (Bösendorfer 225) is included. Live recording with one fixed camera is 400,000, an MC microphone is 50,000 (engineer on site) and a dedicated tuning is 200,000.\nSet-up, rehearsal, audience entry, the performance and load-out all count within the booked time; entry is from 30 minutes before. Seating is up to 100, 60 recommended.\nNo food or drink in the hall — please use the lounge. Damage to the facility or equipment is charged to the hirer.",
        ja: "コンサート・リハーサルでのホール利用は最低3時間600,000ウォン（VAT別）、延長1時間200,000ウォン、1日（10時間）1,200,000ウォンです。平日・週末とも同じ料金で、6時間以上なら1日利用が同額かお得です。\nピアノ1台（ベーゼンドルファー225）の使用が含まれます。ライブ録音＋固定カメラ1台は400,000ウォン、司会・マイクは50,000ウォン（エンジニア常駐）、指定調律は200,000ウォンです。\n設営・リハーサル・入場・本番・撤収まですべて利用時間内に含まれ、入場は30分前からです。椅子は最大100席、推奨60席です。\nホール内での飲食はできません（ラウンジをご利用ください）。施設・備品の破損はご負担いただきます。"
      }
    },
    {
      id: 'live',
      kw: ["실황", "로케이션", "출장", "라이브", "live recording", "location recording", "on location", "ライブ録音", "ロケーション", "出張"],
      a: {
        ko: "공연 실황·로케이션 녹음은 톤마이스터와 엔지니어가 팀으로 출장합니다. 리허설과 본 공연을 함께 녹음하고 좋은 부분을 패치해 완성하며, 공연장 울림에 맞춰 마이크를 현장에서 설계합니다.\n기준 금액은 오케스트라·합창 3,300,000원, 독주회·실내악 2,000,000원이고 리허설 녹음과 편집·믹싱·마스터링이 포함됩니다(부가세 별도). 공연장·편성·선택 사항에 따라 톤마이스터 견적서로 최종 금액이 정해집니다.\n클래식 공연 음향(PA)도 같은 팀이 녹음과 함께 진행하고, PA만 원하시는 경우에도 견적으로 안내드립니다. 생중계 믹싱이 포함되어도 비용은 같습니다.\n스튜디오 공연과 함께 하시면 실황녹음과 고정 카메라 1대 촬영이 400,000원으로 추가됩니다.",
        en: "For live and location recording a tonmeister and engineers travel as a team. We record the rehearsal and the concert, patch the best passages and design the microphones for the hall on site.\nThe base fee is KRW 3,300,000 for orchestra or choir and 2,000,000 for a recital or chamber ensemble, including the rehearsal recording, editing, mixing and mastering (VAT excluded). The tonmeister's written quote confirms the final amount according to venue, forces and options.\nConcert PA for classical music is handled by the same team alongside the recording, and PA-only requests also go through a quote. Live-stream mixing is included at no extra cost.\nCombined with a concert in our hall, live recording with one fixed camera is added for 400,000.",
        ja: "ライブ・ロケーション録音は、トーンマイスターとエンジニアのチームで伺います。リハーサルと本番を録音し、良い部分をパッチして仕上げ、ホールの響きに合わせてマイクを現地で設計します。\n基準料金はオーケストラ・合唱3,300,000ウォン、独奏会・室内楽2,000,000ウォンで、リハーサル録音と編集・ミックス・マスタリングを含みます（VAT別）。会場・編成・オプションによりトーンマイスターの見積書で最終金額が決まります。\nクラシックのコンサートPAも同じチームが録音と併せて行い、PAのみのご依頼もお見積りでご案内します。ライブ配信ミックスを含めても料金は同じです。\n当スタジオでの公演と合わせる場合、ライブ録音＋固定カメラ1台の撮影を400,000ウォンで追加できます。"
      }
    },
    {
      id: 'post',
      kw: ["믹싱", "마스터링", "편집", "후반", "보컬튠", "mixing", "mastering", "editing", "post-production", "ミックス", "マスタリング", "編集", "後処理"],
      a: {
        ko: "후반 작업은 곡당 편집·믹싱 350,000원, 마스터링 150,000원(둘을 합치면 500,000원), 유튜브용 믹싱·마스터링 250,000원, 보컬 튠 100,000원입니다(부가세 별도).\n음반 단위는 러닝타임 60분 이내 피아노 솔로의 편집·믹싱·마스터링이 1,500,000원, 앙상블·성악 등은 편집·믹싱 1,500,000원 + 마스터링 1,200,000원입니다. 60분을 넘거나 곡 수가 많으면 곡당 금액과 음반 묶음을 비교해 더 싼 쪽으로 견적합니다.\n다른 곳에서 녹음한 음원의 편집·믹싱·마스터링만 맡기셔도 단가는 같습니다. Dolby Atmos(공간음향) 제작은 SOUND360 담당 매니저가 곡 수와 소스 상태에 맞춰 견적서를 보내 드립니다.",
        en: "Post-production per piece: editing and mixing KRW 350,000, mastering 150,000 (500,000 together), YouTube mixing and mastering 250,000, vocal tuning 100,000 (VAT excluded).\nAt album level, editing, mixing and mastering for a piano solo within 60 minutes is 1,500,000; for ensemble or vocal albums, editing and mixing is 1,500,000 plus mastering 1,200,000. Beyond 60 minutes or with many pieces we compare the per-piece and album rates and quote the cheaper one.\nWe also take editing, mixing and mastering of material recorded elsewhere at the same rates. Dolby Atmos production is quoted by the SOUND360 manager according to the number of pieces and the state of the sources.",
        ja: "後処理は1曲単位で、編集・ミックス350,000ウォン、マスタリング150,000ウォン（合わせて500,000ウォン）、YouTube用ミックス・マスタリング250,000ウォン、ボーカルチューン100,000ウォン（VAT別）です。\nアルバム単位では、60分以内のピアノソロの編集・ミックス・マスタリングが1,500,000ウォン、アンサンブル・声楽などは編集・ミックス1,500,000ウォン＋マスタリング1,200,000ウォンです。60分を超える場合や曲数が多い場合は、1曲単価とアルバム一括を比べて安い方でお見積りします。\n他で録音した音源の編集・ミックス・マスタリングのみのご依頼も単価は同じです。Dolby Atmos（空間音響）制作は、SOUND360担当マネージャーが曲数とソースの状態に合わせて見積書をお送りします。"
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
      kw: ["테이크", "추가금", "추가 영상", "영상 추가", "편집본", "수정", "take", "extra video", "revision", "テイク", "追加料金", "修正"],
      a: {
        ko: "콩쿨·입시 촬영은 곡별로 나눈 영상이 기본입니다. 같은 곡의 추가 테이크 영상은 1건당 50,000원, 전체를 한 파일로 합치는 것은 50,000원입니다. 현장에서 금액을 임의로 정하지 않습니다.\n음반 후반은 작업본을 받은 뒤 48시간 안에 요청하시면 편집·믹싱 수정 3회까지 포함이고, 그 뒤 요청은 추가 금액이 청구될 수 있습니다.",
        en: "For audition filming the default is one video per piece. An extra take of the same piece is 50,000 per video and joining everything into one file is 50,000 — we never set these amounts on the day.\nFor album post-production, revisions requested within 48 hours of receiving the working file are included up to three times for editing and mixing; later requests may be charged.",
        ja: "コンクール撮影は曲ごとに分けた映像が基本です。同じ曲の追加テイク映像は1本50,000ウォン、全体を1ファイルにまとめる場合は50,000ウォンです。当日その場で金額を決めることはありません。\nアルバムの後処理は、作業版をお受け取り後48時間以内のご依頼であれば編集・ミックスの修正3回まで含まれ、それ以降は追加料金となる場合があります。"
      }
    },
    {
      id: 'delivery',
      kw: ["납품", "결과물", "언제 받", "피드백", "보관", "수정 몇", "delivery", "deadline", "feedback", "storage", "納品", "成果物", "フィードバック", "保管"],
      a: {
        ko: "콩쿨·입시는 녹음 뒤 2시간 안에 전체 테이크 음원을 보내 드립니다(연속 녹음 날은 늦어도 22시). 3일 안에 곡별 테이크 번호를 알려 주시면 24시간 안에 영상과 소리를 합쳐 납품합니다.\n음반은 담당 엔지니어가 녹음 뒤 1영업일 안에 감사 인사와 후반 일정을 메일로 안내드리고, 녹음 뒤 최대 1개월 안에 마스터링까지 마칩니다.\n작업본을 받으신 뒤 48시간 안에 마디·타임코드와 함께 수정을 요청해 주세요. 편집·믹싱 수정은 3회까지 포함이고, 그 뒤 요청은 추가 금액이 청구될 수 있습니다.\n녹음 원본 데이터는 녹음일부터 6개월 보관하며 이후 보관은 보장되지 않으니 최종 파일은 따로 백업해 주세요.",
        en: "For auditions, all takes are sent within two hours of the session (by 22:00 at the latest on a day of back-to-back recording). Tell us the take number per piece within three days and the combined video and audio is delivered within 24 hours.\nFor albums, the engineer in charge emails a thank-you and the post-production schedule within one business day, and mastering is completed within one month of recording.\nAfter you receive the working file, send revisions within 48 hours with bar numbers or timecodes. Editing and mixing revisions are included up to three times; later requests may be charged.\nOriginal session data is kept for six months from the recording date and not guaranteed after that — please back up the final files.",
        ja: "コンクールの場合は録音後2時間以内に全テイクの音源をお送りします（連続録音の日は遅くとも22時）。3日以内に曲ごとのテイク番号をお知らせいただければ、24時間以内に映像と音を合わせて納品します。\nアルバムの場合は、担当エンジニアが録音後1営業日以内にお礼と後処理の予定をメールでご案内し、録音から最大1か月以内にマスタリングまで仕上げます。\n作業版をお受け取り後48時間以内に、小節番号やタイムコードとともに修正をご依頼ください。編集・ミックスの修正は3回まで含まれ、それ以降は追加料金となる場合があります。\n録音の元データは録音日から6か月保管し、それ以降は保証いたしかねます。最終ファイルは別途バックアップをお願いします。"
      }
    },
    {
      id: 'payment',
      kw: ["예약금", "입금", "계좌", "세금계산서", "현금영수증", "카드", "결제", "deposit", "payment", "account", "invoice", "card", "予約金", "振込", "税金計算書", "領収書", "カード", "支払"],
      a: {
        ko: "예약금은 총액의 50%(부가세 포함 금액 기준)이고, 입금이 확인되면 일정이 확정됩니다. 잔금은 작업·공연 일정에 따라 안내드립니다.\n카드·계좌이체 모두 가능하고, 계좌이체는 예약자 성함과 입금자명을 같게 해 주세요.\n카드·간편결제(카카오페이·네이버페이·애플페이·토스페이 등)는 예약금 결제 링크 https://www.payapp.kr/L/z4pu9A 에서 금액을 입력해 바로 낼 수 있습니다(결제메모에 접수번호나 예약자 성함).\n계좌 안내와 확정 처리는 스튜디오 매니저가 접수 안내 메일로 드립니다.\n세금계산서는 사업자등록증(또는 고유번호증)과 받으실 이메일, 현금영수증은 국세청에 등록된 전화번호를 주시면 발행합니다.",
        en: "A 50% deposit (on the VAT-inclusive total) confirms the booking once the payment is verified; the balance is guided by the session or concert schedule.\nCard and bank transfer are both available — for transfers please use the same name as the booking.\nFor card or easy pay (KakaoPay, NaverPay, Apple Pay, Toss Pay and more) you can pay the deposit directly at https://www.payapp.kr/L/z4pu9A by entering the amount (please add the receipt number or booking name in the payment memo).\nFor a tax invoice send your business registration certificate (or corporate number) and receiving email; for a cash receipt, the phone number registered with the tax office.",
        ja: "予約金は総額の50％（VAT込の金額基準）で、ご入金の確認をもって日程が確定します。残金は作業・公演の日程に応じてご案内します。\nカード・振込のどちらも可能で、振込の場合はご予約者名と同じ名義でお願いします。\nカード・簡単決済（カカオペイ・ネイバーペイ・Apple Pay・トスペイなど）は予約金決済リンク https://www.payapp.kr/L/z4pu9A で金額を入力してそのままお支払いいただけます（決済メモに受付番号またはご予約者名）。\n税金計算書は事業者登録証（または固有番号証）と受信用メール、現金領収書は国税庁に登録された電話番号をお知らせいただければ発行します。"
      }
    },
    {
      id: 'cancel',
      kw: ["환불", "취소", "변경", "연기", "refund", "cancellation", "reschedule", "change date", "返金", "キャンセル", "変更", "延期"],
      a: {
        ko: "날짜 변경은 7일 전까지 1회 가능하고, 변경하실 날짜의 예약 현황에 따라 어려울 수 있습니다.\n환불은 7일 전까지 100%, 6~2일 전 50%, 전일·당일은 어렵습니다. 콩쿨·스튜디오 녹음·공연대관·장소대관 모두 같은 7일 기준입니다.\n공연 실황(출장)은 견적서에 적힌 조건을 따르며, 취소·환불 처리는 스튜디오 매니저가 안내드립니다.",
        en: "A booking can be moved once up to seven days before, subject to availability on the date you want.\nRefunds: 100% up to seven days before, 50% for six to two days before, and none from the day before or on the day. The same seven-day rule applies to auditions, studio recording, hall rental and location rental.\nFor live recording on location the terms are those written in the quote, and the studio manager handles any cancellation or refund.",
        ja: "日程変更は7日前まで1回可能で、変更先の空き状況により難しい場合があります。\n返金は7日前まで100％、6〜2日前は50％、前日・当日はいたしかねます。コンクール・スタジオ録音・ホール利用・場所利用のいずれも同じ7日基準です。\n公演収録（出張）は見積書に記載の条件に従い、キャンセル・返金の処理はスタジオマネージャーがご案内します。"
      }
    },
    {
      id: 'surcharge',
      kw: ["할증", "심야", "야간", "주말 할증", "surcharge", "night", "evening rate", "割増", "深夜", "夜間"],
      a: {
        ko: "요금표에 평일·주말 구분이 없고 별도 할증 항목도 없습니다. 운영 시간은 매일 10:00~22:00이고, AI 상담과 예약 접수는 24시간 열려 있습니다.\n심야·조조처럼 운영 시간 밖의 녹음은 일정과 인력에 따라 협의로 진행하니, 원하시는 시간을 남겨 주시면 매니저가 확인해 드립니다.",
        en: "Our rate table does not separate weekdays from weekends and has no surcharge line. Sessions run 10:00–22:00 daily, while the AI concierge and booking intake are open 24 hours.\nRecording outside those hours (late night or early morning) is arranged case by case — leave the time you want and the manager will confirm.",
        ja: "料金表に平日・週末の区分はなく、別途の割増項目もありません。運用は毎日10:00〜22:00、AIコンシェルジュとご予約の受付は24時間開いています。\n深夜・早朝など運用時間外の録音は、日程と人員により個別にご相談となります。ご希望の時間をお知らせください。"
      }
    },
    {
      id: 'team',
      kw: ["엔지니어", "톤마이스터", "누가 녹음", "실장", "팀", "안범현", "박시현", "engineer", "tonmeister", "who records", "エンジニア", "トーンマイスター", "担当"],
      a: {
        ko: "세션은 클래식 전문 톤마이스터가 직접 맡습니다. 안범현 실장(톤마이스터)이 음반 녹음 디렉팅과 Dolby Atmos, 공연 실황 견적을 맡고 영어·일본어로도 상담합니다.\n현장은 장혜진 리더(스튜디오 매니저)와 황수찬·오정석·박시현 사운드 엔지니어가 진행하며, 박시현 엔지니어는 일본어 소통도 가능합니다.\n예약이 확정되면 담당 엔지니어 명함을 보내 드리고, 지난번에 함께한 엔지니어를 원하시면 우선 배정하도록 확인합니다. 교체를 원하시면 불편하셨던 점을 미리 여쭙고 다른 엔지니어로 배정합니다.",
        en: "Sessions are led by a classical tonmeister. Beomhyun Ahn (head tonmeister) directs album sessions, Dolby Atmos and live-recording quotes, and also advises in English and Japanese.\nOn site, Hyejin Jang (studio manager) and engineers Suchan Hwang, Jeongseok Oh and Sihyun Park run the session; Sihyun Park also works in Japanese.\nOnce a booking is confirmed we send the engineer's card, and if you would like the engineer you worked with last time we prioritise that. If you would prefer someone else, tell us what was uncomfortable and we assign another engineer.",
        ja: "セッションはクラシック専門のトーンマイスターが担当します。アン・ボムヒョン（トーンマイスターチーフ）がアルバム録音のディレクション、Dolby Atmos、公演収録の見積りを担当し、英語・日本語でもご相談を承ります。\n現場はチャン・ヘジン（スタジオマネージャー）と、ファン・スチャン・オ・ジョンソク・パク・シヒョンの各エンジニアが進行し、パク・シヒョンは日本語も対応します。\nご予約が確定すると担当エンジニアの名刺をお送りし、前回と同じエンジニアをご希望の場合は優先して手配します。交代をご希望の場合は、ご不便だった点を事前に伺って別のエンジニアを担当させます。"
      }
    },
    {
      id: 'specs',
      kw: ["장비", "마이크", "사양", "스피커", "pyramix", "바이노럴", "equipment", "microphone", "spec", "機材", "マイク", "仕様"],
      a: {
        ko: "메인 홀은 274㎡로 최대 30인 오케스트라를 수용하고, 홀의 자연 잔향을 그대로 담습니다.\n7.1.4 Dolby Atmos와 바이노럴 모니터링, Pyramix 레코딩 시스템을 운영하며 DPA·Neumann·Schoeps 등 클래식 전용 마이크를 현장에 맞춰 배치합니다.\n피아노는 뵈젠도르퍼 225이고 정기 조율을 상시 유지합니다.",
        en: "The main hall is 274 m² and holds up to a 30-piece orchestra, recorded with the hall's natural reverb.\nWe run 7.1.4 Dolby Atmos, binaural monitoring and a Pyramix recording system, with classical microphones from DPA, Neumann and Schoeps placed for each session.\nThe piano is a Bösendorfer 225, kept under regular tuning.",
        ja: "メインホールは274㎡、最大30名のオーケストラを収容し、ホールの自然な残響をそのまま収録します。\n7.1.4 Dolby Atmosとバイノーラルモニタリング、Pyramix録音システムを運用し、DPA・Neumann・Schoepsなどクラシック用マイクを現場に合わせて配置します。\nピアノはベーゼンドルファー225で、定期調律を常時維持しています。"
      }
    },
    {
      id: 'atmos',
      kw: ["애트모스", "atmos", "돌비", "dolby", "공간음향", "이머시브", "immersive", "ドルビー", "アトモス", "空間音響"],
      a: {
        ko: "Dolby Atmos(공간음향) 제작은 SOUND360이 맡습니다. 있는 스템이나 스테레오 마스터를 7.1.4 공간음향으로 믹싱·마스터링합니다.\n금액은 곡 수와 소스 상태에 맞춰 SOUND360 담당 매니저가 견적서로 바로 보내 드립니다. 10곡·50곡·100곡처럼 곡 수가 많을수록 할인 폭이 크게 커지고, 카탈로그 단위 대량 작업도 환영합니다. SOUND360MUSIC으로 유통까지 함께하면 제작을 지원하는 조건이 있습니다.\n수정은 24시간 안에 대응하고, 오디오무버스로 서울 스튜디오와 실시간 연결해 해외에서도 들으면서 바로 고칠 수 있습니다. 곡 수·소스(스템/멀티/스테레오)·장르·유통 여부를 알려 주시면 견적 요청을 접수하겠습니다.",
        en: "Dolby Atmos production is handled by SOUND360: existing stems or a stereo master are mixed and mastered in 7.1.4 spatial audio.\nPricing depends on the number of pieces and the state of the sources — the SOUND360 manager sends a written quote straight away. The larger the catalogue (10, 50, 100 pieces), the bigger the discount, and bulk catalogue work is welcome. Releasing through SOUND360MUSIC comes with support for the Atmos production.\nRevisions are handled within 24 hours, and Audiomovers lets you listen and adjust live with our Seoul studio from abroad. Tell me the number of pieces, sources (stems, multitrack or stereo only), genre and distribution plan and I will forward the quote request.",
        ja: "Dolby Atmos（空間音響）制作はSOUND360が担当します。お持ちのステムやステレオマスターを7.1.4の空間音響にミックス・マスタリングします。\n料金は曲数とソースの状態に応じて、SOUND360担当マネージャーが見積書をすぐにお送りします。10曲・50曲・100曲と曲数が多いほど割引幅が大きくなり、カタログ単位の大量作業も歓迎します。SOUND360MUSICで流通まで一緒に行う場合は制作を支援する条件があります。\n修正は24時間以内に対応し、Audiomoversでソウルのスタジオとリアルタイムにつないで海外からでも聴きながら直せます。曲数・ソース（ステム／マルチ／ステレオのみ）・ジャンル・流通のご予定をお知らせいただければ、見積り依頼をお受けします。"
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
      kw: ["동의서", "초상권", "개인정보", "consent", "release form", "同意書", "肖像権"],
      a: {
        ko: "활용동의서는 매번 받지 않습니다. 오늘 연주한 영상·음원을 오디오가이 SNS 등에 소개해도 되는지 묻는 선택 서류로, 녹음이 끝난 뒤나 예약 확인 끝에 가볍게 한 번 여쭙고 원하지 않으시면 다시 권하지 않습니다.\n음원 발매와 관련해서는 아티스트 릴리즈 안내를 함께 드리며, 둘 다 선택이라 예약과 금액에는 영향이 없습니다.\n대관은 결제 전에 개인정보 수집·이용 동의를 받고, 사업자등록증·신분증 사본은 대화창이 아니라 예약 뒤 담당자가 보내는 메일로 받습니다.",
        en: "We do not collect a consent form every time. It is an optional form asking whether we may introduce today's video or audio on AUDIOGUY's social channels; we mention it once after the session or at the end of booking and never push if you decline.\nFor releases we also explain the artist release options — both are optional and neither affects the booking or the price.\nFor hall rental we take consent for the collection and use of personal information before payment, and business registration or ID copies are collected by email after booking, not in the chat.",
        ja: "映像利用の同意書は毎回お願いするものではありません。本日の映像・音源をオーディオガイのSNSなどで紹介してよいかを伺う任意の書類で、録音後またはご予約確認の最後に一度だけご案内し、ご希望がなければ重ねてお願いしません。\nリリースについてはアーティストリリースのご案内も合わせてお伝えします。いずれも任意で、ご予約や料金には影響しません。\nホール利用ではお支払い前に個人情報の収集・利用の同意をいただき、事業者登録証・身分証の写しはチャットではなく、ご予約後に担当者がお送りするメールで受け取ります。"
      }
    },
    {
      id: 'discount',
      kw: ['할인', '조정', '깎', 'discount', 'negotiable', '割引', '調整'],
      a: {
        ko: '할인과 금액 조정, 협력사·기관 단가는 담당자가 작업 범위를 확인한 뒤 안내드립니다. 제가 임의로 약속드리지 않습니다.\n원하시는 조건과 사정을 말씀해 주시면 담당자에게 그대로 전달하겠습니다. 전화 02-734-3348, 메일 audioguy@audioguyrecords.com 입니다.',
        en: 'Discounts, price adjustments and partner or institutional rates are confirmed by the manager after reviewing the scope — I do not commit to those myself.\nTell me what you have in mind and I will pass it on: T +82 2 734 3348, audioguy@audioguyrecords.com.',
        ja: '割引・金額調整・協力社や機関の料金は、担当者が作業範囲を確認したうえでご案内します。私からはお約束できません。\nご希望の条件をお知らせいただければ、そのまま担当者へお伝えします。T +82 2 734 3348、audioguy@audioguyrecords.com です。'
      }
    },
    {
      id: 'price',
      kw: ["가격", "요금", "얼마", "비용", "단가", "price", "cost", "rate", "how much", "料金", "いくら", "価格"],
      a: {
        ko: "대표 단가입니다. 평일·주말 구분 없이 같은 요금이고 별도 할증은 없습니다.\n· 콩쿨·입시 영상 1시간 270,000원(부가세 포함, 3곡까지), 추가 1시간 250,000원·30분 130,000원\n· 음반 녹음 1세션(3시간) 솔로·듀오 450,000원 / 트리오 이상 앙상블 500,000원 / 합창 600,000원(부가세 별도)\n· 공연 대관 3시간 600,000원부터, 1일 1,200,000원(부가세 별도)\n· 공연 실황(출장) 오케스트라·합창 3,300,000원 / 독주회·실내악 2,000,000원(부가세 별도)\n· 후반 작업 곡당 250,000~350,000원, 피아노 지정 조율 200,000원\n용도와 편성을 알려 주시면 해당 항목만 골라 정확히 계산해 드립니다.",
        en: "Main rates — the same on weekdays and weekends, with no separate surcharge:\n· Audition/competition video: 270,000 for the first hour (VAT included, up to three pieces), 250,000 per extra hour, 130,000 per 30 minutes\n· Album recording per session (3 hours): solo/duet 450,000, trio or larger ensemble 500,000, choir 600,000 (VAT excluded)\n· Hall rental from 600,000 for 3 hours, 1,200,000 for a day (VAT excluded)\n· Live recording on location: orchestra/choir 3,300,000, recital/chamber 2,000,000 (VAT excluded)\n· Post-production 250,000–350,000 per piece, dedicated piano tuning 200,000\nTell me the purpose and ensemble and I will price only the items you need.",
        ja: "主な料金です。平日・週末とも同じ料金で、別途の割増はありません。\n・コンクール・入試映像 最初の1時間270,000ウォン（VAT込、3曲まで）、延長1時間250,000ウォン・30分130,000ウォン\n・アルバム録音 1セッション（3時間）ソロ・デュオ450,000ウォン／トリオ以上のアンサンブル500,000ウォン／合唱600,000ウォン（VAT別）\n・ホール利用 3時間600,000ウォンから、1日1,200,000ウォン（VAT別）\n・公演収録（出張）オーケストラ・合唱3,300,000ウォン／独奏会・室内楽2,000,000ウォン（VAT別）\n・後処理 1曲250,000〜350,000ウォン、ピアノ指定調律200,000ウォン\n用途と編成をお知らせいただければ、必要な項目だけを正確に計算します。"
      }
    },
    {
      id: 'contact',
      kw: ["상담원", "사람", "담당자", "연락처", "전화", "이메일", "문의", "contact", "phone", "email", "human", "担当者", "連絡先", "電話", "メール", "매니저", "manager", "マネージャー"],
      a: {
        ko: "예약·견적은 스튜디오 매니저가 확인해 영업일 기준 1일 이내에 1차 회신드립니다. 바로 답이 어려우면 ‘확인 후 회신드리겠습니다’를 먼저 보내드립니다.\nAI 상담과 예약 접수는 24시간 열려 있으니 편한 시간에 남겨 주세요. 밤에 남기신 문의는 다음 영업시간에 매니저가 확인합니다.\nT 02-734-3348 · audioguy@audioguyrecords.com\n스튜디오 페이지 아래 예약·견적 문의에 일정과 용도를 적어 주셔도 됩니다.",
        en: "The studio manager reviews bookings and quotes and replies within one business day. If an answer needs time we send “we will check and come back to you” first.\nThe AI concierge and booking intake are open 24 hours — write whenever suits you, and a message left overnight is picked up at the next working hours.\nT +82 2 734 3348 · audioguy@audioguyrecords.com\nYou can also use the booking form at the bottom of the studio page.",
        ja: "ご予約・お見積りはスタジオマネージャーが確認し、1営業日以内に一次返信いたします。すぐにお答えできない場合も、確認のうえ折り返す旨を先にお送りします。\nAIコンシェルジュとご予約の受付は24時間開いています。夜間にお寄せいただいたご質問は、次の営業時間にマネージャーが確認します。\nT +82 2 734 3348 · audioguy@audioguyrecords.com\nスタジオページ下部の予約・見積フォームもご利用いただけます。"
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
        ko: '희망 시간대를 알려 주세요. 오전(10–13시), 오후(14–17시), 저녁(18–21시) 중에서 고르시거나 ‘오후 3시’처럼 적어 주세요. 운영은 매일 10:00~22:00이고, 심야·조조는 협의로 진행합니다.',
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

  /* 빠른 질문 — 백엔드 /chat 의 quickReplies 와 같은 4개(확정본 v2.0.0) */
  var QUICK = {
    ko: ['콩쿨 녹음 1시간 얼마예요?', '다음 주 콩쿨 촬영 가능한 시간', '스튜디오 음반 녹음 견적', '돌비 애트모스 제작'],
    en: ['Competition recording rates', 'Next week competition slots', 'Studio album recording quote', 'Dolby Atmos production'],
    ja: ['コンクール録音の料金', '来週のコンクール収録の空き', 'スタジオ録音の見積り', 'Dolby Atmos制作']
  };

  /* ----------------------------------------------------------
     4. Helpers
     ---------------------------------------------------------- */
  var lang = 'ko';
  var opts = {};
  var state = { step: null, purpose: null, date: null, time: null };
  var dom = {};
  var introEl = null;
  var lastQ = '';
  var cardState = { shown: false, el: null, refs: null, ctx: null, sending: false, done: false, receiptId: '' };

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
    /* 추천 질문이 바뀌면 가로 스크롤을 처음으로 되돌린다 */
    try { dom.chipBox.scrollLeft = 0; } catch (e) {}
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
     5b. Inline contact card (2026-12-30)
     ---------------------------------------------------------- */
  var CARD_KEY = 'agstudio_contact_card_v1';
  var CARD_DISMISS_KEY = 'agstudio_contact_card_dismissed_v1';

  function cardSubmitted() {
    try { return !!localStorage.getItem(CARD_KEY); } catch (e) { return false; }
  }
  function cardDismissed() {
    try { return sessionStorage.getItem(CARD_DISMISS_KEY) === '1'; } catch (e) { return false; }
  }
  function markCardSubmitted(info) {
    try {
      localStorage.setItem(CARD_KEY, JSON.stringify({
        v: 1, submitted: true, ts: Date.now(),
        receiptId: (info && info.receiptId) || ''
      }));
    } catch (e) {}
  }
  function normContact(s) {
    var v = String(s || '').trim();
    if (!v) return { ok: false, kind: '' };
    if (v.indexOf('@') !== -1) {
      return { ok: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), kind: 'email' };
    }
    var digits = v.replace(/[^\d]/g, '');
    return { ok: digits.length >= 8 && digits.length <= 15 && /^[+\d][\d\s\-().]*$/.test(v), kind: 'phone' };
  }

  function renderCardDone(card, r) {
    var t = CARD[lang] || CARD.ko;
    cardState.done = true;
    cardState.receiptId = (r && r.receiptId) || '';
    card.innerHTML = '';
    card.classList.add('is-done');
    var wrap = el('div', 'sc-card-done');
    wrap.appendChild(el('span', 'sc-card-check', '✓'));
    var box = el('div');
    box.appendChild(el('b', 'sc-card-done-t', t.done));
    if (cardState.receiptId) box.appendChild(el('small', 'sc-card-receipt', t.receipt + ' ' + cardState.receiptId));
    wrap.appendChild(box);
    card.appendChild(wrap);
    cardState.refs = null;
    scrollLog();
  }

  function syncCardLang() {
    if (!cardState.el) return;
    var t = CARD[lang] || CARD.ko;
    if (cardState.done) {
      var dt = cardState.el.querySelector('.sc-card-done-t');
      if (dt) dt.textContent = t.done;
      var rc = cardState.el.querySelector('.sc-card-receipt');
      if (rc) rc.textContent = t.receipt + ' ' + cardState.receiptId;
      return;
    }
    var r = cardState.refs;
    if (!r) return;
    r.title.textContent = t.title;
    r.lead.textContent = t.lead;
    r.nameIn.placeholder = t.namePh; r.nameIn.setAttribute('aria-label', t.namePh);
    r.contactIn.placeholder = t.contactPh; r.contactIn.setAttribute('aria-label', t.contactPh);
    r.noteIn.placeholder = t.notePh; r.noteIn.setAttribute('aria-label', t.notePh);
    if (!cardState.sending) r.btn.textContent = t.submit;
    r.x.setAttribute('aria-label', t.close);
    r.priv.textContent = t.priv;
    r.msg.textContent = '';
  }

  function buildContactCard() {
    var t = CARD[lang] || CARD.ko;
    var card = el('div', 'sc-card');
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', t.title);

    var head = el('div', 'sc-card-head');
    var title = el('b', 'sc-card-title', t.title);
    head.appendChild(title);
    var x = el('button', 'sc-card-x', '×');
    x.type = 'button';
    x.setAttribute('aria-label', t.close);
    x.addEventListener('click', function () {
      try { sessionStorage.setItem(CARD_DISMISS_KEY, '1'); } catch (e) {}
      if (card.parentNode) card.parentNode.removeChild(card);
      cardState.el = null; cardState.refs = null;
    });
    head.appendChild(x);
    card.appendChild(head);

    var lead = el('p', 'sc-card-lead', t.lead);
    card.appendChild(lead);

    var form = el('form', 'sc-card-form');
    form.noValidate = true;

    var nameIn = el('input', 'sc-card-in');
    nameIn.type = 'text'; nameIn.name = 'name'; nameIn.maxLength = 40;
    nameIn.autocomplete = 'name'; nameIn.placeholder = t.namePh;
    nameIn.setAttribute('aria-label', t.namePh);

    var contactIn = el('input', 'sc-card-in');
    contactIn.type = 'text'; contactIn.name = 'contact'; contactIn.maxLength = 120;
    contactIn.setAttribute('inputmode', 'email'); contactIn.autocomplete = 'on';
    contactIn.placeholder = t.contactPh;
    contactIn.setAttribute('aria-label', t.contactPh);

    var noteIn = el('input', 'sc-card-in');
    noteIn.type = 'text'; noteIn.name = 'note'; noteIn.maxLength = 200;
    noteIn.placeholder = t.notePh;
    noteIn.setAttribute('aria-label', t.notePh);

    var btn = el('button', 'sc-card-btn', t.submit);
    btn.type = 'submit';
    var msg = el('p', 'sc-card-msg');
    msg.setAttribute('role', 'alert');
    var priv = el('p', 'sc-card-priv', t.priv);

    form.appendChild(nameIn); form.appendChild(contactIn); form.appendChild(noteIn);
    form.appendChild(btn); form.appendChild(msg); form.appendChild(priv);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var tl = CARD[lang] || CARD.ko;
      var name = nameIn.value.replace(/\s+/g, ' ').trim();
      var contact = contactIn.value.trim();
      var note = noteIn.value.replace(/\s+/g, ' ').trim();
      var nc = normContact(contact);
      msg.textContent = '';
      if (!name) { msg.textContent = tl.needName; try { nameIn.focus(); } catch (e) {} return; }
      if (!contact) { msg.textContent = tl.needContact; try { contactIn.focus(); } catch (e) {} return; }
      if (!nc.ok) { msg.textContent = tl.badContact; try { contactIn.focus(); } catch (e) {} return; }
      if (cardState.sending) return;
      cardState.sending = true;
      btn.disabled = true;
      btn.textContent = tl.sending;
      var ctx = cardState.ctx || {};
      var payload = {
        name: name, contact: contact, note: note, locale: lang,
        page: (typeof location !== 'undefined' ? location.pathname : ''),
        question: ctx.q || '', answer: ctx.a || ''
      };
      var call = (global.StudioBot && typeof global.StudioBot.contactCard === 'function')
        ? global.StudioBot.contactCard(payload)
        : Promise.reject(new Error('no_contact_card_client'));
      call.then(function (r) {
        cardState.sending = false;
        if (r && r.ok) {
          markCardSubmitted(r);
          renderCardDone(card, r);
          return;
        }
        var t2 = CARD[lang] || CARD.ko;
        btn.disabled = false;
        btn.textContent = t2.submit;
        msg.textContent = (r && r.error === 'rate_limited') ? t2.rate : t2.fail;
      }).catch(function () {
        cardState.sending = false;
        var t2 = CARD[lang] || CARD.ko;
        btn.disabled = false;
        btn.textContent = t2.submit;
        msg.textContent = t2.fail;
      });
    });

    card.appendChild(form);

    cardState.refs = { title: title, lead: lead, nameIn: nameIn, contactIn: contactIn, noteIn: noteIn,
      btn: btn, msg: msg, priv: priv, x: x };
    return card;
  }

  function showContactCard(ctx) {
    if (cardState.shown) return;
    if (cardSubmitted() || cardDismissed()) { cardState.shown = true; return; }
    cardState.shown = true;
    cardState.ctx = ctx || {};
    cardState.el = buildContactCard();
    if (dom.log) { dom.log.appendChild(cardState.el); scrollLog(); }
  }

  /* 실질 답변 판별: 요금·일정·견적·예약 관련이면 카드를 띄운다 (인사·위치·주차 등에는 띄우지 않음) */
  var CARD_TOOLS = ['quote', 'quote_studio', 'quote_hall', 'check_availability', 'request_live_quote', 'request_atmos_quote', 'handoff'];
  function substantiveBackend(d) {
    if (!d) return false;
    var tools = d.tools || [];
    for (var i = 0; i < tools.length; i++) { if (CARD_TOOLS.indexOf(tools[i]) !== -1) return true; }
    if (d.usedAvailability || d.handoff || d.liveQuote || d.atmosQuote) return true;
    var r = String(d.reply || '');
    if (/₩|\d[\d,.]*\s*(원|만\s*원|won|KRW|ウォン|万円)/i.test(r)) return true;
    if (/(부가세|VAT|예약금|견적|요금|가능한\s*시간|빈\s*시간|available|availability|quote|deposit|予約金|見積|料金|空き)/i.test(r)) return true;
    return false;
  }
  var CARD_INTENTS = ['audition', 'album', 'hall', 'live', 'atmos', 'price', 'surcharge', 'takes', 'payment', 'release', 'discount', 'procedure'];
  function localCardAfter(hits) {
    if (!hits || !hits.length) return;
    for (var i = 0; i < hits.length; i++) {
      if (CARD_INTENTS.indexOf(hits[i].id) !== -1) {
        showContactCard({ q: lastQ, a: hits[i].a[lang] || hits[i].a.ko || '' });
        return;
      }
    }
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
      ko: '말씀하신 내용은 제가 바로 확정해 드리기 어렵습니다. 위치·주차·요금·조율·실황·애트모스 중에서 물어봐 주시거나, 담당자에게 확인해 주세요.\nAI 상담은 24시간 열려 있고, 남기신 내용은 다음 영업시간에 매니저가 확인합니다.\nT 02-734-3348 · audioguy@audioguyrecords.com',
      en: 'I cannot confirm that one directly. Try asking about location, parking, rates, tuning, live recording or Dolby Atmos — or reach the manager.\nThe concierge is open 24 hours; anything left overnight is picked up by the manager at the next working hours.\nT +82 2 734 3348 · audioguy@audioguyrecords.com',
      ja: 'その内容は私では確定できかねます。場所・駐車場・料金・調律・ライブ録音・Dolby Atmosについてお尋ねいただくか、担当者までご連絡ください。\nAI相談は24時間開いており、夜間にいただいた内容は次の営業時間にマネージャーが確認します。\nT +82 2 734 3348 · audioguy@audioguyrecords.com'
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
        showContactCard({ q: lastQ, a: fmtDate(d) + ' ' + UI[lang].slotHead });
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
    lastQ = text;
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
    if (hits.length) { answerIntents(hits); localCardAfter(hits); return; }
    fallback();
    showContactCard({ q: text, a: '' });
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
      if (substantiveBackend(d)) showContactCard({ q: text, a: d.reply });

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
    syncCardLang();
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
    [['TEL', '02-734-3348'], ['EMAIL', 'audioguy@audioguyrecords.com'], ['SEOUL', '종로구 효자로 23, 국제항운 B1']].forEach(function (row) {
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
    cardState = { shown: false, el: null, refs: null, ctx: null, sending: false, done: false, receiptId: '' };
    lastQ = '';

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
        cardState = { shown: false, el: null, refs: null, ctx: null, sending: false, done: false, receiptId: '' };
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
