// Edit all names, messages and captions here.
export default {
  opening: ['Hey Sweetheart...', 'I made something special for you...', 'Will you open it?'],
  openButton: 'Open Your Surprise ♡',
  music: `${import.meta.env.BASE_URL}music/phir-kabhi.mp3`,
  reveal: { title: 'Happy New Year 2027', to: 'To My Sweetheart ♡', line: "Another year, another chapter, and I'm so lucky to have you in mine." },
  letter: `Dear Sweetheart,

As we step into another year, I just want you to know how special you are to me.

Thank you for being part of my life, for the smiles, the memories and all the little moments that mean so much.

I hope this year brings you happiness, success, good health and everything your heart wishes for.

No matter what this new year brings, I hope we continue making beautiful memories together.

With all my love,
Isha ❤️`,
  wishes: ['I wish you endless happiness.', 'I wish you success in everything you do.', 'I wish all your dreams come true.', 'I wish you good health and peace.', 'I wish we create countless beautiful memories together.'],
 memories: ['A moment I treasure', 'My favourite view', 'Us, being us', 'A smile to keep', 'Little things, big love', 'Home is you', 'More of this in 2027'].map((caption, i) => ({ src: `${import.meta.env.BASE_URL}photos/photo${i + 1}.jpeg`, caption })),
  promise: { heading: 'A Little Promise For Us...', teaser: 'More laughter, more adventures, more beautiful memories and a thousand more reasons to choose each other.', button: 'Read my promise',
    // Starter text: rewrite in your own words.
    full: 'I promise to keep choosing you, on easy days and hard ones. To listen, to laugh with you, to cheer for your dreams, and to make room for new memories all year long.' },
  finale: { title: 'Happy New Year', line: 'One more year, one more chapter, and still you will always be my favourite person.', wish: 'Happy New Year, Sweetheart.', sign: 'Forever yours, Isha ❤️' },
}
