import Link from 'next/link';
import Image from 'next/image';

/**
 * A navigation bar component which renders a logo and navigation links.
 *
 * The component renders a header element with a nav element containing
 * a logo and an unordered list of navigation links.
 *
 * The logo is an image element with the src set to "/icons/logo.png",
 * alt text set to "logo", and a width and height of 24.
 *
 * The navigation links are rendered as Link components from next/link.
 * The links are to the homepage, events page, and create event page.
 */
const Navbar: React.FC = () => {
  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          <Image src="/icons/logo.png" alt="logo" width={24} height={24} />

          <p>DevEvent</p>
        </Link>

        <ul>
          <Link href="/">Home</Link>
          <Link href="/">Events</Link>
          <Link href="/">Create Event</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
