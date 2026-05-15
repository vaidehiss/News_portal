import React from "react";
const Link = ({ href, children, style, ...props }: any) => (
  <a href={href} style={style} {...props}>{children}</a>
);
export default Link;
