/**
 * useModal
 *
 * Generic modal state management.
 * Handles open/close + optional payload (e.g. the item being deleted).
 *
 * Usage:
 *   const exitModal   = useModal();
 *   const deleteModal = useModal();
 *
 *   <Modal isOpen={exitModal.isOpen} onClose={exitModal.close}>
 *     Are you sure you want to exit?
 *   </Modal>
 *
 *   // Open with payload:
 *   deleteModal.open({ id: 'int_001', name: 'Google Interview' });
 *   // Read payload:
 *   deleteModal.data.name
 */

import { useState, useCallback } from 'react';

const useModal = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);
  const [data,   setData]   = useState(null);

  const open = useCallback((payload = null) => {
    setData(payload);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    // Delay data clear to allow closing animation to finish
    setTimeout(() => setData(null), 250);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return { isOpen, data, open, close, toggle };
};

export default useModal;
