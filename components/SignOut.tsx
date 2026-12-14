import { logOut } from '@/actions/auth';
import { Button } from './ui/button';

const SignOut = () => {
  return (
    <form action={logOut}>
      <Button type="submit" className="w-full">
        Logout
      </Button>
    </form>
  );
};

export default SignOut;
