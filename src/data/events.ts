export type MuseumEvent = { id:string; slug:string; title:string; category:string; date:string; description:string; image:string; };
export const events: MuseumEvent[] = [
 {id:"1",slug:"sozvezdie-kultur",title:"Созвездие культур",category:"Фестивали и конкурсы",date:"20 декабря 2026",description:"Фотобиеннале, объединяющая выставки и события, посвящённые культурному многообразию.",image:"/images/figma/sozvezdie-exhibition.jpg"},
 {id:"2",slug:"old-nizhny-prints",title:"Отпечатки старого Нижнего",category:"Мастер-классы",date:"Уточняется",description:"Практическое занятие по созданию фотографических отпечатков.",image:"/images/figma/cyanotype-workshop-poster.jpg"},
 {id:"3",slug:"photography-talk",title:"Разговор о фотографии",category:"Лекции и встречи",date:"Уточняется",description:"Встреча о фотографии, визуальной культуре и авторских практиках.",image:"/images/figma/gallery-view-02.jpg"}
];