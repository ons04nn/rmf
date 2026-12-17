export type Exhibition = {
  id: string; slug: string; title: string; author: string; description: string;
  image: string; startDate: string; endDate: string; category: "museum" | "visiting" | "online";
  ticketUrl?: string;
};
export const exhibitions: Exhibition[] = [
  { id:"0", slug:"permanent-exhibition", title:"Основная экспозиция", author:"Русский музей фотографии", description:"От первых снимков до современных авторов.", image:"/images/figma/permanent-exhibition-visitors.jpg", startDate:"2026-01-01", endDate:"2027-12-31", category:"museum" },
  { id:"1", slug:"among-kerzhen-forests", title:"Среди Керженских лесов", author:"Мария Груздева", description:"Новые взгляды на леса.", image:"/images/figma/kerzhen-forest.jpg", startDate:"2026-10-01", endDate:"2027-01-24", category:"museum" },
  { id:"2", slug:"sergey-chilikov", title:"Сергей Чиликов. Архаика", author:"Сергей Чиликов", description:"Фотографии жителей Марий Эл, деревенской жизни и традиционной культуры.", image:"/images/figma/chilikov-archaika.jpg", startDate:"2026-12-01", endDate:"2027-02-28", category:"museum", ticketUrl:"https://www.kassir.ru/" },
  { id:"3", slug:"geese-swans", title:"Гуси-лебеди и другие", author:"Татьяна Плотникова", description:"Художественные образы, в которых переплетаются фольклор и реальность.", image:"/images/figma/geese-swans.jpg", startDate:"2026-12-01", endDate:"2027-02-28", category:"museum" },
  { id:"4", slug:"solntsevorot", title:"Солнцеворот", author:"А Ын", description:"Традиции и повседневность бурятской культуры в фотографиях.", image:"/images/figma/solntsevorot.jpg", startDate:"2026-12-01", endDate:"2027-02-28", category:"museum" },
  { id:"5", slug:"sozvezdie-winners", title:"Победители «Созвездия культур»", author:"Участники фотобиеннале", description:"Выставка работ победителей конкурса «Созвездие культур».", image:"/images/figma/sozvezdie-exhibition.jpg", startDate:"2026-11-01", endDate:"2026-12-20", category:"visiting" }
];
