import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

export function IconSun(props: IconProps) {
  const { title = "พลังงานแสงอาทิตย์", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <title>{title}</title>
      <path
        d="M12 2v2.2M12 19.8V22M4.22 4.22l1.56 1.56M18.22 18.22l1.56 1.56M2 12h2.2M19.8 12H22M4.22 19.78l1.56-1.56M18.22 5.78l1.56-1.56"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function IconShieldCheck(props: IconProps) {
  const { title = "มาตรฐานและความปลอดภัย", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <title>{title}</title>
      <path
        d="M12 2.5 19 6v6.2c0 5-3.5 8.7-7 9.8-3.5-1.1-7-4.8-7-9.8V6l7-3.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m8.3 12.2 2.3 2.3 5.1-5.1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconBolt(props: IconProps) {
  const { title = "ประหยัดพลังงาน", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <title>{title}</title>
      <path
        d="M13 2 4 14h7l-1 8 10-14h-7l0-6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconFactory(props: IconProps) {
  const { title = "โรงงานและอุตสาหกรรม", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <title>{title}</title>
      <path
        d="M3 20V10l6 3V10l6 3V8h6v12H3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7 20v-3M11 20v-5M15 20v-2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconHome(props: IconProps) {
  const { title = "บ้านพักอาศัย", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <title>{title}</title>
      <path
        d="M3.5 11.3 12 4l8.5 7.3V21H3.5V11.3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 21v-6h5v6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconGrid(props: IconProps) {
  const { title = "ระบบออนกริดและออฟกริด", ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <title>{title}</title>
      <path
        d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

