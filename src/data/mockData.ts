import { Post } from '../types';

export const CATEGORIES = ['Design', 'Technology', 'Lifestyle', 'Culture', 'Travel'] as const;

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'The Future of Minimalist Architecture',
    excerpt: 'Exploring how modern architects are embracing simplicity to create spaces that breathe and inspire.',
    content: `
      Minimalism in architecture is not just about less; it's about the right amount of everything. In this deep dive, we look at how contemporary designers are using raw materials like concrete, glass, and wood to create structures that feel both ancient and futuristic.

      The core principle of minimalist architecture is the reduction of a building to its essential elements. This doesn't mean the buildings are boring; rather, it means every line, every window, and every shadow is intentional.

      ### The Power of Light
      One of the most important tools in a minimalist's kit is natural light. By carefully placing openings, architects can transform a simple white room into a dynamic canvas of light and shadow that changes throughout the day.

      ### Material Honesty
      Using materials in their natural state—not covered by paint or wallpaper—allows the inherent beauty of the structure to shine through. This "material honesty" creates a sense of authenticity and calm that is often missing in more ornate designs.
    `,
    author: 'Elena Vance',
    date: '2024-03-15',
    category: 'Design',
    image: 'https://picsum.photos/seed/arch/1200/800',
    featured: true,
    comments: [
      { id: 'c1', author: 'Mark S.', content: 'This is exactly what I needed to read today. The section on light is spot on.', date: '2024-03-16' }
    ]
  },
  {
    id: '2',
    title: 'AI and the Creative Process',
    excerpt: 'How generative tools are reshaping the way we think about art, writing, and music.',
    content: 'Artificial Intelligence is no longer a distant dream. It is here, and it is changing everything about how we create...',
    author: 'Julian Thorne',
    date: '2024-03-10',
    category: 'Technology',
    image: 'https://picsum.photos/seed/tech/800/600',
    comments: []
  },
  {
    id: '3',
    title: 'The Art of Slow Living',
    excerpt: 'Finding peace in a world that never stops moving. A guide to intentionality and presence.',
    content: 'In our hyper-connected world, the simple act of doing nothing has become a radical form of self-care...',
    author: 'Sarah Jenkins',
    date: '2024-03-05',
    category: 'Lifestyle',
    image: 'https://picsum.photos/seed/slow/800/600',
    comments: []
  },
  {
    id: '4',
    title: 'Hidden Gems of Kyoto',
    excerpt: 'Beyond the tourist trails: discovering the quiet temples and tea houses of Japan’s cultural heart.',
    content: 'Kyoto is a city of layers. While the Golden Pavilion is stunning, the real magic lies in the small, moss-covered shrines...',
    author: 'Kenji Sato',
    date: '2024-02-28',
    category: 'Travel',
    image: 'https://picsum.photos/seed/kyoto/800/600',
    comments: []
  },
  {
    id: '5',
    title: 'The Resurgence of Vinyl',
    excerpt: 'Why analog sound is making a massive comeback in the digital age.',
    content: 'There is something tactile and ritualistic about placing a needle on a record that Spotify just can’t replicate...',
    author: 'Alex Reed',
    date: '2024-02-20',
    category: 'Culture',
    image: 'https://picsum.photos/seed/vinyl/800/600',
    comments: []
  }
];
