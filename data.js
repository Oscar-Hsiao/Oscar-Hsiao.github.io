const NAV=[
  {id:'overview',label:'首頁',icon:'⌂',type:'link'},
  {id:'articles',label:'文章專欄',icon:'▤',type:'accordion',children:[
    {id:'articles-職安衛',label:'職安衛',tag:'職安衛'},
    {id:'articles-ESG',label:'ESG／永續',tag:'ESG'},
    {id:'articles-AI',label:'AI',tag:'AI'},
    {id:'articles-iPAS',label:'AI 科目三',tag:'iPAS'}
  ]},
  {id:'tools',label:'工具總覽',icon:'⚙',type:'accordion',children:[
    {id:'tool-law',label:'法規登記系統',href:'法規登記系統.html'},
    {id:'tool-meeting',label:'會議追蹤工具',href:'會議追蹤工具.html'},
    {id:'tool-training',label:'教育訓練與證照管理',href:'教育訓練與證照管理系統.html'},
    {id:'tool-ghg',label:'溫室氣體盤查系統',href:'溫室氣體盤查系統.html'},
    {id:'tool-bully',label:'職場不法侵害防治工具',href:'職場霸凌防治因應工具.html'},
    {id:'tool-lawmap',label:'職安法子法地圖',href:'職安法子法地圖.html'}
  ]},
  {id:'ipas',label:'iPAS AI中級備考',icon:'⬡',type:'accordion',children:[
    {id:'ipas-cv',label:'交叉驗證 · MONARCH',href:'ipas-交叉驗證系統.html'},
    {id:'ipas-overfit',label:'過擬合 3D 模型',href:'ipas-過擬合模型.html'},
    {id:'ipas-prob',label:'機率分布 · Yakiniku',href:'ipas-機率分布.html'},
    {id:'ipas-fair',label:'公平性與去偏 · 營火',href:'ipas-公平性與去偏.html'},
    {id:'ipas-mock',label:'科目三模擬考',href:'ipas-s3-mock-exam.html'},
    {id:'ipas-calc',label:'科目三計算題模擬考',href:'ipas-s3-calc-mock.html'},
    {id:'ipas-pytraps',label:'科目三 Python 三個必考陷阱',href:'ipas-s3-python-traps.html'},
    {id:'ipas-three',label:'科目三三題必考觀念',href:'ipas-s3-three-concepts.html'}
  ]},
  {id:'about',label:'關於我',icon:'ⓘ',type:'link'}
];

const TOOLS=[
  {id:'tool-law',title:'法規登記系統',tags:[['法規管理','tag-blue'],['資料庫','tag-green']],
    desc:'集中管理適用法規清單，追蹤法規修訂與生效日期，建立可隨時查詢的法令資料庫，協助掌握法規異動狀況。',
    href:'法規登記系統.html',category:'osh'},
  {id:'tool-meeting',title:'會議追蹤工具',tags:[['會議管理','tag-yellow']],
    desc:'記錄會議內容、待辦事項與結案狀態，協助持續追蹤決議事項的執行進度。',
    href:'會議追蹤工具.html',category:'osh'},
  {id:'tool-training',title:'教育訓練與證照管理',tags:[['職安衛','tag-blue'],['教育訓練','tag-yellow']],
    desc:'管理人員教育訓練與法定證照紀錄，自動計算回訓到期日，並依事業單位類別與人數自動推算所需證照、時數與回訓週期。',
    href:'教育訓練與證照管理系統.html',category:'osh'},
  {id:'tool-ghg',title:'溫室氣體盤查系統',tags:[['ESG','tag-green']],
    desc:'彙整各範疇排放數據，協助 ESG 報告與碳盤查流程的資料整理與計算。',
    href:'溫室氣體盤查系統.html',category:'esg'},
  {id:'tool-bully',title:'職場不法侵害防治工具',tags:[['職安衛','tag-blue'],['2026修法','tag-red']],
    desc:'依職安法第22條之1與霸凌防治措施準則，生成防治計畫書、申訴處理流程圖與懲處規範草案。',
    href:'職場霸凌防治因應工具.html',category:'osh'},
  {id:'tool-lawmap',title:'職安法子法地圖',tags:[['職安衛','tag-blue'],['5M分類','tag-yellow']],
    desc:'以人機料法環五大面向整理職安法體系子法，異動日期每週自動同步全國法規資料庫，近90天修正自動標紅提醒。',
    href:'職安法子法地圖.html',category:'osh'}
];

