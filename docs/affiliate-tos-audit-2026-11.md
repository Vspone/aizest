# 联盟条款核查（ElevenLabs / Synthesia / Submagic）

_抓取日期：2026-11-27。全部条款原文来自厂商公开页面，抓取方式为 `curl` 直取 HTML（保留原文），
非记忆、非二手博客。文末「未核实」项明确标出，不要当成已确认事实引用。_

站点风险前提：aizest.net 无支付、无账号、无用户内容，被起诉风险可忽略；
真实风险是**联盟关系被终止 / 佣金被扣回**。所以本报告只回答一个问题：
**我们要避开什么，才能让这三条佣金链活着。**

---

## 0. 三条链的现状（实测，2026-11-27）

| 联盟 | 链 | 追踪体系 | 实测落地 |
|---|---|---|---|
| ElevenLabs | `https://try.elevenlabs.io/aizest` | PartnerStack | 302 → `elevenlabs.io/?pscd=...&ps_partner_key=ODFhZWM4YjU0YTky&ps_xid=...&gsxid=...&gspk=...`，下发 `_ps_xid` / `_ps_partner_key` / `_gsxid` / `_grsmpk`，**Max-Age=7776000 = 90 天** |
| Synthesia | `https://www.synthesia.io/?via=aizest` | Rewardful | 200，落地即写 `syn_web_device_id`；奖励 cookie（`__rwuid` 一类）由前端 JS 写入，curl 看不到 → cookie 时长以官方 FAQ「60 days」为准 |
| Submagic | `https://www.submagic.co/?via=gb7f5o` | FirstPromoter（`affiliate.submagic.co` 由 `api.fprom.io` 驱动） | 308 → `www.submagic.co/?via=gb7f5o` 200；curl 未见 Set-Cookie → 追踪 cookie 由前端 JS 写，**时长未能实测** |

---

## 1. ElevenLabs

**条款**：<https://elevenlabs.io/affiliates-terms>，`Last Updated: 10 June 2026`，主体 Eleven Labs Inc.
**佣金页**：<https://elevenlabs.io/affiliates>（22% over 12 months，未写 cookie 时长）

| # | 项目 | 条款结论 | 原文关键句 |
|---|---|---|---|
| 1 | 商标竞价 | **明确禁止**，且禁止把品牌词用于付费广告任意组件、禁止用付费投放把人导去 ElevenLabs 站点；另禁止注册含 ElevenLabs 的域名/子域/社媒 handle/应用名 | "You may not (a) bid on, purchase, or otherwise target any ElevenLabs Mark or confusingly similar term as a keyword ... on a paid search, paid social, app store, or other paid advertising platform; (b) include any ElevenLabs Mark ... in any component of a paid advertisement; or (c) use any paid placement to direct users ... to any ElevenLabs website or property." / "You may not register or use any domain name, subdomain name, social media handle or username, or application name, that incorporates or is confusingly similar to any ElevenLabs Mark." |
| 2 | 优惠券/折扣站 | 未整体禁止；禁止的是**虚假承诺** coupon / cash back / 慈善捐赠 | "Cookie stuffing and/or making false promises to users regarding coupons, cash back, charitable contributions, or the like" |
| 3 | 披露要求 | **最严的一条**：必须紧贴推荐语或链接、点击前可见；**只放页脚或单独页面不算**；须与正文同语言；另要求一条固定商标归属声明 | "The Affiliate Disclosure must be (a) placed in close proximity to the Endorsement or Affiliate Link and in a place a reasonable consumer will notice before clicking ... Disclosures placed solely in a footer, on a separate page (such as an 'About' page or bio), or behind a hyperlink are not sufficient." 归属声明原文见下方 A 项 |
| 4 | 禁止流量源 | cookie stuffing、冒充其他品牌、浏览器扩展、malvertising、自我推荐、机器/脚本注册、一人多账号、误导性营销 | "Browser extension; and Malvertising practices." / "Self-referrals are prohibited." / "Only natural persons are permitted to register ... bots, scripts, or other automated methods are prohibited." |
| 5 | 归因与 cookie | 只认 Affiliate Link 归因（无链接的交易不算）；佣金覆盖被推荐付费订阅者**前 12 个月**；付款在佣金产生后**第三个月末**；Enterprise 不计佣 | "You can earn a commission on purchases made by Referred Paying Subscribers ... during the first 12 months" / "Commission payments will be made at the end of the third month following the date upon which the commission is earned." / "commissions are not available for enterprise-level purchases" |
| 6 | 付款门槛与税务 | 付款走 PartnerStack，需先提供有效收款方式 **和所需税务文件**；条款未写最低提现额（PartnerStack 后台门槛未登录核实） | "have provided a valid and up-to-date payment method, have completed any and all required tax documents, as applicable" |
| 7 | 内容限制 | **禁止贬损**：禁止对 ElevenLabs 做 derogatory/disparaging 表述，或任何可能损害其声誉的行为；另可因「内容与 ElevenLabs 理想客户不匹配」终止 | "Making derogatory or disparaging statements about ElevenLabs, or otherwise engaging in any activity that may be detrimental to the reputation of ElevenLabs." / 终止条款 (b) "we determine that your content is not relevant to ElevenLabs' ideal customer profile" |

