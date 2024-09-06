"use client"
import { useState, useCallback } from 'react';
import { InputBar } from "./_components/PlaceholdersAndVanishInput";
import { Resizable, ResizeCallbackData } from 'react-resizable';
import 'react-resizable/css/styles.css';



interface ResizableFrameProps {
  url: string;
  width: number;
  height: number;
  onResize: (size: { width: number; height: number }) => void;
}

const ResizableFrame: React.FC<ResizableFrameProps> = ({ url, width, height, onResize }) => {
  const handleResize = useCallback((e: React.SyntheticEvent, { size }: ResizeCallbackData) => {
    onResize(size);
  }, [onResize]);

  return (
    <Resizable height={height} width={width} onResize={handleResize}>
      <div style={{ width: `${width}px`, height: `${height}px` }}>
        <iframe src={url} style={{ width: '100%', height: '100%', border: 'none' }} />
      </div>
    </Resizable>
  );
};

export default function Home() {
  const getGoogleSearchUrl = (query: string) =>
    `https://www.google.com/search?igu=1&q=${encodeURIComponent(query)}`;
  const getDuckDuckGoSearchUrl = (query: string) =>
    `https://duckduckgo.com/?q=${encodeURIComponent(query)}`;
  const getBingSearchUrl = (query: string) =>
    `https://www.bing.com/search?q=${encodeURIComponent(query)}`;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [frameSizes, setFrameSizes] = useState({
    google: { width: 600, height: 400 },
    duckduckgo: { width: 600, height: 400 },
    bing: { width: 600, height: 400 },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };

  const handleResize = (engine: 'google' | 'duckduckgo' | 'bing') => (size: { width: number; height: number }) => {
    setFrameSizes(prev => ({ ...prev, [engine]: size }));
  };

  return (
    <main className="p-4">
      <InputBar
        onChange={handleChange}
        onSubmit={handleSubmit}
        value={searchQuery}
      />
      {showResults && searchQuery && (
        <div className="grid grid-cols-2 gap-4 mt-8">
          <ResizableFrame
            url={getGoogleSearchUrl(searchQuery)}
            width={frameSizes.google.width}
            height={frameSizes.google.height}
            onResize={handleResize('google')}
          />
          <ResizableFrame
            url={getDuckDuckGoSearchUrl(searchQuery)}
            width={frameSizes.duckduckgo.width}
            height={frameSizes.duckduckgo.height}
            onResize={handleResize('duckduckgo')}
          />
          <ResizableFrame
            url={getBingSearchUrl(searchQuery)}
            width={frameSizes.bing.width}
            height={frameSizes.bing.height}
            onResize={handleResize('bing')}
          />
        </div>
      )}
    </main>
  );
}