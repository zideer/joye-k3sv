import { chapters } from '../data/chapters.js';
import { friends, grownups } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryById, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const friendById = (id) => friends.find((friend) => friend.id === id);
const grownupById = (id) => grownups.find((person) => person.id === id);
const placeholder = 'images/placeholder.svg';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 大一班 · 毕业暑假</p>
      <h1 class="hero__title">你好，六岁的<br /><span class="hero__name">第一个暑假。</span></h1>
      <p class="hero__subtitle">七月十日的早上，六根蜡烛排在蛋糕上，一根也没歪。这个暑假，蝉在六点准时上班，台风把雨横着甩在玻璃上；八月最后两周，佳宜和爸爸妈妈、刚大学毕业的舅舅一起去了威海——她第一次把脚放进海里，第一次赶海，第一次在成山头等太阳被海推上来。回家的时候，她的行李箱里有一瓶海。</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从六岁生日读起</a>
        <a class="button button--ghost" href="#/characters">${icon('user')} 认识我的朋友们</a>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${stories.length}</strong><span>篇夏日日记</span></div>
        <div><strong>${chapters.length}</strong><span>个故事章节</span></div>
        <div><strong>53</strong><span>天长长的暑假</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="夏天的傍晚，六岁的于佳宜站在家门口，脖子上挂着一顶草帽，手里提着一只装着海水的玻璃瓶，身后是梧桐树的影子和橘色的天" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 六岁的夏天</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('heart')} 海在等我</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“海不是一种蓝，它是很多种蓝，一层一层地来。”</p>
        <span>—— 于佳宜，6 岁</span>
      </div>
    </div>
  </section>
