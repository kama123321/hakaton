import type { FC, HTMLAttributes } from 'react';

type TypographyProps = HTMLAttributes<HTMLElement> & {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'strong' | 'error';
};

const tags = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  body: 'p',
  caption: 'small',
  strong: 'b',
  error: 'p',
} as const;

export const Typography: FC<TypographyProps> = ({ variant = 'body', ...props }) => {
  const Tag = tags[variant];
  return variant === 'error' ?
      <Tag role="alert" className="error" {...props} />
    : <Tag {...props} />;
};
