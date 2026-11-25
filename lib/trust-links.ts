/** Fallback zolang Google geen score teruggeeft. */
export const googleReviewCount = 65

export const trustLinks = {
  googleReviews: {
    href: 'https://www.google.com/maps/place/KMS+Installaties/@51.8297494,4.6188061,17z/data=!4m8!3m7!1s0x47c42f548140a3fb:0x888e9f4cef1eb235!8m2!3d51.8297494!4d4.6188061!9m1!1b1!16s%2Fg%2F11xsrx8_bj',
    label: '5.0',
    platform: 'Google',
    sub: `${googleReviewCount} reviews`,
    logo: '/brands/google.svg',
  },
  werkspot: {
    href: 'https://www.werkspot.nl/profiel/kms-installaties',
    label: '4.9',
    platform: 'Werkspot',
    sub: '36 reviews',
    logo: '/brands/werkspot.png',
  },
} as const
