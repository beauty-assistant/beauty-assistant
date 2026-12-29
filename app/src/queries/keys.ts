/** Every cache key in one place, so a mutation can't misspell the one it updates. */
export const queryKeys = {
  user: {
    me: ['user', 'me'],
  },
} as const;
