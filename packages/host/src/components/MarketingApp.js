import React from 'react';
import { useEffect, useRef } from "react";
import { mount } from "marketing/mount";

export default () => {
  const ref = useRef(null);

  useEffect(() => {
    ref.current && mount(ref.current);
  }, []);

  return <div ref={ref} />;
};