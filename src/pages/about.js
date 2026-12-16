import { chapters } from '../data/chapters.js';
import { site, seriesPlan } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'clover',
    title: '原创，是第一原则',
    text: '星光国际幼儿园、于佳宜、米老师、李文允、方嘉桐、杜一菲、杨依鹿、张申浦、小狗豆豆、侏儒兔珍珠和奶茶、娜塔莎老师，还有这位刚毕业的舅舅，以及这 20 个故事，都是为这个系列独立创作的。不复制、不模仿、不仿写任何已有儿童文学的人物关系、标志性语言与具体情节，也不使用任何已有作品的插画或角色形象。'
  },
  {
    icon: 'leaf',
    title: '成长藏在很小的事情里',
    text: '一片梧桐叶落下来、一拃量出三百公里、一瓶海水被分成两半。故事不追求惊天动地的转折，而是把一天认真看完：一个六岁的小孩，是怎么从“我不敢下海”走到“浪把我托起来了”。'
  },
  {
    icon: 'heart',
    title: '不把孩子写成小大人',
    text: '佳宜会舍不得一只兔子、会因为箱子装不下全部的画而心疼，也会在第 20 篇里同时觉得“怕一点”和“准备好了”。大人也不完美：妈妈第一次看海是十八岁，舅舅在海边住了四年却从没下过水。每个人都在自己的速度里长大。'
  },
  {
    icon: 'book',
    title: '给亲子共读留位置',
    text: '每篇故事后的两个问题，不是阅读理解考试。参考答案只是给大人的扶手，真正重要的，是孩子说出的那个也许完全不同、却属于他自己的答案。每篇之后的“写作小课堂”，则把这一篇用过的写法拆开来，给孩子一支可以自己拿起来的笔。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 章</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const sceneGallery = [
  { src: 'images/scenes/summer-tree.webp', label: '楼下的梧桐树', note: '立秋那天，第一片叶子从这里松开手，转了三圈，落在佳宜脚边' },
  { src: 'images/scenes/tide-pool.webp', label: '威海的礁石滩', note: '潮水退下去以后，一个一个小水洼，像海忘下的碗' },
  { src: 'images/scenes/sea-house.webp', label: '海草房', note: '屋顶铺着厚厚的海草，像给房子盖了一床灰褐色的被子' },
  { src: 'images/scenes/sea-first.webp', label: '第一次看见的海', note: '天往上淡，海往远深，两片蓝在天边拉着手' },
  { src: 'images/scenes/sea-jar.webp', label: '窗台上的玻璃瓶', note: '一瓶从威海带回来的海水，每天摇一摇，让它记得自己会动' },
  { src: 'images/scenes/school-desk.webp', label: '开学前夜的书桌', note: '校服挂在椅背上，书包立在门口，贝壳放在枕头边' }
];

const faqs = [
  {
    q: '现在发布了哪些学期？',
    a: '这是一个计划跨越十八个学期的长期系列。目前完整创作、完整发布的是 K1-S1（小班上学期）、K1-S2（小班下学期）、K2-S1（中班上学期）、K2-S2（中班下学期）、K3-S1（大班上学期）、K3-S2（大班下学期，35 篇）与 K3-SV（大班暑假，20 篇）。其余学期只做世界观与时间线规划，不会用大纲、占位故事或重复内容冒充已经完成的正文。'
  },
  {
    q: '为什么暑假这一册只有 20 篇？',
    a: '因为暑假只有 53 天。这一册从 7 月 10 日六岁生日写到 8 月 31 日开学前夜，一共选了 20 个日子：有些日子很普通，有些日子记住了风、潮水和一趟远行。开学以后，故事会接着写小学一年级。'
  },
  {
    q: '插图是怎么画出来的？',
    a: '所有插图都是为本系列单独生成的原创画面：先按每个人物写出统一的外形设定，再按每一篇的画面说明逐张生成，风格保持温暖的水彩绘本感。人物、场景和道具尽量前后一致，画面里不出现任何文字、字母或水印。这一册的插图正在陆续补齐，暂时没有图的页面会自动显示占位图。'
  },
  {
    q: '需要注册吗？会收集孩子的信息吗？',
    a: '不需要注册，也没有登录、后端或数据库。收藏、已读记录和字号偏好只保存在你自己的浏览器 localStorage 里，不会上传到任何服务器，也不会收集儿童个人信息。'
  },
  {
    q: '可以怎么读？',
    a: '可以按顺序从第 1 篇读到第 20 篇，也可以按章节、分类或关键词找。更适合亲子共读：读故事，聊两个问题，再一起看看篇末的写作小课堂，让孩子自己说说，他今天有没有也遇到类似的一小步。'
  },
  {
    q: '为什么佳宜说话这么简单？',
    a: '因为她才六岁。这一册从六岁生日写到六岁快两个月，故事刻意保留了小小孩的短句、重复和具体想法：她会说“像有人在很深很深的地方敲一只很小的鼓”，不会说“我感受到了大海的辽阔”。这不是偷懒，而是这个系列最重要的真实感。'
  },
  {
    q: '威海的那些地方是真的吗？',
    a: '是真的。国际海水浴场、刘公岛、成山头、东楮岛的海草房、小石岛的赶海滩涂，都在山东威海，故事里的顺序也按一次真实可行的旅行安排。经纬度、潮汐、日出时间会因季节而变，书里写的是八月的日子。'
  }
];

