# Le Train-Musée

这是一趟从 2046 年出发、穿越英吉利海峡的 35 分钟博物馆列车。在线试玩：<https://forestdusk233.github.io/train-musee/>，首次打开后断网也能重新登车。旅程使用虚拟筹码，刷新或重新登车会开始新的一趟。

**Visite express** — Montez à bord et cliquez sur la table. **Blackjack** ouvre les jeux, **Enchères** ouvre la vente. Après un achat, levez-vous et regardez à droite. Cliquez sur l’objet dans la vitrine pour lire sa fiche. À la fin du voyage, **Visiter les 12 objets** ouvre toute la collection, même si vous n’avez pas joué.

**Quick visit** — Board, sit at the table and choose **Auction**. Bid or pass, then stand up and turn right to inspect a purchase. The flag on the left wall switches languages. The journey summary opens all twelve exhibits for every passenger.

## 评审配置

登车前或行程中，依次按 **↑ ↑ ↓ ↓ ← → ← → B A**。右下角会出现扳手，点击或按回车可打开评审配置。可以修改筹码、设定剩余车程（00:00 至 35:00）、选择 **1、2、5、10、30、60 倍速**，也可以勾选“解锁全部藏品”，再点 **Valider / Confirm**。取消或按 Esc 会放弃这次编辑。

面板打开时，车程和拍卖冷却暂停。倍率同时作用于两者，例如 60 倍速下，三分钟的拍卖冷却只需三个现实秒。直接改剩余车程会同步路段和车钟，冷却保留原进度。设置 00:00 会在行程中触发正常到站。解锁后，右墙的十二件实物和线索立即开放，拍卖显示已集齐。评审操作不计入调查统计，重新登车后恢复默认设置。

**Jury / Reviewers** — **↑ ↑ ↓ ↓ ← → ← → B A**. Ouvrez la clé en bas à droite pour régler les jetons, le temps, la vitesse ou débloquer toute la collection. Open the wrench in the lower right to change chips, remaining time and speed, or unlock all exhibits.

## 赌桌与拍卖

登车时有 30 枚筹码。平板的 **Blackjack** 入口每次给出三张游戏签，第一组包含 21 点和骰子猜大小。另五种游戏为猜下张牌的大小、单张扑克、赛马、刮刮卡和开碗猜单双。只有买到藏品才换签。下注前可以看到规则和赔率，起身或切页会保留牌局。输光后回赌桌可领 5 枚补给，离车时尚未结算的牌局退回实付筹码。

- 拍卖先给剪影、年份和一句介绍。每件的起拍价等于其基础价加上已收藏件数的两倍。拿到三件后，下一件就在自己的基础价上加 6 枚。
- 竞拍者在拍品出现时确定预算。预算为 2 枚，加上每件已收藏物的 3 枚、0 至 2 枚随机余量，以及玩家余额带来的加成。旅客的余额加成为向下取整的 `log2(余额 + 1)`，收藏家的加成为向下取整的 `2 × log2(余额 + 1)`。同一件拍品往返查看时保持预算和当前叫价。对手每次加一枚，玩家只在成交时付钱。
- 每三件成交或弃拍后休息 **3 分钟**。对同一件来回叫价只计一件。离开拍卖、切换语言或快进车票都会保留冷却时间。冷却期间可以玩游戏、查笔记或看展柜。
- 每趟有一张换拍券，可用另一个未收藏的拍品替换当前拍品。用券不占三件名额。被换掉或放弃的物品以后仍会出现。
- 成交后到右墙的固定展位点实物，可读完整介绍和调查线索。到站或提前下车后，从统计页进入同一面墙，全部 12 件都可参观。未取得的以剪影展示，开放名字和简介。

## 展品与来源

十二件藏品与《藏品说明（12件修订）》一一对应，登记号即展签编号，年份全部落在 2006–2046 年之间。真实成果在展签上附出处链接；003、004、006、013 是 2027–2040 年的想象档案，019 来历不明，这五件不附出处。每张展签正面写规格和收藏理由，背面是指向一处异常的调查线索。