**利率**：Starter / Creator / Pro / Scale 22%，Business 11%，按税前金额计。

### A 项 —— 必须补的固定归属声明（原文）
> "ElevenLabs and the ElevenLabs logo are registered trademarks or trademarks of ElevenLabs, Inc.
> Used with permission. [Your Brand] is not sponsored by, endorsed by, or affiliated with ElevenLabs
> except as an independent participant in the ElevenLabs Creator Affiliate Program."

### 我方现状
- 页脚披露语只有 "Some links on this website are affiliate links..." → **条款明说不算**（页脚单独披露不足）。
- 全站 `grep "Used with permission"` = **0 命中** → 归属声明确实缺失。
- 工具页（`/tool/elevenlabs/`）已有紧贴 CTA 的 "Affiliate link. We may earn a commission." + 独立性声明 → 这一层合规。
- 评测页 / 榜单页大量使用 `AffiliateBtn`，**按钮旁无披露** → 缺口。

### 残余风险（不改，但要知情）
- 条款禁止把 ElevenLabs Mark 用于 `meta tag / alt text / schema markup / source code` 且「likely to influence ranking」。
  我们的 `<title>`、meta description、JSON-LD `Product.name` 里都有 "ElevenLabs"。严格读可被解释为违反。
  判定：这类使用是**指名描述（nominative use）**，条款本身授权 "accurately describe, review, or promote"，
  且禁止意图是"操纵排名"，不是禁止指名。保留，但**不做关键词堆砌**：不在 title 里重复品牌、不写
  "ElevenLabs Official"、不用品牌词做 slug 拼装。

---

## 2. Synthesia

**条款**：<https://www.synthesia.io/terms/affiliate-terms>，`Effective as of 16th of November 2021`，主体 Synthesia Limited（伦敦）
**佣金页**：<https://www.synthesia.io/partners/affiliates>（25%，60-day cookie，$30 起付）

| # | 项目 | 条款结论 | 原文关键句 |
|---|---|---|---|
| 1 | 商标竞价 | **明确禁止**，含错拼变体；域名不得含 "Synthesia" | "The Affiliate may not bid or otherwise purchase, either directly or indirectly, any of Synthesia's trademarks and brands, including keywords which may dilute Synthesia trademarks and brands ... For the avoidance of doubt the Affiliate may not use any of the Synthesia related keywords in paid advertising such as, for example, Google Ads." / 5.3 "The Affiliate's domain name may not contain the word 'Synthesia'" |
| 2 | 优惠券/折扣站 | 未禁止价格对比内容；禁止**用自己佣金做返利/优惠券/回扣**（即不得"我拿佣金再返现给你"） | 5.1(v) "offer incentives in the form of rebates, coupons, or another form of promised kick-backs from their affiliate commission" |
| 3 | 披露要求 | 必须"醒目"披露，最迟在给出 Referral Link 时；并遵守当地法 | 5.6 "The Affiliate is responsible for disclosing the affiliate relationship with Synthesia prominently on any marketing material or, at latest, when providing the Referral Link." |
| 4 | 禁止流量源 | 垃圾邮件、误导链接/虚假声明、违法/仇恨/诽谤内容及其所在站点、自我推荐、欺诈交易 | 5.1(i)(ii)(iii)(vi) |
| 5 | 归因与 cookie | **60 天**内注册才算合格客户；**last-click**；依赖 cookie（客户禁 cookie 则无法归因）；佣金覆盖首购后 **12 个月**；佣金于购买后 1 个月到期，次月**前 5 个工作日**支付 | 4.5(b) "registers within 60 days from clicking on the designated Referral Link ... only the Affiliate whose Referral Link was last clicked will be awarded a commission" / 4.6 "Commission becomes due for payment one month after purchase ... paid within the first five business days of each month" |
| 6 | 付款门槛与税务 | 最低 **$30**（不足结转下月）；税自负，付款为**税前总额**，税费从中扣除；需有效收款方式 | 4.7 "Commission is paid if the due commission amount is greater than $30 USD ... transferred and added to the next month's commission payment" / 2.3 "Any amount due to the Affiliate is considered as a gross payment and any tax or cost associated with such payment will be taken out of the calculated due amount." |
| 7 | 内容限制 | **两层限制**：① 不得使用任何"可能对 Synthesia 或其商标品牌造成负面影响"的表述；② **营销物料须经 Synthesia 批准**，不得使用未批准的物料 | 5.4 "The Affiliate may also not use any term which may negatively affect Synthesia or any of Synthesia's trademarks and brands." / 4.4 "The Affiliate may not use marketing material that is not approved by Synthesia." |

