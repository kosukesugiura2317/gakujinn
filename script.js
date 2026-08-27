const header=document.querySelector('.site-header');
const menuButton=document.querySelector('.menu-button');
const menu=document.querySelector('.mobile-menu');

if(!document.querySelector('.side-reserve')){
  const sideReserve=document.createElement('div');
  sideReserve.className='side-reserve';
  sideReserve.innerHTML='<a href="group.html" data-ja="団体プランについて" data-en="Group plan details">団体プランについて</a><a href="#contact" data-ja="お問い合わせ" data-en="Contact">お問い合わせ</a>';
  document.body.appendChild(sideReserve);
}

const translations={
  ja:{
    lang:'ja',
    title:'四国山岳植物園 岳人の森｜徳島・神山',
    text:{
      '.brand-name':'岳人の森',
      '.header-call small':'お問い合わせ・ご予約',
      '.mobile-call span':'電話で問い合わせる',
      'footer div p:first-child':'徳島県名西郡神山町上分中津 土須峠'
    },
    nav:['最新情報','植物園','オートキャンプ','山荘','囲炉裏小屋','観月茶屋'],
    mobileNav:['トップ','お知らせ','植物園','オートキャンプ','山荘シャクナゲ小屋','囲炉裏小屋','観月茶屋','団体プラン'],
    legacyMobileNav:['最新情報','岳人の森とは','植物園','泊まる・キャンプ','観月茶屋','よくある質問','アクセス'],
    html:{
      '.hero h1':'大切に守り、<br>伝えたい、<br>ふるさとの森。',
      '.hero-lead':'50年以上の年月をかけて造り上げた、四国山岳植物園。<br>希少な山野草と山の時間をお楽しみください。',
      '.round-link':'岳人の森とは<span>↘</span>',
      '.hero-facts div:nth-child(1) strong':'4月 — 11月末',
      '.hero-facts div:nth-child(1) small':'12月〜3月末は冬季休業',
      '.hero-facts div:nth-child(2) strong':'¥500〜¥800',
      '.hero-facts div:nth-child(2) small':'小学生 ¥250〜¥400',
      '#news .section-title h2':'開花状況や最新情報はSNSにて。',
      '#news .section-title>p:last-child':'買い出しや天候によって営業時間の変更や休業をする場合があります。営業カレンダーとSNSをご確認ください。',
      '.anniversary-card h3':'岳人の森は開業50周年を迎えました',
      '.anniversary-card p':'今季はアニバーサリー情報を中心に、NEWS欄でお知らせを更新していきます。',
      '.calendar-card span':'営業カレンダー',
      '.calendar-card h3':'営業日は月ごとにご確認ください',
      '.calendar-card p':'オートキャンプは事前予約にて、定休日でも可能です。',
      '.calendar-card a':'営業について問い合わせる ↗',
      '#about h2':'岳人の森とは。',
      '#about .large-copy':'緑深い神山町のさらに人里離れた土須峠近く、標高約1000mの山岳に、四国山岳植物園“岳人の森”はあります。',
      '#about .intro-copy p:nth-of-type(2)':'1972年から山野の開拓を始め、1976年に開業しました。植物園では絶滅危惧種や多くの希少種を保護育成しており、失われゆく種の保存に取り組んでいます。',
      '#about .intro-copy p:nth-of-type(3)':'1000株余のシャクナゲをはじめ、日本一のヒメシャガの群生、唯一現存する四国のレンゲショウマの原種など、四季を通じて色とりどりの草木を楽しんでいただければ幸いです。植物園から、砥石権現への登山もお楽しみいただけます。',
      '#about blockquote':'「自然が分けてくれる『心地よさ』を体験し、次代へ伝えていただければと願います。」<cite>— 店主 山田 勲</cite>',
      '#garden h2':'植物園',
      '#garden .section-title>p:last-child':'入口の食事処「観月茶屋」にて入園の受付をしてください。砥石権現への登山も入園時間内でお願いします。',
      '#garden .info-grid article:nth-child(1) span':'営業期間',
      '#garden .info-grid article:nth-child(1) strong':'4月〜11月末日',
      '#garden .info-grid article:nth-child(1) p':'12月〜3月末まで冬季休業',
      '#garden .info-grid article:nth-child(2) span':'入園時間',
      '#garden .info-grid article:nth-child(2) strong':'8:00〜17:00',
      '#garden .info-grid article:nth-child(2) p':'16:30最終受付。朝8時より前には入園できません。',
      '#garden .info-grid article:nth-child(3) span':'入園料',
      '#garden .info-grid article:nth-child(3) strong':'価格変動制',
      '#garden .info-grid article:nth-child(3) p':'大人 500円〜800円 / 小学生 250円〜400円 / 未就学児 無料',
      '#garden .info-grid article:nth-child(4) span':'年間パスポート',
      '#garden .info-grid article:nth-child(4) strong':'2,000円 / 人',
      '#garden .info-grid article:nth-child(4) p':'入会日から1年間有効。観月茶屋で1日1回、お会計から100円割引。',
      '.notice-list h3':'散策時のお願い',
      '.notice-list ul':'<li>園内の植物は大切に育成しています。お手を触れたり、採取は厳禁です。</li><li>スニーカーなど履きなれた靴で散策ください。</li><li>山の中を植物園にしているため、バリアフリーではありません。</li><li>園内は広く危険な箇所もあるため、お子様の一人歩きはご遠慮ください。</li><li>ペット同伴の散策も可能です。必ずリードに繋ぎ、排泄物はお持ち帰りください。</li>',
      '#flowers h2':'花ギャラリー',
      '#flowers .section-title>p:last-child':'春4月中旬〜5月中旬の華やかな時期をはじめ、初夏、夏、秋にもその時期にしか見ることのできない希少な植物があります。',
      '#flowers .flower-rail article:nth-child(1) h3':'春の花',
      '#flowers .flower-rail article:nth-child(1) p':'シャクナゲ、ヒメシャガ、山野草',
      '#flowers .flower-rail article:nth-child(2) h3':'初夏の花',
      '#flowers .flower-rail article:nth-child(2) p':'ベニバナヤマシャクヤクなど',
      '#flowers .flower-rail article:nth-child(3) h3':'夏の花',
      '#flowers .flower-rail article:nth-child(3) p':'四国のレンゲショウマ原種',
      '#flowers .flower-rail article:nth-child(4) h3':'秋の森',
      '#flowers .flower-rail article:nth-child(4) p':'ベニバナヤマシャクヤクの実、紅葉',
      '#group h2':'団体プラン',
      '#group .section-title>p:last-child':'6名〜20名程度まで。ガイド付き植物園散策と和食ランチを組み合わせた予約制プランです。',
      '.plan-panel span':'岳人の森 満喫プラン',
      '.plan-panel h3':'ガイド付き・植物園散策と和食ランチ',
      '.plan-panel p':'案内人は山田勲または山田充。見落としてしまいそうな植物や希少な植物などを楽しく解説しながら見て回ります。',
      '.plan-panel ol':'<li><time>10:30</time>岳人の森 到着</li><li><time>10:40</time>ガイド付き植物園散策 約1時間</li><li><time>11:50</time>観月茶屋にて昼食</li><li><time>13:00</time>岳人の森 出発</li>',
      '.price-grid article:nth-child(1) span':'入園料',
      '.price-grid article:nth-child(1) strong':'500円 / 人',
      '.price-grid article:nth-child(1) p':'小学生半額・未就学児無料。ハイシーズンは800円 / 人。',
      '.price-grid article:nth-child(2) span':'ガイド料',
      '.price-grid article:nth-child(2) strong':'3,000円 / 団体',
      '.price-grid article:nth-child(2) p':'60分〜90分程度',
      '.price-grid article:nth-child(3) span':'昼食',
      '.price-grid article:nth-child(3) strong':'2,200円 / 人〜',
      '.price-grid article:nth-child(3) p':'デザート付。季節の定食です。',
      '#group .note':'予約制：3ヶ月前〜5日前まで。4月下旬〜5月下旬の土日、三連休以上の大型連休期間中、お盆期間中は団体様受け入れ不可です。',
      '#stay h2':'緑の中でくつろぎ、山の空気を吸って眠る。',
      '#stay .section-title>p:last-child':'通常営業期間は3月下旬〜11月末日。冬季12月〜3月中旬は条件付きにて可能です。いずれも完全予約制です。',
      '.stay-feature h3':'宿泊棟 山荘シャクナゲ小屋',
      '.stay-feature p':'植物園に併設された、全4部屋の宿泊施設です。窓を開ければ、花や緑が目の前に広がります。',
      '.stay-feature dl':'<div><dt>チェックイン</dt><dd>14時〜17時</dd></div><div><dt>1泊2食付き</dt><dd>大人 10,520円〜</dd></div><div><dt>設備</dt><dd>水洗トイレ・浴室・洗面所</dd></div>',
      '.stay-pair article:nth-child(1) h3':'囲炉裏小屋',
      '.stay-pair article:nth-child(1) p':'一棟貸しの宿泊棟。12畳の板間、6畳和室、6畳和室に大きな囲炉裏を備えています。雨の日でも屋内でBBQができます。',
      '.stay-pair article:nth-child(1) strong':'10名前後までが快適に過ごせる人数です',
      '.stay-pair article:nth-child(2) h3':'オートキャンプ',
      '.stay-pair article:nth-child(2) p':'徳島県で最も歴史あるオートキャンプ場。区画サイトではなくフリーサイトですが、混雑時は区画サイトでの案内となります。',
      '.camp-features h3':'オートキャンプの特徴',
      '.camp-features ul':'<li>24時間管理人駐在</li><li>岳人の森の薪を販売</li><li>ドラム缶風呂あり 事前予約制 3,000円</li><li>個室シャワールーム完備 初回無料</li><li>剣山スーパー林道入口まで車で5分</li><li>キャンプ割引年間パスポート 3,000円 / 人</li>',
      '#stay .note':'オンライン予約は「なっぷ」から。食事付き宿泊はお電話にてお問い合わせください。宿泊棟はペット同伴不可です。',
      '#food h2':'食事処・観月茶屋',
      '#food .large-copy':'地元素材を生かした創作日本料理を提供しています。',
      '#food .food-copy p:nth-of-type(3)':'料理長の山田充が、神山町の緑にひたっていただきながら、地元でとれた食材を味わっていただきたいと願い、和食の修行を重ねてきました。',
      '#food .food-copy p:nth-of-type(4)':'春の山菜、秋の原木きのこ、川魚や猪、鹿などのジビエ、神山すだちなど、山の滋味と季節の風味を生かしてお出しいたします。',
      '.hours strong':'10時〜16時',
      '.hours small':'4月〜11月末日 / 木曜日・金曜日定休',
      '.food-copy ul':'<li><span>神山すだち鶏天</span></li><li><span>神山しいたけ蕎麦</span></li><li><span>特製わらび餅</span></li><li><span>季節の懐石コース 6名様以上</span><b>5,500円〜</b></li>',
      '#faq h2':'よくある質問',
      '.faq-list':'<details open><summary>いつの時期がおススメですか？</summary><p>春4月中旬〜5月中旬が一番華やかな時期です。初夏にはベニバナヤマシャクヤク、夏にはレンゲショウマ、秋にはベニバナヤマシャクヤクの弾けた実など、その時期にしか見ることのできない希少な植物があります。</p></details><details><summary>ペットも植物園に入れますか？</summary><p>ペット同伴可能です。必ずリードに繋ぎ、排泄物はお持ち帰りください。宿泊棟はいかなるペットも同伴できません。</p></details><details><summary>オートキャンプは予約が必要ですか？</summary><p>完全予約制です。電話予約は088-677-1147まで。オンライン予約「なっぷ」は2日前10時までです。</p></details><details><summary>レンタル用品はありますか？</summary><p>レンタル用品はありません。必要な道具は全てお持ち込みください。</p></details><details><summary>冬季期間もキャンプは可能ですか？</summary><p>12月〜3月中旬は条件付きで可能です。積雪・凍結の可能性があるため、冬用タイヤまたはタイヤチェーンが必須です。水道や水洗トイレ、シャワーは使えません。</p></details><details><summary>食事の予約はできますか？</summary><p>通常メニューの予約は承っておりません。団体様のお食事、懐石料理は事前にご相談ください。懐石料理は完全予約制で5日前までです。</p></details>',
      '#access h2':'山の奥へ。',
      '.route p':'徳島市方面から国道438号を西へ。上分川又の分岐で国道193号へ入り、土須峠方面へお越しください。',
      '.warning p':'中型観光バスまでは入る山道ですが、すれ違いが難しい場所もございます。どうぞ安全運転にてお越しください。',
      '.map-card span':'GOOGLE MAPで開く ↗',
      '.closing h2':'森の心地よさを、<br>分けてもらいに。',
      '.closing a':'来園・宿泊について電話する <span>↗</span>'
    }
  },
  en:{
    lang:'en',
    title:'Gakujin no Mori | Shikoku Alpine Botanical Garden',
    text:{
      '.brand-name':'Gakujin no Mori',
      '.header-call small':'Inquiries / Reservations',
      '.mobile-call span':'Call us',
      'footer div p:first-child':'Dosu Pass, Kamibun Nakatsu, Kamiyama, Tokushima'
    },
    nav:['News','Garden','Auto Camping','Lodge','Irori Hut','Kangetsu Chaya'],
    mobileNav:['Top','News','Botanical Garden','Auto Camping','Shakunage Lodge','Irori Hut','Kangetsu Chaya','Group Plan'],
    legacyMobileNav:['News','About','Garden','Stay / Camp','Kangetsu Chaya','FAQ','Access'],
    html:{
      '.hero h1':'A forest to protect,<br>and pass on.',
      '.hero-lead':'A private alpine botanical garden shaped over more than 50 years.<br>Meet rare mountain flowers and the quiet rhythm of the forest.',
      '.round-link':'About the forest<span>↘</span>',
      '.hero-facts div:nth-child(1) strong':'Apr — Late Nov',
      '.hero-facts div:nth-child(1) small':'Closed in winter, Dec to Mar',
      '.hero-facts div:nth-child(2) strong':'¥500—¥800',
      '.hero-facts div:nth-child(2) small':'Children ¥250—¥400',
      '#news .section-title h2':'Bloom updates and latest news are shared on SNS.',
      '#news .section-title>p:last-child':'Hours and closing days may change depending on weather and supply runs. Please check our monthly calendar and social channels before visiting.',
      '.anniversary-card h3':'Gakujin no Mori celebrates its 50th anniversary',
      '.anniversary-card p':'This season, our news area will focus on anniversary updates and current information from the forest.',
      '.calendar-card span':'Calendar',
      '.calendar-card h3':'Please check each month’s opening calendar',
      '.calendar-card p':'Auto camping may be available by advance reservation even on regular closing days.',
      '.calendar-card a':'Ask about opening days ↗',
      '#about h2':'About Gakujin no Mori.',
      '#about .large-copy':'Gakujin no Mori sits deep in Kamiyama, near Dosu Pass, at an elevation of about 1,000 meters.',
      '#about .intro-copy p:nth-of-type(2)':'The mountain was first opened up in 1972, and the garden opened in 1976. We protect and cultivate endangered and rare species, preserving plants that are disappearing from the mountains.',
      '#about .intro-copy p:nth-of-type(3)':'Visitors can enjoy more than 1,000 rhododendrons, one of Japan’s largest colonies of Iris gracilipes, and the only remaining native Shikoku population of Anemonopsis macrophylla. The trail to Mt. Toishi-Gongen also starts from the garden.',
      '#about blockquote':'“We hope visitors experience the comfort that nature shares with us, and carry it into the next generation.”<cite>— Isao Yamada, Owner</cite>',
      '#garden h2':'Botanical Garden',
      '#garden .section-title>p:last-child':'Please check in for garden admission at Kangetsu Chaya by the entrance. The same opening hours apply for access to Mt. Toishi-Gongen.',
      '#garden .info-grid article:nth-child(1) span':'Season',
      '#garden .info-grid article:nth-child(1) strong':'April to late November',
      '#garden .info-grid article:nth-child(1) p':'Closed for winter from December through March.',
      '#garden .info-grid article:nth-child(2) span':'Hours',
      '#garden .info-grid article:nth-child(2) strong':'8:00–17:00',
      '#garden .info-grid article:nth-child(2) p':'Last admission 16:30. Entry before 8:00 is not available.',
      '#garden .info-grid article:nth-child(3) span':'Admission',
      '#garden .info-grid article:nth-child(3) strong':'Seasonal pricing',
      '#garden .info-grid article:nth-child(3) p':'Adults ¥500–¥800 / Elementary school ¥250–¥400 / Preschool children free.',
      '#garden .info-grid article:nth-child(4) span':'Annual Pass',
      '#garden .info-grid article:nth-child(4) strong':'¥2,000 / person',
      '#garden .info-grid article:nth-child(4) p':'Valid for one year from registration. Includes ¥100 off once per day at Kangetsu Chaya.',
      '.notice-list h3':'Garden Guidelines',
      '.notice-list ul':'<li>Please do not touch or collect any plants, including edible wild plants.</li><li>Wear comfortable walking shoes or sneakers.</li><li>The garden is built on a natural mountain slope and is not barrier-free.</li><li>Children should stay with adults, as the grounds are wide and include uneven areas.</li><li>Pets are welcome in the garden. Please keep them leashed and take waste home.</li>',
      '#flowers h2':'Flower Gallery',
      '#flowers .section-title>p:last-child':'Mid-April to mid-May is the most vivid season, but rare flowers and seeds can be seen from early summer through autumn.',
      '#flowers .flower-rail article:nth-child(1) h3':'Spring Flowers',
      '#flowers .flower-rail article:nth-child(1) p':'Rhododendrons, Iris gracilipes, mountain wildflowers',
      '#flowers .flower-rail article:nth-child(2) h3':'Early Summer',
      '#flowers .flower-rail article:nth-child(2) p':'Paeonia obovata and other seasonal blooms',
      '#flowers .flower-rail article:nth-child(3) h3':'Summer Flowers',
      '#flowers .flower-rail article:nth-child(3) p':'Native Shikoku Anemonopsis macrophylla',
      '#flowers .flower-rail article:nth-child(4) h3':'Autumn Forest',
      '#flowers .flower-rail article:nth-child(4) p':'Seed pods, leaves, and autumn color',
      '#group h2':'Group Plan',
      '#group .section-title>p:last-child':'For groups of roughly 6 to 20 people. A reservation-only plan combining a guided garden walk and Japanese lunch.',
      '.plan-panel span':'Gakujin no Mori Full Experience',
      '.plan-panel h3':'Guided botanical walk and Japanese lunch',
      '.plan-panel p':'Isao Yamada or Mitsuru Yamada will guide your group, introducing rare plants and details that are easy to miss on a casual walk.',
      '.plan-panel ol':'<li><time>10:30</time>Arrive at Gakujin no Mori</li><li><time>10:40</time>Guided garden walk, about 1 hour</li><li><time>11:50</time>Lunch at Kangetsu Chaya</li><li><time>13:00</time>Depart</li>',
      '.price-grid article:nth-child(1) span':'Admission',
      '.price-grid article:nth-child(1) strong':'¥500 / person',
      '.price-grid article:nth-child(1) p':'Elementary school children half price, preschool children free. High season admission is ¥800 / person.',
      '.price-grid article:nth-child(2) span':'Guide Fee',
      '.price-grid article:nth-child(2) strong':'¥3,000 / group',
      '.price-grid article:nth-child(2) p':'About 60 to 90 minutes.',
      '.price-grid article:nth-child(3) span':'Lunch',
      '.price-grid article:nth-child(3) strong':'From ¥2,200 / person',
      '.price-grid article:nth-child(3) p':'Seasonal set meal with dessert.',
      '#group .note':'Reservations are accepted from 3 months to 5 days before your visit. Groups cannot be accepted on weekends from late April to late May, long holiday periods, or Obon.',
      '#stay h2':'Sleep in the mountain air, surrounded by green.',
      '#stay .section-title>p:last-child':'The regular season runs from late March to late November. Winter stays may be possible under special conditions. Advance reservation is required.',
      '.stay-feature h3':'Sansou Shakunage Lodge',
      '.stay-feature p':'A four-room lodge beside the botanical garden. Open the window and the flowers and forest are right in front of you.',
      '.stay-feature dl':'<div><dt>Check-in</dt><dd>14:00–17:00</dd></div><div><dt>One night with two meals</dt><dd>Adults from ¥10,520</dd></div><div><dt>Facilities</dt><dd>Toilets, bath, washroom</dd></div>',
      '.stay-pair article:nth-child(1) h3':'Irori Hut',
      '.stay-pair article:nth-child(1) p':'A private rental hut with a large sunken hearth, a 12-tatami wooden room, and two 6-tatami Japanese rooms. Charcoal BBQ is possible indoors even on rainy days.',
      '.stay-pair article:nth-child(1) strong':'Comfortable for around 10 guests',
      '.stay-pair article:nth-child(2) h3':'Auto Camping',
      '.stay-pair article:nth-child(2) p':'One of Tokushima’s longest-running auto campgrounds. Sites are generally open camping, with assigned areas during busy periods.',
      '.camp-features h3':'Auto Camping Features',
      '.camp-features ul':'<li>Manager on site 24 hours</li><li>Firewood from Gakujin no Mori available</li><li>Drum-can bath by reservation, ¥3,000</li><li>Private shower rooms, first use free</li><li>5 minutes by car to the Tsurugi Super Forest Road entrance</li><li>Camping annual discount pass ¥3,000 / person</li>',
      '#stay .note':'Online reservations are available through NAP. For stays with meals, please contact us by phone. Pets are not allowed in lodge buildings.',
      '#food h2':'Kangetsu Chaya Restaurant',
      '#food .large-copy':'Creative Japanese cuisine using local ingredients.',
      '#food .food-copy p:nth-of-type(3)':'Chef Mitsuru Yamada trained in Japanese cuisine with the wish to share local ingredients while guests spend time in the greenery of Kamiyama and Gakujin no Mori.',
      '#food .food-copy p:nth-of-type(4)':'Seasonal wild vegetables, log-grown mushrooms, river fish, boar, deer, Kamiyama sudachi, and other mountain flavors are prepared with care.',
      '.hours strong':'10:00–16:00',
      '.hours small':'April to late November / Closed Thursdays and Fridays',
      '.food-copy ul':'<li><span>Kamiyama sudachi chicken tempura</span></li><li><span>Kamiyama shiitake soba</span></li><li><span>Special warabi mochi</span></li><li><span>Seasonal kaiseki course, 6 guests or more</span><b>From ¥5,500</b></li>',
      '#faq h2':'FAQ',
      '.faq-list':'<details open><summary>When is the best season to visit?</summary><p>Mid-April to mid-May is the most colorful season. Early summer, summer, and autumn each bring rare plants, flowers, seeds, and colors that can only be seen at that time.</p></details><details><summary>Can I bring my pet into the garden?</summary><p>Pets are welcome in the garden. Please keep them leashed and take waste home. Pets are not allowed in lodge buildings.</p></details><details><summary>Do I need a reservation for auto camping?</summary><p>Yes. Auto camping is by reservation only. Please call +81-886-77-1147, or use NAP online reservation up to 10:00 two days before arrival.</p></details><details><summary>Do you rent camping gear?</summary><p>No rental gear is available. Please bring everything you need.</p></details><details><summary>Is winter camping possible?</summary><p>Winter camping from December to mid-March may be possible under special conditions. Winter tires or tire chains are required. Water, flush toilets, and showers are not available in winter.</p></details><details><summary>Can I reserve meals?</summary><p>Regular menu items are not reserved. Group meals and kaiseki courses require advance consultation. Kaiseki is reservation-only at least five days in advance.</p></details>',
      '#access h2':'Into the mountains.',
      '.route p':'From Tokushima City, head west on Route 438. At Kamibun Kawamata, turn onto Route 193 and continue toward Dosu Pass.',
      '.warning p':'Medium-size sightseeing buses can access the road, but passing oncoming vehicles may be difficult in places. Please drive carefully.',
      '.map-card span':'OPEN IN GOOGLE MAPS ↗',
      '.closing h2':'Let the forest<br>share its comfort.',
      '.closing a':'Call about visits and stays <span>↗</span>'
    }
  }
};

