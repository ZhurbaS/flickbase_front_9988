import * as Yup from 'yup';

export const formValues = {
  title: '',
  content: '',
  excerpt: '',
  score: '',
  director: '',
  actors: [],
  status: 'draft',
  category: '',
};

export const validation = () =>
  Yup.object({
    title: Yup.string().required('Вибачте, потрібна назва'),
    content: Yup.string()
      .required('Вибачте, потрібен контент')
      .min(50, 'Це все? ...напишіть трішки більше'),
    excerpt: Yup.string()
      .required('Вибачте, потрібен опис')
      .max(500, 'Вибачте, 500 знаків максимально'),
    score: Yup.number()
      .required('Вибачте, потрібна оцінка')
      .min(0, '0 мінімально')
      .max(100, '100 максимально'),
    director: Yup.string().required('Вибачте, потрібен директор'),
    actors: Yup.array()
      .required('Вибачте, потрібні актори')
      .min(3, 'Найменше може бути 3'),
    status: Yup.string().required('Вибачте, потрібний статус'),
    category: Yup.string().required('Вибачте, потрібна категорія'),
  });
