export const MOVIES = [
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    backdrop: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2070",
    poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
    rating: "9.5",
    year: "2022",
    genres: ["Sci-Fi", "Drama", "Mystery"]
  },
  {
    id: 2,
    title: "The Witcher",
    description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    backdrop: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=2069",
    poster: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=600",
    rating: "8.2",
    year: "2021",
    genres: ["Fantasy", "Action"]
  },
  {
    id: 3,
    title: "The Crown",
    description: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the next half of the 20th century.",
    backdrop: "https://images.unsplash.com/photo-1529973625058-a665431328fb?auto=format&fit=crop&q=80&w=2070",
    poster: "https://images.unsplash.com/photo-1529973625058-a665431328fb?auto=format&fit=crop&q=80&w=600",
    rating: "8.7",
    year: "2023",
    genres: ["Drama", "History"]
  },
  {
    id: 4,
    title: "Money Heist",
    description: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.",
    backdrop: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=2070",
    poster: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=600",
    rating: "8.3",
    year: "2021",
    genres: ["Action", "Crime"]
  },
  {
    id: 5,
    title: "Dark",
    description: "A family saga with a supernatural twist, set in a German town, where the disappearance of two young children exposes the relationships among four families.",
    backdrop: "https://images.unsplash.com/photo-1505633560263-93e395346823?auto=format&fit=crop&q=80&w=2070",
    poster: "https://images.unsplash.com/photo-1505633560263-93e395346823?auto=format&fit=crop&q=80&w=600",
    rating: "8.8",
    year: "2020",
    genres: ["Mystery", "Sci-Fi"]
  },
  {
    id: 6,
    title: "Breaking Bad",
    description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
    backdrop: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=2070",
    poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=600",
    rating: "9.5",
    year: "2013",
    genres: ["Crime", "Drama"]
  }
];

export const CATEGORIES = [
  { id: 1, name: "Trending Now", movies: MOVIES },
  { id: 2, name: "Top Rated", movies: [...MOVIES].reverse() },
  { id: 3, name: "Action Thrillers", movies: [MOVIES[3], MOVIES[1], MOVIES[5]] },
  { id: 4, name: "TV Dramas", movies: [MOVIES[0], MOVIES[2], MOVIES[4]] }
];