const setMenu=open=>{
  document.body.classList.toggle('menu-open',open);
  menu.classList.toggle('is-open',open);
  menu.setAttribute('aria-hidden',String(!open));
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
};

const setLanguage=lang=>{
  const pack=translations[lang]||translations.ja;
  document.documentElement.lang=pack.lang;
  document.title=pack.title;
  document.querySelectorAll('[data-ja][data-en]:not(.mobile-menu nav a)').forEach(el=>{
    el.innerHTML=el.dataset[lang]||el.dataset.ja;
  });
  Object.entries(pack.text).forEach(([selector,value])=>{
    document.querySelectorAll(selector).forEach(el=>{
      el.textContent=value;
    });
  });
  if(lang==='en'){
    document.querySelectorAll('.footer-brand').forEach(el=>el.innerHTML='<span>Shikoku Alpine Botanical Garden</span>Gakujin no Mori');
  }else{
    document.querySelectorAll('.footer-brand').forEach(el=>el.innerHTML='<span>四国山岳植物園</span>岳人の森');
  }
  document.querySelectorAll('.desktop-nav a').forEach((el,i)=>{if(pack.nav[i])el.textContent=pack.nav[i]});
  document.querySelectorAll('.mobile-menu nav a').forEach((el,i)=>{
    const number=String(i+1).padStart(2,'0');
    const labels=menu.querySelector('.menu-shell')?pack.mobileNav:pack.legacyMobileNav;
    const label=el.dataset[lang]||labels[i];
    if(label)el.innerHTML=`<span>${number}</span>${label}`;
  });
  Object.entries(pack.html).forEach(([selector,value])=>{
    document.querySelectorAll(selector).forEach(el=>el.innerHTML=value);
  });
  document.querySelectorAll('[data-ja][data-en]:not(.mobile-menu nav a)').forEach(el=>{
    el.innerHTML=el.dataset[lang]||el.dataset.ja;
  });
  document.querySelectorAll('.language-switch button').forEach(button=>{
    const active=button.dataset.lang===lang;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-pressed',String(active));
  });
  localStorage.setItem('gakujin-lang',lang);
};

