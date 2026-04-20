import { Note } from './types';

export const dummyNotes: Note[] = [
  {
    id: '1',
    title: 'Project Ideas',
    content: 'Build a cross-platform note app with React Native and Expo.',
    createdAt: Date.now(),
    lastModified: Date.now(),
  },
  {
    id: '2',
    title: 'Grocery List',
    content: 'Milk, Eggs, Coffee, and some snacks for the weekend.',
    createdAt: Date.now(),
    lastModified: Date.now(),
  }
];