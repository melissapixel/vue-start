import mercuryImg from '../assets/img/planets/Mercury.jpg'
import venusImg from '../assets/img/planets/Venus.jpg'
import zemlaImg from '../assets/img/planets/Zemla.jpg'
import marsImg from '../assets/img/planets/Mars.jpg'
import jupiterImg from '../assets/img/planets/Jupiter.jpg'
import saturnImg from '../assets/img/planets/Saturn.png'
import uranusImg from '../assets/img/planets/Uranus.png'

export const initPlanets = [
  { 
    id: 1, 
    name: 'Меркурий', 
    type: 'rocky', 
    distance: 58,
    image: mercuryImg, // ← используем импортированную переменную
    isFavorite: false,
    description: 'Самая маленькая и ближайшая к Солнцу планета'
  },
  { 
    id: 2, 
    name: 'Венера', 
    type: 'rocky', 
    distance: 108,
    image: venusImg,
    isFavorite: false,
    description: 'Самая горячая планета Солнечной системы'
  },
  { 
    id: 3, 
    name: 'Земля', 
    type: 'rocky', 
    distance: 150,
    image: zemlaImg,
    isFavorite: false,
    description: 'Наш дом — единственная известная планета с жизнью'
  },
  { 
    id: 4, 
    name: 'Марс', 
    type: 'rocky', 
    distance: 228,
    image: marsImg,
    isFavorite: false,
    description: 'Красная планета с самой высокой горой — Олимпом'
  },
  { 
    id: 5, 
    name: 'Юпитер', 
    type: 'gas', 
    distance: 778,
    image: jupiterImg,
    isFavorite: false,
    description: 'Самая большая планета, газовый гигант'
  },
  { 
    id: 6, 
    name: 'Сатурн', 
    type: 'gas', 
    distance: 1427,
    image: saturnImg,
    isFavorite: false,
    description: 'Планета с великолепными кольцами'
  },
  { 
    id: 7, 
    name: 'Уран', 
    type: 'ice', 
    distance: 2871,
    image: uranusImg,
    isFavorite: false,
    description: 'Ледяной гигант, вращающийся на боку'
  }
]