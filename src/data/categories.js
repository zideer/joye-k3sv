export const categories = {
  family: { label: '家庭温情', color: '#B98A3E', soft: '#FBF0D7' },
  summer: { label: '夏日日常', color: '#C4703E', soft: '#F9ECDF' },
  friendship: { label: '友情故事', color: '#C77B8B', soft: '#FBE9EC' },
  growth: { label: '成长挑战', color: '#6F8A63', soft: '#EDF2E8' },
  imagination: { label: '奇思妙想', color: '#8B74A8', soft: '#F1EAF7' },
  emotion: { label: '情绪花园', color: '#A97B48', soft: '#F8EEDF' },
  season: { label: '季节节气', color: '#5E8B7D', soft: '#E9F2EF' },
  culture: { label: '传统文化', color: '#4A6FA5', soft: '#E8EFF7' },
  pets: { label: '珍珠奶茶与动物', color: '#A0715E', soft: '#F5EBE4' },
  travel: { label: '远行与大海', color: '#3F7C9E', soft: '#E8F3F8' }
};

export const categoryList = Object.entries(categories).map(([key, value]) => ({
  key,
  ...value
}));
