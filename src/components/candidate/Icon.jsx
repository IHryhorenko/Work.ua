const paths = {
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M5 3h4l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  eye: <><path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  eyeOff: <><path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" /><circle cx="12" cy="12" r="3" /><path d="M4 20 20 4" /></>,
  file: <><path d="M7 3h8l4 4v11H7z" /><path d="M7 7H4v14h11v-3" /></>,
  pencil: <path d="m4 20 1-5L16 4l4 4L9 19zM14 6l4 4" />,
  plus: <path d="M12 5v14M5 12h14" />,
  back: <path d="M19 12H5m6-6-6 6 6 6" />,
  pin: <><path d="M12 22s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z" /><circle cx="12" cy="10" r="2.500" /></>,
  user: <><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="12" cy="10" r="2.500" /><path d="M7.500 17c1-4 8-4 9 0" /></>,
  calendar: <><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 10h16M8 3v4m8-4v4" /></>,
  money: <path d="M9 3h6l-2 4h-2zM11 7C6 10 4 14 4 17c0 3 2 4 8 4s8-1 8-4c0-3-2-7-7-10z" />,
  camera: <><path d="M3 8h4l2-3h6l2 3h4v11H3z" /><circle cx="12" cy="13" r="3" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-7 12-7 12 0m1-14a3 3 0 0 1 0 6m2 3c2 1 3 2 3 5" /></>,
  company: <path d="M4 21V9h6v12m0 0V3h10v18M2 21h20M13 7h4m-4 4h4m-4 4h4" />,
  star: <path d="m12 3 2.800 5.700 6.200.9-4.500 4.400 1.100 6.200-5.600-2.900-5.600 2.900 1.100-6.200L3 9.600l6.200-.9z" />,
  heart: <path d="M12 20S3 14.500 3 8.500C3 4 9 3 12 7c3-4 9-3 9 1.500C21 14.500 12 20 12 20z" />,
  dislike: <path d="M7 3v11m0 0 4 1-1 5c0 2 3 2 3 0l3-6h4V3H7H3v11z" />,
  cap: <><path d="m2 9 10-5 10 5-10 5z" /><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6" /></>,
};

export default function Icon({ name, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
