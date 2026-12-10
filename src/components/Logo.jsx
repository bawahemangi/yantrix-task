import { Link } from 'react-router-dom';
import light from '../assets/logo-light.png';
import dark from '../assets/logo-dark.png';

// variant="light" for white backgrounds, "dark" for navy backgrounds.
export default function Logo({ variant = 'light' }) {
  return (
    <Link className="logo" to="/" aria-label="Yantrix Technologies home">
      <img src={variant === 'dark' ? dark : light} alt="Yantrix Technologies" />
    </Link>
  );
}