**其他硬条款**
- 5.5 违反 Acceptable Use Policy：**没收已赚佣金，并须退还原已收到的佣金**（追溯扣回，比终止更疼）。
- 6.4 Synthesia 可**随时无理由终止**；6.3 违约终止时，**进行中的合格客户佣金也停止**。
- 3.2 **佣金方案与报酬条款被列为"特别机密"** → 站上引用 25% / 60 天时，只引他们自己公开的 `/partners/affiliates` 页，**不要写只有后台才看得到的细节**（如具体结算批次、内部档位）。
- 9.1 可提前 30 天单方改条款；10.1 适用英格兰法。

### 5.4 的字面陷阱（要知情）
5.4 字面写着 affiliate 的网站"may not use words like 'official website', 'Synthesia', or any of the keywords mentioned in the article 5.2"。
字面读会禁掉一切评测页（连产品名都不能出现），显然不合理——它的限定语是 "or any other term which may confuse customers as to who is the owner of the website"。
判定：**指名评测可保留**，但必须做到：不出现 "official"、不暗示所有权、页面显式声明独立。
（我方工具页已有 "AI Zest is not affiliated with or endorsed by {name}"。）

### 我方现状
- `/tool/synthesia/` 有紧贴 CTA 的披露 + 独立性声明 → 合规。
- 评测 / 榜单页 `AffiliateBtn` 旁无披露 → 缺口（同 ElevenLabs）。
- 全站无 "official Synthesia" 类表述（`grep -ri "official synthesia"` = 0）→ 合规。

---

## 3. Submagic

**关键事实：Submagic 没有公开的书面联盟条款。**
- `submagic.co/affiliate-terms` → **404**。
- `affiliate.submagic.co/signup`（FirstPromoter 托管）勾选的服务条款，只指向**通用** `submagic.co/terms-of-use`（法国法，主体 TURBO STUDIO），其中**没有任何 affiliate/commission/referral 条款**（`grep affiliate` 只命中导航文字）。
- 因此可执行规则只有 `/affiliate` 页的 FAQ + 通用 ToS。

| # | 项目 | 结论（来源：`/affiliate` FAQ） | 原文关键句 |
|---|---|---|---|
| 1 | 商标竞价 | **条款未写**。行业通例禁，且付费广告已被整体禁止 → 实际等同禁止 | （无条款原文）FAQ 仅："Paid ads are not allowed. If you use paid advertising, your commissions will not be paid." |
| 2 | 优惠券/折扣站 | 未限制。反而鼓励用**专属折扣码**归因（码成交也算佣金） | "discount codes track sales even without the affiliate link being used" |
| 3 | 披露要求 | **条款未写**。按 FTC/GDPR 与其余两家做法，仍应披露（我们一律做） | （无条款原文） |
| 4 | 禁止流量源 | 明确禁止**付费广告**，且保留要求提供流量来源证明的权利 | "Paid ads are not allowed ... We conduct regular checks and may ask you to provide proof of the methods you used to generate sales if there is any doubt." |
| 5 | 归因与 cookie | **佣金 30%、终身循环**（无 12 个月上限）；cookie 时长**未公开、未实测**（FirstPromoter 前端写入，curl 取不到）；折扣码成交亦归因 | "If somebody joins Submagic from your link, we'll automatically pay you 30% every month." |
| 6 | 付款门槛与税务 | **每月 7 日自动付、仅 PayPal、最低 $50**；税务表要求未公开 | "Paid automatically on the 7th of each month ... PayPal only ... Minimum threshold: $50 USD" |
| 7 | 内容限制 | **条款未写**（没有"禁止贬损"条文）。但通用 ToS 有常规的商标/内容条款，且无书面条款 = 对方保留解释权 | （无联盟条款原文） |

