export type Photo = { src: string; width: number; height: number; alt: string };
export type Series = {
  slug: string;
  title: string;
  description: string;
  photos: Photo[]; // the first photo is the cover
};

// HOW TO ADD A SERIES
// 1. Put the photos in public/photos/<slug>/
// 2. Copy one block below and edit it. Each photo is [file, width, height].

const make = (
  slug: string,
  title: string,
  description: string,
  files: [string, number, number][]
): Series => ({
  slug,
  title,
  description,
  photos: files.map(([file, width, height], i) => ({
    src: `/photos/${slug}/${file}`,
    width,
    height,
    alt: `${title} ${i + 1}`,
  })),
});

export const series: Series[] = [
  make("portraits", "Portraits", "People, close up.", [
    ["01.jpg", 1067, 1600],
    ["02.jpg", 1600, 1200],
    ["03.jpg", 1600, 1067],
    ["04.jpg", 1600, 1200],
    ["05.jpg", 1600, 1067],
    ["06.jpg", 1600, 1200],
    ["07.jpg", 1067, 1600],
    ["08.jpg", 1067, 1600],
    ["09.jpg", 1600, 1067],
    ["10.jpg", 1600, 1067],
  ]),
  make("street", "Street", "Moments from the city.", [
    ["01.jpg", 1600, 1067],
    ["02.jpg", 1600, 1200],
    ["03.jpg", 1600, 1067],
    ["04.jpg", 1600, 1067],
    ["05.jpg", 1600, 1067],
    ["06.jpg", 1600, 1067],
    ["07.jpg", 1600, 1200],
    ["08.jpg", 1600, 1067],
    ["09.jpg", 1067, 1600],
    ["10.jpg", 1600, 1067],
  ]),
  make("travel", "Travel", "Places along the way.", [
    ["01.jpg", 1067, 1600],
    ["02.jpg", 1600, 1067],
    ["03.jpg", 1600, 1067],
    ["04.jpg", 1600, 1067],
    ["05.jpg", 1067, 1600],
    ["06.jpg", 1067, 1600],
    ["07.jpg", 1600, 1200],
    ["08.jpg", 1600, 1200],
    ["09.jpg", 1600, 1067],
    ["10.jpg", 1600, 1067],
  ]),
];
