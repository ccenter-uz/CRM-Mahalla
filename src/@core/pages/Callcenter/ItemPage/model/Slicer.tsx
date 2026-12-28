import { api } from "@/@core/application/utils/api";
import { create } from "zustand";

const useItemPageSlicer = create((set) => ({
  data: [],
  loading: true,

  // SETTERS
  setLoading: (value: boolean) => {
    set({
      loading: value,
    });
  },
  getData: async (id: string) => {
    set({ data: [], loading: true }); // never show (or upload to) the previous record
    try {
      const res = await api.get(`/organization/one/${id}`);
      set({ data: res.data });

      return res.data;
    } catch {
      // the interceptor already shows the error
    } finally {
      set({ loading: false });
    }
  },
}));

export const useItemPage = () => {
  const { data, getData, loading, setLoading } = useItemPageSlicer(
    (state: any) => state
  );

  return {
    data,
    getData,
    loading,
    setLoading,
  };
};
