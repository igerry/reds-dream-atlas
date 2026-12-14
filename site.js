'use strict';
const $=s=>document.querySelector(s);
const locales=/*BEGIN*/{
  "en": {
    "code": "en",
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
        "GitHub Pages hosts this site and may log IP addresses for security. This site adds no tracking cookies or analytics. If you email us, we use your address and message only to help with your request. We keep correspondence only as long as needed to resolve it or comply with the law. You can request access or deletion by email."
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
        "本站由 GitHub Pages 托管，GitHub 可能为安全目的记录 IP 地址。本站不设置跟踪 Cookie，也不使用流量分析。如果你发来邮件，我们只用邮箱地址和来信内容处理咨询，仅在处理请求或履行法定义务所需的期限内保留。你可以来信要求查阅或删除。"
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
        "GitHub Pages 代管本網站，GitHub 可能基於安全需要記錄 IP 位址。本站不設定追蹤 Cookie 或使用分析工具。若來信詢問，我們僅使用電子郵件地址與來信內容處理需求，並於處理所需或法定期限內保留。你可來信要求查閱或刪除。"
      ]
    ],
    "works": [
      "倒懸之海",
      "無聲鐘樹",
      "掛鉤上的合唱",
      "兩個人的臉",
      "落不了地的雨"
    ]
  }
}/*END*/;
const ids=['002','001','058','047','021'];
const lang=$('#locale'),audio=$('audio'),listen=$('.listen'),modal=$('dialog');
const url=new URL(location.href);
const find=tag=>tag&&(/^zh/i.test(tag)?(/HK|Hant|TW|MO/i.test(tag)?'zh-Hant':'zh-Hans'):tag.split('-')[0].toLowerCase());
let code=[url.searchParams.get('lang'),...navigator.languages,'en'].map(find).find(t=>Object.hasOwn(locales,t));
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
  document.title=t.title.replace('|','')+' · Dodowave Studio';
  const [first,second]=t.title.split('|');
  if(code!=='en')$('#title').replaceChildren(first,...(second?[document.createElement('br'),second]:[]));
  else $('#title').innerHTML='Red’s <br><em>Dream</em> Atlas';
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t[el.dataset.t]);
  for(const [s,v] of Object.entries({'#prev':t.prev,'#next':t.next,'dialog button':t.close,'#locale':t.language}))$(s).setAttribute('aria-label',v);
  $('#badge').textContent=t.badge;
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
  code=lang.value; const page=new URL(location.href);page.searchParams.set('lang',code);
  history.replaceState(null,'',page);paint();
};
paint();
