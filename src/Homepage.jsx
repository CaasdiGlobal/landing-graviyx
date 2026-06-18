import React, { useCallback, useRef, useState } from "react";

const HomePage = () => {
  const frameRef = useRef(null);
  const [frameHeight, setFrameHeight] = useState("100vh");
  const iframeSrc = "/homepage-ui.html";

  const syncHeight = useCallback(() => {
    const doc = frameRef.current?.contentWindow?.document;
    if (!doc?.body) return;
    const contentHeight = Math.max(doc.body.scrollHeight, doc.documentElement?.scrollHeight || 0, window.innerHeight);
    setFrameHeight(`${contentHeight}px`);
  }, []);

  return (
    <div className="w-full bg-white">
      <iframe
        ref={frameRef}
        title="Homepage UI"
        src={iframeSrc}
        className="w-full border-0"
        style={{ height: frameHeight }}
        onLoad={syncHeight}
      />
    </div>
  );
};

export default HomePage;