export const aboutPage = {
  title: '关于我们',
  description:
    '《佳宜时光》的创作手记：星光国际幼儿园的世界观、创作原则、K3-SV 目录、十八学期计划，以及这个纯静态网站的制作方式。',
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个系列</p>
            <h1>一个刚毕业的小孩，<br />过完了她的第一个暑假。</h1>
            <p class="about-hero__lead">《佳宜时光》是一套原创中文儿童成长故事。第七册记录于佳宜幼儿园毕业后的 20 个夏日：她过了六岁生日，第一次听见蝉把夏天叫醒，在客厅里和朋友们造过一片假的海；八月，她和爸爸妈妈、刚大学毕业的舅舅一起去了威海，第一次把脚放进海水里，也第一次把一片海装进瓶子带回家。</p>
            <div class="about-hero__meta">
              <span>${icon('book')} K3-SV · 20 篇</span>
              <span>${icon('user')} 6 岁 · 亲子共读</span>
              <span>${icon('clover')} 星光国际幼儿园 · 已毕业</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/decorations/home.webp')}" alt="家里的书桌：摊开的图画本、蜡笔、一杯温水和窗台上的一瓶海水" width="1024" height="768" fetchpriority="high" />
            <figcaption>${icon('sun')} 一本翻开的书，一盒蜡笔，一个很长很长的夏天。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="world">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>世界观的起点</p>
            <h2>如果暑假是一张很大的白纸</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>梧桐里小区 · 5 号楼 3 楼</h3>
              <p>于家的客厅朝南，夏天下午晒得发白，窗帘拉上一半。阳台上有一根晾衣绳，爷爷在那里种向日葵；客厅角落里是珍珠和奶茶的笼子。楼下有一排梧桐树，树荫把整条路都盖住。这个暑假，很多事都发生在这条路上：倒垃圾、量影子、等一片叶子落下来。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clock')}</span>
              <h3>暑假的五十三个白天</h3>
              <p>故事从七月十日佳宜六岁生日开始，到八月三十一日开学前夜结束。中间是小暑、大暑、立秋、七夕、处暑，是一场台风，一次停电，一张要走三天的明信片，和八月十六日到二十六日的威海之行。日期、天气和衣物尽量连续，上一件小事会在下一周留下痕迹。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('clover')}</span>
              <h3>一个六岁小孩的一天</h3>
              <p>早上被蝉叫醒，写两页字，帮奶奶给兔子换水；午后太热，就躺在凉席上听风扇；傍晚下楼，追一会儿蜻蜓，等爸爸回家。暑假的日子很长，长到可以蹲在树下看完一片叶子落地；也很短，短到一回头，书包已经站在门口了。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “我们想记录的不是一个孩子去了多远的地方，而是一个孩子如何慢慢学会等待，也慢慢学会把喜欢的东西分一半给别人。”
            <cite>——《佳宜时光》创作组</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事发生的地方</p>
            <h2>把镜头放在小事旁边</h2>
            <p>楼下的梧桐树、客厅地板上的一床蓝床单、威海的一小片礁石滩、屋顶盖着海草的房子、窗台上的一只玻璃瓶、开学前夜的书桌。这些地方很普通，但一个六岁小孩的第一个暑假，大都发生在这里。</p>
          </div>
          <div class="scene-gallery">
            ${sceneGallery
              .map(
                (scene) => `<figure class="scene-card">
                  <img src="${asset(scene.src)}" alt="${escapeHTML(scene.label)}：${escapeHTML(scene.note)}" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${scene.label}</strong><span>${scene.note}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>我们认真守住的四件事</h2>
            <p>这些原则决定了故事可以写什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>K3-SV 完整目录</p>
            <h2>20 篇，一次看完</h2>
            <p>五个章节，从夏天开门，到把一片海带回家。点开任意一章，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="plan">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>长期计划</p>
            <h2>十八个学期，六百多个小故事</h2>
            <p>从幼儿园小班到小学六年级，每年上下两个学期。每一学期 35 篇，暑假册 20 篇，跟着佳宜和朋友们一起长大。</p>
          </div>
          <div class="series-plan">
            ${seriesPlan
              .map(
                (semester) => `<div class="series-plan__item ${semester.status === 'done' ? 'is-done' : ''}">
                  <span class="series-plan__code">${semester.code}</span>
                  <span class="series-plan__name">${semester.semester}</span>
                  <span class="series-plan__status">${semester.status === 'done' ? `已发布 · ${semester.stories} 篇` : '规划中'}</span>
                </div>`
              )
              .join('')}
          </div>
          <p class="series-plan__note">${icon('leaf')} 我们只在正文真正完成之后，才会标记一个学期为“已发布”。规划中的学期不会提前生成虚构正文。</p>
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也没有收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 中。换一台设备、换一个浏览器，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>原创插图</h3>
              <p>站内不引用任何外部图片链接。故事封面、章节封面与专题场景图都写好了画面说明，正在陆续补齐；暂时没有图的页面会自动显示一张占位图，每张图也都写了替代文字，方便读屏。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供四档字号，故事默认在舒适的行宽里排版。</p>
            </div>
          </div>
          <div class="about-links">
            <a class="text-link" href="#/stories">开始读故事 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/characters">认识佳宜和她的朋友 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/rabbits">看看珍珠奶茶的夏天 ${icon('arrowRight')}</a>
            <a class="text-link" href="#/culture">看看夏日节气专题 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="dad-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写信的人</p>
            <h2>佳宜爸爸的寄语</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/dad.webp')}" alt="佳宜爸爸：细框眼镜、浅蓝色连帽卫衣，手里拿着一本书，站在夏天的树下微笑" width="900" height="1200" loading="lazy" />
              <span>佳宜爸爸</span>
            </div>
            <div class="dad-note__body">
              <h3 id="dad-note-title">写给佳宜，也写给正在读的你</h3>
              <p>佳宜，这个暑假爸爸记住的第一件事，是你六岁生日的早上从房间里出来，头发乱乱的，先说了一句“我六岁了”，才想起来要吹蜡烛。那天爸爸手机屏幕上是一张地图，被你一眼看见。后来的事，你都写在这二十篇里了。</p>
              <p>爸爸想告诉你一件小事。在威海，你第一次下水，是我拉着你的手。你数到三，背对着浪跳起来，浪把你托了一下，你笑得把海水都溅到我脸上。那天我忽然明白：爸爸能做的，不是替你挡住所有的浪，而是站在你旁边，让你敢跳。</p>
              <p>还有舅舅。他在海边住了四年，却从来没有下过水。那天他站在水里很久，捧着水洗脸，说“原来是这个颜色”。佳宜，大人也有很多没来得及看的东西，也会怕，也会等消息。你往他箱子里塞的那片梧桐叶和那张写错字的纸条，他后来在青岛给我打过电话，说“哥，我留着呢”。</p>
              <p>明天你就要背着书包走十二分钟，去一扇比幼儿园宽的门里。爸爸不祝你考第一，也不祝你永远勇敢。爸爸只希望你还能像这个夏天一样：为一只螃蟹把它放回水里，为一片叶子蹲下来，为一个人把海分一半给他。</p>
              <p>家不是要你走得快的地方，是你可以放心把鞋里的沙倒出来的地方。</p>
              <p class="dad-note__sign">—— 佳宜爸爸</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('clover')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.semester} · ${site.semesterCode}</p>
            <p class="about-footer-card__small">本作品为原创虚构故事。人物、学校与事件均为创作，如有雷同纯属巧合。人物图片与故事插图均为系列统一的原创 AI 生成画面，不使用任何已有出版物的插图或角色形象；书中提到的地方与节气为真实存在，情节为创作。</p>
            <span>© Joye's Golden Times 创作组</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
