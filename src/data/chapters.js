export const chapters = [
  {
    id: 1,
    title: '六岁的夏天，开门了',
    range: '01—05',
    storyIds: [1, 2, 3, 4, 5],
    dateRange: '7 月 10 日 — 7 月 24 日',
    theme: '生日、蝉声、游泳池、一场台风和大暑',
    intro:
      '七月十日的早晨，六根蜡烛排在蛋糕上，一根也没歪。暑假就这样开门了：蝉在树上拉长了声音，游泳池的水蓝得发亮，台风把雨横着甩在玻璃上，大暑那天的图书馆里，冷气把汗一吹就干了。日子一天一天过，像冰棍在手里化得比吃得快。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '七月的家，餐桌上的生日蛋糕插着六根蜡烛，窗帘被风吹起，窗外蝉声正浓',
    color: '#C4703E',
    soft: '#F9ECDF'
  },
  {
    id: 2,
    title: '把日子过成小节日',
    range: '06—09',
    storyIds: [6, 7, 8, 9],
    dateRange: '7 月 28 日 — 8 月 7 日',
    theme: '一张明信片、一次停电、一片假的海和立秋',
    intro:
      '暑假的日子很长，长得要自己给它们打上记号：寄一张明信片，等五天；停电的晚上，全楼的人搬着凳子下楼；三个小孩用一条蓝床单做出海；立秋那天，第一片梧桐叶打着旋落下来。奶奶说，日子不怕长，怕的是没人给它系一根线。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '停电的夏夜，小区楼下摆着小板凳，孩子们抬头数星星，远处窗户一格一格亮起来',
    color: '#6F8A63',
    soft: '#EDF2E8'
  },
  {
    id: 3,
    title: '去海边之前',
    range: '10—13',
    storyIds: [10, 11, 12, 13],
    dateRange: '8 月 9 日 — 8 月 15 日',
    theme: '舅舅的行李箱、地图、一份清单和出发前夜',
    intro:
      '舅舅回来了。他刚大学毕业，箱子外面贴着好几张行李条，箱子里有一顶草帽、一本卷了边的潮汐手册，还有一小袋青岛的贝壳。他把地图摊在地板上，用红笔圈出威海，说：“从这里到那里，一厘米是二十五公里。”从那天起，家里的每个晚上都在数日子。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '客厅的地板上摊开一张大地图，舅舅蹲着用红笔圈画，佳宜趴在旁边看，爸爸拿尺子量距离',
    color: '#4A6FA5',
    soft: '#E8EFF7'
  },
  {
    id: 4,
    title: '威海：海的第一课',
    range: '14—17',
    storyIds: [14, 15, 16, 17],
    dateRange: '8 月 16 日 — 8 月 21 日',
    theme: '高铁、第一次下海、赶海和坐船去刘公岛',
    intro:
      '高铁一直往东开，窗外的水田变成了丘陵，丘陵变成了海。第一眼看见海的时候，佳宜没有喊，只是把脸贴在玻璃上。后来她把脚放进浪里，学会了背对着浪跳；在退潮的石滩上，她把小螃蟹一只一只放回水里；坐船去刘公岛，海鸥追着船飞了一路。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '黄昏的威海海边，佳宜提着鞋站在浅水里，浪刚漫过脚踝，远处是长长的海岸线和橘色的天',
    color: '#3F7C9E',
    soft: '#E8F3F8'
  },
  {
    id: 5,
    title: '带一片海回家',
    range: '18—20',
    storyIds: [18, 19, 20],
    dateRange: '8 月 23 日 — 8 月 31 日',
    theme: '从日出到日落、一瓶海水和开学前夜',
    intro:
      '凌晨四点，天还黑着，他们在成山头等日出。太阳不是跳出来的，是一点一点渗出来的，把海面染成一层薄薄的金。白天，他们走进屋顶厚厚、像戴着棉帽子的海草房；回来的高铁上，佳宜的行李箱里装着一瓶海水，晃一路，响一路。八月的最后一个晚上，海浪还在耳朵里响。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '成山头的清晨，海平面上刚升起一轮紅日，佳宜坐在礁石上，爸爸妈妈和舅舅站在她身后',
    color: '#8B74A8',
    soft: '#F1EAF7'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
