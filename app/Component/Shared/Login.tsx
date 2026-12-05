import { getCurrentUser } from '@/hook/getCurrentUser';
import AuthButtons from '../Auth/AuthButtons';

async function Login() {
  const user = await getCurrentUser();

  return <AuthButtons user={user} />;
}

export default Login;
