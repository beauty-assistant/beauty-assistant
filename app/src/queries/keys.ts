/** Every cache key in one place, so a mutation can't misspell the one it updates. */
export const queryKeys = {
  user: {
    me: ['user', 'me'],
    workingHours: ['user', 'working-hours'],
    slugAvailability: (slug: string) => ['user', 'slug-availability', slug],
  },
} as const;
