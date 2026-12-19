export type ColorTrend = {
  id: string;
  title: string;
  season: string;
  slug: string;
  description: string;
  colorHex: string;
  featured: boolean;
  slides: TrendSlide[];
};

export type TrendSlide = {
  id: string;
  imageUrl: string;
  vidUrl?: string;
  designer: string;
  director: string;
  season: string;
  stylist?: string;
  model?: string;
  sortOrder: number;
  trendId: string;
};
