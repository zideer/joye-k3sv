import { getStoryById } from '../data/stories/index.js';
import { storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const stops = [
  {
    id: 'heat',
    kicker: '第一站 · 热',
    title: '夏天的兔子，靠一瓶冰过日子',
    image: 'images/scenes/rabbits-ice.webp',
    alt: '夏天的客厅，笼子里放着一个裹着毛巾的冻水瓶，一只米白小兔子贴着瓶子摊平，另一只趴在水瓶边上',
    paragraphs: [
      '七月的客厅像一个慢慢加热的盒子。窗帘拉着一半，风扇从早转到晚，地板被晒得发烫——你光脚跑过去，会“哎呀”一声跳起来。',
      '兔子比人更怕热。它们不会出汗，耳朵就是它们的散热片。奶奶把矿泉水瓶冻在冰箱里，冻硬了，用毛巾裹两层，放进笼子。',
      '珍珠先发现的。它先是绕着瓶子闻，闻了很久，然后侧过身，把整个身子贴上去，摊成一小片，眼睛眯起来。奶茶挤不过它，就往瓶子的另一头钻，最后两个人都贴着，像两块贴在冰上的小饼。',
      '我看着它们，忽然明白了：夏天的幸福可以很小，小到只有一瓶冰那么大。'
    ]
  },
  {
    id: 'blackout',
    kicker: '第二站 · 黑',
    title: '停电那夜，它们用后脚说话',
    image: 'images/scenes/rabbits-blackout.webp',
    alt: '停电的夜晚，客厅里点着一支蜡烛，两只小兔子在笼子里竖着耳朵，一只用后脚轻轻跺地，窗外是深蓝色的天',
    paragraphs: [
      '八月一日晚上停电，整栋楼的人搬着凳子下楼。我们出门前，妈妈在客厅点了一支蜡烛，放在笼子对面的矮柜上，说：“留一点光给它们。”',
      '回来的时候，蜡烛只剩一小截。',
      '珍珠在笼子里站得直直的，两只后脚一下一下跺着地。咚。咚。',
      '“它在说什么？”我问。',
      '“它在说，家里有东西不一样了。”妈妈说，“兔子害怕的时候不说话，它们用脚说。”',
      '我蹲在笼子前面，轻声说：“是我们回来了。”',
      '珍珠又跺了两下，慢慢的，不跺了。奶茶从木屋里探出头，打了个哈欠。',
      '那天夜里，我忽然觉得它们不是“宠物”。它们是在替我们守着这个家的小东西。'
    ]
  },
  {
    id: 'guests',
    kicker: '第三站 · 客',
    title: '家里来了两个小孩，和一片假的海',
    image: 'images/scenes/rabbits-guests.webp',
    alt: '客厅地板上铺着蓝床单，电风扇吹起波浪，两只小兔子在笼子里竖着耳朵，看着三个小孩趴在床边',
    paragraphs: [
      '八月四日，方嘉桐和李文允来家里。我们把一床蓝床单铺在地板上，用电风扇吹出浪，用一盆盐水冒充海水。',
      '客厅一下子变成了一片“海”。',
      '珍珠很紧张。它站直了，跺脚，耳朵像两把小铲子一样立着。奶茶把鼻子从栏杆缝里挤出来，闻了闻，又缩回去，把屁股对着我们。',
      '“它们怕海。”我说。',
      '“它们是兔子。”李文允说，“兔子住在洞里，海离洞太远了。”',
      '后来我们钻到床单下面，世界变成蓝色。我在蓝里听见风扇嗡嗡地响，那声音很像很远的地方有一艘船。',
      '我想：要是珍珠和奶茶也能去看一次真的海，该多好。',
      '可是我又想：它们有洞、有草、有冰瓶子，就已经是一个完整的夏天了。'
    ]
  },
  {
    id: 'sea-smell',
    kicker: '第四站 · 咸',
    title: '它们闻了闻海，打了一个喷嚏',
    image: 'images/scenes/rabbits-sea.webp',
    alt: '回家后的客厅，一个玻璃瓶里装着海水放在笼子前，一只小兔子伸长鼻子去闻，另一只往后缩着',
    paragraphs: [
      '从威海回来那天，我把那只装了海水的瓶子放在笼子前面。',
      '“这是海。”我说，“你们闻闻。”',
      '珍珠先把鼻子伸过来，闻了一下——忽然往后一跳，打了个喷嚏。阿嚏。',
      '奶茶也来闻，闻完把脸扭开，去啃草了。',
      '“它们不喜欢。”我说。',
      '“它们没见过。”妈妈说，“第一次见面的东西，都要慢慢来。”',
      '那天晚上，我坐在笼子旁边，把海讲给它们听：海是咸的，苦的，会动；它会把你的沙子搬走，也会把你托起来；它有很多种蓝，有的是活的。',
      '珍珠打了个哈欠。奶茶把屁股对着我。',
      '“你们不懂。”我说，“等你们长大了，我带你们去看。”',
      '我知道它们去不了。可我也知道，有些话，说出来就有一半成真了。'
    ]
  },
  {
    id: 'september',
    kicker: '第五站 · 开学',
    title: '九月来了，它们还在原来的地方',
    image: 'images/scenes/rabbits-september.webp',
    alt: '开学前夜的客厅，书包放在沙发边，笼子里两只小兔子并排蹲着，月光落在地板上',
    paragraphs: [
      '八月三十一日，书包站在门口。',
      '我把珍珠和奶茶抱到腿上，给它们看我的校服：白衬衫，蓝裙子，胸口有一小块空白，那是校徽的位置。',
      '“明天我要去小学了。”我说，“走路十二分钟。”',
      '它们不懂“小学”。它们只知道我的手心是暖的，草是新的。',
      '我忽然有点舍不得。这个暑假，我长高了一点，学会了下水、赶海、把海分一半给别人。可它们还是那么大，两只手掌就能托起来。',
      '“你们在家要好好的。”我说，“我会回来喂你们。”',
      '珍珠用鼻子顶了顶我的手。',
      '那一下很轻。轻得像有人用指尖，在我的手心上写了一笔。',
      '我知道，它在说：去吧。'
    ]
  }
];

const stopSection = (stop, index) => `
  <article class="stop" id="${stop.id}">
    <div class="stop__marker" aria-hidden="true"><span>${String(index + 1).padStart(2, '0')}</span></div>
    <figure class="stop__image">
      <img src="${asset(stop.image)}" alt="${escapeHTML(stop.alt)}" width="1536" height="1024" loading="lazy" />
    </figure>
    <div class="stop__body">
      <p class="eyebrow"><span class="eyebrow__line"></span>${stop.kicker}</p>
      <h2>${stop.title}</h2>
      ${stop.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
    </div>
  </article>
`;

const profile = [
  { label: '名字', value: '珍珠 · 奶茶', note: '一只米白，一只奶茶色，连起来就是“珍珠奶茶”' },
  { label: '品种', value: '侏儒兔', note: '耳朵短而圆，身子只有一只成人的手掌那么长' },
  { label: '到家', value: '2 月 19 日', note: '妈妈说，这是佳宜的新年礼物' },
  { label: '这个夏天', value: '冻水瓶 · 停电夜 · 闻了一次海', note: '最热的那几天，它们贴着瓶子摊成两张小饼' },
  { label: '害怕', value: '大声、突然的手、陌生的味道', note: '害怕的时候会用后脚轻轻跺地' },
  { label: '没去威海', value: '托付给爷爷奶奶', note: '怕热、怕吵、怕坐车，所以留在家里等我们' }
];

const profileList = () =>
  profile
    .map(
      (item) => `
      <li class="pet-note__item">
        <span class="pet-note__label">${escapeHTML(item.label)}</span>
        <strong>${escapeHTML(item.value)}</strong>
        <span class="pet-note__note">${escapeHTML(item.note)}</span>
      </li>`
    )
    .join('');

const relatedStories = () => {
  const ids = [4, 8, 12, 13, 19, 20];
  return `
    <section class="section related-stories">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>珍珠和奶茶出场的夏日</p>
          <h2>六个日子，两只小兔子</h2>
        </div>
        <a class="text-link" href="#/stories?category=pets">按“珍珠奶茶与动物”分类翻 ${icon('arrowRight')}</a>
      </div>
      <div class="story-grid">
        ${ids
          .map((id) => getStoryById(id))
          .filter(Boolean)
          .map((story) => storyCard(story))
          .join('')}
      </div>
    </section>
  `;
};

export const rabbitsPage = {
  title: '珍珠奶茶的夏天',
  description:
    '珍珠和奶茶是于佳宜的两只侏儒兔。这个暑假，它们贴着冻水瓶过三伏，在停电的夜里用后脚说话，闻了一次海水打了个喷嚏，然后在开学前夜，用鼻子顶了顶她的手。',
  render: () => `
    <div class="page page--wuxi">
      <section class="special-hero special-hero--wuxi">
        <div class="page-shell special-hero__inner">
          <div class="special-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>珍珠奶茶的夏天 · 第 04—20 篇</p>
            <h1>它们叫珍珠和奶茶，<br />这个夏天留在家里</h1>
            <p class="special-hero__lead">妈妈买回两只侏儒兔，一只米白，一只奶茶色，连在一起就是“珍珠奶茶”。这个夏天，佳宜去了一趟威海，没有带它们——兔子怕热、怕吵、怕坐车。于是它们留在家里，靠一瓶冰、一支蜡烛和一次视频，过完了整个夏天。</p>
            <div class="special-hero__meta">
              <span>${icon('sun')} 2 月 19 日到家</span>
              <span>${icon('book')} 侏儒兔 · 两只</span>
              <span>${icon('heart')} 于家的小成员</span>
            </div>
            <a class="button button--primary" href="#/stories/4">从台风那天读起 ${icon('arrowRight')}</a>
          </div>
          <figure class="special-hero__image special-hero__image--wide">
            <img src="${asset('images/scenes/rabbits-summer.webp')}" alt="夏天的客厅地板上，两只小侏儒兔并排蹲在笼子门口，旁边是一个裹着毛巾的冻水瓶，阳光落在地板上" width="1536" height="1024" fetchpriority="high" />
            <figcaption>${icon('heart')} 珍珠和奶茶 · 两只小侏儒兔</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="special-intro">
          <p class="special-intro__lead">一只兔子不会说话。它用耳朵转的方向、用鼻子的抽动、用后脚轻轻一跺，告诉你它在想什么。</p>
          <p>这个专题把它们这个夏天的事收在一起：热得贴着冰瓶子的七月，停电的夜里跺脚的八月，闻了一下海水的那个傍晚，还有开学前夜，它用鼻子顶了顶她的手。</p>
        </section>

        <div class="stop-list">
          ${stops.map((stop, index) => stopSection(stop, index)).join('')}
        </div>

        <section class="reunion-note">
          <div class="reunion-note__head">
            <span class="reunion-note__icon">${icon('heart')}</span>
            <div>
              <p class="eyebrow"><span class="eyebrow__line"></span>小档案</p>
              <h2>珍珠和奶茶的六件事</h2>
            </div>
          </div>
          <ul class="pet-note">
            ${profileList()}
          </ul>
          <div class="reunion-note__links">
            <a class="text-link" href="#/stories/4">读《台风过境的一天》 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/stories/12">读《我的行李箱只有这么大》 ${icon('arrowRight')}</a>
          </div>
        </section>

        ${relatedStories()}

        <aside class="special-note">
          <span class="special-note__icon">${icon('leaf')}</span>
          <div>
            <h2>夏天照顾小兔子的几件小事</h2>
            <p>兔子不会出汗，主要靠耳朵散热，夏天要把笼子放在阴凉通风的地方，可以给它一个裹着毛巾的冻水瓶贴着降温；水要天天换，草要新鲜；不要把它单独留在阳台或车里，太阳一晒，笼子会变成一个小烤箱。兔子怕吵，家里来客人时，先让它待在自己的角落；它不吃东西、不排便，要马上告诉大人，让大人带去给医生看。这些都写进了故事里：停电的夜里它会跺脚，闻海水时它会打喷嚏。</p>
          </div>
        </aside>
      </div>
    </div>
  `
};
