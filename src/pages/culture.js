import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const crafts = [
  {
    id: 'dashu',
    kicker: '大暑',
    title: '一口凉，一整个夏天',
    image: 'images/scenes/library.webp',
    alt: '大暑的图书馆，玻璃门一开冷气扑出来，佳宜抱着书站在书架之间，窗外的光白得发亮',
    stories: [5],
    lead: '大暑是一年里最热的时候。奶奶说：“大暑小暑，上蒸下煮。”——蒸什么？煮什么？“蒸人。”',
    paragraphs: [
      '大暑在每年七月二十二日到二十四日之间，是三伏天里最热的一段。古人把大暑分成三候：“一候腐草为萤，二候土润溽暑，三候大雨时行。”意思是说，草丛里飞出了萤火虫，泥土被晒得又湿又闷，再往后，大雨就一场一场地来了。',
      '苏州的大暑，热得连影子都想找地方躲。爷爷的小本子上，数字一天比一天大：昨天三十七，今天三十八。“三十八是什么？”“是热。”爷爷说，“热得鱼都不咬钩。”',
      '图书馆在河的那一边。大玻璃门一推开，冷气像水一样扑出来——不是风，是水：凉的水，从头顶一直浇到脚跟，把身上的热气一层一层洗掉。佳宜站在门口，忍不住“啊——”了一声。妈妈说：“快进来，别堵门。”',
      '图书馆里安静得能听见自己的脚步声。地上是浅色的，鞋底“嗒”一声，能传得很远。妈妈小声说，凉的不只是空调，还有这些书——“书里存着很多人的夏天。”'
    ],
    activities: ['记录一天里最热的时候，画一根温度计', '找一找身边“最凉快的一格”，说说为什么', '画一只萤火虫，想想“腐草为萤”是什么意思'],
    safety: '大暑前后中午尽量不出门，出门要戴帽子、带水；空调房和室外温差大，进门先擦汗，不站在风口上吹；图书馆里轻轻走、小声说。'
  },
  {
    id: 'liqiu',
    kicker: '立秋',
    title: '啃一口西瓜，把火啃掉',
    image: 'images/scenes/wutong-leaf.webp',
    alt: '立秋的傍晚，楼下的梧桐树下，一片叶子打着旋落下来，佳宜蹲在地上看着它',
    stories: [9],
    lead: '立秋的风不一样。夏天的风是热的，走两步就喘；立秋的风走得很轻，像一个刚洗过手的人，从走廊上安安静静地过去。',
    paragraphs: [
      '立秋在八月七日或八日。它不等于秋天已经到了：立秋之后还有“秋老虎”，中午照样热。可风里会先有变化，像有人在一杯温水里，悄悄加了一滴凉水。',
      '奶奶说，立秋要“啃秋”：“夏天太热，人心里都存着火。立秋啃一口西瓜，把火啃掉。”刀尖一按，“咔”的一声，瓜自己裂了。红瓤，黑籽，像一只夏天最后的眼睛。',
      '佳宜把西瓜籽一颗一颗吐在手心里，吐了三十一颗。“三十一只小船。”她说，“运夏天。夏天要走了，坐船走。”奶奶愣了一下，笑起来，眼睛弯成两条缝：“好，送它一程。”',
      '下午的风第一次有了凉意。一片梧桐叶打着旋落下来。爷爷坐在小马扎上说：“这个季节的风，从海上来。”——“风不认路，风只认方向。”佳宜在心里给夏天划掉一格，还剩九格。'
    ],
    activities: ['啃一次秋：吃一块西瓜，把籽数一数', '捡一片落叶，看它的纹路像不像一条河', '在日历上圈出立秋，写下当天最高的温度'],
    safety: '西瓜由大人切开；籽吐在盘子里，不往地上吐；落叶捡起来看一看就好，不放进嘴里，摸完洗手。'
  },
  {
    id: 'qixi',
    kicker: '七夕',
    title: '潮水退下去，银河升起来',
    image: 'images/scenes/qixi-tide.webp',
    alt: '七夕的清晨，退潮后的海边，礁石间的水洼映着淡淡的天光，远处有人提着桶赶海',
    stories: [16],
    lead: '七夕在农历七月初七。传说这一晚，牛郎和织女在银河上的一座鹊桥上见面，一年只见一次。',
    paragraphs: [
      '七夕又叫乞巧节。从前的小姑娘在这一天穿针、摆巧果，向织女讨一双巧手。奶奶的巧果是提前做好的：面团按进木头模子，磕出来，小小的，有花有鱼，烙得两面微黄，装在铁盒里，走一路响一路。',
      '今年的七夕，佳宜是在海边过的。凌晨四点四十起床赶海，五点五十八分干潮。海退了几十米，露出一大片湿漉漉的礁石；礁石上有很多水洼，一个，一个，一个，像有人把一片海，舀成了很多很多小碗。',
      '舅舅说：“它每次退潮，都会忘下一些。”小水洼里住着螃蟹、寄居蟹和海葵，它们要赶在太阳出来之前回家。佳宜把捡到的小东西，涨潮前一只一只放了回去——“海只是借我们看一会儿。”',
      '夜里，海风凉下来。爷爷在电话里说，牛郎星和织女星中间隔着一条银河，一年才见一次。“那我们呢？”“我们不用等一年。”他说，“你已经在桥上了。”'
    ],
    activities: ['认识巧果的样子，尝一小块', '晚上找一找天上的银河（要跟大人一起）', '用纸剪一座“鹊桥”，画上两只喜鹊'],
    safety: '赶海一定要跟大人，先看潮汐时间，涨潮前上岸；夜里看星星要在亮处、跟大人一起；巧果由大人分，走路时不吃，免得噎着。'
  }
];

