import inceptionImage from '../assets/images/review-inception.jpg';
import friendsImage from '../assets/images/review-friends.jpg';
import parasiteImage from '../assets/images/review-parasite.jpg';
import anticipatedImage from '../assets/images/article-anticipated-movies.jpg';
import hottestShowsImage from '../assets/images/article-hottest-tv-shows.jpg';
import letdownsImage from '../assets/images/article-cinematic-letdowns.jpg';

export const SPOTLIGHT_REVIEWS = [
  {
    category: 'MOVIES',
    title:
      "Inception: Unraveling the Layers of Dreams and Reality in Christopher Nolan's Mind-Bending Thriller",
    excerpt:
      'Title: “Inception” Rating: 8/10 Summary “Inception,” directed by Christopher Nolan, is a mind-bending sci-fi thriller that delves into the power of dreams and the intricacies of the human mind. The...',
    image: inceptionImage,
  },
  {
    category: 'SERIES',
    title: 'Friends: The Beloved Sitcom that Defined a Generation',
    excerpt:
      'Title: “Friends” Rating: 9/10 Summary “Friends” is a highly acclaimed sitcom that aired from 1994 to 2004. Directed by James Burrows, Kevin S. Bright, and and various other directors, the show stars Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew...',
    image: friendsImage,
  },
  {
    category: 'MOVIES',
    title: 'Parasite: A Riveting Exploration of Class Divide and Human Desperation',
    excerpt:
      'Title: “Parasite” Rating: 10/10 Summary “Parasite” is a 2019 South Korean dark comedy thriller film directed by Bong Joon-ho. It tells the story of the impoverished Kim family who infiltrates the lives of the wealthy Park family...',
    image: parasiteImage,
  },
];

export const REELVIEWS_ARTICLES = [
  {
    category: 'COLLECTIONS',
    title: 'The 5 Most Anticipated Movies for the 4th Quarter of 2023',
    excerpt:
      'It’s been quite a year for movies so far, and as we enter the fall and holiday season, film enthusiasts are eagerly anticipating the release of a new wave of captivating films. From the one-two punch of “Barbie” and “Oppenheimer”...',
    image: anticipatedImage,
  },
  {
    category: 'COLLECTIONS',
    title: 'The Hottest TV Shows on Netflix: A Look at the Most-Watched Series',
    excerpt:
      'Netflix continues to dominate the streaming landscape with its vast library of original content. From gripping dramas to thrilling mysteries, the platform offers a wide range of TV shows that...',
    image: hottestShowsImage,
  },
  {
    category: 'COLLECTIONS',
    title: 'The Worst Movies of 2022: The Cinematic Letdowns',
    excerpt:
      'As movie enthusiasts, we eagerly anticipate the release of new films, hoping to be captivated, entertained, and transported to different worlds. However, not every cinematic experience lives up to our expectations. In 2022, there were...',
    image: letdownsImage,
  },
];