`;

const vacationIntro = () => `
  <section class="section semester-intro" id="vacation">
    <p class="eyebrow"><span class="eyebrow__line"></span>这个暑假</p>
    <h2>从“六根蜡烛”，到“海还在响”</h2>
    <p class="semester-intro__lead">七月十日到八月三十一日，五十三个白天。开头是一场生日，结尾是一只站在门口的书包；中间隔着蝉声、一场台风、一次停电、一张走了五天的明信片，和一趟一直往东开的火车。二十篇日记，记下一个六岁的小孩，怎样把一个很长很长的夏天，认认真真地过完。</p>
    <div class="semester-intro__meta">
      <div><span>时间</span><p>7 月 — 8 月</p></div>
      <div><span>年龄</span><p>6 岁 → 6 岁 1 个月</p></div>
      <div><span>远行</span><p>山东威海 · 8 月 16 日 — 26 日</p></div>
      <div><span>大事件</span><p>六岁生日 · 第一次看海 · 开学前夜</p></div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friendById('joye');
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>一个第一次看海的小孩，先学会了等待</h2>
        <p>她会为一瓶裹着毛巾的冰高兴一下午，记得珍珠怕声音；她在停电的晚上和整栋楼的人一起数星星，在退潮的石滩上把捡到的小螃蟹一只一只放回水里；她数到三，背对着浪跳了一下，也在开学前夜小声承认：“我还是怕一点点。”</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · ${joye.age}</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>会做的事</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识大一班的朋友们 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const seaFeature = () => {
  const stops = [
    {
      image: 'images/scenes/sea-train.webp',
      alt: '高铁车窗外的夏天，水田慢慢变成丘陵，田埂上立着白鹭，远处有一条细细的蓝线',
      label: '八月十六日 · 在路上',
      title: '高铁一直往东开',
      text: '七个小时，站名一个一个报过去。窗外的灰瓦变成红瓦，红瓦变成海草；三个隧道，每次钻出来天色都更亮一点。舅舅说，别急，海还要再走一段。',
      href: '#/stories/14',
      link: '读《高铁一直往东开》'
    },
    {
      image: 'images/scenes/sea-first.webp',
      alt: '威海的海边，两种蓝在天边拉着手，佳宜提着鞋站在浅水里，浪刚漫过脚踝',
      label: '八月十七日 · 第一眼',
      title: '第一次，海在脚边',
      text: '先听见海，才看见海。天往上淡，海往远深，两片蓝在天边拉着手。沙从脚底被搬走，海是咸的、苦的、会动的；爸爸喊着“数到三”，浪把她轻轻托了起来。',
      href: '#/stories/15',
      link: '读《第一次，海在脚边》'
    },
    {
      image: 'images/scenes/tide-pool.webp',
      alt: '退潮后的礁石滩，一个一个小水洼像镜子，手电光落在里面，小螃蟹举着一只钳子',
      label: '八月十九日 · 赶海',
      title: '潮水退下去以后',
      text: '五点五十八分干潮，手电筒的光在礁石上晃。水洼里有一整个小世界：螃蟹、寄居蟹、会开花的沙子。涨潮之前，他们把捡到的一切都还了回去——“海只是借我们看一会儿。”',
      href: '#/stories/16',
      link: '读《赶海：潮水退下去以后》'
    },
    {
      image: 'images/scenes/sea-island.webp',
      alt: '渡轮的甲板上，海鸥跟着船尾飞，远处的岛上有石头房子和很老的树',
      label: '八月二十一日 · 刘公岛',
      title: '一艘很老的船',
      text: '坐渡轮上岛，海鸥借了船的风，一路跟着。铁甲板上的铆钉一枚一枚数不完；黑白照片里的水兵只有十七八岁。佳宜在本子上写下自己的名字，写得像在石头上刻。',
      href: '#/stories/17',
      link: '读《刘公岛：一艘很老的船》'
    }
  ];
  return `
    <section class="section mall-feature" id="weihai">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>八月 · 威海</p>
          <h2>海在等我，我坐了七个小时的车去看它</h2>
          <p>八月十六日到二十六日，一家人沿着海岸线走了小半圈。舅舅负责看潮汐表，爸爸负责看行程表，妈妈负责看天气，佳宜负责把看到的每一样东西记住。</p>
        </div>
        <a class="text-link" href="#/chapters/4">走进第 4 章 ${icon('arrowRight')}</a>
      </div>
      <div class="mall-feature__grid">
        ${stops
          .map(
            (stop) => `<article class="mall-card">
          <figure class="mall-card__image">
            <img src="${asset(stop.image)}" alt="${escapeHTML(stop.alt)}" width="1024" height="768" loading="lazy" />
          </figure>
          <div class="mall-card__body">
            <span class="mall-card__label">${icon('sun')} ${stop.label}</span>
            <h3>${stop.title}</h3>
            <p>${stop.text}</p>
            <a class="text-link" href="${stop.href}">${stop.link} ${icon('arrowRight')}</a>
          </div>
        </article>`
          )
          .join('')}
      </div>
      <div class="mall-feature__note">
        <span>${icon('star')} 还有更早的日出，和更老的房子</span>
        <p>处暑那天，凌晨三点五十起床，去成山头等太阳被海一点一点推上来；白天走进东楮岛，屋顶盖着厚厚的海草，像给房子盖了一床灰褐色的被子。佳宜把这两件事记在最后一章里。</p>
        <a class="text-link" href="#/chapters/5">走进第 5 章 ${icon('arrowRight')}</a>
      </div>
    </section>
  `;
};

