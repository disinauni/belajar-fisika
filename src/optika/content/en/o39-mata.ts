import type { Terjemahan } from '../../../inti/lib/bahasa.js'
import type { lessonO39 } from '../o39-mata.js'

export const lessonO39En = {
  node: 'opt.O39',
  title: 'The Eye and Accommodation',
  judulLatihan: 'Exercise: A Lens That Can Change',
  pengait: 'Look at your fingertip, then at a tree outside the window, then at your finger again. Each time, something inside your eye changes in a fraction of a second.',
  peraga: {
    label: 'Demo: The Eye on an Optical Bench',
    pemicu: 'The card is brought from 5 m to 25 cm. To keep the letter sharp on the retina, the eye…',
    opsiTebakan: [
      { id: 'geser', teks: 'slides its lens away from the retina, like a camera' },
      { id: 'cembung', teks: 'makes its lens more curved, and so stronger' },
      { id: 'tetap', teks: 'does not need to change; the eye is always sharp' },
      { id: 'pancar', teks: 'sends stronger light out to the card' },
    ],
    umpanBalikTebakan: {
      geser: "A camera does work that way (see #35). But the eye's lens is fixed in place, and its distance to the retina does not change. Watch what the muscle around it does.",
      cembung: "Yes. The eye's lens is flexible; the muscle around it can make it more curved.",
      tetap: 'It feels that way because the change is fast and automatic. Lock the eye muscle and watch what happens to the letter as the card comes closer.',
      pancar: 'Remember #5: the eye only receives. Look at the arrows on every ray: they all point into the eye.',
    },
    judulHasilTepat: 'Your guess was right',
    judulHasilMeleset: 'It turns out the lens changes shape',
    labelJarak: 'Card distance',
    labelOtot: 'Eye muscle',
    ototSantai: 'relaxed',
    ototKuat: 'as hard as it can',
    ototBekerja: 'working',
    ototTerkunci: 'Eye muscle: relaxed (locked). Bring the card closer first.',
    labelBangku: 'Optical bench: letter card and eye (distances not to scale)',
    labelMata: 'Side view of the eye: lens and retina',
    labelLensa: 'one-lens model',
    labelRetina: 'retina',
    labelTerbalik: 'The brain reads this upside-down image as upright; the retina is its screen.',
    labelTampak: 'What you see',
    temuBelakang: 'The rays meet behind the retina: the letter is blurred.',
    temuDepan: 'The rays meet in front of the retina: the letter is blurred.',
    temuTepat: 'The rays meet exactly on the retina: the letter is sharp.',
    tantangan: 'Make the letter sharp at three distances: 1 m, 25 cm and 15 cm.',
    sudahTajam: 'Tried so far:',
    titikDekat: 'near point: 25 cm',
    batasLensa: 'Any closer than this, and the lens is already as strong as it gets.',
    judulVergensi: 'Vergence meter: the retina always demands V′ = +50 D',
    barisMata: 'eye',
    labelTarget: "retina's demand",
    ringkasan: {
      jarak: 'Card',
      dariMata: 'from the eye.',
      tajam: 'The letter is sharp.',
      kabur: 'The letter is blurred.',
    },
    khusus: {
      'diag-retina': {
        prompt: 'Model eye: one lens, retina 2.0 cm behind it. A pencil stands 30 cm in front of the eye, and the eye has already focused on it. Place two special rays from the pencil tip, then choose what the image on the retina is like.',
        umpanBalik: {
          'sifat-salah.tegak': 'The ray from the top of the pencil crosses the axis inside the eye and lands at the bottom of the retina, just like the pinhole in #7. The retinal image is upside down; the brain reads it as upright.',
          'sifat-salah.jenis': 'The rays really meet on the retina; it catches them like a screen. That is a real image.',
          'perpanjangan-tak-perlu': 'These rays really meet to the right of the lens, so the lines are solid, not dashed.',
        },
      },
    },
  },
  sesudahPeraga: [
    "The eye is a tiny optical bench. Light comes in from the object; the eye sends nothing out. The cornea and the lens bend the light onto the retina, a screen on the back wall of the eye. The image on the retina is real, small, and upside down; the brain reads it as upright. The distance from lens to retina is fixed, so the lens cannot slide like a camera's. For a nearby object, the muscle around the lens makes it more curved, and so stronger. This is called accommodation.",
    "In the language of the bars: the retina always demands V′ = +50 D, so the closer the object (the more negative V), the bigger the P needed. The lens has a strongest setting. The closest distance that is still sharp is the near point; the furthest is the far point. This one-lens model simplifies: the cornea supplies about two thirds of the eye's power, but only the lens can change.",
  ],
  description: 'Guess first, bring the card closer with the eye muscle locked, then sharpen the letter with the eye muscle.',
  latihan: [
    { kind: 'khusus', id: 'diag-retina', judul: 'Ray Diagram Inside the Eye' },
    {
      kind: 'num-satuan',
      id: 'num-kekuatan-dekat',
      judul: 'Power for a Nearby Object',
      prompt: "The model eye (retina 2.0 cm behind the lens) looks at a letter 20 cm away. What is the lens's power when the letter looks sharp?",
      soal: {
        nilai: 55,
        satuan: 'D',
        toleransiMutlak: 0.05,
        jebakan: [
          { nilai: 50, toleransiRelatif: 0.001, miskonsepsi: 'mis.mata-tak-berakomodasi', pesan: 'That is the relaxed eye, for distant objects. An object at 20 cm sends a spreading beam, so the lens must add 5 D.' },
          { nilai: 45, toleransiRelatif: 0.001, miskonsepsi: 'mis.tanda-V', pesan: 'The sign of V is flipped. Light from the letter spreads, V = −5 D, and the lens must close the gap: 50 − (−5) = 55.' },
          { nilai: 5, toleransiRelatif: 0.001, miskonsepsi: 'mis.tambahan-saja', pesan: 'That is only the extra from the muscle. The whole lens includes the 50 D already there.' },
        ],
      },
    },
    {
      kind: 'num-satuan',
      id: 'num-titik-dekat',
      judul: "Grandfather's Near Point",
      prompt: "A grandfather's model eye can reach at most 51.5 D (retina still 2.0 cm). What is the closest distance in front of his eye that he can still see sharply?",
      soal: {
        nilai: 66.67,
        satuan: 'cm',
        toleransiRelatif: 0.02,
        terimaDuaTanda: true,
        jebakan: [
          { nilai: 1.942, toleransiRelatif: 0.02, miskonsepsi: 'mis.f-bukan-jarak-benda', pesan: "That is the lens's focal length. The question asks where the object is: first find V = 50 − 51.5." },
          { nilai: 150, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: '−1.5 is V in dioptres. The distance is its reciprocal: 1/1.5 m.' },
          { nilai: 1.5, toleransiRelatif: 0.001, miskonsepsi: 'mis.lupa-membalik', pesan: '−1.5 is V in dioptres. The distance is its reciprocal: 1/1.5 m.' },
        ],
      },
    },
    {
      kind: 'pg',
      id: 'pg-melihat-jauh',
      judul: 'From the Screen to the Mountain',
      prompt: 'You look up from your phone screen to a distant mountain. What changes in your eye…',
      opsi: [
        { id: 'pipih', teks: 'the lens becomes flatter, and weaker', benar: true },
        {
          id: 'lensa-geser',
          teks: 'the lens slides closer to the retina',
          benar: false,
          miskonsepsi: 'mis.mata-menggeser-lensa',
          umpanBalik: "The lens–retina distance is fixed. What changes is the lens's power: a distant object needs less P (50 D), so the muscle relaxes and the lens flattens.",
        },
        {
          id: 'retina-mundur',
          teks: 'the retina moves back',
          benar: false,
          miskonsepsi: 'mis.mata-menggeser-lensa',
          umpanBalik: "The lens–retina distance is fixed. What changes is the lens's power: a distant object needs less P (50 D), so the muscle relaxes and the lens flattens.",
        },
        {
          id: 'pancar-jauh',
          teks: 'the eye sends light out further',
          benar: false,
          miskonsepsi: 'mis.ekstramisi',
          umpanBalik: 'Light travels from the mountain to your eye, not the other way. Closing your eyes does not make the mountain dark.',
        },
      ],
    },
  ],
  explanation:
    'The eye focuses by changing the power of its lens, not its distance: the retina always demands V′ = +50 D, so P = V′ − V = 50 + 1/distance. A distant object needs 50 D, an object at 1 m needs 51 D, and one at 25 cm needs 54 D. The greatest power the lens can reach sets the near point; with age the lens stiffens and the near point moves away.',
  eksperimenRumah: {
    langkah:
      'You need a ruler or tape measure and some small print (the ingredients on a medicine packet, or small text on a phone). Cover one eye. Bring the print slowly closer until the letters start to blur, then measure the distance from print to eye with the end of the ruler resting on your cheekbone, not on your eye. Repeat 3 times, then ask family members of different ages to do the same. Work out the "spare power" 1/d in dioptres (10 cm → 10 D). The near point usually moves away with age. Glasses wearers measure with their glasses on and note it down.',
    keselamatan: 'Do not press or touch the eyeball; rest the ruler on the cheekbone. Do not stare at bright lamps or the sun. Children should have an adult with them.',
  },
} as const satisfies Terjemahan<typeof lessonO39>
