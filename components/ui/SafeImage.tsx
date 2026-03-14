import Image, { ImageProps } from 'next/image';

/**
 * A wrapper around next/image to bypass the TypeScript JSX class error
 * caused by React 19 typings mismatch with Next.js Turbopack compiler.
 */
export default function SafeImage(props: ImageProps) {
  return <Image {...props} alt={props.alt || ''} />;
}
