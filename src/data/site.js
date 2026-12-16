export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的幼儿园大班暑假，20 篇夏日小日记：六岁的第一根蜡烛、蝉声、游泳池、台风夜、寄给米老师的明信片，还有八月最后两周——和爸爸妈妈、刚大学毕业的舅舅一起去山东威海，第一次把脚放进海里，第一次赶海，第一次在成山头等日出。',
  semester: '幼儿园大班暑假',
  semesterCode: 'K3-SV',
  kindergarten: '星光国际幼儿园',
  className: '大一班',
  storyCount: 20,
  chapterCount: 5,
  friendCount: 6,
  baseUrl: 'https://zideer.github.io/joye-k3sv',
  repoName: 'joye-k3sv',
  ageRange: '6 岁 · 亲子共读',
  theme: '海在很远的地方，也在我的瓶子里。',
  motto: '暑假很长，海很远，我在一点点长大。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

const published = {
  'K1-S1': 35,
  'K1-S2': 35,
  'K2-S1': 35,
  'K2-S2': 35,
  'K3-S1': 35,
  'K3-S2': 35
};

const semesterPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) =>
    ['S1', 'S2'].map((half, halfIndex) => {
      const code = `${grade}-${half}`;
      const done = code in published;
      const name = `${chineseNames[grade]}${halfIndex === 0 ? '上' : '下'}学期`;
      return {
        code,
        stage,
        grade: chineseNames[grade],
        semester: name,
        status: done ? 'done' : 'planned',
        stories: done ? published[code] : null,
        note: done ? '已发布' : '规划中'
      };
    })
  )
);

const summerVacation = {
  code: 'K3-SV',
  stage: '幼儿园',
  grade: '大班',
  semester: '大班暑假',
  status: 'done',
  stories: 20,
  note: '当前册'
};

const secondTermIndex = semesterPlan.findIndex((item) => item.code === 'K3-S2');

export const seriesPlan = [
  ...semesterPlan.slice(0, secondTermIndex + 1),
  summerVacation,
  ...semesterPlan.slice(secondTermIndex + 1)
];
