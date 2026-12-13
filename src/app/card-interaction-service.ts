import { Injectable, signal } from '@angular/core';

export interface InfoCard {
  id: string;
  imgUrl: string;
  blurImgUrl: string;
  textImgUrl: string;
  positions: {
    phone:   {x: number, y: number, z: number};
    tablet:  {x: number, y: number, z: number};
    desktop: {x: number, y: number, z: number};
  };
}

@Injectable({
  providedIn: 'root',
})
export class CardInteractionService {
  highestZ = 20;
  activeCardId = signal<string | null>(null);
  cards: InfoCard[] = [
    {
      id: 'me',
      imgUrl: '/optimized/me.webp',
      blurImgUrl: '/optimized/meblur.webp',
      textImgUrl: '/optimized/metext.webp',
      positions: {
        phone:   { x: 40,  y: 300, z: 5  },
        tablet:  { x: 160, y: 55,  z: 10 },
        desktop: { x: 440, y: 20,  z: 5  },
      },
    },
    {
      id: 'mtg',
      imgUrl: '/optimized/mtgfront.webp',
      blurImgUrl: '/optimized/mtgblur.webp',
      textImgUrl: '/optimized/mtgtext.webp',
      positions: {
        phone:   { x: 40,  y: 230, z: 4  },
        tablet:  { x: 10,  y: 35,  z: 2  },
        desktop: { x: 0,   y: 100, z: 3  },
      },
    },
    {
      id: 'vinyl',
      imgUrl: '/optimized/recordplayer.webp',
      blurImgUrl: '/optimized/vinylblur.webp',
      textImgUrl: '/optimized/vinyltext.webp',
      positions: {
        phone:   { x: 40,  y: 160, z: 3  },
        tablet:  { x: 310, y: 75,  z: 3  },
        desktop: { x: 670, y: 60,  z: 4  },
      },
    },
    {
      id: 'sandbox',
      imgUrl: '/optimized/sandbox.webp',
      blurImgUrl: '/optimized/sandboxblur.webp',
      textImgUrl: '/optimized/sandboxtext.webp',
      positions: {
        phone:   { x: 40,  y: 90,  z: 2  },
        tablet:  { x: 10,  y: 75,  z: 3  },
        desktop: { x: 210, y: 60,  z: 4  },
      },
    },
    {
      id: 'neu',
      imgUrl: '/optimized/hooskercard.webp',
      blurImgUrl: '/optimized/neublur.webp',
      textImgUrl: '/optimized/neutext.webp',
      positions: {
        phone:   { x: 40,  y: 20,  z: 1  },
        tablet:  { x: 310, y: 35,  z: 2  },
        desktop: { x: 880, y: 100, z: 3  },
      },
    },
  ];

}
