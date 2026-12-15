import type { ComponentPropsWithRef, FC } from 'react';

type ContentContainerProps = ComponentPropsWithRef<'section'>;

export const ContentContainer: FC<ContentContainerProps> = ({ id, children, ...props }) => (
  <section id={id} {...props}>
    {children}
  </section>
);