const rabbitFeature = () => `
  <section class="section special-feature" id="rabbits">
    <div class="special-feature__banner">
      <img src="${asset('images/scenes/rabbits-ice.webp')}" alt="夏天的客厅，笼子里放着一个裹着毛巾的冻水瓶，一只米白色小兔子贴着瓶子摊平，一只奶茶色小兔子挤在另一头" width="1536" height="1024" loading="lazy" />
      <div class="special-feature__banner-text">
        <span class="special-feature__badge">${icon('heart')} 第 07、08、13、19、20 篇</span>
        <h2>珍珠和奶茶：第一个夏天</h2>
        <p>兔子不会出汗，耳朵就是它们的散热片。奶奶把冻硬的水瓶裹上两层毛巾放进笼子，珍珠第一个发现，把身子整个贴上去，摊成一小片；奶茶挤不过它，就往瓶子的另一头钻。两个人都贴着，像两块贴在冰上的小饼。</p>
      </div>
    </div>
    <div class="special-feature__body">
      <div class="special-feature__copy">
        <p class="eyebrow"><span class="eyebrow__line"></span>家里最小的两个成员</p>
        <h3>它不说话，可它用后脚跟你说</h3>
        <p>停电那晚，珍珠站得直直的，两只后脚一下一下跺着地。妈妈说，兔子害怕的时候不说话，它们用脚说。从威海回来那天，佳宜把瓶子放在笼子前面：“这是海，你们闻闻。”珍珠闻了一下，往后一跳，打了个喷嚏，奶茶干脆把脸扭开，去啃草了。</p>
        <div class="special-feature__actions">
          <a class="button button--primary" href="#/rabbits">走进珍珠奶茶的夏天 ${icon('arrowRight')}</a>
          <a class="text-link" href="#/stories/19">先读第 19 篇 ${icon('book')}</a>
        </div>
      </div>
      <ol class="special-steps">
        ${[7, 8, 13, 19, 20]
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map(
            (story) => `<li>
              <a href="#/stories/${story.id}">
                <span>${String(story.id).padStart(2, '0')}</span>
                <strong>${escapeHTML(story.title)}</strong>
                <small>${escapeHTML(story.summary.slice(0, 26))}…</small>
              </a>
            </li>`
          )
          .join('')}
      </ol>
    </div>
    <p class="special-safety">${icon('leaf')} 夏天养兔子：冻水瓶要先裹毛巾，不能直接贴皮肤；笼子放在通风、背阴的地方，不放在太阳底下；停电点蜡烛时要放得远远的；兔子吃专门的干草和兔粮，不吃人吃的零食。</p>
  </section>
`;

const familyMember = (person) => `
  <a class="family-card" href="#/characters#${person.id}" style="--family-color:${person.color};--family-soft:${person.soft}">
    <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    <div>
      <span>${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description.split('。')[0])}。</p>
    </div>
  </a>
`;

const familySection = () => {
  const uncle = grownupById('uncle');
  return `
    <section class="section family-feature" id="family">
      <div class="family-feature__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>我的家</p>
          <h2>妈妈请了年假，舅舅拖着行李箱来了</h2>
          <p>妈妈在万达商场的坚果柜台上班，这个暑假她第一次请了年假，和亲弟弟一起出远门。舅舅刚从青岛的大学毕业，学的是海洋资源：他的墨绿色行李箱外面贴着好几张行李条，里面有一顶草帽、一本泡过水又晒干的《潮汐表》、一把口琴，和一沓还热着的简历。爸爸做了一张密密麻麻的行程表，两个人趴在地板上，改到半夜。</p>
          <a class="text-link" href="#/stories/10">读《舅舅的行李箱》 ${icon('arrowRight')}</a>
        </div>
        <figure class="family-feature__portrait">
          <img src="${asset(uncle.image)}" alt="${escapeHTML(uncle.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>${icon('heart')} 舅舅 · 刚大学毕业 · 学的是海洋资源</figcaption>
        </figure>
      </div>
      <div class="family-grid">
        ${['dad', 'mom', 'grandma', 'grandpa'].map((id) => familyMember(grownupById(id))).join('')}
      </div>
    </section>
  `;
};

const teacherSection = () => {
  const mi = grownupById('teacher-mi');
  const natasha = grownupById('teacher-natasha');
  return `
    <section class="section teacher-feature duo-feature" id="teachers">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
        <h2>米老师的明信片，娜塔莎老师的 ocean</h2>
        <p>暑假里教室空了，可声音还会来。米老师从青岛寄回一张明信片，正面的海是灰蓝色的，背面写着：“海我见过一次，风很大，海是灰的，可是好看。”娜塔莎老师在美国的海边录了一段视频，风吹得头发乱七八糟，她对着镜头大喊“ocean——”，孩子们在群里一个接一个地回。</p>
      </div>
      <div class="duo-grid">
        <article class="duo-card" style="--duo-color:${mi.color};--duo-soft:${mi.soft}">
          <figure><img src="${asset(mi.image)}" alt="${escapeHTML(mi.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${mi.color};--tag-soft:${mi.soft}">大一班班主任 · 已毕业</span>
            <h3>米老师</h3>
            <p>${escapeHTML(mi.description)}</p>
            <a class="text-link" href="#/stories/6">读《一张明信片要走多久》 ${icon('arrowRight')}</a>
          </div>
        </article>
        <article class="duo-card" style="--duo-color:${natasha.color};--duo-soft:${natasha.soft}">
          <figure><img src="${asset(natasha.image)}" alt="${escapeHTML(natasha.alt)}" width="900" height="1200" loading="lazy" /></figure>
          <div>
            <span class="tag" style="--tag-color:${natasha.color};--tag-soft:${natasha.soft}">外教老师 · 暑假回美国了</span>
            <h3>娜塔莎老师</h3>
            <p>${escapeHTML(natasha.description)}</p>
            <a class="text-link" href="#/characters#teacher-natasha">看看娜塔莎老师 ${icon('arrowRight')}</a>
          </div>
        </article>
      </div>
    </section>
  `;
};