const ARTICLES=[
  {id:'a4',date:'2026-06-21',cover:'images/a4-mgmt-vs-bullying.webp',tags:['職安衛','法規','不法侵害'],title:'不法侵害怎麼認定？7月1日職安法霸凌防治專章上路，企業該怎麼準備',
   excerpt:'從4個真實判決拆解「管理」與「霸凌」的法律界線，並解析7月1日起《職業安全衛生法》新增霸凌防治專章對企業申訴、調查機制的新要求，附法規連結與企業端SOP。',
   body:`<img src="images/a4-mgmt-vs-bullying.webp" alt="合理管理 vs 職場霸凌">
   <div class="notion-asset-caption">合理管理與職場霸凌的法律界線示意圖</div>
   <div class="tip-box tip-goal">🎯 這篇文章帶你搞懂：法院怎麼判斷「管理權行使」與「職場霸凌」的界線、7月1日起職安法新增的霸凌防治專章對企業有什麼新義務，以及企業端可以照走的標準處理流程。</div>

   <p>不法侵害這件事，像是一條畫在地上、但肉眼看不見的界線——管理權跟霸凌站在同一條路上，差別只在於有沒有越線。問題是，企業往往要等到員工申訴、甚至上了法院，才發現自己已經踩過去了。</p>
   <p>員工申訴霸凌，不代表行為就一定違法；但企業也不能因此就什麼都不處理。這條界線該怎麼劃，連法院判決彼此之間都各有側重的角度。</p>
   <p>本文從 4 個真實判決拆解法院認定的核心邏輯，並解析 2026 年 7 月 1 日起上路的職安法霸凌防治專章，企業的申訴、調查機制該怎麼準備。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、不法侵害的法律定義</h4>
   <p>依《<a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0060001" target="_blank" rel="noopener">職業安全衛生法</a>》第 6 條第 2 項規定，雇主對於執行職務因他人行為遭受身體或精神不法侵害，應採取必要的預防措施。白話來說：<b>不是員工「覺得」被霸凌就成立</b>，而是行為要符合特定構成要件，這也是為什麼同樣是主管要求加班、調職，有些被法院認定是合理管理，有些卻被認定是霸凌。</p>

   <h4>二、法院怎麼判斷「管理」跟「霸凌」的界線？四個核心要件</h4>
   <p>整理近期判決可以發現，法院認定不法侵害通常會檢視以下四個要件：</p>
   <table>
     <tr><th>要件</th><th>檢視重點</th></tr>
     <tr><td><b>是否有敵意或惡意</b></td><td>主管是否基於敵視、討厭、歧視等目的</td></tr>
     <tr><td><b>是否持續反覆</b></td><td>單次衝突或單次嚴厲管理，通常不容易構成霸凌</td></tr>
     <tr><td><b>是否逾越社會通念</b></td><td>行為是否超過一般職場可接受的程度</td></tr>
     <tr><td><b>是否與管理目的有關</b></td><td>若基於工作需求、稽核、績效、紀律調整，較可能被認定為管理權行使</td></tr>
   </table>

   <div class="tip-box tip-info">💡 案例整理：以下案例參考自林裕老師（性騷擾調查/職場霸凌調查專業人才）公開彙整的判決重點，案號已附上方便自行查閱原始判決，正式法律行動仍建議委請專業律師核對判決全文。</div>

   <table>
     <tr><th>案件</th><th>案件性質</th><th>判決結果</th><th>法院重點</th></tr>
     <tr><td>能元科技案<br><span style="color:var(--text3);font-size:.8rem">臺南高等行政法院 114重勞上1號</span></td><td>確認僱傭關係存在，雇主依勞基法第12條第1項第4款解僱</td><td>勞方敗訴，解僱合法</td><td>勞工持續拒絕 PIP 與合理調動，已破壞勞資信任；即使部分懲處有瑕疵，核心違規事實「情節重大」仍成立</td></tr>
     <tr><td>信義房屋案<br><span style="color:var(--text3);font-size:.8rem">臺北地方法院 114勞小1號</span></td><td>職場霸凌損害賠償</td><td>勞方敗訴，資方及主管免賠</td><td>搬運年鑑、催促簽呈等屬一般公務指派，未逾越合理範圍，不構成霸凌</td></tr>
     <tr><td>南亞科技案<br><span style="color:var(--text3);font-size:.8rem">新北地方法院 113訴232號</span></td><td>確認僱傭關係存在，雇主依勞基法第11條第5款資遣</td><td>勞方敗訴，資遣合法</td><td>不能勝任不只看能力不足，也包含「能做卻不做」的消極不作為；資方已多次輔導與調整，符合最後手段性</td></tr>
     <tr><td>公審決字案<br><span style="color:var(--text3);font-size:.8rem">115公審決字第000356號</span></td><td>公務員懲處爭議</td><td>復審駁回，申誡一次合法</td><td>霸凌不成立，不代表行為就合法；高聲咆嘯、摔公文、厲聲斥責、黃色笑話，仍屬言行失檢，可予懲處</td></tr>
   </table>

   <h4>三、不一定構成霸凌的管理權行使 vs 高風險行為</h4>
   <table>
     <tr><th>不一定構成霸凌（多屬管理權）</th><th>可能構成霸凌（高風險）</th></tr>
     <tr><td>✅ 要求員工提交報告</td><td>❌ 針對特定人長期羞辱</td></tr>
     <tr><td>✅ 催促簽呈或預算資料</td><td>❌ 公開貶低人格</td></tr>
     <tr><td>✅ 要求交出稽核資料</td><td>❌ 故意孤立、排擠</td></tr>
     <tr><td>✅ 要求配合 PIP</td><td>❌ 不合理加重工作</td></tr>
     <tr><td>✅ 調動部門或工作內容</td><td>❌ 用歧視、敵意語言對待</td></tr>
     <tr><td>✅ 對違規行為約談、懲處</td><td>❌ 申訴後報復懲處</td></tr>
   </table>

   <h4>四、7 月 1 日起，職安法「霸凌防治專章」上路了什麼？</h4>
   <p>過去不法侵害預防主要依附在《職業安全衛生法》第 6 條的概括規定，具體預防措施則寫在《<a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0060009" target="_blank" rel="noopener">職業安全衛生設施規則</a>》第 324-3 條這個行政層級的規則裡，並沒有明確規定企業的申訴、調查程序。2026 年 7 月 1 日起，職安法新增「霸凌防治專章」，把不法侵害預防正式拉到法律層級，並依企業規模課予分級義務：</p>
   <table>
     <tr><th>企業規模</th><th>新增義務</th></tr>
     <tr><td>10 人以上</td><td>應建立申訴管道</td></tr>
     <tr><td>30 人以上</td><td>應訂定預防措施（書面計畫）</td></tr>
     <tr><td>100 人以上</td><td>應設置調查委員會</td></tr>
   </table>
   <div class="tip-box tip-warn">⚠️ 新制上路後罰鍰金額大幅提高，企業若未依規定建立申訴、調查機制，最高罰鍰可達 450 萬元。具體條文編號待行政院公告施行版本確定後可能調整，建議上路前直接查閱《<a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0060001" target="_blank" rel="noopener">職業安全衛生法</a>》最新版本確認條號。</div>

   <h4>五、企業端標準處理流程（SOP）</h4>
   <img src="images/a4-sop-7steps.webp" alt="企業端標準處理流程 SOP 7步驟">
   <div class="notion-asset-caption">企業端標準處理流程（SOP）7 步驟</div>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <p>從這幾個判決可以看出一句貫穿全部案例的邏輯：<b>職場霸凌不是員工覺得委屈就成立，而是主管行為必須逾越合理管理界線</b>；但反過來，霸凌不成立也不代表行為就毫無問題，公審決字案就是最好的例子。</p>
   <p>7 月 1 日的修法把這條界線的責任更明確地交到企業手上——不是不能管理員工，而是管理行為要有合理理由、正當程序與完整紀錄。</p>
   <p>學會合法管理、理性管理、留痕管理，才能降低企業端的爭訟風險，同時也保護真正受到不法侵害的員工。</p>
   <div class="tip-box tip-info">📌 延伸閱讀：<a href="#" onclick="event.preventDefault();currentSection='articles-職安衛';currentArticle='a1';renderNav();renderMain();window.scrollTo(0,0);">事業單位的安全衛生人員配置怎麼算？</a></div>`},
  {id:'a1',date:'2026-06-15',cover:'images/a1-cover-godzilla.webp',tags:['職安衛','法規'],title:'事業單位的安全衛生人員配置怎麼算？',
   excerpt:'每次人數一變動就要重新查表算一次配置門檻，乾脆把規則整個拆開來看，順手做成系統，下次不用再重算。',
   body:`<img src="images/a1-cover-godzilla.webp" alt="職安衛人員配置怎麼算">
   <div class="notion-asset-caption">事業單位安全衛生人員配置示意圖</div>
   <p>每隔一段時間，HR 那邊就會丟一句「我們這個月又新增了幾個人，職安衛人員夠不夠？」過來。一開始我都是翻法規、查表、用 Excel 手動對照人數區間，算完才發現——上次算的版本早就過期了。後來乾脆把整套規則拆開來看一次，順手寫成系統，這篇就是拆解過程的筆記。</p>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章的重點</div>
   <ul>
     <li>事業單位先分類（第一類／第二類／第三類），分類依據是「行業風險」，不是公司大小</li>
     <li>同一類事業，人數區間不同，應配置的業務主管與管理人員也不同</li>
     <li>第一類事業 100 人是重要門檻（營造業以外）：要置甲種主管和管理員各 1 人，還要設專責一級管理單位</li>
     <li>第二類、第三類也有義務，只是門檻人數比較寬鬆，不是「風險低就不用管」</li>
     <li>規則文字很長，但拆成表格之後其實沒那麼可怕</li>
   </ul></div>

   <h4>一、先搞懂「事業單位分類」是怎麼分的</h4>
   <p>《職業安全衛生管理辦法》第 2 條依「危害風險」把事業分成第一類、第二類、第三類，各類包含哪些行業列在附表一。公司屬於哪一類，<strong>第一步是拿實際經營的行業去對照附表一</strong>，不是自己感覺風險高低，也不是看公司人數多寡。同一個人數規模，落在不同類別，配置義務完全不一樣。</p>

   <h4>二、三個類別分別長什麼樣子</h4>
   <table>
     <thead><tr><th>類別</th><th>風險定位</th><th>常見行業舉例</th></tr></thead>
     <tbody>
       <tr><td><strong>第一類</strong></td><td>顯著風險</td><td>多數製造業（如化學、金屬、電子零組件、食品）、營造業、礦業及土石採取業（鹽業除外）、運輸業、倉儲業、建材與燃料批發零售</td></tr>
       <tr><td><strong>第二類</strong></td><td>中度風險</td><td>農林漁牧業、部分製造業（如玻璃、藥品、成衣、印刷）、餐飲與旅館業、醫療保健服務業、修理服務業、綜合商品零售業</td></tr>
       <tr><td><strong>第三類</strong></td><td>低度風險</td><td>第一類、第二類以外的事業（如金融保險業、會計與律師事務所）</td></tr>
     </tbody>
   </table>
   <div class="tip">📍 同樣是 150 人的公司，第一類事業要配置的人員規格，會比第三類事業嚴格不少——分類錯了，後面全部算錯，建議對照附表一確認，不要憑感覺判斷。</div>

   <img src="images/a1-three-categories.webp" alt="第一類、第二類、第三類事業示意圖">
   <div class="notion-asset-caption">第一類（工廠）、第二類（零售與餐飲）、第三類（辦公室）事業示意圖</div>

   <h4>三、第一類事業：100 人是關鍵卡點</h4>
   <p>以下依《職業安全衛生管理辦法》附表二（115 年 6 月 29 日修正版），列出第一類事業中<strong>營造業以外</strong>至少應置的人員（營造業另有規定）：</p>
   <table>
     <thead><tr><th>勞工人數</th><th>至少應置</th></tr></thead>
     <tbody>
       <tr><td>未滿 30 人</td><td>丙種業務主管</td></tr>
       <tr><td>30 人以上未滿 100 人</td><td>乙種業務主管</td></tr>
       <tr><td><strong>100 人以上未滿 300 人</strong></td><td>甲種業務主管、職業安全衛生管理員各 1 人</td></tr>
       <tr><td>300 人以上未滿 500 人</td><td>甲種業務主管、職業安全（衛生）管理師、職業安全衛生管理員各 1 人</td></tr>
       <tr><td>500 人以上未滿 1000 人</td><td>甲種業務主管 1 人、管理師 1 人、管理員 2 人</td></tr>
       <tr><td>1000 人以上</td><td>甲種業務主管 1 人、管理師與管理員各 2 人以上</td></tr>
     </tbody>
   </table>
   <p>另外三個容易漏掉的規定：</p>
   <ul>
     <li>第 3 條把業務主管和管理人員合稱「管理人員」；第一類事業 100 人以上，所置管理人員應為專職</li>
     <li>第 2-1 條：第一類事業 100 人以上，應設直接隸屬雇主的專責一級管理單位</li>
     <li>第 3-1 條：第一類事業的製造業一級單位，100 人以上未滿 300 人要另置甲種業務主管 1 人；300 人以上再增置專職管理員</li>
   </ul>
   <p>人數一旦跨過某個門檻，規格就會往上跳一級——公司每次擴編，職安衛配置都要重新對一次表。</p>

   <h4>四、第二類事業：門檻比第一類寬</h4>
   <p>第二類事業至少應置：未滿 30 人丙種業務主管；30～未滿 100 人乙種；100～未滿 300 人甲種；300～未滿 500 人甲種主管與管理員各 1 人；500 人以上甲種主管、管理師、管理員各 1 人以上。300 人以上要有至少 1 人專職，並應設直接隸屬雇主的一級管理單位。</p>

   <h4>五、第三類事業：門檻最寬，但不是不用管</h4>
   <p>第三類事業至少應置：未滿 30 人丙種業務主管；30～未滿 100 人乙種；100～未滿 500 人甲種；500 人以上甲種主管與管理員各 1 人以上。門檻寬鬆不代表免責，一樣得照規定設置。</p>
   <div class="tip">📍 常見誤解：「我們是辦公室，不用管職安衛」。第三類事業一樣有配置義務，只是要求比第一類寬鬆。實際適用以全國法規資料庫的最新條文為準。</div>

   <p style="margin-top:24px">把這些區間整理成表格之後，其實邏輯不難，麻煩的是「每次人數變動、或不確定自己事業類別時都要重新查一次」。後來我把這套規則直接寫進「<a href="教育訓練與證照管理系統.html">教育訓練與證照管理系統</a>」工具裡——輸入事業類別與目前人數，系統會自動推算應配置的證照、人數與回訓週期，不用再每次翻法規對表。算是把這篇文章拆解的規則，變成可以重複使用的工具。</p>`},
  {id:'a2',date:'2026-06-10',cover:'images/a2-cover-godzilla.webp',tags:['ESG','溫室氣體'],title:'中小企業做溫室氣體盤查，第一步該從哪裡開始？範疇一、二、三全解析',
   excerpt:'完全沒接觸過溫盤的新手也能看懂：用「邊、源、算、報、查」五個字，帶你走一遍溫室氣體盤查的完整流程。',
   body:`<img src="images/a2-cover-godzilla.webp" alt="中小企業溫室氣體盤查 5步驟一次搞懂">
   <div class="notion-asset-caption">中小企業溫室氣體盤查「邊、源、算、報、查」5步驟</div>
   <p>每次客戶或主管問「我們公司要做溫室氣體盤查，要從哪裡開始」，我都看到對方臉上閃過一絲「這聽起來很麻煩」的表情。說實話，第一次聽到「範疇一、二、三」也覺得很難，但拆開來看，整個流程其實可以濃縮成 5 個字：<strong>邊、源、算、報、查</strong>。把這 5 個字記住，照順序做一遍，就是一次完整的溫盤。</p>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章的重點</div>
   <ul>
     <li>溫盤不是先算數字，是先「畫邊界」決定算誰的</li>
     <li>範疇一二三分別對應「自己排放」「外購能源」「價值鏈間接排放」</li>
     <li>核心公式只有一個：活動量 × 排放係數 = 排放量</li>
     <li>第一次盤查不用急著做外部查證，先把內部資料庫建起來最重要</li>
   </ul></div>

   <div class="step"><div class="num">邊</div><div><h4 style="margin-top:0">畫邊界 — 先決定「算誰的」</h4>
   <p>第一步不是去算數字，而是先決定「這次盤查要算哪些範圍」，叫做<strong>組織邊界</strong>（公司有哪些廠區、辦公室都算進來）與<strong>營運邊界</strong>（要算到範疇一、二，還是連範疇三都算）。</p>
   <div class="tip">💡 新手常見誤解：以為要把「全世界跟公司有關的碳排放」都算進來。其實第一次盤查通常只先抓組織邊界內、自己能直接掌握數據的部分（範疇一、二），範疇三可以之後再逐步擴大。</div></div></div>

   <div class="step"><div class="num">源</div><div><h4 style="margin-top:0">找排放源 — 公司哪裡會排碳？</h4>
   <p>畫完邊界後，要逐一列出邊界內有哪些「會排放溫室氣體的活動」，並依照國際通用的「範疇」分類：</p>
   <table>
     <thead><tr><th>範疇</th><th>定義</th><th>生活化比喻</th><th>常見例子</th></tr></thead>
     <tbody>
       <tr><td><strong>範疇一</strong></td><td>公司自己直接排放</td><td>自己的車自己加的油</td><td>公司自有車輛燃油、鍋爐燃燒、滅火器逸散</td></tr>
       <tr><td><strong>範疇二</strong></td><td>外購能源間接排放</td><td>家裡每月的電費單</td><td>外購電力、外購蒸氣／冷氣</td></tr>
       <tr><td><strong>範疇三</strong></td><td>價值鏈其他間接排放</td><td>買東西時，背後藏的碳足跡</td><td>員工通勤、商務出差、原物料採購、廢棄物處理</td></tr>
     </tbody>
   </table>
   <div class="tip">💡 新手小提醒：範疇一、二是「公司自己能控制」的部分，建議第一次盤查先把這兩塊做好做滿；範疇三項目多又難蒐集，可以排在進階階段再補。</div></div></div>

   <div class="step"><div class="num">算</div><div><h4 style="margin-top:0">算排放量 — 一個公式套到底</h4>
   <p>找到排放源後，計算方式幾乎都是同一個公式：</p>
   <p style="text-align:center;font-family:var(--mono);font-size:1.05rem;background:var(--bg3);padding:14px;border-radius:10px">活動量 × 排放係數 = 溫室氣體排放量（CO2e）</p>
   <p>用加油站比喻最好懂：「加了多少升油（活動量）」乘上「每升油會排多少碳（排放係數，環保署有公告固定數值）」，就等於這次加油實際排放的碳量。電費單也是同樣道理：用了多少度電，乘上台電的「電力排放係數」，就是這個月用電產生的碳排放。</p>
   <div class="tip">💡 排放係數不用自己估算，環境部「溫室氣體排放係數管理表」每年都會公告最新版本，直接查表代入公式即可。</div></div></div>

   <div class="step"><div class="num">報</div><div><h4 style="margin-top:0">報告登錄 — 讓數字正式生效</h4>
   <p>算出各排放源的數值後，要彙整成正式的「溫室氣體排放清冊報告」，並依規定登錄到主管機關指定的平台（如環境部溫室氣體排放量資訊平台），逾規定門檻的事業單位需依法申報。</p>
   <div class="tip">💡 即使公司目前還沒被強制要求申報，先建立內部報告格式與資料庫，未來法規擴大適用範圍或客戶要求 ESG 數據時就不會手忙腳亂。</div></div></div>

   <div class="step"><div class="num">查</div><div><h4 style="margin-top:0">第三方查驗 — 讓數字被外部相信</h4>
   <p>最後一步是請第三方驗證機構（如 SGS、BSI 等）依照 ISO 14064-1 等標準，對盤查結果進行查證，確認數據的計算邏輯與來源證據都經得起檢驗。</p>
   <p>查證後取得的「查驗聲明書」，是企業對外（客戶、投資人、主管機關）證明碳排放數據可信度的關鍵文件，也是申請碳權、迴應供應鏈查核時的必備材料。</p>
   <div class="tip">💡 第一次盤查不一定要馬上做外部查證，可以先完成內部盤查、累積 1～2 年數據後再尋求查證，逐步走完整套流程。</div></div></div>

   <p style="margin-top:24px">把「邊、源、算、報、查」這 5 個步驟走完一輪，就是一次完整的溫室氣體盤查。本系統的「<a href="溫室氣體盤查系統.html">溫室氣體盤查系統</a>」工具，已將範疇一～三的資料登錄與彙整介面準備好，協助企業從零開始逐步建立可追蹤的碳排放資料庫。</p>`},
  {id:'a3',date:'2026-06-01',cover:'images/a3-cover-godzilla.webp',tags:['AI','職安衛'],title:'用 AI 協助職安衛文件管理：從手動到自動化的轉變',
   excerpt:'說實話，職安衛最花時間的從來不是「懂法規」，而是「每個月重複對表」。把規則寫進系統之後，這件事終於不用再手動做了。',
   body:`<img src="images/a3-cover-godzilla.webp" alt="用AI協助職安衛文件管理：從手動到自動化的轉變">
   <div class="notion-asset-caption">職安衛文件管理：從手動比對到 AI 自動化的轉變</div>
   <p>講個老實話：職安衛這個工作，難的從來不是看懂法規條文，而是「每個月都要重複做一次同樣的比對」——這個人的證照是不是要到期了、這個月的會議紀錄誰還沒簽核、公司人數變動了配置夠不夠。一開始我也是滿桌子的證照清單、訓練紀錄、會議紀錄三個資料夾，外加一台快被我按壞的計算機，每次要查證照到期日都要把三個資料夾全部翻一遍。後來忍不住把整套邏輯寫成系統，這篇就是整理這段「從手忙腳亂到自動化」的轉變過程。</p>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章的重點</div>
   <ul>
     <li>職安衛的痛點不是「不懂法規」，而是「重複比對太耗時」</li>
     <li>把法規規則（門檻人數、回訓週期、訓練時數）寫成資料表，就能讓系統自動算</li>
     <li>從「人工查表」變成「輸入資料 → 系統跳出建議」，是這次自動化的核心轉變</li>
     <li>自動化不是取代判斷，是把「重複計算」的部分交出去，人力留給真正需要判斷的事</li>
   </ul></div>

   <h4>一、轉變前：三本資料夾、一台計算機、滿桌便利貼</h4>
   <p>轉變之前的日常大概是這樣：證照清單一本、訓練紀錄一本、會議紀錄一本，旁邊貼著「證照到期？」「訓練時數比對⋯」「會議紀錄誰還沒簽？」的便利貼提醒自己。職安衛日常會反覆碰到三件事——法規異動要比對、證照到期要追蹤、會議決議要持續追蹤執行進度。這些事情單獨看都不難，難的是「量大又重複」：人員一多、證照種類一多，光是對表就佔掉大半天，更別說還要記得每隔幾年法規會修一次，記憶力再好也扛不住。</p>

   <h4>二、轉變後：輸入資料，系統直接告訴你答案</h4>
   <p>後來的做法很單純：把職安衛規則拆成可以查表的資料，而不是記在自己腦子裡或散落在各個 Excel 分頁，例如：</p>
   <ul>
     <li>不同事業類別、不同人數區間，應配置的業務主管／管理人員等級（門檻規則）</li>
     <li>每種證照的回訓週期與初訓／回訓時數（時數規則）</li>
     <li>會議追蹤的待辦事項與結案狀態（流程規則）</li>
   </ul>
   <p>把這些規則寫進系統之後，使用情境就從「我要去查法規、算人數」變成「我輸入目前人數跟類別，系統直接告訴我需要哪些證照、什麼時候要回訓」。下面這張對照表，大概是這次轉變最直接的感受：</p>
   <table>
     <thead><tr><th>項目</th><th>手動管理時期</th><th>AI 自動化管理之後</th></tr></thead>
     <tbody>
       <tr><td>證照到期</td><td>翻證照清單，自己算還剩幾天</td><td>系統依到期日自動跳出「30 天後到期」提醒</td></tr>
       <tr><td>訓練時數</td><td>對著訓練紀錄本逐筆加總</td><td>進度條直接顯示「已完成 80%」，一眼看完</td></tr>
       <tr><td>會議追蹤</td><td>翻會議紀錄找誰還沒簽、哪些還沒結案</td><td>待辦事項／已結案狀態自動分類顯示</td></tr>
     </tbody>
   </table>
   <div class="tip">📍 這裡的「AI」不是指要多花錢買大模型 API，而是用簡單的規則引擎（if 人數在這個區間 → 配置這些人員）就能解決大部分日常重複比對的問題，成本反而低，這也是為什麼這套工具可以完全跑在瀏覽器裡，不需要額外的伺服器費用。</div>

   <h4>三、實際案例：證照回訓提醒怎麼運作</h4>
   <p>以「<a href="教育訓練與證照管理系統.html">教育訓練與證照管理系統</a>」這個工具為例：選擇證照項目後，系統會自動帶入該證照的初訓時數與回訓週期，新增紀錄時也會自動算出下次回訓日，並依「即將到期」「已過期」分類提醒——不用再靠人工記憶或另開提醒表，更不用在桌上貼滿便利貼。</p>

   <h4>四、自動化不是偷懶，是把腦力留給真正需要判斷的事</h4>
   <p>這套轉變最讓我有感的地方，其實不是「省了多少時間」，而是發現自己終於不用把腦容量耗在「記得要去查表」這件事上。法規條文怎麼解讀、員工的個案怎麼處理，這些才是真正需要人去判斷的事；至於「這個人的證照還有幾天到期」，本來就不該占用人腦的記憶體。</p>

   <p style="margin-top:24px">這也是本作品集所有工具背後共同的設計理念：把「規則」寫進系統，把「重複的計算與比對」交給工具，人力留下來處理真正需要判斷與溝通的事情。法規不會自己變簡單，但至少對表這件事，可以不用再靠人腦了。</p>`},
  {id:'a5',date:'2026-07-14',cover:'images/a5-cover-godzilla.webp',tags:['AI'],title:'從認識到打造：手把手教你做出屬於自己的 Claude Skill',
   excerpt:'很多人以為「跟 AI 一直重複貼一樣的指令」就是極限，其實不用。這篇整理 Claude Skills 的觀念與建立方法，從「這是什麼」到「動手做一個」，5 個步驟帶你打造屬於自己的 AI 工作技能包。',
   body:`<img src="images/a5-cover-godzilla.webp" alt="從認識到打造：手把手教你做出屬於自己的 Claude Skill">
   <div class="notion-asset-caption">從「認識 Skills」到「打造第一個 Skill」的完整路徑</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>Skill 到底是什麼、跟你平常「複製貼上同一段指令」有什麼本質上的不同</li>
     <li>一個 Skill 資料夾長怎樣、SKILL.md 裡最重要的幾個欄位是什麼</li>
     <li>從零開始，5 個步驟做出你自己的第一個 Skill</li>
     <li>個人 / 專案 / 外掛三種存放位置怎麼選</li>
     <li>一個貼近職安衛場景的實戰範例，以及新手最常踩的雷</li>
   </ul></div>

   <p>我自己每天用 Claude Code 做的事很雜：早上拉 Notion 行程、整理會議紀錄、分析股票、把學習內容存成 Obsidian 知識卡。這些事情如果每次都要重新打一次落落長的指令，光打字就先累了。後來全部改用 Skills 處理——現在只要說一句「今天行程」，背後一整套「去哪個資料庫抓資料、怎麼分類、怎麼寫回去」的流程就自動跑完。這篇文章想把「認識 Skills」到「自己動手做一個」的完整路徑整理出來，不需要寫程式背景也能跟著做。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、Skill 到底是什麼？跟「貼一樣的指令」差在哪</h4>
   <p>最直覺的理解：<b>Skill 就是把你重複交代 AI 的做事方法，寫成一份說明書存起來</b>。之後 AI 遇到符合情境的請求，會自己去把這份說明書叫出來讀一遍再開始做事，你不用每次重新解釋一遍「要注意什麼、順序是什麼、格式要長怎樣」。</p>
   <p>官方文件給的判斷標準很實用：<b>當你發現自己一直把同一段指令、checklist 或流程貼進對話框，或是專案說明檔裡有一整段其實是「流程」而不是「事實」，那就是該做成 Skill 的時候了。</b></p>
   <table>
     <thead><tr><th>比較項目</th><th>一直複製貼上指令</th><th>做成 Skill</th></tr></thead>
     <tbody>
       <tr><td>存放位置</td><td>散落在對話紀錄、備忘錄裡，事後很難找</td><td>固定存成資料夾裡的一份檔案，隨時可查、可改</td></tr>
       <tr><td>觸發方式</td><td>每次都要自己想起來、自己貼</td><td>AI 讀到相關請求時「自動」想到並套用</td></tr>
       <tr><td>耗費資源</td><td>每次對話都要重打一次，佔用當次輸入</td><td>不用的時候完全不佔資源，要用才載入（progressive disclosure）</td></tr>
       <tr><td>可攜性</td><td>只活在你腦子或某個人的習慣裡</td><td>可以整包分享給別人、放進專案跟團隊共用</td></tr>
     </tbody>
   </table>
   <div class="tip">💡 用一句話記住差別：Prompt 是「這一次」的臨時指令，Skill 是「以後每一次」都能重複使用的能力包。</div>

   <h4>二、一個 Skill 長什麼樣子：資料夾結構與關鍵欄位</h4>
   <p>每個 Skill 其實就是一個資料夾，裡面至少要有一份 <code>SKILL.md</code>，其他檔案都是選配：</p>
   <pre style="background:var(--bg3);padding:14px;border-radius:10px;overflow-x:auto;font-family:var(--mono);font-size:.85rem;line-height:1.7">my-skill/
├── SKILL.md          ← 必要，主要說明書
├── template.md        ← 選配，要填的範本
├── scripts/
│   └── build.py        ← 選配，AI 可以直接執行的腳本
└── reference.md        ← 選配，較長的參考資料，需要時才載入</pre>
   <p><code>SKILL.md</code> 檔案本身分兩段：最上面用 <code>---</code> 包起來的是 YAML 設定區（frontmatter），下面才是實際要 AI 遵守的說明文字。新手先記住這幾個欄位就夠用：</p>
   <table>
     <thead><tr><th>欄位</th><th>用途</th><th>新手建議</th></tr></thead>
     <tbody>
       <tr><td><b>name</b></td><td>顯示名稱，不填就用資料夾名稱</td><td>可以先不填</td></tr>
       <tr><td><b>description</b></td><td>AI 判斷「什麼時候該用這個 Skill」的依據</td><td>一定要寫，而且要具體，寫清楚適用情境與關鍵字</td></tr>
       <tr><td><b>disable-model-invocation</b></td><td>設 true 代表 AI 不會自己觸發，只有你打指令才會跑</td><td>會寄信、部署、刪東西這類有副作用的動作，一定要設 true</td></tr>
       <tr><td><b>allowed-tools</b></td><td>這個 Skill 執行時可以免詢問直接使用的工具</td><td>不確定就先不填，讓系統照預設權限詢問</td></tr>
       <tr><td><b>argument-hint</b></td><td>輸入指令時顯示的提示文字，例如 [issue-number]</td><td>需要帶參數的 Skill 才需要</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-info">💡 唯一真正建議一定要寫的欄位只有 <code>description</code>。它會常駐在 AI 的判斷依據裡，寫得越具體、越貼近你平常會講的話，AI 越容易在對的時機自動叫出這個 Skill。</div>

   <h4>三、動手做：5 個步驟打造你的第一個 Skill</h4>
   <img src="images/a5-5steps-godzilla.webp" alt="從重複到自動化的 5 步驟" style="max-width:100%;border-radius:12px;margin:12px 0 20px">

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 1</span>想清楚要解決哪個「重複性工作」</div>
   <p>不是所有事情都值得做成 Skill。先問自己：這件事我是不是一個月內至少重複做了 3 次以上，而且每次的步驟、格式、注意事項都差不多？例如「整理會議紀錄成固定格式」「查行程並更新進度表」都很適合；但只做一次的事，直接對話講清楚就好，不用特地包裝成 Skill。</p>
   <div class="step-done">✅ 完成：你已經有一個明確、會反覆發生的目標任務</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 2</span>建立 Skill 資料夾</div>
   <p>個人使用最簡單的做法，是放在個人資料夾裡，所有專案都能共用：</p>
   <pre style="background:var(--bg3);padding:14px;border-radius:10px;overflow-x:auto;font-family:var(--mono);font-size:.85rem">mkdir -p ~/.claude/skills/我的skill名稱</pre>
   <div class="step-done">✅ 完成：資料夾已經建好，等著放進說明書</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 3</span>寫 SKILL.md：把你的做事方法交代清楚</div>
   <p>在資料夾裡新增 <code>SKILL.md</code>，上半段填 frontmatter，下半段用條列的方式，把「遇到這種情境時，該照什麼順序做、格式要長怎樣」寫下來，就像在教一位新來的同事做事一樣：</p>
   <pre style="background:var(--bg3);padding:14px;border-radius:10px;overflow-x:auto;font-family:var(--mono);font-size:.85rem;line-height:1.7">---
description: 整理會議逐字稿成結構化紀錄。當使用者貼上會議內容
  或說「幫我整理會議」時使用。
---

## 你的任務
把使用者貼上來的會議內容，整理成以下格式：

1. 會議主題與日期
2. 決議事項（條列）
3. 待辦事項（含負責人、截止日）
4. 需要追蹤的風險或未決議事項

語氣簡潔，不要逐字翻譯，抓重點就好。</pre>
   <div class="step-done">✅ 完成：AI 現在知道「遇到這種情境該怎麼做」</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 4</span>實際測試觸發</div>
   <p>寫完之後，用兩種方式驗證都可以正常運作：</p>
   <ul>
     <li><b>讓 AI 自動判斷</b>：直接講一句符合情境的話，例如「幫我整理這份會議紀錄」，看 AI 會不會自己叫出這個 Skill</li>
     <li><b>直接手動指定</b>：輸入 <code>/我的skill名稱</code> 直接觸發，確認內容跑起來沒問題</li>
   </ul>
   <div class="step-done">✅ 完成：確認 Skill 真的能被叫出來，而且輸出符合你要的格式</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 5</span>依實際使用情況微調</div>
   <p>第一版通常不會一次到位。如果發現該觸發的時候沒觸發，通常是 <code>description</code> 寫得不夠具體，補上你平常真的會講的關鍵字就好；如果內容跑出來的格式不對，就直接回去改 SKILL.md 的說明文字，不需要重啟，改完馬上生效。</p>
   <div class="step-done">✅ 完成：你已經走完一輪「建立 → 測試 → 調整」，這個 Skill 正式可以長期使用了</div></div>

   <h4>四、存放位置怎麼選？</h4>
   <p>同一份 Skill 放的位置不同，能用的範圍也不同：</p>
   <table>
     <thead><tr><th>存放位置</th><th>路徑</th><th>誰能用</th></tr></thead>
     <tbody>
       <tr><td><b>個人</b></td><td><code>~/.claude/skills/</code></td><td>你自己所有專案都能用，最適合個人日常工作流程</td></tr>
       <tr><td><b>專案</b></td><td><code>.claude/skills/</code>（放在專案資料夾裡）</td><td>只有這個專案能用，適合跟團隊一起共用、一起進版控</td></tr>
       <tr><td><b>外掛（Plugin）</b></td><td>打包成 plugin 分享</td><td>可以發布出去讓其他人安裝使用</td></tr>
     </tbody>
   </table>
   <div class="tip">💡 剛開始不用想太多，先全部放個人資料夾練手感；等到某個 Skill 已經穩定、而且是團隊共用的流程，再考慮搬進專案資料夾一起進版控。</div>

   <h4>五、實戰範例：做一個「職安衛週報」Skill</h4>
   <p>用一個貼近職安衛工作的例子收尾。假設你每週都要把「本週稽核結果、教育訓練進度、待改善事項」彙整成固定格式的週報，可以這樣寫：</p>
   <pre style="background:var(--bg3);padding:14px;border-radius:10px;overflow-x:auto;font-family:var(--mono);font-size:.85rem;line-height:1.7">---
description: 產出職安衛週報。當使用者說「幫我做這週的職安衛週報」
  或「整理本週稽核與訓練進度」時使用。
disable-model-invocation: true
---

## 你的任務
向使用者索取以下三項本週資料（若使用者已提供則直接使用）：
1. 稽核結果（含缺失項目與改善期限）
2. 教育訓練完成進度
3. 待改善事項與負責人

整理成以下固定格式的週報：
- 標題：{年月日} 職安衛週報
- 一、本週稽核重點
- 二、教育訓練進度
- 三、待改善事項追蹤表（負責人／期限／狀態）
- 四、下週工作重點

語氣正式，適合直接寄給主管。</pre>
   <p>特別注意這裡把 <code>disable-model-invocation</code> 設成 <code>true</code>——週報通常是要主動觸發、確認資料沒問題才送出的動作，不太適合讓 AI 自己「覺得時機到了」就自動生成，這也是下一段要提醒的重點。</p>

   <h4>六、新手最常踩的雷</h4>
   <div class="tip-box tip-warn">⚠️ <b>有副作用的動作，一定要設 disable-model-invocation: true。</b>寄信、部署、刪除資料這類做了就很難復原的事，不要讓 AI 自己判斷「時機到了」就觸發，一定要改成你手動打指令才會跑，才不會在你還沒確認資料的時候就搶先送出去。</div>
   <div class="tip-box tip-warn">⚠️ <b>description 寫得太籠統，AI 根本不會想到要用它。</b>「這是一個很好用的工具」這種描述沒有任何幫助，要具體寫出「什麼情境」「使用者可能會怎麼講」，關鍵字要跟你平常說話的方式一致。</div>
   <div class="tip">💡 內容不用一次寫到完美，SKILL.md 本來就是「用著改、改著用」的東西，先求有再求好，用個兩三次之後再回頭優化最快。</div>

   <p style="margin-top:24px">把重複的工作流程寫成 Skill，本質上跟本作品集其他工具背後的想法是同一件事：<b>把「規則」與「流程」交給系統記住，人力留給真正需要判斷的事</b>。之前在〈用 AI 協助職安衛文件管理〉那篇提過，職安衛最耗時間的從來不是懂法規，而是重複對表；Skills 則是把這個邏輯往前推一步——連「怎麼對表」這個做事方法本身，都可以直接寫成一份說明書交給 AI 記住。從今天開始，找一件你這週已經重複做第三次的事，把它寫成你的第一個 Skill 吧。</p>`},

  {id:'a6',date:'2026-08-04',cover:'images/a6-cover-godzilla.webp',tags:['職安衛','法規','化學品'],title:'化學品到底危不危險？看懂 GHS 分類與 SDS 安全資料表，一次搞懂危害通識',
   excerpt:'工廠裡的那桶丙酮到底有多危險？答案就藏在瓶子上的象形圖和一份 16 頁的 SDS 裡。本文帶你看懂 GHS 三大危害分類、9 種象形圖的意義，以及 SDS 現場最實用的四節，讓危害通識不再只是教育訓練上的過場。',
   body:`<img src="images/a6-cover-godzilla.webp" alt="GHS 分類與 SDS 安全資料表危害通識">
   <div class="notion-asset-caption">看懂標示、讀懂 SDS，化學品危害一目了然</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>GHS 是什麼、台灣法規從哪一年開始採用、法源在哪裡</li>
     <li>三大危害分類（物理性／健康／環境）各自包含哪些危害</li>
     <li>9 種 GHS 象形圖看到就要知道代表什麼風險</li>
     <li>SDS 16 節中現場最實用的四節怎麼讀</li>
     <li>入廠前、現場作業中、教育訓練時，三個時間點的實務確認清單</li>
   </ul></div>

   <p>先從一個具體情境開始：你走進廠房，架上放著一桶標示「丙酮（Acetone）」的容器，旁邊有個火焰狀的橘色菱形圖示、一個骷髏頭、還有「危險」兩個字。這三樣東西，加上夾在架上的那份安全資料表（SDS），就是你判斷「這個化學品有多危險、我要怎麼保護自己」的全部資訊來源。問題是：大多數人看了等於沒看。</p>
   <p>GHS 和 SDS 不是只拿來貼在牆上讓稽核拍照的。它們是真正的操作工具——前提是你看得懂。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、GHS 是什麼？台灣從什麼時候開始採用</h4>
   <p>GHS 全稱「全球化學品統一分類及標示制度（Globally Harmonized System）」，是聯合國推動的國際標準，目的是讓全世界對化學品危害的分類邏輯和標示方式一致，不管是日本出口的溶劑還是台灣在地生產的清潔劑，看到象形圖的人都能理解同一個意思。</p>
   <p>台灣的法源是《<a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0060041" target="_blank" rel="noopener">危害性化學品標示及通識規則</a>》（職業安全衛生法授權子法），自民國 105 年（2016 年）起全面採用 <b>GHS 第四版格式</b>，也就是現行的 CNS 15030 系列標準。雇主對於具有危害性的化學品，有義務依規則完成標示與提供 SDS，若未依規定標示，最高可處 NT$30 萬元罰鍰。</p>

   <img src="images/a6-ghs-godzilla.webp" alt="GHS 9種化學品危害象形圖對照" style="max-width:100%;border-radius:12px;margin:12px 0 20px">
   <div class="notion-asset-caption">GHS 9 種危害象形圖——辨識危害，預防風險，保護自己</div>

   <div class="tip-box tip-info">💡 <b>GHS 與 CNS 15030 的關係</b>：GHS 是聯合國發布的國際制度框架，CNS 15030 是台灣經濟部標準局根據 GHS 制定的國家標準，兩者架構高度一致，差別在於 CNS 15030 的中文化與部分本地化調整。實務上只需要依照「危害性化學品標示及通識規則」的規定執行即可。</div>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>二、GHS 三大危害分類</h4>
   <p>GHS 把化學品危害拆成三個大類，每個大類底下再細分不同的危害類型和級別（Class & Category）。級別數字越小，代表危害程度越高（第 1 級最嚴重）。</p>

   <table>
     <thead><tr><th>大類</th><th>包含危害類型（舉例）</th><th>常見例子</th></tr></thead>
     <tbody>
       <tr><td><b>物理性危害</b><br><span style="font-size:13px;color:var(--text3)">Physical Hazards</span></td><td>易燃液體、易燃氣體、爆炸物、氧化性液體、加壓氣體、自反應物質、自燃液體等 16 類</td><td>丙酮（易燃液體第 2 級）、乙炔（易燃氣體）、雙氧水（氧化性液體）</td></tr>
       <tr><td><b>健康危害</b><br><span style="font-size:13px;color:var(--text3)">Health Hazards</span></td><td>急毒性、皮膚腐蝕／刺激、嚴重眼睛損傷、皮膚過敏、致癌性、生殖毒性、特定標的器官毒性等 10 類</td><td>鹽酸（皮膚腐蝕）、苯（致癌性第 1A 類）、二氧化矽粉塵（特定標的器官毒性）</td></tr>
       <tr><td><b>環境危害</b><br><span style="font-size:13px;color:var(--text3)">Environmental Hazards</span></td><td>危害水環境（急性及慢性）、危害臭氧層 2 類</td><td>部分溶劑、界面活性劑（水環境急性危害）</td></tr>
     </tbody>
   </table>

   <p>以丙酮為例，它的危害分類是：物理性危害（易燃液體 第2級）+ 健康危害（眼睛刺激 第2級、特定標的器官毒性 第3級）。這也是為什麼丙酮桶上同時出現火焰和驚嘆號兩個象形圖。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>三、9 種 GHS 象形圖，看到就要懂</h4>
   <p>GHS 象形圖是紅色邊框的白底菱形，裡面的黑色符號代表不同的危害類型。現行共有 9 種，對應到不同的危害大類：</p>

   <table>
     <thead><tr><th>象形圖</th><th>危害意涵</th><th>對應常見物質</th></tr></thead>
     <tbody>
       <tr><td>🔥 火焰</td><td>易燃液體、氣體、固體；自燃物質；自反應物質</td><td>丙酮、甲醇、乙醚</td></tr>
       <tr><td>💥 爆炸彈</td><td>爆炸物、自反應物質（部分）、有機過氧化物（部分）</td><td>硝化甘油、TNT</td></tr>
       <tr><td>🔴 火焰圓圈</td><td>氧化性氣體、液體、固體</td><td>雙氧水高濃度、氯氣</td></tr>
       <tr><td>🟤 氣瓶</td><td>加壓氣體（壓縮氣體、液化氣體）</td><td>氮氣鋼瓶、CO₂滅火鋼瓶</td></tr>
       <tr><td>⚗️ 腐蝕</td><td>皮膚腐蝕、金屬腐蝕</td><td>鹽酸、硫酸、氫氧化鈉</td></tr>
       <tr><td>☠️ 骷髏頭</td><td>急毒性 第1-3級（高度危險）</td><td>氰化鉀、高濃度甲醇</td></tr>
       <tr><td>❗ 驚嘆號</td><td>急毒性第4級、皮膚／眼睛刺激、皮膚過敏、麻醉性</td><td>丙酮（眼睛刺激）、部分清潔劑</td></tr>
       <tr><td>🫁 健康危害</td><td>致癌性、生殖毒性、呼吸道過敏、特定標的器官毒性（嚴重）</td><td>苯、石棉、甲醛</td></tr>
       <tr><td>🐟 環境</td><td>危害水環境（急性或慢性）</td><td>部分有機溶劑、農藥</td></tr>
     </tbody>
   </table>

   <div class="tip-box tip-warn">⚠️ <b>驚嘆號≠不危險</b>：很多人看到驚嘆號覺得「還好，不是骷髏頭」，但驚嘆號對應的皮膚過敏、眼睛刺激、麻醉性，在長期接觸或高濃度暴露下一樣會造成職業傷病。象形圖的危害級別要搭配 SDS 第 2 節一起讀，才知道實際嚴重程度。</div>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>四、警示語與危害警示訊息</h4>
   <p>標示上除了象形圖，還有兩個關鍵要素：</p>
   <ul style="margin:10px 0 16px 20px;line-height:2">
     <li><b>警示語（Signal Word）</b>：只有兩種——「<b>危險</b>」（Danger）代表較嚴重的危害等級；「<b>警告</b>」（Warning）代表較低等級。同一個化學品若有多個危害，取最嚴重的那個警示語。</li>
     <li><b>危害警示訊息（H-codes，Hazard Statements）</b>：如 H225 代表「高度易燃液體及蒸氣」、H336 代表「可能導致昏睡或眩暈」。丙酮通常同時帶 H225 + H319 + H336 三個 H-code。</li>
   </ul>
   <p>這些 H-code 不是隨便寫的——它們直接連結到 SDS 第 2 節的危害辨識，知道 H-code 就等於知道去 SDS 哪裡找防護重點。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>五、SDS 安全資料表：16 節的結構</h4>
   <img src="images/a6-sds-godzilla.webp" alt="SDS 安全資料表 16節結構" style="max-width:100%;border-radius:12px;margin:12px 0 20px">
   <div class="notion-asset-caption">SDS 共 16 節，第 2、4、7、8 節是現場最實用的四節</div>
   <p>SDS（Safety Data Sheet，舊稱 MSDS）是化學品的「使用說明書 + 緊急應變指南」，由製造商或進口商提供，法定要求提供中文版。16 節的架構如下：</p>

   <table>
     <thead><tr><th>節次</th><th>內容</th><th>重要性</th></tr></thead>
     <tbody>
       <tr><td>第 1 節</td><td>化學品與廠商資料</td><td>確認是否與容器標示一致</td></tr>
       <tr><td><b>第 2 節</b></td><td><b>危害辨識</b></td><td>⭐ 現場必讀</td></tr>
       <tr><td>第 3 節</td><td>成分辨識資料</td><td>混合物時確認各成分</td></tr>
       <tr><td><b>第 4 節</b></td><td><b>急救措施</b></td><td>⭐ 現場必讀</td></tr>
       <tr><td>第 5 節</td><td>滅火措施</td><td>消防演練、緊急應變</td></tr>
       <tr><td>第 6 節</td><td>洩漏緊急處理</td><td>事故應變</td></tr>
       <tr><td><b>第 7 節</b></td><td><b>安全處置與儲存</b></td><td>⭐ 現場必讀</td></tr>
       <tr><td><b>第 8 節</b></td><td><b>暴露預防措施</b></td><td>⭐ 現場必讀</td></tr>
       <tr><td>第 9 節</td><td>物理及化學性質</td><td>閃火點、沸點等工程控制參考</td></tr>
       <tr><td>第 10 節</td><td>安定性及反應性</td><td>儲存不相容物質確認</td></tr>
       <tr><td>第 11 節</td><td>毒性資料</td><td>職業傷病評估</td></tr>
       <tr><td>第 12 節</td><td>生態資料</td><td>環境法規合規</td></tr>
       <tr><td>第 13 節</td><td>廢棄處置方法</td><td>廢棄物申報</td></tr>
       <tr><td>第 14 節</td><td>運送資料</td><td>危險物品運輸</td></tr>
       <tr><td>第 15 節</td><td>法規資料</td><td>確認適用管制法規</td></tr>
       <tr><td>第 16 節</td><td>其他資料</td><td>版本日期、修訂記錄</td></tr>
     </tbody>
   </table>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>六、現場最實用的四節，這樣讀</h4>

   <p><b>第 2 節：危害辨識</b><br>
   這節會列出所有 GHS 分類結果、象形圖、警示語、H-code，還有「其他危害」補充說明。讀這節的目的是快速確認：這個化學品的主要危害是什麼、嚴重程度幾級。以丙酮為例，這節應該看到「易燃液體 第2級」、「眼睛刺激物 第2級」、「特定標的器官毒性 第3級（中樞神經）」。</p>

   <p><b>第 4 節：急救措施</b><br>
   按照暴露途徑分成四個子項：吸入、皮膚接觸、眼睛接觸、食入。緊急應變時不用全部讀完，直接找對應的暴露途徑。丙酮大量吸入的急救措施是「移到新鮮空氣處，若呼吸困難給予氧氣，若不呼吸進行人工呼吸，立即就醫」。這節要在事故發生「之前」讀熟，不是出事了才翻。</p>

   <p><b>第 7 節：安全處置與儲存</b><br>
   涵蓋操作時的防護措施（通風要求、靜電接地、禁止明火）和儲存條件（溫度上限、不相容物質、容器材質要求）。易燃溶劑在這節通常會要求「遠離熱源和點火源、儲存於通風良好且防爆的場所、與氧化劑分開儲存」。這節是職安衛法規鑑別時「製程安全管理」面向的重要依據。</p>

   <p><b>第 8 節：暴露預防措施</b><br>
   這節有兩個關鍵資料：<b>容許暴露標準（PEL/OEL）</b>和<b>個人防護設備（PPE）規格</b>。丙酮的法定 8 小時時量平均容許濃度（TWA）是 750 ppm，如果你的廠房沒有裝通風設備、作業人員又沒戴有機氣體濾毒罐，光是氣味讓人頭暈就代表可能已經超標。PPE 欄位會指定手套材質（如丁腈橡膠、氯丁橡膠而非普通橡膠手套），買錯材質等於沒戴。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>七、三個時間點的實務確認清單</h4>

   <div class="tip-box tip-goal">🎯 把以下清單印出來貼在化學品倉庫門口，或做成現場教育訓練的確認表。</div>

   <p><b>① 入廠前／採購新化學品時</b></p>
   <ul style="margin:8px 0 16px 20px;line-height:2">
     <li>確認供應商是否提供最新版 SDS（SDS 應在第 16 節載明版本日期）</li>
     <li>確認 SDS 是中文版，且版本不超過 5 年（法規修訂或製程改變時應更新）</li>
     <li>核對容器標示的危害分類是否與 SDS 第 2 節一致</li>
     <li>確認儲存條件（第 7 節）與現有倉儲設施是否相符</li>
   </ul>

   <p><b>② 現場作業前</b></p>
   <ul style="margin:8px 0 16px 20px;line-height:2">
     <li>確認現場標示完整（象形圖、警示語、化學品名稱）且與 SDS 一致</li>
     <li>對照第 8 節確認 PPE 規格：手套材質、呼吸防護是否正確</li>
     <li>確認通風設備正常運作（對照第 7 節的通風要求）</li>
     <li>確認急救設備位置與第 4 節的急救措施一致（如洗眼站距離）</li>
   </ul>

   <p><b>③ 新進人員教育訓練</b></p>
   <ul style="margin:8px 0 16px 20px;line-height:2">
     <li>教導員工如何從象形圖判斷危害類型</li>
     <li>示範如何快速查閱 SDS 第 4 節（急救措施）和第 8 節（PPE 規格）</li>
     <li>定期盤點現場所有化學品，確認每一種都有對應且有效的 SDS</li>
   </ul>

   <div class="tip-box tip-info">💡 <b>法規提醒</b>：依《危害性化學品標示及通識規則》第 17 條，雇主應確保作業場所所使用危害性化學品均有對應的安全資料表，並置於工作場所容易取得的地方。SDS 遺失或過期未更新，在職安衛稽查時都是常見的缺失項目。</div>

   <p style="margin-top:24px">GHS 和 SDS 這兩套工具，用意從來不是讓你把 16 頁全背起來——而是讓你在「需要的時間點」知道去哪裡找對的資訊。現場出事時，不會有時間重新翻規定；但如果平時教育訓練做得紮實，員工知道「吸入了看第 4 節、要買手套看第 8 節、儲存條件看第 7 節」，這份文件的價值才真正發揮出來。下次拿到一份新化學品，試著從象形圖開始讀，再對到 SDS 的危害辨識——不用 5 分鐘，你就知道它的底細了。</p>`},
  {id:'a7',date:'2026-11-15',cover:'images/a7-cover-godzilla.webp',tags:['iPAS','AI'],title:'我在同一種題型跌倒了 9 次：輸出層該接 Sigmoid 還是 Softmax？',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，我的錯題本第一名是「輸出層與損失函數搭配」。這篇整理我最後用的三步驟判斷線：先問答案長什麼樣子，再問激活是誰做的，考場上照著走就不會選錯。',
   body:`<img src="images/a7-cover-godzilla.webp" alt="輸出層該接哪一個？Sigmoid 可複選、Softmax 單選">
   <div class="notion-asset-caption">Sigmoid 是每題各自打勾的是非題，Softmax 是只能挑一個的單選題</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>輸出層到底該接 Sigmoid、Softmax，還是什麼都不接</li>
     <li>哪些損失函數「已經幫你做好激活」，再接一次就重複了</li>
     <li>Keras 的 <code>from_logits=True／False</code> 到底在講什麼</li>
     <li>一條三步驟的判斷線，考場上照著走就不會選錯</li>
   </ul></div>

   <p>準備 iPAS AI 應用規劃師中級科目三的那幾個月，我有一本錯題本。考完回頭統計，有編號的錯題一共 108 筆，排第一名的題型是「輸出層與損失函數搭配」，光這一種就佔了 9 筆。</p>
   <p>更尷尬的是，這 9 筆錯的幾乎是同一件事：把多標籤配成 Softmax，或是損失函數明明已經內建激活，我又在輸出層多接一層。每次看完解析都覺得懂了，隔幾天換個包裝又錯。</p>
   <p>我不是工程師出身，所以這篇不講數學推導，只講我最後是怎麼把這題型「判斷流程化」的。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、先搞懂兩個主角：Sigmoid 和 Softmax 差在哪</h4>
   <p>兩個都是把模型算出來的原始分數變成「機率」，差別在<b>各類之間有沒有互相牽制</b>。</p>
   <table>
     <thead><tr><th>比較項目</th><th>Sigmoid</th><th>Softmax</th></tr></thead>
     <tbody>
       <tr><td>生活比喻</td><td>是非題：每一題各自打勾或打叉</td><td>單選題：四個選項只能挑一個</td></tr>
       <tr><td>各類機率加總</td><td>不一定是 1，每類各算各的</td><td>一定是 1，一類變高其他就變低</td></tr>
       <tr><td>適合的任務</td><td>二元分類、多標籤分類</td><td>互斥的多類別分類</td></tr>
       <tr><td>例子</td><td>這張 X 光片有沒有肺炎？有沒有積水？</td><td>這朵花是玫瑰、百合還是向日葵？</td></tr>
     </tbody>
   </table>
   <div class="tip">💡 一句話記住：<b>答案可以複選用 Sigmoid，只能單選用 Softmax。</b></div>

   <h4>二、我最常掉的第一個坑：多標籤配成 Softmax</h4>
   <p>題目長這樣：一張 X 光片要同時判斷有沒有肺炎、積水、結節，三種可以同時出現。</p>
   <p>我看到「3 類」就反射選 Softmax。錯。</p>
   <p>Softmax 會讓三類的機率加起來等於 1。如果病人同時有肺炎和積水，兩個都該是高機率，Softmax 卻逼它們互搶，肺炎 0.5、積水 0.5，看起來兩個都不確定。</p>
   <table>
     <thead><tr><th>題目的說法</th><th>任務類型</th><th>輸出層</th></tr></thead>
     <tbody>
       <tr><td>有沒有、是不是（只有一個答案，兩種結果）</td><td>二元分類</td><td>1 個輸出＋Sigmoid</td></tr>
       <tr><td>多選一、互斥、只屬於其中一類</td><td>多類別分類</td><td>類別數個輸出＋Softmax</td></tr>
       <tr><td>可以同時成立、可複選、多個標籤</td><td>多標籤分類</td><td>標籤數個輸出＋Sigmoid</td></tr>
       <tr><td>預測價格、溫度、時間這種數值</td><td>迴歸</td><td>1 個輸出，不接激活</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 不要數「有幾類」，要問「能不能同時成立」。3 類互斥用 Softmax，3 個標籤可複選用 Sigmoid，數字一樣、答案相反。</div>

   <h4>三、第二個坑：損失函數已經幫你做了，你又做一次</h4>
   <p>這個坑我掉得更多次。有些損失函數「裡面已經包含激活」，這時輸出層要直接給原始分數（英文叫 logits），不能再接 Sigmoid 或 Softmax。</p>
   <p>可以想成洗衣機：有些機型內建烘乾，你洗完又拿去烘一次，衣服就縮水了。</p>
   <img src="images/a7-laundry-godzilla.webp" alt="洗完又烘一次，衣服就縮水了：損失函數已內建激活，輸出層不要再接">
   <div class="notion-asset-caption">損失函數已經內建激活，輸出層再接一次，就像洗衣機內建烘乾還拿去再烘</div>
   <table>
     <thead><tr><th>框架</th><th>損失函數寫法</th><th>裡面有內建激活嗎</th><th>輸出層要自己接嗎</th></tr></thead>
     <tbody>
       <tr><td>PyTorch</td><td><code>nn.CrossEntropyLoss()</code></td><td>有，內建 Softmax</td><td>不要接</td></tr>
       <tr><td>PyTorch</td><td><code>nn.BCEWithLogitsLoss()</code></td><td>有，內建 Sigmoid</td><td>不要接</td></tr>
       <tr><td>PyTorch</td><td><code>nn.BCELoss()</code></td><td>沒有</td><td>要接 Sigmoid</td></tr>
       <tr><td>Keras</td><td>交叉熵設 <code>from_logits=True</code></td><td>有</td><td>不要接</td></tr>
       <tr><td>Keras</td><td>交叉熵設 <code>from_logits=False</code>（預設值）</td><td>沒有</td><td>要接</td></tr>
     </tbody>
   </table>
   <div class="tip">💡 PyTorch 的記法：名字帶 <code>WithLogits</code>，或是 <code>CrossEntropyLoss</code>，就是已經內建，輸出層不要再接。</div>

   <h4>四、第三個坑：from_logits 的 True 和 False 看反</h4>
   <p>我一直把 <code>from_logits=False</code> 讀成「沒有接激活」，於是選了不接。剛好相反。</p>
   <p><code>from_logits</code> 這個參數是在回答一個問題：<b>「你交給損失函數的東西，是不是原始分數？」</b></p>
   <table>
     <thead><tr><th>設定</th><th>意思</th><th>誰負責做激活</th><th>輸出層寫法（以 5 類互斥為例）</th></tr></thead>
     <tbody>
       <tr><td><code>from_logits=True</code></td><td>我給的是原始分數</td><td>損失函數幫你做</td><td><code>Dense(5)</code></td></tr>
       <tr><td><code>from_logits=False</code></td><td>我給的已經是機率</td><td>你自己在輸出層做</td><td><code>Dense(5, activation='softmax')</code></td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 只寫 <code>loss='binary_crossentropy'</code>、沒有另外設定時，預設就是 <code>from_logits=False</code>，輸出層要自己接 Sigmoid。我在這裡錯過：以為名字裡有 crossentropy 就一定內建。</div>

   <h4>五、考場上的三步驟判斷線</h4>
   <p>最後我把這題型固定成三步，每次照順序走，不看選項先自己寫答案。</p>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 1</span>先問「答案長什麼樣子」</div>
   <p>是一個數值、是非二選一、多選一，還是可以複選？這一步決定任務類型，也決定該用 Sigmoid、Softmax，還是不用。</p>
   <div class="step-done">✅ 完成：你知道「理論上」需要哪一種激活</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 2</span>再問「這個激活是誰做的」</div>
   <p>看損失函數：名字帶 <code>WithLogits</code>、是 PyTorch 的 <code>CrossEntropyLoss</code>、或 Keras 設了 <code>from_logits=True</code>，就是損失函數做，輸出層不接。其他情況輸出層自己接。</p>
   <div class="step-done">✅ 完成：你知道輸出層要不要寫 activation</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 3</span>用 Softmax 時才看標籤格式</div>
   <p>Keras 多類別分類還要多看一眼標籤：標籤是 One-Hot（例如 <code>[0,0,1]</code>）用 <code>categorical_crossentropy</code>；標籤是整數（例如 <code>2</code>）用 <code>sparse_categorical_crossentropy</code>。</p>
   <div class="step-done">✅ 完成：輸出層和損失函數都配好了</div></div>

   <h4>六、拿三題來練手</h4>
   <p><b>第 1 題</b>：PyTorch 多標籤分類，5 個標籤可同時成立，損失函數用 <code>nn.BCEWithLogitsLoss()</code>，輸出層怎麼接？</p>
   <p>判斷：可複選，理論上要 Sigmoid；但名字帶 WithLogits，損失函數已經做了。答案是 <b>5 個輸出，不接激活</b>。</p>
   <p><b>第 2 題</b>：同樣是多標籤 3 類，損失函數換成 <code>nn.BCELoss()</code>，輸出層怎麼接？</p>
   <p>判斷：可複選要 Sigmoid；BCELoss 沒有內建。答案是 <b>3 個輸出，接 Sigmoid</b>。</p>
   <p><b>第 3 題</b>：Keras 預測房價，損失函數用 <code>MeanSquaredError</code>，輸出層怎麼寫？</p>
   <p>判斷：答案是任意數值，屬於迴歸，不需要機率。答案是 <b><code>Dense(1)</code>，不設激活</b>。接了 Sigmoid 的話，輸出會被壓在 0 到 1 之間，房價永遠猜不到幾百萬。</p>

   <div class="tip-box tip-info">💡 <b>我自己的教訓</b>：這題型我每次看解析都覺得懂，卻前後錯了 9 筆。問題不在不會，而在沒有固定的判斷順序，每次都被選項牽著走。把順序寫下來、先自己寫答案再看選項之後，才慢慢穩下來。</div>

   <p style="margin-top:24px">輸出層搭配這題型，考的其實只有兩件事：答案長什麼樣子、激活是誰做的。兩個問題照順序問完，答案自己就出來了。想實際練幾題，可以到我做的<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，題庫裡有不少這類題目，考到滿意為止。</p>`},
  {id:'a8',date:'2026-11-16',cover:'images/a8-cover-godzilla.webp',tags:['iPAS','AI'],title:'每個選項我都看得懂，還是錯了 8 次：「下列何者最不正確」怎麼解',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，我的錯題本有一種錯跟觀念無關：否定題選到正確的敘述，一路記到累計第 8 次。這篇整理我後來固定下來的逐句驗證法：先圈題目最後一句，四個選項逐項標 ✓／✗ 並寫理由，最後只選 ✗。',
   body:`<img src="images/a8-cover-godzilla.webp" alt="何者最不正確？三個選項都是對的，要選的是錯的那一個">
   <div class="notion-asset-caption">三顆頭說的都沒錯：A、B、C 都是對的，所以都不能選</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>為什麼「下列何者最不正確」明明每句都看得懂，還是會選錯</li>
     <li>我自己在否定題上反覆出現的三種錯法</li>
     <li>一套三步驟的逐句驗證法，考場上照著做就好</li>
     <li>哪些字眼出現時要先懷疑，以及它為什麼不能當成唯一依據</li>
   </ul></div>

   <p>上一篇寫的是我錯題本的第一名：輸出層該接 Sigmoid 還是 Softmax。這一篇要寫的東西，在排行榜上找不到名次，因為它不屬於任何一個觀念。</p>
   <p>它是一種題目的問法：「下列敘述何者最不正確？」</p>
   <p>我的錯題本裡，「否定題選到正確敘述」這個註記一路記到累計第 8 次。出錯的主題五花八門：Elastic Net、Early Stopping、Bagging、量化、DBSCAN、Transformer、評估指標、輸出層搭配。這些觀念我大部分都會，換成一般問法也答得出來，一遇到否定題就掉分。</p>
   <p>所以這篇不講任何新觀念，只講做題的手法。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、否定題為什麼特別容易錯</h4>
   <p>一般的選擇題是四個選項裡找一個對的。否定題反過來：四個選項裡有三個是對的，只有一個是錯的，要你把錯的挑出來。</p>
   <p>麻煩就在這裡。平常讀書、做題，我們練的都是「看到正確的敘述就點頭」。否定題裡有三句話會讓你點頭，讀到第一句熟悉又正確的，手就想選它了。</p>
   <table>
     <thead><tr><th>比較項目</th><th>一般選擇題</th><th>否定題</th></tr></thead>
     <tbody>
       <tr><td>題目的問法</td><td>下列何者正確？</td><td>下列何者最不正確？</td></tr>
       <tr><td>四個選項的組成</td><td>一個對、三個錯</td><td>三個對、一個錯</td></tr>
       <tr><td>要選的是</td><td>你覺得對的那句</td><td>你覺得錯的那句</td></tr>
       <tr><td>讀到一句正確敘述時</td><td>可以選它</td><td>不能選它，要繼續往下讀</td></tr>
     </tbody>
   </table>
   <div class="tip">💡 一句話記住：<b>否定題裡，「這句我很熟、它是對的」正好是不能選它的理由。</b></div>

   <h4>二、我在否定題上的三種錯法</h4>
   <p>回頭看錯題本的檢討，我的錯法大致是這三種。</p>
   <table>
     <thead><tr><th>錯法</th><th>當下發生什麼事</th><th>後來怎麼防</th></tr></thead>
     <tbody>
       <tr><td>沒看題目最後一句</td><td>看到熟悉的名詞就反射作答，根本沒注意題目問的是「不正確」</td><td>動筆前先圈最後一句</td></tr>
       <tr><td>選到正確的敘述</td><td>讀到一句很確定是對的，就把它當成答案</td><td>每個選項都標 ✓ 或 ✗，最後只選 ✗</td></tr>
       <tr><td>標了記號卻順口帶過</td><td>四個選項都標了，但沒有逐字讀，錯的那句被我標成 ✓</td><td>每個記號後面寫一句理由</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 第三種最難察覺。我有一題是量化、剪枝、蒸餾的否定題，四個選項都標了記號，卻把「量化會減少參數個數」標成正確。有做記號不等於有驗證。</div>

   <h4>三、逐句驗證法：三個步驟</h4>
   <p>我最後把否定題固定成三步，不管題目是哪個主題都照做。</p>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 1</span>先圈題目最後一句</div>
   <p>還沒看選項之前，先把「最不正確」「何者有誤」「何者錯誤」這幾個字圈起來。這一步是提醒自己：等一下要找的是錯的那句。</p>
   <div class="step-done">✅ 完成：你知道這題要選的是 ✗</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 2</span>四個選項逐項標 ✓／✗，每個都寫理由</div>
   <p>從 A 讀到 D，一句一句判斷，對的標 ✓、錯的標 ✗，旁邊用幾個字寫為什麼。就算讀到 B 已經覺得找到答案，也要把 C 和 D 讀完。</p>
   <div class="step-done">✅ 完成：四個選項旁邊都有記號和理由</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 3</span>數一數：應該是三個 ✓、一個 ✗</div>
   <p>數量對了，就選 ✗ 那一個。如果標出兩個 ✗，或是四個全是 ✓，代表有一句讀得太快，回去把沒把握的那幾句逐字重讀。</p>
   <div class="step-done">✅ 完成：答案是唯一的那個 ✗</div></div>

   <img src="images/a8-verify-godzilla.webp" alt="四句都驗完，只選那個 ✗：A、B、C 打勾，D 打叉">
   <div class="notion-asset-caption">四個選項都驗過一遍，三個 ✓、一個 ✗，只選 ✗ 那一個</div>

   <div class="tip">💡 寫理由不用長，「個數不變」「這是 Boosting」這種幾個字就夠。重點是逼自己把那句話真的讀完。</div>

   <h4>四、看到這些字，先懷疑</h4>
   <p>否定題裡錯的那一句，常常是把一句對的話講得太滿。所以我在做題流程裡加了一條：看到「保證」「完美」「任何」這類把話說死的字，先打一個問號，再回頭驗證。</p>
   <table>
     <thead><tr><th>說得太滿的寫法</th><th>比較站得住腳的寫法</th></tr></thead>
     <tbody>
       <tr><td>Dropout 可以<b>保證</b>模型不會過擬合</td><td>Dropout 有助於減輕過擬合</td></tr>
       <tr><td>資料增強適用於<b>任何</b>類型的資料</td><td>資料增強常用在影像，其他資料要看情況設計</td></tr>
       <tr><td>訓練集準確率 100% 代表模型很<b>完美</b></td><td>訓練集準確率很高時，要看驗證集有沒有過擬合</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 這只是「先懷疑」，不是「看到就選」。有些把話說死的敘述本來就是對的，例如「Softmax 輸出的各類機率加總一定是 1」。懷疑完還是要回到內容本身判斷。</div>

   <h4>五、拿兩題來示範</h4>
   <p><b>第 1 題</b>：下列關於模型壓縮的敘述，何者最不正確？</p>
   <p>(A) 知識蒸餾是讓大模型教出一個新的小模型<br>
   (B) 量化是把權重從 32 位元改用 8 位元儲存<br>
   (C) 剪枝是移除接近 0 的權重，讓參數變少<br>
   (D) 量化會減少模型的參數個數</p>
   <p>先圈「最不正確」，再逐項驗證：</p>
   <table>
     <thead><tr><th>選項</th><th>記號</th><th>理由</th></tr></thead>
     <tbody>
       <tr><td>A</td><td>✓</td><td>蒸餾就是大模型教小模型</td></tr>
       <tr><td>B</td><td>✓</td><td>量化是把每個數字存得比較粗</td></tr>
       <tr><td>C</td><td>✓</td><td>剪枝是拿掉不重要的權重，個數變少</td></tr>
       <tr><td>D</td><td>✗</td><td>量化只是每個數字變粗，參數個數不變；個數變少的是剪枝</td></tr>
     </tbody>
   </table>
   <p>三個 ✓、一個 ✗，答案是 <b>D</b>。這題就是我當初標反的那一題：D 這句話讀起來很順，因為量化確實會讓模型變小，但變小的原因是每個數字占的空間變少，不是數字的個數變少。</p>

   <p><b>第 2 題</b>：下列關於集成學習的敘述，何者最不正確？</p>
   <p>(A) Bagging 的各個模型彼此獨立，可以同時訓練<br>
   (B) Boosting 是依序訓練，後一個模型修正前一個的錯誤<br>
   (C) 隨機森林屬於 Bagging 的做法<br>
   (D) Bagging 的每個模型都在修正前一個模型的錯誤</p>
   <table>
     <thead><tr><th>選項</th><th>記號</th><th>理由</th></tr></thead>
     <tbody>
       <tr><td>A</td><td>✓</td><td>Bagging 各自訓練，互不影響</td></tr>
       <tr><td>B</td><td>✓</td><td>Boosting 一個接一個，專攻前面的錯</td></tr>
       <tr><td>C</td><td>✓</td><td>隨機森林是很多棵決策樹各自訓練再投票</td></tr>
       <tr><td>D</td><td>✗</td><td>「修正前一個」是 Boosting 的特徵，被搬到 Bagging 身上</td></tr>
     </tbody>
   </table>
   <p>答案是 <b>D</b>。這題的陷阱是「張冠李戴」：敘述本身沒有錯，只是主詞換掉了。讀到 A 就覺得「這句對，選它」的話，就會掉進我當初掉的坑。</p>

   <h4>六、這個方法對我有沒有用</h4>
   <p>考前有一天我專門加練否定題。上午練了 8 題，對 5 題。晚上再做一輪 20 題，裡面有 7 題否定題，只錯 1 題。</p>
   <p>差別不在我多讀了什麼，而在上午還是用眼睛掃過去，晚上是每一句都動筆標記。我的檢討筆記裡也有同樣的觀察：有逐項標 ✓／✗ 的題目幾乎全對，只回一個字母的題目，連我自己都說不出當下是真懂還是猜的。</p>

   <div class="tip-box tip-info">💡 <b>我自己的教訓</b>：否定題錯這麼多次，問題不在觀念，而在我一直用做「一般題」的習慣去做它。這個壞習慣跟科目無關，以後考別張證照照樣會犯，所以我把它當成一個獨立的題型來練。</div>

   <p style="margin-top:24px">否定題考的其實是耐心：題目問的是哪一句錯，就老老實實把四句都驗完，最後只選那個 ✗。想實際練幾題，可以到我做的<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，題庫裡也有否定題，考到滿意為止。</p>`},
  {id:'a9',date:'2026-11-18',cover:'images/a9-cover-godzilla.webp',tags:['iPAS','AI'],title:'「先處理再切分」我錯了 8 次：資料洩漏與 Pipeline 怎麼判斷',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，我的錯題本有 8 筆都是同一個毛病：標準化、補缺值、PCA、SMOTE 在交叉驗證之前就先 fit 了。這篇整理我後來固定下來的判斷法：只問一句「這個 fit 看過哪些資料」，並把所有會學參數的步驟全部放進 Pipeline。',
   body:`<img src="images/a9-cover-godzilla.webp" alt="考卷不能先給學生看：資料洩漏與 Pipeline">
   <div class="notion-asset-caption">先偷看了考卷再來考試，分數當然漂亮，但上線就現形</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>什麼是資料洩漏，為什麼分數漂亮、上線卻掉一大截</li>
     <li>我反覆掉進去的四種「看起來很謹慎」的錯法</li>
     <li>一句話的判斷法：這個 fit 看過哪些資料</li>
     <li>用 Pipeline 一次解決，以及考場上怎麼快速選出答案</li>
   </ul></div>

   <p>前兩篇寫的是輸出層該接 Sigmoid 還是 Softmax，以及否定題怎麼逐句驗證。這一篇輪到另一個在錯題本裡反覆出現的主題：資料洩漏。</p>
   <p>我數了一下，從 7 月到 11 月，錯題本裡有 8 筆跟它有關。出錯的東西每次都不一樣：標準化、補缺值、PCA、SMOTE。但原因其實都是同一個：<b>有一個「會從資料學東西」的步驟，在交叉驗證切折之前就先做完了。</b></p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、資料洩漏是什麼</h4>
   <p>資料洩漏（data leakage）指的是：模型在訓練的過程中，不小心看到了本來應該藏起來、留到最後才考的資料。</p>
   <p>可以想成考試。驗證集和測試集就是考卷，考卷在考試之前不能被學生看過。一旦學生偷看了考卷，分數會很漂亮，但那個分數不代表他真的會，等到換一份新考卷（也就是模型上線），成績就掉下來了。</p>
   <table>
     <thead><tr><th>情況</th><th>訓練時的分數</th><th>上線後的表現</th></tr></thead>
     <tbody>
       <tr><td>沒有洩漏</td><td>誠實，跟上線差不多</td><td>跟驗證時差不多</td></tr>
       <tr><td>有洩漏</td><td>虛高</td><td>明顯掉下來</td></tr>
     </tbody>
   </table>
   <div class="tip">💡 題目裡只要出現「驗證分數很高、上線卻差很多」，第一個要懷疑的就是資料洩漏。我錯題本裡有一題是 Recall 0.97、上線只剩 0.55，成因就是先對全部資料做 SMOTE 再切折。</div>

   <h4>二、我掉進去的四種「看起來很謹慎」的錯法</h4>
   <p>最麻煩的是，這些錯法每一個讀起來都很合理，所以我每次都覺得自己選對了。</p>
   <table>
     <thead><tr><th>我選的做法</th><th>我當下的想法</th><th>問題出在哪</th></tr></thead>
     <tbody>
       <tr><td>對<b>全部資料</b>先標準化／補缺值，再切分</td><td>反正沒有用到標籤，應該沒關係</td><td>平均數、中位數把測試集的數字也算進去了。不含標籤也會洩漏</td></tr>
       <tr><td>先切出測試集，<b>只對訓練集 fit</b>，再整份丟進交叉驗證</td><td>我已經只用訓練集了，很謹慎</td><td>交叉驗證會再把訓練集切成好幾折。fit 在切折之前，驗證折還是被看過</td></tr>
       <tr><td>標準化放進流程，但 <b>PCA 用全部資料 fit</b></td><td>標準化有顧到了</td><td>PCA 也會學參數（主成分方向），也不能碰驗證折</td></tr>
       <tr><td>先對<b>全部資料 SMOTE</b>，再切折</td><td>先把資料補平衡，後面比較好做</td><td>合成出來的樣本會長得像驗證折的資料，兩邊混在一起，分數虛高</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 第二種最難防。「只對訓練集 fit」聽起來完全正確，我就是因為這句話好聽，在同一種題型錯了兩次。差別在於：<b>fit 是在交叉驗證切折之前還是之後發生的。</b></div>

   <h4>三、一句話判斷法：這個 fit 看過哪些資料</h4>
   <p>我後來不再背「哪個做法對」，改成每個步驟只問一個問題：</p>
   <div class="tip">💡 <b>這個 fit，看過了哪些資料？</b> 如果它看過驗證折（或測試集）的資料，就是洩漏。</div>
   <p>「fit」是指那些會從資料裡學出參數的動作。學出來的東西，只能用訓練的那一部分去學，然後拿同一組參數去轉換驗證折。</p>
   <img src="images/a9-fit-flow-godzilla.webp" alt="五個會 fit 的步驟：標準化學平均數與標準差、補缺值學平均數或中位數、PCA 學主成分方向、SMOTE 學少數類的合成樣本、模型學權重">
   <div class="notion-asset-caption">五個會 fit 的步驟各自學到的東西：只要其中一站先看過驗證折的資料，就是洩漏</div>
   <p>只要流程裡有這些，其中任何一個的 fit 發生在切折之前，答案就不對。</p>

   <h4>四、解法：全部放進 Pipeline</h4>
   <p>Pipeline 做的事很單純：把「前處理加模型」包成一個整體，交給交叉驗證去切。交叉驗證每切出一折，Pipeline 就只用那一折的訓練部分去 fit 所有步驟，再用同一組參數去轉換驗證折。</p>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 1</span>先留出獨立的測試集</div>
   <p>最終的測試集一開始就切出去，整個調參、選模型的過程都不碰它，只在最後用一次。</p>
   <div class="step-done">✅ 完成：測試集是從頭到尾沒人看過的考卷</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 2</span>把每一個會學參數的步驟放進 Pipeline</div>
   <p>標準化、補缺值、PCA、模型，一個都不要漏，依序寫進去：</p>
   <pre style="background:var(--bg3);padding:14px;border-radius:10px;overflow-x:auto;font-family:var(--mono);font-size:.85rem;line-height:1.7">pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("pca", PCA(n_components=0.95)),
    ("svm", SVC()),
])</pre>
   <div class="step-done">✅ 完成：所有會學參數的步驟都在同一條流程裡</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 3</span>把整個 Pipeline 丟進交叉驗證或 GridSearchCV</div>
   <p>不是只丟模型，是丟整個 Pipeline：</p>
   <pre style="background:var(--bg3);padding:14px;border-radius:10px;overflow-x:auto;font-family:var(--mono);font-size:.85rem;line-height:1.7">scores = cross_val_score(pipe, X_train, y_train, cv=5)</pre>
   <div class="step-done">✅ 完成：每一折都只用訓練折去 fit，驗證折保持沒看過</div></div>

   <img src="images/a9-pipeline-godzilla.webp" alt="Pipeline 像一條產線：標準化、PCA、模型串在一起，每一折只用訓練折去學">
   <div class="notion-asset-caption">所有會學參數的步驟串成一條產線，交叉驗證每一折都從頭只用訓練折來學</div>

   <div class="tip-box tip-warn">⚠️ 如果流程裡有 SMOTE，要用 imbalanced-learn 提供的 Pipeline（imblearn.pipeline），不是 scikit-learn 的。這樣 SMOTE 才會只對每折的訓練部分做，驗證折維持原本的比例。口訣：考卷不能動，只有訓練的那一部分可以合成。</div>

   <h4>五、拿兩題來示範</h4>
   <p><b>第 1 題</b>：要用 5 折交叉驗證評估「標準化加邏輯迴歸」，哪種寫法完全沒有洩漏？</p>
   <p>(A) 先對全部資料標準化，再做 cross_val_score<br>
   (B) 先對訓練集 fit 標準化器，再對全部資料做 cross_val_score<br>
   (C) 把標準化與邏輯迴歸組成 Pipeline，整個丟進 cross_val_score<br>
   (D) 先對每一折的驗證集標準化，再訓練模型</p>
   <p>逐項問「這個 fit 看過哪些資料」：</p>
   <table>
     <thead><tr><th>選項</th><th>fit 看過誰</th><th>判斷</th></tr></thead>
     <tbody>
       <tr><td>A</td><td>全部資料，包含每一折的驗證部分</td><td>洩漏</td></tr>
       <tr><td>B</td><td>整個訓練集，交叉驗證再切折時，驗證折已經被看過</td><td>洩漏（這就是我選過的）</td></tr>
       <tr><td>C</td><td>每一折只看那一折的訓練部分</td><td>沒有洩漏</td></tr>
       <tr><td>D</td><td>用驗證集自己 fit 自己</td><td>驗證與訓練的尺度不一致，也不對</td></tr>
     </tbody>
   </table>
   <p>答案是 <b>C</b>。B 是最迷惑人的選項，它很像 C，差別只有 fit 發生的時間點。</p>

   <p><b>第 2 題</b>：流程是標準化、PCA、SVM，加上 5 折交叉驗證。哪個做法最能避免洩漏？</p>
   <p>(A) 只對訓練折 fit 標準化，PCA 用全部資料 fit<br>
   (B) 標準化、PCA、SVM 全部放進 Pipeline，每折只用訓練折 fit<br>
   (C) 先用全部資料做 PCA 降維，再做交叉驗證<br>
   (D) 對測試集單獨 fit 一次標準化</p>
   <p>答案是 <b>B</b>。A 的陷阱是只顧到了標準化，漏了 PCA 也會學參數；C 和 D 則是明顯讓驗證或測試資料參與了 fit。流程裡每個會學參數的步驟都要在同一條 Pipeline 裡，才算數。</p>

   <h4>六、考場上我怎麼做</h4>
   <table>
     <thead><tr><th>看到題目有這些關鍵字</th><th>我先做的事</th></tr></thead>
     <tbody>
       <tr><td>前處理＋交叉驗證＋「最能避免洩漏」</td><td>直接找「全部放進 Pipeline」的那一個選項</td></tr>
       <tr><td>「只對訓練集 fit」，但接著整份丟交叉驗證</td><td>先懷疑，確認 fit 是在切折之前還是之後</td></tr>
       <tr><td>流程有兩個以上的前處理步驟</td><td>檢查每一個是否都在 Pipeline 裡，別只看第一個</td></tr>
       <tr><td>SMOTE 加交叉驗證</td><td>SMOTE 一定只能對訓練折做，找 imblearn Pipeline</td></tr>
       <tr><td>驗證分數高、上線差很多</td><td>先想洩漏，再想過擬合</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 這套判斷法只處理「前處理與交叉驗證」造成的洩漏。時間序列資料用隨機切分，是另一種洩漏（時間洩漏），要用 TimeSeriesSplit；同一個人或同一台機器有很多筆資料，要用 GroupKFold。三種切法要分開記，不要混在一起。</div>

   <div class="tip-box tip-info">💡 <b>我自己的教訓</b>：我一直在背「哪個做法對」，所以每換一個步驟（標準化換成 PCA、換成 SMOTE）就又錯一次。改成只問「這個 fit 看過哪些資料」之後，步驟換成什麼都適用，這才是真的搞懂了。</div>

   <p style="margin-top:24px">資料洩漏的考點，其實就是在問一件事：誰才有資格去 fit。想把交叉驗證整個流程看清楚，可以到我做的<a href="ipas-交叉驗證系統.html">交叉驗證系統</a>；想實際練題，則可以到<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，題庫裡有不少洩漏的題型，考到滿意為止。</p>`},
  {id:'a10',date:'2026-11-23',cover:'images/a10-cover-godzilla.webp',tags:['iPAS','AI'],title:'Accuracy 95%，卻一個詐騙都沒抓到：我在「全猜多數類」錯了 5 次',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，「模型全部猜多數類」這個題型我從 7 月到 11 月錯了 5 次。每次都以為自己懂了，下一次又換個樣子錯。這篇整理我固定下來的算法：看到「全部預測為 0」，先寫出四格，再算 Accuracy、Recall、Precision、F1。',
   body:`<img src="images/a10-cover-godzilla.webp" alt="Accuracy 95% 但一個詐騙都沒抓到：全猜多數類的陷阱">
   <div class="notion-asset-caption">一個永遠說「沒事」的警衛，100 天裡有 95 天都對，但 5 次小偷他一次都沒抓到</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>為什麼「全部猜多數類」的模型，Accuracy 看起來超高</li>
     <li>我 5 次錯的題目，每次到底錯在哪</li>
     <li>一個固定算法：先寫四格，再算四個指標</li>
     <li>考場上看到這類題目的快速判斷</li>
   </ul></div>

   <p>前面幾篇寫的是輸出層、否定題、資料洩漏。這一篇輪到錯題本裡「重複次數」最多的一個考點：模型全部猜多數類。</p>
   <p>我翻了錯題本，這個題型從 7 月到 11 月錯了 <b>5 次</b>。題目每次長得不一樣：有時問混淆矩陣，有時問 Recall，有時是程式輸出，有時是問 Accuracy 有什麼缺陷。但根本是同一件事：<b>我沒有先把四格寫出來。</b></p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、為什麼全猜多數類，Accuracy 還是很高</h4>
   <p>假設 100 筆交易，95 筆正常、5 筆詐騙。模型很懶，不管看到什麼都回答「正常」。</p>
   <table>
     <thead><tr><th></th><th>預測正常（0）</th><th>預測詐騙（1）</th></tr></thead>
     <tbody>
       <tr><td><b>真實正常（0）</b></td><td>TN = 95</td><td>FP = 0</td></tr>
       <tr><td><b>真實詐騙（1）</b></td><td>FN = 5</td><td>TP = 0</td></tr>
     </tbody>
   </table>
   <p>Accuracy 是「猜對的總數 ÷ 全部」，也就是 95 ÷ 100 = <b>0.95</b>。看起來很漂亮，但這個模型一個詐騙都沒抓到。</p>
   <div class="tip">💡 這就是「類別不平衡」的陷阱：多數類佔太多，只猜它就能拿高分。Accuracy 反映不出「少數類抓得到抓不到」。</div>

   <h4>二、我 5 次錯在哪</h4>
   <table>
     <thead><tr><th>日期</th><th>題目問什麼</th><th>我選的</th><th>我的問題</th></tr></thead>
     <tbody>
       <tr><td>7/05</td><td>全猜正常時，FN 是多少</td><td>FN = 0</td><td>以為沒猜詐騙就沒有錯。其實所有真實詐騙都變成 FN</td></tr>
       <tr><td>10/14</td><td>115-1 真題：99% 正常、Accuracy 99.1%，最嚴重的缺陷</td><td>選了跟邊界樣本、多分類有關的選項</td><td>沒看出重點是 Accuracy 對不平衡不敏感，漏診要看 Recall</td></tr>
       <tr><td>10/31</td><td>500 筆含 20 筆詐騙，全猜正常，FN 與 Recall</td><td>FN = 0、Recall = 1</td><td>7/05 同一個錯，隔了近四個月又犯一次</td></tr>
       <tr><td>11/05</td><td>8 筆 0、2 筆 1，全猜 0，印出 Accuracy 與 F1</td><td>0.8 與 0.5</td><td>以為 F1 有「中間值」。其實 TP = 0，Recall = 0，F1 = 0</td></tr>
       <tr><td>11/11</td><td>95 筆 0、5 筆 1，全猜 0，印出 Accuracy 與少數類 Recall</td><td>0.05 與 0.95</td><td>兩個數字放反了</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 最煩的是：前面答錯、解釋看懂了，過幾週換個問法又錯。我發現我每次都在「憑感覺」答，沒有真的算。</div>

   <h4>三、固定算法：先寫四格，再算四個指標</h4>
   <p>我後來規定自己，看到「全部預測為 0（或正常、負類）」，不准直接選，先照這三步走：</p>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 1</span>先寫出四格</div>
   <p>全猜 0 的模型，預測為 1 的數量一定是 0，所以 <b>TP = 0、FP = 0</b>。真實是 1 的那些全部變成 FN，真實是 0 的全部是 TN。</p>
   <div class="step-done">✅ 完成：四格只剩 TN 與 FN 有數字</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 2</span>用四格算指標</div>
   <table>
     <thead><tr><th>指標</th><th>公式</th><th>以 95 與 5 為例</th></tr></thead>
     <tbody>
       <tr><td>Accuracy</td><td>(TP + TN) ÷ 全部</td><td>(0 + 95) ÷ 100 = <b>0.95</b></td></tr>
       <tr><td>Recall（少數類）</td><td>TP ÷ (TP + FN)</td><td>0 ÷ (0 + 5) = <b>0</b></td></tr>
       <tr><td>Precision</td><td>TP ÷ (TP + FP)</td><td>0 ÷ 0，沒有預測任何一筆為 1，程式通常當 0（要設 zero_division）</td></tr>
       <tr><td>F1</td><td>Precision 與 Recall 的調和平均</td><td>Recall 是 0，F1 就是 <b>0</b></td></tr>
     </tbody>
   </table>
   <div class="step-done">✅ 完成：Accuracy 很高，其餘三個全是 0</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">STEP 3</span>回頭看題目問的是哪一個</div>
   <p>11/05 那題我就是這裡出錯：題目要的是 Accuracy 與 F1，我卻在 F1 上猜了個 0.5。F1 不是「在 0 與 Accuracy 中間」的數字，Recall 是 0 它就是 0。</p>
   <div class="step-done">✅ 完成：不靠感覺，靠四格</div></div>

   <p>用程式驗證一下（這段我自己跑過）：</p>
   <pre style="background:var(--bg3);padding:14px;border-radius:10px;overflow-x:auto;font-family:var(--mono);font-size:.85rem;line-height:1.7">y = [0]*95 + [1]*5
pred = [0]*100
accuracy_score(y, pred)                    # 0.95
recall_score(y, pred)                      # 0.0
f1_score(y, pred, zero_division=0)         # 0.0
confusion_matrix(y, pred).tolist()         # [[95, 0], [5, 0]]</pre>
   <img src="images/a10-four-cells-godzilla.webp" alt="全猜多數類的四格：TN 95、FN 5，TP 與 FP 都是 0，所以 Accuracy 0.95 但 Recall 0">
   <div class="notion-asset-caption">全猜 0 的四格：只有 TN 與 FN 有數字，Recall 一定是 0</div>

   <h4>四、拿兩題來示範</h4>
   <p><b>第 1 題</b>：500 筆交易含 20 筆詐騙，模型全部預測為正常。下列何者正確？</p>
   <p>(A) FN = 0，Recall = 1<br>
   (B) FN = 20，Recall = 0<br>
   (C) FN = 480，Recall = 0.96<br>
   (D) FN = 20，Recall = 0.96</p>
   <table>
     <thead><tr><th>選項</th><th>檢查</th><th>判斷</th></tr></thead>
     <tbody>
       <tr><td>A</td><td>20 筆詐騙全沒抓到，FN 不可能是 0</td><td>錯（這是我選過的）</td></tr>
       <tr><td>B</td><td>TP = 0、FN = 20，Recall = 0 ÷ 20 = 0</td><td>對</td></tr>
       <tr><td>C</td><td>480 是 TN 的數量；0.96 是 Accuracy，不是 Recall</td><td>錯</td></tr>
       <tr><td>D</td><td>FN 對，但 Recall 把 Accuracy 的 0.96 拿來用</td><td>錯</td></tr>
     </tbody>
   </table>
   <p>答案是 <b>B</b>。D 是最迷惑人的選項：前半對、後半把兩個指標搞混。</p>

   <p><b>第 2 題</b>：資料有 8 筆 0、2 筆 1，模型全部預測為 0。<code>accuracy_score</code> 與 <code>f1_score(zero_division=0)</code> 會印出什麼？</p>
   <p>Accuracy = 8 ÷ 10 = 0.8；TP = 0，Recall = 0，F1 = 0。答案是 <b>0.8 與 0.0</b>。我當時選了 0.8 與 0.5，就是以為 F1 會落在中間。</p>

   <h4>五、考場上我怎麼做</h4>
   <table>
     <thead><tr><th>看到題目有這些字</th><th>我先做的事</th></tr></thead>
     <tbody>
       <tr><td>「全部預測為 0／正常／多數類」</td><td>直接寫 TP = 0、FP = 0，再算</td></tr>
       <tr><td>「Accuracy 高達 9X%」但少數類很少</td><td>想到類別不平衡，Accuracy 不可靠，要看 Recall 或 F1</td></tr>
       <tr><td>選項裡有 Recall = 1 或 FN = 0</td><td>多半是陷阱，除非模型真的把少數類全抓到</td></tr>
       <tr><td>程式輸出題要印兩個數字</td><td>先標好哪個是 Accuracy、哪個是 Recall，再填，避免放反</td></tr>
       <tr><td>題目問「最嚴重的缺陷」</td><td>選「Accuracy 反映不出少數類的偵測能力」這一類說法</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 這套算法只處理「全部猜同一類」的極端情況。一般的混淆矩陣題，照樣先寫四格，再分清楚靈敏度（怕漏）與特異度（怕誤）的分子不一樣，別混在一起。</div>

   <div class="tip-box tip-info">💡 <b>我自己的教訓</b>：看懂解釋不等於會算。同一個題型我錯了 5 次，每次解析都看得懂。真正有用的是一個強制動作：看到「全部預測為 0」，手邊先畫四格，不准直接選。</div>

   <p style="margin-top:24px">想實際練題，可以到<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，題庫裡有不少評估指標與類別不平衡的題型；程式輸出題則可以到<a href="ipas-s3-calc-mock.html">計算題模擬考</a>練手感。</p>`},
  {id:'a11',date:'2026-11-24',cover:'images/a11-cover-godzilla.webp',tags:['iPAS','AI'],title:'烤肉店有 4 間分店，我卻用 t 檢定：統計檢定我選錯了 9 次',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，「該用哪種檢定」是我錯最多次的題型：6 次選錯檢定、3 次分不清 Z 與 t。這篇用烤肉店、廣告版本、血型這些題目，整理出一套三問決策法：先看變數型態，再數組數，最後分獨立或配對。',
   body:`<img src="images/a11-cover-godzilla.webp" alt="烤肉店有 4 間分店，我卻用 t 檢定：統計檢定選錯 9 次">
   <div class="notion-asset-caption">四間分店、一支 t 檢定：工具拿錯，再努力也算不出對的答案</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>我 9 次選錯，每次是怎麼被題目的「聯想」帶偏的</li>
     <li>一套三問決策法：變數型態 → 組數 → 獨立或配對</li>
     <li>Z 檢定與 t 檢定怎麼分：看 σ 已不已知，不是看常態</li>
     <li>兩題示範，考場上照著問就好</li>
   </ul></div>

   <p>前面幾篇寫的是輸出層、否定題、洩漏、全猜多數類。這篇輪到錯題本裡「次數最多」的題型：<b>這題該用哪種檢定？</b></p>
   <p>我翻了錯題本：10/23 一天錯 3 題、10/24 錯 1 題、10/31 錯 1 題、11/01 又錯 1 題，一共 <b>6 次選錯檢定</b>；11/05 再加上 <b>3 次</b> Z 與 t 搞混。題目一換，我就中招。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、我 9 次是怎麼錯的</h4>
   <table>
     <thead><tr><th>日期</th><th>題目</th><th>我選的</th><th>正解</th><th>我被什麼帶偏</th></tr></thead>
     <tbody>
       <tr><td>10/23</td><td>同一批 30 位學生，上課前後的測驗分數</td><td>卡方</td><td>配對 t</td><td>把「前、後」當成兩個類別，忘了分數是連續數字</td></tr>
       <tr><td>10/23</td><td>3 組教學法，比連續成績</td><td>配對 t</td><td>單因子 ANOVA</td><td>看到「每人一筆」就聯想配對</td></tr>
       <tr><td>10/23</td><td>血型（4 類）vs 是否患病（2 類）</td><td>獨立 t</td><td>卡方</td><td>兩個都是類別，算不出平均</td></tr>
       <tr><td>10/24</td><td>三種廣告版本，每人只看一種，比停留秒數</td><td>獨立 t</td><td>單因子 ANOVA</td><td>理由「獨立」是對的，但 t 只能比兩組</td></tr>
       <tr><td>10/31</td><td>烤肉店 4 間分店滿意度，每人只去一間</td><td>配對 t</td><td>單因子 ANOVA</td><td>把「每人只去一間」當成配對，其實那是獨立</td></tr>
       <tr><td>11/01</td><td>居住地區（4 類）vs 政策態度（贊成／反對）</td><td>單因子 ANOVA</td><td>卡方</td><td>看到「4 類」就想到「3 組以上用 ANOVA」</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 這 6 題有一個共通點：我都不是「完全不會」，而是被題目裡的某個字眼拉走。「4 類」「每人一筆」「每人只去一間」，這些字眼都不是選檢定的依據。</div>

   <h4>二、三問決策法</h4>
   <p>我後來規定自己，看到檢定題先不准選，照順序問三個問題：</p>

   <div class="step-block"><div class="step-title"><span class="step-num">問 1</span>要比的東西是數字，還是類別？</div>
   <p>如果「兩個變數都是類別」（例如血型 vs 是否患病、居住地區 vs 贊成／反對），算不出平均，答案就是 <b>卡方檢定</b>，後面兩問不用問了。要比平均，依變數必須是連續數字（分數、秒數、滿意度）。</p>
   <div class="step-done">✅ 完成：兩個都是類別就收工，選卡方</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">問 2</span>有幾組要比？</div>
   <p>依變數是連續數字時，先數組數：<b>2 組</b>才用 t 檢定；<b>3 組以上</b>用單因子 ANOVA。我 10/24 與 10/31 都是在這一步沒數，直接跳去想獨立或配對。</p>
   <div class="step-done">✅ 完成：3 組以上直接選 ANOVA，不要再往下想配對</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">問 3</span>只有 2 組時：是同一批人，還是不同的人？</div>
   <p><b>同一批人量兩次</b>（前後測、治療前後）→ 配對 t 檢定。<b>兩批不同的人</b>（A 組、B 組各自一批）→ 獨立樣本 t 檢定。「每人只看一種、只去一間」說的是不同的人，所以是獨立，不是配對。</p>
   <div class="step-done">✅ 完成：配對的關鍵是「同一批人」，不是「每人一筆」</div></div>

   <img src="images/a11-three-questions-godzilla.webp" alt="三問決策法：先看變數型態，再數組數，最後分獨立或配對">
   <div class="notion-asset-caption">三問決策法：一道一道關卡走過去，不讓直覺先出手</div>

   <table>
     <thead><tr><th>情境</th><th>檢定</th><th>scipy 函式</th></tr></thead>
     <tbody>
       <tr><td>兩個變數都是類別</td><td>卡方檢定</td><td><code>chi2_contingency</code></td></tr>
       <tr><td>連續數字、3 組以上</td><td>單因子 ANOVA</td><td><code>f_oneway</code></td></tr>
       <tr><td>連續數字、2 組、不同的人</td><td>獨立樣本 t 檢定</td><td><code>ttest_ind</code></td></tr>
       <tr><td>連續數字、2 組、同一批人前後</td><td>配對 t 檢定</td><td><code>ttest_rel</code></td></tr>
     </tbody>
   </table>

   <h4>三、拿兩題來示範</h4>
   <p><b>第 1 題（烤肉店）</b>：一家烤肉店有 4 間分店，想比較顧客滿意度（1～10 分）是否有差異，每位顧客只去其中一間。該用哪種檢定？</p>
   <p>(A) 配對 t 檢定<br>
   (B) 單因子 ANOVA<br>
   (C) 卡方檢定<br>
   (D) 獨立樣本 t 檢定</p>
   <table>
     <thead><tr><th>選項</th><th>檢查</th><th>判斷</th></tr></thead>
     <tbody>
       <tr><td>A</td><td>配對要同一批人量兩次；這裡每人只去一間，是不同的人</td><td>錯（我 10/31 選的）</td></tr>
       <tr><td>B</td><td>滿意度是連續分數，有 4 組，3 組以上</td><td>對</td></tr>
       <tr><td>C</td><td>滿意度是分數不是類別，不是卡方</td><td>錯</td></tr>
       <tr><td>D</td><td>獨立沒錯，但 t 檢定只比 2 組</td><td>錯（這是陷阱）</td></tr>
     </tbody>
   </table>
   <p>答案是 <b>B</b>。三問走一遍：問 1 是連續分數；問 2 有 4 組，直接到 ANOVA。</p>

   <p><b>第 2 題（地區與態度）</b>：想知道居住地區（北、中、南、東 4 類）與對某政策的態度（贊成、反對）有沒有關聯，該用哪種檢定？</p>
   <p>問 1：兩個都是類別，算不出平均，選 <b>卡方檢定</b>。我 11/01 選了 ANOVA，就是看到「4 類」就聯想到「3 組以上」，沒先問變數型態。</p>
   <div class="tip">💡 順序很重要：問 1 比問 2 優先。「4 類」只有在依變數是連續數字時，才是「4 組」的意思。</div>

   <h4>四、Z 檢定與 t 檢定怎麼分</h4>
   <p>11/05 我又錯了 3 題，都是檢定平均數時，該用 Z 還是 t。我的盲點是「看到常態就選 Z」。</p>
   <table>
     <thead><tr><th>條件</th><th>用什麼</th><th>我當時選錯的原因</th></tr></thead>
     <tbody>
       <tr><td>σ 已知（n 多小都一樣）</td><td>Z，精確，不是近似</td><td>σ 已知、n = 9，我選了「Z 近似，因為 n 小」。「近似」不會出現在 σ 已知這一格</td></tr>
       <tr><td>σ 未知、n 小（例如 n = 12，母體近似常態）</td><td>t</td><td>我選 Z，因為看到「常態」。常態只是共同前提，不是選 Z 的理由</td></tr>
       <tr><td>σ 未知、n 大（例如 n = 100）</td><td>Z 近似可接受，t 也很接近</td><td>我選了「必須用 t、不能用 Z」。選項有「必須、不能」這種絕對字眼要小心</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-info">💡 一句話：先看 σ 知不知道。已知→Z；未知→t，n 夠大時 Z 可以當近似。「母體近似常態」每一格都有，不能拿來分辨。</div>

   <h4>五、考場上我怎麼做</h4>
   <table>
     <thead><tr><th>看到題目有這些字</th><th>我先做的事</th></tr></thead>
     <tbody>
       <tr><td>兩個變數都是「類別」（血型、地區、贊成／反對）</td><td>直接選卡方，不問組數</td></tr>
       <tr><td>連續數字（分數、秒數、滿意度）</td><td>先數組數：3 組以上→ANOVA</td></tr>
       <tr><td>「每人只看一種／只去一間」</td><td>這是不同的人，獨立，不是配對</td></tr>
       <tr><td>「同一批人」「前後測」</td><td>配對 t 檢定</td></tr>
       <tr><td>選項有「必須」「不能」「保證」</td><td>多半是絕對字眼陷阱，先提高警覺</td></tr>
     </tbody>
   </table>

   <div class="tip-box tip-warn">⚠️ 這套三問法處理的是 iPAS 常見的「選檢定」題，假設資料符合各檢定的基本前提（例如 ANOVA 要求各組變異大致相等）。實務上遇到前提不成立，還需要別的方法，這篇不討論。</div>

   <div class="tip-box tip-info">💡 <b>我自己的教訓</b>：被帶偏的永遠是題目裡「看起來很重要」的那個字眼。真正有用的是照順序問三個問題，不讓直覺先出手。</div>

   <p style="margin-top:24px">想實際練題，可以到<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，題庫裡有統計檢定的題型；計算與程式輸出題則可以到<a href="ipas-s3-calc-mock.html">計算題模擬考</a>練手感。</p>`},
  {id:'a12',date:'2026-11-29',cover:'images/a12-cover-godzilla.webp',tags:['iPAS','AI'],title:'哥吉拉想把大腦塞進手機：量化、剪枝，還是收個徒弟？',
   excerpt:'先考你一題：另外建一個小網路學大模型的輸出，是量化還是蒸餾？這篇跟著哥吉拉和基多拉三顆頭，把剪枝、量化、知識蒸餾分清楚，順便招認我在模型壓縮題上錯過的 7 次。',
   body:`<img src="images/a12-cover-godzilla.webp" alt="量化還是蒸餾：哥吉拉拿著放大鏡苦惱，基多拉在黑板前上課">
   <div class="notion-asset-caption">左邊打包、右邊開班授課：都是幫模型瘦身，做法完全不同</div>

   <div class="summary-box"><div class="summary-title">🎯 先別往下滑，考你一題</div>
   <p>工程師想把模型放到手機上，於是<b>另外建一個較小的網路</b>，讓它學習原模型輸出的各類別機率。這是哪種技術？</p>
   <p>(A) 模型量化<br>
   (B) 知識蒸餾<br>
   (C) 模型剪枝<br>
   (D) 遷移學習</p>
   <p>先在心裡選好，答案藏在下面的故事裡。</p></div>

   <p>考完了，現在可以老實招認：這組名詞很短、定義也不長，我卻在<b>模型壓縮</b>（想辦法讓模型變小、跑得更快）的題目上一錯再錯。直接背定義太悶，我們請哥吉拉來示範。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、哥吉拉的大腦裝不進手機</h4>
   <p>哥吉拉訓練出一個超大模型，得意地想裝進手機，結果螢幕跳出一行字：空間不足。</p>
   <p>牠跑去找基多拉。三顆頭一聽，各出一個主意，還差點吵起來。</p>

   <div class="step-block"><div class="step-title"><span class="step-num">左頭</span>「沒在用的，剪掉！」</div>
   <p>把貢獻很小的權重（常見是接近 0 的）或神經元拿掉，就像修掉用不到的樹枝。這招叫<b>剪枝 Pruning</b>，東西<b>變少</b>了。</p></div>

   <div class="step-block"><div class="step-title"><span class="step-num">中頭</span>「數字不用記那麼細！」</div>
   <p>23.7 度改說「大約 24 度」。把權重從 32 位元改成 8 位元來存，這招叫<b>量化 Quantization</b>。100 萬個權重改完還是 100 萬個，只是每個<b>變粗</b>了，存權重的空間大約剩四分之一。</p></div>

   <div class="step-block"><div class="step-title"><span class="step-num">右頭</span>「收個徒弟吧！」</div>
   <p>另外找一隻迷你哥吉拉（較小的模型），讓牠模仿大哥吉拉的判斷。這招叫<b>知識蒸餾 Distillation</b>，大的當老師，小的當學生。</p>
   <p>老師教的是<b>軟標籤</b>，也就是整組機率。看一張照片，標準答案只寫「貓」，老師會說「貓 90%、狐狸 8%、汽車 2%」，學生因此知道貓跟狐狸比較像。</p></div>

   <img src="images/a12-three-ideas-godzilla.webp" alt="基多拉三顆頭各出一個主意：剪掉、記粗一點、收徒弟">
   <div class="notion-asset-caption">三顆頭三種主意：剪枝、量化、知識蒸餾</div>

   <p>開頭那題的答案是 <b>B</b>：小網路在學原模型的輸出，這是右頭的收徒弟。「放到手機上」只是目的，三顆頭的主意都能用在這裡，不能拿來分辨。</p>

   <h4>二、我是怎麼被三顆頭騙的</h4>
   <p>我翻了錯題紀錄，只算留有日期、查得到我選了什麼的，一共 7 次：</p>
   <table>
     <thead><tr><th>日期</th><th>題目在問什麼</th><th>我選的</th><th>正解或該注意的事</th></tr></thead>
     <tbody>
       <tr><td>8/03</td><td>32 位元降成 8 位元屬於哪種技術</td><td>知識蒸餾</td><td>模型量化</td></tr>
       <tr><td>9/14</td><td>遷移學習與知識蒸餾那一組</td><td>模型量化</td><td>量化根本不在這兩者的分界上</td></tr>
       <tr><td>10/14</td><td>把接近 0 的權重移除是哪種做法</td><td>張量分解</td><td>剪枝</td></tr>
       <tr><td>10/14</td><td>量化與剪枝，哪個敘述不正確</td><td>「蒸餾需要額外訓練」</td><td>那句是對的；錯的是「量化會減少參數個數」</td></tr>
       <tr><td>10/21</td><td>重新訓練小網路，學大模型的軟標籤</td><td>模型量化</td><td>知識蒸餾</td></tr>
       <tr><td>10/31</td><td>量化、剪枝、蒸餾，哪個敘述最不正確</td><td>「剪枝移除接近 0 的權重」</td><td>那句是對的；錯的又是「量化會減少參數個數」</td></tr>
       <tr><td>10/31</td><td>用大模型的軟標籤訓練更小的新模型</td><td>模型量化</td><td>知識蒸餾</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 10/29 我才答對過一次蒸餾與量化的題目，10/31 又選錯。三顆頭換個問法，我就認不得了。</div>

   <h4>三、兩句話問倒三顆頭</h4>
   <div class="step-block"><div class="step-title"><span class="step-num">問 1</span>有沒有徒弟？</div>
   <p>題目出現「老師／學生」「軟標籤」「模仿大模型的輸出」，就是<b>知識蒸餾</b>。</p>
   <div class="step-done">✅ 完成：有師生關係就選蒸餾，不用往下問</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">問 2</span>沒有徒弟的話，是變少還是變粗？</div>
   <p>權重或神經元被拿掉是<b>剪枝</b>；個數不變、每個用較少位元存是<b>量化</b>。</p>
   <div class="step-done">✅ 完成：看到「參數個數減少」，先確認說的不是量化</div></div>

   <div class="tip-box tip-info">💡 我原本背的是「量化不用重新訓練」。這句只能當粗略提示：訓練後量化不需要重新訓練，但另有一種<b>量化感知訓練</b>，會在訓練時就模擬低位元的誤差。所以要看的是「有沒有學生在學老師」，不是「有沒有訓練」。</div>

   <h4>四、兩個愛來串門子的名詞</h4>
   <table>
     <thead><tr><th>名詞</th><th>要解決什麼</th><th>做法</th></tr></thead>
     <tbody>
       <tr><td>遷移學習</td><td>自己的資料太少</td><td>拿預訓練模型當起點，接到新任務上</td></tr>
       <tr><td>知識蒸餾</td><td>模型太大、太慢</td><td>訓練學生模型模仿老師</td></tr>
       <tr><td>張量分解</td><td>權重矩陣太大</td><td>把大矩陣拆成幾個小矩陣相乘</td></tr>
     </tbody>
   </table>
   <p>遷移學習和蒸餾都在「借用已經訓練好的模型」，所以容易搞混。先看題目抱怨什麼：<b>資料少</b>是遷移學習，<b>模型大或慢</b>是蒸餾。</p>

   <h4>五、換你反擊：這句哪裡怪怪的？</h4>
   <p>關於模型壓縮，下列敘述何者<b>最不正確</b>？</p>
   <p>(A) 剪枝可移除貢獻很小的權重<br>
   (B) 量化可大幅減少參數的個數<br>
   (C) 蒸餾需要訓練一個學生模型<br>
   (D) 量化可降低權重的儲存空間</p>
   <table>
     <thead><tr><th>選項</th><th>檢查</th><th>敘述</th></tr></thead>
     <tbody>
       <tr><td>A</td><td>剪枝就是拿掉東西</td><td>對</td></tr>
       <tr><td>B</td><td>量化只改每個數字的位元數，個數不變</td><td>錯（本題答案）</td></tr>
       <tr><td>C</td><td>學生模型要經過訓練才學得到</td><td>對</td></tr>
       <tr><td>D</td><td>每個權重用的位元變少，空間就變小</td><td>對</td></tr>
     </tbody>
   </table>
   <p>B 和 D 只差在「個數」與「空間」。這正是我 10/14、10/31 兩次掉下去的地方。</p>

   <h4>六、帶得走的小抄</h4>
   <table>
     <thead><tr><th>看到題目有這些字</th><th>先想到</th></tr></thead>
     <tbody>
       <tr><td>老師、學生、軟標籤</td><td>知識蒸餾</td></tr>
       <tr><td>位元數、浮點數轉整數、參數個數不變</td><td>模型量化</td></tr>
       <tr><td>接近 0 的權重、移除神經元或連結</td><td>剪枝</td></tr>
       <tr><td>矩陣拆解、低秩</td><td>張量分解</td></tr>
       <tr><td>資料很少、沿用預訓練模型</td><td>遷移學習</td></tr>
     </tbody>
   </table>

   <div class="tip-box tip-warn">⚠️ 這裡整理的是考題層次的分法。實務上剪枝、量化、蒸餾可以合併使用；剪枝後檔案是否真的變小、速度是否變快，也要看儲存格式與硬體支援。</div>

   <div class="tip-box tip-info">💡 <b>我自己的教訓</b>：三顆頭的目標一模一樣，用「讓模型變小」去記，永遠分不開。要記的是每顆頭<b>動了模型的哪裡</b>。</div>

   <p style="margin-top:24px">想實際練題，可以到<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，題庫裡有模型壓縮的題型。</p>`},
  {id:'a13',date:'2026-12-02',cover:'images/a13-cover-godzilla.webp',tags:['iPAS','AI'],title:'三個警衛都說自己最公平，我被騙了 5 次：公平性指標先問「分母是誰」',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，公平性指標（Demographic Parity、Equal Opportunity、Equalized Odds）我錯了 5 次，每次都不是不懂定義，而是沒先問分母是誰。這篇用三位警衛的比喻，加上二問判斷法與一題完整算式，帶你把三個指標分清楚。',
   body:`<img src="images/a13-cover-godzilla.webp" alt="三個警衛都說自己最公平：公平性指標我錯了 5 次">
   <div class="notion-asset-caption">三個警衛都說自己最公平，差別只在：你到底是跟誰比</div>

   <div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
   <ul>
     <li>Demographic Parity、Equal Opportunity、Equalized Odds 三個指標，我是怎麼被同一類題目騙了 5 次</li>
     <li>三個指標其實只差一件事：除法的分母是哪一群人</li>
     <li>一套二問判斷法：題目有沒有提「資格」？提了的話，只管有資格的人，還是連沒資格的也管？</li>
     <li>用我錯過的那題實際算一遍，包含最容易算錯的 FPR 分母</li>
   </ul></div>

   <p>前面幾篇寫的是輸出層、否定題、資料洩漏、全猜多數類、統計檢定、模型壓縮。這篇換一個聽起來很正義、做起來很傷腦筋的主題：<b>AI 的公平性指標</b>。</p>
   <p>我翻了錯題本，公平性量化指標（L23402-3）這一類，<b>一共錯了 5 次</b>：10/23 一天錯 3 題，10/24 同一種題型再錯 1 題，11/01 又錯 1 題。每次我都覺得「這個我懂啊」，然後被題目送走。</p>

   <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

   <h4>一、我 5 次是怎麼錯的</h4>
   <table>
     <thead><tr><th>日期</th><th>題目</th><th>我選的</th><th>正解</th><th>我被什麼帶偏</th></tr></thead>
     <tbody>
       <tr><td>10/23</td><td>A 200 人（有資格 100）、B 100 人（有資格 40），看數字判斷哪些指標成立</td><td>只有 Equal Opportunity</td><td>Equal Opportunity 與 Equalized Odds 成立，Demographic Parity 不成立</td><td>算誤核准率時，B 的分母用了 100，其實要用沒資格的 60</td></tr>
       <tr><td>10/23</td><td>「實際會還款的人當中，各族群核准比例相同」是哪個指標</td><td>Predictive Parity</td><td>Equal Opportunity</td><td>被「核准」兩個字帶走，沒注意到題目是從「實際會還款的人」開始算</td></tr>
       <tr><td>10/23</td><td>「不論資格，整體核准率一致」是哪個指標</td><td>Equal Opportunity</td><td>Demographic Parity</td><td>漏看關鍵句「不論資格」</td></tr>
       <tr><td>10/24</td><td>「不論有無資格，男女整體核准率相同」是哪個指標</td><td>Equal Opportunity</td><td>Demographic Parity</td><td>昨天才錯過同一種題，又漏看「不論有無資格」＋「整體」</td></tr>
       <tr><td>11/01</td><td>A 200 人（有資格 100，核准 80＋沒資格核准 20）、B 100 人（有資格 40，核准 32＋沒資格核准 12）</td><td>三個指標全都成立</td><td>Equal Opportunity 與 Equalized Odds 成立，Demographic Parity 不成立</td><td>沒有真的去算 Demographic Parity，憑感覺就說成立</td></tr>
     </tbody>
   </table>
   <div class="tip-box tip-warn">⚠️ 這 5 題的共通點不是「不懂定義」，而是<b>沒有先問：這個比例的分母是哪一群人？</b>三個指標的名字長得像一家人，分母卻各不相同。</div>

   <h4>二、三位警衛登場</h4>
   <p>想像一個貸款審核 AI，公司請了三位警衛，輪流檢查 A、B 兩個族群有沒有被公平對待。三位警衛都很認真，也都堅持自己才是最公平的那一位。</p>

   <table>
     <thead><tr><th>警衛</th><th>他只在意</th><th>分母是誰</th><th>他的盲點</th></tr></thead>
     <tbody>
       <tr><td>Demographic Parity<br>（大鍋飯警衛）</td><td>兩邊「整體核准率」要一樣，才不管你有沒有資格</td><td>所有人</td><td>為了湊出一樣的比例，可能把不夠格的人放行，也可能把夠格的人擋掉</td></tr>
       <tr><td>Equal Opportunity<br>（伯樂警衛）</td><td>只盯「真正有資格的人」，兩邊被核准的比例（TPR）要一樣</td><td>有資格的人</td><td>沒資格的人被誤核准多少，他不管</td></tr>
       <tr><td>Equalized Odds<br>（龜毛警衛）</td><td>有資格者核准率（TPR）要一樣，沒資格卻被誤核准的比例（FPR）也要一樣</td><td>有資格的人＋沒資格的人</td><td>最嚴格，也最難達成</td></tr>
     </tbody>
   </table>

   <p>基多拉看完表格，三顆頭各自很有把握：左頭說「我背起來了！」，中頭說「三個我都會！」，右頭說「那為什麼還錯 5 次？」</p>
   <p>哥吉拉面無表情：「因為你背的是名字，題目考的是分母。」</p>

   <div class="tip-box tip-info">💡 嚴格程度排序：Demographic Parity（最寬鬆）＜ Equal Opportunity ＜ Equalized Odds（最嚴格）。Equalized Odds 等於 Equal Opportunity 再加上一個條件。</div>

   <h4>三、我的二問判斷法</h4>
   <p>我後來規定自己，看到公平性指標題，先不准選，照順序問兩個問題：</p>

   <div class="step-block"><div class="step-title"><span class="step-num">問 1</span>題目有沒有提到「真正有資格」的人？</div>
   <p>題目<b>完全沒提資格</b>，或是明說「不論資格」「整體核准率」，就是只看所有人的核准比例，選 <b>Demographic Parity</b>。我 10/23、10/24 的兩次，都是漏看了「不論資格」這四個字。</p>
   <div class="step-done">✅ 完成：沒管資格、只看整體比例，收工選 Demographic Parity</div></div>

   <div class="step-block"><div class="step-title"><span class="step-num">問 2</span>有提資格的話：只管有資格的人，還是沒資格的也管？</div>
   <p>只要求「實際會還款的人當中，各族群被核准的比例一樣」，只出現 TPR，選 <b>Equal Opportunity</b>。如果選項同時出現 TPR 與 FPR（有資格者核准率一樣，而且沒資格者被誤核准的比例也一樣），選 <b>Equalized Odds</b>。</p>
   <div class="step-done">✅ 完成：只有 TPR 是 Equal Opportunity；TPR 加 FPR 才是 Equalized Odds</div></div>

   <img src="images/a13-three-guards-godzilla.webp" alt="二問判斷法：先問有沒有提資格，再問只管有資格者還是連沒資格者也管">
   <div class="notion-asset-caption">二問判斷法：先看警衛的名牌，再看他點名的是哪一群人</div>

   <div class="tip-box tip-info">💡 一句話：每一題都是除法，<b>通過的人 ÷ 那一群人</b>。三個指標的差別，只在「那一群人」是誰。</div>

   <h4>四、拿我錯過的那題實際算一遍</h4>
   <p><b>題目（11/01）</b>：A 族群 200 人，其中有資格 100 人，核准了 80 位有資格者加 20 位沒資格者；B 族群 100 人，其中有資格 40 人，核准了 32 位有資格者加 12 位沒資格者。請判斷哪些公平性指標成立。</p>
   <p>我當時選了「三個全都成立」。正確做法是三個指標各算一次：</p>

   <table>
     <thead><tr><th>指標</th><th>算式</th><th>A</th><th>B</th><th>一樣嗎</th></tr></thead>
     <tbody>
       <tr><td>Demographic Parity</td><td>總核准 ÷ 總人數</td><td>(80+20)÷200 ＝ 0.50</td><td>(32+12)÷100 ＝ 0.44</td><td>❌ 不成立</td></tr>
       <tr><td>Equal Opportunity（TPR）</td><td>有資格者核准 ÷ 有資格人數</td><td>80÷100 ＝ 0.80</td><td>32÷40 ＝ 0.80</td><td>✅ 成立</td></tr>
       <tr><td>FPR（Equalized Odds 的另一半）</td><td>沒資格者核准 ÷ 沒資格人數</td><td>20÷(200−100) ＝ 0.20</td><td>12÷(100−40) ＝ 0.20</td><td>✅ 一樣</td></tr>
     </tbody>
   </table>

   <p>TPR 一樣、FPR 也一樣，所以 <b>Equalized Odds 成立</b>。結論是：<b>Equal Opportunity 與 Equalized Odds 成立，Demographic Parity 不成立</b>。我錯在第一列，連 0.50 對 0.44 都沒算，就憑感覺說成立。</p>

   <div class="tip-box tip-warn">⚠️ <b>最容易算錯的是 FPR 的分母</b>：要用「沒資格的總人數」，B 是 100−40＝60，不是 100。如果誤用 100，算出 12÷100＝0.12，會變成 0.12 對 0.20，結果誤判 Equalized Odds 不成立。10/23 那題我就是這樣踩到的。</div>

   <h4>五、考場上我怎麼做</h4>
   <table>
     <thead><tr><th>看到題目有這些字</th><th>我先做的事</th></tr></thead>
     <tbody>
       <tr><td>「不論資格」「整體核准率」「完全沒提真實標籤」</td><td>選 Demographic Parity，先別被後面的「核准」帶走</td></tr>
       <tr><td>「實際會還款的人當中」「真正符合資格者」</td><td>分母是有資格的人，選 Equal Opportunity</td></tr>
       <tr><td>選項同時出現 TPR 與 FPR</td><td>選 Equalized Odds</td></tr>
       <tr><td>題目給一堆人數，問哪些指標成立</td><td>三個指標各自算除法，先算清楚分母，再比 A、B</td></tr>
       <tr><td>算 FPR</td><td>分母先用「總人數 − 有資格人數」算出沒資格的人數</td></tr>
     </tbody>
   </table>

   <div class="tip-box tip-warn">⚠️ 這篇只處理 iPAS 科目三會考的三個指標。我的筆記記錄官方指引範圍只有 Demographic Parity、Equal Opportunity、Equalized Odds 這三個，像 Predictive Parity 這類名詞出現在選項時，要特別小心是干擾項。實務上要怎麼取捨公平性指標，這篇不討論。</div>

   <div class="tip-box tip-info">💡 <b>我自己的教訓</b>：背名字沒用，要背的是「分母是誰」。看到公平性指標題，先找分母，再選警衛。</div>

   <p style="margin-top:24px">想把公平性與去偏看得更清楚，可以到我做的<a href="ipas-公平性與去偏.html">公平性與去偏</a>；想實際練題，則可以到<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，題庫裡有不少公平性指標的題型，考到滿意為止。</p>`},
  {id:'a14',date:'2026-12-03',cover:'images/a14-cover-godzilla.webp',tags:['iPAS','AI'],title:'照片只有 400 張，我卻去調 L2：過擬合的兩種解法，我來回錯了 5 次',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，過擬合該用資料增強還是降低模型複雜度，我兩個方向都選錯過，一共 5 次。這篇用哥吉拉認不出基多拉的比喻，加上兩問判斷法與四個工具對照表，幫你分清楚。',
   body:`<img src="images/a14-cover-godzilla.webp" alt="照片只有 400 張卻去調 L2：過擬合的兩種解法我錯了 5 次">
<div class="notion-asset-caption">哥吉拉只看過正面照，基多拉一轉身就認不出來了</div>

<div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
<ul>
<li>訓練分數很高、驗證分數很低時，什麼時候該「補資料變化」，什麼時候該「降低模型複雜度」</li>
<li>我兩個方向都選錯過的 5 次紀錄</li>
<li>一套兩問判斷法：題目有沒有指定做法？沒有的話，缺的是什麼？</li>
<li>資料增強的一個陷阱：轉一轉，答案可能就變了</li>
</ul></div>

<p><b>過擬合</b>（Overfitting）就是模型把訓練資料背起來了：考古題滿分，換一份新考卷就不行。例如訓練準確率 99%、驗證準確率 72%。</p>
<p>認出過擬合不難，難的是下一步。解法有好幾種，考題的四個選項常常每個都「好像有道理」。我翻了錯題本，這一類（L23304-6）<b>一共錯了 5 次</b>，而且不是一直往同一邊錯。</p>

<hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

<h4>一、我 5 次是怎麼錯的</h4>
<table>
<thead><tr><th>日期</th><th>題目重點</th><th>我選的</th><th>正解</th><th>我漏掉什麼</th></tr></thead>
<tbody>
<tr><td>10/14</td><td>訓練 F1 0.96、驗證 0.71，問降低複雜度的做法</td><td>引入更多原始特徵</td><td>L2 權重衰減</td><td>加特徵只會讓模型更複雜</td></tr>
<tr><td>10/24</td><td>只有 500 張、角度相似，訓練 99%、驗證 72%</td><td>L2 正則化</td><td>資料增強</td><td>缺的是照片的變化</td></tr>
<tr><td>10/31</td><td>只有 400 張零件照片、角度光線類似，訓練 99%、驗證 72%</td><td>L2 調大</td><td>資料增強</td><td>L2 補不了沒看過的角度</td></tr>
<tr><td>10/31</td><td>600 張皮膚照片，訓練 98%、驗證 71%，指定要降低模型複雜度</td><td>資料增強</td><td>Dropout</td><td>沒圈出題目指定的方向</td></tr>
<tr><td>11/01</td><td>同樣 600 張，明說不再增加資料、要降低模型複雜度</td><td>資料增強</td><td>Dropout</td><td>又被「照片很少」帶走</td></tr>
</tbody>
</table>
<div class="tip-box tip-warn">⚠️ 前面看到「照片少」，我去管模型；後面題目叫我管模型，我又跑去補照片。問題不在工具不認識，而是<b>沒有先看題目要我解決什麼</b>。</div>

<h4>二、哥吉拉認不出基多拉</h4>
<p>哥吉拉想學會認出基多拉，手上的照片全是正面、大太陽、三顆頭排排站。背得很熟之後，基多拉側身一站，哥吉拉：「請問你哪位？」</p>
<p>基多拉的三顆頭開始出主意。左頭說：「多拍幾種角度！」中頭說：「你腦袋記太多細節了，簡化一點！」右頭說：「再多記一些特徵，像是今天的雲長什麼樣子！」</p>
<p>左頭和中頭都有道理，要看現在缺什麼、題目准你做什麼。右頭請先出去，記越多無關細節，背題背得越嚴重。</p>

<h4>三、我的兩問判斷法</h4>
<div class="step-block"><div class="step-title"><span class="step-num">問 1</span>題目有沒有指定方向或限制？</div>
<p>例如「降低模型複雜度」「不再增加資料」。有的話，<b>先照題目的限制刪選項</b>，不管情境看起來多像缺資料。10/31 和 11/01 這兩次，我就是跳過了這一步。</p>
<div class="step-done">✅ 完成：指定降低複雜度，就從 Dropout、L2、剪枝、縮小網路裡找</div></div>

<div class="step-block"><div class="step-title"><span class="step-num">問 2</span>沒指定的話，缺的是什麼？</div>
<p>題目強調「只有 N 張」加上「角度、光線都很像」，缺的是<b>樣本的變化</b>，選資料增強：把現有照片旋轉、縮放、平移、調亮度，讓模型看到更多樣子。10/24 和 10/31 那兩題，我卻去調 L2。</p>
<div class="step-done">✅ 完成：缺變化，就補變化</div></div>

<img src="images/a14-two-questions-godzilla.webp" alt="兩問判斷法：先看題目有沒有指定方向，再看缺的是什麼">
<div class="notion-asset-caption">兩問判斷法：先聽題目的話，再看缺什麼</div>

<h4>四、四個工具各管什麼</h4>
<table>
<thead><tr><th>工具</th><th>白話說明</th><th>動的是</th><th>題目線索</th></tr></thead>
<tbody>
<tr><td>資料增強</td><td>把現有資料做出合理的變化版本</td><td>訓練資料</td><td>樣本少、角度或光線單一</td></tr>
<tr><td>Dropout</td><td>訓練時每次隨機關掉一部分神經元，推論時全部打開</td><td>訓練過程</td><td>神經網路、全連接層、抑制過擬合</td></tr>
<tr><td>L2 正則化（權重衰減）</td><td>權重太大就扣分，讓模型不要太極端</td><td>權重大小</td><td>限制權重、降低複雜度</td></tr>
<tr><td>剪枝、縮小網路</td><td>拿掉不重要的連接，或直接少用幾層、幾個神經元</td><td>模型結構</td><td>模型太大、參數太多</td></tr>
</tbody>
</table>
<div class="tip-box tip-info">💡 L2 和 Dropout 不是沒用，照片少的時候它們也能幫忙抑制過擬合。只是題目問「<b>最能直接</b>改善」時，要選對準病因的那一個。另外，Dropout 並不會減少模型的參數數量，考題是把它歸在「抑制過擬合、降低有效複雜度」這一類。</div>

<h4>五、資料增強的陷阱：不能把答案轉掉</h4>
<p>10/24 我還錯過一題（不算在上面 5 次裡）：手寫數字辨識，哪一種增強最不適合？正解是<b>旋轉 180 度</b>，因為 6 轉過去會變成 9，圖片的答案跟著改了。微調亮度和對比則沒問題，6 變亮了還是 6。</p>
<div class="tip-box tip-warn">⚠️ 兩個檢查：①變化之後，正確答案還一樣嗎？②增強只做在<b>訓練資料</b>上，驗證和測試資料要保持原樣，分數才反映真實表現。</div>

<h4>六、考場上我怎麼做</h4>
<table>
<thead><tr><th>看到題目有這些字</th><th>我先做的事</th></tr></thead>
<tbody>
<tr><td>「降低模型複雜度」</td><td>圈起來；加特徵、加層數、加訓練回合的選項不選</td></tr>
<tr><td>「不再增加資料」</td><td>補資料類的選項先放一邊，找管模型的做法</td></tr>
<tr><td>「只有 N 張」「角度、光線類似」</td><td>沒有其他限制時，想資料增強</td></tr>
<tr><td>「最不適合」「不是」</td><td>圈起來，每個選項先標 ✓ 或 ✗ 再選</td></tr>
<tr><td>影像旋轉、翻轉</td><td>問一句：答案會不會因此改變？</td></tr>
</tbody>
</table>

<div class="tip-box tip-info">💡 <b>我自己的教訓</b>：先看題目叫我解決什麼，再看病人缺什麼。藥都認得，開錯一樣沒用。</div>

<p style="margin-top:24px">想看過擬合和欠擬合的差別，可以玩我做的<a href="ipas-過擬合模型.html">過擬合 3D 模型</a>；想實際練題，可以到<a href="ipas-s3-mock-exam.html">科目三模擬考</a>。</p>`},
  {id:'a15',date:'2026-12-08',cover:'images/a15-cover-godzilla.webp',tags:['iPAS','AI'],title:'損失飛到 NaN，我居然怪 Dropout：學習率題我錯了 3 次',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，損失震盪、越來越大、變成 NaN 這類題目，我被 Adam 和 Dropout 拐走，一共錯了 3 次。這篇用哥吉拉蒙眼下山的比喻，加上一個親手跑過的小實驗和症狀對照表，幫你記住：先怪學習率太大。',
   body:`<img src="images/a15-cover-godzilla.webp" alt="損失飛到 NaN 我卻怪 Dropout：學習率題我錯了 3 次">
<div class="notion-asset-caption">哥吉拉蒙著眼下山找谷底，一步跨太大，直接飛出地球</div>

<div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
<ul>
<li>損失「震盪」「越來越大」「變成 NaN」，為什麼三種症狀都先怪學習率太大</li>
<li>我同一種題型錯了 3 次，每次都被一個很有說服力的干擾項拐走</li>
<li>用一個 5 行小實驗，親眼看學習率怎麼把損失推成 NaN</li>
<li>一張症狀對照表，看到題目症狀就能對上病因</li>
</ul></div>

<p>先說結論：我每次都不是不會，是<b>太會聯想</b>。看到「損失不穩」，腦中馬上跳出一排名詞：Adam、Dropout、正則化……每個都聽起來很專業，每個都想幫忙，只有「把學習率調小」這種超無聊的答案，被我晾在旁邊。</p>
<p>結果錯題本裡，這一類（L23103-3b）<b>一共錯了 3 次</b>。</p>

<hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

<h4>一、我 3 次是怎麼被拐走的</h4>
<table>
<thead><tr><th>日期</th><th>題目重點</th><th>我選的</th><th>正解</th><th>我的內心戲</th></tr></thead>
<tbody>
<tr><td>09/20</td><td>SGD 學習率 0.5，損失一直震盪，選哪個改善</td><td>換成 Adam</td><td>把學習率降低</td><td>「Adam 比較高級，一定比較強」</td></tr>
<tr><td>10/31</td><td>SGD 損失在高處劇烈震盪、無法收斂，最直接的改善</td><td>換成 Adam</td><td>把學習率調小</td><td>「上次錯過了，這次換個說法我就認不出來」</td></tr>
<tr><td>10/31</td><td>損失越來越大，幾個 epoch 後變成 NaN，最可能原因</td><td>Dropout 比例過低</td><td>學習率過大</td><td>「Dropout 好像跟訓練有關，選它準沒錯」</td></tr>
</tbody>
</table>
<div class="tip-box tip-warn">⚠️ 第二次的題目我甚至在同一天又錯了一次。當時我還覺得自己很勤奮，連續兩題都在認真選錯。</div>

<h4>二、哥吉拉蒙眼下山</h4>
<p>想像哥吉拉被蒙住眼睛，丟在山谷旁邊的山坡上，任務是走到谷底。他看不到整座山，只能用腳感覺「這裡往哪邊比較低」，然後<b>跨一步</b>。這一步跨多大，就是<b>學習率</b>。</p>

<table>
<thead><tr><th>步伐</th><th>哥吉拉的下場</th><th>損失曲線</th></tr></thead>
<tbody>
<tr><td>太小</td><td>一步只挪 1 公分，走到天黑還在半山腰，基多拉已經睡著了</td><td>下降得超級慢</td></tr>
<tr><td>剛好</td><td>穩穩走到谷底，收工吃晚餐</td><td>順順下降</td></tr>
<tr><td>太大</td><td>一步跨過谷底，落在對面山坡，而且比出發點還高</td><td>在高處震盪</td></tr>
<tr><td>大到離譜</td><td>每跨一步就彈得更高，最後飛出大氣層</td><td>越來越大，然後 NaN</td></tr>
</tbody>
</table>

<img src="images/a15-valley-godzilla.webp" alt="哥吉拉蒙眼下山：步伐太小、剛好、太大三種結果">
<div class="notion-asset-caption">三種步伐，三種人生</div>

<p>基多拉的三顆頭又開始開會了。左頭：「換個更高級的下山方法！」中頭：「把你腦袋隨機關掉一部分，會比較謙虛！」右頭：「把步伐縮小一點。」</p>
<p>題目問「<b>最直接</b>」的時候，要選的就是右頭。左頭和中頭不是壞人，只是沒對準病因，哥吉拉現在的問題是<b>腿太長</b>，不是眼睛被蒙住。</p>

<h4>三、5 行程式，親眼看它飛出地球</h4>
<p>光講比喻不夠有感，我實際跑了一個最小的例子：目標是把 <code>x²</code> 降到最低（谷底在 x = 0），每一步 x 更新成 <code>x − 學習率 × 2x</code>，起點 x = 1。</p>

<table>
<thead><tr><th>學習率</th><th>x 的前幾步</th><th>發生什麼事</th></tr></thead>
<tbody>
<tr><td>0.1</td><td>1 → 0.8 → 0.64 → 0.51 → 0.41 ……</td><td>每步縮小 20%，穩穩走向 0</td></tr>
<tr><td>1.0</td><td>1 → −1 → 1 → −1 → 1 ……</td><td>永遠在兩岸跳來跳去，<b>震盪</b>，到不了谷底</td></tr>
<tr><td>1.1</td><td>1 → −1.2 → 1.44 → −1.73 → 2.07 ……</td><td>每步彈得更遠，<b>發散</b></td></tr>
<tr><td>10</td><td>每步放大約 19 倍</td><td>第 242 步變成 inf（無限大），第 243 步變成 <b>NaN</b></td></tr>
</tbody>
</table>

<img src="images/a15-curves-godzilla.webp" alt="同一座山，四種學習率：0.1 穩穩下山、1.0 來回震盪、1.1 越彈越高、10 飛出畫面變成 NaN">
<div class="notion-asset-caption">同一座山，同一個哥吉拉，只差一個數字</div>

<div class="tip-box tip-info">💡 <b>NaN 是怎麼來的？</b>NaN 是 Not a Number，「這不是一個數字」。電腦能存的數字有上限，一直放大就會溢位變成 inf；然後下一步要算「inf − inf」，電腦也算不出來，只好舉白旗，吐出 NaN。所以 NaN 的背後，通常是損失先一路爆炸。</div>

<p>你看，同一個程式，只改了學習率一個數字，結果從「優雅下山」變成「飛出地球」。這就是為什麼考題看到<b>震盪、損失越來越大、NaN</b>，第一個要想到的都是同一個嫌犯。</p>

<h4>四、症狀對照表（考前背這張）</h4>
<table>
<thead><tr><th>題目的症狀</th><th>最可能的病因</th><th>最直接的處方</th></tr></thead>
<tbody>
<tr><td>損失下降得非常慢</td><td>學習率太小</td><td>調大一點</td></tr>
<tr><td>損失在高處劇烈震盪、無法收斂</td><td>學習率太大</td><td>調小</td></tr>
<tr><td>損失越來越大</td><td>學習率太大</td><td>調小</td></tr>
<tr><td>損失變成 NaN</td><td>學習率過大（損失爆炸）</td><td>調小</td></tr>
<tr><td>訓練損失一直降，驗證損失卻上升</td><td>過擬合，<b>不是</b>學習率</td><td>看上一篇：資料增強、Dropout、L2</td></tr>
</tbody>
</table>
<div class="tip-box tip-warn">⚠️ 最後一列要小心：「訓練好、驗證差」是過擬合，Dropout 才有戲；「訓練本身就壞掉」才是學習率的事。我 10/31 那題，就是把兩種病搞混。</div>

<div class="tip-box tip-info">💡 <b>補充</b>：這篇只談 iPAS 科目三的考法。實務上 NaN 也可能來自資料有缺值、算 log(0) 或除以 0 等原因，遇到時要逐項排查。但考題給的選項裡有「學習率過大」，它幾乎就是標準答案。</div>

<h4>五、考場上我怎麼做</h4>
<table>
<thead><tr><th>看到題目有這些字</th><th>我先做的事</th></tr></thead>
<tbody>
<tr><td>「震盪」「無法收斂」</td><td>先想學習率太大，找「調小」的選項</td></tr>
<tr><td>「損失越來越大」「NaN」</td><td>直接連到學習率過大，Dropout 之類的選項先放一邊</td></tr>
<tr><td>「最直接」</td><td>針對病因的選項優先，換優化器之類的間接做法排後面</td></tr>
<tr><td>「訓練好、驗證差」</td><td>改想過擬合，不是學習率</td></tr>
</tbody>
</table>

<div class="tip-box tip-info">💡 <b>我自己的教訓</b>：越專業的選項越要小心，答案常常是那個最無聊的。哥吉拉飛出地球，不是因為他腦袋不夠隨機，是因為腿太長。</div>

<p style="margin-top:24px">想看過擬合怎麼處理，可以讀上一篇的兩問判斷法；想實際練題，可以到<a href="ipas-s3-mock-exam.html">科目三模擬考</a>，把這種「選項都很專業」的題型多考幾次。</p>`},
  {id:'a16',date:'2026-12-15',cover:'images/a16-cover-godzilla.webp',tags:['iPAS','AI'],title:'程式輸出題的 18 顆地雷：哥吉拉一路踩，踩出一張雷區地圖',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三時，程式輸出題一不小心就踩雷。這篇用哥吉拉走雷區的比喻，把 18 顆地雷分成方向雷、少一步雷、名字雷三種埋法，附一個親手跑過的全猜 0 小實驗，和 3 個不用跑程式的拆雷檢查。',
   body:`<img src="images/a16-cover-godzilla.webp" alt="哥吉拉走在程式輸出題的雷區，腳下冒出 18 顆地雷">
<div class="notion-asset-caption">哥吉拉走進「程式輸出題」雷區，一腳踩下去，轟！</div>

<div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
<ul>
<li>iPAS 科目三的「程式輸出題」：考場沒有 Enter 鍵，只能用腦袋當 Python</li>
<li>這片雷區我整理出 <b>18 顆地雷</b>，分成 3 種埋法，看懂埋法就能繞開</li>
<li>一個親自跑過的小實驗：全猜 0 的模型，Accuracy 95% 為什麼還是廢物</li>
<li>3 個考場拆雷檢查，不用跑程式也能抓到算錯</li>
</ul></div>

<p>程式輸出題長這樣：題目給你 3～5 行程式，問你「<b>印出來是什麼</b>」。平常寫程式，不確定就按 Enter 跑一下；考場上沒有 Enter 鍵，哥吉拉只能<b>用腦袋當 Python</b>。</p>
<p>聽起來很簡單？這片雷區看起來是一片平地，其實<b>每隔幾步就埋著一顆</b>。哥吉拉一路踩，踩出了一張雷區地圖。</p>

<hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

<h4>一、基多拉的三個探雷員</h4>
<p>哥吉拉出發前，基多拉的三顆頭都自願當探雷員：</p>
<table>
<thead><tr><th>基多拉的頭</th><th>探雷方式</th><th>戰績</th></tr></thead>
<tbody>
<tr><td>左頭</td><td>「看起來就是這個！」（憑第一眼，不驗算）</td><td>踩雷王</td></tr>
<tr><td>中頭</td><td>「選項 B 看起來最漂亮，選它。」</td><td>踩雷王第二名</td></tr>
<tr><td>右頭</td><td>「等一下，先檢查答案長度對不對。」</td><td>最無聊，但活到最後</td></tr>
</tbody>
</table>
<p>結論：<b>聽右頭的</b>。接下來這 18 顆雷，每一顆都是左頭和中頭踩出來的。</p>

<h4>二、雷區地圖：3 種埋法</h4>
<img src="images/a16-minefield-godzilla.webp" alt="雷區地圖：方向雷、少一步雷、名字雷三種埋法">
<div class="notion-asset-caption">哥吉拉拿著地圖研究，基多拉三顆頭各指一個方向</div>


<p><b>第一種：方向雷（7 顆）</b>。橫的、直的、左邊、右邊、列、欄，哥吉拉永遠只記得一半。</p>
<table>
<thead><tr><th>地雷位置</th><th>哥吉拉的一腳</th><th>實際答案</th><th>為什麼會爆</th></tr></thead>
<tbody>
<tr><td><code>A.sum(axis=1)</code>，A 是 2×3</td><td>[5 7 9]</td><td>[6 15]</td><td>axis=1 是橫著加每一列，答案長度＝列數 2</td></tr>
<tr><td><code>A.sum(axis=0)</code>，同一個 A</td><td>[6 15]</td><td>[5 7 9]</td><td>axis=0 是直著加每一欄，答案長度＝欄數 3；上一顆剛爆完，這顆又選反</td></tr>
<tr><td><code>df.isna().mean()</code>，欄 a、b 缺值比例</td><td>[0.67, 0.33]</td><td>[0.33, 0.67]</td><td>答案照欄名順序排，a 缺 1 個、b 缺 2 個，a、b 顛倒了</td></tr>
<tr><td><code>B @ A</code>，B 是交換矩陣</td><td>[[6 5],[8 7]]</td><td>[[7 8],[5 6]]</td><td>B 站左邊，動的是兩列；[[6 5],[8 7]] 是 A @ B 的結果。口訣：右乘動欄，左乘動列</td></tr>
<tr><td><code>confusion_matrix</code> 的排法</td><td>[[2,1],[2,1]]</td><td>[[2,1],[1,2]]</td><td>sklearn 排法是 [[TN,FP],[FN,TP]]；真實為 1 有 3 筆，第二列總和要是 3</td></tr>
<tr><td>PCA 主成分個數（100 筆 × 6 特徵）</td><td>100</td><td>6</td><td>主成分個數看特徵數（欄），不看樣本數（列）</td></tr>
<tr><td><code>train_test_split</code> 印 a、b 的形狀</td><td>(40,) (10,)</td><td>(40, 2) (10, 2)</td><td>回傳順序是 X訓練、X測試、y訓練、y測試；a、b 是 X 那組，有 2 欄</td></tr>
</tbody>
</table>
<div class="tip-box tip-warn">⚠️ axis 那兩顆雷連續爆，而且<b>剛好選反</b>。哥吉拉一度懷疑自己的直覺是反著裝的，但只要永遠選另一個也不行，因為直覺有時是對的，只是不穩定。</div>

<p><b>第二種：少一步雷（7 顆）</b>。公式明明知道，但少乘一個數、少減一個東西，就轟。</p>
<table>
<thead><tr><th>地雷位置</th><th>漏掉的那一步</th></tr></thead>
<tbody>
<tr><td>Softmax：<code>np.exp(z)/np.exp(z).sum()</code></td><td>沒認出這是 Softmax，沒想到<b>總和一定是 1</b>，總和不是 1 的選項直接刪</td></tr>
<tr><td>離群值上圍籬 <code>q3 + 1.5*iqr</code></td><td>圍籬是 Q3 再往外加 1.5×IQR＝14.5，不是只要大於 Q3；所以 9 不算離群，只有 100 是</td></tr>
<tr><td>StandardScaler，訓練集 fit、轉測試集</td><td>平均與標準差來自<b>訓練集</b>（5、5），(20−5)÷5＝3.0</td></tr>
<tr><td><code>r2_score</code></td><td>殘差平方和是 1+0+1+0＝2（不是 1），R²＝1−2÷20＝0.9</td></tr>
<tr><td><code>mean_absolute_error</code></td><td>名字寫 absolute 就是絕對值，不是平方；(2+0+4+0)÷4＝1.5</td></tr>
<tr><td>梯度裁剪 g=[30,40]、max_norm=5</td><td>長度是 50，縮小倍數是 5÷50＝0.1，結果 [3.0, 4.0]；只除以 50 會漏掉乘回上限</td></tr>
<tr><td>梯度裁剪 g=[3,4]、max_norm=10</td><td>倍數 2.0，但 <code>min(1.0, 2.0)</code> 取 1.0，裁剪只縮小不放大，所以不動</td></tr>
</tbody>
</table>

<p><b>第三種：名字雷（4 顆）</b>。看到函數名字，大腦自動腦補它的意思，腦補錯了就爆。</p>
<table>
<thead><tr><th>地雷位置</th><th>哥吉拉腦補的</th><th>實際上</th></tr></thead>
<tbody>
<tr><td><code>pd.Series([10,20,30,40]).shift(1)</code></td><td>[nan, 20, 30, 40]，只把第一個換成 NaN</td><td>[nan, 10, 20, 30]，整排往下搬一格，尾巴被擠掉</td></tr>
<tr><td><code>get_dummies(df, drop_first=True)</code> 的欄名</td><td>[sex_female, sex_male]</td><td>[sex_male]，字母排最前的 female 被丟掉</td></tr>
<tr><td>全猜 0：<code>accuracy_score</code> 和 <code>f1_score</code></td><td>F1 應該有個中間值 0.5</td><td>0.8 和 0.0，TP＝0 就一路歸零</td></tr>
<tr><td>全猜 0：Accuracy 和少數類 Recall</td><td>0.05 和 0.95（兩個放反）</td><td>0.95 和 0.0</td></tr>
</tbody>
</table>
<p>最後兩顆是同一個考點「全猜多數類」，這顆雷<b>哥吉拉前後踩了 4 次</b>。基多拉三顆頭同時嘆氣。</p>

<h4>三、親自跑一次：95 分的廢物模型</h4>
<p>既然那顆雷這麼愛爆，乾脆在考場外把它拆開看。設定：100 筆資料，95 筆是 0（正常），5 筆是 1（瑕疵）。模型很懶，<b>每一筆都猜 0</b>。</p>
<table>
<thead><tr><th>指標</th><th>算法</th><th>結果</th></tr></thead>
<tbody>
<tr><td>Accuracy</td><td>猜對 95 筆 ÷ 100 筆</td><td><b>0.95</b></td></tr>
<tr><td>少數類 Recall</td><td>抓到 0 個瑕疵 ÷ 實際 5 個</td><td><b>0.0</b></td></tr>
<tr><td>F1（少數類）</td><td>Recall 是 0，就不用算了</td><td><b>0.0</b></td></tr>
</tbody>
</table>
<div class="tip-box tip-info">💡 <b>白話版</b>：保全整晚坐在椅子上說「沒事沒事沒事」，365 天裡 360 天真的沒事，準確率 98.6%。但來的那 5 天小偷，他一個都沒抓到。他不是好保全，只是運氣好，剛好小偷很少。</div>
<img src="images/a16-guard-godzilla.webp" alt="準確率 95%，一個賊都沒抓到：保全哥吉拉睡著，窗外 5 個小偷走過">
<div class="notion-asset-caption">螢幕上的 95% 很漂亮，窗外的 5 個小偷也很漂亮</div>

<p>所以看到「<b>全部預測為 0</b>」，反應只有一個：<b>先寫 TP＝0，Recall＝0，再去算 Accuracy</b>。順序不能反，先算出漂亮的 0.95，就是踩雷的前一步。</p>

<h4>四、考場拆雷：3 個不用跑程式的檢查</h4>
<table>
<thead><tr><th>拆雷工具</th><th>怎麼用</th><th>能拆哪幾顆</th></tr></thead>
<tbody>
<tr><td>① 看答案長度</td><td><code>axis=1</code> 答案長度＝列數；<code>axis=0</code> 長度＝欄數</td><td>axis 兩顆、PCA、split 形狀</td></tr>
<tr><td>② 看總和</td><td>Softmax 總和＝1；沒指定個數的 PCA，比例加起來＝1.0；混淆矩陣每列總和＝該真實類別的筆數</td><td>Softmax、PCA、混淆矩陣</td></tr>
<tr><td>③ 反問「我漏了誰」</td><td>裁剪後新長度要剛好等於 max_norm；R² 的分母要有；MAE 先看名字是絕對值</td><td>梯度裁剪、R²、MAE、IQR 圍籬</td></tr>
</tbody>
</table>
<div class="tip-box tip-warn">⚠️ 這 3 個工具不是萬能。<code>shift</code> 和 <code>drop_first</code> 這種「函數行為」的雷，沒有工具可拆，只能<b>認得它</b>：shift(1)＝整排往下搬一格；drop_first＝丟掉字母排最前面的類別。</div>

<h4>五、過雷區的走法</h4>
<table>
<thead><tr><th>看到題目有這些字</th><th>先做的事</th></tr></thead>
<tbody>
<tr><td><code>print(...)</code></td><td>先看它印的是<b>哪一個變數</b>，再往回找</td></tr>
<tr><td><code>axis</code>、<code>@</code>、<code>shape</code></td><td>畫一個小方格，標出列和欄，再算</td></tr>
<tr><td>「全部預測為 0」</td><td>寫 TP、FN、FP、TN 四格，再算 Accuracy</td></tr>
<tr><td>選項長得很像</td><td>先用答案長度和總和刪掉兩個，再細算</td></tr>
</tbody>
</table>

<div class="tip-box tip-info">💡 <b>最後一句</b>：程式輸出題考的不是會不會寫 Python，是敢不敢相信自己的第一眼。哥吉拉的第一眼很準，可惜準在踩雷的位置。</div>

<p style="margin-top:24px">想練手感，可以到<a href="ipas-s3-python-traps.html">Python 陷阱題</a>把這 3 種雷親手踩一遍；想看分類指標怎麼算，可以讀<a href="ipas-s3-calc-mock.html">計算題模擬考</a>。</p>
`},
  {id:'a17',date:'2026-12-27',cover:'images/ipas-final-cover-godzilla.webp',tags:['iPAS','AI'],title:'錯了 108 筆之後：一隻非工程師哥吉拉的 iPAS AI 中級通關紀錄',
   excerpt:'準備 iPAS AI 應用規劃師中級科目三，不是工程師要怎麼過關？這篇是系列完結篇：哥吉拉拿著塑膠湯匙走進地下城，靠從考卷倒著學、一題變四題，和一本記了 108 筆的錯題本走出來。附錯題排行榜與前十篇攻略索引。',
   body:`<img src="images/ipas-final-cover-godzilla.webp" alt="封面：哥吉拉抱著錯題本，站在考場門口">
<div class="notion-asset-caption">通關了。懷裡那本，是一路上每次倒下的紀錄</div>

<div class="summary-box"><div class="summary-title">🎯 這篇文章帶你搞懂</div>
<ul>
<li>不是工程師，準備 iPAS 中級科目三會先卡在哪一關</li>
<li>先偷看魔王的招式再練功：從考卷倒著學的 4 個步驟</li>
<li>一道考古題怎麼變成四道，讓「背答案」失效</li>
<li>108 筆錯題統計出來的排行榜，和 5 個跟觀念無關的壞習慣</li>
</ul></div>

<p>哥吉拉通過 iPAS AI 應用規劃師中級了，考的是科目一和科目三「機器學習」。</p>
<p>先說清楚，這隻哥吉拉<b>不是工程師</b>。（他是誰？就是這個部落格的主人，只是尾巴比較長。）科目三要考矩陣、機率、損失函數，還要看 Python 程式碼。對他來說，這就像拿著一把塑膠湯匙走進地下城。</p>
<p>他能走出來，靠的不是突然變聰明，是一本<b>錯題本</b>。玩遊戲倒下了會回到存檔點，錯題本就是他的存檔點：從 6 月到 11 月，有編號的紀錄一共 <b>108 筆</b>。</p>

<hr style="border:none;border-top:1px solid var(--border);margin:24px 0">

<h4>一、第一關就卡住：看懂了，卻選不出來</h4>
<p>進場前先盤點裝備，最破的一件是<b>基礎數學</b>：機率統計、矩陣、微分與最佳化。</p>
<p>但真正讓哥吉拉抱頭的是另一件事：定義明明背得出來，題目換個情境就不會選。</p>
<img src="images/ipas-final-stuck-godzilla.webp" alt="深夜書房，哥吉拉面對滿桌講義抱頭">
<div class="notion-asset-caption">「定義我會背啊⋯⋯」可惜考卷沒有要他背</div>
<p>隊友基多拉有三顆頭，遇到題目各有主張：</p>
<table>
<thead><tr><th>基多拉的頭</th><th>解題方式</th><th>下場</th></tr></thead>
<tbody>
<tr><td>左頭</td><td>「這個名詞我看過！」看到眼熟的就選</td><td>名詞是對的，用在這題是錯的</td></tr>
<tr><td>中頭</td><td>「這個選項寫得最長，一定是它。」</td><td>長得漂亮，不代表答對</td></tr>
<tr><td>右頭</td><td>「題目最後一句到底在問什麼？」</td><td>最囉唆，但活到最後</td></tr>
</tbody>
</table>
<p>右頭說的才是重點，因為背定義跟解題是兩回事：</p>
<table>
<thead><tr><th>只背定義</th><th>考題實際在問的</th></tr></thead>
<tbody>
<tr><td>說得出 L1、L2 的定義</td><td>要讓不重要的特徵歸零，該選哪一個</td></tr>
<tr><td>知道 Precision、Recall 是什麼</td><td>漏抓代價很高的情境，該看哪個指標</td></tr>
<tr><td>聽過資料洩漏</td><td>這段程式的前處理順序，哪裡有問題</td></tr>
</tbody>
</table>

<h4>二、先偷看魔王的招式，再決定練什麼</h4>
<p>科目三的知識點排起來長長一串，從第一頁讀到最後一頁，很容易把力氣花在少考的地方。哥吉拉改成<b>從考卷倒著學</b>。</p>
<div class="step-block"><div class="step-title"><span class="step-num">STEP 1</span>比對考古題</div><p>拿 114 年第二次、115 年第一次兩份科目三考古題，逐題標出它在考哪個觀念。</p><div class="step-done">✅ 完成：手上有一份魔王常用招式表</div></div>
<div class="step-block"><div class="step-title"><span class="step-num">STEP 2</span>排優先順序</div><p>兩份都出現的先學，只出現一次的排後面，沒出現過的最後補。</p><div class="step-done">✅ 完成：知道今天該打哪一隻</div></div>
<div class="step-block"><div class="step-title"><span class="step-num">STEP 3</span>用費曼學習法驗收</div><p>費曼學習法就是用白話把觀念講給別人聽，講不順代表還沒懂。哥吉拉請 AI 當追問的人：換句話再說一次、舉個反例、再說說它跟相近的觀念差在哪。</p><div class="step-done">✅ 完成：三層追問和驗收題都過了</div></div>
<div class="step-block"><div class="step-title"><span class="step-num">STEP 4</span>整理成知識卡</div><p>一個觀念寫一張卡，放進 Obsidian（一套能把筆記互相連結的軟體）。卡上固定寫「看到什麼詞，就想到這個觀念」。</p><div class="step-done">✅ 完成：能從題目的關鍵字找回觀念</div></div>
<img src="images/ipas-final-cards-godzilla.webp" alt="哥吉拉把知識卡釘上牆，用紅線連起來">
<div class="notion-asset-caption">看起來像在辦案。嫌犯是「過擬合」，共犯是「資料洩漏」</div>
<div class="tip-box tip-info">💡 <span>卡片上最實用的，是「看到什麼詞，就想到哪個觀念」這一欄。考卷不會先告訴你它在考什麼，它只丟給你情境和關鍵字，<b>要練的是從關鍵字走回觀念</b>。</span></div>

<h4>三、同一隻怪打四次：一道原題＋三道變化</h4>
<p>考古題只做原題，做到後來會記得「這題選 C」。左頭很得意，說他全都會了。右頭把題目換了兩個字，左頭就安靜了。</p>
<p>所以後期改成每道原題後面接三道變化題，一次只做一題。拿「輸出層怎麼接」示範：</p>
<table>
<thead><tr><th>題目</th><th>改了什麼</th><th>示範題</th><th>答案</th></tr></thead>
<tbody>
<tr><td><span style="white-space:nowrap">原題</span></td><td><span style="white-space:nowrap">考古題本身</span></td><td>PyTorch 三類互斥、用 <code>CrossEntropyLoss</code>，輸出層怎麼接？</td><td>輸出 3 個數字，不接 Softmax（損失函數裡已經包含了）</td></tr>
<tr><td><span style="white-space:nowrap">變化一</span></td><td><span style="white-space:nowrap">換情境</span></td><td>三類換成貓、狗、兔子，一張照片只有一隻</td><td>一樣，換湯不換藥</td></tr>
<tr><td><span style="white-space:nowrap">變化二</span></td><td><span style="white-space:nowrap">改陷阱</span></td><td>改成 3 種疾病，<b>可以同時有</b></td><td>改用 Sigmoid，配二元交叉熵</td></tr>
<tr><td><span style="white-space:nowrap">變化三</span></td><td><span style="white-space:nowrap">加深</span></td><td>承上，損失函數用 <code>BCEWithLogitsLoss</code>，還要自己接 Sigmoid 嗎？</td><td>不用，它也已經包含了</td></tr>
</tbody>
</table>
<img src="images/ipas-final-variants-godzilla.webp" alt="地下城寶箱飛出四張題目卡">
<div class="notion-asset-caption">打開一個寶箱，跳出四隻怪。這箱子不太划算，但很有用</div>
<p>答錯的觀念，整理成一句口訣寫回知識卡。下次複習直接看口訣，不用重新找自己倒在哪裡。</p>
<div class="tip-box tip-warn">⚠️ <span>用 AI 出變化題時，<b>AI 的答案和解析也可能出錯</b>。有疑問就回頭查官方學習指引；程式題最好實際跑一次再相信。</span></div>

<h4>四、頒獎典禮：錯題排行榜</h4>
<p>錯題本記的是「哪一題錯」。考完後把 108 筆攤開來數，才看得到「<b>同一個坑掉進去幾次</b>」。</p>
<table>
<thead><tr><th>名次</th><th>題型</th><th>筆數</th><th>哥吉拉最常踩的那一腳</th></tr></thead>
<tbody>
<tr><td>🥇 1</td><td>輸出層與損失函數搭配</td><td>9</td><td>多標籤配成 Softmax</td></tr>
<tr><td>🥈 2</td><td>分類評估指標</td><td>8</td><td>Precision 與 Recall 的分母對調</td></tr>
<tr><td>🥉 3</td><td>損失函數與離群值</td><td>6</td><td>不想被離群值拉走，卻選了 MSE</td></tr>
<tr><td>🥉 3</td><td>Dropout 的訓練與推論模式</td><td>6</td><td>以為推論時還會隨機關掉神經元</td></tr>
<tr><td>5</td><td>模型壓縮</td><td>5</td><td>量化和剪枝的定義互換</td></tr>
</tbody>
</table>
<img src="images/ipas-final-ranking-godzilla.webp" alt="基多拉站上錯題排行榜頒獎台，哥吉拉在旁邊做筆記">
<div class="notion-asset-caption">「怎麼又是我第一名？」全場只有哥吉拉在認真做筆記</div>
<p>把前五名加起來：9＋8＋6＋6＋5＝<b>34 筆，占 108 筆的 31.5%</b>。也就是說，快三分之一的錯，集中在五個坑裡。</p>
<div class="tip-box tip-info">💡 <span><b>白話版</b>：家裡地板有五塊會絆倒人的磁磚。與其練習跌倒的姿勢，不如先把那五塊修好。</span></div>
<p>整理出來的坑，後來寫成十篇闖關攻略，卡在哪一關就點哪一篇：</p>
<table>
<thead><tr><th>關卡</th><th>攻略</th></tr></thead>
<tbody>
<tr><td>輸出層關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a7';renderNav();renderMain();window.scrollTo(0,0);">輸出層該接 Sigmoid 還是 Softmax</a></td></tr>
<tr><td>否定題關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a8';renderNav();renderMain();window.scrollTo(0,0);">「下列何者最不正確」怎麼解</a></td></tr>
<tr><td>偷看關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a9';renderNav();renderMain();window.scrollTo(0,0);">資料洩漏與 Pipeline 怎麼判斷</a></td></tr>
<tr><td>假高分關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a10';renderNav();renderMain();window.scrollTo(0,0);">Accuracy 95%，卻一個詐騙都沒抓到</a></td></tr>
<tr><td>檢定關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a11';renderNav();renderMain();window.scrollTo(0,0);">統計檢定怎麼選</a></td></tr>
<tr><td>瘦身關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a12';renderNav();renderMain();window.scrollTo(0,0);">量化、剪枝、知識蒸餾怎麼分</a></td></tr>
<tr><td>公平關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a13';renderNav();renderMain();window.scrollTo(0,0);">公平性指標先問「分母是誰」</a></td></tr>
<tr><td>死背關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a14';renderNav();renderMain();window.scrollTo(0,0);">過擬合該用資料增強還是降低複雜度</a></td></tr>
<tr><td>下山關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a15';renderNav();renderMain();window.scrollTo(0,0);">學習率太大與 NaN</a></td></tr>
<tr><td>地雷關</td><td><a href="#" onclick="event.preventDefault();currentSection='articles-iPAS';currentArticle='a16';renderNav();renderMain();window.scrollTo(0,0);">程式輸出題的 18 顆地雷</a></td></tr>
</tbody>
</table>
<p style="font-size:.88rem;color:var(--text2)">小提醒：排行榜只算有編號的紀錄，並依知識點歸類；各篇攻略是依題型另外翻紀錄數的，所以兩邊的次數會不一樣。</p>

<h4>五、五個跟觀念無關的壞習慣</h4>
<p>錯題看久了會發現，有些分數不是被魔王打掉的，是哥吉拉自己絆到尾巴。</p>
<table>
<thead><tr><th>壞習慣</th><th>絆倒的樣子</th><th>考場上的做法</th></tr></thead>
<tbody>
<tr><td>否定題選到正確的敘述</td><td>題目問「最不正確」，他開心地選了最正確的</td><td>先圈題目最後一句，四個選項逐項標 ✓／✗</td></tr>
<tr><td>漏看關鍵字</td><td>題目說要「降低模型複雜度」，他跑去加照片</td><td>把這類條件圈起來再看選項</td></tr>
<tr><td>兩個條件只滿足一個</td><td>顧到前面，忘了後面</td><td>把條件編號，選項要全部符合</td></tr>
<tr><td>被背景故事帶走</td><td>看到「病歷」就緊張，忘了題目在問什麼</td><td>先判斷是哪一類題型，再看情境名詞</td></tr>
<tr><td>只憑感覺選字母</td><td>中頭：「就 B 吧。」</td><td>旁邊寫幾個字的理由或算式</td></tr>
</tbody>
</table>
<div class="tip-box tip-info">💡 <span><b>哥吉拉的教訓</b>：看解析時覺得懂，不代表下次會對。先自己寫出理由或算式，才分得出是真的懂，還是剛好猜中。</span></div>

<h4>六、通關之後</h4>
<p>通關畫面跑完，知識卡和錯題本都還在。之後工作上遇到 AI 的問題，哥吉拉有地方可以回頭查，不用再從塑膠湯匙開始。</p>
<p>如果你也不是本科背景，可以從這三件事開始：</p>
<ol><li>先找考古題，看清楚魔王會出什麼招。</li><li>每個觀念用自己的話講一次，講不順就再學一次。</li><li>錯題記下來，而且<b>要回頭數</b>。</li></ol>
<img src="images/ipas-final-pass-godzilla.webp" alt="夕陽草地上，哥吉拉舉杯，和基多拉一起慶祝">
<div class="notion-asset-caption">搞定！三顆頭難得意見一致</div>
<div class="tip-box tip-info">💡 <span><b>最後一句</b>：錯題本變厚不是壞消息。每一筆都是一個已經被找到的坑，真正可怕的是那些還沒踩到的。</span></div>

<p style="margin-top:24px">恭喜你看到這裡。換你進場了：<a href="ipas-s3-mock-exam.html">科目三模擬考</a>會從 600 題裡隨機抽 50 題，記得帶上你的錯題本。</p>
`}
];
