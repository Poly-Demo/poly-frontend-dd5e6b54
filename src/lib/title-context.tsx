import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { getTitle } from './data-access-config';

const DEFAULT_TITLE = 'PolyShopping';

const TitleContext = createContext<string>(DEFAULT_TITLE);

export function TitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string>(DEFAULT_TITLE);

  useEffect(() => {
    let cancelled = false;
    getTitle()
      .then((fetched) => {
        if (!cancelled) setTitle(fetched);
      })
      .catch(() => {
        // Keep the default fallback title on failure.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return <TitleContext.Provider value={title}>{children}</TitleContext.Provider>;
}

export function useTitle(): string {
  return useContext(TitleContext);
}
