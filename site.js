'use strict';
const $=s=>document.querySelector(s);
const locales=/*BEGIN*/{
  "en": {
    "code": "en",
    "appStore": "Download on the App Store",
    "badge": "EN",
    "title": "Red’s Dream Atlas",
    "gallery": "Gallery",
    "support": "Tech Support",
    "privacy": "Privacy",
    "policy": "Privacy policy",
    "language": "Language",
    "prev": "Previous artwork",
    "next": "Next artwork",
    "close": "Close",
    "tag": "An interactive gallery for iPhone",
    "lead": "A whale hangs in the hush between two notes. Follow Red through a museum of dreams.",
    "explore": "Explore the gallery",
    "listen": "Play prelude",
    "pause": "Pause prelude",
    "counts": "7 rooms · 64 works",
    "inside": "Look behind the object",
    "contact": "Email support",
    "inquiry": "Privacy enquiries",
    "warning": "Please never send passwords, payment details or verification codes.",
    "about": "Turn a miniature world, find a foothold and wait for Red to reach the mechanism. Each work has its own puzzle. Awaken it to reveal a gold seal, a gallery label and a replay of your visit.",
    "qa": [
      [
        "How do I guide Red?",
        "Swipe sideways to turn the view. Tap the ground to walk or an object to approach it. Once Red is in place, tap the gold ring or drag along its marks and release. Hold an empty area and slide to aim precisely. Pinch to zoom and double-tap for full screen."
      ],
      [
        "What does the gallery pass include?",
        "The first two rooms are free. One non-consumable purchase adds 44 works in rooms III–VII. Awaken every work in a room to open the next. You can buy a pass before completing a room."
      ],
      [
        "How do I restore a purchase?",
        "Connect to the internet with the Apple Account you used to pay. Open Floor plan, locate the Lake Kiosk, tap the building and select Restore purchases. Restoring brings back admission, not local puzzle progress. For billing or refunds, visit reportaproblem.apple.com."
      ],
      [
        "Why is the gallery quiet?",
        "Check the speaker button, iPhone Silent Mode, media volume and the selected audio output. The music comes in short phrases, with silence between them."
      ],
      [
        "What if the app stops responding?",
        "Close and reopen the app. Please avoid deleting it, as progress is local. When reporting an issue include the work number, iPhone model, iOS version and the last gesture you tried."
      ]
    ],
    "text": [
      [
        "Your visit",
        "Dodowave Studio does not collect personal data through Red’s Dream Atlas. There is no gallery account, advertising, tracking or third-party analytics. No access to your microphone, photos, contacts or location is required."
      ],
      [
        "On your iPhone",
        "The app stores preferences, progress, seals and actions for replay in its local storage. Replays use interaction data, not video or sound recordings. We receive none of it. Deleting the app removes these local records. Device backups are managed separately by Apple."
      ],
      [
        "Payments",
        "Apple processes purchases. StoreKit supplies signed transaction information to the app to check admission, restoration and refunds. We do not receive your payment card details or send purchase records to a studio server."
      ],
      [
        "Website and support",
        "GitHub Pages hosts this site and may log IP addresses for security. This site adds no tracking cookies or analytics. Your browser stores your language choice. If you email us, we use your address and message only to help with your request. We keep correspondence only as long as needed to resolve it or comply with the law. You can request access or deletion by email."
      ]
    ],
    "works": [
      "The Inverted Sea",
      "The Silent Belfry",
      "A Choir of Hooks",
      "A Face for Two",
      "Rain Lost in the Wind"
    ]
  },
  "zh-Hans": {
    "code": "zh-Hans",
    "appStore": "在 App Store 下载",
    "badge": "简",
    "title": "红的梦隙",
    "gallery": "馆藏",
    "support": "技术支持",
    "privacy": "隐私",
    "policy": "隐私政策",
    "language": "选择语言",
    "prev": "上一件作品",
    "next": "下一件作品",
    "close": "关闭",
    "tag": "iPhone 上的交互艺术馆",
    "lead": "鲸悬在半空，腹下垂着四枚铜钩。红闭上眼睛，等海唱出第一声。",
    "explore": "走进展厅",
    "listen": "听一段序曲",
    "pause": "暂停序曲",
    "counts": "七座展厅 · 六十四件作品",
    "inside": "绕到梦的背面",
    "contact": "技术支持邮箱",
    "inquiry": "隐私联系邮箱",
    "warning": "请勿在邮件中提供密码、支付信息或验证码。",
    "about": "轻轻转动画面，替红找一处落脚的地方。等她站稳，再拉动手边的机关。每件作品都藏着一道谜。唤醒它，收下一枚金印，读一读展签，也可以回看自己走过的路。",
    "qa": [
      [
        "怎样带红走近机关？",
        "左右滑动环绕作品。点空地让红走过去，点物件让她靠近。等金环亮起，轻点或沿刻线拖动再松手。细小的物件可以按住空白处慢慢瞄准。双指缩放，双击切换全屏。"
      ],
      [
        "常设展票包括哪些作品？",
        "前两厅免费。常设展票一次买断，增加第三至第七厅的 44 件作品。每厅可以自由选画，唤醒整厅后开放下一厅。购票无需先通关。"
      ],
      [
        "怎样恢复购买？",
        "请联网并使用当初付款的 Apple 账户。在「平面图」定位「湖心票亭」，点建筑进入，选择「恢复购买」。恢复的是参观资格，本机探索进度不会随门票恢复。如需查询账单或申请退款，请访问 reportaproblem.apple.com。"
      ],
      [
        "为什么有时听不到声音？",
        "请检查作品右上角的声音按钮、iPhone 静音模式、媒体音量和声音输出设备。馆里的乐句在入画或解谜有进展时响起，乐句之间会留白。"
      ],
      [
        "画面卡住怎么办？",
        "先退出再重新打开应用。进度保存在本机，请勿轻易删除应用。反馈问题时，请附作品编号、iPhone 型号、iOS 版本和遇到问题前的最后一个动作。"
      ]
    ],
    "text": [
      [
        "在馆内",
        "Dodowave Studio 不通过《红的梦隙》收集个人数据。应用无需注册，不含广告、跟踪或第三方分析，不要求访问麦克风、照片、通讯录或位置。"
      ],
      [
        "留在设备上的记录",
        "偏好、探索进度、金印和回看所需的操作记录保存在本机。回看依靠操作数据重现过程，不会录音或录屏。工作室不会收到这些记录。删除应用会移除本机记录，设备备份由 Apple 另行管理。"
      ],
      [
        "购票与恢复",
        "Apple 处理付款。应用通过 StoreKit 核验签名交易信息，判断入场、恢复购买和退款状态。工作室不会收到银行卡资料，也不会把交易记录传到自己的服务器。"
      ],
      [
        "官网与技术支持",
        "本站由 GitHub Pages 托管，GitHub 可能为安全目的记录 IP 地址。本站不设置跟踪 Cookie，也不使用流量分析。你选择的语言保存在浏览器中。如果你发来邮件，我们只用邮箱地址和来信内容处理咨询，仅在处理请求或履行法定义务所需的期限内保留。你可以来信要求查阅或删除。"
      ]
    ],
    "works": [
      "倒悬之海",
      "无声钟树",
      "挂钩上的合唱",
      "两个人的脸",
      "不落地的雨"
    ]
  },
  "zh-Hant": {
    "code": "zh-Hant",
    "appStore": "從 App Store 下載",
    "badge": "繁",
    "title": "紅的夢隙",
    "gallery": "館藏",
    "support": "技術支援",
    "privacy": "隱私",
    "policy": "隱私權政策",
    "language": "選擇語言",
    "prev": "上一件作品",
    "next": "下一件作品",
    "close": "關閉",
    "tag": "iPhone 上的互動美術館",
    "lead": "鯨懸在半空，腹下垂著四枚銅鉤。紅閉上眼睛，等海唱出第一聲。",
    "explore": "走進展廳",
    "listen": "聽一段序曲",
    "pause": "暫停序曲",
    "counts": "七座展廳 · 六十四件作品",
    "inside": "繞到夢的背面",
    "contact": "技術支援信箱",
    "inquiry": "隱私權聯絡信箱",
    "warning": "請勿在郵件中提供密碼、付款資料或驗證碼。",
    "about": "轉動畫面，替紅找個落腳處。等她站穩，再拉動身旁的機關。每件作品都有一個謎。喚醒作品後，收下金印、讀一讀展籤，也可以回看自己走過的路。",
    "qa": [
      [
        "怎麼帶紅靠近機關？",
        "左右滑動環繞作品。點地面讓紅走過去，點物件讓她靠近。金環亮起後，輕點或沿刻度拖動再放手。按住空白處慢慢移動，可以瞄準小物件。雙指縮放，點兩下切換全螢幕。"
      ],
      [
        "常設展門票包含什麼？",
        "前兩廳免費。一次購票可增加第三至第七廳共 44 件作品。每廳可自行選畫，全部喚醒後開放下一廳。購票前不必先解謎。"
      ],
      [
        "如何回復購買項目？",
        "請連上網路，使用付款時的 Apple 帳號。從平面圖找到湖心票亭，點建築物進入，回復購買項目。門票可回復入場資格，裝置上的進度須另行保留。帳單或退款問題請前往 reportaproblem.apple.com。"
      ],
      [
        "為什麼有時很安靜？",
        "請確認畫面右上角的聲音按鈕、iPhone 靜音模式、媒體音量及音訊輸出裝置。入畫或有新進展時才會響起短短的樂句。"
      ],
      [
        "畫面沒有反應怎麼辦？",
        "請先關閉並重新開啟 App。進度存放於本機，請勿輕易刪除 App。回報時請附作品編號、iPhone 機型、iOS 版本及最後一個動作。"
      ]
    ],
    "text": [
      [
        "參觀期間",
        "Dodowave Studio 不透過《紅的夢隙》蒐集個人資料。無須註冊，沒有廣告、追蹤或第三方分析，也不要求取用麥克風、照片、聯絡人或位置。"
      ],
      [
        "裝置上的紀錄",
        "偏好、進度、金印和回看所需的操作都留在裝置上。回看使用操作資料，不會錄音或錄製螢幕。我們不會收到這些紀錄。刪除 App 會移除本機紀錄，裝置備份由 Apple 另行管理。"
      ],
      [
        "購票與回復",
        "Apple 處理付款。App 透過 StoreKit 驗證簽署的交易資訊，確認入場、回復購買或退款狀態。我們不會收到信用卡資料，也不會將交易紀錄上傳至工作室伺服器。"
      ],
      [
        "網站與支援",
        "GitHub Pages 代管本網站，GitHub 可能基於安全需要記錄 IP 位址。本站不設定追蹤 Cookie 或使用分析工具。語言偏好儲存在瀏覽器中。若來信詢問，我們僅使用電子郵件地址與來信內容處理需求，並於處理所需或法定期限內保留。你可來信要求查閱或刪除。"
      ]
    ],
    "works": [
      "倒懸之海",
      "無聲鐘樹",
      "掛鉤上的合唱",
      "兩個人的臉",
      "落不了地的雨"
    ]
  },
  "ja": {
    "code": "ja",
    "appStore": "App Store でダウンロード",
    "badge": "日",
    "title": "紅の夢あわい",
    "gallery": "作品",
    "support": "サポート",
    "privacy": "プライバシー",
    "policy": "プライバシーポリシー",
    "language": "言語を選ぶ",
    "prev": "前の作品",
    "next": "次の作品",
    "close": "閉じる",
    "tag": "iPhoneで訪れる小さな美術館",
    "lead": "宙に浮かぶ鯨。おなかの下に、四つの鉤。紅は目を閉じ、海の第一声を待っています。",
    "explore": "作品を見る",
    "listen": "前奏を聴く",
    "pause": "一時停止",
    "counts": "7つの展示室・64作品",
    "inside": "夢の裏側をのぞく",
    "contact": "お問い合わせ",
    "inquiry": "個人情報のご相談",
    "warning": "パスワード、決済情報、確認コードは送らないでください。",
    "about": "小さな世界を回して、紅の足場を探しましょう。紅がたどり着いたら、そっと仕掛けに触れてみてください。謎が解けると金の印と解説が現れ、歩んだ道を振り返ることができます。",
    "qa": [
      [
        "紅をどう動かしますか？",
        "左右にスワイプすると視点が回ります。地面をタップすると紅が歩き、物をタップすると近づきます。金の輪が光ったらタップするか、目盛りに沿って引き、指を離します。何もない所を長押しすると細かく狙えます。ピンチで拡大・縮小、ダブルタップで全画面に切り替わります。"
      ],
      [
        "常設展チケットで何が見られますか？",
        "第1室と第2室は無料です。チケットを一度購入すると第3室から第7室の44作品が加わります。各室の作品をすべて目覚めさせると次の扉が開きます。購入はいつでも可能です。"
      ],
      [
        "購入を復元するには？",
        "購入時のApple Accountでインターネットに接続し、館内図の「湖上の切符売り場」で建物をタップして「購入を復元」を選びます。端末内の進行状況は復元されません。請求と返金は reportaproblem.apple.com でご確認ください。"
      ],
      [
        "音が聞こえません",
        "画面のスピーカー、iPhoneの消音モード、メディアの音量と出力先をご確認ください。音楽は入室時や謎が動いた折に短く流れます。"
      ],
      [
        "画面が動かないときは？",
        "アプリを閉じ、開き直してください。削除すると端末内の記録が失われます。お問い合わせには作品番号、機種、iOSのバージョンと直前の操作をお書きください。"
      ]
    ],
    "text": [
      [
        "ご来館中の情報",
        "Dodowave Studioは本アプリを通して個人データを収集しません。会員登録、広告、追跡、第三者の解析はありません。マイク、写真、連絡先、位置情報へのアクセスも求めません。"
      ],
      [
        "端末に残るもの",
        "設定、進行状況、金の印、再生用の操作記録は端末に保存されます。録音や画面収録は行わず、記録は当スタジオに送信されません。アプリを削除すると端末内の記録も削除されます。端末のバックアップはAppleが管理します。"
      ],
      [
        "お支払い",
        "決済はAppleが行います。アプリはStoreKitの署名済み取引情報で入場資格、復元と返金を確認します。カード情報を受け取ったり、取引記録を当社のサーバーに送信したりしません。"
      ],
      [
        "ウェブサイトとお問い合わせ",
        "このサイトはGitHub Pagesで公開しています。GitHubは安全のためIPアドレスを記録する場合があります。追跡Cookieや解析ツールは使用しません。選択した言語はブラウザに保存します。メールアドレスと本文は回答のためだけに使用し、対応または法令上必要な期間だけ保管します。開示・削除のご依頼はメールで承ります。"
      ]
    ],
    "works": [
      "さかさの海",
      "鳴らない鐘の木",
      "鉤たちの合唱",
      "ふたりでひとつの顔",
      "地を知らない雨"
    ]
  },
  "ko": {
    "code": "ko",
    "appStore": "App Store에서 다운로드",
    "badge": "한",
    "title": "홍의 꿈결",
    "gallery": "작품",
    "support": "기술 지원",
    "privacy": "개인정보",
    "policy": "개인정보 처리방침",
    "language": "언어 선택",
    "prev": "이전 작품",
    "next": "다음 작품",
    "close": "닫기",
    "tag": "iPhone 속 작은 미술관",
    "lead": "공중에 뜬 고래의 배 아래에 갈고리 네 개가 달려 있어요. 홍은 눈을 감고 바다의 첫 음을 기다립니다.",
    "explore": "전시 둘러보기",
    "listen": "서곡 듣기",
    "pause": "잠시 멈춤",
    "counts": "전시실 7곳 · 작품 64점",
    "inside": "꿈의 뒷면을 돌아보세요",
    "contact": "기술 지원",
    "inquiry": "개인정보 문의",
    "warning": "암호, 결제 정보, 인증 코드를 보내지 마세요.",
    "about": "작은 세상을 돌려 홍이 디딜 곳을 찾아주세요. 홍이 다가오면 장치를 움직여 보세요. 작품마다 숨은 수수께끼를 풀면 금빛 인장과 해설이 나타나고, 걸어온 길을 다시 볼 수 있어요.",
    "qa": [
      [
        "홍은 어떻게 움직이나요?",
        "좌우로 쓸어 시점을 바꿔요. 바닥을 탭하면 홍이 걷고 물건을 탭하면 가까이 다가가요. 금빛 고리가 빛나면 탭하거나 눈금을 따라 끌고 놓으세요. 빈 곳을 길게 눌러 정밀하게 겨냥할 수 있어요. 두 손가락으로 확대하거나 축소하고 두 번 탭해 전체 화면을 전환해요."
      ],
      [
        "상설전 입장권으로 어디까지 볼 수 있나요?",
        "첫 두 전시실은 무료예요. 한 번 결제하면 제3관부터 제7관까지 44점이 추가돼요. 한 전시실의 모든 작품을 깨우면 다음 전시실이 열려요. 입장권은 미리 살 수 있어요."
      ],
      [
        "구입 항목을 복원하려면요?",
        "구입한 Apple 계정으로 인터넷에 연결하세요. 안내도의 호수 매표소 건물을 눌러 ‘구입 항목 복원’을 선택하세요. 입장권만 복원되며 기기에 저장한 진행 기록은 포함되지 않아요. 결제 및 환불은 reportaproblem.apple.com 에서 확인하세요."
      ],
      [
        "소리가 들리지 않아요",
        "화면의 스피커 버튼과 iPhone 무음 모드, 미디어 음량, 출력 기기를 확인해 주세요. 음악은 입장하거나 단서를 찾을 때 짧게 흘러나와요."
      ],
      [
        "화면이 멈췄어요",
        "앱을 닫았다가 다시 열어 주세요. 삭제하면 기기의 기록이 사라져요. 문의할 때 작품 번호와 iPhone 모델, iOS 버전, 마지막 동작을 알려 주세요."
      ]
    ],
    "text": [
      [
        "앱 이용 시",
        "Dodowave Studio는 앱에서 개인 데이터를 수집하지 않습니다. 회원 가입, 광고, 추적 및 타사 분석이 없으며 마이크, 사진, 연락처, 위치에 접근하지 않습니다."
      ],
      [
        "기기 내 기록",
        "설정, 진행 상황, 인장과 다시 보기에 필요한 동작은 기기에 저장합니다. 음성이나 화면을 녹화하지 않으며 스튜디오로 기록을 보내지 않습니다. 앱을 삭제하면 로컬 기록도 삭제됩니다. 기기 백업은 Apple에서 별도로 관리합니다."
      ],
      [
        "결제",
        "Apple이 결제를 처리합니다. 앱은 StoreKit의 서명된 거래 정보로 입장 권한과 복원, 환불을 확인합니다. 스튜디오는 카드 정보를 받지 않으며 거래 내역을 자체 서버에 전송하지 않습니다."
      ],
      [
        "웹사이트 및 문의",
        "GitHub Pages에서 사이트를 호스팅하며 GitHub는 보안을 위해 IP 주소를 기록할 수 있습니다. 추적 쿠키나 분석 도구를 쓰지 않습니다. 선택한 언어는 브라우저에 저장합니다. 문의 이메일과 내용은 답변에만 사용하고 처리 또는 법률상 필요한 기간만 보관합니다. 열람이나 삭제는 이메일로 요청하세요."
      ]
    ],
    "works": [
      "거꾸로 매달린 바다",
      "말없는 종나무",
      "갈고리 합창단",
      "둘이 만든 얼굴",
      "땅에 닿지 않는 비"
    ]
  },
  "de": {
    "code": "de",
    "appStore": "Im App Store laden",
    "badge": "DE",
    "title": "Reds Traumatlas",
    "gallery": "Werke",
    "support": "Hilfe",
    "privacy": "Datenschutz",
    "policy": "Datenschutz",
    "language": "Sprache",
    "prev": "Vorheriges Werk",
    "next": "Nächstes Werk",
    "close": "Schließen",
    "tag": "Eine begehbare Galerie fürs iPhone",
    "lead": "Ein Wal schwebt über dem Wasser. Vier Haken hängen an seinem Bauch. Red lauscht, bis das Meer den ersten Ton findet.",
    "explore": "Werke ansehen",
    "listen": "Vorspiel hören",
    "pause": "Pause",
    "counts": "7 Säle · 64 Werke",
    "inside": "Was liegt dahinter?",
    "contact": "Kontakt",
    "inquiry": "Datenschutzanfragen",
    "warning": "Bitte sende keine Passwörter, Zahlungsdaten oder Bestätigungscodes.",
    "about": "Drehe die kleine Welt und finde einen Platz für Red. Wenn sie dort steht, bewege die Mechanik. Mit jedem gelösten Rätsel erscheinen ein goldenes Siegel und ein Werktext. Deinen Weg kannst du noch einmal ansehen.",
    "qa": [
      [
        "Wie bewege ich Red?",
        "Wische seitwärts, um das Werk zu drehen. Tippe auf den Boden oder einen Gegenstand, damit Red dorthin geht. Sobald der Ring leuchtet, tippe ihn an oder ziehe ihn entlang der Markierung und lass los. Halte eine freie Stelle gedrückt, um genau zu zielen. Zwei Finger zoomen, Doppeltippen schaltet das Vollbild um."
      ],
      [
        "Was umfasst die Eintrittskarte?",
        "Die ersten zwei Säle sind kostenlos. Mit einem einmaligen Kauf kommen 44 Werke in den Sälen III bis VII hinzu. Wecke alle Werke eines Saals, um den nächsten zu öffnen. Die Karte kannst du vorher kaufen."
      ],
      [
        "Wie stelle ich Käufe wieder her?",
        "Verbinde dich mit dem Internet und verwende den Apple Account des Kaufs. Tippe im Lageplan auf das Gebäude des Seekiosks und wähle „Käufe wiederherstellen“. Das stellt die Karte wieder her. Der Spielstand bleibt lokal. Abrechnungen und Erstattungen findest du auf reportaproblem.apple.com."
      ],
      [
        "Warum ist es still?",
        "Prüfe die Lautsprechertaste, den Stummmodus des iPhone, die Medienlautstärke und das Ausgabegerät. Musik erklingt nur kurz beim Betreten und bei Fortschritten."
      ],
      [
        "Die App reagiert nicht mehr",
        "Schließe und öffne die App erneut. Beim Löschen gehen lokale Daten verloren. Nenne uns Werknummer, iPhone-Modell, iOS-Version und deinen letzten Schritt."
      ]
    ],
    "text": [
      [
        "Beim Besuch",
        "Dodowave Studio erhebt über die App keine personenbezogenen Daten. Es gibt kein Benutzerkonto, keine Werbung, kein Tracking und keine Analyse durch Dritte. Wir greifen weder auf Mikrofon und Fotos noch auf Kontakte und Standort zu."
      ],
      [
        "Auf dem Gerät",
        "Einstellungen, Fortschritt, Siegel und Eingaben für die Wiederholung bleiben lokal. Die App zeichnet weder Bildschirm noch Ton auf. Wir erhalten keine dieser Daten. Beim Löschen der App werden lokale Daten entfernt. Apple verwaltet Gerätesicherungen separat."
      ],
      [
        "Zahlung",
        "Apple wickelt die Zahlung ab. Die App prüft Eintritt, Wiederherstellung und Erstattungen anhand signierter StoreKit-Transaktionen. Wir erhalten keine Kartendaten und senden keine Transaktionen an eigene Server."
      ],
      [
        "Website und Kontakt",
        "GitHub Pages hostet diese Website. GitHub kann IP-Adressen zur Sicherheit protokollieren. Wir setzen keine Tracking-Cookies oder Analysetools ein. Die Sprachwahl bleibt im Browser. Deine E-Mail-Adresse und Nachricht verwenden wir nur für die Anfrage und bewahren sie nur so lange auf, wie dies für die Bearbeitung oder gesetzlich nötig ist. Auskunft und Löschung kannst du per E-Mail anfordern."
      ]
    ],
    "works": [
      "Das Meer steht Kopf",
      "Der stumme Glockenbaum",
      "Chor der Haken",
      "Ein Gesicht für zwei",
      "Regen in der Schwebe"
    ]
  },
  "fr": {
    "code": "fr",
    "appStore": "Télécharger dans l’App Store",
    "badge": "FR",
    "title": "L’Atlas de Red",
    "gallery": "Œuvres",
    "support": "Assistance",
    "privacy": "Confidentialité",
    "policy": "Politique de confidentialité",
    "language": "Langue",
    "prev": "Œuvre précédente",
    "next": "Œuvre suivante",
    "close": "Fermer",
    "tag": "Un musée interactif sur iPhone",
    "lead": "Une baleine en suspens, quatre crochets sous le ventre. Red ferme les yeux, à l’écoute de la première note de la mer.",
    "explore": "Voir les œuvres",
    "listen": "Prélude",
    "pause": "Pause",
    "counts": "7 salles · 64 œuvres",
    "inside": "De l’autre côté du rêve",
    "contact": "Assistance",
    "inquiry": "Questions de confidentialité",
    "warning": "N’envoyez jamais de mot de passe, de données bancaires ou de code de vérification.",
    "about": "Faites pivoter le décor et trouvez où poser les pieds. Quand Red arrive, actionnez le mécanisme. Chaque énigme résolue révèle un sceau d’or et un cartel. Vous pouvez alors revoir votre parcours.",
    "qa": [
      [
        "Comment guider Red ?",
        "Balayez de côté pour tourner. Touchez le sol pour marcher ou un objet pour vous en approcher. Quand l’anneau brille, touchez-le ou faites-le glisser le long des repères puis relâchez. Un appui long dans le vide affine la visée. Pincez pour zoomer et touchez deux fois pour passer en plein écran."
      ],
      [
        "Que comprend le billet ?",
        "Les deux premières salles sont gratuites. Un achat unique donne accès à 44 œuvres supplémentaires dans les salles III à VII. Éveillez toutes les œuvres d’une salle pour ouvrir la suivante. Vous pouvez acheter le billet à tout moment."
      ],
      [
        "Comment restaurer mon achat ?",
        "Connectez-vous à Internet avec le compte Apple utilisé pour l’achat. Sur le plan, touchez le bâtiment du Guichet du lac puis « Restaurer les achats ». Vous récupérez le billet. La progression reste sur l’appareil. Pour la facturation et les remboursements, consultez reportaproblem.apple.com."
      ],
      [
        "Pourquoi ce silence ?",
        "Vérifiez le haut-parleur à l’écran, le mode Silence de l’iPhone, le volume multimédia et la sortie audio. La musique ponctue l’entrée dans une œuvre et vos découvertes."
      ],
      [
        "L’app ne répond plus",
        "Fermez l’app puis rouvrez-la. Évitez de la supprimer car la progression est locale. Indiquez le numéro de l’œuvre, le modèle d’iPhone, la version d’iOS et le dernier geste effectué."
      ]
    ],
    "text": [
      [
        "Pendant la visite",
        "Dodowave Studio ne collecte aucune donnée personnelle dans l’app. Il n’y a ni compte à créer, ni publicité, ni suivi, ni analyse tierce. Aucun accès au micro, aux photos, aux contacts ou à la localisation n’est demandé."
      ],
      [
        "Sur votre iPhone",
        "Les réglages, la progression, les sceaux et les gestes nécessaires à la relecture restent sur l’appareil. L’app ne filme pas l’écran et n’enregistre pas le son. Nous ne recevons pas ces données. Supprimer l’app efface ses données locales. Apple gère les sauvegardes séparément."
      ],
      [
        "Paiement",
        "Apple traite les achats. L’app vérifie les transactions signées par StoreKit pour gérer l’accès, les restaurations et les remboursements. Nous ne recevons pas vos coordonnées bancaires et ne transférons aucune transaction sur nos serveurs."
      ],
      [
        "Site et assistance",
        "GitHub Pages héberge ce site. GitHub peut journaliser les adresses IP à des fins de sécurité. Nous n’utilisons ni témoins de suivi ni outils d’analyse. Le navigateur mémorise la langue choisie. Nous utilisons votre adresse et votre message uniquement pour traiter votre demande et les conservons le temps nécessaire ou légalement requis. Vous pouvez en demander l’accès ou la suppression par courriel."
      ]
    ],
    "works": [
      "La mer à l’envers",
      "L’arbre au bourdon muet",
      "Le chœur des crochets",
      "Un visage pour deux",
      "Pluie en suspens"
    ]
  },
  "es": {
    "code": "es",
    "appStore": "Descargar en el App Store",
    "badge": "ES",
    "title": "Los sueños de Red",
    "gallery": "Obras",
    "support": "Soporte técnico",
    "privacy": "Privacidad",
    "policy": "Política de privacidad",
    "language": "Idioma",
    "prev": "Obra anterior",
    "next": "Obra siguiente",
    "close": "Cerrar",
    "tag": "Un museo interactivo para iPhone",
    "lead": "Del vientre de una ballena suspendida cuelgan cuatro ganchos. Red cierra los ojos y espera la primera nota del mar.",
    "explore": "Ver las obras",
    "listen": "Oír preludio",
    "pause": "Pausa",
    "counts": "7 salas · 64 obras",
    "inside": "Al otro lado del sueño",
    "contact": "Soporte",
    "inquiry": "Consultas de privacidad",
    "warning": "No envíes contraseñas, datos bancarios ni códigos de verificación.",
    "about": "Gira la escena en miniatura y busca dónde pisar. Cuando Red llegue, mueve el mecanismo. Cada enigma resuelto revela un sello de oro y la cartela de la obra. También puedes volver a ver tus pasos.",
    "qa": [
      [
        "¿Cómo guío a Red?",
        "Desliza el dedo de lado para girar. Toca el suelo para caminar o un objeto para acercarte. Cuando brille el aro, tócalo o arrástralo siguiendo las marcas y suéltalo. Mantén pulsado un espacio vacío para apuntar mejor. Pellizca para ajustar el zoom y toca dos veces para alternar la pantalla completa."
      ],
      [
        "¿Qué incluye la entrada?",
        "Las dos primeras salas son gratuitas. Un único pago añade 44 obras de las salas III a VII. Despierta todas las obras de una sala para abrir la siguiente. Puedes comprar la entrada por adelantado."
      ],
      [
        "¿Cómo recupero mi entrada?",
        "Conéctate a internet con la cuenta de Apple que usaste para pagar. Abre el plano, toca el edificio de la Taquilla del lago y elige «Restaurar compras». Recuperarás la entrada. El progreso se guarda en el dispositivo. Para pagos o reembolsos visita reportaproblem.apple.com."
      ],
      [
        "¿Por qué no suena la música?",
        "Comprueba el altavoz en pantalla, el modo Silencio del iPhone, el volumen multimedia y la salida de audio. La música suena en breves pasajes al entrar y al avanzar."
      ],
      [
        "La app no responde",
        "Cierra la app y vuelve a abrirla. Evita eliminarla para conservar el progreso. Indícanos el número de la obra, el modelo de iPhone, la versión de iOS y tu último gesto."
      ]
    ],
    "text": [
      [
        "Durante la visita",
        "Dodowave Studio no recopila datos personales a través de la app. No hay registro, publicidad, seguimiento ni análisis de terceros. No se solicita acceso al micrófono, las fotos, los contactos o la ubicación."
      ],
      [
        "En tu iPhone",
        "Las preferencias, el progreso, los sellos y los gestos para la repetición se guardan en el dispositivo. La app no graba el sonido ni la pantalla. No recibimos estos datos. Al eliminar la app se borran los registros locales. Apple gestiona las copias de seguridad por separado."
      ],
      [
        "Pagos",
        "Apple procesa las compras. La app comprueba el acceso, las restauraciones y los reembolsos con transacciones firmadas de StoreKit. No recibimos datos de tu tarjeta ni enviamos las transacciones a nuestros servidores."
      ],
      [
        "Web y soporte",
        "GitHub Pages aloja el sitio. GitHub puede registrar direcciones IP por seguridad. No usamos cookies de seguimiento ni herramientas de análisis. El navegador recuerda tu idioma. Solo usamos tu correo y mensaje para responderte y los conservamos durante el tiempo necesario o exigido por ley. Puedes solicitar acceso o eliminación por correo electrónico."
      ]
    ],
    "works": [
      "El mar en vilo",
      "El árbol sin repique",
      "Coro de ganchos",
      "Una cara entre dos",
      "Lluvia en el aire"
    ]
  }
}/*END*/;
const ids=['002','001','058','047','021'];
const lang=$('#locale'),audio=$('audio'),listen=$('.listen'),modal=$('dialog');
const url=new URL(location.href);
const find=tag=>tag&&(/^zh/i.test(tag)?(/HK|Hant|TW|MO/i.test(tag)?'zh-Hant':'zh-Hans'):tag.split('-')[0].toLowerCase());
let saved;
const languageKey='reds-dream-atlas.lang';
try{saved=localStorage.getItem(languageKey)}catch{}
let code=[url.searchParams.get('lang'),saved,'en'].map(find).find(t=>Object.hasOwn(locales,t));
let t,slide=2;
const order=[2,0,1,3,4];
function show(i){
  slide=(i+ids.length)%ids.length;
  const id=ids[slide],pic=$('#painting'),name=t.works[slide];
  $('.stage').dataset.id=id;pic.src='assets/'+id+'.jpg';pic.alt=name;
  $('.mist').style.backgroundImage='url('+pic.src+')';
  $('.controls small').textContent=id;
  $('.controls span').textContent=name;
}
function paint(){
  t=locales[code];
  document.documentElement.lang=code; lang.value=code;
  document.title=t.title+' · Dodowave Studio';
  if(code!=='en'){
    const parts=({fr:['L’Atlas','de Red'],es:['Los sueños','de Red'],de:['Reds','Traumatlas']})[code];
    $('#title').replaceChildren(...(parts?[parts[0]+' ',document.createElement('br'),parts[1]]:[t.title]));
  }
  else $('#title').innerHTML='Red’s <br><em>Dream</em> Atlas';
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t[el.dataset.t]);
  for(const [s,v] of Object.entries({'#prev':t.prev,'#next':t.next,'dialog button':t.close,'#locale':t.language}))$(s).setAttribute('aria-label',v);
  $('#badge').textContent=t.badge;
  $('.brand').ariaLabel='Dodowave Studio';
  $('#support .contact').ariaLabel=t.contact+' · dodowave.team@gmail.com';
  $('#privacy .contact').ariaLabel=t.inquiry+' · dodowave.team@gmail.com';
  $('.links a:last-child').ariaLabel=t.title;
  document.querySelector('meta[name=description]').content=t.lead;
  for(const [key,selector] of [['qa','#faq'],['text','#policy']]){
    const root=$(selector);root.replaceChildren();
    for(const [question,answer] of t[key]){
      const faq=key==='qa',wrap=document.createElement(faq?'details':'div'),head=document.createElement(faq?'summary':'h3'),p=document.createElement('p');
      head.textContent=question;
      const [start,end]=answer.split('reportaproblem.apple.com');
      p.textContent=start;
      if(end!==undefined){
        const link=document.createElement('a');
        link.href='https://reportaproblem.apple.com/';link.textContent='reportaproblem.apple.com';
        p.append(link,end);
      }wrap.append(head,p);root.append(wrap);
      if(faq&&!wrap.previousElementSibling)wrap.open=true;
    }
  }
  $('.works').replaceChildren();
  for(const i of [1,0,3]){
    const btn=document.createElement('button'),id=ids[i],name=t.works[i];
    btn.innerHTML='<span class="frame"><img width="683" height="1486" loading="lazy" alt=""></span><span class="caption"><small></small><span></span><svg viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg></span>';
    btn.querySelector('img').src='assets/'+id+'.jpg';
    btn.querySelector('small').textContent=id;
    btn.querySelector('.caption span').textContent=name;
    btn.onclick=()=>{$('dialog img').src=btn.querySelector('img').src;$('dialog img').alt=name;$('dialog .caption').textContent=name;modal.showModal()};
    $('.works').append(btn);
  }
  show(slide);sound();
}
function sound(){
  listen.classList.toggle('playing',!audio.paused);
  $('.listen span').textContent=audio.paused?t.listen:t.pause;
}
audio.onplay=audio.onpause=audio.onended=sound;
listen.onclick=async()=>{if(audio.paused){try{await audio.play()}catch{location.href=audio.src}}else audio.pause()};
$('#prev').onclick=()=>show(order[(order.indexOf(slide)+order.length-1)%order.length]);
$('#next').onclick=()=>show(order[(order.indexOf(slide)+1)%order.length]);
modal.onclick=()=>modal.close();
lang.onchange=()=>{
  code=lang.value;
  try{localStorage.setItem(languageKey,code)}catch{}
  const page=new URL(location.href);page.searchParams.set('lang',code);
  history.replaceState(null,'',page);paint();
};
paint();
