import { useEffect, useRef } from 'react';
import { useProjectStore } from '../store/projectStore';
import { saveProject, debounce } from '../utils/storage';

export const useAutosave = () => {
  const store = useProjectStore();

  const debouncedSave = useRef(
    debounce(() => {
      // Only save if there's a valid project with an ID
      if (store.currentProjectId && store.id && store.id.trim() !== '') {
        const { id, name, theme, pages, updatedAt } = store;
        saveProject({ id, name, theme, pages, updatedAt });
      }
    }, 1000)
  ).current;

  useEffect(() => {
    // Only autosave if there's a valid project
    if (store.currentProjectId && store.id && store.id.trim() !== '') {
      debouncedSave();
    }
  }, [store.updatedAt, store.currentProjectId, store.id, debouncedSave]);
};
