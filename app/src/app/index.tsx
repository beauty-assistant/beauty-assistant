import { Redirect } from 'expo-router';

import { useSession } from '@/session/session';

/** After sign-in and sign-out the router comes back here. */
export default function Index() {
  const { status } = useSession();
  // The dashboard will take this place when it is ready.
  return <Redirect href={status === 'signedIn' ? '/profile' : '/welcome'} />;
}