### 我方现状与风险
- 三条链里**唯一没有书面契约保护**的一条：没有条款 = 没有明确的 cookie 时长、没有明确的禁止事项、也没有明确的申诉路径；一旦被判"付费流量"或"来源可疑"，扣佣时我们无文可依。
- 我方**没有投放任何付费广告**，不经营优惠券站，不使用自点流量 → 事实上踩不到已知红线。
- **建议动作（低成本）**：给 `elie@submagic.co` 发一封邮件，请求书面条款 + 确认三件事：①cookie 归因时长；②是否允许品牌词自然搜索内容（非付费）；③税务表要求。回信留档进本文件。
  ≤ 未做，等用户决定是否发信。

---

## 4. 三家横向对比（一眼看懂差异）

| 项目 | ElevenLabs | Synthesia | Submagic |
|---|---|---|---|
| 有书面联盟条款 | ✅ 完整 | ✅ 完整 | ❌ 只有 FAQ |
| 佣金 | 22%（Business 11%） | 25% | 30% |
| 佣金时长 | 12 个月 | 12 个月 | **终身** |
| Cookie / 归因窗口 | 实测 **90 天**（PartnerStack cookie） | **60 天**，last-click | **未公开** |
| 起付门槛 | 条款未写（后台未核） | **$30** | **$50** |
| 结算 | 佣金产生后第三个月末 | 购买后 1 个月，次月前 5 个工作日 | 每月 7 日 |
| 收款方式 | PartnerStack | Rewardful | **仅 PayPal** |
| 禁止品牌词付费投放 | ✅ 明确 | ✅ 明确 | ✅（付费广告整体禁） |
| 页脚单独披露是否足够 | ❌ **明确不够** | 要求"醒目"，未点名页脚 | 未约定 |
| 禁止贬损 | ✅ 明确 | ✅ 明确 | 未约定 |
| 追溯扣回风险 | 可疑违规则可扣留未付佣金 | **违反 AUP 须退还已收佣金** | 未约定 |
| 无理由终止 | ✅（for any or no reason） | ✅（6.4） | 未约定 |

---

## 5. 行动项（按优先级）

| # | 动作 | 原因 | 状态 |
|---|---|---|---|
| 1 | `AffiliateBtn` 在 `affiliate=true` 时，按钮旁渲染微型披露 "Affiliate link. We may earn a commission." | ElevenLabs 明说页脚披露不足；覆盖 73 个页面 | ✅ 本轮完成 |
| 2 | 页脚加入 ElevenLabs **固定归属声明**原文（`[Your Brand]` = AI Zest），并补三家商标归属一行 | 条款硬性要求，当前 0 命中 | ✅ 本轮完成 |
| 3 | 5 处手写 `roundup-cta` 联盟按钮各补一行紧贴披露 | 同 1，手写锚点不走组件 | ✅ 本轮完成 |
| 4 | 政策层：永不投放品牌词付费广告；不注册含品牌的域名/handle；不做"用佣金返现" | 三家共同红线（Submagic 是整体禁付费广告） | 记录在案 |
| 5 | 写缺点时保持"可证伪的事实批评"，不写嘲讽/贬损性结论 | ElevenLabs / Synthesia 的 no-disparagement 条款 | 记录在案 |
| 6 | 给 `elie@submagic.co` 要书面条款（cookie 时长 / 税表 / 品牌词自然搜索是否允许） | Submagic 无书面条款，扣佣时无文可依 | ⏳ 等用户决定 |
| 7 | 登录 PartnerStack 确认 ElevenLabs 最低提现额与税表状态（W-8BEN） | 条款未写，后台才有 | ⏳ 需用户操作 |
| 8 | 页面 `<title>` / JSON-LD 里的品牌名保留（指名评测属合理使用），但禁止堆砌与 "Official" 字样 | ElevenLabs "background uses" 条款的灰度区 | 记录在案 |

## 6. 未核实项（别当事实引用）
- ElevenLabs：cookie 90 天是**我方实测**的 PartnerStack cookie 生命周期，不是条款承诺（条款只定义 "Referred Paying Subscriber"，未写 cookie 窗口）。
- ElevenLabs：最低提现额、税表类型（W-8BEN/W-9）——条款未写，需登录后台。
- Synthesia：`__rwuid` 实际 cookie 名与时长——curl 抓不到，以官方 FAQ「60 days」为准。
- Submagic：cookie 时长、税表要求、是否禁止品牌词自然搜索内容——全部无公开来源。
