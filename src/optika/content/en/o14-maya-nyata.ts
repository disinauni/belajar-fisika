import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO14 } from '../o14-maya-nyata.js'

const UB_NYATA = 'This picture already lands on a screen or paper, so its rays really get there. That is the sign of a real image.'
const UB_MAYA = 'Your eye sees it clearly, but a sheet of paper held there stays blank. Seen does not mean real.'
const UB_BAYANG =
  'In everyday talk people mix up "shadow" and "image". In physics, a shadow is a region light does not reach (lesson #4), while an image is formed by light that has been reflected or bent (lessons #12, #13). A shadow never smiles back.'

export const lessonO14En = {
  node: 'opt.O14',
  title: 'Virtual Images and Real Images',
  judulLatihan: 'Exercise: Real or Virtual?',
  pengait:
    'The picture of your face in a mirror cannot be moved onto a sheet of paper, however close you hold the paper. The picture of a window can land sharply on paper with nothing more than a magnifying glass. What is the difference?',
  peraga: {
    label: 'Demo: Two Worlds, One Screen',
    pemicu: 'An upside-down arrow shows up sharp on the screen. The screen is taken away. What happens to that image?',
    opsiTebakan: [
      { id: 'hilang', teks: 'It disappears, because nothing catches it any more' },
      { id: 'pindah-dinding', teks: 'It moves to the wall behind, still sharp' },
      { id: 'tetap-ada', teks: 'It stays in the same place, floating in the air' },
      { id: 'jadi-maya', teks: 'It turns into a virtual image' },
    ],
    umpanBalikTebakan: {
      hilang:
        'Fair enough, since we usually only see images like this on a screen or a wall. But look at the smoke: the rays from the arrow tip still meet at the same point, screen or no screen. The screen only scatters that light towards your eye.',
      'pindah-dinding':
        'The light does reach the wall, but look: by then it has spread out again into a blurry patch about 13 cm wide. The meeting point is still 30 cm from the lens.',
      'tetap-ada': 'Right. The rays still meet in the air, and an eye in the path of the rays sees an upside-down arrow floating there.',
      'jadi-maya':
        'An image does not change type just because the screen is gone. Its type is set by its rays, and the rays have not changed. You will see a genuine virtual image in World 2.',
    },
    tombolUngkap: 'Take the screen away',
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'The image is still there, floating',
    labelModel: 'Model: the eye has to be in the path of the rays spreading out from that meeting point.',
    tantangan:
      '(1) In World 2, try to catch the image of the arrow in the mirror with the screen, in both positions. (2) Go back to World 1 and move the arrow to 5 cm from the magnifying glass. Can the screen catch its image now? What does the eye see through the magnifying glass?',
    dunia1: 'World 1 · Magnifying glass',
    dunia2: 'World 2 · Flat mirror',
    labelKotakHitam: 'magnifying glass (this device is covered in Unit 4)',
    labelSkala: 'heights drawn 3× larger',
    layar: 'Screen',
    layarMasuk: 'Put the screen in',
    asap: 'Smoke',
    mata: 'Look with an eye',
    jarakPanah: 'Arrow distance to the magnifying glass',
    posisiLayar: 'Screen',
    layarTidak: 'not in place',
    layarBalik: 'behind the mirror, exactly where the image is',
    layarDepan: 'in front of the mirror, in the reflected path',
    dinding: 'wall',
    lensa: 'magnifying glass',
    cermin: 'mirror',
    judulMata: 'What the eye sees',
    lihat: {
      terhalang: 'The screen blocks the eye: all it sees is the back of the screen.',
      terbalikMelayang: 'An upside-down arrow floating in the air, 30 cm from the lens, right where the screen was.',
      tegakBesar: 'An upright arrow, twice as tall, apparently 10 cm to the left of the lens.',
      tegakCermin: 'An upright arrow, the same size, apparently 15 cm behind the mirror.',
    },
    layarTerima: {
      tajam: 'Screen: a sharp upside-down arrow, 2 cm.',
      kabur: 'Screen: only a blurry bright patch, no picture.',
      gelap: 'Screen: completely dark, even though the eye sees the arrow right there.',
      rata: 'Screen: evenly lit, no picture.',
    },
    bercakDinding: 'blurry patch ≈ {w} cm',
    sudahDicoba: 'Tried so far:',
    syarat: { balik: 'screen behind the mirror', depan: 'screen in front of the mirror', lima: 'arrow at 5 cm + eye' },
    ringkasan: '{dunia}. {layar} {mata}',
  },
  sesudahPeraga: [
    'When the screen was taken away, the image in World 1 did not disappear. The rays from the arrow tip really do meet at one point in the air, then spread out again. The screen only scatters that light so it can be seen from anywhere. Without the screen, an eye in the path of the rays still sees an upside-down arrow floating. This is a real image: light really passes through that place. The picture in a pinhole camera (lesson #7) is real too.',
    'The image in a flat mirror is different. Behind the mirror there is no light at all; the rays only seem to come from there. This is a virtual image. A screen cannot catch it, but the eye sees it clearly. A magnifying glass held close also gives a virtual image.',
    'So "virtual" here does not mean "not there", as in "virtual world". A virtual image is clearly visible. What is missing is only light at that place. The test is simple: can a screen catch it?',
  ],
  description: 'Guess first, take the screen away, then try to catch the image in two worlds.',
  latihan: [
    {
      kind: 'cocok',
      id: 'cocok-nyata-maya',
      judul: 'Real or Virtual?',
      prompt:
        'Match each image with its type. Real: a screen can catch it. Virtual: visible, but a screen cannot catch it. Hint: imagine holding a sheet of paper where the image is.',
      golongan: [
        { id: 'nyata', teks: 'Real' },
        { id: 'maya', teks: 'Virtual' },
      ],
      butir: [
        { id: 'cermin-mandi', teks: 'Your face in the bathroom mirror', kunci: 'maya', umpanBalik: { nyata: UB_MAYA } },
        { id: 'lubang-jarum', teks: 'The picture of a lamp on the paper of a pinhole camera', kunci: 'nyata', umpanBalik: { maya: UB_NYATA } },
        { id: 'bioskop', teks: 'A film on a cinema screen', kunci: 'nyata', umpanBalik: { maya: UB_NYATA } },
        {
          id: 'kolam',
          teks: 'An upside-down tree on the surface of a still pond',
          kunci: 'maya',
          umpanBalik: {
            nyata:
              'The tree is upside down, but try putting paper "inside" the pond: no picture. The water surface is a flat mirror, and the image is below the surface, where light from the tree never goes.',
          },
        },
        { id: 'lup-dekat', teks: 'Newspaper letters that look bigger through a magnifying glass held close', kunci: 'maya', umpanBalik: { nyata: UB_MAYA } },
        { id: 'lup-jendela', teks: 'The picture of a window on paper, through a magnifying glass', kunci: 'nyata', umpanBalik: { maya: UB_NYATA } },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-arti-maya',
      judul: 'What "Virtual" Means',
      prompt: 'The image in a mirror is called "virtual". That means…',
      opsi: [
        {
          id: 'ilusi',
          teks: 'The image is not really there; it is just a trick of the brain',
          benar: false,
          miskonsepsi: 'mis.maya-berarti-tak-ada',
          umpanBalik:
            'In everyday talk "virtual" does mean not real, as in "virtual world". In optics it means something narrower: the image is visible and can be photographed; there is just no light passing through its place.',
        },
        { id: 'seolah', teks: 'Light does not really reach that point; the rays only seem to come from there', benar: true },
        {
          id: 'tegak',
          teks: 'The image is upright',
          benar: false,
          miskonsepsi: 'mis.maya-sama-tegak',
          umpanBalik: 'The image in a flat mirror is upright, but upright is a different property. "Virtual" answers only one question: do the rays really meet there?',
        },
        { id: 'kecil', teks: 'The image is smaller than the object', benar: false, umpanBalik: 'The image in a flat mirror is in fact the same size as the object. Size does not decide virtual or real.' },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-proyektor',
      judul: 'A Film on the Screen',
      prompt:
        'Inside a projector, the small film picture is mounted upside down. The projector lens flips it again, so the film on the screen looks upright. The film on the screen is an image that is…',
      opsi: [
        {
          id: 'maya-tegak',
          teks: 'Virtual, because it is upright',
          benar: false,
          miskonsepsi: 'mis.maya-sama-tegak',
          umpanBalik:
            'With one mirror or one lens, a virtual image is usually upright. But upright is not the test. The film on the screen can be caught by a screen, and it is being caught right now. It is real.',
        },
        { id: 'nyata-layar', teks: 'Real, because it lands on the screen', benar: true },
        {
          id: 'bukan-bayangan',
          teks: 'Not an image, just light on the screen',
          benar: false,
          umpanBalik:
            'That light on the screen forms a sharp picture because the rays from each point of the film meet again at one point on the screen. That is the definition of a real image.',
        },
      ],
    },
    {
      kind: 'pg',
      id: 'pg-bayangan-bayang',
      judul: 'Image or Shadow?',
      prompt: 'Which sentence uses both words correctly?',
      opsi: [
        {
          id: 'tertukar-1',
          teks: '"The shadow of my face in the mirror smiles, and the image of my body stretches across the ground in the late afternoon."',
          benar: false,
          miskonsepsi: 'mis.bayangan-bayang-bayang',
          umpanBalik: UB_BAYANG,
        },
        { id: 'benar', teks: '"The image of my face in the mirror smiles, and the shadow of my body stretches across the ground in the late afternoon."', benar: true },
        { id: 'sama', teks: 'They mean the same; the two words can be swapped', benar: false, miskonsepsi: 'mis.bayangan-bayang-bayang', umpanBalik: UB_BAYANG },
      ],
    },
  ],
  explanation:
    'A real image forms where rays really meet; a screen placed there catches a sharp picture, and even without a screen an eye in the path of the rays sees it floating. A virtual image forms where rays only seem to come from; there is no light there, so a screen catches nothing, even though the eye sees it clearly. The image in a flat mirror is always virtual. The test: can a screen catch it?',
  eksperimenRumah: {
    langkah:
      '(1) Hold a sheet of white paper in front of a mirror, then beside it. Can your face appear on the paper? If all you get is even brightness, that is reflected light, not the image of your face. (2) In the daytime, stand at the end of the room far from a window (at least 3 m). Hold a magnifying glass between the window and the paper, and move it back and forth until the picture of the window lands sharply on the paper. No magnifying glass? Reading glasses (plus lenses) also work; they need to be further from the paper. Before you try, guess for each: will a picture appear or not? Then look at the window picture: upright or upside down? Look at the trees or the roof in the picture.',
    keselamatan:
      'Never point a magnifying glass at the Sun, and never look at the Sun through one: the spot of light can burn paper, skin and eyes. Use a window or a lamp, not the Sun directly.',
  },
} as const satisfies Terjemahan<typeof lessonO14>