menuButton.addEventListener('click',()=>setMenu(!menu.classList.contains('is-open')));
const menuClose=menu.querySelector('.menu-close');
if(menuClose)menuClose.addEventListener('click',()=>setMenu(false));
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
const syncHeader=()=>{
  const firstLightSection=document.querySelector('.home-feature');
  const switchPoint=firstLightSection?firstLightSection.offsetTop-100:36;
  header.classList.toggle('scrolled',scrollY>switchPoint);
};
window.addEventListener('scroll',syncHeader,{passive:true});
window.addEventListener('resize',syncHeader,{passive:true});
syncHeader();
document.querySelectorAll('.language-switch button').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.lang)));

const heroVideo=document.querySelector('.hero-video video');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
if(heroVideo){
  heroVideo.muted=true;
  heroVideo.defaultMuted=true;
  heroVideo.playsInline=true;
  heroVideo.loop=true;
  const playHeroVideo=()=>{
    const playback=heroVideo.play();
    if(playback)playback.catch(()=>{});
  };
  heroVideo.addEventListener('loadeddata',playHeroVideo,{once:true});
  heroVideo.addEventListener('canplay',playHeroVideo,{once:true});
  heroVideo.addEventListener('playing',()=>heroVideo.classList.add('is-playing'));
  window.addEventListener('pageshow',playHeroVideo);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)playHeroVideo()});
  document.addEventListener('pointerdown',playHeroVideo,{once:true,passive:true});
  document.addEventListener('touchstart',playHeroVideo,{once:true,passive:true});
  playHeroVideo();
}

