// The parts of Maka. The diagram and the sections on /products/ are both built
// from this list, so adding a part or changing its status is one edit here.
export const parts = [
  {
    id: 'website',
    name: 'Website and editor',
    short: 'The site itself, and the screens to change it.',
    status: 'in use',
    title: 'The website and its editor',
    text: [
      'The business’s own site, with editing screens so the owner can change words and pictures. Visitor counts and search basics come with it.',
    ],
  },
  {
    id: 'ozan',
    name: 'Ozan',
    short: 'Photos, from upload to your site.',
    status: 'in use',
    title: 'Ozan, the photo app',
    text: [
      'Send your photos. Pick the ones you like. They show up on your site.',
      'Ozan takes the photos a business already has, including uploads from staff and guests, and sorts them. The owners choose from their phones. The chosen ones are checked for privacy before they’re published, and photos of children get a check before anything goes public.',
    ],
  },
  {
    id: 'oyaka',
    name: 'Oyaka',
    short: 'A monthly email about your site.',
    status: 'being built',
    title: 'Oyaka, the monthly email',
    text: [
      'A short email to the owner once a month: how the website is doing, what people did there, and what needs looking after. I’m building it now.',
    ],
  },
] as const;
