import { useEffect, useState } from 'react';
import {
  CONTENT_UPDATED_EVENT,
  getMergedLabs,
  getMergedProducts,
  getMergedQuizQuestions,
  getMergedRecipes,
  getMergedSources,
} from './editorialStore';

function useContentVersion(): number {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const handler = () => setVersion((prev) => prev + 1);
    window.addEventListener(CONTENT_UPDATED_EVENT, handler);
    return () => window.removeEventListener(CONTENT_UPDATED_EVENT, handler);
  }, []);
  return version;
}

export function useLiveRecipes() {
  useContentVersion();
  return getMergedRecipes();
}

export function useLiveLabs() {
  useContentVersion();
  return getMergedLabs();
}

export function useLiveProducts() {
  useContentVersion();
  return getMergedProducts();
}

export function useLiveQuizQuestions() {
  useContentVersion();
  return getMergedQuizQuestions();
}

export function useLiveSources() {
  useContentVersion();
  return getMergedSources();
}