const homeIntro=document.querySelector('.home-intro');
if(homeIntro){
  const introStage=homeIntro.querySelector('.home-intro__stage');
  const introCopies={
    title:homeIntro.querySelector('[data-intro-copy="title"]'),
    about:homeIntro.querySelector('[data-intro-copy="about"]'),
    owner:homeIntro.querySelector('[data-intro-copy="owner"]')
  };
  const clamp=value=>Math.min(1,Math.max(0,value));
  const smooth=(start,end,value)=>{
    const x=clamp((value-start)/(end-start));
    return x*x*(3-2*x);
  };
  const setPanel=(element,opacity,direction=1)=>{
    if(!element)return;
    element.style.setProperty('--panel-opacity',opacity.toFixed(3));
    element.style.setProperty('--panel-y',`${((1-opacity)*30*direction).toFixed(1)}px`);
    element.style.pointerEvents=opacity>.65?'auto':'none';
  };
  let introFrame=0;
  const updateIntro=()=>{
    introFrame=0;
    const travel=Math.max(1,homeIntro.offsetHeight-innerHeight);
    const progress=clamp((scrollY-homeIntro.offsetTop)/travel);
    const titleOpacity=1-smooth(.08,.18,progress);
    const aboutOpacity=smooth(.14,.24,progress)*(1-smooth(.56,.64,progress));
    const ownerOpacity=smooth(.6,.7,progress)*(1-smooth(.97,1,progress));
    const darkness=.12+smooth(.08,.98,progress)*.86;
    introStage.style.setProperty('--intro-dark',darkness.toFixed(3));
    introStage.style.setProperty('--intro-shift',`${(-progress*4).toFixed(3)}%`);
    setPanel(introCopies.title,titleOpacity,-1);
    setPanel(introCopies.about,aboutOpacity,1);
    setPanel(introCopies.owner,ownerOpacity,1);
    const scrollMark=homeIntro.querySelector('.home-intro__scroll');
    if(scrollMark)scrollMark.style.opacity=String(1-smooth(.04,.2,progress));
  };
  const requestIntroUpdate=()=>{
    if(!introFrame)introFrame=requestAnimationFrame(updateIntro);
  };
  window.addEventListener('scroll',requestIntroUpdate,{passive:true});
  window.addEventListener('resize',requestIntroUpdate,{passive:true});
  updateIntro();
}

