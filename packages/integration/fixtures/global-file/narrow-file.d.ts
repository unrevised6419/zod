// a global File whose size is narrower than number
type Bytes = number & { readonly __brand: "Bytes" };
interface Blob {
  readonly size: Bytes;
  readonly type: string;
}
declare var Blob: { prototype: Blob; new (): Blob };
interface File extends Blob {
  readonly name: string;
}
declare var File: { prototype: File; new (bits: unknown[], name: string): File };