| 编号 | 年份 | 展品 | 对应记录 |
| --- | --- | --- | --- |
| 018 | 2007 | 拆下的边境栏杆 | 德波边境随申根区扩大开放。[CVCE](https://www.cvce.eu/en/obj/enlargement_of_the_schengen_area_21_december_2007-en-630560e1-7e8c-4773-93df-ffe3b5f8e960.html) |
| 005 | 2008 | 冰芯段 | NorthGRIP 冰芯 1 492 m 处成为全新世的官方界标。[ICS](https://stratigraphy.org/gssps/holocene) |
| 007 | 2008 | 超导磁体截面 | LHC 主偶极磁体。[CERN](https://lhc-machine-outreach.web.cern.ch/components/magnets.htm) |
| 002 | 2015 | 四公里真空管 | LIGO 首次探测到引力波。[LIGO](https://www.ligo.caltech.edu/news/ligo20160211/) |
| 012 | 2017 | 白色表皮板 | 易北爱乐厅的声学墙板。[Elbphilharmonie](https://www.elbphilharmonie.de/en/mediatheque/the-acoustics-at-the-elbphilharmonie/221) |
| 001 | 2017 | 硬盘抽屉 | 2017 年观测、2019 年发布的首张黑洞图像。[EHT](https://eventhorizontelescope.org/press-release-april-10-2019-astronomers-capture-first-image-black-hole) |
| 008 | 2024 | 从未展开的卷轴 | 赫库兰尼姆炭化纸草被不展开读出。[Vesuvius Challenge](https://scrollprize.org/grandprize) |
| 003 | 2027 | 二十三毫米电极 | 想象档案：第一次取出后保存的植入电极。 |
| 004 | 2031 | 六角反射板 | 想象档案：月球背面 7 号天线的面板。 |
| 013 | 2033 | 隧道拱片 | 想象档案：海峡第三条隧道的第 1180 环。 |
| 006 | 2040 | 培养皿 | 想象档案：底部留有两道分裂痕迹。 |
| 019 | — | 无标签木盒 | 编号 000，来历不明。 |

## 调查本的十二个异常

以下内容含谜底。列车通过展签、物品的异常状态和广播给出线索。调查本先按赌桌、拍卖与展柜、车厢归档异常，再另起一组对开页，按旅程、提示和修复收录听过的广播。同一句广播只占一条。统计页分别计算成功使用异常的次数和完成修复的次数。

| 异常 | 位置与发现方法 | 列车故事里的结果 |
| --- | --- | --- |
| 负数签单 | 赌桌顶部点筹码，向银行填一笔负数 | 赌注从庄家本金划走，旅客保留自己的本金。签单只生效一次。 |
| 迟到的下注 | 大小骰停稳前最后 1 秒（掷骰共 2 秒），看到点数后改选另一边 | 骰面先在毡上留下印迹，后来改的注仍获承认。 |
| 透光的底牌 | 21 点庄家的暗牌或单张扑克自己的牌背，按住 0.2 秒；键盘可聚焦后回车 | 被遮住的牌在手下透出点数。 |
| 可移动的终点 | 赛马选马后，把终点旗拖到一条跑道；键盘可在旗上用上下键选跑道并回车 | 终点线随尺子挪动，被选跑道的马获胜。 |
| 整张揭开的涂层 | 刮票时按 Shift 点击，或在触屏长按一个格子 | 票面整片揭开，可先看三个格子的结果，再选一个兑奖。 |
| 停在半空的碗 | 揭碗前按空格，或点击碗 | 碗底的骰面暂停，旅客可以先数点，再押单双。 |
| 口袋越界 | 将筹码拖出平板；银行页面也提供键盘可操作的捡取按钮 | 有 5% 的机会捡回一枚，没有捡到时余额保持原值。 |
| 设置里的余额 | 在钟逆行时点三次，纸条落地后打开设置并改余额 | 列车暂时认可手写的账目。关设置三秒后该栏被修复，补偿一枚。 |
| 换拍券 | 拍卖中使用随车附带的换拍券 | 当前藏品回到候拍队列，柜台记下这次更换，券被回收。 |
| 顺行的钟 | 每满一分钟，钟会顺行六秒。此时点左墙的钟，选择一个已修复的普通异常 | 第一次花 10 枚，之后依次 20、30 枚。该异常可再用一次，随后再次修复。 |
| 来自 2046 的余额 | 赌桌上的余额偶尔显示为 2046，点击筹码核对 | 钱包恢复显示实际余额。发现写入调查本。 |
| 编号 000 | 在右墙点展柜上方的 SOUVENIRS 铜牌 | 档案只有编号，内容空白，出处一栏是通往 [nuitdelinfo.com](https://www.nuitdelinfo.com/) 的彩蛋。它位于十二个展位之外。 |

普通赌桌异常在累计成功两至三次后修复，发放一枚补偿，正在进行的牌局照常结算。负数签单、设置改账和换拍券为一次性。2046 和 000 只记录发现。

**诡异瞬间** — 除 2046、000 和设置改账外，其余九种异常第一次被发现时会演一段 1–3 秒的怪事，不挡操作，信号统一是倒放的上车叮咚：负数签单自己倒着写回去、骰子的残影晚落半拍、牌背里有只眼睛跟着鼠标、看不见的马蹄印走出平板、刮刮卡涂层整张飘走、整列车定格两秒、对面空座滚来一枚筹码、换下的拍品影子多留一秒且对手台词串线、挂钟倒转一整圈。启用减少动效时只保留静止画面和声音。

## 过海、离线和无障碍

- 第 12 分钟进入隧道，洞口从右往左经过三块车窗，逐渐遮住窗外。进洞时车厢灯闪几下后熄灭，进入暗黑模式：车厢只剩微光，调查本和展签换成深色，平板保持亮着。第 24 分钟出洞，灯重新亮起，景色沿同一方向重新显露，界面切至英语。隧道中会有弱信号广播和颠簸，颠簸有时会重掷尚在滚动的骰子。正常到站时切回法语。左墙的两面国旗可手动选语言。
- 家庭可以一起玩七种小游戏、寻找调查本异常，或直接从下车统计页参观。演示时，连点桌上车票三次可快进至到站前十秒。
- 全程的图像、字体、展签、预写对话和规则都在离线文件内。网页版首次连线并成功缓存后，也可以在断网时重新进入游戏。展签上的外部史料链接需要网络。
- 对手依据预算及以往加价习惯决定继续、退出和虚张声势。联网且浏览器有可用设备端模型时，会用 Prompt API 改写台词。需要下载模型时，拍卖页提供手动启用按钮。生成期间、弱网、无模型或断网时立即使用法英预写台词；任一模式下都能完整竞拍。[Chrome Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
- Tab 切换按钮，回车或空格激活，Esc 返回或关闭。平板的返回箭头带有读屏名称。调查本可用左右方向键、滚轮和页角箭头翻页。左墙纸条可以静音或减少动效。启用减少动效时，窗外直接切换为隧道或出口景色，车厢停止颠簸。手机竖屏会显示横屏提示。

## 仓库内容与部署

本仓库只发布 README 和网站必备文件，源码与素材不在仓库内。

| 文件或目录 | 用途 |
| --- | --- |
| `release/index.html` | 游戏本体，单个 HTML 内嵌全部脚本、图像、字体和音效 |
| `release/404.html` | 404 页：一台像素老虎机，初始显示 4·0·4，拉摇杆开转，最多两次落空后必中 0·3·5 头奖；语言跟随浏览器 |
| `release/sw.js` | 离线缓存，首次联网打开后可断网游玩 |
| `.github/workflows/pages.yml` | 推送到 `main` 后自动把 `release/` 发布到 GitHub Pages |

`release/` 按子路径 `/train-musee/` 构建，从任意无效地址进入的 404 页都能返回列车。[GitHub Pages 工作流说明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## 素材署名

- 四组像素云景来自原型内嵌的 Craftpix 免费天空素材。[Craftpix 素材许可](https://craftpix.net/file-licenses/)
- 赌桌和 404 老虎机的音效来自 hopefulsham 的 Raw Signal: Casino & Slots LITE，可免费用于游戏，无需署名。[itch.io](https://hopefulsham.itch.io/)
- 404 老虎机的符号、中奖横幅和计数牌来自 Mulato 的 Slot Machine Kit 32 免费样本，可商用，无需署名。[itch.io](https://mulato.itch.io/slot-machine-kit-32)
- BoldPixels 字体由 YukiPixels 制作。原型将其裁剪为拉丁字符子集并转为 WOFF，游戏和 404 页内嵌同一份字体。[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- 车门、两面像素国旗、调查本及设置图标沿用提供的原型素材。藏品说明的纸张取自提供的 `UI assets pack 2 / UI books & more.png`。展柜、拍卖剪影和展签共用同一份藏品图形。牌面、骰点、车厢提示音和诡异瞬间的声音由程序生成。
