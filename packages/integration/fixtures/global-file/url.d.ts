// zod's types reference URL, which es2022 doesn't declare
interface URL {
  href: string;
}
declare var URL: { prototype: URL; new (url: string): URL };