const slides=[...document.querySelectorAll('.hero-slides img')];
const dots=[...document.querySelectorAll('.hero-dots button')];
let slideIndex=0;
const showSlide=index=>{
  slideIndex=index;
  slides.forEach((el,i)=>el.classList.toggle('is-active',i===index));
  dots.forEach((el,i)=>el.classList.toggle('is-active',i===index));
};
dots.forEach((dot,i)=>dot.addEventListener('click',()=>showSlide(i)));
if(slides.length&&!reducedMotion.matches)setInterval(()=>showSlide((slideIndex+1)%slides.length),6000);

const revealItems=[...document.querySelectorAll('.reveal')].filter(el=>!el.closest('.home-faq'));
if('IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  }),{threshold:.08,rootMargin:'0px 0px 80px'});
  revealItems.forEach(el=>revealObserver.observe(el));
}else{
  revealItems.forEach(el=>el.classList.add('is-visible'));
}

document.querySelectorAll('[data-drag-scroll]').forEach(rail=>{
  let down=false,startX=0,startLeft=0;
  rail.addEventListener('pointerdown',e=>{
    down=true;
    startX=e.clientX;
    startLeft=rail.scrollLeft;
    rail.classList.add('is-dragging');
    rail.setPointerCapture(e.pointerId);
  });
  rail.addEventListener('pointermove',e=>{if(down)rail.scrollLeft=startLeft-(e.clientX-startX)*1.25});
  const stop=()=>{down=false;rail.classList.remove('is-dragging')};
  rail.addEventListener('pointerup',stop);
  rail.addEventListener('pointercancel',stop);
});

setLanguage(localStorage.getItem('gakujin-lang')==='en'?'en':'ja');
