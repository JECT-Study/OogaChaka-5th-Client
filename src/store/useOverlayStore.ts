import type { Dayjs } from 'dayjs';
import { create } from 'zustand';

export interface ConfirmDialogOverlayPayload {
  type: 'confirm-dialog';
  title: string;
  description: string;
  secondaryLabel: string;
  primaryLabel: string;
  primaryAppearance?: 'outlined' | 'filled' | 'secondary';
  onSecondary?: () => void;
  onPrimary?: () => void;
}

export interface PurchaseCompleteOverlayPayload {
  type: 'purchase-complete';
  thumbnailSrc?: string | null;
  thumbnailAlt?: string;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction: () => void;
}

export interface LeaveDialogOverlayPayload {
  type: 'leave-dialog';
  mode: 'create' | 'edit';
  onLeave: () => void;
}

export interface DeleteSheetOverlayPayload {
  type: 'delete-sheet';
  itemId: number;
  onSuccess?: () => void;
}

export interface PurchaseSheetOverlayPayload {
  type: 'purchase-sheet';
  itemId: number;
  title: string;
  points: number;
  onSuccess?: () => void;
}

export interface DatePickerOverlayPayload {
  type: 'date-picker';
  initialDate: Dayjs;
  minDate?: Dayjs;
  onSelectDay: (date: Dayjs) => void;
}

export type OverlayPayload =
  | ConfirmDialogOverlayPayload
  | PurchaseCompleteOverlayPayload
  | LeaveDialogOverlayPayload
  | DeleteSheetOverlayPayload
  | PurchaseSheetOverlayPayload
  | DatePickerOverlayPayload;

export type OverlayEntry = OverlayPayload & { id: string };

interface OverlayState {
  overlays: OverlayEntry[];
  activePopoverId: string | null;
  openOverlay: (payload: OverlayPayload) => string;
  closeOverlay: (id?: string) => void;
  closeAllOverlays: () => void;
  openPopover: (id: string) => void;
  closePopover: (id?: string) => void;
  togglePopover: (id: string) => void;
}

let overlaySeq = 0;

export const useOverlayStore = create<OverlayState>((set) => ({
  overlays: [],
  activePopoverId: null,
  openOverlay: (payload) => {
    const id = `overlay-${++overlaySeq}`;
    set((state) => ({
      overlays: [...state.overlays, { ...payload, id }],
      activePopoverId: null,
    }));
    return id;
  },
  closeOverlay: (id) =>
    set((state) => ({
      overlays: id ? state.overlays.filter((item) => item.id !== id) : state.overlays.slice(0, -1),
    })),
  closeAllOverlays: () => set({ overlays: [], activePopoverId: null }),
  openPopover: (id) => set({ activePopoverId: id }),
  closePopover: (id) =>
    set((state) => ({
      activePopoverId: !id || state.activePopoverId === id ? null : state.activePopoverId,
    })),
  togglePopover: (id) =>
    set((state) => ({
      activePopoverId: state.activePopoverId === id ? null : id,
    })),
}));