const classmateIds = ['liwenyun', 'fangjiatong', 'du-yifei', 'yangyilu', 'zhangshenpu'];

const characterCard = (friend) => `
  <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
    <div class="character-card__image">
      <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
      <span class="character-card__badge">${friend.badge}</span>
    </div>
    <div class="character-card__body">
      <h3>${friend.name}<small>${friend.age}</small></h3>
      <p>${escapeHTML(friend.tagline)}</p>
      <span class="character-card__more">${icon('arrowRight')}</span>
    </div>
  </a>
`;

const classmatesSection = () => `
  <section class="section characters-preview" id="classmates">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>我的同学们</p>
        <h2>五个人，五种过夏天的方法</h2>
        <p>有人把浪听成三拍子，回家在钢琴上弹了三遍；有人把地图量了两遍，说“第二遍才是对的”；有人画了一片空白的海，等一个朋友回来上色；有人把“安全第一”写成小卡片；有人学会背对着浪跳，然后教给了别人。</p>
      </div>
      <a class="text-link" href="#/characters">看看所有人的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--three">
      ${classmateIds.map((id) => characterCard(friendById(id))).join('')}
    </div>
    <p class="classmates-note">${icon('heart')} 这个夏天，于家还有三个不出远门的朋友：珍珠、奶茶，和总在门口的豆豆。</p>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>一个暑假，分成五段小路</h2>
      <p>从生日那天开门，到把一片海带回家。每一段都有自己的天气、自己的问题，和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const featuredIds = [8, 15, 20];

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>20 篇小日记</p>
        <h2>从“我六岁了”，到“海还在响”</h2>
        <p>生日、蝉声、台风、一次停电、一片假的海、一趟开往东边的火车。每一个小日子，都是夏天的一格。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="20 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从“六岁的第一个早上”读起</strong>
        <p>可以顺着读，也可以随手翻开一页。读过的故事会被悄悄记住。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>编辑挑出的三篇</h3>
        <span>分别关于一片假的海、第一次看海，和开学前夜</span>
      </div>
      <div class="story-grid story-grid--three">
        ${featuredIds.map((id) => storyCard(getStoryById(id))).join('')}
      </div>
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  const cover = story.cover?.src ? asset(story.cover.src) : asset(placeholder);
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${cover}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const grandpaFeature = () => `
    <section class="section grandpa-feature" id="grandpa">
      <div class="grandpa-feature__grid">
        <figure class="grandpa-feature__visual">
          <img src="${asset('images/scenes/grandpa-balcony.webp')}" alt="夏天的阳台，爷爷戴着旧鸭舌帽蹲在向日葵旁边，花盘已经比脸还大，佳宜举着小本子站在一边" width="1024" height="768" loading="lazy" />
          <figcaption>${icon('leaf')} 爷爷的夏天</figcaption>
        </figure>
        <div class="grandpa-feature__copy">
          <p class="eyebrow"><span class="eyebrow__line"></span>爷爷的夏天</p>
          <h2>“海我见过，是灰的。你去看看，现在是什么颜色。”</h2>
          <p>爷爷的小本子从蝉写到处暑：每天早上记一次最高温度，画一个很小很小的太阳。阳台上的向日葵开了，花盘一天比一天沉，他用旧纱网罩起来，说“留给明年的种子”。立秋那天，风第一次带了凉意，他坐在小马扎上说：“这个季节的风，从海上来。”</p>
          <p>听说他们要坐火车去威海，爷爷翻出三十年前的一张旧照片。照片上的海也是灰的，他站在防波堤上，很年轻。他把照片翻过来，背面有一行褪色的字：一九九六年，夏。</p>
          <div class="grandpa-feature__facts">
            <div><span>爷爷的装备</span><p>旧鸭舌帽 · 绿色小马扎 · 记温度的小本子</p></div>
            <div><span>我们的约定</span><p>回来把海的颜色，一样一样讲给他听</p></div>
          </div>
          <a class="text-link" href="#/stories/9">读《立秋：第一片落下来的叶子》 ${icon('arrowRight')}</a>
        </div>
      </div>
      <p class="special-safety">${icon('leaf')} 夏天出门要戴帽子、带水，太阳最毒的中午不站在空地上；阳台上的花盆要放在栏杆里面，浇水由大人来提水壶。</p>
    </section>
  `;

const cultureFeature = () => {
  const items = [
    {
      image: 'images/scenes/library.webp',
      alt: '大暑的图书馆，玻璃门一开冷气扑出来，佳宜抱着书站在书架之间，窗外的光白得发亮',
      kicker: '大暑',
      title: '全城最凉快的一格',
      text: '大暑那天，苏州热得连影子都想找地方躲。妈妈说，去一个全城最凉快的地方。图书馆的玻璃门一开，汗一下子就被吹干了。',
      href: '#/stories/5'
    },
    {
      image: 'images/scenes/wutong-leaf.webp',
      alt: '立秋的傍晚，楼下的梧桐树下，一片叶子打着旋落下来，佳宜蹲在地上看着它',
      kicker: '立秋',
      title: '一片叶子先松了手',
      text: '奶奶说立秋要“啃秋”，一家人围着西瓜把火啃掉。下午的风第一次有了凉意，梧桐叶打着旋落下来——“风不认路，风只认方向。”',
      href: '#/stories/9'
    },
    {
      image: 'images/scenes/qixi-tide.webp',
      alt: '七夕的清晨，退潮后的海边，礁石间的水洼映着淡淡的天光，远处有人提着桶赶海',
      kicker: '七夕',
      title: '潮水退下去，银河升起来',
      text: '赶海的清晨，奶奶的巧果装在铁盒里。夜里看银河，爷爷说牛郎织女一年见一次——“你已经在桥上了。”',
      href: '#/stories/16'
    }
  ];
  return `
    <section class="section culture-feature" id="culture">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>夏日节气小专题</p>
          <h2>一个大暑，一个立秋，一个七夕</h2>
          <p>这个夏天，节气不是日历上的两个字。它是图书馆的冷气，是西瓜裂开的声音，是退潮以后露出来的礁石，是夜里那条淡淡的银河。</p>
        </div>
        <a class="text-link" href="#/culture">打开夏日节气专题 ${icon('arrowRight')}</a>
      </div>
      <div class="culture-grid">
        ${items
          .map(
            (item) => `<a class="culture-card" href="${item.href}">
              <figure><img src="${asset(item.image)}" alt="${escapeHTML(item.alt)}" width="1024" height="768" loading="lazy" /></figure>
              <div>
                <span>${item.kicker}</span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>
            </a>`
          )
          .join('')}
      </div>
      <p class="special-safety">${icon('sun')} 大暑前后中午不出门，出门戴帽子、带水；赶海要跟着大人，看清潮汐时间，涨潮前一定上岸；西瓜和巧果都由大人切、大人分。</p>
    </section>
  `;
};

const entryTimeline = () => {
  const milestones = [
    { date: '2026-07-10', title: '六岁的第一个早上', text: '蜡烛插了六根，一根也没歪；面里卧着一个蛋，蛋黄一戳就流。', href: '#/stories/1' },
    { date: '2026-07-13', title: '蝉把夏天叫醒了', text: '早上六点，蝉准时上班。爷爷说，蝉一叫，暑假才算真的开始。', href: '#/stories/2' },
    { date: '2026-07-21', title: '台风过境的一天', text: '雨被风横着甩在玻璃上，楼下的大树弯下腰，又直起来。', href: '#/stories/4' },
    { date: '2026-07-24', title: '大暑：图书馆里最凉的一格', text: '全城最凉快的地方，玻璃门一开，冷气就扑过来。', href: '#/stories/5' },
    { date: '2026-08-01', title: '停电的晚上，楼下有一片星星', text: '整栋楼搬着凳子下楼，六楼的爷爷讲他当海员的故事。', href: '#/stories/7' },
    { date: '2026-08-07', title: '立秋：第一片落下来的叶子', text: '风里第一次有了凉意，梧桐叶转了三圈，落在脚边。', href: '#/stories/9' },
    { date: '2026-08-09', title: '舅舅的行李箱', text: '墨绿色的箱子，一顶草帽，一本泡过水的《潮汐表》，和一把口琴。', href: '#/stories/10' },
    { date: '2026-08-16', title: '高铁一直往东开', text: '灰瓦变成红瓦，站名一个一个报过去：海还要再走一段。', href: '#/stories/14' },
    { date: '2026-08-17', title: '第一次，海在脚边', text: '先听见海，才看见海；数到三，浪把她托了起来。', href: '#/stories/15' },
    { date: '2026-08-26', title: '把海装进瓶子', text: '只舀最上面会动的那一层，缠三圈胶带，带回家。', href: '#/stories/19' },
    { date: '2026-08-31', title: '开学前夜，海还在响', text: '校服挂在椅背上，书包站在门口，贝壳放在枕头边。', href: '#/stories/20' }
  ];
  return `
    <section class="section timeline-section">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这个暑假的时间线</p>
        <h2>从“我六岁了”，到“我们九月见”</h2>
        <p>一个六岁的小孩，走过五十三个白天，把日子一格一格地填满了。</p>
      </div>
      <ol class="timeline">
        ${milestones
          .map(
            (item, index) => `
          <li class="timeline__item" style="--timeline-color:${index === milestones.length - 1 ? '#3F7C9E' : index >= 7 ? '#8B74A8' : '#C4703E'}">
            <span class="timeline__dot">${String(index + 1).padStart(2, '0')}</span>
            <div class="timeline__content">
              <span class="timeline__date">${formatDate(item.date)}</span>
              <h3><a href="${item.href}">${item.title}</a></h3>
              <p>${item.text}</p>
            </div>
          </li>
        `
          )
          .join('')}
      </ol>
    </section>
  `;
};

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>亲子共读理念</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会在池边不敢下水，会舍不得扔掉任何一张票根，会在开学前夜同时觉得“怕一点”和“准备好了”；妈妈怕水，还是站在齐膝深的地方没有往后退；舅舅在海边住了四年，却从来没有下过水。故事不急着讲道理，只把一个六岁小孩的夏天认真记录下来，给大人留一把一起聊天的椅子。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>星光国际幼儿园、于佳宜和她的朋友们、这位刚毕业的舅舅，以及这 20 个故事，都是为这个系列独立创作的。不复制、不仿写任何已有儿童文学的人物、语言和插画。威海、刘公岛、成山头是真实的地方，情节是创作。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从一个小小孩的小事出发</h3>
        <p>一拃量出三百公里，一瓶海水被分成两半，一片叶子在下落的时候转了三圈。成长很少惊天动地，它更多藏在一个下午、一句“我留着呢”里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>每篇后面有“写作小课堂”</h3>
        <p>每篇故事的感想之后，都有一栏写作技巧：用了哪种修辞，句子好在哪里。孩子可以照着例子，写自己的夏天、自己的海。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>十八个学期，三个暑假，六百多个小故事</strong>
        <p>目前完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K2-S1（中班上学期）、K2-S2（中班下学期）、K3-S1（大班上学期）、K3-S2（大班下学期）和 K3-SV（大班暑假）。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${vacationIntro()}
        ${joyeIntro()}
        ${seaFeature()}
        ${rabbitFeature()}
        ${familySection()}
        ${teacherSection()}
        ${classmatesSection()}
        ${chapterNav()}
        ${storyEntrance()}
        ${recommendation()}
        ${grandpaFeature()}
        ${cultureFeature()}
        ${entryTimeline()}
        ${philosophy()}
      </div>
    </div>
  `
};
