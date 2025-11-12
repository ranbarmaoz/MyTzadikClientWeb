import { useSettings } from "../Hooks/useSettings";
import { palette } from '../Hooks/themeSignal';

function Logo({ type, ...props }) {
  const { THEMES, LOGOS } = useSettings();    
  const color = THEMES.DARK === palette.value?.name ? 'dark' : 'light';

  return (
    <>
      <img style={{ height: '70px', paddingTop: '4px' }}
        alt="Logo"
        src={`/static/${LOGOS[color][type]}`}
        {...props}
      />
    </>
  );
}

export default Logo;