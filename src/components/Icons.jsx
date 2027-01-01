function Icon({ children, className = 'size-5', strokeWidth = 1.8, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const SearchIcon = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.4-3.4" />
  </Icon>
);

export const SunIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
  </Icon>
);

export const MoonIcon = (props) => (
  <Icon {...props}>
    <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
  </Icon>
);

export const BookmarkIcon = ({ filled = false, ...props }) => (
  <Icon {...props} fill={filled ? 'currentColor' : 'none'}>
    <path d="M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-3.6L5.5 20V5.5a1 1 0 0 1 1-1Z" />
  </Icon>
);

export const FlameIcon = (props) => (
  <Icon {...props}>
    <path d="M12 3.2c.4 2.3 2.4 3.4 3.6 5.2a6 6 0 1 1-9.5 6.6c.2-1.4 1-2.5 2.1-3.4.1 1 .6 1.9 1.4 2.4.1-3.2.8-6.1 2.4-10.8Z" />
  </Icon>
);

export const ClockIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 1.8" />
  </Icon>
);

export const CheckIcon = (props) => (
  <Icon strokeWidth={2.2} {...props}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </Icon>
);

export const XIcon = (props) => (
  <Icon strokeWidth={2} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
);

export const ArrowRightIcon = (props) => (
  <Icon {...props}>
    <path d="M4.5 12h15M13.5 6l6 6-6 6" />
  </Icon>
);

export const ArrowLeftIcon = (props) => (
  <Icon {...props}>
    <path d="M19.5 12h-15M10.5 6l-6 6 6 6" />
  </Icon>
);

export const TrashIcon = (props) => (
  <Icon {...props}>
    <path d="M4.5 7h15M9.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M6.5 7l.8 11.2a1.5 1.5 0 0 0 1.5 1.3h6.4a1.5 1.5 0 0 0 1.5-1.3L17.5 7" />
  </Icon>
);

export const RotateIcon = (props) => (
  <Icon {...props}>
    <path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5M4 20v-4.5h4.5" />
  </Icon>
);

export const HighlighterIcon = (props) => (
  <Icon {...props}>
    <path d="m14.5 4.5 5 5L9 20H4v-5L14.5 4.5Z" />
    <path d="m12 7 5 5" />
  </Icon>
);

export const ChevronRightIcon = (props) => (
  <Icon {...props}>
    <path d="m9 6 6 6-6 6" />
  </Icon>
);

export const BookOpenIcon = (props) => (
  <Icon {...props}>
    <path d="M12 6.5C10.3 5.4 7.8 5 4.5 5.5v13c3.3-.5 5.8-.1 7.5 1m0-13c1.7-1.1 4.2-1.5 7.5-1v13c-3.3-.5-5.8-.1-7.5 1m0-14v14" />
  </Icon>
);
