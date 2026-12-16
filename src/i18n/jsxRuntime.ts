import * as productionRuntime from 'react/jsx-runtime';
import * as developmentRuntime from 'react/jsx-dev-runtime';
import { getRuntimeLanguage, translateUiText } from './runtime';

const TEXT_PROPS = ['title', 'placeholder', 'aria-label', 'alt'];
const SKIP_CHILDREN_TAGS = new Set(['code', 'script', 'style']);

type JsxProps = Record<string, unknown> | null;

function translateChild(child: unknown): unknown {
  if (typeof child === 'string') {
    return translateUiText(child);
  }
  if (Array.isArray(child)) {
    return child.map(translateChild);
  }
  return child;
}

function translateProps(type: unknown, props: JsxProps): JsxProps {
  if (!props || getRuntimeLanguage() === 'de') {
    return props;
  }
  const next: Record<string, unknown> = { ...props };
  let changed = false;

  const skipChildren =
    typeof type === 'string' && SKIP_CHILDREN_TAGS.has(type);
  if (!skipChildren && 'children' in next) {
    const translated = translateChild(next.children);
    if (translated !== next.children) {
      next.children = translated;
      changed = true;
    }
  }

  for (const propName of TEXT_PROPS) {
    const value = next[propName];
    if (typeof value === 'string') {
      const translated = translateUiText(value);
      if (translated !== value) {
        next[propName] = translated;
        changed = true;
      }
    }
  }

  return changed ? next : props;
}

export const Fragment = productionRuntime.Fragment;

export function jsx(type: any, props: JsxProps, key?: any) {
  return productionRuntime.jsx(type, translateProps(type, props) as any, key);
}

export function jsxs(type: any, props: JsxProps, key?: any) {
  return productionRuntime.jsxs(type, translateProps(type, props) as any, key);
}

export function jsxDEV(
  type: any,
  props: JsxProps,
  key?: any,
  isStaticChildren?: boolean,
  source?: any,
  self?: any
) {
  return developmentRuntime.jsxDEV(
    type,
    translateProps(type, props) as any,
    key,
    isStaticChildren ?? false,
    source,
    self
  );
}
