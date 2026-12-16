import { friends, grownups, pets, seaRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const spotlight = {
  joye: null,
  liwenyun: { id: 5, label: '第 05 篇 · 大暑：图书馆里最凉的一格' },
  fangjiatong: { id: 8, label: '第 08 篇 · 三个小孩和一片假的海' },
  'du-yifei': { id: 19, label: '第 19 篇 · 把海装进瓶子' },
  yangyilu: { id: 17, label: '第 17 篇 · 刘公岛：一艘很老的船' },
  zhangshenpu: { id: 15, label: '第 15 篇 · 第一次，海在脚边' }
};

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  const focus = spotlight[friend.id];
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ` : ''}${friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${focus ? `重点出场：${focus.label}` : '20 篇日记，都是她写的'}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

const grownupCard = (person) => `
  <article class="grownup-card grownup-card--photo" style="--grownup-color:${person.color};--grownup-soft:${person.soft}">
    <figure class="grownup-card__photo">
      <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
    </figure>
    <div class="grownup-card__body">
      <span class="grownup-card__role">${person.role}</span>
      <h3>${person.name}</h3>
      <p>${escapeHTML(person.description)}</p>
      <div class="grownup-card__likes">${person.likes.map((like) => `<span>${like}</span>`).join('')}</div>
    </div>
  </article>
`;

const petSection = () => {
  const zhenzhu = pets.find((pet) => pet.id === 'zhenzhu');
  const naicha = pets.find((pet) => pet.id === 'naicha');
  const doudou = pets.find((pet) => pet.id === 'doudou');
  return `
    <section class="clover-rules teacher-spotlight" aria-labelledby="pet-title" id="pet" style="--clover-color:${zhenzhu.color};--clover-soft:${zhenzhu.soft}">
      <div class="clover-rules__visual">
        <img src="${asset(zhenzhu.image)}" alt="${escapeHTML(zhenzhu.alt)}" width="900" height="1200" loading="lazy" />
        <span class="clover-rules__stamp">${icon('heart')} 家里的老成员</span>
      </div>
      <div class="clover-rules__content">
        <p class="eyebrow"><span class="eyebrow__line"></span>两位四条腿的朋友</p>
        <h2 id="pet-title">珍珠和奶茶：一个留在家里，一个去看海</h2>
        <p class="clover-rules__note">${escapeHTML(zhenzhu.description)}</p>
        <p class="clover-rules__note">${escapeHTML(naicha.description)}</p>
        <div class="profile__details">
          <div><span>品种</span><p>侏儒兔（两只）</p></div>
          <div><span>这个暑假</span><p>冻水瓶 · 停电夜 · 闻了一下海</p></div>
          <div><span>没去威海</span><p>兔子怕热怕吵，托付给爷爷奶奶照看</p></div>
        </div>
        <div class="profile__footer">
          <span class="profile__stories">重点出场：第 04、08、12、13、19、20 篇${doudou ? ' · 还有小狗豆豆' : ''}</span>
          <a class="text-link" href="#/rabbits">看看珍珠奶茶的夏天 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

export const charactersPage = {
  title: '人物介绍',
  description:
    '认识六岁的于佳宜、李文允、方嘉桐、杜一菲、杨依鹿、张申浦，两只侏儒兔珍珠和奶茶，小狗豆豆，还有米老师、娜塔莎老师、爸爸妈妈、爷爷奶奶和刚大学毕业的舅舅。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 毕业了</p>
            <h1>佳宜和她的朋友们</h1>
            <p class="characters-hero__subtitle">一个日记的作者，五个一起长大的朋友，两位不一样的老师，每天在门口等她的大人，一位刚毕业的舅舅，还有两只留在家里的兔子。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} 6 位小朋友</span>
              <span>${icon('heart')} 10 位大人 · 3 只小动物</span>
              <span>${icon('sun')} 六岁的暑假</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第 1 篇开始认识 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="佳宜和她的朋友们">
            ${['joye', 'du-yifei', 'liwenyun', 'fangjiatong']
              .map((id) => friends.find((friend) => friend.id === id))
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 已毕业</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是六个“完美小孩”。有人把话憋在心里，有人一着急就抢话，有人舍不得扔掉任何一张纸，也有人一被很多人看着就把声音收回去。</p>
          <p>但这个暑假，他们各自长了一点点：有人学会了在图书馆里安静地坐一整个下午，有人用一床被单造了一片海，有人搬去城南，把没见过的海画成空白，等朋友替她去看。九月，他们要走进不同的小学，可是这个夏天还热着。</p>
        </section>

        <section class="clover-rules teacher-spotlight" aria-labelledby="teachers-title" id="teachers">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/teacher-mi.webp')}" alt="米老师：扎着高高的马尾辫、穿米白色针织开衫、别着向日葵胸针的年轻女老师，笑着蹲下来" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('sun')} 两位老师</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>教室里的大人</p>
            <h2 id="teachers-title">米老师的一张明信片，和娜塔莎老师的 ocean</h2>
            <p class="clover-rules__note">米老师从佳宜小班一直带到毕业。高高的马尾辫、米白色针织开衫和那枚向日葵胸针，四年里一直没换。这个暑假，她也在青岛。佳宜寄去的明信片走了三天，她回信说：“你说海是活的，我就在办公室里看见了。”</p>
            <div class="teacher-mini">
              <a href="#/characters#teacher-natasha">
                <img src="${asset('images/characters/teacher-natasha.webp')}" alt="娜塔莎老师：栗棕色自然卷中长发、圆脸、细圆框眼镜、穿姜黄色针织开衫、胸前别着红苹果徽章的外教老师" width="900" height="1200" loading="lazy" />
                <span>娜塔莎老师 · 外教</span>
              </a>
              <p>她暑假回了美国，从很远的地方发来一段视频：一片灰蓝色的海，风很大，她在镜头里喊“ocean”，声音被风吹散了一半。佳宜把这段视频看了七遍，学会了这个词。</p>
            </div>
            <a class="text-link" href="#/stories/6">读《一张明信片要走多久》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="profiles" aria-label="佳宜的朋友们">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        ${petSection()}

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在学着当大人</h2>
            <p>妈妈第一次看海是十八岁，站在沙滩上不敢往前走；爸爸把“车票、身份证、充电器、药”念了两遍；奶奶一天喂两次兔子，喂一次就在心里数一天；爷爷说这个季节的风从海上来。舅舅刚大学毕业，拖着行李箱来，又拖着行李箱回去，中间看了一次日出。</p>
          </div>
          <div class="grownups-grid grownups-grid--photos">
            ${grownups.map((person) => grownupCard(person)).join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="sea-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/scenes/sea-rules.webp')}" alt="海边的沙滩上，爸爸蹲下来给佳宜讲安全约定，远处是插着两面小旗的救生员岗亭和一道白色的浪" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('leaf')} 去海边以前</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>出发前说好的事</p>
            <h2 id="sea-rules-title">我们家的五条海边约定</h2>
            <p class="clover-rules__note">这五条是出发前一晚，爸爸一条一条念、佳宜一条一条点头的。第三条规定她只能玩到膝盖那么深，第四条让她第一次背对着浪跳之前，先把手交给大人。</p>
            <ol class="rules-list">
              ${seaRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/15">读《第一次，海在脚边》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="name-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/joye.webp')}" alt="于佳宜：齐肩黑发、左侧别着黄色星星发卡，穿浅蓝色短袖的小女孩，手里拿着一只小海螺" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('star')} 名字的故事</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>为什么叫于佳宜</p>
            <h2 id="name-title">“佳”是美好，“宜”是刚刚好</h2>
            <p class="clover-rules__note">爸爸说，他希望女儿开心多一点点，也不用太多，刚刚好就好。英文名 Joye，是体验课上老师听到“Joy”时写下来的。这个暑假她在作文本上写自己的名字，一次比一次端正，只有“宜”字的最后一横，还是有一点点歪。</p>
            <a class="text-link" href="https://zideer.github.io/joye-k1s1/#/stories/1">去小班读《我的名字叫于佳宜》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>幼儿园的三年读完了，暑假也读完了，小学还在前面。豆豆还会长大，珍珠和奶茶要换更大的笼子，杜一菲的画本翻到了新的一页，舅舅的面试还没有消息。现在，先把这 20 个日子读完吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事目录</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