const craftSection = (craft, index) => `
  <article class="craft" id="${craft.id}" style="--craft-index:${index}">
    <figure class="craft__image">
      <img src="${asset(craft.image)}" alt="${escapeHTML(craft.alt)}" width="1024" height="768" loading="lazy" />
      <figcaption>${icon('sparkle')} ${craft.kicker} · 大一班的夏天</figcaption>
    </figure>
    <div class="craft__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>第 ${String(index + 1).padStart(2, '0')} 个夏日记号</p>
      <h2>${craft.title}</h2>
      <p class="craft__lead">${escapeHTML(craft.lead)}</p>
      ${craft.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
      <div class="craft__activities">
        <h3>${icon('clover')} 可以一起做的小事</h3>
        <ul>${craft.activities.map((activity) => `<li>${escapeHTML(activity)}</li>`).join('')}</ul>
      </div>
      <p class="craft__safety">${icon('sun')} ${escapeHTML(craft.safety)}</p>
      <div class="craft__stories">
        ${craft.stories
          .map((id) => {
            const story = getStoryById(id);
            return `<a class="craft__story" href="#/stories/${story.id}">
              <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
              <strong>${escapeHTML(story.title)}</strong>
              ${icon('arrowRight')}
            </a>`;
          })
          .join('')}
      </div>
    </div>
  </article>
`;

const solarSection = () => {
  const terms = [
    { id: 5, name: '大暑', text: '一年里最热的时候。爷爷的本子上写：三十八，热得鱼都不咬钩。图书馆的冷气像水。' },
    { id: 9, name: '立秋', text: '风在一杯温水里加了一滴凉水。西瓜自己裂开，梧桐叶转了三圈，落下来。' },
    { id: 16, name: '七夕', text: '潮水退到最低，银河升到最高。巧果装在铁盒里，走一路，响一路。' },
    { id: 18, name: '处暑', text: '暑气到此为止。凌晨三点五十起床，去成山头等太阳被海一点一点推上来。' }
  ];
  return `
    <section class="section spring-feature" id="solar">
      <div class="spring-feature__grid">
        <figure class="spring-feature__image">
          <img src="${asset('images/scenes/summer-terms.webp')}" alt="夏天的阳台，爷爷的小本子摊在小马扎上，旁边是一根铅笔、一杯凉白开和开到最盛的向日葵" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('sun')} 爷爷的节气小本子</figcaption>
        </figure>
        <div class="spring-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>夏天的四个记号 · 爷爷的小本子</p>
          <h2>夏天不是一天热起来的，也不是一天凉下去的</h2>
          <p>爷爷的小本子记温度，也记风向。大暑那天写“三十八”，立秋那天画了一片叶子，七夕那天写“巧果”，处暑那天写“风大，宜看日出”。数字加加减减，一个暑假就在纸上走完了。</p>
          <ul class="rules-list">
            ${terms
              .map(
                (term) => `<li><span>${term.name}</span><p>${term.text} <a class="text-link" href="#/stories/${term.id}">读这一篇 ${icon('arrowRight')}</a></p></li>`
              )
              .join('')}
          </ul>
          <a class="text-link" href="#/chapters/5">走进带海回家的那一章 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const relatedStories = () => {
  const ids = [5, 9, 16, 18, 2];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>把这个专题读完</p>
          <h2>五个夏天的故事</h2>
        </div>
        <a class="text-link" href="#/stories?category=season">按“季节节气”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </section>
  `;
};

export const culturePage = {
  title: '夏日节气专题',
  description:
    '大暑的图书馆、立秋的啃秋西瓜、七夕的巧果与银河，还有赶海和处暑的日出：大班毕业暑假的夏日节气小专题，记录佳宜怎样看、怎样做、怎样安全地参与。',
  render: () => `
    <div class="page page--culture">
      <section class="special-hero special-hero--culture">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>夏日节气小专题</p>
            <h1>一口凉，一片叶子，<br />一条银河。</h1>
            <p class="special-hero__lead">这个夏天，节气不是日历上的两个字。它是图书馆的冷气，是西瓜裂开的“咔”，是退潮以后露出来的礁石，是夜里那条淡淡的银河。它们不是课本上的名词，是奶奶的手、爷爷的小本子，和一次耐心的等待。</p>
            <nav class="special-hero__nav" aria-label="专题内容">
              <a href="#dashu">大暑</a>
              <a href="#liqiu">立秋</a>
              <a href="#qixi">七夕</a>
              <a href="#solar">节气</a>
            </nav>
            <a class="button button--primary" href="#/stories/5">从大暑开始 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image">
            <img src="${asset('images/scenes/library.webp')}" alt="大暑的图书馆，玻璃门一开冷气扑出来，佳宜抱着书站在书架之间" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sparkle')} 一口凉，一整个夏天</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">传统文化不一定在很远的地方。它可能在奶奶的厨房里，在爷爷记温度的小本子上，在退潮后的一只小螃蟹身上。</p>
          <p>这个专题把第 2、5、9、16、18 篇放在一起，记录佳宜怎样过大暑、立秋和七夕，也怎样跟着爷爷的小本子，从最热的一天，走到暑气结束。每一件事都保留了小朋友能做的部分，也划清了必须由大人来做的边界。</p>
        </section>

        ${crafts.map((craft, index) => craftSection(craft, index)).join('')}
        ${solarSection()}
        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>我们怎样写“传统文化”</h2>
            <p>不把节气写成需要背诵的知识点，也不为了好看而省略安全边界。小朋友可以看、可以闻、可以数、可以问；滚水、刀、潮汐和夜路，由大人来。故事里的每一种味道、每一阵风，都来自真实的生活经验。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
